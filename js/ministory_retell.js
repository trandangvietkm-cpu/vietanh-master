/**
 * MODULE PLUGIN (TAB 5): TỰ KỂ LẠI — MỨC 1 (MICRO CHẤM TỪ KHÓA & CHIA THÌ) + MỨC 2 (GEMINI AI)
 * File: js/ministory_retell.js
 * - Mức 1 (0 đồng): Thu giọng nói qua Web Speech API (theo từng cảnh hoặc thu trọn bài kèm đồng hồ 60s/90s),
 *   so khớp từ khóa bằng VA_WORD_MATCHER (nói trúng bật xanh chip), kiểm tra chia đúng thì qua seg.changes,
 *   tự tích xanh cảnh đạt >= 65% và thưởng riêng +15 XP cho mỗi thì hoàn thành.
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

    const SpeechRecCtor = global.SpeechRecognition || global.webkitSpeechRecognition || null;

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

    // Nhận chuẩn mốc thời gian & giờ giấc kể cả khi theo sau bởi dấu chấm/phẩy/chấm than (vd: six a.m., nine a.m.!)
    const TIME_CUE_REGEX = /(?:(?:\b(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\d{1,2})(?::\d{2})?\s*(?:a\.m\.|p\.m\.|am|pm))(?=$|[\s,.;:!?])|\b(?:every|yesterday|tomorrow|tonight|today|later|soon|never|always|usually|often|sometimes)\b)/gi;

    let ctxRef = null;
    let timerInterval = null;
    let activeRec = null;

    const state = {
        durationSec: 60,
        remainingSec: 60,
        timerRunning: false,
        timerFinished: false,
        showVi: true,

        // Trạng thái theo từng thì (povKey)
        checkedByPov: {},      // { [povKey]: { [segIdx]: true } }
        revealedByPov: {},     // { [povKey]: { [segIdx]: true } }
        sceneSpeechByPov: {},  // { [povKey]: { [segIdx]: { text, score, hitKeys, missedChanges, kwHits, kwTotal } } }
        typeBoxOpenByPov: {},  // { [povKey]: { [segIdx]: true } }
        fullSpeechByPov: {},   // { [povKey]: string }
        aiResultByPov: {},     // { [povKey]: { loading, error, data } }
        keywordCache: {},

        // Trạng thái micro đang thu
        recTarget: null,       // null | { type: 'scene', segIdx, povKey } | { type: 'full', povKey }
        recFinalText: '',
        recInterimText: ''
    };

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

    // ==================== CHUẨN HÓA LỜI NÓI & TRÍCH XUẤT KHUNG TỪ KHÓA ====================
    function escapeRe(s) {
        return String(s || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    function normalizeSpeechText(raw) {
        let s = String(raw || '').toLowerCase().replace(/[’‘`]/g, "'");
        // Mở rộng dạng viết tắt hay gặp khi nhận diện giọng nói
        s = s.replace(/\b(he|she|it|i|we|you|they|minh|lan)'ll\b/g, '$1 will');
        s = s.replace(/\bwon't\b/g, 'will not');
        s = s.replace(/\bdoesn't\b/g, 'does not');
        s = s.replace(/\bdidn't\b/g, 'did not');
        // Chuẩn hóa giờ giấc: "6:00 a.m." / "6 a.m." / "six a.m." -> "6 am"
        s = s.replace(/\b(\d{1,2}):00\s*(a\.?m\.?|p\.?m\.?)\b/gi, '$1 $2');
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

    function extractKeywordsForSegment(seg, segIdx, povKey) {
        const ms = ctxRef?.player?.activeStory;
        if (!seg || !seg.en || !ms) return [];

        const cacheKey = `${ms.id || 'ms'}_${povKey}_${segIdx}`;
        if (state.keywordCache[cacheKey]) return state.keywordCache[cacheKey];

        const sentence = String(seg.en);
        const targetWords = Array.isArray(ms.targetWords) ? ms.targetWords : [];
        const items = [];

        // 1. Từ vựng mục tiêu & Phrasal Verb -> luôn hiện DẠNG NGUYÊN MẪU (Cách 1)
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

        // 2. Mốc thời gian & giờ giấc (Every, Yesterday, Tomorrow, six a.m., nine a.m., Later...)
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

        // 3. Dự phòng nếu câu quá ít từ khóa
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

    // ==================== MỨC 1: CHẤM ĐIỂM TỪ KHÓA + CHIA THÌ TỨC THÌ ====================
    function evaluateSceneSpeech(seg, segIdx, povKey, spokenText) {
        const cleanText = String(spokenText || '').trim();
        const normSpoken = normalizeSpeechText(cleanText);
        const keywords = extractKeywordsForSegment(seg, segIdx, povKey);
        const activePov = ctxRef?.getActivePov(povKey);
        const isDefaultPov = !activePov || Boolean(activePov.useDefaultStory);
        const povChanges = (!isDefaultPov && Array.isArray(seg.changes)) ? seg.changes.filter(Boolean) : [];

        const hitKeys = {};
        const tenseWarnKeys = {};
        let kwHits = 0;

        keywords.forEach(kw => {
            let matched = false;
            if ((kw.type === 'pv' || kw.type === 'core') && kw.wordObj && global.VA_WORD_MATCHER && typeof global.VA_WORD_MATCHER.matchesTerm === 'function') {
                matched = global.VA_WORD_MATCHER.matchesTerm(cleanText, kw.wordObj) || containsPhraseNormalized(normSpoken, kw.label);
            } else {
                matched = containsPhraseNormalized(normSpoken, kw.label) || containsPhraseNormalized(normSpoken, kw.expectedSurface);
            }
            if (matched) {
                hitKeys[kw.key] = true;
                kwHits++;
                // Nếu đang ở thì Quá khứ/Tương lai và chip này nằm trong danh sách đổi thì mà người học đọc nhầm nguyên mẫu -> nhắc chia thì
                if (!isDefaultPov && kw.expectedSurface && normalizeSpeechText(kw.expectedSurface) !== normalizeSpeechText(kw.label)) {
                    if (!containsPhraseNormalized(normSpoken, kw.expectedSurface)) {
                        tenseWarnKeys[kw.key] = kw.expectedSurface;
                    }
                }
            }
        });

        // Kiểm tra các điểm đổi thì (seg.changes)
        const missedChanges = [];
        let changeHits = 0;
        const hasWillInSpoken = /\bwill\b/i.test(normSpoken);

        povChanges.forEach(ch => {
            const normCh = normalizeSpeechText(ch);
            let ok = containsPhraseNormalized(normSpoken, ch);
            // Ở thì Tương lai, cho phép lược bớt "will" lặp lại ở vế sau nếu câu đã có "will" (vd: "will check ... and order")
            if (!ok && normCh.startsWith('will ') && hasWillInSpoken) {
                ok = containsPhraseNormalized(normSpoken, normCh.slice(5));
            }
            if (ok) changeHits++;
            else missedChanges.push(ch);
        });

        // Tính độ phủ từ nội dung bổ trợ (giúp phân biệt nói trọn câu vs đọc rời 1-2 từ khóa)
        const expectedContent = normalizeSpeechText(seg.en)
            .split(' ')
            .filter(w => w.length >= 3 && !FALLBACK_STOPWORDS.has(w));
        const uniqueExpected = Array.from(new Set(expectedContent));
        const spokenWordSet = new Set(normSpoken.split(' ').filter(Boolean));
        const contentHits = uniqueExpected.filter(w => spokenWordSet.has(w)).length;
        const contentRatio = uniqueExpected.length ? (contentHits / uniqueExpected.length) : 0;

        const kwTotal = keywords.length;
        const kwRatio = kwTotal ? (kwHits / kwTotal) : contentRatio;
        const tenseRatio = povChanges.length ? (changeHits / povChanges.length) : 1;

        let score = 0;
        if (normSpoken.length > 0) {
            if (povChanges.length > 0) {
                score = Math.round((kwRatio * 0.58 + tenseRatio * 0.30 + contentRatio * 0.12) * 100);
            } else {
                score = Math.round((kwRatio * 0.78 + contentRatio * 0.22) * 100);
            }
            score = Math.max(0, Math.min(100, score));
        }

        return {
            text: cleanText,
            score,
            hitKeys,
            tenseWarnKeys,
            missedChanges,
            kwHits,
            kwTotal,
            tenseHits: changeHits,
            tenseTotal: povChanges.length
        };
    }

    function applySceneEvaluation(segIdx, povKey, spokenText, showFeedbackToast = false) {
        const segs = getCurrentPovSegments(povKey);
        const seg = segs[segIdx];
        if (!seg) return null;

        const result = evaluateSceneSpeech(seg, segIdx, povKey, spokenText);
        const speechMap = getMap(state.sceneSpeechByPov, povKey);
        speechMap[segIdx] = result;

        const checkedMap = getMap(state.checkedByPov, povKey);
        const wasAllDone = segs.every((_, i) => Boolean(checkedMap[i]));

        if (result.score >= PASS_SCENE_SCORE) {
            checkedMap[segIdx] = true;
            if (showFeedbackToast && typeof global.showToast === 'function') {
                global.showToast(`✅ Cảnh #${segIdx + 1} đạt ${result.score}% — tự động tích hoàn thành!`, 'success');
            }
        } else if (showFeedbackToast && result.text && typeof global.showToast === 'function') {
            global.showToast(`Cảnh #${segIdx + 1} đạt ${result.score}% (cần ≥ ${PASS_SCENE_SCORE}% để tự tích). Thử nói lại thêm từ khóa nhé!`, 'info');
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
            const evalRes = evaluateSceneSpeech(seg, idx, povKey, clean);
            const speechMap = getMap(state.sceneSpeechByPov, povKey);
            const prev = speechMap[idx];
            // Chỉ ghi đè nếu điểm cao hơn hoặc cảnh chưa từng có bài nói riêng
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
                `🎙️ Đã ghi nhận bài kể trọn mạch! Tự động đạt ${passedCount}/${segs.length} cảnh — bạn có thể bấm "Chấm chuyên sâu AI" bên dưới nhé.`,
                'info'
            );
        }
    }

    // ==================== WEB SPEECH API (MICRO TRỰC TIẾP) ====================
    function stopSpeechRecognition(applyCurrentText = false) {
        const target = state.recTarget;
        const combined = `${state.recFinalText} ${state.recInterimText}`.trim();

        if (activeRec) {
            const recRef = activeRec;
            activeRec = null;
            recRef.onresult = null;
            recRef.onerror = null;
            recRef.onend = null;
            try { recRef.stop(); } catch (e) {}
        }

        state.recTarget = null;
        state.recFinalText = '';
        state.recInterimText = '';

        if (applyCurrentText && target && combined) {
            if (target.type === 'scene') {
                applySceneEvaluation(target.segIdx, target.povKey, combined, true);
            } else if (target.type === 'full') {
                applyFullStoryEvaluation(target.povKey, combined);
            }
        }
    }

    function updateLiveTranscriptDomOnly() {
        const target = state.recTarget;
        if (!target) return;
        const text = `${state.recFinalText} ${state.recInterimText}`.trim();
        const previewText = text || '🎙️ Đang lắng nghe... hãy nói to bằng tiếng Anh nhé!';

        if (target.type === 'scene') {
            const el = document.getElementById(`va-ms-retell-live-scene-${target.segIdx}`);
            if (el) el.textContent = previewText;
        } else if (target.type === 'full') {
            const el = document.getElementById('va-ms-retell-live-full');
            if (el) el.textContent = previewText;
        }
    }

    function startSpeechRecognition(targetObj) {
        if (!SpeechRecCtor) {
            if (typeof global.showToast === 'function') {
                global.showToast('Trình duyệt này chưa hỗ trợ Micro nhận diện giọng nói. Bạn dùng nút "Gõ" hoặc mở bằng Chrome để chấm nói nhé!', 'warning');
            }
            return false;
        }

        // Dừng audio mẫu nếu đang phát để micro không thu nhầm giọng máy
        if (ctxRef?.audio) ctxRef.audio.pausePlayback();
        stopSpeechRecognition(false);

        const rec = new SpeechRecCtor();
        rec.lang = 'en-US';
        rec.interimResults = true;
        rec.maxAlternatives = 1;
        rec.continuous = targetObj.type === 'full';

        activeRec = rec;
        state.recTarget = targetObj;
        state.recFinalText = '';
        state.recInterimText = '';

        rec.onresult = (event) => {
            if (activeRec !== rec) return;
            let finalPart = '';
            let interimPart = '';
            for (let i = 0; i < event.results.length; i++) {
                const res = event.results[i];
                const chunk = res[0]?.transcript || '';
                if (res.isFinal) finalPart += chunk + ' ';
                else interimPart += chunk;
            }
            state.recFinalText = finalPart.trim();
            state.recInterimText = interimPart.trim();
            updateLiveTranscriptDomOnly();
        };

        rec.onerror = (event) => {
            if (activeRec !== rec) return;
            const errCode = event?.error || '';
            if (errCode === 'not-allowed' || errCode === 'service-not-allowed') {
                if (typeof global.showToast === 'function') {
                    global.showToast('Bạn chưa cấp quyền Micro cho trình duyệt. Hãy bật quyền Micro trên thanh địa chỉ rồi thử lại nhé!', 'warning');
                }
                stopSpeechRecognition(false);
                renderAll();
            } else if (errCode === 'no-speech' && targetObj.type === 'scene') {
                if (typeof global.showToast === 'function') {
                    global.showToast('Chưa nghe rõ giọng nói — bạn thử nói gần micro hơn nhé!', 'info');
                }
            }
        };

        rec.onend = () => {
            if (activeRec !== rec) return;
            const curTarget = state.recTarget;
            const combined = `${state.recFinalText} ${state.recInterimText}`.trim();
            activeRec = null;
            state.recTarget = null;
            state.recFinalText = '';
            state.recInterimText = '';

            if (curTarget && combined) {
                if (curTarget.type === 'scene') {
                    applySceneEvaluation(curTarget.segIdx, curTarget.povKey, combined, true);
                } else if (curTarget.type === 'full') {
                    applyFullStoryEvaluation(curTarget.povKey, combined);
                }
            }
            renderAll();
        };

        try {
            rec.start();
            renderAll();
            return true;
        } catch (e) {
            stopSpeechRecognition(false);
            if (typeof global.showToast === 'function') {
                global.showToast('Không thể khởi động Micro lúc này. Hãy thử bấm lại nhé!', 'warning');
            }
            return false;
        }
    }

    function toggleSceneMic(segIdx) {
        const povKey = getEffectivePovKey();
        if (state.recTarget && state.recTarget.type === 'scene' && state.recTarget.segIdx === segIdx) {
            stopSpeechRecognition(true);
            renderAll();
            return;
        }
        startSpeechRecognition({ type: 'scene', segIdx, povKey });
    }

    function toggleFullMic() {
        const povKey = getEffectivePovKey();
        if (state.recTarget && state.recTarget.type === 'full') {
            stopSpeechRecognition(true);
            if (state.timerRunning) pauseTimer();
            renderAll();
            return;
        }
        const ok = startSpeechRecognition({ type: 'full', povKey });
        if (ok && !state.timerRunning) {
            startTimer();
        }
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

    function onAiDraftInput(value) {
        const povKey = getEffectivePovKey();
        state.fullSpeechByPov[povKey] = value;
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

    async function runAiEvaluation() {
        const povKey = getEffectivePovKey();
        if (state.recTarget) {
            stopSpeechRecognition(true);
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
                ? 'Trợ lý Gemini AI đang tạm tắt. Hãy đóng trình phát và bật lại trong mục "Gemini AI" ở góc trên nhé!'
                : 'Chưa có Gemini API Key. Hãy bấm nút "Gemini AI" ở góc trên bên phải màn hình chính để gắn khóa miễn phí nhé!';
            if (typeof global.showToast === 'function') global.showToast(msg, 'warning');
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

            // Nếu tổng điểm AI >= 70/100 -> tự động công nhận hoàn thành thì này và thưởng +15 XP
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

                if (state.recTarget && state.recTarget.type === 'full') {
                    stopSpeechRecognition(true);
                }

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

        stopSpeechRecognition(false);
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
        if (state.recTarget) {
            stopSpeechRecognition(false);
            renderAll();
        }
        const segs = getCurrentPovSegments();
        const seg = segs[segIdx];
        if (!seg) return;

        const activePov = ctxRef.getActivePov(getEffectivePovKey());
        const isDefaultPov = !activePov || Boolean(activePov.useDefaultStory);
        ctxRef.audio.playSegmentOnce(seg, isDefaultPov);
    }

    function restartRound() {
        if (!ctxRef) return;
        stopSpeechRecognition(false);
        ctxRef.audio.pausePlayback();
        const povKey = getEffectivePovKey();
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
        const isFullRecording = Boolean(state.recTarget && state.recTarget.type === 'full');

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

        slot.innerHTML = `
            <div class="space-y-2">
                ${povBarHtml}

                <!-- Thanh Thử thách đồng hồ 60s / 90s + Thu trọn bài -->
                <div class="p-2.5 sm:p-3 rounded-2xl bg-white border ${isFullRecording ? 'border-rose-300 ring-2 ring-rose-100' : 'border-slate-200/90'} shadow-2xs space-y-2">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <div class="flex items-center gap-2.5">
                            <span class="w-9 h-9 rounded-xl ${isFullRecording ? 'bg-rose-600 text-white animate-pulse' : (state.timerRunning ? 'bg-indigo-600 text-white' : 'bg-indigo-50 text-indigo-600')} flex items-center justify-center text-sm shrink-0 transition-colors">
                                <i class="fa-solid ${isFullRecording ? 'fa-microphone-lines' : 'fa-stopwatch'}"></i>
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
                                        ? 'Đang thu giọng cả bài — kể hết 7 cảnh rồi bấm Dừng thu!'
                                        : (state.timerFinished ? 'Đã hết giờ — bấm Chấm chuyên sâu AI bên dưới nhé!' : (state.timerRunning ? 'Đang tính giờ — nói to liền mạch nhé!' : 'Bấm Thu trọn bài hoặc bấm Micro trên từng cảnh'))}
                                </p>
                            </div>
                        </div>

                        <div class="flex items-center gap-1.5">
                            ${SpeechRecCtor ? `
                                <button type="button" onclick="window.VA_MS_RETELL.toggleFullMic()"
                                    class="h-9 px-3 rounded-xl text-xs font-extrabold transition-all cursor-pointer inline-flex items-center gap-1.5 shadow-2xs ${isFullRecording ? 'bg-rose-600 hover:bg-rose-700 text-white' : 'bg-indigo-600 hover:bg-indigo-700 text-white'}"
                                    title="Vừa chạy đồng hồ vừa thu âm trọn 7 cảnh để chấm điểm">
                                    <i class="fa-solid ${isFullRecording ? 'fa-stop' : 'fa-microphone'} text-[11px]"></i>
                                    <span>${isFullRecording ? 'Dừng thu' : 'Thu trọn bài'}</span>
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
                            <span id="va-ms-retell-live-full">${esc(`${state.recFinalText} ${state.recInterimText}`.trim() || '🎙️ Đang lắng nghe... hãy bắt đầu kể từ Cảnh #1!')}</span>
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

        return `
            <div class="p-4 rounded-3xl bg-gradient-to-br from-violet-50/70 via-white to-indigo-50/60 border border-indigo-200/90 shadow-xs space-y-3">
                <div class="flex items-start justify-between gap-2">
                    <div class="flex items-center gap-2.5">
                        <span class="w-9 h-9 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white flex items-center justify-center text-sm shrink-0 shadow-xs">
                            <i class="fa-solid fa-wand-magic-sparkles"></i>
                        </span>
                        <div>
                            <h4 class="text-sm font-extrabold text-slate-900">Chấm chuyên sâu Gemini AI</h4>
                            <p class="text-[11px] font-semibold text-slate-500">
                                Chấm toàn bài theo thì <strong>${esc(activePov?.label || 'Hiện tại')}</strong> — chấp nhận cách diễn đạt khác của riêng bạn (≥ ${PASS_AI_SCORE}% tự thưởng +${XP_PER_POV} XP)
                            </p>
                        </div>
                    </div>
                </div>

                <textarea id="va-ms-retell-ai-input" rows="3" spellcheck="false"
                    oninput="window.VA_MS_RETELL.onAiDraftInput(this.value)"
                    placeholder="Bài kể của bạn sau khi bấm 'Thu trọn bài' hoặc nói từng cảnh sẽ tự gom vào đây (bạn cũng có thể tự gõ/chỉnh sửa trước khi nhờ AI chấm)..."
                    class="w-full p-3 rounded-2xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 bg-white text-xs sm:text-sm font-semibold text-slate-800 outline-none resize-y leading-relaxed">${esc(combined)}</textarea>

                <div class="flex flex-wrap items-center justify-between gap-2">
                    <button type="button" onclick="window.VA_MS_RETELL.pullScenesToAiDraft()"
                        class="px-3 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-600 border border-slate-200 text-xs font-extrabold transition-all cursor-pointer inline-flex items-center gap-1.5"
                        title="Gom toàn bộ các câu bạn vừa nói ở 7 cảnh trên vào khung này">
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
                    <p class="text-[11px] font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 px-3 py-1.5 rounded-xl">
                        <i class="fa-solid ${aiDisabled ? 'fa-circle-pause' : 'fa-key'} mr-1"></i>${aiDisabled
                            ? 'Trợ lý Gemini AI đang tạm tắt — hãy bật lại trong mục <strong>Gemini AI</strong> ở góc trên màn hình chính để dùng Mức 2 nhé.'
                            : 'Bạn chưa nhập Gemini API Key — bấm nút <strong>Gemini AI</strong> ở góc trên màn hình chính để kích hoạt Mức 2 nhé (Mức 1 chấm Micro vẫn dùng miễn phí bình thường).'}
                    </p>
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
        const typeBoxMap = getMap(state.typeBoxOpenByPov, povKey);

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
            const isRecordingThis = Boolean(state.recTarget && state.recTarget.type === 'scene' && state.recTarget.segIdx === idx);
            const speechRes = speechMap[idx] || null;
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

            return `
                <div class="p-3.5 sm:p-4 rounded-2xl border transition-all space-y-2.5 ${isRecordingThis ? 'bg-rose-50/40 border-rose-300 ring-2 ring-rose-100' : (isChecked ? 'bg-emerald-50/45 border-emerald-300 ring-1 ring-emerald-200/70' : 'bg-white border-slate-200/90 shadow-2xs')}">
                    <div class="flex items-center justify-between gap-2">
                        <div class="flex items-center gap-2">
                            <span class="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider ${isChecked ? 'text-emerald-700' : 'text-slate-400'}">
                                <span class="w-5 h-5 rounded-lg ${isChecked ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500'} inline-flex items-center justify-center font-mono text-[10px]">${idx + 1}</span>
                                <span>Cảnh #${idx + 1}</span>
                            </span>
                            ${speechRes ? `
                                <span class="px-2 py-0.5 rounded-full border text-[10px] font-extrabold ${scoreBadgeCls(speechRes.score)}">
                                    ${speechRes.score}% (${speechRes.kwHits}/${speechRes.kwTotal} từ)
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
                            <span id="va-ms-retell-live-scene-${idx}">${esc(`${state.recFinalText} ${state.recInterimText}`.trim() || '🎙️ Đang lắng nghe... hãy nói to cảnh này bằng tiếng Anh!')}</span>
                        </div>
                    ` : ''}

                    ${!isRecordingThis && speechRes && speechRes.text ? `
                        <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                            ${!speechRes.fromFullRecording ? `
                                <p class="text-xs text-slate-700 leading-snug">
                                    <span class="font-extrabold text-slate-400 uppercase text-[10px] mr-1">Bạn nói:</span>
                                    <span class="font-bold text-slate-900">"${esc(speechRes.text)}"</span>
                                </p>
                            ` : `
                                <p class="text-[11px] font-bold text-indigo-700">
                                    <i class="fa-solid fa-microphone-lines mr-1"></i>Đã chấm từ bản Thu trọn bài (${speechRes.kwHits}/${speechRes.kwTotal} từ khóa)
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
                        <div class="flex items-center gap-1.5">
                            ${SpeechRecCtor ? `
                                <button type="button" onclick="window.VA_MS_RETELL.toggleSceneMic(${idx})"
                                    class="px-3 py-1.5 rounded-xl border text-xs font-extrabold transition-all cursor-pointer inline-flex items-center gap-1.5 ${isRecordingThis ? 'bg-rose-600 text-white border-rose-600 shadow-xs' : 'bg-indigo-600 hover:bg-indigo-700 text-white border-indigo-600 shadow-2xs'}"
                                    title="Bấm nói tiếng Anh để máy tự chấm từ khóa và chia thì">
                                    <i class="fa-solid ${isRecordingThis ? 'fa-stop' : 'fa-microphone'} text-[11px]"></i>
                                    <span>${isRecordingThis ? 'Dừng thu' : 'Nói để chấm'}</span>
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
        stopSpeechRecognition(false);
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
    }

    function onEnter(ctx) {
        ctxRef = ctx;
        loadPrefs();
        if (!state.timerRunning && state.remainingSec <= 0) {
            state.remainingSec = state.durationSec;
        }
    }

    function onLeave() {
        stopSpeechRecognition(false);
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
        toggleSceneTypeBox,
        submitSceneTyped,
        onAiDraftInput,
        pullScenesToAiDraft,
        runAiEvaluation
    };

    if (global.VA_MINISTORY && typeof global.VA_MINISTORY.registerTab === 'function') {
        global.VA_MINISTORY.registerTab(retellTabDef);
    } else {
        global._VA_MS_PENDING_TABS = Array.isArray(global._VA_MS_PENDING_TABS) ? global._VA_MS_PENDING_TABS : [];
        global._VA_MS_PENDING_TABS.push(retellTabDef);
    }
})(window);