/**
 * MODULE ĐIỀU PHỐI: TRÌNH PHÁT CHUYỆN NGẮN PHẢN XẠ — MINI-STORY PLAYER (js/ministory_player.js)
 * Kết nối với:
 * - js/word_form_matcher.js (nhận diện biến thể từ 3 tầng)
 * - js/ministory_audio.js   (động cơ MP3/TTS, Media Session, Wake Lock)
 * - js/ministory_drills.js  (chế độ Điền từ & Chép chính tả)
 * - Các tab mở rộng đăng ký qua VA_MINISTORY.registerTab(...) (như js/ministory_retell.js)
 * Hỗ trợ mở dạng hộp thoại VA_MINISTORY.open(idOrObj) hoặc nhúng thẳng vào trang VA_MINISTORY.mount(el, idOrObj).
 */
(function (global) {
    const PROGRESS_KEY = 'va_ministory_progress_v1';
    const SPEED_KEY = 'va_ministory_speed_v1';
    const UI_PREFS_KEY = 'va_ministory_ui_prefs_v1';
    const SPEED_OPTIONS = [0.75, 0.85, 1.0, 1.15];
    const PAUSE_OPTIONS = [2.5, 3, 4, 5];

    let msProgress = {
        completedIds: [],
        listenCounts: {}
    };

    const pluginTabs = [];
    let lastScrolledKey = '';

    const player = {
        activeStory: null,
        hostType: null,           // 'modal' | 'embedded'
        mountTarget: null,
        onCloseCallback: null,
        mode: 'story',            // 'story' | 'qa' | 'cloze' | 'dictation' | plugin key
        povKey: 'present',        // 'present' | 'past' | 'future'
        highlightPovDiff: true,
        showEn: false,
        showVi: false,
        autoPauseQuestion: false,
        questionPauseSec: 2.5,
        pinTop: true,
        headerCollapsed: false,
        fullScreen: true,         // Mặc định mở toàn màn hình trên Desktop
        settingsOpen: false,
        speed: 1.0,
        loopAll: false,
        loopSegIdx: -1,
        activeSegIdx: -1,
        inPauseWindow: false,
        pauseRemaining: 0,
        waitingAfterQuestion: false,
        pausedQuestionSegIdx: -1,
        selectedWordTerm: '',
        engine: 'mp3',
        isPlaying: false,
        audio: null,
        prevAudioTime: 0,
        oneShotEnd: 0,
        rafId: null,
        ttsTimer: null,
        ttsCountdownInterval: null,
        ttsSegIdx: 0,
        ttsSessionToken: 0,
        lastTriggeredPauseSeg: -1,

        // Trạng thái cho Điền từ & Chính tả
        drillIdx: 0,
        drillLoop: false,
        drillPeek: false,
        clozePlans: {},
        clozeState: {},
        dictationState: {},
        drillRewarded: { cloze: false, dictation: false }
    };

    // ==================== TIỆN ÍCH CƠ BẢN & LƯU TRỮ ====================
    function esc(s) {
        return String(s || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function safeJs(s) {
        return String(s || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    }

    function fmtTime(sec) {
        const s = Math.max(0, Math.floor(Number(sec) || 0));
        const m = Math.floor(s / 60);
        const r = s % 60;
        return `${m}:${String(r).padStart(2, '0')}`;
    }

    function formatSpeedLabel(spd) {
        const n = Number(spd) || 1.0;
        return (Math.abs(n - Math.round(n)) < 0.001 ? String(Math.round(n)) : String(n)) + 'x';
    }

    function formatPauseLabel(sec) {
        const n = Number(sec) || 2.5;
        return (Math.abs(n - Math.round(n)) < 0.001 ? String(Math.round(n)) : String(n)) + 's';
    }

    function getEffectivePauseSec(seg) {
        return Number(seg?.pauseAfter) || Number(player.activeStory?.pauseAfterQuestionSec) || 3;
    }

    function isDrillMode(mode = player.mode) {
        return mode === 'cloze' || mode === 'dictation';
    }

    function getPluginTab(mode = player.mode) {
        return pluginTabs.find(t => t.key === mode) || null;
    }

    function isPluginMode(mode = player.mode) {
        return Boolean(getPluginTab(mode));
    }

    function resolveStory(storyIdOrObj) {
        if (!storyIdOrObj) return null;
        if (typeof storyIdOrObj === 'object') return storyIdOrObj;
        const id = String(storyIdOrObj);
        return (global.VA_MINISTORY_BY_ID && global.VA_MINISTORY_BY_ID[id])
            || (Array.isArray(global.VA_MINISTORIES) ? global.VA_MINISTORIES.find(x => x.id === id) : null);
    }

    function injectStyles() {
        if (document.getElementById('va-ministory-inline-style')) return;
        const st = document.createElement('style');
        st.id = 'va-ministory-inline-style';
        st.textContent = `
            #va-ministory-modal { z-index: 9999; }
            #va-ms-modal-body, #va-ms-scroll-zone {
                -webkit-overflow-scrolling: touch;
                overscroll-behavior: contain;
            }
            .va-ms-tabs-scroll {
                -webkit-overflow-scrolling: touch;
                scrollbar-width: none;
                -ms-overflow-style: none;
            }
            .va-ms-tabs-scroll::-webkit-scrollbar { display: none; }
            @keyframes vaMsSlideUp {
                from { transform: translateY(100%); opacity: 0.75; }
                to { transform: translateY(0); opacity: 1; }
            }
            .va-ms-sheet-slide-up { animation: vaMsSlideUp 0.22s cubic-bezier(0.16, 1, 0.3, 1); }
            .va-ms-cloze-input {
                display: inline-block;
                vertical-align: baseline;
                padding: 2px 8px;
                margin: 2px 3px;
                border-radius: 10px;
                border: 2px solid #cbd5e1;
                background: #f8fafc;
                color: #0f172a;
                font-weight: 800;
                font-size: 0.95em;
                text-align: center;
                outline: none;
                transition: border-color 0.15s ease, background-color 0.15s ease, box-shadow 0.15s ease;
            }
            .va-ms-cloze-input:focus {
                border-color: #4f46e5;
                background: #ffffff;
                box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.16);
            }
            
            #va-ministory-modal.va-ms-fullscreen {
                padding: 0 !important;
                align-items: stretch !important;
                background: #ffffff !important;
            }
            #va-ministory-modal.va-ms-fullscreen .va-ms-dialog {
                width: 100% !important;
                max-width: 100% !important;
                height: 100vh !important;
                height: 100dvh !important;
                max-height: 100dvh !important;
                border-radius: 0 !important;
                border: none !important;
                box-shadow: none !important;
            }
            #va-ministory-modal.va-ms-fullscreen .va-ms-header > div,
            #va-ministory-modal.va-ms-fullscreen #va-ms-top-zone > *,
            #va-ministory-modal.va-ms-fullscreen #va-ms-scroll-zone > *,
            #va-ministory-modal.va-ms-fullscreen #va-ms-word-inspector > div > div,
            #va-ministory-modal.va-ms-fullscreen .va-ms-footer > div {
                max-width: 56rem;
                margin-left: auto;
                margin-right: auto;
                width: 100%;
            }
            #va-ministory-modal.va-ms-fullscreen #va-ms-settings-sheet > div > div {
                max-width: 42rem;
                border-radius: 1.5rem 1.5rem 0 0;
            }
            
            @media (max-width: 639px) {
                #va-ministory-modal {
                    padding: 0 !important;
                    align-items: stretch !important;
                }
                #va-ministory-modal .va-ms-dialog {
                    width: 100% !important;
                    max-width: 100% !important;
                    height: 100vh !important;
                    height: 100dvh !important;
                    max-height: 100dvh !important;
                    border-radius: 0 !important;
                    border: none !important;
                }
                #va-ministory-modal .va-ms-header {
                    padding-top: max(0.75rem, env(safe-area-inset-top)) !important;
                }
                #va-ministory-modal .va-ms-footer {
                    padding-bottom: max(0.875rem, env(safe-area-inset-bottom)) !important;
                }
            }
        `;
        document.head.appendChild(st);
    }

    function loadProgress() {
        const raw = global.VA_STORAGE
            ? global.VA_STORAGE.getJSON(PROGRESS_KEY, null)
            : (() => { try { return JSON.parse(localStorage.getItem(PROGRESS_KEY)); } catch (e) { return null; } })();
        if (raw && typeof raw === 'object') {
            msProgress.completedIds = Array.isArray(raw.completedIds) ? raw.completedIds : [];
            msProgress.listenCounts = (raw.listenCounts && typeof raw.listenCounts === 'object') ? raw.listenCounts : {};
        }
    }

    function saveProgress() {
        if (global.VA_STORAGE) {
            global.VA_STORAGE.setJSON(PROGRESS_KEY, msProgress);
        } else {
            try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(msProgress)); } catch (e) {}
        }
    }

    function loadUiPrefs() {
        const raw = global.VA_STORAGE
            ? global.VA_STORAGE.getJSON(UI_PREFS_KEY, null)
            : (() => { try { return JSON.parse(localStorage.getItem(UI_PREFS_KEY)); } catch (e) { return null; } })();
        if (raw && typeof raw === 'object') {
            if (typeof raw.pinTop === 'boolean') player.pinTop = raw.pinTop;
            if (typeof raw.headerCollapsed === 'boolean') player.headerCollapsed = raw.headerCollapsed;
            if (typeof raw.fullScreen === 'boolean') player.fullScreen = raw.fullScreen;
            if (PAUSE_OPTIONS.some(p => Math.abs(p - Number(raw.questionPauseSec)) < 0.01)) {
                player.questionPauseSec = Number(raw.questionPauseSec);
            }
        }
    }

    function saveUiPrefs() {
        const payload = {
            pinTop: Boolean(player.pinTop),
            headerCollapsed: Boolean(player.headerCollapsed),
            fullScreen: Boolean(player.fullScreen),
            questionPauseSec: Number(player.questionPauseSec) || 2.5
        };
        if (global.VA_STORAGE) {
            global.VA_STORAGE.setJSON(UI_PREFS_KEY, payload);
        } else {
            try { localStorage.setItem(UI_PREFS_KEY, JSON.stringify(payload)); } catch (e) {}
        }
    }

    function loadSavedSpeed() {
        const raw = global.VA_STORAGE
            ? global.VA_STORAGE.getRaw(SPEED_KEY, '')
            : (() => { try { return localStorage.getItem(SPEED_KEY) || ''; } catch (e) { return ''; } })();
        const saved = Number(raw);
        if (SPEED_OPTIONS.some(s => Math.abs(s - saved) < 0.01)) return saved;
        return 1.0;
    }

    function isCompleted(id) {
        loadProgress();
        return msProgress.completedIds.includes(id);
    }

    function getListenCount(id) {
        loadProgress();
        return Number(msProgress.listenCounts[id]) || 0;
    }

    function markCompleted(ms, showNotice = true) {
        if (!ms || !ms.id) return;
        loadProgress();
        const firstTime = !msProgress.completedIds.includes(ms.id);
        if (firstTime) msProgress.completedIds.push(ms.id);
        msProgress.listenCounts[ms.id] = (Number(msProgress.listenCounts[ms.id]) || 0) + 1;
        saveProgress();

        if (firstTime) {
            if (typeof global.addXP === 'function') global.addXP(20);
            if (typeof global.recordDailyPracticeActivity === 'function') global.recordDailyPracticeActivity();
            if (showNotice && typeof global.showToast === 'function') {
                global.showToast(`🎉 Tuyệt vời! Bạn đã hoàn thành Mini-Story "${ms.titleVi || ms.title}" (+20 XP)!`, 'success');
            }
        } else if (showNotice && typeof global.showToast === 'function') {
            global.showToast(`👏 Hoàn thành lần nghe thứ ${msProgress.listenCounts[ms.id]}! Nghe lặp lại giúp phản xạ bật ra tự nhiên hơn nữa nhé.`, 'success');
        }

        if (global.VA_WARMUP && typeof global.VA_WARMUP.renderWarmupPage === 'function') {
            global.VA_WARMUP.renderWarmupPage();
        }
        renderModalHeaderMeta();
    }

    // ==================== DỮ LIỆU POV & SEGMENTS ====================
    function extractHeaderPills(ms) {
        if (!ms) return [];
        if (Array.isArray(ms.tags) && ms.tags.length > 0) {
            return ms.tags.map(t => String(t || '').trim()).filter(Boolean);
        }
        const raw = String(ms.subtitle || '').trim();
        if (!raw) return [];
        return raw
            .split(/[•·|&]+/)
            .map(part => part.replace(/^tổng\s*ôn(\s*phản\s*xạ)?\s*/i, '').trim())
            .filter(Boolean);
    }

    function getAvailablePovs(ms = player.activeStory) {
        return Array.isArray(ms?.povs) && ms.povs.length > 0 ? ms.povs : [];
    }

    function getActivePov(key = player.povKey) {
        const povs = getAvailablePovs();
        if (!povs.length) return null;
        return povs.find(p => p.key === key) || povs[0];
    }

    function getPovSegments(key = player.povKey) {
        if (!player.activeStory) return [];
        const pov = getActivePov(key);
        if (pov && !pov.useDefaultStory && Array.isArray(pov.segments)) {
            return pov.segments;
        }
        return player.activeStory.storySegments || [];
    }

    function isUsingCustomPov() {
        if (player.mode !== 'story') return false;
        const pov = getActivePov();
        return Boolean(pov && !pov.useDefaultStory);
    }

    function isAudioReadyForCurrentView() {
        const ms = player.activeStory;
        if (!ms) return false;
        if (player.mode === 'story') {
            const pov = getActivePov();
            if (pov && !pov.useDefaultStory) {
                return Boolean(pov.audioReady && pov.audio);
            }
        }
        return Boolean(ms.audioReady && getAudioUrl());
    }

    function getSegments() {
        if (!player.activeStory) return [];
        if (player.mode === 'qa') return player.activeStory.qaSegments || [];
        if (player.mode === 'story') return getPovSegments(player.povKey);
        return player.activeStory.storySegments || [];
    }

    function getAudioUrl() {
        if (!player.activeStory) return '';
        if (player.mode === 'qa') return player.activeStory.audioListenAnswer || '';
        if (player.mode === 'story') {
            const pov = getActivePov();
            if (pov && !pov.useDefaultStory) return pov.audio || '';
        }
        return player.activeStory.audioMainStory || '';
    }

    function getCurrentSegmentIndex() {
        const segs = getSegments();
        if (!segs.length) return -1;
        if (isDrillMode()) {
            return Math.max(0, Math.min(segs.length - 1, player.drillIdx));
        }
        if (player.activeSegIdx >= 0 && player.activeSegIdx < segs.length) {
            return player.activeSegIdx;
        }
        if (player.engine === 'mp3' && player.audio) {
            const t = player.audio.currentTime || 0;
            for (let i = segs.length - 1; i >= 0; i--) {
                if (t >= (segs[i].start || 0) - 0.05) return i;
            }
        }
        return -1;
    }

    // Danh sách tab tự co giãn theo dữ liệu bài học + các tab plugin mở rộng
    function getAvailableTabs(ms = player.activeStory) {
        if (!ms) return [];
        const hasStory = Array.isArray(ms.storySegments) && ms.storySegments.length > 0;
        const hasQa = Array.isArray(ms.qaSegments) && ms.qaSegments.length > 0;
        const tabs = [];

        if (hasStory) tabs.push({ key: 'story', label: 'Truyện gốc', icon: 'fa-book-open-reader' });
        if (hasQa) tabs.push({ key: 'qa', label: 'Nghe & Đáp', icon: 'fa-comments' });
        if (hasStory) {
            tabs.push({ key: 'cloze', label: 'Điền từ', icon: 'fa-pen-to-square' });
            tabs.push({ key: 'dictation', label: 'Chính tả', icon: 'fa-keyboard' });
        }

        pluginTabs.forEach(pt => {
            const ok = typeof pt.isAvailable === 'function' ? pt.isAvailable(ms) : hasStory;
            if (ok) tabs.push(pt);
        });

        return tabs;
    }

    function registerTab(tabDef) {
        if (!tabDef || !tabDef.key) return;
        const existIdx = pluginTabs.findIndex(t => t.key === tabDef.key);
        if (existIdx >= 0) pluginTabs[existIdx] = tabDef;
        else pluginTabs.push(tabDef);
        if (player.activeStory) renderModalBody();
    }

    // ==================== TÔ SÁNG TỪ VỰNG & LƯU SRS ====================
    function highlightTargetWordsHTML(sentence, targetWords, povChanges = []) {
        if (!sentence) return '';
        const hasTargets = Array.isArray(targetWords) && targetWords.length > 0;
        const hasChanges = Array.isArray(povChanges) && povChanges.length > 0;
        if (!hasTargets && !hasChanges) return esc(sentence);

        let targetMatches = [];
        if (hasTargets) {
            if (global.VA_WORD_MATCHER && typeof global.VA_WORD_MATCHER.findTargetMatches === 'function') {
                targetMatches = global.VA_WORD_MATCHER.findTargetMatches(sentence, targetWords);
            } else {
                const sorted = [...targetWords].filter(w => w && w.term).sort((a, b) => b.term.length - a.term.length);
                const patterns = sorted.map(w => {
                    const lower = w.term.trim().toLowerCase();
                    const parts = lower.split(/\s+/);
                    if (parts.length === 2) {
                        const v = parts[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                        const p = parts[1].replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                        return `${v}(?:s|es|ed|ing)?\\s+${p}`;
                    }
                    const wEsc = lower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                    return `${wEsc}(?:s|es|ed|d|ing)?`;
                });
                if (patterns.length > 0) {
                    const masterRe = new RegExp(`\\b(${patterns.join('|')})\\b`, 'gi');
                    let m;
                    while ((m = masterRe.exec(sentence)) !== null) {
                        const matchedLower = m[0].toLowerCase();
                        const matchedObj = sorted.find(w => {
                            const tLow = w.term.toLowerCase();
                            return tLow.includes(' ')
                                ? (matchedLower.startsWith(tLow.split(' ')[0]) && matchedLower.endsWith(' ' + tLow.split(' ')[1]))
                                : matchedLower.startsWith(tLow);
                        });
                        if (matchedObj) {
                            targetMatches.push({ start: m.index, end: m.index + m[0].length, wordObj: matchedObj });
                        }
                    }
                }
            }
        }

        const changeMatches = [];
        if (hasChanges) {
            const sortedChanges = [...povChanges]
                .map(c => String(c || '').trim())
                .filter(Boolean)
                .sort((a, b) => b.length - a.length);
            if (sortedChanges.length > 0) {
                const cPatterns = sortedChanges.map(c =>
                    c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+')
                );
                const changeRe = new RegExp(`\\b(${cPatterns.join('|')})\\b`, 'gi');
                let m;
                while ((m = changeRe.exec(sentence)) !== null) {
                    changeMatches.push({ start: m.index, end: m.index + m[0].length });
                }
            }
        }

        const pointsSet = new Set([0, sentence.length]);
        targetMatches.forEach(x => { pointsSet.add(x.start); pointsSet.add(x.end); });
        changeMatches.forEach(x => { pointsSet.add(x.start); pointsSet.add(x.end); });
        const points = Array.from(pointsSet).sort((a, b) => a - b);

        let html = '';
        for (let i = 0; i < points.length - 1; i++) {
            const a = points[i];
            const b = points[i + 1];
            if (a >= b) continue;
            const slice = sentence.slice(a, b);
            const tHit = targetMatches.find(x => a >= x.start && b <= x.end);
            const cHit = changeMatches.some(x => a >= x.start && b <= x.end);

            if (tHit) {
                const isPv = tHit.wordObj.type === 'pv';
                const baseCls = isPv
                    ? 'bg-indigo-100/90 hover:bg-indigo-200 text-indigo-800'
                    : 'bg-amber-100/75 hover:bg-amber-200 text-slate-900';
                const borderCls = cHit
                    ? 'border-b-[2.5px] border-rose-500 ring-1 ring-rose-300/70'
                    : (isPv ? 'border-b-2 border-indigo-400' : 'border-b-2 border-amber-400/80');
                const tip = cHit
                    ? `Điểm đổi thì • Chạm để tra & lưu '${esc(tHit.wordObj.term)}'`
                    : `Chạm để tra & lưu từ '${esc(tHit.wordObj.term)}'`;
                html += `<span onclick="event.stopPropagation(); window.VA_MINISTORY.inspectWord('${safeJs(tHit.wordObj.term)}')" class="px-1 rounded-md cursor-pointer transition-all font-extrabold ${baseCls} ${borderCls}" title="${tip}">${esc(slice)}</span>`;
            } else if (cHit) {
                const leadMatch = slice.match(/^(\s*)([\s\S]*?)(\s*)$/);
                const lead = leadMatch ? leadMatch[1] : '';
                const core = leadMatch ? leadMatch[2] : slice;
                const trail = leadMatch ? leadMatch[3] : '';
                if (!core) {
                    html += esc(slice);
                } else {
                    html += `${esc(lead)}<span class="px-1 rounded-md bg-rose-50 text-rose-700 border-b-2 border-rose-400 font-extrabold" title="Điểm biến đổi theo thì">${esc(core)}</span>${esc(trail)}`;
                }
            } else {
                html += esc(slice);
            }
        }
        return html;
    }

  function isWordSavedInBank(term) {
        if (global.VA_STORAGE?.vocab) {
            return global.VA_STORAGE.vocab.has(term);
        }
        try {
            const bank = JSON.parse(localStorage.getItem('va_vocab_bank') || '[]');
            const low = String(term || '').trim().toLowerCase();
            return Array.isArray(bank) && bank.some(v => String(v?.en || '').trim().toLowerCase() === low);
        } catch (e) {
            return false;
        }
    }

    function saveTargetWordToSrs(term) {
        const ms = player.activeStory;
        if (!ms) return;
        const wordObj = (ms.targetWords || []).find(w => w.term.toLowerCase() === String(term || '').toLowerCase());
        if (!wordObj) return;

        if (isWordSavedInBank(wordObj.term)) {
            if (typeof global.showToast === 'function') {
                global.showToast(`"${wordObj.term}" đã có sẵn trong Sổ tay từ vựng rồi nhé!`, 'info');
            }
            renderWordInspector();
            return;
        }

        const low = wordObj.term.toLowerCase();
        const seg = (ms.storySegments || []).find(s => s.en.toLowerCase().includes(low.split(' ')[0])) || ms.storySegments?.[0];
        const entry = {
            id: 'ms_v_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
            en: wordObj.term,
            vi: wordObj.vi || '',
            ipa: wordObj.ipa || '',
            pos: wordObj.pos || (wordObj.type === 'pv' ? 'phr.v' : ''),
            emoji: wordObj.type === 'pv' ? '🔥' : '🎧',
            level: ms.level || 'A1',
            topic: `Mini-Story Tuần ${ms.week || 1}`,
            exampleEn: seg ? seg.en : '',
            exampleVi: seg ? seg.vi : '',
            note: `Lưu từ Mini-Story: ${ms.titleVi || ms.title}`,
            source: 'ministory'
        };

        let saved = false;
        if (global.VA_STORAGE?.vocab) {
            saved = global.VA_STORAGE.vocab.add(entry);
        } else {
            try {
                let bank = JSON.parse(localStorage.getItem('va_vocab_bank') || '[]');
                if (!Array.isArray(bank)) bank = [];
                bank.unshift({ ...entry, imageUrl: '', starred: false, mastered: false, foreverMastered: false, reviewStage: 0, nextReviewDue: null, addedAt: new Date().toISOString() });
                localStorage.setItem('va_vocab_bank', JSON.stringify(bank));
                saved = true;
            } catch (e) {}
        }

        if (!saved) return;

        if (typeof global.addXP === 'function') global.addXP(2);
        if (typeof global.updateNotebookBadge === 'function') global.updateNotebookBadge();
        if (typeof global.syncSrsVocabTabInReview === 'function') global.syncSrsVocabTabInReview();
        if (typeof global.updateSrsVocabBadges === 'function') global.updateSrsVocabBadges();
        if (typeof global.showToast === 'function') {
            global.showToast(`✨ Đã lưu "${wordObj.term}" vào Sổ tay SRS (+2 XP)!`, 'success');
        }
        renderWordInspector();
    }

    // ==================== ĐIỀU KHIỂN CHẾ ĐỘ & CÀI ĐẶT ====================
    function cycleSpeed() {
        const idx = SPEED_OPTIONS.findIndex(s => Math.abs(s - player.speed) < 0.01);
        setSpeed(SPEED_OPTIONS[(idx + 1) % SPEED_OPTIONS.length]);
    }

    function setSpeed(spd) {
        const num = Number(spd) || 1.0;
        player.speed = num;
        if (global.VA_STORAGE) {
            global.VA_STORAGE.setRaw(SPEED_KEY, String(num));
        } else {
            try { localStorage.setItem(SPEED_KEY, String(num)); } catch (e) {}
        }
        if (player.audio) {
            player.audio.playbackRate = player.speed;
            audioMod.updateMediaSessionPositionState();
        }
        renderSpeedButton();
        if (player.settingsOpen) renderSettingsSheet();
    }

    function setQuestionPause(sec) {
        player.questionPauseSec = Number(sec) || 2.5;
        saveUiPrefs();
        renderQaStageCard();
        renderTranscriptList();
        renderSpeedButton();
        if (player.settingsOpen) renderSettingsSheet();
    }

    function setMode(mode) {
        const available = getAvailableTabs();
        if (!available.length) return;
        const nextMode = available.some(t => t.key === mode) ? mode : available[0].key;
        if (player.mode === nextMode) return;

        const prevPlugin = getPluginTab(player.mode);
        if (prevPlugin && typeof prevPlugin.onLeave === 'function') {
            prevPlugin.onLeave(ctx);
        }

        player.mode = nextMode;
        player.selectedWordTerm = '';
        player.drillPeek = false;
        player.settingsOpen = false;
        if (isDrillMode()) {
            const segs = getSegments();
            player.drillIdx = Math.max(0, Math.min(segs.length - 1, player.drillIdx));
        }
        lastScrolledKey = '';
        audioMod.initAudioForCurrentMode();

        const nextPlugin = getPluginTab(player.mode);
        if (nextPlugin && typeof nextPlugin.onEnter === 'function') {
            nextPlugin.onEnter(ctx);
        }

        renderModalBody();
        renderSettingsSheet();
    }

    function setPov(key) {
        const povs = getAvailablePovs();
        if (!povs.some(p => p.key === key)) return;
        if (player.povKey === key) return;
        player.povKey = key;
        player.selectedWordTerm = '';
        lastScrolledKey = '';
        audioMod.initAudioForCurrentMode();
        renderModalBody();
    }

    function toggleHighlightPovDiff() {
        player.highlightPovDiff = !player.highlightPovDiff;
        renderPovBar();
        renderTranscriptList();
    }

    function toggleShowEn() {
        player.showEn = !player.showEn;
        renderModalBody();
        if (player.settingsOpen) renderSettingsSheet();
    }

    function toggleShowVi() {
        player.showVi = !player.showVi;
        renderModalBody();
        if (player.settingsOpen) renderSettingsSheet();
    }

    function toggleAutoPauseQuestion(checked) {
        player.autoPauseQuestion = (typeof checked === 'boolean') ? checked : !player.autoPauseQuestion;
        player.lastTriggeredPauseSeg = -1;
        if (player.settingsOpen) renderSettingsSheet();
    }

    function togglePinTop() {
        player.pinTop = !player.pinTop;
        saveUiPrefs();
        renderModalBody();
        if (player.settingsOpen) renderSettingsSheet();
    }

    function toggleHeaderCollapse() {
        player.headerCollapsed = !player.headerCollapsed;
        saveUiPrefs();
        renderModalHeader();
    }
    function toggleFullScreen() {
        player.fullScreen = !player.fullScreen;
        saveUiPrefs();
        const modal = document.getElementById('va-ministory-modal');
        if (modal) {
            modal.classList.toggle('va-ms-fullscreen', Boolean(player.fullScreen));
        }
        renderModalHeader();
    }

    function toggleSettings() {
        player.settingsOpen = !player.settingsOpen;
        renderSettingsSheet();
    }

    function closeSettings() {
        if (!player.settingsOpen) return;
        player.settingsOpen = false;
        renderSettingsSheet();
    }

    function inspectWord(term) {
        player.selectedWordTerm = term;
        if (!player.isPlaying) {
            audioMod.speakSingleWord(term);
        }
        renderWordInspector();
    }

    function closeWordInspector() {
        player.selectedWordTerm = '';
        renderWordInspector();
    }

    // ==================== RENDER GIAO DIỆN ====================
    function renderModalHeaderMeta() {
        const badgeEl = document.getElementById('va-ms-done-badge');
        const ms = player.activeStory;
        if (!badgeEl || !ms) return;
        const done = isCompleted(ms.id);
        const cnt = getListenCount(ms.id);
        if (done) {
            badgeEl.className = 'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-400/20 text-emerald-100 border border-emerald-300/40 text-[11px] font-extrabold';
            badgeEl.innerHTML = `<i class="fa-solid fa-circle-check text-emerald-300"></i><span>Đã nghe ${cnt} lượt</span>`;
        } else {
            badgeEl.className = 'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/15 text-indigo-100 border border-white/20 text-[11px] font-bold';
            badgeEl.innerHTML = `<i class="fa-solid fa-headphones"></i><span>+20 XP khi hoàn thành</span>`;
        }
    }

    function renderModalHeader() {
        const headerEl = document.getElementById('va-ms-header');
        const ms = player.activeStory;
        if (!headerEl || !ms) return;

        const collapsed = Boolean(player.headerCollapsed);
        const headerPills = extractHeaderPills(ms);
        const showCloseBtn = player.hostType === 'modal' || typeof player.onCloseCallback === 'function';

        headerEl.className = `va-ms-header bg-gradient-to-r from-indigo-900 via-indigo-800 to-violet-800 px-4 sm:px-5 ${collapsed ? 'py-2.5' : 'py-3 sm:py-3.5'} text-white shrink-0 transition-all`;
        headerEl.innerHTML = `
            <div class="flex items-start justify-between gap-2.5">
                <div class="space-y-1.5 min-w-0 flex-1">
                    <div class="flex flex-wrap items-center gap-1.5 min-h-[32px]">
                        <span class="px-2 py-0.5 rounded-md bg-amber-400/20 text-amber-200 border border-amber-300/30 text-[10px] font-extrabold uppercase tracking-wider">
                            Mini-Story • ${esc(ms.level || 'A1')}
                        </span>
                        <span id="va-ms-done-badge"></span>
                    </div>
                    ${collapsed ? '' : `
                        <div class="space-y-0.5">
                            <h3 class="text-base sm:text-lg font-extrabold leading-snug break-words">${esc(ms.title)}</h3>
                            ${ms.titleVi ? `<p class="text-xs sm:text-[13px] text-indigo-100/95 leading-snug break-words">${esc(ms.titleVi)}</p>` : ''}
                        </div>
                        ${headerPills.length ? `
                            <div class="flex flex-wrap items-center gap-1.5 pt-0.5">
                                ${headerPills.map(p => `<span class="inline-flex items-center px-2 py-0.5 rounded-md bg-white/15 text-indigo-100 border border-white/15 text-[10px] sm:text-[11px] font-bold">${esc(p)}</span>`).join('')}
                            </div>
                        ` : ''}
                    `}
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                    ${player.hostType === 'modal' ? `
                        <button type="button" onclick="window.VA_MINISTORY.toggleFullScreen()"
                            class="hidden sm:flex w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white items-center justify-center cursor-pointer transition-all"
                            title="${player.fullScreen ? 'Thu gọn về dạng hộp thoại' : 'Phóng to toàn màn hình'}">
                            <i class="fa-solid ${player.fullScreen ? 'fa-compress' : 'fa-expand'} text-xs"></i>
                        </button>
                    ` : ''}
                    <button type="button" onclick="window.VA_MINISTORY.toggleHeaderCollapse()"
                        class="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer transition-all"
                        title="${collapsed ? 'Mở rộng thông tin bài học' : 'Thu gọn tiêu đề'}">
                        <i class="fa-solid ${collapsed ? 'fa-chevron-down' : 'fa-chevron-up'} text-xs"></i>
                    </button>
                    ${showCloseBtn ? `
                        <button type="button" onclick="window.VA_MINISTORY.close()"
                            class="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer transition-all"
                            title="Đóng (Esc)">
                            <i class="fa-solid fa-xmark text-sm"></i>
                        </button>
                    ` : ''}
                </div>
            </div>
        `;
        renderModalHeaderMeta();
    }

    function renderEngineBanner() {
        const el = document.getElementById('va-ms-engine-note');
        if (!el) return;
        if (player.engine === 'tts' && !isPluginMode()) {
            el.classList.remove('hidden');
            const textEl = el.querySelector('span');
            if (textEl) {
                if (isUsingCustomPov()) {
                    const pov = getActivePov();
                    textEl.innerHTML = `Phiên bản <strong>${esc(pov?.label || 'POV')} (${esc(pov?.badge || '')})</strong> đang phát thử bằng giọng máy (TTS) để bạn test nhịp đọc trước khi xuất MP3.`;
                } else {
                    textEl.innerHTML = `Đang phát thử bằng giọng máy (TTS). Chạy <code class="px-1 py-0.5 rounded bg-white font-mono text-[10px]">python build_ministory_audio.py</code> để tạo bản thu <strong>MP3 ElevenLabs</strong> chuẩn từng giây nhé!`;
                }
            }
        } else {
            el.classList.add('hidden');
        }
    }

    function renderPovBar() {
        const slot = document.getElementById('va-ms-pov-bar');
        if (!slot) return;
        const povs = getAvailablePovs();
        if (player.mode !== 'story' || povs.length < 2) {
            slot.classList.add('hidden');
            slot.innerHTML = '';
            return;
        }

        const activePov = getActivePov();
        const showDiffToggle = Boolean(activePov && !activePov.useDefaultStory);

        slot.classList.remove('hidden');
        slot.innerHTML = `
            <div class="space-y-1.5">
                <div class="grid grid-cols-3 gap-1 bg-indigo-50/80 border border-indigo-100 p-1 rounded-2xl">
                    ${povs.map(p => {
                        const isActive = activePov && p.key === activePov.key;
                        return `
                            <button type="button" onclick="window.VA_MINISTORY.setPov('${safeJs(p.key)}')"
                                class="py-1.5 px-2 rounded-xl transition-all cursor-pointer flex flex-col sm:flex-row items-center justify-center sm:gap-1.5 leading-tight ${isActive ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-600 hover:text-indigo-700 hover:bg-white/70'}">
                                <span class="text-xs font-extrabold">${esc(p.label)}</span>
                                ${p.badge ? `<span class="text-[10px] font-bold ${isActive ? 'text-indigo-100' : 'text-slate-400'}">${esc(p.badge)}</span>` : ''}
                            </button>
                        `;
                    }).join('')}
                </div>
                <div class="flex items-center justify-between gap-2 px-1">
                    <p class="text-[11px] font-semibold text-slate-500 min-w-0 truncate" title="${esc(activePov?.grammarNote || '')}">
                        <i class="fa-regular fa-clock text-indigo-500 mr-1"></i>${esc(activePov?.grammarNote || activePov?.timeMarker || '')}
                    </p>
                    ${showDiffToggle ? `
                        <button type="button" onclick="window.VA_MINISTORY.toggleHighlightPovDiff()"
                            class="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border text-[11px] font-extrabold transition-all cursor-pointer ${player.highlightPovDiff ? 'bg-rose-50 text-rose-700 border-rose-200' : 'bg-white text-slate-500 border-slate-200 hover:text-rose-700'}"
                            title="Bật/tắt gạch chân các từ vừa biến đổi theo thì">
                            <i class="fa-solid fa-highlighter text-[10px]"></i>
                            <span>Soi đổi thì</span>
                        </button>
                    ` : ''}
                </div>
            </div>
        `;
    }

    function renderSpeedButton() {
        const settingsBtn = document.getElementById('va-ms-settings-btn');
        const isDefault = Math.abs(player.speed - 1.0) < 0.01;
        if (settingsBtn) {
            const highlighted = player.settingsOpen || !isDefault || player.autoPauseQuestion;
            settingsBtn.className = highlighted
                ? 'inline-flex items-center justify-center gap-1.5 h-9 px-2.5 sm:px-3 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap'
                : 'inline-flex items-center justify-center gap-1.5 h-9 px-2.5 sm:px-3 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 border border-slate-200 text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap';
            settingsBtn.title = 'Cài đặt trình phát (Tốc độ, EN/VI, Tự dừng, Ghim phần trên)';
            settingsBtn.innerHTML = `<i class="fa-solid fa-gear text-sm"></i><span>${formatSpeedLabel(player.speed)}</span>`;
        }

        const drillSpeedBtn = document.getElementById('va-ms-drill-speed-btn');
        if (drillSpeedBtn) {
            drillSpeedBtn.className = isDefault
                ? 'h-9 px-3 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 border border-slate-200 text-xs font-extrabold transition-all cursor-pointer'
                : 'h-9 px-3 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-extrabold transition-all cursor-pointer';
            drillSpeedBtn.textContent = formatSpeedLabel(player.speed);
        }
    }

    function renderLoopAllButton() {
        const btn = document.getElementById('va-ms-loop-all-btn');
        if (!btn) return;
        const on = Boolean(player.loopAll);
        btn.className = on
            ? 'inline-flex items-center justify-center gap-1.5 h-9 px-2.5 sm:px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white border border-indigo-600 shadow-xs text-xs font-extrabold transition-all cursor-pointer ring-2 ring-indigo-200 whitespace-nowrap'
            : 'inline-flex items-center justify-center gap-1.5 h-9 px-2.5 sm:px-3 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-600 hover:text-indigo-700 border border-slate-200 text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap';
        btn.title = on ? 'Đang lặp liên tục toàn bài xuyên màn hình khóa (bấm để tắt)' : 'Bật phát lặp liên tục toàn bài';
        btn.innerHTML = `<i class="fa-solid fa-repeat text-xs"></i><span class="text-[11px] sm:hidden">Lặp</span><span class="hidden sm:inline text-xs">${on ? 'Đang lặp' : 'Lặp bài'}</span>`;
    }

    function renderSettingsSheet() {
        const slot = document.getElementById('va-ms-settings-sheet');
        if (!slot) return;
        renderSpeedButton();

        if (!player.settingsOpen) {
            slot.classList.add('hidden');
            slot.innerHTML = '';
            return;
        }

        const isQa = player.mode === 'qa';
        const switchRow = ({ icon, title, subtitle, checked, onClick, disabled = false, badge = '' }) => `
            <button type="button" ${disabled ? 'disabled' : `onclick="${onClick}"`}
                class="w-full flex items-center justify-between gap-3 py-2.5 px-3 rounded-2xl border border-slate-100 bg-slate-50/80 ${disabled ? 'opacity-65 cursor-default' : 'hover:bg-indigo-50/60 hover:border-indigo-100 cursor-pointer'} transition-all text-left">
                <div class="flex items-start gap-2.5 min-w-0">
                    <span class="w-8 h-8 rounded-xl bg-white border border-slate-200/80 text-indigo-600 flex items-center justify-center text-xs shrink-0 mt-0.5">
                        <i class="fa-solid ${icon}"></i>
                    </span>
                    <div class="min-w-0">
                        <div class="flex items-center gap-1.5 flex-wrap">
                            <span class="text-xs sm:text-sm font-extrabold text-slate-800">${title}</span>
                            ${badge ? `<span class="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-700 text-[10px] font-bold">${badge}</span>` : ''}
                        </div>
                        ${subtitle ? `<p class="text-[11px] text-slate-500 leading-snug mt-0.5">${subtitle}</p>` : ''}
                    </div>
                </div>
                <span class="w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 flex items-center ${checked ? 'bg-indigo-600 justify-end' : 'bg-slate-300 justify-start'}">
                    <span class="w-5 h-5 rounded-full bg-white shadow-xs"></span>
                </span>
            </button>
        `;

        const isAlreadyOpen = !slot.classList.contains('hidden') && slot.innerHTML.trim() !== '';
        const animClass = isAlreadyOpen ? '' : 'va-ms-sheet-slide-up';
        slot.classList.remove('hidden');
        slot.innerHTML = `
            <div onclick="if (event.target === this) window.VA_MINISTORY.closeSettings()"
                class="absolute inset-0 z-30 bg-slate-900/40 backdrop-blur-[1px] flex items-end justify-center p-0">
                <div class="${animClass} w-full max-h-[85%] overflow-y-auto bg-white rounded-t-3xl border-t border-slate-200 shadow-[0_-12px_32px_-8px_rgba(15,23,42,0.25)] p-4 sm:p-5 space-y-3.5">
                    <div class="w-10 h-1 rounded-full bg-slate-200 mx-auto -mt-1"></div>
                    <div class="flex items-center justify-between">
                        <div class="flex items-center gap-2">
                            <span class="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-sm">
                                <i class="fa-solid fa-sliders"></i>
                            </span>
                            <h4 class="text-sm sm:text-base font-extrabold text-slate-900">Tùy chọn trình phát</h4>
                        </div>
                        <button type="button" onclick="window.VA_MINISTORY.closeSettings()"
                            class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center cursor-pointer"
                            title="Đóng cài đặt">
                            <i class="fa-solid fa-xmark text-xs"></i>
                        </button>
                    </div>

                    <div class="space-y-1.5">
                        <span class="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">Tốc độ phát</span>
                        <div class="grid grid-cols-4 gap-1.5 bg-slate-100 p-1 rounded-2xl">
                            ${SPEED_OPTIONS.map(spd => {
                                const active = Math.abs(player.speed - spd) < 0.01;
                                return `
                                    <button type="button" onclick="window.VA_MINISTORY.setSpeed(${spd})"
                                        class="py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${active ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-600 hover:text-indigo-700 hover:bg-white/70'}">
                                        ${formatSpeedLabel(spd)}
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    </div>

                    <div class="space-y-2">
                        ${switchRow({
                            icon: 'fa-eye',
                            title: 'Hiện lời thoại (EN)',
                            subtitle: isQa ? 'Bật để xem câu tiếng Anh khi nghe phản xạ' : 'Luôn hiển thị ở chế độ Truyện gốc',
                            checked: isQa ? player.showEn : true,
                            disabled: !isQa,
                            badge: isQa ? '' : 'Luôn bật',
                            onClick: 'window.VA_MINISTORY.toggleShowEn()'
                        })}
                        ${switchRow({
                            icon: 'fa-language',
                            title: 'Hiện dịch tiếng Việt (VI)',
                            subtitle: 'Hiển thị bản dịch đối chiếu bên dưới từng câu',
                            checked: player.showVi,
                            onClick: 'window.VA_MINISTORY.toggleShowVi()'
                        })}
                        ${isQa ? switchRow({
                            icon: 'fa-circle-pause',
                            title: 'Tự dừng ở câu hỏi',
                            subtitle: 'Tự tạm dừng sau câu hỏi để bạn trả lời to trước khi nghe đáp án',
                            checked: player.autoPauseQuestion,
                            onClick: 'window.VA_MINISTORY.toggleAutoPauseQuestion()'
                        }) : ''}
                        ${switchRow({
                            icon: 'fa-thumbtack',
                            title: 'Ghim cố định phần trên',
                            subtitle: 'Chỉ cuộn danh sách câu bên dưới; tắt để cuộn toàn trang',
                            checked: player.pinTop,
                            onClick: 'window.VA_MINISTORY.togglePinTop()'
                        })}
                    </div>

                    <button type="button" onclick="window.VA_MINISTORY.closeSettings()"
                        class="w-full py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-extrabold transition-all cursor-pointer">
                        Xong
                    </button>
                </div>
            </div>
        `;
    }

    function updatePlayButtonUI() {
        const btn = document.getElementById('va-ms-play-btn');
        if (btn) {
            if (player.waitingAfterQuestion) {
                btn.className = 'w-12 h-12 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-md flex items-center justify-center text-lg transition-all cursor-pointer animate-pulse';
                btn.innerHTML = '<i class="fa-solid fa-forward-step"></i>';
                btn.title = 'Nghe đáp án tiếp theo (Space)';
            } else if (player.isPlaying) {
                btn.className = 'w-12 h-12 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-md flex items-center justify-center text-lg transition-all cursor-pointer';
                btn.innerHTML = '<i class="fa-solid fa-pause"></i>';
                btn.title = 'Tạm dừng (Space)';
            } else {
                btn.className = 'w-12 h-12 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-md flex items-center justify-center text-lg transition-all cursor-pointer';
                btn.innerHTML = '<i class="fa-solid fa-play ml-0.5"></i>';
                btn.title = 'Phát (Space)';
            }
        }

        const drillPlayBtn = document.getElementById('va-ms-drill-play-btn');
        if (drillPlayBtn) {
            drillPlayBtn.innerHTML = player.isPlaying
                ? '<i class="fa-solid fa-pause"></i>'
                : '<i class="fa-solid fa-play ml-0.5"></i>';
            drillPlayBtn.title = player.isPlaying ? 'Tạm dừng câu này' : 'Nghe lại câu này';
        }
    }

    function updateProgressBarUI() {
        const slider = document.getElementById('va-ms-seek');
        const curEl = document.getElementById('va-ms-cur-time');
        const totEl = document.getElementById('va-ms-tot-time');
        if (!slider || !curEl || !totEl) return;

        const segs = getSegments();
        if (player.engine === 'mp3' && player.audio && player.audio.duration) {
            const cur = player.audio.currentTime || 0;
            const dur = player.audio.duration || 1;
            slider.value = String(Math.min(100, (cur / dur) * 100));
            curEl.textContent = fmtTime(cur);
            totEl.textContent = fmtTime(dur);
        } else {
            const total = Math.max(1, segs.length);
            const curIdx = Math.max(0, player.activeSegIdx);
            slider.value = String(Math.round(((curIdx + (player.isPlaying ? 0.5 : 0)) / total) * 100));
            curEl.textContent = `Nhịp ${Math.min(total, curIdx + 1)}/${total}`;
            totEl.textContent = 'TTS';
        }
    }

    function updatePauseCountdownUI() {
        const secEl = document.getElementById('va-ms-countdown-sec');
        const barEl = document.getElementById('va-ms-countdown-bar');
        const seg = getSegments()[player.activeSegIdx];
        const totalPause = getEffectivePauseSec(seg);
        if (secEl) secEl.textContent = `${player.pauseRemaining.toFixed(1)}s`;
        if (barEl) {
            const pct = Math.max(0, Math.min(100, (player.pauseRemaining / totalPause) * 100));
            barEl.style.width = `${pct}%`;
        }
    }

    function updateStageAndTranscriptUI() {
        renderQaStageCard();
        highlightActiveTranscriptRow();
    }

    function renderQaStageCard() {
        const stage = document.getElementById('va-ms-qa-stage');
        if (!stage) return;

        if (player.mode !== 'qa') {
            stage.classList.add('hidden');
            return;
        }
        stage.classList.remove('hidden');
        stage.style.minHeight = '126px';

        const segs = getSegments();
        const seg = segs[player.activeSegIdx];

        if (!seg) {
            stage.innerHTML = `
                <div class="p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-indigo-50 via-white to-blue-50 border border-indigo-200/80 text-center space-y-2">
                    <div class="flex items-center justify-center gap-2">
                        <span class="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center text-sm shadow-xs">
                            <i class="fa-solid fa-ear-listen"></i>
                        </span>
                        <h4 class="text-sm sm:text-base font-extrabold text-slate-900">Sẵn sàng luyện phản xạ Nghe – Đáp!</h4>
                    </div>
                    <p class="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                        Mỗi khi nghe câu hỏi, hãy <strong>trả lời to thành tiếng</strong> trong <strong>${formatPauseLabel(player.activeStory?.pauseAfterQuestionSec || 3)}</strong> nghỉ. Bấm nút <strong>⚙️</strong> bên dưới để chỉnh tốc độ, hiện lời thoại EN/VI hoặc bật Tự dừng.
                    </p>
                </div>
            `;
            return;
        }

        if (player.waitingAfterQuestion) {
            stage.innerHTML = `
                <div class="p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-amber-50 via-orange-50/70 to-white border-2 border-amber-300 text-center space-y-2.5 shadow-xs">
                    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500 text-white text-[11px] sm:text-xs font-extrabold">
                        <i class="fa-solid fa-microphone"></i>
                        <span>ĐANG TẠM DỪNG — ĐẾN LƯỢT BẠN TRẢ LỜI TO!</span>
                    </span>
                    ${player.showEn ? `<p class="text-sm sm:text-lg font-extrabold text-slate-900">${esc(seg.en)}</p>` : `<p class="text-xs sm:text-sm font-bold text-amber-900">Nói to câu trả lời của bạn bằng tiếng Anh rồi bấm tiếp để kiểm tra nhé!</p>`}
                    ${player.showVi ? `<p class="text-xs text-slate-600">${esc(seg.vi)}</p>` : ''}
                    <div>
                        <button type="button" onclick="window.VA_MINISTORY.continueAfterQuestion()"
                            class="px-4 py-2 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-sm transition-all cursor-pointer">
                            Tôi đã trả lời — Nghe đáp án <i class="fa-solid fa-arrow-right ml-1"></i>
                        </button>
                    </div>
                </div>
            `;
            return;
        }

        if (player.inPauseWindow && seg.role === 'question') {
            stage.innerHTML = `
                <div class="p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-emerald-50 via-teal-50/60 to-white border-2 border-emerald-400 text-center space-y-2.5 shadow-xs">
                    <div class="flex items-center justify-center gap-2">
                        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-600 text-white text-[11px] sm:text-xs font-extrabold animate-pulse">
                            <i class="fa-solid fa-microphone-lines"></i>
                            <span>TRẢ LỜI TO THÀNH TIẾNG NGAY!</span>
                        </span>
                        <span id="va-ms-countdown-sec" class="font-mono text-sm font-extrabold text-emerald-700">${player.pauseRemaining.toFixed(1)}s</span>
                    </div>
                    <div class="w-full max-w-xs mx-auto h-2 rounded-full bg-emerald-100 overflow-hidden">
                        <div id="va-ms-countdown-bar" class="h-full bg-emerald-500 transition-all duration-75 rounded-full" style="width: 100%"></div>
                    </div>
                    ${player.showEn ? `<p class="text-sm sm:text-base font-extrabold text-slate-900">${esc(seg.en)}</p>` : ''}
                    ${player.showVi ? `<p class="text-xs text-slate-600">${esc(seg.vi)}</p>` : ''}
                </div>
            `;
            updatePauseCountdownUI();
            return;
        }

        const roleMeta = {
            story: { bg: 'from-indigo-50 via-white to-blue-50 border-indigo-200', badge: 'bg-indigo-600 text-white', icon: 'fa-book-open', label: 'Tình tiết câu chuyện' },
            question: { bg: 'from-amber-50 via-white to-orange-50 border-amber-200', badge: 'bg-amber-500 text-white', icon: 'fa-circle-question', label: 'Câu hỏi phản xạ' },
            answer: { bg: 'from-emerald-50 via-white to-teal-50 border-emerald-200', badge: 'bg-emerald-600 text-white', icon: 'fa-circle-check', label: 'Đáp án xác nhận' }
        }[seg.role] || { bg: 'from-slate-50 to-white border-slate-200', badge: 'bg-slate-700 text-white', icon: 'fa-volume-high', label: 'Đang phát' };

        stage.innerHTML = `
            <div class="p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl bg-gradient-to-br ${roleMeta.bg} border text-center space-y-2 transition-all">
                <div class="flex items-center justify-center gap-2">
                    <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${roleMeta.badge}">
                        <i class="fa-solid ${roleMeta.icon}"></i>
                        <span>${roleMeta.label}</span>
                    </span>
                    <span class="text-[11px] font-bold text-slate-400">Nhịp ${player.activeSegIdx + 1}/${segs.length}</span>
                </div>
                ${player.showEn
                    ? `<p class="text-sm sm:text-lg font-extrabold text-slate-900 leading-relaxed">${highlightTargetWordsHTML(seg.en, player.activeStory.targetWords)}</p>`
                    : `<p class="text-xs sm:text-sm font-semibold text-slate-500">🎧 Đang ẩn lời thoại — tập trung nghe ngữ điệu nhé (mở <strong>⚙️</strong> để bật lời thoại)</p>`}
                ${player.showVi ? `<p class="text-xs sm:text-sm text-slate-600">${esc(seg.vi)}</p>` : ''}
            </div>
        `;
    }

    function renderWordInspector() {
        const slot = document.getElementById('va-ms-word-inspector');
        if (!slot) return;
        const ms = player.activeStory;
        const activePlugin = getPluginTab();
        if (!ms || !player.selectedWordTerm || isDrillMode() || (activePlugin && activePlugin.hideWordInspector)) {
            slot.classList.add('hidden');
            slot.innerHTML = '';
            return;
        }
        const wordObj = (ms.targetWords || []).find(w => w.term.toLowerCase() === player.selectedWordTerm.toLowerCase());
        if (!wordObj) {
            slot.classList.add('hidden');
            slot.innerHTML = '';
            return;
        }

        const saved = isWordSavedInBank(wordObj.term);
        slot.classList.remove('hidden');
        slot.innerHTML = `
            <div class="px-3 sm:px-5 pt-2.5 pb-2 bg-indigo-50/95 border-t border-indigo-200/90 shadow-[0_-6px_18px_-6px_rgba(79,70,229,0.18)]">
                <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2.5 min-w-0 flex-1">
                        <button type="button" onclick="window.VA_MINISTORY.speakWord('${safeJs(wordObj.term)}', this)"
                            class="w-9 h-9 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center shrink-0 cursor-pointer transition-all shadow-2xs"
                            title="Nghe phát âm từ này (sẽ tạm dừng bài đang phát)">
                            <i class="fa-solid fa-volume-high text-xs"></i>
                        </button>
                        <div class="min-w-0 flex-1">
                            <div class="flex items-center gap-1.5 flex-wrap">
                                <span class="font-extrabold text-sm text-indigo-950">${esc(wordObj.term)}</span>
                                ${wordObj.pos ? `<span class="px-1.5 py-0.5 rounded bg-white text-[10px] font-bold text-slate-600 border border-slate-200">${esc(wordObj.pos)}</span>` : ''}
                                ${wordObj.ipa ? `<span class="font-mono text-xs text-indigo-600">${esc(wordObj.ipa)}</span>` : ''}
                            </div>
                            <p class="text-xs font-bold text-emerald-700 leading-snug">${esc(wordObj.vi)}</p>
                        </div>
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0">
                        ${saved ? `
                            <span class="px-2.5 py-1.5 rounded-xl bg-emerald-100 text-emerald-800 border border-emerald-200 text-[11px] sm:text-xs font-extrabold whitespace-nowrap">
                                <i class="fa-solid fa-check mr-1"></i>Đã lưu
                            </span>
                        ` : `
                            <button type="button" onclick="window.VA_MINISTORY.saveWord('${safeJs(wordObj.term)}')"
                                class="px-2.5 sm:px-3 py-1.5 rounded-xl bg-white hover:bg-indigo-600 text-indigo-700 hover:text-white border border-indigo-300 text-[11px] sm:text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap">
                                <i class="fa-solid fa-bookmark mr-1"></i>Lưu SRS
                            </button>
                        `}
                        <button type="button" onclick="window.VA_MINISTORY.closeWordInspector()"
                            class="w-7 h-7 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-white flex items-center justify-center cursor-pointer" title="Đóng thẻ từ">
                            <i class="fa-solid fa-xmark text-xs"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    function highlightActiveTranscriptRow() {
        const listEl = document.getElementById('va-ms-transcript-list');
        if (!listEl) return;
        const rows = listEl.querySelectorAll('[data-ms-seg-idx]');
        rows.forEach(row => {
            const idx = Number(row.getAttribute('data-ms-seg-idx'));
            const isActive = idx === player.activeSegIdx;
            row.classList.toggle('ring-2', isActive);
            row.classList.toggle('ring-indigo-400', isActive);
            row.classList.toggle('bg-indigo-50/80', isActive);
            row.classList.toggle('border-indigo-300', isActive);
        });
        scrollActiveTranscriptIntoCenter();
    }

    function scrollActiveTranscriptIntoCenter() {
        if (player.activeSegIdx < 0) return;

        const scrollKey = `${player.activeStory?.id || ''}_${player.mode}_${player.povKey}_${player.activeSegIdx}`;
        if (scrollKey === lastScrolledKey) return;
        lastScrolledKey = scrollKey;

        requestAnimationFrame(() => {
            const listEl = document.getElementById('va-ms-transcript-list');
            if (!listEl) return;

            const activeRow = listEl.querySelector(`[data-ms-seg-idx="${player.activeSegIdx}"]`);
            if (!activeRow || typeof activeRow.getBoundingClientRect !== 'function') return;

            let scrollEl = activeRow.parentElement;
            while (scrollEl && scrollEl !== document.body && scrollEl !== document.documentElement) {
                const ovY = window.getComputedStyle(scrollEl).overflowY;
                const isScrollable = (ovY === 'auto' || ovY === 'scroll' || ovY === 'overlay')
                    && (scrollEl.scrollHeight > scrollEl.clientHeight + 2);
                if (isScrollable) break;
                scrollEl = scrollEl.parentElement;
            }

            if (!scrollEl || scrollEl === document.body || scrollEl === document.documentElement) {
                activeRow.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
                return;
            }

            const bottomPad = Math.round(scrollEl.clientHeight * 0.45);
            const targetPad = bottomPad > 80 ? `${bottomPad}px` : '';
            if (targetPad && listEl.style.paddingBottom !== targetPad) {
                listEl.style.paddingBottom = targetPad;
            }

            const scrollRect = scrollEl.getBoundingClientRect();
            const rowRect = activeRow.getBoundingClientRect();
            const targetCenterY = scrollRect.top + scrollRect.height / 2;
            const rowCenterY = rowRect.top + rowRect.height / 2;
            const deltaY = rowCenterY - targetCenterY;

            if (Math.abs(deltaY) > 12) {
                scrollEl.scrollTo({
                    top: Math.max(0, scrollEl.scrollTop + deltaY),
                    behavior: 'smooth'
                });
            }
        });
    }

    function renderTranscriptList() {
        const listEl = document.getElementById('va-ms-transcript-list');
        if (!listEl || !player.activeStory) return;

        const segs = getSegments();
        const showTranscript = player.mode === 'story' || player.showEn || player.showVi;

        if (!showTranscript) {
            listEl.innerHTML = `
                <div class="p-4 rounded-2xl bg-slate-50 border border-dashed border-slate-200 text-center text-xs text-slate-500">
                    Lời thoại đang ẩn để luyện phản xạ nghe tự nhiên. Bấm icon <strong>⚙️</strong> ở góc dưới trái để bật <strong>Lời thoại (EN)</strong> hoặc <strong>Dịch (VI)</strong> khi cần đối chiếu nhé!
                </div>
            `;
            return;
        }

        const roleTag = (role) => {
            if (player.mode === 'story') return '';
            if (role === 'question') return '<span class="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-extrabold shrink-0">Hỏi</span>';
            if (role === 'answer') return '<span class="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-extrabold shrink-0">Đáp</span>';
            return '<span class="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-700 text-[10px] font-extrabold shrink-0">Truyện</span>';
        };

        listEl.innerHTML = segs.map((seg, idx) => {
            const isActive = idx === player.activeSegIdx;
            const isLooping = idx === player.loopSegIdx;
            const showEnLine = player.mode === 'story' || player.showEn;
            const showViLine = player.showVi;
            const povChanges = (player.mode === 'story' && player.highlightPovDiff && Array.isArray(seg.changes))
                ? seg.changes
                : [];
            return `
                <div data-ms-seg-idx="${idx}" onclick="window.VA_MINISTORY.jumpToSegment(${idx})"
                    class="p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${isActive ? 'ring-2 ring-indigo-400 bg-indigo-50/80 border-indigo-300' : 'bg-white hover:bg-slate-50 border-slate-200/90'}">
                    <div class="space-y-1 min-w-0 flex-1">
                        <div class="flex items-center gap-1.5">
                            <span class="text-[10px] font-mono font-bold text-slate-400">#${idx + 1}</span>
                            ${roleTag(seg.role)}
                            ${seg.role === 'question' && player.mode === 'qa' ? `<span class="text-[10px] font-bold text-emerald-600">• nghỉ ${formatPauseLabel(getEffectivePauseSec(seg))}</span>` : ''}
                        </div>
                        ${showEnLine ? `<p class="text-sm sm:text-base font-bold text-slate-900 leading-relaxed">${highlightTargetWordsHTML(seg.en, player.activeStory.targetWords, povChanges)}</p>` : ''}
                        ${showViLine ? `<p class="text-xs sm:text-sm text-slate-600">${esc(seg.vi)}</p>` : ''}
                    </div>
                    <button type="button" onclick="event.stopPropagation(); window.VA_MINISTORY.toggleLoopSegment(${idx})"
                        class="w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 transition-all cursor-pointer ${isLooping ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xs' : 'bg-slate-50 hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 border-slate-200'}"
                        title="${isLooping ? 'Tắt lặp câu này' : 'Lặp lại câu này (Shadowing)'}">
                        <i class="fa-solid fa-repeat text-xs"></i>
                    </button>
                </div>
            `;
        }).join('');
    }

    function centerActiveTabInStrip() {
        const strip = document.getElementById('va-ms-tabs');
        if (!strip) return;
        const activeBtn = strip.querySelector('[data-ms-tab-active="1"]');
        if (!activeBtn) return;
        const targetLeft = activeBtn.offsetLeft - Math.max(0, (strip.clientWidth - activeBtn.clientWidth) / 2);
        strip.scrollLeft = Math.max(0, targetLeft);
    }

    function renderModalBody() {
        const bodyEl = document.getElementById('va-ms-modal-body');
        const footerEl = document.getElementById('va-ms-footer');
        const ms = player.activeStory;
        if (!bodyEl || !ms) return;

        const isStory = player.mode === 'story';
        const isQa = player.mode === 'qa';
        const drillActive = isDrillMode();
        const activePlugin = getPluginTab();
        const hideFooter = drillActive || Boolean(activePlugin && activePlugin.hideFooter);
        const pinned = Boolean(player.pinTop);
        const tabs = getAvailableTabs(ms);

        if (footerEl) {
            footerEl.classList.toggle('hidden', hideFooter);
        }

        bodyEl.className = pinned
            ? 'flex-1 min-h-0 flex flex-col overflow-hidden bg-slate-50/40'
            : 'flex-1 min-h-0 overflow-y-auto px-4 sm:px-5 py-3.5 space-y-3 bg-slate-50/40';

        const topZoneCls = pinned
            ? 'shrink-0 px-4 sm:px-5 pt-3 pb-2.5 space-y-2.5 bg-slate-50/95 border-b border-slate-200/80'
            : 'space-y-3';

        const scrollZoneCls = pinned
            ? 'flex-1 min-h-0 overflow-y-auto px-4 sm:px-5 py-3 space-y-2.5'
            : 'space-y-2.5';

        const tabBtnCls = (active) => active
            ? 'shrink-0 sm:flex-1 py-2 px-3 rounded-xl text-xs font-extrabold transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap bg-white text-indigo-700 shadow-xs'
            : 'shrink-0 sm:flex-1 py-2 px-3 rounded-xl text-xs font-extrabold transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap text-slate-600 hover:text-indigo-700';

        bodyEl.innerHTML = `
            <div id="va-ms-top-zone" class="${topZoneCls}">
                <div id="va-ms-tabs" class="va-ms-tabs-scroll flex items-center gap-1.5 overflow-x-auto bg-slate-100 p-1 rounded-2xl">
                    ${tabs.map(t => {
                        const active = player.mode === t.key;
                        return `
                            <button type="button" data-ms-tab-active="${active ? '1' : '0'}" onclick="window.VA_MINISTORY.setMode('${safeJs(t.key)}')" class="${tabBtnCls(active)}">
                                <i class="fa-solid ${esc(t.icon || 'fa-circle')}"></i>
                                <span>${esc(t.label)}</span>
                            </button>
                        `;
                    }).join('')}
                </div>

                ${isStory ? `<div id="va-ms-pov-bar" class="hidden"></div>` : ''}
                ${activePlugin && typeof activePlugin.renderTop === 'function' ? `<div id="va-ms-plugin-top"></div>` : ''}

                <div id="va-ms-engine-note" class="hidden px-3.5 py-2 rounded-2xl bg-amber-50 border border-amber-200/90 text-[11px] sm:text-xs text-amber-900 flex items-start gap-2">
                    <i class="fa-solid fa-wand-magic-sparkles text-amber-500 mt-0.5 shrink-0"></i>
                    <span>Đang phát thử bằng giọng máy (TTS). Chạy <code class="px-1 py-0.5 rounded bg-white font-mono text-[10px]">python build_ministory_audio.py</code> để tạo bản thu <strong>MP3 ElevenLabs</strong> chuẩn từng giây nhé!</span>
                </div>

                ${isQa ? `<div id="va-ms-qa-stage"></div>` : ''}
            </div>

            <div id="va-ms-scroll-zone" class="${scrollZoneCls}">
                ${activePlugin ? `
                    <div id="va-ms-plugin-workspace" class="space-y-3.5"></div>
                ` : drillActive ? `
                    <div id="va-ms-drill-workspace" class="space-y-3.5"></div>
                ` : `
                    ${isStory ? `
                        <p class="text-[11px] font-semibold text-slate-400 px-1">Chạm vào câu để nghe lại • Chạm từ tô màu để lưu SRS • Bấm <strong>⚙️</strong> để bật dịch VI</p>
                    ` : ''}
                    <div id="va-ms-transcript-list" class="space-y-2"></div>
                `}
            </div>
        `;

        centerActiveTabInStrip();
        renderPovBar();
        renderEngineBanner();
        renderWordInspector();

        if (activePlugin) {
            const topSlot = document.getElementById('va-ms-plugin-top');
            if (topSlot && typeof activePlugin.renderTop === 'function') activePlugin.renderTop(topSlot, ctx);
            const workSlot = document.getElementById('va-ms-plugin-workspace');
            if (workSlot && typeof activePlugin.render === 'function') activePlugin.render(workSlot, ctx);
        } else if (drillActive) {
            drillsMod.renderDrillWorkspace();
        } else {
            renderQaStageCard();
            renderTranscriptList();
            renderSpeedButton();
            renderLoopAllButton();
            updatePlayButtonUI();
            updateProgressBarUI();
        }
    }

    // ==================== BÀN PHÍM & MỞ / NHÚNG TRÌNH PHÁT ====================
    function buildShellInnerHTML(isEmbedded) {
        const dialogCls = isEmbedded
            ? 'va-ms-dialog relative w-full h-full min-h-[540px] bg-white rounded-3xl shadow-sm border border-slate-200/90 flex flex-col overflow-hidden'
            : 'va-ms-dialog relative w-full h-[100dvh] sm:h-[90vh] sm:max-h-[92vh] sm:max-w-2xl bg-white rounded-none sm:rounded-3xl shadow-2xl border-0 sm:border sm:border-slate-200/90 flex flex-col overflow-hidden animate-fade-in';

        return `
            <div class="${dialogCls}">
                <div id="va-ms-header"></div>
                <div id="va-ms-modal-body"></div>
                <div id="va-ms-word-inspector" class="hidden shrink-0"></div>

                <div id="va-ms-footer" class="va-ms-footer px-3 sm:px-5 py-3 bg-white border-t border-slate-200/90 shrink-0 space-y-2">
                    <div class="flex items-center gap-2.5">
                        <span id="va-ms-cur-time" class="text-[11px] font-mono font-bold text-slate-500 min-w-[44px]">0:00</span>
                        <input id="va-ms-seek" type="range" min="0" max="100" step="0.5" value="0"
                            oninput="window.VA_MINISTORY.seekByPercent(this.value)"
                            class="flex-1 accent-indigo-600 h-1.5 rounded-lg cursor-pointer">
                        <span id="va-ms-tot-time" class="text-[11px] font-mono font-bold text-slate-500 min-w-[38px] text-right">0:00</span>
                    </div>

                    <div class="flex items-center justify-between gap-2">
                        <button id="va-ms-settings-btn" type="button" onclick="window.VA_MINISTORY.toggleSettings()"></button>

                        <div class="flex items-center gap-1.5 sm:gap-2">
                            <button type="button" onclick="window.VA_MINISTORY.prevSegment()"
                                class="w-9 h-9 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 flex items-center justify-center text-sm transition-all cursor-pointer"
                                title="Câu trước (Mũi tên trái)">
                                <i class="fa-solid fa-backward-step"></i>
                            </button>
                            <button type="button" onclick="window.VA_MINISTORY.seekRelative(-3)"
                                class="h-9 px-2 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 flex items-center justify-center gap-0.5 text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap"
                                title="Tua ngược 3 giây">
                                <i class="fa-solid fa-rotate-left text-[11px]"></i><span>3s</span>
                            </button>
                            <button id="va-ms-play-btn" type="button" onclick="window.VA_MINISTORY.togglePlay()"></button>
                            <button type="button" onclick="window.VA_MINISTORY.nextSegment()"
                                class="w-9 h-9 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 flex items-center justify-center text-sm transition-all cursor-pointer"
                                title="Câu sau (Mũi tên phải)">
                                <i class="fa-solid fa-forward-step"></i>
                            </button>
                        </div>

                        <div class="flex items-center gap-1.5">
                            <button id="va-ms-loop-all-btn" type="button" onclick="window.VA_MINISTORY.toggleLoopAll()"></button>
                            <button type="button" onclick="window.VA_MINISTORY.completeCurrent()"
                                class="hidden sm:inline-flex items-center gap-1 h-9 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap"
                                title="Đánh dấu hoàn thành lượt nghe">
                                <i class="fa-solid fa-check"></i><span>Xong lượt</span>
                            </button>
                        </div>
                    </div>
                </div>

                <div id="va-ms-settings-sheet" class="hidden"></div>
            </div>
        `;
    }

    function handleModalKeydown(e) {
        if (!player.activeStory) return;
        const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
        if (tag === 'input' || tag === 'textarea') return;

        const activePlugin = getPluginTab();
        if (activePlugin && typeof activePlugin.onKeydown === 'function') {
            if (activePlugin.onKeydown(e, ctx) === true) return;
        }

        if (e.key === 'Escape') {
            if (player.settingsOpen) {
                e.preventDefault();
                closeSettings();
            } else if (player.hostType === 'modal') {
                e.preventDefault();
                closePlayer();
            }
        } else if (e.code === 'Space' && !activePlugin) {
            e.preventDefault();
            audioMod.togglePlay();
        } else if (e.key === 'ArrowLeft' && !activePlugin) {
            e.preventDefault();
            audioMod.prevSegment();
        } else if (e.key === 'ArrowRight' && !activePlugin) {
            e.preventDefault();
            audioMod.nextSegment();
        }
    }

    function resetSessionState(ms, options = {}) {
        loadUiPrefs();
        const tabs = getAvailableTabs(ms);
        const preferredMode = options.initialMode && tabs.some(t => t.key === options.initialMode)
            ? options.initialMode
            : (tabs[0]?.key || 'story');

        player.activeStory = ms;
        player.mode = preferredMode;
        player.povKey = options.initialPov || 'present';
        player.highlightPovDiff = true;
        lastScrolledKey = '';
        player.showEn = false;
        player.showVi = false;
        player.autoPauseQuestion = false;
        player.settingsOpen = false;
        player.loopAll = false;
        player.selectedWordTerm = '';
        player.speed = loadSavedSpeed();
        player.onCloseCallback = typeof options.onClose === 'function' ? options.onClose : null;

        player.drillIdx = 0;
        player.drillLoop = false;
        player.drillPeek = false;
        player.clozePlans = {};
        player.clozeState = {};
        player.dictationState = {};
        player.drillRewarded = { cloze: false, dictation: false };

        pluginTabs.forEach(pt => {
            if (typeof pt.onReset === 'function') pt.onReset(ctx);
        });
    }

    function openPlayer(storyIdOrObj, options = {}) {
        const ms = resolveStory(storyIdOrObj);
        if (!ms) {
            if (typeof global.showToast === 'function') {
                global.showToast('Chưa tải được dữ liệu Mini-Story. Hãy kiểm tra file data/ministories_data.js nhé!', 'warning');
            }
            return;
        }

        injectStyles();
        closePlayer();
        resetSessionState(ms, options);
        player.hostType = 'modal';
        player.mountTarget = null;

        audioMod.initAudioForCurrentMode();

        const modal = document.createElement('div');
        modal.id = 'va-ministory-modal';
        modal.className = `fixed inset-0 z-[9999] bg-slate-900/65 backdrop-blur-xs flex items-stretch sm:items-center justify-center p-0 sm:p-4${player.fullScreen ? ' va-ms-fullscreen' : ''}`;
        modal.onclick = (e) => {
            if (e.target === modal) closePlayer();
        };
        modal.innerHTML = buildShellInnerHTML(false);

        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';
        document.addEventListener('keydown', handleModalKeydown);
        document.addEventListener('visibilitychange', audioMod.handleVisibilityChange);

        renderModalHeader();
        renderModalBody();
        renderSettingsSheet();
    }

    // Nhúng thẳng trình phát vào một khung trang bất kỳ (dùng khi tách thành trang riêng)
    function mountPlayer(containerElOrSelector, storyIdOrObj, options = {}) {
        const target = typeof containerElOrSelector === 'string'
            ? document.querySelector(containerElOrSelector)
            : containerElOrSelector;
        const ms = resolveStory(storyIdOrObj);
        if (!target || !ms) return false;

        injectStyles();
        closePlayer();
        resetSessionState(ms, options);
        player.hostType = 'embedded';
        player.mountTarget = target;

        audioMod.initAudioForCurrentMode();
        target.innerHTML = buildShellInnerHTML(true);

        document.addEventListener('keydown', handleModalKeydown);
        document.addEventListener('visibilitychange', audioMod.handleVisibilityChange);

        renderModalHeader();
        renderModalBody();
        renderSettingsSheet();
        return true;
    }

    function closePlayer() {
        const activePlugin = getPluginTab();
        if (activePlugin && typeof activePlugin.onLeave === 'function') {
            activePlugin.onLeave(ctx);
        }

        audioMod.destroyAudio();

        const modal = document.getElementById('va-ministory-modal');
        if (modal) modal.remove();
        if (player.hostType === 'embedded' && player.mountTarget) {
            player.mountTarget.innerHTML = '';
        }

        document.body.style.overflow = '';
        document.removeEventListener('keydown', handleModalKeydown);
        document.removeEventListener('visibilitychange', audioMod.handleVisibilityChange);

        const cb = player.onCloseCallback;
        player.activeStory = null;
        player.hostType = null;
        player.mountTarget = null;
        player.onCloseCallback = null;
        player.settingsOpen = false;
        if (typeof cb === 'function') cb();
    }

    // ==================== KẾT NỐI NGỮ CẢNH CHUNG (_VA_MS_CTX) ====================
    const ctx = {
        player,
        esc,
        safeJs,
        fmtTime,
        formatSpeedLabel,
        formatPauseLabel,
        getEffectivePauseSec,
        isDrillMode,
        isPluginMode,
        getAvailablePovs,
        getActivePov,
        getPovSegments,
        isUsingCustomPov,
        isAudioReadyForCurrentView,
        getSegments,
        getAudioUrl,
        getCurrentSegmentIndex,
        highlightTargetWordsHTML,
        markCompleted,
        renderEngineBanner,
        renderSpeedButton,
        renderLoopAllButton,
        renderTranscriptList,
        renderModalBody,
        updatePlayButtonUI,
        updateProgressBarUI,
        updatePauseCountdownUI,
        updateStageAndTranscriptUI,
        audio: null,
        drills: null
    };

    const audioMod = global._VA_MS_AUDIO
        ? global._VA_MS_AUDIO.create(ctx)
        : {
            initAudioForCurrentMode: () => {},
            stopAllPlayback: () => {},
            destroyAudio: () => {},
            pausePlayback: () => {},
            togglePlay: () => {},
            playDrillSentence: () => {},
            playSegmentOnce: () => {},
            continueAfterQuestion: () => {},
            prevSegment: () => {},
            nextSegment: () => {},
            seekRelative: () => {},
            seekByPercent: () => {},
            jumpToSegment: () => {},
            toggleLoopAll: () => {},
            toggleLoopSegment: () => {},
            speakSingleWord: () => {},
            handleVisibilityChange: () => {},
            updateMediaSessionPositionState: () => {}
        };

    const drillsMod = global._VA_MS_DRILLS
        ? global._VA_MS_DRILLS.create(ctx)
        : {
            renderDrillWorkspace: () => {},
            toggleDrillPlay: () => {},
            toggleDrillLoop: () => {},
            toggleDrillPeek: () => {},
            selectDrillSegment: () => {},
            prevDrillSegment: () => {},
            nextDrillSegment: () => {},
            onClozeInput: () => {},
            handleClozeKeydown: () => {},
            checkCloze: () => {},
            retryCloze: () => {},
            onDictationInput: () => {},
            handleDictationKeydown: () => {},
            checkDictation: () => {},
            retryDictation: () => {}
        };

    ctx.audio = audioMod;
    ctx.drills = drillsMod;
    global._VA_MS_CTX = ctx;

    loadProgress();

    // Nhận các tab plugin nếu file plugin nạp trước ministory_player.js
    if (Array.isArray(global._VA_MS_PENDING_TABS)) {
        global._VA_MS_PENDING_TABS.forEach(registerTab);
        global._VA_MS_PENDING_TABS = [];
    }

    global.VA_MINISTORY = {
        open: openPlayer,
        mount: mountPlayer,
        close: closePlayer,
        unmount: closePlayer,
        registerTab,
        isCompleted,
        getListenCount,
        setMode,
        setPov,
        toggleHighlightPovDiff,
        togglePlay: () => audioMod.togglePlay(),
        continueAfterQuestion: () => audioMod.continueAfterQuestion(),
        prevSegment: () => audioMod.prevSegment(),
        nextSegment: () => audioMod.nextSegment(),
        seekRelative: (d) => audioMod.seekRelative(d),
        seekByPercent: (p) => audioMod.seekByPercent(p),
        jumpToSegment: (i) => audioMod.jumpToSegment(i),
        toggleLoopAll: () => audioMod.toggleLoopAll(),
        toggleLoopSegment: (i) => audioMod.toggleLoopSegment(i),
        cycleSpeed,
        setSpeed,
        setQuestionPause,
        toggleShowEn,
        toggleShowVi,
        toggleAutoPauseQuestion,
        togglePinTop,
        toggleHeaderCollapse,
        toggleFullScreen,
        toggleSettings,
        closeSettings,
        inspectWord,
        closeWordInspector,
        speakWord: (term, btnEl) => audioMod.speakSingleWord(term, btnEl),
        saveWord: saveTargetWordToSrs,
        completeCurrent: () => markCompleted(player.activeStory, true),
        toggleDrillPlay: () => drillsMod.toggleDrillPlay(),
        toggleDrillLoop: () => drillsMod.toggleDrillLoop(),
        toggleDrillPeek: () => drillsMod.toggleDrillPeek(),
        selectDrillSegment: (i, ap) => drillsMod.selectDrillSegment(i, ap),
        prevDrillSegment: () => drillsMod.prevDrillSegment(),
        nextDrillSegment: () => drillsMod.nextDrillSegment(),
        onClozeInput: (b, v) => drillsMod.onClozeInput(b, v),
        handleClozeKeydown: (e, b) => drillsMod.handleClozeKeydown(e, b),
        checkCloze: () => drillsMod.checkCloze(),
        retryCloze: () => drillsMod.retryCloze(),
        onDictationInput: (v) => drillsMod.onDictationInput(v),
        handleDictationKeydown: (e) => drillsMod.handleDictationKeydown(e),
        checkDictation: () => drillsMod.checkDictation(),
        retryDictation: () => drillsMod.retryDictation()
    };
})(window);