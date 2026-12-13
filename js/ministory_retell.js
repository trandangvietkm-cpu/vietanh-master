/**
 * MODULE PLUGIN (TAB 5): TỰ KỂ LẠI — MỨC 1 (WHISPER AI 1 LUỒNG CHẤM TỪ KHÓA & CHIA THÌ) + MỨC 2 (GEMINI AI)
 * File: js/ministory_retell.js
 * - Mức 1: Thu âm 1 luồng qua VA_STT (MediaRecorder -> Cloudflare Whisper AI) chạy ổn định trên iPhone/PWA,
 *   có nút Nghe lại giọng vừa thu ở cả từng cảnh lẫn Thu trọn bài (60s/90s),
 *   so khớp câu gốc theo thì, bật xanh chip từ khóa, tự tích xanh cảnh đạt >= 65% và thưởng +15 XP/thì.
 * - Mức 2 (Gemini AI): Gom toàn bộ bài kể để AI chấm thang 100 (Đủ ý / Đúng thì / Tự nhiên),
 *   chỉ rõ lỗi chia thì/ngữ pháp và gợi ý cách diễn đạt tự nhiên hơn (đạt >= 70/100 tự mở khóa +15 XP).
 */
(function (global) {
    const RETELL_STORE_KEY = 'va_ministory_retell_v1';
    const RETELL_PREF_KEY = 'va_ministory_retell_pref_v1';
    const DURATION_OPTIONS = [60, 90];
    const XP_PER_POV = 15;
    const PASS_SCENE_SCORE = 65;
    const PASS_AI_SCORE = 70;

    const FALLBACK_STOPWORDS = new Set([
        'a', 'an', 'the', 'to', 'of', 'in', 'on', 'at', 'is', 'am', 'are', 'was', 'were', 'be',
        'been', 'being', 'will', 'would', 'shall', 'should', 'can', 'could', 'may', 'might',
        'and', 'or', 'but', 'so', 'for', 'with', 'as', 'by', 'from', 'into', 'about', 'then',
        'it', 'he', 'she', 'they', 'we', 'you', 'i', 'me', 'him', 'her', 'us', 'them',
        'my', 'his', 'her', 'its', 'our', 'their', 'this', 'that', 'these', 'those',
        'have', 'has', 'had', 'do', 'does', 'did', 'not', 'very', 'bit', 'just', 'also'
    ]);

    const NUM_WORD_TO_DIGIT = {
        one: '1', two: '2', three: '3', four: '4', five: '5', six: '6',
        seven: '7', eight: '8', nine: '9', ten: '10', eleven: '11', twelve: '12'
    };

    const TIME_CUE_REGEX = /(?:(?:\b(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\d{1,2})(?::\d{2})?\s*(?:a\.m\.|p\.m\.|am|pm))(?=$|[\s,.;:!?])|\b(?:every|yesterday|tomorrow|tonight|today|later|soon|never|always|usually|often|sometimes)\b)/gi;

    let ctxRef = null;
    let timerInterval = null;
    let activeSttSession = null;
    let replayAudioEl = null;

    const state = {
        durationSec: 60,
        remainingSec: 60,
        timerRunning: false,
        timerFinished: false,
        showVi: true,

        // Trạng thái theo từng thì (povKey)
        checkedByPov: {},      // { [povKey]: { [segIdx]: true } }
        revealedByPov: {},     // { [povKey]: { [segIdx]: true } }
        sceneSpeechByPov: {},  // { [povKey]: { [segIdx]: { text, score, hitKeys, missedChanges, ... } } }
        sceneAudioByPov: {},   // { [povKey]: { [segIdx]: blobUrl } }
        typeBoxOpenByPov: {},  // { [povKey]: { [segIdx]: true } }
        fullSpeechByPov: {},   // { [povKey]: string }
        fullAudioByPov: {},    // { [povKey]: blobUrl }
        aiResultByPov: {},     // { [povKey]: { loading, error, data } }
        aiDraftExpanded: false,
        keywordCache: {},

        // Trạng thái thu âm & phát lại
        recTarget: null,       // null | { type: 'scene', segIdx, povKey } | { type: 'full', povKey }
        recPhase: 'idle',      // 'idle' | 'recording' | 'analyzing'
        recElapsedSec: 0,
        replayingKey: null     // null | 'full' | 'scene_0' | ...
    };

    function hasMicSupport() {
        if (global.VA_STT && typeof global.VA_STT.isSupported === 'function') {
            return global.VA_STT.isSupported();
        }
        return Boolean(
            navigator.mediaDevices &&
            typeof navigator.mediaDevices.getUserMedia === 'function' &&
            typeof global.MediaRecorder !== 'undefined'
        );
    }

    // ==================== LƯU TRỮ TIẾN ĐỘ & TÙY CHỌN (QUA VA_STORAGE) ====================
    function loadStore() {
        const raw = global.VA_STORAGE
            ? global.VA_STORAGE.getJSON(RETELL_STORE_KEY, null)
            : (() => { try { return JSON.parse(localStorage.getItem(RETELL_STORE_KEY)); } catch (e) { return null; } })();
        if (raw && typeof raw === 'object' && raw.rewarded && typeof raw.rewarded === 'object') {
            return raw;
        }
        return { rewarded: {} };
    }

    function saveStore(data) {
        if (global.VA_STORAGE) {
            global.VA_STORAGE.setJSON(RETELL_STORE_KEY, data);
        } else {
            try { localStorage.setItem(RETELL_STORE_KEY, JSON.stringify(data)); } catch (e) {}
        }
    }

    function isPovRewarded(storyId, povKey) {
        if (!storyId) return false;
        const arr = loadStore().rewarded[storyId];
        return Array.isArray(arr) && arr.includes(povKey);
    }

    function markPovRewarded(storyId, povKey) {
        if (!storyId) return false;
        const store = loadStore();
        if (!Array.isArray(store.rewarded[storyId])) store.rewarded[storyId] = [];
        if (store.rewarded[storyId].includes(povKey)) return false;
        store.rewarded[storyId].push(povKey);
        saveStore(store);
        return true;
    }

    function loadPrefs() {
        const raw = global.VA_STORAGE
            ? global.VA_STORAGE.getJSON(RETELL_PREF_KEY, null)
            : (() => { try { return JSON.parse(localStorage.getItem(RETELL_PREF_KEY)); } catch (e) { return null; } })();
        if (raw && typeof raw === 'object') {
            if (DURATION_OPTIONS.includes(Number(raw.durationSec))) state.durationSec = Number(raw.durationSec);
            if (typeof raw.showVi === 'boolean') state.showVi = raw.showVi;
        }
    }

    function savePrefs() {
        const payload = {
            durationSec: state.durationSec,
            showVi: Boolean(state.showVi)
        };
        if (global.VA_STORAGE) {
            global.VA_STORAGE.setJSON(RETELL_PREF_KEY, payload);
        } else {
            try { localStorage.setItem(RETELL_PREF_KEY, JSON.stringify(payload)); } catch (e) {}
        }
    }

    function grantPovRewardIfEligible(povKey, viaAi = false) {
        const ms = ctxRef?.player?.activeStory;
        if (!ms) return;
        const activePov = ctxRef.getActivePov(povKey);
        const povLabel = activePov ? `${activePov.label} (${activePov.badge})` : 'truyện này';
        const firstTime = markPovRewarded(ms.id, povKey);

        if (firstTime) {
            if (typeof global.addXP === 'function') global.addXP(XP_PER_POV);
            if (typeof global.recordDailyPracticeActivity === 'function') global.recordDailyPracticeActivity();
            if (typeof global.showToast === 'function') {
                const reason = viaAi ? 'đạt chuẩn Gemini AI' : 'tự kể trọn bài';
                global.showToast(`🏆 Xuất sắc! Bạn đã ${reason} ở thì ${povLabel} (+${XP_PER_POV} XP)!`, 'success');
            }
        } else if (typeof global.showToast === 'function') {
            global.showToast(`👏 Hoàn thành thêm 1 vòng tự kể ở thì ${povLabel}! Phản xạ nói đang bật rất mượt rồi đó.`, 'success');
        }
    }

    // ==================== DỮ LIỆU THÌ & BỘ ĐỆM TRẠNG THÁI ====================
    function getEffectivePovKey() {
        if (!ctxRef) return 'present';
        const povs = ctxRef.getAvailablePovs();
        if (!povs.length) return 'default';
        const active = ctxRef.getActivePov(ctxRef.player.povKey);
        return active ? active.key : povs[0].key;
    }

    function getCurrentPovSegments(povKey = getEffectivePovKey()) {
        if (!ctxRef || !ctxRef.player.activeStory) return [];
        const povs = ctxRef.getAvailablePovs();
        if (!povs.length) return ctxRef.player.activeStory.storySegments || [];
        return ctxRef.getPovSegments(povKey);
    }

    function getMap(bucket, povKey = getEffectivePovKey()) {
        if (!bucket[povKey]) bucket[povKey] = {};
        return bucket[povKey];
    }

    function revokeUrlSafe(url) {
        if (!url) return;
        try { URL.revokeObjectURL(url); } catch (e) {}
    }

    function revokePovAudioUrls(povKey) {
        if (state.fullAudioByPov[povKey]) {
            revokeUrlSafe(state.fullAudioByPov[povKey]);
            delete state.fullAudioByPov[povKey];
        }
        const sceneMap = state.sceneAudioByPov[povKey];
        if (sceneMap && typeof sceneMap === 'object') {
            Object.values(sceneMap).forEach(revokeUrlSafe);
            state.sceneAudioByPov[povKey] = {};
        }
    }

    function revokeAllAudioUrls() {
        Object.keys(state.fullAudioByPov).forEach(k => revokeUrlSafe(state.fullAudioByPov[k]));
        Object.keys(state.sceneAudioByPov).forEach(k => {
            const m = state.sceneAudioByPov[k];
            if (m && typeof m === 'object') Object.values(m).forEach(revokeUrlSafe);
        });
        state.fullAudioByPov = {};
        state.sceneAudioByPov = {};
    }

    function stopReplayAudio(skipRender = false) {
        if (replayAudioEl) {
            try { replayAudioEl.pause(); } catch (e) {}
            replayAudioEl = null;
        }
        const hadKey = Boolean(state.replayingKey);
        state.replayingKey = null;
        if (!skipRender && hadKey) renderAll();
    }

    function playRecordedBlobUrl(url, key, onUiRefresh) {
        if (!url) return;
        if (state.recPhase === 'recording') return;

        if (state.replayingKey === key && replayAudioEl) {
            stopReplayAudio(true);
            onUiRefresh();
            return;
        }

        if (ctxRef?.audio) ctxRef.audio.pausePlayback();
        stopReplayAudio(true);

        try {
            const audio = new Audio(url);
            audio.volume = 1.0;
            audio.playsInline = true;
            replayAudioEl = audio;
            state.replayingKey = key;
            onUiRefresh();

            const reset = () => {
                if (replayAudioEl === audio) {
                    replayAudioEl = null;
                    state.replayingKey = null;
                    onUiRefresh();
                }
            };
            audio.onended = reset;
            audio.onerror = () => {
                reset();
                if (typeof global.showToast === 'function') {
                    global.showToast('Không phát được bản thu này. Bạn hãy thu lại bản mới nhé!', 'warning');
                }
            };

            const p = audio.play();
            if (p && typeof p.catch === 'function') {
                p.catch(() => {
                    reset();
                    if (typeof global.showToast === 'function') {
                        global.showToast('Trình duyệt đang chặn phát âm thanh. Hãy chạm lại nút Nghe lại nhé!', 'warning');
                    }
                });
            }
        } catch (e) {
            state.replayingKey = null;
            onUiRefresh();
        }
    }

    function replaySceneAudio(segIdx) {
        const povKey = getEffectivePovKey();
        const url = getMap(state.sceneAudioByPov, povKey)[segIdx];
        playRecordedBlobUrl(url, `scene_${segIdx}`, renderWorkspaceOnly);
    }

    function replayFullAudio() {
        const povKey = getEffectivePovKey();
        const url = state.fullAudioByPov[povKey];
        playRecordedBlobUrl(url, 'full', renderTopOnly);
    }

    // ==================== CHUẨN HÓA LỜI NÓI & TRÍCH XUẤT KHUNG TỪ KHÓA ====================
    function escapeRe(s) {
        return String(s || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    const IRREGULAR_FAMILIES = [
        ['be', 'am', 'is', 'are', 'was', 'were', 'been', 'being'],
        ['wake', 'wakes', 'woke', 'woken', 'waking'],
        ['get', 'gets', 'got', 'gotten', 'getting'],
        ['take', 'takes', 'took', 'taken', 'taking'],
        ['leave', 'leaves', 'left', 'leaving'],
        ['eat', 'eats', 'ate', 'eaten', 'eating'],
        ['write', 'writes', 'wrote', 'written', 'writing'],
        ['come', 'comes', 'came', 'coming'],
        ['pay', 'pays', 'paid', 'paying'],
        ['feel', 'feels', 'felt', 'feeling'],
        ['give', 'gives', 'gave', 'given', 'giving'],
        ['go', 'goes', 'went', 'gone', 'going'],
        ['do', 'does', 'did', 'done', 'doing'],
        ['have', 'has', 'had', 'having'],
        ['make', 'makes', 'made', 'making'],
        ['see', 'sees', 'saw', 'seen', 'seeing'],
        ['say', 'says', 'said', 'saying'],
        ['buy', 'buys', 'bought', 'buying'],
        ['drink', 'drinks', 'drank', 'drunk', 'drinking'],
        ['sleep', 'sleeps', 'slept', 'sleeping'],
        ['meet', 'meets', 'met', 'meeting'],
        ['run', 'runs', 'ran', 'running'],
        ['sit', 'sits', 'sat', 'sitting'],
        ['speak', 'speaks', 'spoke', 'spoken', 'speaking'],
        ['spend', 'spends', 'spent', 'spending'],
        ['think', 'thinks', 'thought', 'thinking'],
        ['tell', 'tells', 'told', 'telling'],
        ['find', 'finds', 'found', 'finding'],
        ['keep', 'keeps', 'kept', 'keeping'],
        ['know', 'knows', 'knew', 'known', 'knowing'],
        ['send', 'sends', 'sent', 'sending'],
        ['wear', 'wears', 'wore', 'worn', 'wearing']
    ];

    const IRREGULAR_GROUP_MAP = (() => {
        const map = new Map();
        IRREGULAR_FAMILIES.forEach((fam, idx) => fam.forEach(w => map.set(w, idx)));
        return map;
    })();

    function normalizeSpeechText(raw) {
        let s = String(raw || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        s = s.toLowerCase().replace(/[’‘`]/g, "'");
        s = s.replace(/\b(he|she|it|i|we|you|they|minh|lan)'ll\b/g, '$1 will');
        s = s.replace(/\b(he|she|it)'s\b/g, '$1 is');
        s = s.replace(/\bi'm\b/g, 'i am');
        s = s.replace(/\b(you|we|they)'re\b/g, '$1 are');
        s = s.replace(/\bwon't\b/g, 'will not');
        s = s.replace(/\bdoesn't\b/g, 'does not');
        s = s.replace(/\bdidn't\b/g, 'did not');
        s = s.replace(/\bdon't\b/g, 'do not');
        s = s.replace(/\bisn't\b/g, 'is not');
        s = s.replace(/\bwasn't\b/g, 'was not');
        s = s.replace(/\baren't\b/g, 'are not');
        s = s.replace(/\bweren't\b/g, 'were not');
        s = s.replace(/\b(\d{1,2}):00\b/g, '$1');
        s = s.replace(/\b(\d{1,2})\s*(a\.?m\.?|p\.?m\.?)\b/gi, '$1 $2');
        s = s.replace(/\ba\.m\.?/gi, 'am').replace(/\bp\.m\.?/gi, 'pm');
        s = s.replace(/\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\b/g, m => NUM_WORD_TO_DIGIT[m] || m);
        s = s.replace(/[^a-z0-9'\s]/g, ' ').replace(/\s+/g, ' ').trim();
        return s;
    }

    function containsPhraseNormalized(normHaystack, rawNeedle) {
        const needle = normalizeSpeechText(rawNeedle);
        if (!normHaystack || !needle) return false;
        const re = new RegExp(`(?:^|\\s)${escapeRe(needle)}(?:$|\\s)`, 'i');
        return re.test(normHaystack);
    }

    function getRegularStems(word) {
        const stems = new Set([word]);
        if (word.length < 3) return stems;
        if (word.endsWith('ies') && word.length > 4) stems.add(word.slice(0, -3) + 'y');
        if (word.endsWith('ied') && word.length > 4) stems.add(word.slice(0, -3) + 'y');
        if (word.endsWith('es') && word.length > 3) {
            stems.add(word.slice(0, -2));
            stems.add(word.slice(0, -1));
        } else if (word.endsWith('s') && !word.endsWith('ss') && word.length > 3) {
            stems.add(word.slice(0, -1));
        }
        if (word.endsWith('ed') && word.length > 4) {
            stems.add(word.slice(0, -2));
            stems.add(word.slice(0, -1));
        }
        if (word.endsWith('ing') && word.length > 5) {
            stems.add(word.slice(0, -3));
            stems.add(word.slice(0, -3) + 'e');
        }
        return stems;
    }

    function isSameLemmaWrongForm(a, b) {
        if (!a || !b || a === b) return false;
        const gA = IRREGULAR_GROUP_MAP.get(a);
        if (gA !== undefined && gA === IRREGULAR_GROUP_MAP.get(b)) return true;
        if (a.length < 3 || b.length < 3) return false;
        const stemsA = getRegularStems(a);
        const stemsB = getRegularStems(b);
        for (const s of stemsA) {
            if (s.length >= 3 && stemsB.has(s)) return true;
        }
        return false;
    }

    function tokenizeDisplayAndNorm(rawText) {
        const displayWords = String(rawText || '').trim().split(/\s+/).filter(Boolean);
        const normTokens = [];
        const tokenToDisp = [];
        displayWords.forEach((dw, dispIdx) => {
            const parts = normalizeSpeechText(dw).split(' ').filter(Boolean);
            parts.forEach(p => {
                normTokens.push(p);
                tokenToDisp.push(dispIdx);
            });
        });
        return { displayWords, normTokens, tokenToDisp };
    }

    function alignTokenArrays(targetNorms, spokenNorms) {
        const m = targetNorms.length;
        const n = spokenNorms.length;
        const dp = Array.from({ length: m + 1 }, () => new Int32Array(n + 1));

        for (let i = 1; i <= m; i++) {
            for (let j = 1; j <= n; j++) {
                let best = Math.max(dp[i - 1][j], dp[i][j - 1]);
                let pairScore = 0;
                if (targetNorms[i - 1] === spokenNorms[j - 1]) pairScore = 3;
                else if (isSameLemmaWrongForm(targetNorms[i - 1], spokenNorms[j - 1])) pairScore = 1;
                if (pairScore > 0 && dp[i - 1][j - 1] + pairScore > best) {
                    best = dp[i - 1][j - 1] + pairScore;
                }
                dp[i][j] = best;
            }
        }

        const targetStatuses = new Array(m).fill('missing');
        const spokenStatuses = new Array(n).fill('extra');
        let i = m, j = n;
        while (i > 0 && j > 0) {
            const tTok = targetNorms[i - 1];
            const sTok = spokenNorms[j - 1];
            const exact = tTok === sTok;
            const wrongForm = !exact && isSameLemmaWrongForm(tTok, sTok);
            const pairScore = exact ? 3 : (wrongForm ? 1 : 0);

            if (pairScore > 0 && dp[i][j] === dp[i - 1][j - 1] + pairScore) {
                targetStatuses[i - 1] = exact ? 'exact' : 'tense_error';
                spokenStatuses[j - 1] = exact ? 'exact' : 'tense_error';
                i--;
                j--;
            } else if (dp[i - 1][j] >= dp[i][j - 1]) {
                i--;
            } else {
                j--;
            }
        }

        return { scorePoints: dp[m][n], targetStatuses, spokenStatuses };
    }

    function pickBestWindowForFullStory(targetNorms, fullSpokenNorms) {
        const winLen = Math.min(fullSpokenNorms.length, Math.max(targetNorms.length + 6, Math.ceil(targetNorms.length * 1.5)));
        if (fullSpokenNorms.length <= winLen) return fullSpokenNorms;
        let bestScore = -1;
        let bestSlice = fullSpokenNorms.slice(0, winLen);
        for (let start = 0; start <= fullSpokenNorms.length - winLen; start++) {
            const slice = fullSpokenNorms.slice(start, start + winLen);
            const res = alignTokenArrays(targetNorms, slice);
            if (res.scorePoints > bestScore) {
                bestScore = res.scorePoints;
                bestSlice = slice;
            }
        }
        return bestSlice;
    }

    function extractKeywordsForSegment(seg, segIdx, povKey) {
        const ms = ctxRef?.player?.activeStory;
        if (!seg || !seg.en || !ms) return [];

        const cacheKey = `${ms.id || 'ms'}_${povKey}_${segIdx}`;
        if (state.keywordCache[cacheKey]) return state.keywordCache[cacheKey];

        const sentence = String(seg.en);
        const targetWords = Array.isArray(ms.targetWords) ? ms.targetWords : [];
        const items = [];

        let targetMatches = [];
        if (global.VA_WORD_MATCHER && typeof global.VA_WORD_MATCHER.findTargetMatches === 'function' && targetWords.length) {
            targetMatches = global.VA_WORD_MATCHER.findTargetMatches(sentence, targetWords);
        }

        targetMatches.forEach(m => {
            items.push({
                start: m.start,
                end: m.end,
                label: m.wordObj.term,
                term: m.wordObj.term,
                wordObj: m.wordObj,
                expectedSurface: m.text,
                type: m.wordObj.type === 'pv' ? 'pv' : 'core'
            });
        });

        TIME_CUE_REGEX.lastIndex = 0;
        let cm;
        while ((cm = TIME_CUE_REGEX.exec(sentence)) !== null) {
            const start = cm.index;
            const end = start + cm[0].length;
            const overlaps = items.some(it => start < it.end && end > it.start);
            if (!overlaps) {
                items.push({
                    start,
                    end,
                    label: cm[0],
                    term: '',
                    wordObj: null,
                    expectedSurface: cm[0],
                    type: 'cue'
                });
            }
        }

        if (items.length < 2) {
            const wordRe = /\b[A-Za-z]+(?:['’][A-Za-z]+)*\b/g;
            let wm;
            let added = 0;
            while ((wm = wordRe.exec(sentence)) !== null && added < 3) {
                const raw = wm[0];
                const low = raw.toLowerCase();
                const start = wm.index;
                const end = start + raw.length;
                if (low.length < 4 || FALLBACK_STOPWORDS.has(low)) continue;
                const overlaps = items.some(it => start < it.end && end > it.start);
                if (!overlaps) {
                    items.push({ start, end, label: raw, term: '', wordObj: null, expectedSurface: raw, type: 'cue' });
                    added++;
                }
            }
        }

        items.sort((a, b) => a.start - b.start);
        const seen = new Set();
        const deduped = [];
        items.forEach(it => {
            const key = `${it.type}_${it.label.toLowerCase()}`;
            if (!seen.has(key)) {
                seen.add(key);
                deduped.push({ ...it, key });
            }
        });

        state.keywordCache[cacheKey] = deduped;
        return deduped;
    }

    // ==================== MỨC 1: CHẤM ĐIỂM SO KHỚP CÂU GỐC THEO THÌ ====================
    function evaluateSceneSpeech(seg, segIdx, povKey, spokenText, isFullRecording = false) {
        const cleanText = String(spokenText || '').trim();
        const keywords = extractKeywordsForSegment(seg, segIdx, povKey);
        const activePov = ctxRef?.getActivePov(povKey);
        const isDefaultPov = !activePov || Boolean(activePov.useDefaultStory);

        const targetParsed = tokenizeDisplayAndNorm(seg.en || '');
        const spokenParsed = tokenizeDisplayAndNorm(cleanText);
        const targetNorms = targetParsed.normTokens;
        const activeSpokenNorms = isFullRecording
            ? pickBestWindowForFullStory(targetNorms, spokenParsed.normTokens)
            : spokenParsed.normTokens;
        const normScope = activeSpokenNorms.join(' ');

        const alignment = alignTokenArrays(targetNorms, activeSpokenNorms);
        const totalWords = targetNorms.length;
        const matchedWords = alignment.targetStatuses.filter(st => st === 'exact').length;
        const tenseErrorWords = alignment.targetStatuses.filter(st => st === 'tense_error').length;
        const missingWords = Math.max(0, totalWords - matchedWords - tenseErrorWords);

        const spokenWordDiff = isFullRecording ? [] : spokenParsed.displayWords.map((dw, dispIdx) => {
            const statuses = [];
            spokenParsed.tokenToDisp.forEach((dIdx, tIdx) => {
                if (dIdx === dispIdx) statuses.push(alignment.spokenStatuses[tIdx]);
            });
            let status = 'extra';
            if (statuses.length && statuses.every(st => st === 'exact')) status = 'exact';
            else if (statuses.includes('tense_error')) status = 'tense_error';
            else if (statuses.includes('exact')) status = 'exact';
            return { word: dw, status };
        });

        const hasWillInSpoken = /\bwill\b/i.test(normScope);
        const rawTenseTargets = [];
        if (!isDefaultPov && Array.isArray(seg.changes)) {
            seg.changes.filter(Boolean).forEach(ch => rawTenseTargets.push(ch));
        }
        keywords.forEach(kw => {
            if (kw.expectedSurface && normalizeSpeechText(kw.expectedSurface) !== normalizeSpeechText(kw.label)) {
                rawTenseTargets.push(kw.expectedSurface);
            }
        });
        const seenTense = new Set();
        const tenseTargets = rawTenseTargets.filter(ch => {
            const k = normalizeSpeechText(ch);
            if (!k || seenTense.has(k)) return false;
            seenTense.add(k);
            return true;
        });

        function matchesTensePhrase(phrase) {
            const normCh = normalizeSpeechText(phrase);
            if (containsPhraseNormalized(normScope, phrase)) return true;
            if (normCh.startsWith('will ') && hasWillInSpoken) {
                return containsPhraseNormalized(normScope, normCh.slice(5));
            }
            return false;
        }

        const missedChanges = [];
        let changeHits = 0;
        tenseTargets.forEach(ch => {
            if (matchesTensePhrase(ch)) changeHits++;
            else missedChanges.push(ch);
        });

        const hitKeys = {};
        const tenseWarnKeys = {};
        let kwHits = 0;
        keywords.forEach(kw => {
            const expectedForm = kw.expectedSurface || kw.label;
            const exactSurfaceOk = matchesTensePhrase(expectedForm);
            if (exactSurfaceOk) {
                hitKeys[kw.key] = true;
                kwHits++;
                return;
            }
            let looseMatched = false;
            if ((kw.type === 'pv' || kw.type === 'core') && kw.wordObj && global.VA_WORD_MATCHER && typeof global.VA_WORD_MATCHER.matchesTerm === 'function') {
                looseMatched = global.VA_WORD_MATCHER.matchesTerm(normScope, kw.wordObj) || containsPhraseNormalized(normScope, kw.label);
            } else {
                looseMatched = containsPhraseNormalized(normScope, kw.label);
            }
            if (looseMatched) {
                hitKeys[kw.key] = true;
                if (normalizeSpeechText(expectedForm) !== normalizeSpeechText(kw.label)) {
                    tenseWarnKeys[kw.key] = expectedForm;
                } else {
                    kwHits++;
                }
            }
        });

        let score = 0;
        if (normScope.length > 0 && totalWords > 0) {
            const denom = isFullRecording
                ? totalWords
                : (totalWords + Math.max(0, activeSpokenNorms.length - totalWords) * 0.5);
            const sentenceRatio = Math.min(1, matchedWords / Math.max(1, denom));
            const tenseRatio = tenseTargets.length ? (changeHits / tenseTargets.length) : 1;
            score = tenseTargets.length > 0
                ? Math.round((sentenceRatio * 0.75 + tenseRatio * 0.25) * 100)
                : Math.round(sentenceRatio * 100);
            score = Math.max(0, Math.min(100, score));
        }

        return {
            text: cleanText,
            score,
            matchedWords,
            totalWords,
            tenseErrorWords,
            missingWords,
            spokenWordDiff,
            hitKeys,
            tenseWarnKeys,
            missedChanges,
            kwHits,
            kwTotal: keywords.length,
            tenseHits: changeHits,
            tenseTotal: tenseTargets.length
        };
    }

    function applySceneEvaluation(segIdx, povKey, spokenText, showFeedbackToast = false) {
        const segs = getCurrentPovSegments(povKey);
        const seg = segs[segIdx];
        if (!seg) return null;

        const result = evaluateSceneSpeech(seg, segIdx, povKey, spokenText, false);
        const speechMap = getMap(state.sceneSpeechByPov, povKey);
        speechMap[segIdx] = result;

        const checkedMap = getMap(state.checkedByPov, povKey);
        const wasAllDone = segs.every((_, i) => Boolean(checkedMap[i]));

        if (result.score >= PASS_SCENE_SCORE) {
            checkedMap[segIdx] = true;
            if (showFeedbackToast && typeof global.showToast === 'function') {
                const warnSuffix = result.missedChanges.length ? ` (lưu ý chia thì: ${result.missedChanges.join(', ')})` : '';
                global.showToast(`✅ Cảnh #${segIdx + 1} đạt ${result.score}% (${result.matchedWords}/${result.totalWords} từ)${warnSuffix}!`, 'success');
            }
        } else if (showFeedbackToast && result.text && typeof global.showToast === 'function') {
            global.showToast(`Cảnh #${segIdx + 1} đạt ${result.score}% (${result.matchedWords}/${result.totalWords} từ — cần ≥ ${PASS_SCENE_SCORE}%). Kiểm tra lại câu mẫu và chia thì nhé!`, 'info');
        }

        const isAllDoneNow = segs.length > 0 && segs.every((_, i) => Boolean(checkedMap[i]));
        if (!wasAllDone && isAllDoneNow) {
            if (state.timerRunning) pauseTimer();
            grantPovRewardIfEligible(povKey, false);
        }

        return result;
    }

    function applyFullStoryEvaluation(povKey, fullText) {
        const clean = String(fullText || '').trim();
        state.fullSpeechByPov[povKey] = clean;
        if (!clean) return;

        const segs = getCurrentPovSegments(povKey);
        const checkedMap = getMap(state.checkedByPov, povKey);
        const wasAllDone = segs.every((_, i) => Boolean(checkedMap[i]));
        let passedCount = 0;

        segs.forEach((seg, idx) => {
            const evalRes = evaluateSceneSpeech(seg, idx, povKey, clean, true);
            const speechMap = getMap(state.sceneSpeechByPov, povKey);
            const prev = speechMap[idx];
            if (!prev || evalRes.score >= prev.score) {
                speechMap[idx] = { ...evalRes, fromFullRecording: true };
            }
            if (evalRes.score >= PASS_SCENE_SCORE) {
                checkedMap[idx] = true;
                passedCount++;
            }
        });

        const isAllDoneNow = segs.length > 0 && segs.every((_, i) => Boolean(checkedMap[i]));
        if (!wasAllDone && isAllDoneNow) {
            if (state.timerRunning) pauseTimer();
            grantPovRewardIfEligible(povKey, false);
        } else if (typeof global.showToast === 'function') {
            global.showToast(
                `🎙️ Whisper đã chép xong bài kể trọn mạch! Tự động đạt ${passedCount}/${segs.length} cảnh — bạn có thể bấm "Chấm chuyên sâu AI" bên dưới nhé.`,
                'info'
            );
        }
    }

    // ==================== THU ÂM 1 LUỒNG QUA VA_STT (CLOUDFLARE WHISPER AI) ====================
    function stopVoiceCapture(processAudio = false) {
        if (!activeSttSession) {
            state.recTarget = null;
            state.recPhase = 'idle';
            state.recElapsedSec = 0;
            return;
        }

        if (processAudio && state.recPhase === 'recording') {
            activeSttSession.stop();
            return;
        }

        const sessionRef = activeSttSession;
        activeSttSession = null;
        try { sessionRef.cancel(); } catch (e) {}
        state.recTarget = null;
        state.recPhase = 'idle';
        state.recElapsedSec = 0;
    }

    function startVoiceCapture(targetObj) {
        if (!global.VA_STT || typeof global.VA_STT.createSession !== 'function') {
            if (typeof global.showToast === 'function') {
                global.showToast('Chưa nạp được lõi thu âm (js/stt_engine.js). Hãy tải lại trang rồi thử lại nhé!', 'warning');
            }
            return false;
        }

        if (state.recPhase === 'analyzing') {
            if (typeof global.showToast === 'function') {
                global.showToast('AI Whisper đang phân tích bản thu vừa rồi, chờ 1–2 giây nhé!', 'info');
            }
            return false;
        }

        if (ctxRef?.audio) ctxRef.audio.pausePlayback();
        stopReplayAudio(true);
        stopVoiceCapture(false);

        const isFull = targetObj.type === 'full';
        const session = global.VA_STT.createSession({
            maxDurationMs: isFull ? (state.durationSec + 5) * 1000 : 20000,
            maxBytes: isFull ? 2_900_000 : 1_450_000,
            autoStopSilence: !isFull,
            silenceMs: 2200,
            audioBitsPerSecond: 48000,
            timeoutMs: isFull ? 35000 : 20000,

            onStart() {
                if (activeSttSession !== session) return;
                state.recTarget = targetObj;
                state.recPhase = 'recording';
                state.recElapsedSec = 0;
                if (isFull && !state.timerRunning) {
                    startTimer();
                }
                renderAll();
            },

            onTick(sec) {
                if (activeSttSession !== session || state.recPhase !== 'recording') return;
                state.recElapsedSec = sec;
                if (isFull) {
                    const el = document.getElementById('va-ms-retell-live-full');
                    if (el) el.textContent = `🎙️ Đang thu trọn bài (${sec}s)... Kể hết các cảnh rồi bấm "Dừng thu" để Whisper AI chấm!`;
                } else {
                    const el = document.getElementById(`va-ms-retell-live-scene-${targetObj.segIdx}`);
                    if (el) el.textContent = `🎙️ Đang thu (${sec}s)... Đọc xong hãy bấm "Dừng & Chấm" (hoặc im lặng 2 giây để tự chấm)!`;
                }
            },

            onRecorded(payload) {
                if (activeSttSession !== session || !payload?.url) return;
                if (isFull) {
                    revokeUrlSafe(state.fullAudioByPov[targetObj.povKey]);
                    state.fullAudioByPov[targetObj.povKey] = payload.url;
                } else {
                    const audioMap = getMap(state.sceneAudioByPov, targetObj.povKey);
                    revokeUrlSafe(audioMap[targetObj.segIdx]);
                    audioMap[targetObj.segIdx] = payload.url;
                }
            },

            onTranscribing() {
                if (activeSttSession !== session) return;
                if (isFull && state.timerRunning) pauseTimer();
                state.recPhase = 'analyzing';
                renderAll();
            },

            onResult(payload) {
                if (activeSttSession !== session) return;
                const transcript = String(payload?.text || '').trim();
                if (transcript) {
                    if (isFull) {
                        applyFullStoryEvaluation(targetObj.povKey, transcript);
                    } else {
                        applySceneEvaluation(targetObj.segIdx, targetObj.povKey, transcript, true);
                    }
                } else if (typeof global.showToast === 'function') {
                    global.showToast('AI chưa nghe rõ câu tiếng Anh trong bản thu. Bạn bấm Nghe lại kiểm tra mic hoặc thử nói lại nhé!', 'info');
                }
            },

            onError(msg) {
                if (activeSttSession !== session) return;
                if (isFull && state.timerRunning) pauseTimer();
                if (typeof global.showToast === 'function') {
                    global.showToast(msg || 'Không thể thu âm lúc này. Hãy thử lại nhé!', 'warning');
                }
            },

            onEnd() {
                if (activeSttSession !== session) return;
                activeSttSession = null;
                state.recTarget = null;
                state.recPhase = 'idle';
                state.recElapsedSec = 0;
                renderAll();
            }
        });

        activeSttSession = session;
        session.start();
        return true;
    }

    function toggleSceneMic(segIdx) {
        if (state.recPhase === 'analyzing') return;
        const povKey = getEffectivePovKey();
        if (state.recTarget && state.recTarget.type === 'scene' && state.recTarget.segIdx === segIdx && state.recPhase === 'recording') {
            stopVoiceCapture(true);
            return;
        }
        startVoiceCapture({ type: 'scene', segIdx, povKey });
    }

    function toggleFullMic() {
        if (state.recPhase === 'analyzing') return;
        const povKey = getEffectivePovKey();
        if (state.recTarget && state.recTarget.type === 'full' && state.recPhase === 'recording') {
            if (state.timerRunning) pauseTimer();
            stopVoiceCapture(true);
            return;
        }
        if (state.remainingSec <= 0) {
            state.remainingSec = state.durationSec;
            state.timerFinished = false;
        }
        startVoiceCapture({ type: 'full', povKey });
    }

    // ==================== MỨC 2: CHẤM CHUYÊN SÂU GEMINI AI (QUA CỔNG CHUNG VA_GEMINI) ====================
    function getCombinedStoryTranscript(povKey = getEffectivePovKey()) {
        const full = String(state.fullSpeechByPov[povKey] || '').trim();
        if (full) return full;

        const segs = getCurrentPovSegments(povKey);
        const speechMap = getMap(state.sceneSpeechByPov, povKey);
        const lines = [];
        segs.forEach((_, idx) => {
            const t = String(speechMap[idx]?.text || '').trim();
            if (t) lines.push(t);
        });
        return lines.join(' ');
    }

    function syncAiTextareaHeight(el = null) {
        const ta = el || document.getElementById('va-ms-retell-ai-input');
        if (!ta) return;
        const minH = state.aiDraftExpanded ? 240 : 92;
        const maxH = state.aiDraftExpanded ? 480 : 240;
        ta.style.height = 'auto';
        const nextH = Math.max(minH, Math.min(ta.scrollHeight + 4, maxH));
        ta.style.height = `${nextH}px`;
    }

    function toggleAiDraftExpand() {
        state.aiDraftExpanded = !state.aiDraftExpanded;
        const ta = document.getElementById('va-ms-retell-ai-input');
        const btn = document.getElementById('va-ms-retell-expand-btn');
        if (ta) {
            syncAiTextareaHeight(ta);
            if (state.aiDraftExpanded) {
                ta.focus();
                ta.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
        if (btn) {
            btn.innerHTML = state.aiDraftExpanded
                ? '<i class="fa-solid fa-compress text-[11px]"></i><span>Thu gọn</span>'
                : '<i class="fa-solid fa-expand text-[11px]"></i><span>Mở rộng</span>';
        }
    }

    function onAiDraftInput(value, el = null) {
        const povKey = getEffectivePovKey();
        state.fullSpeechByPov[povKey] = value;
        syncAiTextareaHeight(el);
        const countEl = document.getElementById('va-ms-retell-wordcount');
        if (countEl) {
            const words = String(value || '').trim().split(/\s+/).filter(Boolean).length;
            countEl.textContent = `${words} từ`;
        }
    }
    

    function pullScenesToAiDraft() {
        const povKey = getEffectivePovKey();
        const segs = getCurrentPovSegments(povKey);
        const speechMap = getMap(state.sceneSpeechByPov, povKey);
        const lines = [];
        segs.forEach((_, idx) => {
            const t = String(speechMap[idx]?.text || '').trim();
            if (t) lines.push(t);
        });
        if (!lines.length) {
            if (typeof global.showToast === 'function') {
                global.showToast('Chưa có câu nói nào ở các cảnh phía trên để gom vào!', 'info');
            }
            return;
        }
        state.fullSpeechByPov[povKey] = lines.join(' ');
        renderWorkspaceOnly();
    }

    const RETELL_AI_SCHEMA = {
        type: 'OBJECT',
        properties: {
            overallScore: { type: 'NUMBER' },
            contentScore: { type: 'NUMBER' },
            tenseScore: { type: 'NUMBER' },
            naturalScore: { type: 'NUMBER' },
            summary: { type: 'STRING' },
            corrections: {
                type: 'ARRAY',
                items: {
                    type: 'OBJECT',
                    properties: {
                        said: { type: 'STRING' },
                        fix: { type: 'STRING' },
                        reason: { type: 'STRING' }
                    },
                    required: ['said', 'fix', 'reason']
                }
            },
            naturalTip: { type: 'STRING' }
        },
        required: ['overallScore', 'contentScore', 'tenseScore', 'naturalScore', 'summary', 'corrections', 'naturalTip']
    };

    function openGeminiSettingsFromRetell() {
        stopVoiceCapture(false);
        stopReplayAudio(true);
        clearTimerInterval();
        state.timerRunning = false;
        if (global.VA_MINISTORY && typeof global.VA_MINISTORY.close === 'function') {
            global.VA_MINISTORY.close();
        }
        if (global.VA_GEMINI && typeof global.VA_GEMINI.openSettings === 'function') {
            global.VA_GEMINI.openSettings();
        } else if (typeof global.openGeminiSettingsPage === 'function') {
            global.openGeminiSettingsPage();
        }
    }

    async function runAiEvaluation() {
        const povKey = getEffectivePovKey();
        if (state.recPhase === 'recording') {
            stopVoiceCapture(true);
            if (typeof global.showToast === 'function') {
                global.showToast('Đang dừng thu và gửi Whisper chép lời — chờ 1–2 giây rồi bấm Chấm chuyên sâu AI nhé!', 'info');
            }
            return;
        }
        if (state.recPhase === 'analyzing') {
            if (typeof global.showToast === 'function') {
                global.showToast('AI Whisper đang chép lời bài kể của bạn — chờ 1–2 giây nhé!', 'info');
            }
            return;
        }

        const textareaEl = document.getElementById('va-ms-retell-ai-input');
        const userRetell = (textareaEl ? textareaEl.value : getCombinedStoryTranscript(povKey)).trim();
        if (!userRetell || userRetell.split(/\s+/).length < 4) {
            if (typeof global.showToast === 'function') {
                global.showToast('Hãy bấm Micro kể lại (hoặc gõ tối thiểu 1 câu tiếng Anh) trước khi nhờ Gemini AI chấm nhé!', 'warning');
            }
            return;
        }

        const gateway = global.VA_GEMINI;
        if (!gateway || !gateway.isReady()) {
            const msg = (gateway && !gateway.isUserEnabled())
                ? 'Trợ lý Gemini AI đang tạm tắt. Đang mở trang Cài đặt Gemini AI để bạn bật lại nhé!'
                : 'Bạn chưa gắn Gemini API Key. Đang mở trang Cài đặt Gemini AI để gắn khóa miễn phí nhé!';
            if (typeof global.showToast === 'function') global.showToast(msg, 'warning');
            openGeminiSettingsFromRetell();
            return;
        }

        state.fullSpeechByPov[povKey] = userRetell;
        state.aiResultByPov[povKey] = { loading: true, error: '', data: null };
        renderWorkspaceOnly();

        const ms = ctxRef.player.activeStory;
        const activePov = ctxRef.getActivePov(povKey);
        const segs = getCurrentPovSegments(povKey);
        const referenceStory = segs.map((s, i) => `${i + 1}. ${s.en}`).join('\n');
        const targetTerms = (ms.targetWords || []).map(w => w.term).join(', ');
        const tenseDesc = activePov
            ? `${activePov.label} (${activePov.badge || ''}) — ${activePov.grammarNote || ''}`
            : 'Hiện tại đơn (thói quen)';

        const prompt = `Bạn là giáo viên tiếng Anh thân thiện cho người Việt trình độ ${ms.level || 'A1'}.
Học viên vừa tập "Tự kể lại" (Retell) câu chuyện ngắn bằng giọng nói (có thể thiếu dấu câu do nhận diện giọng nói — KHÔNG trừ điểm vì thiếu dấu chấm/phẩy hay viết hoa).

THÌ YÊU CẦU: ${tenseDesc}
TỪ KHÓA / PHRASAL VERB MỤC TIÊU: ${targetTerms}
TRUYỆN MẪU ĐỐI CHIẾU:
${referenceStory}

BÀI KỂ LẠI CỦA HỌC VIÊN:
"${userRetell}"

Hãy chấm điểm công tâm nhưng khích lệ (chấp nhận diễn đạt khác nếu đúng nghĩa và đúng thì). Trả về ĐÚNG định dạng JSON sau (không kèm văn bản thừa):
{
  "overallScore": 0-100,
  "contentScore": 0-100,
  "tenseScore": 0-100,
  "naturalScore": 0-100,
  "summary": "Nhận xét tổng quan 2 câu ngắn gọn, khích lệ bằng tiếng Việt",
  "corrections": [
    { "said": "cụm học viên nói sai", "fix": "cụm sửa chuẩn", "reason": "giải thích ngắn bằng tiếng Việt" }
  ],
  "naturalTip": "1 gợi ý ngắn giúp kể tự nhiên hơn (tiếng Việt + ví dụ EN)"
}
Lưu ý: mảng corrections tối đa 4 mục quan trọng nhất (nếu không có lỗi thì trả về mảng rỗng []).`;

        try {
            const { parsed } = await gateway.generateJSON(prompt, RETELL_AI_SCHEMA, { temperature: 0.25 });
            const normalizedData = {
                overallScore: Math.max(0, Math.min(100, Math.round(Number(parsed.overallScore) || 0))),
                contentScore: Math.max(0, Math.min(100, Math.round(Number(parsed.contentScore) || 0))),
                tenseScore: Math.max(0, Math.min(100, Math.round(Number(parsed.tenseScore) || 0))),
                naturalScore: Math.max(0, Math.min(100, Math.round(Number(parsed.naturalScore) || 0))),
                summary: String(parsed.summary || '').trim(),
                corrections: Array.isArray(parsed.corrections) ? parsed.corrections.slice(0, 4) : [],
                naturalTip: String(parsed.naturalTip || '').trim()
            };

            state.aiResultByPov[povKey] = { loading: false, error: '', data: normalizedData };

            if (normalizedData.overallScore >= PASS_AI_SCORE) {
                const checkedMap = getMap(state.checkedByPov, povKey);
                segs.forEach((_, i) => { checkedMap[i] = true; });
                grantPovRewardIfEligible(povKey, true);
            }

            renderAll();
        } catch (err) {
            state.aiResultByPov[povKey] = {
                loading: false,
                error: gateway.formatError(err),
                data: null
            };
            renderWorkspaceOnly();
        }
    }

    // ==================== ĐỒNG HỒ ĐẾM NGƯỢC 60s / 90s ====================
    function clearTimerInterval() {
        if (timerInterval) {
            clearInterval(timerInterval);
            timerInterval = null;
        }
    }

    function fmtClock(sec) {
        const s = Math.max(0, Math.ceil(Number(sec) || 0));
        const m = Math.floor(s / 60);
        const r = s % 60;
        return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
    }

    function getTimerColorState(rem) {
        if (rem <= 5) return { text: 'text-rose-600 animate-pulse', bar: 'bg-rose-500' };
        if (rem <= 15) return { text: 'text-amber-600', bar: 'bg-amber-500' };
        return { text: 'text-indigo-700', bar: 'bg-indigo-500' };
    }

    function updateTimerDomOnly() {
        const clockEl = document.getElementById('va-ms-retell-clock');
        const barEl = document.getElementById('va-ms-retell-bar');
        const tone = getTimerColorState(state.remainingSec);

        if (clockEl) {
            clockEl.textContent = fmtClock(state.remainingSec);
            clockEl.className = `font-mono text-xl sm:text-2xl font-black tracking-tight tabular-nums ${tone.text}`;
        }
        if (barEl) {
            const pct = Math.max(0, Math.min(100, (state.remainingSec / Math.max(1, state.durationSec)) * 100));
            barEl.style.width = `${pct}%`;
            barEl.className = `h-full rounded-full transition-all duration-300 ${tone.bar}`;
        }
    }

    function startTimer() {
        if (state.timerRunning) return;
        if (state.remainingSec <= 0) state.remainingSec = state.durationSec;
        state.timerRunning = true;
        state.timerFinished = false;
        clearTimerInterval();

        const startedAt = Date.now();
        const baseRemaining = state.remainingSec;

        timerInterval = setInterval(() => {
            const elapsed = (Date.now() - startedAt) / 1000;
            const nextRem = Math.max(0, baseRemaining - elapsed);
            state.remainingSec = nextRem;
            updateTimerDomOnly();

            if (nextRem <= 0) {
                clearTimerInterval();
                state.timerRunning = false;
                state.timerFinished = true;
                state.remainingSec = 0;

                const wasRecordingFull = Boolean(
                    state.recTarget && state.recTarget.type === 'full' && state.recPhase === 'recording'
                );
                if (wasRecordingFull) {
                    if (typeof global.showToast === 'function') {
                        global.showToast(`⏰ Hết ${state.durationSec} giây! Đang gửi bản thu trọn bài sang Whisper AI chấm điểm...`, 'info');
                    }
                    stopVoiceCapture(true);
                } else {
                    const segs = getCurrentPovSegments();
                    const checkedCount = segs.filter((_, i) => Boolean(getMap(state.checkedByPov)[i])).length;
                    if (typeof global.showToast === 'function') {
                        global.showToast(
                            `⏰ Hết ${state.durationSec} giây! Bạn đã hoàn thành ${checkedCount}/${segs.length} cảnh — bạn có thể bấm Chấm chuyên sâu AI bên dưới nhé!`,
                            'info'
                        );
                    }
                    renderAll();
                }
            }
        }, 250);

        renderTopOnly();
    }

    function pauseTimer() {
        clearTimerInterval();
        state.timerRunning = false;
        renderTopOnly();
    }

    function toggleTimer() {
        if (state.timerRunning) pauseTimer();
        else startTimer();
    }

    function resetTimer() {
        clearTimerInterval();
        state.timerRunning = false;
        state.timerFinished = false;
        state.remainingSec = state.durationSec;
        renderTopOnly();
    }

    function setDuration(sec) {
        const num = Number(sec);
        if (!DURATION_OPTIONS.includes(num)) return;
        clearTimerInterval();
        state.durationSec = num;
        state.remainingSec = num;
        state.timerRunning = false;
        state.timerFinished = false;
        savePrefs();
        renderTopOnly();
    }

    // ==================== TƯƠNG TÁC KHÁC ====================
    function setPov(key) {
        if (!ctxRef) return;
        const povs = ctxRef.getAvailablePovs();
        if (!povs.some(p => p.key === key)) return;
        if (getEffectivePovKey() === key) return;

        stopVoiceCapture(false);
        stopReplayAudio(true);
        ctxRef.audio.pausePlayback();
        clearTimerInterval();
        state.timerRunning = false;
        state.timerFinished = false;
        state.remainingSec = state.durationSec;

        ctxRef.player.povKey = key;
        ctxRef.player.selectedWordTerm = '';
        if (global.VA_MINISTORY && typeof global.VA_MINISTORY.closeWordInspector === 'function') {
            global.VA_MINISTORY.closeWordInspector();
        }
        renderAll();
    }

    function toggleViHint() {
        state.showVi = !state.showVi;
        savePrefs();
        renderAll();
    }

    function toggleReveal(segIdx) {
        const map = getMap(state.revealedByPov);
        map[segIdx] = !map[segIdx];
        renderWorkspaceOnly();
    }

    function toggleSceneTypeBox(segIdx) {
        const map = getMap(state.typeBoxOpenByPov);
        map[segIdx] = !map[segIdx];
        renderWorkspaceOnly();
        if (map[segIdx]) {
            setTimeout(() => {
                const el = document.getElementById(`va-ms-retell-type-${segIdx}`);
                if (el) el.focus();
            }, 30);
        }
    }

    function submitSceneTyped(segIdx) {
        const povKey = getEffectivePovKey();
        const el = document.getElementById(`va-ms-retell-type-${segIdx}`);
        const text = el ? el.value.trim() : '';
        if (!text) return;
        applySceneEvaluation(segIdx, povKey, text, true);
        getMap(state.typeBoxOpenByPov, povKey)[segIdx] = false;
        renderAll();
    }

    function toggleChecked(segIdx) {
        const povKey = getEffectivePovKey();
        const map = getMap(state.checkedByPov, povKey);
        const nextVal = !map[segIdx];
        map[segIdx] = nextVal;

        const segs = getCurrentPovSegments(povKey);
        const checkedCount = segs.filter((_, i) => Boolean(map[i])).length;

        if (nextVal && segs.length > 0 && checkedCount === segs.length) {
            if (state.timerRunning) pauseTimer();
            grantPovRewardIfEligible(povKey, false);
        }

        renderAll();
    }

    function playSample(segIdx) {
        if (!ctxRef) return;
        if (state.recPhase === 'recording') {
            stopVoiceCapture(false);
            renderAll();
        }
        stopReplayAudio(true);
        const segs = getCurrentPovSegments();
        const seg = segs[segIdx];
        if (!seg) return;

        const activePov = ctxRef.getActivePov(getEffectivePovKey());
        const isDefaultPov = !activePov || Boolean(activePov.useDefaultStory);
        ctxRef.audio.playSegmentOnce(seg, isDefaultPov);
    }

    function restartRound() {
        if (!ctxRef) return;
        stopVoiceCapture(false);
        stopReplayAudio(true);
        ctxRef.audio.pausePlayback();
        const povKey = getEffectivePovKey();
        revokePovAudioUrls(povKey);
        state.checkedByPov[povKey] = {};
        state.revealedByPov[povKey] = {};
        state.sceneSpeechByPov[povKey] = {};
        state.typeBoxOpenByPov[povKey] = {};
        state.fullSpeechByPov[povKey] = '';
        state.aiResultByPov[povKey] = null;
        resetTimer();
        renderWorkspaceOnly();
        if (typeof global.showToast === 'function') {
            global.showToast('🔄 Đã làm mới vòng tự kể — sẵn sàng bật Micro thử sức lại nhé!', 'info');
        }
    }

    // ==================== RENDER GIAO DIỆN ====================
    function scoreBadgeCls(score) {
        if (score >= 85) return 'bg-emerald-100 text-emerald-800 border-emerald-300';
        if (score >= PASS_SCENE_SCORE) return 'bg-indigo-100 text-indigo-800 border-indigo-200';
        return 'bg-amber-100 text-amber-800 border-amber-300';
    }

    function renderTop(slot, ctx) {
        ctxRef = ctx;
        if (!slot || !ctx || !ctx.player.activeStory) return;

        const { esc, safeJs } = ctx;
        const ms = ctx.player.activeStory;
        const povs = ctx.getAvailablePovs();
        const povKey = getEffectivePovKey();
        const activePov = ctx.getActivePov(povKey);
        const segs = getCurrentPovSegments(povKey);
        const checkedMap = getMap(state.checkedByPov, povKey);
        const checkedCount = segs.filter((_, i) => Boolean(checkedMap[i])).length;
        const pct = Math.max(0, Math.min(100, (state.remainingSec / Math.max(1, state.durationSec)) * 100));
        const tone = getTimerColorState(state.remainingSec);

        const isFullRecording = Boolean(state.recTarget && state.recTarget.type === 'full' && state.recPhase === 'recording');
        const isFullAnalyzing = Boolean(state.recTarget && state.recTarget.type === 'full' && state.recPhase === 'analyzing');
        const isBusyAnalyzing = state.recPhase === 'analyzing';
        const fullAudioUrl = state.fullAudioByPov[povKey] || '';
        const isReplayingFull = state.replayingKey === 'full';
        const micAvailable = hasMicSupport();

        const povBarHtml = povs.length >= 2 ? `
            <div class="space-y-1">
                <div class="grid grid-cols-3 gap-1 bg-indigo-50/80 border border-indigo-100 p-1 rounded-2xl">
                    ${povs.map(p => {
                        const isActive = p.key === povKey;
                        const doneThisPov = isPovRewarded(ms.id, p.key);
                        return `
                            <button type="button" onclick="window.VA_MS_RETELL.setPov('${safeJs(p.key)}')"
                                class="py-1.5 px-2 rounded-xl transition-all cursor-pointer flex flex-col sm:flex-row items-center justify-center sm:gap-1 leading-tight ${isActive ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-600 hover:text-indigo-700 hover:bg-white/70'}">
                                <span class="text-xs font-extrabold inline-flex items-center gap-1">
                                    <span>${esc(p.label)}</span>
                                    ${doneThisPov ? `<i class="fa-solid fa-circle-check text-[10px] ${isActive ? 'text-emerald-300' : 'text-emerald-500'}"></i>` : ''}
                                </span>
                                ${p.badge ? `<span class="text-[10px] font-bold ${isActive ? 'text-indigo-100' : 'text-slate-400'}">${esc(p.badge)}</span>` : ''}
                            </button>
                        `;
                    }).join('')}
                </div>
                <p class="text-[11px] font-semibold text-slate-500 px-1 truncate" title="${esc(activePov?.grammarNote || '')}">
                    <i class="fa-solid fa-wand-magic-sparkles text-indigo-500 mr-1"></i>
                    ${esc(activePov?.grammarNote || 'Nhìn khung từ khóa và bấm Micro kể lại bằng lời của bạn')}
                </p>
            </div>
        ` : '';

        let fullMicBtnCls = 'bg-indigo-600 hover:bg-indigo-700 text-white';
        let fullMicIcon = 'fa-microphone';
        let fullMicLabel = 'Thu trọn bài';
        if (isFullRecording) {
            fullMicBtnCls = 'bg-rose-600 hover:bg-rose-700 text-white';
            fullMicIcon = 'fa-stop';
            fullMicLabel = 'Dừng thu';
        } else if (isFullAnalyzing) {
            fullMicBtnCls = 'bg-indigo-500 text-white opacity-90 cursor-wait';
            fullMicIcon = 'fa-spinner fa-spin';
            fullMicLabel = 'Đang chấm...';
        }

        slot.innerHTML = `
            <div class="space-y-2">
                ${povBarHtml}

                <!-- Thanh Thử thách đồng hồ 60s / 90s + Thu trọn bài -->
                <div class="p-2.5 sm:p-3 rounded-2xl bg-white border ${isFullRecording ? 'border-rose-300 ring-2 ring-rose-100' : (isFullAnalyzing ? 'border-indigo-300 ring-2 ring-indigo-100' : 'border-slate-200/90')} shadow-2xs space-y-2">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <div class="flex items-center gap-2.5">
                            <span class="w-9 h-9 rounded-xl ${isFullRecording ? 'bg-rose-600 text-white animate-pulse' : (state.timerRunning ? 'bg-indigo-600 text-white' : 'bg-indigo-50 text-indigo-600')} flex items-center justify-center text-sm shrink-0 transition-colors">
                                <i class="fa-solid ${isFullRecording ? 'fa-microphone-lines' : (isFullAnalyzing ? 'fa-spinner fa-spin' : 'fa-stopwatch')}"></i>
                            </span>
                            <div>
                                <div class="flex items-center gap-2">
                                    <span id="va-ms-retell-clock" class="font-mono text-xl sm:text-2xl font-black tracking-tight tabular-nums ${tone.text}">${fmtClock(state.remainingSec)}</span>
                                    <div class="inline-flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200/80">
                                        ${DURATION_OPTIONS.map(sec => {
                                            const active = state.durationSec === sec;
                                            return `
                                                <button type="button" onclick="window.VA_MS_RETELL.setDuration(${sec})"
                                                    class="px-2 py-0.5 rounded-md text-[11px] font-extrabold transition-all cursor-pointer ${active ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-500 hover:text-indigo-700'}">
                                                    ${sec}s
                                                </button>
                                            `;
                                        }).join('')}
                                    </div>
                                </div>
                                <p class="text-[10px] sm:text-[11px] font-semibold text-slate-400 leading-tight">
                                    ${isFullRecording
                                        ? 'Đang thu giọng cả bài — kể hết các cảnh rồi bấm Dừng thu!'
                                        : (isFullAnalyzing
                                            ? 'Whisper AI đang chép lời và chấm toàn bộ các cảnh...'
                                            : (state.timerFinished ? 'Đã hết giờ — bấm Chấm chuyên sâu AI bên dưới nhé!' : (state.timerRunning ? 'Đang tính giờ — nói to liền mạch nhé!' : 'Bấm Thu trọn bài hoặc bấm Micro trên từng cảnh')))}
                                </p>
                            </div>
                        </div>

                        <div class="flex flex-wrap items-center gap-1.5">
                            ${micAvailable ? `
                                <button type="button" onclick="window.VA_MS_RETELL.toggleFullMic()" ${isBusyAnalyzing ? 'disabled' : ''}
                                    class="h-9 px-3 rounded-xl text-xs font-extrabold transition-all cursor-pointer inline-flex items-center gap-1.5 shadow-2xs disabled:opacity-60 ${fullMicBtnCls}"
                                    title="Vừa chạy đồng hồ vừa thu âm trọn bài gửi Whisper AI chấm điểm">
                                    <i class="fa-solid ${fullMicIcon} text-[11px]"></i>
                                    <span>${fullMicLabel}</span>
                                </button>
                            ` : ''}
                            ${fullAudioUrl && !isFullRecording ? `
                                <button type="button" onclick="window.VA_MS_RETELL.replayFullAudio()"
                                    class="h-9 px-2.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer inline-flex items-center gap-1 border ${isReplayingFull ? 'bg-rose-50 text-rose-700 border-rose-300' : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border-indigo-200'}"
                                    title="Nghe lại bản thu trọn bài vừa ghi">
                                    <i class="fa-solid ${isReplayingFull ? 'fa-stop' : 'fa-play'} text-[10px]"></i>
                                    <span>${isReplayingFull ? 'Dừng' : 'Nghe lại'}</span>
                                </button>
                            ` : ''}
                            <button type="button" onclick="window.VA_MS_RETELL.toggleTimer()"
                                class="h-9 px-2.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer inline-flex items-center gap-1 border ${state.timerRunning ? 'bg-amber-50 text-amber-700 border-amber-300' : 'bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 border-slate-200'}"
                                title="${state.timerRunning ? 'Tạm dừng đồng hồ' : 'Chỉ chạy đồng hồ (không bật Micro)'}">
                                <i class="fa-solid ${state.timerRunning ? 'fa-pause' : 'fa-play'} text-[10px]"></i>
                                <span class="hidden sm:inline">${state.timerRunning ? 'Dừng giờ' : 'Đếm giờ'}</span>
                            </button>
                            <button type="button" onclick="window.VA_MS_RETELL.resetTimer()"
                                class="w-9 h-9 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-600 hover:text-indigo-700 border border-slate-200 flex items-center justify-center text-xs transition-all cursor-pointer"
                                title="Đặt lại đồng hồ">
                                <i class="fa-solid fa-rotate-left"></i>
                            </button>
                        </div>
                    </div>

                    ${isFullRecording ? `
                        <div class="px-3 py-2 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-900">
                            <span id="va-ms-retell-live-full">🎙️ Đang thu trọn bài (${state.recElapsedSec}s)... Kể hết các cảnh rồi bấm "Dừng thu" để Whisper AI chấm!</span>
                        </div>
                    ` : ''}

                    ${isFullAnalyzing ? `
                        <div class="px-3 py-2 rounded-xl bg-indigo-50 border border-indigo-200 text-xs font-bold text-indigo-800 flex items-center gap-2">
                            <i class="fa-solid fa-spinner fa-spin text-indigo-600"></i>
                            <span>Đang gửi bản thu trọn bài sang Cloudflare Whisper AI để nhận diện &amp; chấm điểm...</span>
                        </div>
                    ` : ''}

                    <div class="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                        <div id="va-ms-retell-bar" class="h-full rounded-full transition-all duration-300 ${tone.bar}" style="width: ${pct}%"></div>
                    </div>

                    <div class="flex items-center justify-between gap-2 pt-0.5 text-[11px]">
                        <div class="inline-flex items-center gap-1.5 font-extrabold ${checkedCount === segs.length && segs.length > 0 ? 'text-emerald-600' : 'text-slate-600'}">
                            <i class="fa-solid fa-list-check text-indigo-500"></i>
                            <span>Đã kể: ${checkedCount}/${segs.length} cảnh</span>
                            ${isPovRewarded(ms.id, povKey)
                                ? `<span class="px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px]">+${XP_PER_POV} XP ✓</span>`
                                : `<span class="px-1.5 py-0.5 rounded-md bg-amber-50 text-amber-700 border border-amber-200 text-[10px]">+${XP_PER_POV} XP</span>`}
                        </div>
                        <div class="flex items-center gap-1.5">
                            <button type="button" onclick="window.VA_MS_RETELL.toggleViHint()"
                                class="px-2 py-1 rounded-lg border font-extrabold transition-all cursor-pointer inline-flex items-center gap-1 ${state.showVi ? 'bg-indigo-50 text-indigo-700 border-indigo-200' : 'bg-white text-slate-500 border-slate-200 hover:text-indigo-700'}"
                                title="Tắt gợi ý tiếng Việt để nâng độ khó chỉ nhìn từ khóa tiếng Anh">
                                <i class="fa-solid ${state.showVi ? 'fa-eye' : 'fa-eye-slash'} text-[10px]"></i>
                                <span>Gợi ý VI</span>
                            </button>
                            <button type="button" onclick="window.VA_MS_RETELL.restartRound()"
                                class="px-2 py-1 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200 font-extrabold transition-all cursor-pointer"
                                title="Xóa điểm & làm mới vòng tự kể">
                                Làm lại
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    function renderAiPanelHtml(povKey, activePov, ctx) {
        const { esc } = ctx;
        const combined = getCombinedStoryTranscript(povKey);
        const aiState = state.aiResultByPov[povKey] || { loading: false, error: '', data: null };
        const gateway = global.VA_GEMINI;
        const aiReady = Boolean(gateway && gateway.isReady());
        const aiDisabled = Boolean(gateway && !gateway.isUserEnabled());
        const d = aiState.data;

        let resultHtml = '';
        if (aiState.loading) {
            resultHtml = `
                <div class="p-3.5 rounded-2xl bg-indigo-50/70 border border-indigo-200 flex items-center gap-2.5 text-xs font-bold text-indigo-800">
                    <i class="fa-solid fa-spinner fa-spin text-indigo-600"></i>
                    <span>Gemini AI đang chấm độ đủ ý, chia thì và độ tự nhiên cho bài kể của bạn...</span>
                </div>
            `;
        } else if (aiState.error) {
            resultHtml = `
                <div class="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700 flex items-start gap-2">
                    <i class="fa-solid fa-circle-exclamation mt-0.5 shrink-0"></i>
                    <span>${esc(aiState.error)}</span>
                </div>
            `;
        } else if (d) {
            const passed = d.overallScore >= PASS_AI_SCORE;
            const ringCls = passed
                ? 'border-emerald-500 text-emerald-700 bg-emerald-50'
                : 'border-amber-500 text-amber-700 bg-amber-50';

            const subBar = (label, val) => `
                <div class="p-2 rounded-xl bg-white border border-slate-200/80 text-center">
                    <p class="text-[10px] font-bold text-slate-400 uppercase">${label}</p>
                    <p class="text-sm font-black ${val >= 75 ? 'text-emerald-700' : (val >= 55 ? 'text-amber-600' : 'text-rose-600')}">${val}%</p>
                </div>
            `;

            resultHtml = `
                <div class="p-3.5 sm:p-4 rounded-2xl border ${passed ? 'bg-emerald-50/50 border-emerald-200' : 'bg-amber-50/50 border-amber-200'} space-y-3">
                    <div class="flex items-center gap-3">
                        <div class="w-14 h-14 rounded-full border-[3.5px] ${ringCls} flex items-center justify-center font-black text-sm shrink-0">
                            ${d.overallScore}%
                        </div>
                        <div class="min-w-0 flex-1 space-y-0.5">
                            <div class="flex items-center gap-1.5 flex-wrap">
                                <span class="text-sm font-extrabold text-slate-900">Kết quả chấm Gemini AI</span>
                                ${passed ? `<span class="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold">Đạt chuẩn +${XP_PER_POV} XP</span>` : ''}
                            </div>
                            <p class="text-xs font-semibold text-slate-700 leading-relaxed">${esc(d.summary)}</p>
                        </div>
                    </div>

                    <div class="grid grid-cols-3 gap-2">
                        ${subBar('Đủ ý', d.contentScore)}
                        ${subBar('Đúng thì', d.tenseScore)}
                        ${subBar('Tự nhiên', d.naturalScore)}
                    </div>

                    ${d.corrections && d.corrections.length ? `
                        <div class="space-y-1.5 pt-1">
                            <p class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Điểm cần sửa nhanh</p>
                            ${d.corrections.map(c => `
                                <div class="p-2.5 rounded-xl bg-white border border-slate-200/90 text-xs space-y-0.5">
                                    <div class="flex flex-wrap items-center gap-1.5">
                                        <span class="line-through text-rose-500 font-bold">${esc(c.said || '')}</span>
                                        <i class="fa-solid fa-arrow-right text-[10px] text-slate-400"></i>
                                        <span class="text-emerald-700 font-extrabold">${esc(c.fix || '')}</span>
                                    </div>
                                    ${c.reason ? `<p class="text-[11px] text-slate-600">${esc(c.reason)}</p>` : ''}
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}

                    ${d.naturalTip ? `
                        <div class="px-3 py-2 rounded-xl bg-indigo-50/80 border border-indigo-200/80 text-xs text-indigo-950 flex items-start gap-2">
                            <i class="fa-solid fa-lightbulb text-amber-500 mt-0.5 shrink-0"></i>
                            <span><strong>Mẹo nói tự nhiên hơn:</strong> ${esc(d.naturalTip)}</span>
                        </div>
                    ` : ''}
                </div>
            `;
        }

             const wordCount = combined ? combined.split(/\s+/).filter(Boolean).length : 0;

        return `
            <div class="p-4 rounded-3xl bg-gradient-to-br from-violet-50/70 via-white to-indigo-50/60 border border-indigo-200/90 shadow-xs space-y-3">
                <div class="flex items-start justify-between gap-2">
                    <div class="flex items-center gap-2.5 min-w-0">
                        <span class="w-9 h-9 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white flex items-center justify-center text-sm shrink-0 shadow-xs">
                            <i class="fa-solid fa-wand-magic-sparkles"></i>
                        </span>
                        <div class="min-w-0">
                            <h4 class="text-sm font-extrabold text-slate-900">Chấm chuyên sâu Gemini AI</h4>
                            <p class="text-[11px] font-semibold text-slate-500">
                                Chấm toàn bài theo thì <strong>${esc(activePov?.label || 'Hiện tại')}</strong> — chấp nhận cách diễn đạt khác của riêng bạn (≥ ${PASS_AI_SCORE}% tự thưởng +${XP_PER_POV} XP)
                            </p>
                        </div>
                    </div>
                    <button id="va-ms-retell-expand-btn" type="button" onclick="window.VA_MS_RETELL.toggleAiDraftExpand()"
                        class="px-2.5 py-1.5 rounded-xl bg-white hover:bg-indigo-50 text-indigo-700 border border-indigo-200 text-[11px] font-extrabold transition-all cursor-pointer inline-flex items-center gap-1 shrink-0"
                        title="Mở rộng / Thu gọn khung chỉnh sửa bài kể">
                        <i class="fa-solid ${state.aiDraftExpanded ? 'fa-compress' : 'fa-expand'} text-[11px]"></i>
                        <span>${state.aiDraftExpanded ? 'Thu gọn' : 'Mở rộng'}</span>
                    </button>
                </div>

                <div class="space-y-1">
                    <textarea id="va-ms-retell-ai-input" rows="${state.aiDraftExpanded ? 9 : 3}" spellcheck="false"
                        onfocus="window.VA_MS_RETELL.syncAiTextareaHeight(this)"
                        oninput="window.VA_MS_RETELL.onAiDraftInput(this.value, this)"
                        placeholder="Bài kể của bạn sau khi bấm 'Thu trọn bài' hoặc nói từng cảnh sẽ tự gom vào đây (bạn cũng có thể tự gõ/chỉnh sửa trước khi nhờ AI chấm)..."
                        class="w-full p-3 rounded-2xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 bg-white text-xs sm:text-sm font-semibold text-slate-800 outline-none resize-y overflow-y-auto transition-[height] duration-150 leading-relaxed">${esc(combined)}</textarea>
                    <div class="flex items-center justify-between px-1 text-[11px] font-semibold text-slate-400">
                        <span>Chạm vào ô để sửa trực tiếp — khung tự giãn theo nội dung</span>
                        <span id="va-ms-retell-wordcount" class="font-bold text-indigo-600">${wordCount} từ</span>
                    </div>
                </div>   
        

                <div class="flex flex-wrap items-center justify-between gap-2">
                    <button type="button" onclick="window.VA_MS_RETELL.pullScenesToAiDraft()"
                        class="px-3 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-600 border border-slate-200 text-xs font-extrabold transition-all cursor-pointer inline-flex items-center gap-1.5"
                        title="Gom toàn bộ các câu bạn vừa nói ở các cảnh trên vào khung này">
                        <i class="fa-solid fa-arrows-down-to-line text-[11px]"></i>
                        <span>Gom từ các cảnh</span>
                    </button>
                    <button type="button" onclick="window.VA_MS_RETELL.runAiEvaluation()" ${aiState.loading ? 'disabled' : ''}
                        class="flex-1 sm:flex-initial px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 disabled:opacity-60 text-white text-xs sm:text-sm font-extrabold shadow-xs transition-all cursor-pointer inline-flex items-center justify-center gap-1.5">
                        <i class="fa-solid ${aiState.loading ? 'fa-spinner fa-spin' : 'fa-sparkles'} text-xs"></i>
                        <span>${aiState.loading ? 'Đang chấm...' : 'Chấm chuyên sâu AI'}</span>
                    </button>
                </div>
                ${!aiReady ? `
                    <div class="text-[11px] font-semibold text-amber-800 bg-amber-50 border border-amber-200/80 px-3 py-2.5 rounded-2xl flex flex-wrap items-center justify-between gap-2">
                        <span class="flex-1 min-w-[200px] leading-relaxed">
                            <i class="fa-solid ${aiDisabled ? 'fa-circle-pause' : 'fa-key'} mr-1 text-amber-600"></i>${aiDisabled
                                ? 'Trợ lý Gemini AI đang tạm tắt — bật lại để dùng Mức 2 nhé.'
                                : 'Bạn chưa nhập Gemini API Key — gắn khóa miễn phí để kích hoạt Mức 2 (Mức 1 chấm Micro vẫn dùng miễn phí bình thường).'}
                        </span>
                        <button type="button" onclick="window.VA_MS_RETELL.openGeminiSettings()"
                            class="shrink-0 px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-[11px] font-extrabold transition-all cursor-pointer inline-flex items-center gap-1.5">
                            <i class="fa-solid fa-sliders text-[10px]"></i>
                            <span>Mở cài đặt Gemini AI</span>
                        </button>
                    </div>
                ` : ''}

                ${resultHtml}
            </div>
        `;
    }

    function renderWorkspace(slot, ctx) {
        ctxRef = ctx;
        if (!slot || !ctx || !ctx.player.activeStory) return;

        const { esc, safeJs, highlightTargetWordsHTML } = ctx;
        const ms = ctx.player.activeStory;
        const povs = ctx.getAvailablePovs();
        const povKey = getEffectivePovKey();
        const activePov = ctx.getActivePov(povKey);
        const isDefaultPov = !activePov || Boolean(activePov.useDefaultStory);
        const segs = getCurrentPovSegments(povKey);
        const checkedMap = getMap(state.checkedByPov, povKey);
        const revealedMap = getMap(state.revealedByPov, povKey);
        const speechMap = getMap(state.sceneSpeechByPov, povKey);
        const sceneAudioMap = getMap(state.sceneAudioByPov, povKey);
        const typeBoxMap = getMap(state.typeBoxOpenByPov, povKey);
        const micAvailable = hasMicSupport();
        const isBusyAnalyzing = state.recPhase === 'analyzing';

        if (!segs.length) {
            slot.innerHTML = `<div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center text-xs text-slate-500">Chưa có dữ liệu câu chuyện để luyện tự kể.</div>`;
            return;
        }

        const checkedCount = segs.filter((_, i) => Boolean(checkedMap[i])).length;
        const allDone = checkedCount === segs.length;

        const nextUnfinishedPov = povs.find(p => p.key !== povKey && !isPovRewarded(ms.id, p.key));
        const nextAnyPov = povs.find(p => p.key !== povKey);
        const suggestedPov = nextUnfinishedPov || nextAnyPov;

        const completionCardHtml = allDone ? `
            <div class="p-4 rounded-3xl bg-gradient-to-br from-emerald-50 via-teal-50/70 to-white border-2 border-emerald-300 shadow-xs space-y-2.5">
                <div class="flex items-center gap-2.5">
                    <span class="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center text-base shrink-0 shadow-xs">
                        <i class="fa-solid fa-trophy"></i>
                    </span>
                    <div class="min-w-0">
                        <h4 class="text-sm sm:text-base font-extrabold text-emerald-950">
                            Hoàn thành trọn bộ ${segs.length} cảnh${activePov ? ` — Thì ${esc(activePov.label)}` : ''}!
                        </h4>
                        <p class="text-xs font-semibold text-emerald-800/90">
                            Bạn vừa biến từ vựng thụ động thành phản xạ nói chủ động rồi đó.
                        </p>
                    </div>
                </div>
                <div class="flex flex-wrap items-center gap-2">
                    ${suggestedPov ? `
                        <button type="button" onclick="window.VA_MS_RETELL.setPov('${safeJs(suggestedPov.key)}')"
                            class="flex-1 py-2 px-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold transition-all cursor-pointer inline-flex items-center justify-center gap-1.5">
                            <span>Thử thách tiếp: ${esc(suggestedPov.label)} (${esc(suggestedPov.badge || '')})</span>
                            <i class="fa-solid fa-arrow-right text-[11px]"></i>
                        </button>
                    ` : ''}
                    <button type="button" onclick="window.VA_MS_RETELL.restartRound()"
                        class="py-2 px-3.5 rounded-xl bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-extrabold transition-all cursor-pointer">
                        <i class="fa-solid fa-rotate-left mr-1"></i>Kể lại vòng mới
                    </button>
                </div>
            </div>
        ` : '';

        const cardsHtml = segs.map((seg, idx) => {
            const isChecked = Boolean(checkedMap[idx]);
            const isRevealed = Boolean(revealedMap[idx]);
            const isRecordingThis = Boolean(state.recTarget && state.recTarget.type === 'scene' && state.recTarget.segIdx === idx && state.recPhase === 'recording');
            const isAnalyzingThis = Boolean(state.recTarget && state.recTarget.type === 'scene' && state.recTarget.segIdx === idx && state.recPhase === 'analyzing');
            const speechRes = speechMap[idx] || null;
            const sceneAudioUrl = sceneAudioMap[idx] || '';
            const isReplayingThis = state.replayingKey === `scene_${idx}`;
            const typeBoxOpen = Boolean(typeBoxMap[idx]);
            const keywords = extractKeywordsForSegment(seg, idx, povKey);
            const povChanges = (!isDefaultPov && Array.isArray(seg.changes)) ? seg.changes : [];

            const chipsHtml = keywords.map(kw => {
                const isHit = Boolean(speechRes?.hitKeys?.[kw.key]);
                const tenseWarn = speechRes?.tenseWarnKeys?.[kw.key] || '';

                if (isHit && tenseWarn) {
                    const clickAttr = kw.term ? `onclick="window.VA_MINISTORY.inspectWord('${safeJs(kw.term)}')"` : '';
                    return `<button type="button" ${clickAttr}
                        class="px-2.5 py-1 rounded-xl bg-amber-100 text-amber-900 border-2 border-amber-400 text-xs sm:text-[13px] font-extrabold transition-all cursor-pointer inline-flex items-center gap-1"
                        title="Đã nói trúng từ nhưng cần chia thì thành '${esc(tenseWarn)}'">
                        <i class="fa-solid fa-triangle-exclamation text-[10px] text-amber-600"></i>
                        <span>${esc(kw.label)}</span>
                    </button>`;
                }

                if (isHit) {
                    const clickAttr = kw.term ? `onclick="window.VA_MINISTORY.inspectWord('${safeJs(kw.term)}')"` : '';
                    return `<button type="button" ${clickAttr}
                        class="px-2.5 py-1 rounded-xl bg-emerald-100 text-emerald-800 border border-emerald-400 text-xs sm:text-[13px] font-extrabold transition-all cursor-pointer inline-flex items-center gap-1"
                        title="Đã nói trúng từ khóa này!">
                        <i class="fa-solid fa-check text-[10px] text-emerald-600"></i>
                        <span>${esc(kw.label)}</span>
                    </button>`;
                }

                if (kw.type === 'pv') {
                    return `<button type="button" onclick="window.VA_MINISTORY.inspectWord('${safeJs(kw.term)}')"
                        class="px-2.5 py-1 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 text-xs sm:text-[13px] font-extrabold transition-all cursor-pointer"
                        title="Phrasal Verb (dạng nguyên mẫu) • Chạm để nghe & tra SRS">
                        ${esc(kw.label)}
                    </button>`;
                }
                if (kw.type === 'core') {
                    return `<button type="button" onclick="window.VA_MINISTORY.inspectWord('${safeJs(kw.term)}')"
                        class="px-2.5 py-1 rounded-xl bg-amber-50 hover:bg-amber-100 text-slate-900 border border-amber-200/90 text-xs sm:text-[13px] font-extrabold transition-all cursor-pointer"
                        title="Từ cốt lõi (dạng nguyên mẫu) • Chạm để nghe & tra SRS">
                        ${esc(kw.label)}
                    </button>`;
                }
                return `<span class="px-2.5 py-1 rounded-xl bg-slate-100 text-slate-700 border border-slate-200/90 text-xs sm:text-[13px] font-bold"
                    title="Mốc thời gian / gợi ý mạch truyện">
                    ${esc(kw.label)}
                </span>`;
            }).join('');

            let sceneMicCls = 'bg-indigo-600 hover:bg-indigo-700 text-white border-indigo-600 shadow-2xs';
            let sceneMicIcon = 'fa-microphone';
            let sceneMicLabel = 'Nói để chấm';
            if (isRecordingThis) {
                sceneMicCls = 'bg-rose-600 text-white border-rose-600 shadow-xs';
                sceneMicIcon = 'fa-stop';
                sceneMicLabel = 'Dừng & Chấm';
            } else if (isAnalyzingThis) {
                sceneMicCls = 'bg-indigo-500 text-white border-indigo-500 opacity-90 cursor-wait';
                sceneMicIcon = 'fa-spinner fa-spin';
                sceneMicLabel = 'Đang chấm...';
            }

            return `
                <div class="p-3.5 sm:p-4 rounded-2xl border transition-all space-y-2.5 ${isRecordingThis ? 'bg-rose-50/40 border-rose-300 ring-2 ring-rose-100' : (isAnalyzingThis ? 'bg-indigo-50/40 border-indigo-300 ring-2 ring-indigo-100' : (isChecked ? 'bg-emerald-50/45 border-emerald-300 ring-1 ring-emerald-200/70' : 'bg-white border-slate-200/90 shadow-2xs'))}">
                    <div class="flex items-center justify-between gap-2">
                        <div class="flex items-center gap-2">
                            <span class="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider ${isChecked ? 'text-emerald-700' : 'text-slate-400'}">
                                <span class="w-5 h-5 rounded-lg ${isChecked ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500'} inline-flex items-center justify-center font-mono text-[10px]">${idx + 1}</span>
                                <span>Cảnh #${idx + 1}</span>
                            </span>
                            ${speechRes ? `
                                <span class="px-2 py-0.5 rounded-full border text-[10px] font-extrabold ${scoreBadgeCls(speechRes.score)}">
                                    ${speechRes.score}% (${speechRes.matchedWords ?? speechRes.kwHits}/${speechRes.totalWords ?? speechRes.kwTotal} từ)
                                </span>
                            ` : ''}
                        </div>
                        <button type="button" onclick="window.VA_MS_RETELL.toggleChecked(${idx})"
                            class="px-2.5 py-1 rounded-xl border text-[11px] font-extrabold transition-all cursor-pointer inline-flex items-center gap-1.5 ${isChecked ? 'bg-emerald-600 text-white border-emerald-600 shadow-2xs' : 'bg-slate-50 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 border-slate-200'}">
                            <i class="${isChecked ? 'fa-solid fa-circle-check' : 'fa-regular fa-circle'} text-xs"></i>
                            <span>${isChecked ? 'Đã kể xong' : 'Đã kể được'}</span>
                        </button>
                    </div>

                    ${state.showVi && seg.vi ? `
                        <p class="text-xs sm:text-sm font-semibold text-slate-700 leading-snug">
                            ${esc(seg.vi)}
                        </p>
                    ` : ''}

                    <div class="flex flex-wrap items-center gap-1.5">
                        ${chipsHtml}
                    </div>

                    ${isRecordingThis ? `
                        <div class="px-3 py-2 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-900 flex items-start gap-2">
                            <i class="fa-solid fa-microphone-lines text-rose-500 mt-0.5 animate-pulse shrink-0"></i>
                            <span id="va-ms-retell-live-scene-${idx}">🎙️ Đang thu (${state.recElapsedSec}s)... Đọc xong hãy bấm "Dừng &amp; Chấm" (hoặc im lặng 2 giây để tự chấm)!</span>
                        </div>
                    ` : ''}

                    ${isAnalyzingThis ? `
                        <div class="px-3 py-2 rounded-xl bg-indigo-50 border border-indigo-200 text-xs font-bold text-indigo-800 flex items-center gap-2">
                            <i class="fa-solid fa-spinner fa-spin text-indigo-600 shrink-0"></i>
                            <span>Whisper AI đang phân tích giọng đọc Cảnh #${idx + 1}...</span>
                        </div>
                    ` : ''}

                    ${!isRecordingThis && !isAnalyzingThis && speechRes && speechRes.text ? `
                        <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                            ${!speechRes.fromFullRecording ? `
                                <p class="text-xs text-slate-700 leading-relaxed">
                                    <span class="font-extrabold text-slate-400 uppercase text-[10px] mr-1">Bạn nói:</span>
                                    ${(speechRes.spokenWordDiff && speechRes.spokenWordDiff.length)
                                        ? speechRes.spokenWordDiff.map(tok => {
                                            if (tok.status === 'exact') {
                                                return `<span class="font-bold text-emerald-700">${esc(tok.word)}</span>`;
                                            }
                                            if (tok.status === 'tense_error') {
                                                return `<span class="font-extrabold text-amber-800 bg-amber-100 px-1 rounded underline decoration-amber-500" title="Đúng gốc từ nhưng chưa chia đúng thì">${esc(tok.word)}</span>`;
                                            }
                                            return `<span class="font-bold text-rose-600 bg-rose-50 px-1 rounded" title="Từ lệch hoặc thừa so với câu gốc">${esc(tok.word)}</span>`;
                                        }).join(' ')
                                        : `<span class="font-bold text-slate-900">"${esc(speechRes.text)}"</span>`}
                                </p>
                                <p class="text-[11px] font-semibold text-slate-500">
                                    Khớp câu gốc theo thì: <strong class="text-slate-700">${speechRes.matchedWords}/${speechRes.totalWords} từ</strong>${speechRes.missingWords > 0 ? ` • Thiếu <strong>${speechRes.missingWords}</strong> từ` : ''}${speechRes.tenseErrorWords > 0 ? ` • Sai dạng từ/thì: <strong class="text-amber-700">${speechRes.tenseErrorWords}</strong>` : ''}
                                </p>
                            ` : `
                                <p class="text-[11px] font-bold text-indigo-700">
                                    <i class="fa-solid fa-microphone-lines mr-1"></i>Đã chấm từ bản Thu trọn bài (khớp ${speechRes.matchedWords}/${speechRes.totalWords} từ câu gốc)
                                </p>
                            `}
                            ${speechRes.missedChanges && speechRes.missedChanges.length ? `
                                <p class="text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200/80 px-2 py-1 rounded-lg">
                                    <i class="fa-solid fa-triangle-exclamation text-amber-500 mr-1"></i>
                                    Chú ý chia thì: <span class="font-extrabold">${esc(speechRes.missedChanges.join(', '))}</span>
                                </p>
                            ` : ''}
                        </div>
                    ` : ''}

                    ${typeBoxOpen ? `
                        <div class="flex items-center gap-1.5">
                            <input id="va-ms-retell-type-${idx}" type="text" autocomplete="off" spellcheck="false"
                                value="${esc(speechRes && !speechRes.fromFullRecording ? speechRes.text : '')}"
                                onkeydown="if (event.key === 'Enter') { event.preventDefault(); window.VA_MS_RETELL.submitSceneTyped(${idx}); }"
                                placeholder="Gõ câu bạn tự kể cho Cảnh #${idx + 1} rồi bấm Enter..."
                                class="flex-1 px-3 py-2 rounded-xl border border-indigo-300 bg-white text-xs sm:text-sm font-semibold text-slate-900 outline-none focus:ring-2 focus:ring-indigo-100" />
                            <button type="button" onclick="window.VA_MS_RETELL.submitSceneTyped(${idx})"
                                class="px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold cursor-pointer shrink-0">
                                Chấm
                            </button>
                        </div>
                    ` : ''}

                    ${isRevealed ? `
                        <div class="p-3 rounded-xl bg-indigo-50/70 border border-indigo-200/80 space-y-1">
                            <span class="text-[10px] font-extrabold uppercase tracking-wider text-indigo-600">Câu mẫu đối chiếu</span>
                            <p class="text-sm sm:text-[15px] font-bold text-slate-900 leading-relaxed">
                                ${highlightTargetWordsHTML(seg.en, ms.targetWords, povChanges)}
                            </p>
                        </div>
                    ` : ''}

                    <div class="flex flex-wrap items-center justify-between gap-1.5 pt-0.5">
                        <div class="flex flex-wrap items-center gap-1.5">
                            ${micAvailable ? `
                                <button type="button" onclick="window.VA_MS_RETELL.toggleSceneMic(${idx})" ${isBusyAnalyzing ? 'disabled' : ''}
                                    class="px-3 py-1.5 rounded-xl border text-xs font-extrabold transition-all cursor-pointer inline-flex items-center gap-1.5 disabled:opacity-60 ${sceneMicCls}"
                                    title="Bấm nói tiếng Anh để Whisper AI chấm từ khóa và chia thì">
                                    <i class="fa-solid ${sceneMicIcon} text-[11px]"></i>
                                    <span>${sceneMicLabel}</span>
                                </button>
                            ` : ''}
                            ${sceneAudioUrl && !isRecordingThis ? `
                                <button type="button" onclick="window.VA_MS_RETELL.replaySceneAudio(${idx})"
                                    class="px-2.5 py-1.5 rounded-xl border text-xs font-extrabold transition-all cursor-pointer inline-flex items-center gap-1 ${isReplayingThis ? 'bg-rose-50 text-rose-700 border-rose-300' : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border-indigo-200'}"
                                    title="Nghe lại giọng bạn vừa thu cho cảnh này">
                                    <i class="fa-solid ${isReplayingThis ? 'fa-stop' : 'fa-play'} text-[10px]"></i>
                                    <span>${isReplayingThis ? 'Đang phát' : 'Giọng bạn'}</span>
                                </button>
                            ` : ''}
                            <button type="button" onclick="window.VA_MS_RETELL.toggleSceneTypeBox(${idx})"
                                class="px-2.5 py-1.5 rounded-xl border text-xs font-extrabold transition-all cursor-pointer inline-flex items-center gap-1 ${typeBoxOpen ? 'bg-indigo-50 text-indigo-700 border-indigo-200' : 'bg-slate-50 hover:bg-indigo-50 text-slate-600 hover:text-indigo-700 border-slate-200'}"
                                title="Gõ câu tự kể để chấm (dùng khi không có Micro)">
                                <i class="fa-solid fa-pen text-[10px]"></i>
                                <span>Gõ</span>
                            </button>
                            <button type="button" onclick="window.VA_MS_RETELL.toggleReveal(${idx})"
                                class="px-2.5 py-1.5 rounded-xl border text-xs font-extrabold transition-all cursor-pointer inline-flex items-center gap-1 ${isRevealed ? 'bg-indigo-50 text-indigo-700 border-indigo-200' : 'bg-slate-50 hover:bg-indigo-50 text-slate-600 hover:text-indigo-700 border-slate-200'}">
                                <i class="fa-regular ${isRevealed ? 'fa-eye-slash' : 'fa-eye'} text-xs"></i>
                                <span>${isRevealed ? 'Ẩn mẫu' : 'Xem mẫu'}</span>
                            </button>
                        </div>
                        <button type="button" onclick="window.VA_MS_RETELL.playSample(${idx})"
                            class="px-2.5 py-1.5 rounded-xl bg-slate-50 hover:bg-indigo-600 text-slate-700 hover:text-white border border-slate-200 hover:border-indigo-600 text-xs font-extrabold transition-all cursor-pointer inline-flex items-center gap-1.5"
                            title="Nghe câu mẫu để kiểm tra ngữ điệu">
                            <i class="fa-solid fa-volume-high text-[11px]"></i>
                            <span>Nghe mẫu</span>
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        slot.innerHTML = `
            <p class="text-[11px] font-semibold text-slate-400 px-1">
                ${isDefaultPov
                    ? 'Bấm <strong>🎙️ Nói để chấm</strong> từng cảnh (đạt ≥ ' + PASS_SCENE_SCORE + '% tự tích xanh) hoặc <strong>Thu trọn bài</strong> ở trên rồi chấm chuyên sâu AI bên dưới.'
                    : 'Chip giữ nguyên mẫu để bạn tự chia theo thì <strong>' + esc(activePov?.label || '') + '</strong> • Nói trúng từ khóa chip sẽ tự bật xanh lá!'}
            </p>
            ${completionCardHtml}
            <div class="space-y-2.5">
                ${cardsHtml}
            </div>
            ${renderAiPanelHtml(povKey, activePov, ctx)}
        `;
            syncAiTextareaHeight();
    }

    function renderTopOnly() {
        const slot = document.getElementById('va-ms-plugin-top');
        if (slot && ctxRef) renderTop(slot, ctxRef);
    }

    function renderWorkspaceOnly() {
        const slot = document.getElementById('va-ms-plugin-workspace');
        if (slot && ctxRef) renderWorkspace(slot, ctxRef);
    }

    function renderAll() {
        renderTopOnly();
        renderWorkspaceOnly();
    }

    // ==================== VÒNG ĐỜI & ĐĂNG KÝ PLUGIN TAB 5 ====================
    function onReset(ctx) {
        ctxRef = ctx;
        loadPrefs();
        stopVoiceCapture(false);
        stopReplayAudio(true);
        revokeAllAudioUrls();
        clearTimerInterval();
        state.timerRunning = false;
        state.timerFinished = false;
        state.remainingSec = state.durationSec;
        state.checkedByPov = {};
        state.revealedByPov = {};
        state.sceneSpeechByPov = {};
        state.typeBoxOpenByPov = {};
        state.fullSpeechByPov = {};
        state.aiResultByPov = {};
        state.keywordCache = {};
        state.aiDraftExpanded = false;
    }

    function onEnter(ctx) {
        ctxRef = ctx;
        loadPrefs();
        if (!state.timerRunning && state.remainingSec <= 0) {
            state.remainingSec = state.durationSec;
        }
    }

    function onLeave() {
        stopVoiceCapture(false);
        stopReplayAudio(true);
        clearTimerInterval();
        state.timerRunning = false;
    }

    function onKeydown(e) {
        const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
        if (tag === 'button' || tag === 'input' || tag === 'textarea') return false;
        if (e.code === 'Space') {
            e.preventDefault();
            toggleTimer();
            return true;
        }
        return false;
    }

    const retellTabDef = {
        key: 'retell',
        label: 'Tự kể lại',
        icon: 'fa-microphone-lines',
        hideFooter: true,
        hideWordInspector: false,
        isAvailable: (ms) => Array.isArray(ms?.storySegments) && ms.storySegments.length > 0,
        renderTop,
        render: renderWorkspace,
        onReset,
        onEnter,
        onLeave,
        onKeydown
    };

    global.VA_MS_RETELL = {
        setPov,
        setDuration,
        toggleTimer,
        resetTimer,
        toggleViHint,
        toggleReveal,
        toggleChecked,
        playSample,
        restartRound,
        toggleSceneMic,
        toggleFullMic,
        replaySceneAudio,
        replayFullAudio,
        toggleSceneTypeBox,
        submitSceneTyped,
        onAiDraftInput,
        toggleAiDraftExpand,     
        syncAiTextareaHeight,     
        pullScenesToAiDraft,
        runAiEvaluation,
        openGeminiSettings: openGeminiSettingsFromRetell
    };

    if (global.VA_MINISTORY && typeof global.VA_MINISTORY.registerTab === 'function') {
        global.VA_MINISTORY.registerTab(retellTabDef);
    } else {
        global._VA_MS_PENDING_TABS = Array.isArray(global._VA_MS_PENDING_TABS) ? global._VA_MS_PENDING_TABS : [];
        global._VA_MS_PENDING_TABS.push(retellTabDef);
    }
})(window);