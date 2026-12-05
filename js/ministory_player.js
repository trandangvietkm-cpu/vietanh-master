/**
 * MODULE: TRÌNH PHÁT CHUYỆN NGẮN PHẢN XẠ — MINI-STORY PLAYER (js/ministory_player.js)
 * Phong cách Effortless English (Listen & Answer + Main Story Sync):
 * - Chế độ 1 (Mặc định): Nghe & Đáp tốc độ — mặc định ẩn chữ để luyện tai, đồng hồ đếm ngược 2.5s trả lời to,
 *   công tắc "Tự dừng ở câu hỏi" cho người mới A1.
 * - Chế độ 2: Truyện gốc đồng bộ phụ đề — chạy sáng từng câu theo timestamp MP3, chạm câu để Shadowing,
 *   lặp 1 câu, tô sáng từ vựng trọng tâm & thẻ tra từ ghim nổi ngay trên thanh điều khiển đáy (tra im lặng khi đang phát).
 * - Lặp xuyên màn hình khóa (audio.loop + Media Session API), nút Câu trước / Câu sau, nút Tốc độ 1 chạm,
 *   Header tách dòng không cắt chữ & full màn hình trên điện thoại.
 */
(function (global) {
    const PROGRESS_KEY = 'va_ministory_progress_v1';
    const SPEED_KEY = 'va_ministory_speed_v1';
    const SPEED_OPTIONS = [0.75, 0.85, 1.0, 1.15];

    let msProgress = {
        completedIds: [], // ['ms_warmup_week_1', ...]
        listenCounts: {}  // { 'ms_warmup_week_1': 3 }
    };

    const player = {
        activeStory: null,
        mode: 'qa',               // 'qa' (Nghe & Đáp) | 'story' (Truyện gốc)
        showEn: false,            // Trong chế độ qa mặc định ẩn EN; story luôn hiện EN
        showVi: false,            // Mặc định ẩn VI để luyện nghe trước
        autoPauseQuestion: false, // Tự dừng ngay sau khi kết thúc câu hỏi
        speed: 1.0,               // 0.75 | 0.85 | 1.0 | 1.15
        loopAll: false,           // Phát lặp lại liên tục toàn bài xuyên màn hình khóa (cả 2 tab)
        loopSegIdx: -1,           // >= 0 nếu đang lặp 1 câu cụ thể (Shadowing)
        activeSegIdx: -1,
        inPauseWindow: false,
        pauseRemaining: 0,
        waitingAfterQuestion: false,
        pausedQuestionSegIdx: -1,
        selectedWordTerm: '',
        engine: 'mp3',            // 'mp3' | 'tts'
        isPlaying: false,
        audio: null,
        prevAudioTime: 0,
        rafId: null,
        ttsTimer: null,
        ttsCountdownInterval: null,
        ttsSegIdx: 0,
        ttsSessionToken: 0,
        lastTriggeredPauseSeg: -1
    };

    let msWakeLock = null;

    async function requestScreenWakeLock() {
        if (!('wakeLock' in navigator)) return;
        if (document.visibilityState !== 'visible') return;
        if (msWakeLock) return;
        try {
            msWakeLock = await navigator.wakeLock.request('screen');
            msWakeLock.addEventListener('release', () => {
                msWakeLock = null;
            });
        } catch (e) {}
    }

    async function releaseScreenWakeLock() {
        if (!msWakeLock) return;
        try {
            await msWakeLock.release();
        } catch (e) {} finally {
            msWakeLock = null;
        }
    }

    function injectStyles() {
        if (document.getElementById('va-ministory-inline-style')) return;
        const st = document.createElement('style');
        st.id = 'va-ministory-inline-style';
        st.textContent = `
            #va-ministory-modal {
                z-index: 9999;
            }
            #va-ms-modal-body {
                -webkit-overflow-scrolling: touch;
                overscroll-behavior: contain;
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
                    padding-top: max(1rem, env(safe-area-inset-top)) !important;
                }
                #va-ministory-modal .va-ms-footer {
                    padding-bottom: max(0.875rem, env(safe-area-inset-bottom)) !important;
                }
            }
        `;
        document.head.appendChild(st);
    }

    function loadProgress() {
        try {
            const raw = JSON.parse(localStorage.getItem(PROGRESS_KEY));
            if (raw && typeof raw === 'object') {
                msProgress.completedIds = Array.isArray(raw.completedIds) ? raw.completedIds : [];
                msProgress.listenCounts = (raw.listenCounts && typeof raw.listenCounts === 'object') ? raw.listenCounts : {};
            }
        } catch (e) {}
    }

    function saveProgress() {
        try {
            localStorage.setItem(PROGRESS_KEY, JSON.stringify(msProgress));
        } catch (e) {}
    }

    function loadSavedSpeed() {
        try {
            const saved = Number(localStorage.getItem(SPEED_KEY));
            if (SPEED_OPTIONS.some(s => Math.abs(s - saved) < 0.01)) {
                return saved;
            }
        } catch (e) {}
        return 1.0;
    }

    function formatSpeedLabel(spd) {
        const n = Number(spd) || 1.0;
        return (Math.abs(n - Math.round(n)) < 0.001 ? String(Math.round(n)) : String(n)) + 'x';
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
        if (firstTime) {
            msProgress.completedIds.push(ms.id);
        }
        msProgress.listenCounts[ms.id] = (Number(msProgress.listenCounts[ms.id]) || 0) + 1;
        saveProgress();

        if (firstTime) {
            if (typeof global.addXP === 'function') global.addXP(20);
            if (typeof global.recordDailyPracticeActivity === 'function') global.recordDailyPracticeActivity();
            if (showNotice && typeof global.showToast === 'function') {
                global.showToast(`🎉 Tuyệt vời! Bạn đã hoàn thành Mini-Story "${ms.titleVi}" (+20 XP)!`, 'success');
            }
        } else if (showNotice && typeof global.showToast === 'function') {
            global.showToast(`👏 Hoàn thành lần nghe thứ ${msProgress.listenCounts[ms.id]}! Nghe lặp lại giúp phản xạ bật ra tự nhiên hơn nữa nhé.`, 'success');
        }

        if (global.VA_WARMUP && typeof global.VA_WARMUP.renderWarmupPage === 'function') {
            global.VA_WARMUP.renderWarmupPage();
        }
        renderModalHeaderMeta();
    }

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

    function getSegments() {
        if (!player.activeStory) return [];
        return player.mode === 'story'
            ? (player.activeStory.storySegments || [])
            : (player.activeStory.qaSegments || []);
    }

    function getAudioUrl() {
        if (!player.activeStory) return '';
        return player.mode === 'story'
            ? (player.activeStory.audioMainStory || '')
            : (player.activeStory.audioListenAnswer || '');
    }

    function getCurrentSegmentIndex() {
        const segs = getSegments();
        if (!segs.length) return -1;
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

    // ==================== MEDIA SESSION API (ĐIỀU KHIỂN NGOÀI MÀN HÌNH KHÓA) ====================
    function setupMediaSession() {
        if (!('mediaSession' in navigator) || !player.activeStory) return;
        const ms = player.activeStory;
        const modeLabel = player.mode === 'story' ? 'Truyện gốc (Shadowing)' : 'Nghe & Đáp tốc độ';

        try {
            if (typeof global.MediaMetadata === 'function') {
                const icon192 = new URL('./icons/icon-192.png', global.location.href).href;
                const icon512 = new URL('./icons/icon-512.png', global.location.href).href;
                navigator.mediaSession.metadata = new global.MediaMetadata({
                    title: ms.title || 'Mini-Story',
                    artist: 'ViệtAnh Master • Mini-Story',
                    album: `${modeLabel}${ms.titleVi ? ' • ' + ms.titleVi : ''}`,
                    artwork: [
                        { src: icon192, sizes: '192x192', type: 'image/png' },
                        { src: icon512, sizes: '512x512', type: 'image/png' }
                    ]
                });
            }
        } catch (e) {}
        

        const bindHandler = (action, fn) => {
            try { navigator.mediaSession.setActionHandler(action, fn); } catch (e) {}
        };

        bindHandler('play', () => {
            if (!player.isPlaying) togglePlay();
        });
        bindHandler('pause', () => {
            if (player.isPlaying) pausePlayback();
        });
        bindHandler('previoustrack', () => prevSegment());
        bindHandler('nexttrack', () => nextSegment());
        bindHandler('seekbackward', () => prevSegment());
        bindHandler('seekforward', () => nextSegment());
        bindHandler('seekto', (details) => {
            if (player.engine === 'mp3' && player.audio && details && typeof details.seekTime === 'number') {
                const dur = player.audio.duration || 0;
                const clamped = Math.max(0, Math.min(dur, details.seekTime));
                player.audio.currentTime = clamped;
                player.prevAudioTime = clamped;
                player.lastTriggeredPauseSeg = -1;
                player.waitingAfterQuestion = false;
                updateProgressBarUI();
                updateMediaSessionPositionState();
            }
        });

        updateMediaSessionState();
        updateMediaSessionPositionState();
    }

    function updateMediaSessionState() {
        if (!('mediaSession' in navigator)) return;
        try {
            navigator.mediaSession.playbackState = player.isPlaying ? 'playing' : 'paused';
        } catch (e) {}
    }

    function updateMediaSessionPositionState() {
        if (!('mediaSession' in navigator) || typeof navigator.mediaSession.setPositionState !== 'function') return;
        if (player.engine !== 'mp3' || !player.audio || !Number.isFinite(player.audio.duration) || player.audio.duration <= 0) return;
        try {
            navigator.mediaSession.setPositionState({
                duration: player.audio.duration,
                playbackRate: player.audio.playbackRate || player.speed || 1.0,
                position: Math.min(player.audio.duration, Math.max(0, player.audio.currentTime || 0))
            });
        } catch (e) {}
    }

    function clearMediaSession() {
        if (!('mediaSession' in navigator)) return;
        try {
            navigator.mediaSession.playbackState = 'none';
            ['play', 'pause', 'previoustrack', 'nexttrack', 'seekbackward', 'seekforward', 'seekto'].forEach(act => {
                try { navigator.mediaSession.setActionHandler(act, null); } catch (e) {}
            });
        } catch (e) {}
    }

    // Tô sáng các từ vựng & Phrasal Verbs mục tiêu trong câu tiếng Anh (bấm vào để tra & lưu SRS)
    function highlightTargetWordsHTML(sentence, targetWords) {
        if (!sentence) return '';
        if (!Array.isArray(targetWords) || targetWords.length === 0) return esc(sentence);

        const sorted = [...targetWords]
            .filter(w => w && w.term)
            .sort((a, b) => b.term.length - a.term.length);

        const patterns = [];

        sorted.forEach(w => {
            const base = w.term.trim();
            const lower = base.toLowerCase();
            const parts = lower.split(/\s+/);
            let regexPart = '';
            if (parts.length === 2) {
                const v = parts[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                const p = parts[1].replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                regexPart = `${v}(?:s|es|ed|ing)?\\s+${p}`;
            } else {
                const wEsc = lower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                regexPart = `${wEsc}(?:s|es|ed|d|ing)?`;
            }
            patterns.push(regexPart);
        });

        if (patterns.length === 0) return esc(sentence);
        const masterRe = new RegExp(`\\b(${patterns.join('|')})\\b`, 'gi');

        let result = '';
        let lastIdx = 0;
        let match;
        while ((match = masterRe.exec(sentence)) !== null) {
            result += esc(sentence.slice(lastIdx, match.index));
            const matchedText = match[0];
            const matchedLower = matchedText.toLowerCase();

            let matchedObj = null;
            for (const w of sorted) {
                const tLow = w.term.toLowerCase();
                if (matchedLower === tLow || matchedLower.startsWith(tLow.split(' ')[0])) {
                    if (tLow.includes(' ')) {
                        if (matchedLower.endsWith(' ' + tLow.split(' ')[1])) {
                            matchedObj = w;
                            break;
                        }
                    } else if (matchedLower.startsWith(tLow)) {
                        matchedObj = w;
                        break;
                    }
                }
            }

            if (matchedObj) {
                const isPv = matchedObj.type === 'pv';
                const pillCls = isPv
                    ? 'bg-indigo-100/90 hover:bg-indigo-200 text-indigo-800 border-b-2 border-indigo-400'
                    : 'bg-amber-100/75 hover:bg-amber-200 text-slate-900 border-b-2 border-amber-400/80';
                result += `<span onclick="event.stopPropagation(); window.VA_MINISTORY.inspectWord('${safeJs(matchedObj.term)}')" class="px-1 rounded-md cursor-pointer transition-all font-extrabold ${pillCls}" title="Chạm để tra &amp; lưu từ '${esc(matchedObj.term)}'">${esc(matchedText)}</span>`;
            } else {
                result += esc(matchedText);
            }
            lastIdx = match.index + matchedText.length;
        }
        result += esc(sentence.slice(lastIdx));
        return result;
    }

    function isWordSavedInBank(term) {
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

        try {
            let bank = JSON.parse(localStorage.getItem('va_vocab_bank') || '[]');
            if (!Array.isArray(bank)) bank = [];
            const low = wordObj.term.toLowerCase();
            if (bank.some(v => String(v?.en || '').trim().toLowerCase() === low)) {
                if (typeof global.showToast === 'function') {
                    global.showToast(`"${wordObj.term}" đã có sẵn trong Sổ tay từ vựng rồi nhé!`, 'info');
                }
                renderWordInspector();
                return;
            }

            const seg = (ms.storySegments || []).find(s => s.en.toLowerCase().includes(low.split(' ')[0])) || ms.storySegments?.[0];
            bank.unshift({
                id: 'ms_v_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
                en: wordObj.term,
                vi: wordObj.vi || '',
                ipa: wordObj.ipa || '',
                pos: wordObj.pos || (wordObj.type === 'pv' ? 'phr.v' : ''),
                emoji: wordObj.type === 'pv' ? '🔥' : '🎧',
                imageUrl: '',
                level: ms.level || 'A1',
                topic: `Mini-Story Tuần ${ms.week || 1}`,
                exampleEn: seg ? seg.en : '',
                exampleVi: seg ? seg.vi : '',
                note: `Lưu từ Mini-Story: ${ms.titleVi}`,
                source: 'ministory',
                starred: false,
                mastered: false,
                foreverMastered: false,
                reviewStage: 0,
                nextReviewDue: null,
                addedAt: new Date().toISOString()
            });
            localStorage.setItem('va_vocab_bank', JSON.stringify(bank));

            if (typeof global.addXP === 'function') global.addXP(2);
            if (typeof global.updateNotebookBadge === 'function') global.updateNotebookBadge();
            if (typeof global.syncSrsVocabTabInReview === 'function') global.syncSrsVocabTabInReview();
            if (typeof global.updateSrsVocabBadges === 'function') global.updateSrsVocabBadges();
            if (typeof global.showToast === 'function') {
                global.showToast(`✨ Đã lưu "${wordObj.term}" vào Sổ tay SRS (+2 XP)!`, 'success');
            }
            renderWordInspector();
        } catch (e) {}
    }

    function speakSingleWord(term, btnEl = null) {
        if (!term) return;
        // Nếu người dùng chủ động bấm nút loa trên thẻ tra từ khi bài nghe đang phát -> tạm dừng bài để không đọc chen giọng
        if (player.isPlaying) {
            pausePlayback();
        }
        if (typeof global.speakText === 'function') {
            global.speakText(term, btnEl, 0.9, { forceTTS: true });
        } else if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance(term);
            u.lang = 'en-US';
            u.rate = 0.9;
            window.speechSynthesis.speak(u);
        }
    }

    // ==================== AUDIO ENGINE (MP3 + TTS FALLBACK) ====================
    function stopAllPlayback() {
        player.isPlaying = false;
        player.waitingAfterQuestion = false;
        player.inPauseWindow = false;
        player.pauseRemaining = 0;
        player.ttsSessionToken += 1;

        if (player.rafId) {
            cancelAnimationFrame(player.rafId);
            player.rafId = null;
        }
        if (player.ttsTimer) {
            clearTimeout(player.ttsTimer);
            player.ttsTimer = null;
        }
        if (player.ttsCountdownInterval) {
            clearInterval(player.ttsCountdownInterval);
            player.ttsCountdownInterval = null;
        }
        if (player.audio) {
            try {
                player.audio.pause();
            } catch (e) {}
        }
        if ('speechSynthesis' in window) {
            try {
                window.speechSynthesis.cancel();
            } catch (e) {}
        }
        updatePlayButtonUI();
        updateMediaSessionState();
        releaseScreenWakeLock();
    }

    function initAudioForCurrentMode() {
        stopAllPlayback();
        player.activeSegIdx = -1;
        player.loopSegIdx = -1;
        player.lastTriggeredPauseSeg = -1;
        player.ttsSegIdx = 0;
        player.prevAudioTime = 0;

        const ms = player.activeStory;
        if (!ms) return;

        const shouldTryMp3 = Boolean(ms.audioReady && getAudioUrl());
        player.engine = shouldTryMp3 ? 'mp3' : 'tts';

        if (player.audio) {
            const oldAudio = player.audio;
            player.audio = null;
            try {
                oldAudio.pause();
                oldAudio.loop = false;
                oldAudio.removeAttribute('src');
                oldAudio.load();
            } catch (e) {}
        }

        if (shouldTryMp3) {
            const audio = new Audio(getAudioUrl());
            audio.preload = 'metadata';
            audio.playbackRate = player.speed;
            audio.playsInline = true;
            // Bật loop gốc của trình duyệt để phát lặp liên tục xuyên màn hình khóa
            audio.loop = Boolean(player.loopAll);

            audio.addEventListener('loadedmetadata', () => {
                if (player.audio !== audio) return;
                updateProgressBarUI();
                updateMediaSessionPositionState();
            });

            audio.addEventListener('play', () => {
                if (player.audio !== audio) return;
                player.isPlaying = true;
                updatePlayButtonUI();
                updateMediaSessionState();
                updateMediaSessionPositionState();
                startMp3SyncLoop();
                requestScreenWakeLock();
            });

            audio.addEventListener('pause', () => {
                if (player.audio !== audio) return;
                player.isPlaying = false;
                if (player.rafId) {
                    cancelAnimationFrame(player.rafId);
                    player.rafId = null;
                }
                updatePlayButtonUI();
                updateMediaSessionState();
                updateMediaSessionPositionState();
                if (!player.waitingAfterQuestion) {
                releaseScreenWakeLock();
           }
            });

            audio.addEventListener('timeupdate', () => {
                if (player.audio !== audio) return;
                const t = audio.currentTime || 0;
                const dur = audio.duration || 0;
                // Phát hiện vòng lặp mới khi audio.loop = true để ghi nhận thêm 1 lượt & đặt lại nhịp câu hỏi
                if (player.loopAll && audio.loop && dur > 3 && player.prevAudioTime > dur - 2.5 && t < 1.5) {
                    player.lastTriggeredPauseSeg = -1;
                    player.waitingAfterQuestion = false;
                    player.inPauseWindow = false;
                    player.pauseRemaining = 0;
                    player.activeSegIdx = -1;
                    markCompleted(player.activeStory, !document.hidden);
                }
                player.prevAudioTime = t;
            });

            audio.addEventListener('ended', () => {
                if (player.audio !== audio) return;
                markCompleted(player.activeStory, !document.hidden);
                if (player.loopAll && player.activeStory) {
                    player.lastTriggeredPauseSeg = -1;
                    player.waitingAfterQuestion = false;
                    player.inPauseWindow = false;
                    player.pauseRemaining = 0;
                    player.activeSegIdx = -1;
                    player.prevAudioTime = 0;
                    audio.loop = true;
                    audio.currentTime = 0;
                    audio.playbackRate = player.speed;
                    const p = audio.play();
                    if (p && typeof p.catch === 'function') {
                        p.catch(() => {
                            if (player.audio !== audio) return;
                            player.isPlaying = false;
                            updatePlayButtonUI();
                        });
                    }
                    return;
                }
                player.isPlaying = false;
                if (player.rafId) {
                    cancelAnimationFrame(player.rafId);
                    player.rafId = null;
                }
                updatePlayButtonUI();
                updateMediaSessionState();
                releaseScreenWakeLock();
            });

            audio.addEventListener('error', () => {
                if (player.audio !== audio) return;
                player.engine = 'tts';
                player.isPlaying = false;
                renderEngineBanner();
                updatePlayButtonUI();
                updateProgressBarUI();
            });

            player.audio = audio;
        }

        setupMediaSession();
    }

    function startMp3SyncLoop() {
        if (player.rafId) cancelAnimationFrame(player.rafId);

        const tick = () => {
            if (!player.audio || player.engine !== 'mp3') return;
            const t = player.audio.currentTime || 0;
            const segs = getSegments();

            // 1. Chế độ lặp 1 câu (Shadowing)
            if (player.loopSegIdx >= 0 && segs[player.loopSegIdx]) {
                const lSeg = segs[player.loopSegIdx];
                const endLimit = lSeg.pauseEnd || lSeg.end;
                if (t >= endLimit - 0.04) {
                    player.audio.currentTime = lSeg.start;
                    player.prevAudioTime = lSeg.start;
                }
            }

            // 2. Xác định segment hiện tại + cửa sổ 2.5s trả lời
            let foundIdx = -1;
            let isPauseWin = false;
            let remSec = 0;

            for (let i = 0; i < segs.length; i++) {
                const seg = segs[i];
                const segEndWithPause = seg.pauseEnd || seg.end;
                if (t >= seg.start - 0.05 && t <= segEndWithPause + 0.05) {
                    foundIdx = i;
                    if (seg.role === 'question' && seg.pauseEnd && t >= seg.end) {
                        isPauseWin = true;
                        remSec = Math.max(0, seg.pauseEnd - t);
                    }
                    break;
                }
            }

            // 3. Công tắc "Tự dừng ở câu hỏi"
            if (
                player.mode === 'qa' &&
                player.autoPauseQuestion &&
                player.isPlaying &&
                foundIdx >= 0 &&
                segs[foundIdx].role === 'question' &&
                t >= segs[foundIdx].end - 0.06 &&
                player.lastTriggeredPauseSeg !== foundIdx
            ) {
                player.lastTriggeredPauseSeg = foundIdx;
                player.waitingAfterQuestion = true;
                player.pausedQuestionSegIdx = foundIdx;
                player.activeSegIdx = foundIdx;
                player.inPauseWindow = true;
                player.pauseRemaining = 0;
                player.audio.pause();
                updatePlayButtonUI();
                updateStageAndTranscriptUI();
                updateProgressBarUI();
                return;
            }

            const changed = (foundIdx !== player.activeSegIdx) || (isPauseWin !== player.inPauseWindow);
            player.activeSegIdx = foundIdx;
            player.inPauseWindow = isPauseWin;
            player.pauseRemaining = remSec;

            if (changed) {
                updateStageAndTranscriptUI();
            } else if (isPauseWin) {
                updatePauseCountdownUI();
            }
            updateProgressBarUI();

            if (player.isPlaying && !document.hidden) {
                player.rafId = requestAnimationFrame(tick);
            } else {
                player.rafId = null;
            }
        };

        player.rafId = requestAnimationFrame(tick);
    }

    function handleVisibilityChange() {
        if (!document.hidden) {
            if (player.engine === 'mp3' && player.audio) {
                if (!player.audio.paused) {
                    player.isPlaying = true;
                    updatePlayButtonUI();
                    startMp3SyncLoop();
                    requestScreenWakeLock();
                } else {
                    updateProgressBarUI();
                }
            } else if (player.isPlaying) {
                requestScreenWakeLock();
            }
        }
    }

    // ==================== CHẾ ĐỘ PHÁT THỬ GIỌNG MÁY (TTS PREVIEW KHI CHƯA CÓ MP3) ====================
    function playTtsFromIndex(startIdx) {
        const segs = getSegments();
        if (startIdx >= segs.length) {
            const shouldLoop = Boolean(player.loopAll && player.activeStory);
            markCompleted(player.activeStory, true);
            if (shouldLoop) {
                const loopToken = ++player.ttsSessionToken;
                player.ttsTimer = setTimeout(() => {
                    if (loopToken !== player.ttsSessionToken || !player.activeStory || !player.loopAll) return;
                    playTtsFromIndex(0);
                }, 700);
                return;
            }
            stopAllPlayback();
            return;
        }
        if (!('speechSynthesis' in window)) {
            if (typeof global.showToast === 'function') {
                global.showToast('Trình duyệt không hỗ trợ đọc thử. Hãy chạy build_ministory_audio.py để tạo MP3 ElevenLabs nhé!', 'warning');
            }
            return;
        }

        const token = ++player.ttsSessionToken;
        player.isPlaying = true;
        requestScreenWakeLock();
        player.waitingAfterQuestion = false;
        player.ttsSegIdx = startIdx;
        player.activeSegIdx = startIdx;
        player.inPauseWindow = false;
        player.pauseRemaining = 0;

        updatePlayButtonUI();
        updateStageAndTranscriptUI();
        updateProgressBarUI();

        const seg = segs[startIdx];
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(seg.en);
        utter.lang = 'en-US';
        utter.rate = Math.max(0.7, Math.min(1.25, player.speed * 0.96));

        const voices = window.speechSynthesis.getVoices();
        const prefVoiceName = localStorage.getItem('va_tts_voice_name') || '';
        const picked = voices.find(v => prefVoiceName && v.name === prefVoiceName)
            || voices.find(v => /en-US/i.test(v.lang) && /(Andrew|Ava|Samantha|Google US English|Natural|Aria)/i.test(v.name))
            || voices.find(v => /en-US/i.test(v.lang));
        if (picked) utter.voice = picked;

        utter.onend = () => {
            if (token !== player.ttsSessionToken || !player.isPlaying) return;

            if (seg.role === 'question' && player.mode === 'qa') {
                if (player.autoPauseQuestion) {
                    player.isPlaying = false;
                    player.waitingAfterQuestion = true;
                    player.pausedQuestionSegIdx = startIdx;
                    player.inPauseWindow = true;
                    player.pauseRemaining = 0;
                    updatePlayButtonUI();
                    updateStageAndTranscriptUI();
                    return;
                }

                const pauseMs = Math.round((Number(seg.pauseAfter) || 2.5) * 1000);
                const startedAt = Date.now();
                player.inPauseWindow = true;
                player.pauseRemaining = pauseMs / 1000;
                updateStageAndTranscriptUI();

                if (player.ttsCountdownInterval) clearInterval(player.ttsCountdownInterval);
                player.ttsCountdownInterval = setInterval(() => {
                    if (token !== player.ttsSessionToken) {
                        clearInterval(player.ttsCountdownInterval);
                        return;
                    }
                    const left = Math.max(0, (pauseMs - (Date.now() - startedAt)) / 1000);
                    player.pauseRemaining = left;
                    updatePauseCountdownUI();
                }, 80);

                player.ttsTimer = setTimeout(() => {
                    clearInterval(player.ttsCountdownInterval);
                    if (token !== player.ttsSessionToken || !player.isPlaying) return;
                    const nextIdx = (player.loopSegIdx >= 0) ? player.loopSegIdx : (startIdx + 1);
                    playTtsFromIndex(nextIdx);
                }, pauseMs);
            } else {
                const gapMs = (player.mode === 'qa' && segs[startIdx + 1]?.role === 'story') ? 850 : 500;
                player.ttsTimer = setTimeout(() => {
                    if (token !== player.ttsSessionToken || !player.isPlaying) return;
                    const nextIdx = (player.loopSegIdx >= 0) ? player.loopSegIdx : (startIdx + 1);
                    playTtsFromIndex(nextIdx);
                }, gapMs);
            }
        };

        utter.onerror = () => {
            if (token !== player.ttsSessionToken) return;
            player.isPlaying = false;
            updatePlayButtonUI();
        };

        window.speechSynthesis.speak(utter);
    }

    // ==================== ĐIỀU KHIỂN PHÁT / TẠM DỪNG / CHUYỂN CÂU ====================
    function togglePlay() {
        if (player.waitingAfterQuestion) {
            continueAfterQuestion();
            return;
        }
        if (player.isPlaying) {
            pausePlayback();
            return;
        }

        if (player.engine === 'mp3' && player.audio) {
            const audioRef = player.audio;
            audioRef.playbackRate = player.speed;
            audioRef.loop = Boolean(player.loopAll);
            const p = audioRef.play();
            player.isPlaying = true;
            updatePlayButtonUI();
            updateMediaSessionState();
            startMp3SyncLoop();
            if (p && typeof p.catch === 'function') {
                p.catch((err) => {
                    if (player.audio !== audioRef) return;
                    if (err && err.name === 'AbortError') return;
                    player.engine = 'tts';
                    renderEngineBanner();
                    updateProgressBarUI();
                    playTtsFromIndex(Math.max(0, player.activeSegIdx));
                });
            }
        } else {
            const startIdx = (player.activeSegIdx >= 0 && player.activeSegIdx < getSegments().length)
                ? player.activeSegIdx
                : 0;
            playTtsFromIndex(startIdx);
        }
    }

    function pausePlayback() {
        player.isPlaying = false;
        player.ttsSessionToken += 1;
        if (player.rafId) {
            cancelAnimationFrame(player.rafId);
            player.rafId = null;
        }
        if (player.ttsTimer) {
            clearTimeout(player.ttsTimer);
            player.ttsTimer = null;
        }
        if (player.ttsCountdownInterval) {
            clearInterval(player.ttsCountdownInterval);
            player.ttsCountdownInterval = null;
        }
        if (player.audio) {
            try { player.audio.pause(); } catch (e) {}
        }
        if ('speechSynthesis' in window) {
            try { window.speechSynthesis.cancel(); } catch (e) {}
        }
        updatePlayButtonUI();
        updateMediaSessionState();
        releaseScreenWakeLock();
    }

    function continueAfterQuestion() {
        const segs = getSegments();
        const qIdx = player.pausedQuestionSegIdx >= 0 ? player.pausedQuestionSegIdx : player.activeSegIdx;
        player.waitingAfterQuestion = false;
        player.inPauseWindow = false;
        player.pauseRemaining = 0;

        if (player.engine === 'mp3' && player.audio) {
            const nextSeg = segs[qIdx + 1];
            if (nextSeg) {
                player.audio.currentTime = nextSeg.start;
                player.prevAudioTime = nextSeg.start;
            }
            player.audio.playbackRate = player.speed;
            player.audio.loop = Boolean(player.loopAll);
            const p = player.audio.play();
            player.isPlaying = true;
            updatePlayButtonUI();
            startMp3SyncLoop();
            if (p && typeof p.catch === 'function') p.catch(() => {});
        } else {
            playTtsFromIndex(qIdx + 1);
        }
    }

    function prevSegment() {
        const segs = getSegments();
        if (!segs.length) return;
        const curIdx = getCurrentSegmentIndex();
        if (curIdx < 0) {
            jumpToSegment(0);
            return;
        }
        // Nếu đang ở khoảng nghỉ hoặc tự dừng sau câu hỏi -> nghe lại trọn vẹn chính câu hỏi đó
        if (player.inPauseWindow || player.waitingAfterQuestion) {
            jumpToSegment(curIdx);
            return;
        }
        jumpToSegment(Math.max(0, curIdx - 1));
    }

    function nextSegment() {
        const segs = getSegments();
        if (!segs.length) return;
        const curIdx = getCurrentSegmentIndex();
        const targetIdx = curIdx < 0 ? 0 : Math.min(segs.length - 1, curIdx + 1);
        jumpToSegment(targetIdx);
    }

    function seekRelative(deltaSec) {
        if (player.engine === 'mp3' && player.audio) {
            const dur = player.audio.duration || 0;
            const next = Math.max(0, Math.min(dur, (player.audio.currentTime || 0) + deltaSec));
            player.audio.currentTime = next;
            player.prevAudioTime = next;
            player.lastTriggeredPauseSeg = -1;
            player.waitingAfterQuestion = false;
            updateProgressBarUI();
            updateMediaSessionPositionState();
        } else {
            if (deltaSec < 0) prevSegment();
            else nextSegment();
        }
    }

    function seekByPercent(pct) {
        const segs = getSegments();
        if (player.engine === 'mp3' && player.audio && player.audio.duration) {
            const next = (Number(pct) / 100) * player.audio.duration;
            player.audio.currentTime = next;
            player.prevAudioTime = next;
            player.lastTriggeredPauseSeg = -1;
            player.waitingAfterQuestion = false;
            updateProgressBarUI();
            updateMediaSessionPositionState();
        } else if (segs.length > 0) {
            const idx = Math.min(segs.length - 1, Math.floor((Number(pct) / 100) * segs.length));
            playTtsFromIndex(idx);
        }
    }

    function jumpToSegment(idx) {
        const segs = getSegments();
        const seg = segs[idx];
        if (!seg) return;

        if (player.loopSegIdx >= 0 && player.loopSegIdx !== idx) {
            player.loopSegIdx = -1;
            renderTranscriptList();
        }

        player.waitingAfterQuestion = false;
        player.inPauseWindow = false;
        player.pauseRemaining = 0;
        player.lastTriggeredPauseSeg = -1;
        player.activeSegIdx = idx;

        if (player.engine === 'mp3' && player.audio) {
            const audioRef = player.audio;
            const startTime = Number(seg.start) || 0;
            audioRef.currentTime = startTime;
            player.prevAudioTime = startTime;
            audioRef.playbackRate = player.speed;
            audioRef.loop = Boolean(player.loopAll);
            const p = audioRef.play();
            player.isPlaying = true;
            updatePlayButtonUI();
            updateStageAndTranscriptUI();
            updateProgressBarUI();
            updateMediaSessionPositionState();
            startMp3SyncLoop();
            if (p && typeof p.catch === 'function') {
                p.catch((err) => {
                    if (player.audio !== audioRef) return;
                    if (err && err.name === 'AbortError') return;
                    player.engine = 'tts';
                    renderEngineBanner();
                    playTtsFromIndex(idx);
                });
            }
        } else {
            playTtsFromIndex(idx);
        }
    }

    function toggleLoopAll() {
        player.loopAll = !player.loopAll;
        if (player.loopAll && player.loopSegIdx >= 0) {
            player.loopSegIdx = -1;
            renderTranscriptList();
        }
        if (player.audio) {
            player.audio.loop = Boolean(player.loopAll);
        }
        renderLoopAllButton();
        if (typeof global.showToast === 'function') {
            global.showToast(
                player.loopAll
                    ? '🔁 Đã bật phát lặp liên tục (hỗ trợ phát nền khi khóa màn hình)!'
                    : 'Đã tắt phát lặp lại liên tục.',
                'info'
            );
        }
    }

    function toggleLoopSegment(idx) {
        if (player.loopSegIdx === idx) {
            player.loopSegIdx = -1;
            if (typeof global.showToast === 'function') global.showToast('Đã tắt lặp 1 câu.', 'info');
        } else {
            if (player.loopAll) {
                player.loopAll = false;
                if (player.audio) player.audio.loop = false;
                renderLoopAllButton();
            }
            player.loopSegIdx = idx;
            jumpToSegment(idx);
            if (typeof global.showToast === 'function') global.showToast('🔁 Đang lặp lại câu này để bạn luyện Shadowing!', 'info');
        }
        renderTranscriptList();
    }

    function cycleSpeed() {
        const idx = SPEED_OPTIONS.findIndex(s => Math.abs(s - player.speed) < 0.01);
        const nextSpd = SPEED_OPTIONS[(idx + 1) % SPEED_OPTIONS.length];
        setSpeed(nextSpd);
    }

    function setSpeed(spd) {
        const num = Number(spd) || 1.0;
        player.speed = num;
        try { localStorage.setItem(SPEED_KEY, String(num)); } catch (e) {}
        if (player.audio) {
            player.audio.playbackRate = player.speed;
            updateMediaSessionPositionState();
        }
        renderSpeedButton();
    }

    function setMode(mode) {
        const nextMode = mode === 'story' ? 'story' : 'qa';
        if (player.mode === nextMode) return;
        player.mode = nextMode;
        player.selectedWordTerm = '';
        initAudioForCurrentMode();
        renderModalBody();
    }

    function toggleShowEn() {
        player.showEn = !player.showEn;
        renderModalBody();
    }

    function toggleShowVi() {
        player.showVi = !player.showVi;
        renderModalBody();
    }

    function toggleAutoPauseQuestion(checked) {
        player.autoPauseQuestion = Boolean(checked);
        player.lastTriggeredPauseSeg = -1;
    }

    function inspectWord(term) {
        player.selectedWordTerm = term;
        // Kiểu 1: Nếu bài nghe đang chạy -> chỉ mở thẻ tra từ trong im lặng để giữ mạch nghe
        if (!player.isPlaying) {
            speakSingleWord(term);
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

    function renderEngineBanner() {
        const el = document.getElementById('va-ms-engine-note');
        if (!el) return;
        if (player.engine === 'tts') {
            el.classList.remove('hidden');
        } else {
            el.classList.add('hidden');
        }
    }

    function renderSpeedButton() {
        const btn = document.getElementById('va-ms-speed-btn');
        if (!btn) return;
        const isDefault = Math.abs(player.speed - 1.0) < 0.01;
        btn.className = isDefault
            ? 'inline-flex items-center justify-center gap-1 h-9 px-2.5 sm:px-3 rounded-xl bg-slate-50 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 border border-slate-200 text-[11px] sm:text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap'
            : 'inline-flex items-center justify-center gap-1 h-9 px-2.5 sm:px-3 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-[11px] sm:text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap';
        btn.title = 'Bấm để đổi tốc độ phát (0.75x / 0.85x / 1x / 1.15x)';
        btn.innerHTML = `<span class="font-bold opacity-80">Tốc độ:</span><span>${formatSpeedLabel(player.speed)}</span>`;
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

    function updatePlayButtonUI() {
        const btn = document.getElementById('va-ms-play-btn');
        if (!btn) return;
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
        const totalPause = Number(seg?.pauseAfter) || Number(player.activeStory?.pauseAfterQuestionSec) || 2.5;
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

        const segs = getSegments();
        const seg = segs[player.activeSegIdx];

        if (!seg) {
            stage.innerHTML = `
                <div class="p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-indigo-50 via-white to-blue-50 border border-indigo-200/80 text-center space-y-2.5">
                    <div class="w-12 h-12 mx-auto rounded-2xl bg-indigo-600 text-white flex items-center justify-center text-xl shadow-sm">
                        <i class="fa-solid fa-ear-listen"></i>
                    </div>
                    <h4 class="text-sm sm:text-base font-extrabold text-slate-900">Sẵn sàng luyện phản xạ Nghe – Đáp!</h4>
                    <p class="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                        Mình tạm <strong>ẩn chữ</strong> để tai bạn nghe trước. Mỗi khi nghe câu hỏi, bạn hãy <strong>trả lời to thành tiếng</strong> ngay trong 2.5 giây nghỉ (chỉ cần nói ngắn như <em>"Yes!"</em>, <em>"No, at 9 a.m.!"</em>) nhé.
                    </p>
                </div>
            `;
            return;
        }

        if (player.waitingAfterQuestion) {
            stage.innerHTML = `
                <div class="p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-amber-50 via-orange-50/70 to-white border-2 border-amber-300 text-center space-y-3 shadow-xs">
                    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500 text-white text-xs font-extrabold">
                        <i class="fa-solid fa-microphone"></i>
                        <span>ĐANG TẠM DỪNG — ĐẾN LƯỢT BẠN TRẢ LỜI TO!</span>
                    </span>
                    ${player.showEn ? `<p class="text-base sm:text-lg font-extrabold text-slate-900">${esc(seg.en)}</p>` : `<p class="text-xs sm:text-sm font-bold text-amber-900">Nói to câu trả lời của bạn bằng tiếng Anh rồi bấm tiếp để kiểm tra nhé!</p>`}
                    ${player.showVi ? `<p class="text-xs text-slate-600">${esc(seg.vi)}</p>` : ''}
                    <div>
                        <button type="button" onclick="window.VA_MINISTORY.continueAfterQuestion()"
                            class="px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-sm transition-all cursor-pointer">
                            Tôi đã trả lời — Nghe đáp án <i class="fa-solid fa-arrow-right ml-1"></i>
                        </button>
                    </div>
                </div>
            `;
            return;
        }

        if (player.inPauseWindow && seg.role === 'question') {
            stage.innerHTML = `
                <div class="p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-emerald-50 via-teal-50/60 to-white border-2 border-emerald-400 text-center space-y-3 shadow-xs">
                    <div class="flex items-center justify-center gap-2">
                        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-extrabold animate-pulse">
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
            story: {
                bg: 'from-indigo-50 via-white to-blue-50 border-indigo-200',
                badge: 'bg-indigo-600 text-white',
                icon: 'fa-book-open',
                label: 'Tình tiết câu chuyện'
            },
            question: {
                bg: 'from-amber-50 via-white to-orange-50 border-amber-200',
                badge: 'bg-amber-500 text-white',
                icon: 'fa-circle-question',
                label: 'Câu hỏi phản xạ'
            },
            answer: {
                bg: 'from-emerald-50 via-white to-teal-50 border-emerald-200',
                badge: 'bg-emerald-600 text-white',
                icon: 'fa-circle-check',
                label: 'Đáp án xác nhận'
            }
        }[seg.role] || {
            bg: 'from-slate-50 to-white border-slate-200',
            badge: 'bg-slate-700 text-white',
            icon: 'fa-volume-high',
            label: 'Đang phát'
        };

        stage.innerHTML = `
            <div class="p-5 sm:p-6 rounded-3xl bg-gradient-to-br ${roleMeta.bg} border text-center space-y-2.5 transition-all">
                <div class="flex items-center justify-center gap-2">
                    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold ${roleMeta.badge}">
                        <i class="fa-solid ${roleMeta.icon}"></i>
                        <span>${roleMeta.label}</span>
                    </span>
                    <span class="text-[11px] font-bold text-slate-400">Nhịp ${player.activeSegIdx + 1}/${segs.length}</span>
                </div>
                ${player.showEn
                    ? `<p class="text-base sm:text-lg font-extrabold text-slate-900 leading-relaxed">${highlightTargetWordsHTML(seg.en, player.activeStory.targetWords)}</p>`
                    : `<p class="text-xs sm:text-sm font-semibold text-slate-500">🎧 Đang ẩn lời thoại — tập trung nghe ngữ điệu nhé (hoặc bật <strong>Hiện lời thoại</strong> bên dưới)</p>`}
                ${player.showVi ? `<p class="text-xs sm:text-sm text-slate-600">${esc(seg.vi)}</p>` : ''}
            </div>
        `;
    }

    // Thẻ tra từ ghim nổi (Floating Bar) ngay phía trên thanh điều khiển đáy
    function renderWordInspector() {
        const slot = document.getElementById('va-ms-word-inspector');
        if (!slot) return;
        const ms = player.activeStory;
        if (!ms || !player.selectedWordTerm) {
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
            if (isActive) {
                row.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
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
                    Lời thoại đang ẩn để luyện phản xạ nghe tự nhiên. Bấm <strong>Hiện lời thoại (EN)</strong> hoặc <strong>Hiện dịch (VI)</strong> phía trên nếu bạn muốn đối chiếu nhé!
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

            return `
                <div data-ms-seg-idx="${idx}" onclick="window.VA_MINISTORY.jumpToSegment(${idx})"
                    class="p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${isActive ? 'ring-2 ring-indigo-400 bg-indigo-50/80 border-indigo-300' : 'bg-white hover:bg-slate-50 border-slate-200/90'}">
                    <div class="space-y-1 min-w-0 flex-1">
                        <div class="flex items-center gap-1.5">
                            <span class="text-[10px] font-mono font-bold text-slate-400">#${idx + 1}</span>
                            ${roleTag(seg.role)}
                            ${seg.role === 'question' && player.mode === 'qa' ? `<span class="text-[10px] font-bold text-emerald-600">• nghỉ ${seg.pauseAfter || 2.5}s</span>` : ''}
                        </div>
                        ${showEnLine ? `<p class="text-sm sm:text-base font-bold text-slate-900 leading-relaxed">${highlightTargetWordsHTML(seg.en, player.activeStory.targetWords)}</p>` : ''}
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

    function renderModalBody() {
        const bodyEl = document.getElementById('va-ms-modal-body');
        const ms = player.activeStory;
        if (!bodyEl || !ms) return;

        const isQa = player.mode === 'qa';

        bodyEl.innerHTML = `
            <!-- Thanh chọn 2 chế độ -->
            <div class="grid grid-cols-2 gap-1.5 bg-slate-100 p-1 rounded-2xl">
                <button type="button" onclick="window.VA_MINISTORY.setMode('qa')"
                    class="py-2.5 px-3 rounded-xl text-xs sm:text-sm font-extrabold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${isQa ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600 hover:text-indigo-700'}">
                    <i class="fa-solid fa-comments"></i>
                    <span>Nghe &amp; Đáp tốc độ</span>
                </button>
                <button type="button" onclick="window.VA_MINISTORY.setMode('story')"
                    class="py-2.5 px-3 rounded-xl text-xs sm:text-sm font-extrabold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${!isQa ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600 hover:text-indigo-700'}">
                    <i class="fa-solid fa-book-open-reader"></i>
                    <span>Truyện gốc (Shadowing)</span>
                </button>
            </div>

            <!-- Thông báo nhẹ nếu chưa xuất MP3 ElevenLabs -->
            <div id="va-ms-engine-note" class="hidden px-3.5 py-2.5 rounded-2xl bg-amber-50 border border-amber-200/90 text-[11px] sm:text-xs text-amber-900 flex items-start gap-2">
                <i class="fa-solid fa-wand-magic-sparkles text-amber-500 mt-0.5 shrink-0"></i>
                <span>Đang phát thử bằng giọng máy (TTS). Chạy <code class="px-1 py-0.5 rounded bg-white font-mono text-[10px]">python build_ministory_audio.py</code> để tạo bản thu <strong>MP3 ElevenLabs</strong> giàu ngữ điệu &amp; đồng bộ phụ đề chuẩn từng giây nhé!</span>
            </div>

            <!-- Khung sân khấu trực quan cho Nghe & Đáp -->
            <div id="va-ms-qa-stage"></div>

            <!-- Hàng công tắc tiện ích -->
            <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-1.5">
                    ${isQa ? `
                        <button type="button" onclick="window.VA_MINISTORY.toggleShowEn()"
                            class="px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${player.showEn ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300'}">
                            <i class="fa-regular ${player.showEn ? 'fa-eye-slash' : 'fa-eye'} mr-1"></i>${player.showEn ? 'Ẩn lời thoại (EN)' : 'Hiện lời thoại (EN)'}
                        </button>
                    ` : ''}
                    <button type="button" onclick="window.VA_MINISTORY.toggleShowVi()"
                        class="px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${player.showVi ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-300'}">
                        <i class="fa-solid fa-language mr-1"></i>${player.showVi ? 'Ẩn dịch (VI)' : 'Hiện dịch (VI)'}
                    </button>
                </div>

                ${isQa ? `
                    <label class="inline-flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer select-none bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
                        <input type="checkbox" ${player.autoPauseQuestion ? 'checked' : ''}
                            onchange="window.VA_MINISTORY.toggleAutoPauseQuestion(this.checked)"
                            class="rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer">
                        <span>Tự dừng ở câu hỏi</span>
                    </label>
                ` : `
                    <span class="text-[11px] font-semibold text-slate-400">Chạm vào câu để nghe lại • Chạm từ tô màu để lưu SRS</span>
                `}
            </div>

            <!-- Danh sách lời thoại đồng bộ -->
            <div id="va-ms-transcript-list" class="space-y-2"></div>
        `;

        renderEngineBanner();
        renderQaStageCard();
        renderWordInspector();
        renderTranscriptList();
        renderSpeedButton();
        renderLoopAllButton();
        updatePlayButtonUI();
        updateProgressBarUI();
    }

    function handleModalKeydown(e) {
        if (!document.getElementById('va-ministory-modal')) return;
        const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
        if (tag === 'input' || tag === 'textarea') return;

        if (e.key === 'Escape') {
            e.preventDefault();
            closePlayer();
        } else if (e.code === 'Space') {
            e.preventDefault();
            togglePlay();
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            prevSegment();
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            nextSegment();
        }
    }

    function openPlayer(storyId) {
        const ms = (global.VA_MINISTORY_BY_ID && global.VA_MINISTORY_BY_ID[storyId])
            || (Array.isArray(global.VA_MINISTORIES) ? global.VA_MINISTORIES.find(x => x.id === storyId) : null);
        if (!ms) {
            if (typeof global.showToast === 'function') {
                global.showToast('Chưa tải được dữ liệu Mini-Story. Hãy kiểm tra file data/ministories_data.js nhé!', 'warning');
            }
            return;
        }

        injectStyles();
        closePlayer();
        player.activeStory = ms;
        player.mode = 'qa';
        player.showEn = false;
        player.showVi = false;
        player.autoPauseQuestion = false;
        player.loopAll = false;
        player.selectedWordTerm = '';
        player.speed = loadSavedSpeed();

        initAudioForCurrentMode();

        const headerPills = extractHeaderPills(ms);

        const modal = document.createElement('div');
        modal.id = 'va-ministory-modal';
        modal.className = 'fixed inset-0 z-[9999] bg-slate-900/65 backdrop-blur-xs flex items-stretch sm:items-center justify-center p-0 sm:p-4';
        modal.onclick = (e) => {
            if (e.target === modal) closePlayer();
        };

        modal.innerHTML = `
            <div class="va-ms-dialog w-full h-[100dvh] sm:h-auto sm:max-h-[92vh] sm:max-w-2xl bg-white rounded-none sm:rounded-3xl shadow-2xl border-0 sm:border sm:border-slate-200/90 flex flex-col overflow-hidden animate-fade-in">
                <!-- Header (Hướng 2: Tách dòng đầy đủ + nhãn tổng ôn gọn) -->
                <div class="va-ms-header bg-gradient-to-r from-indigo-900 via-indigo-800 to-violet-800 px-4 sm:px-5 py-3.5 sm:py-4 text-white shrink-0">
                    <div class="flex items-start justify-between gap-3">
                        <div class="space-y-1.5 min-w-0 flex-1">
                            <div class="flex flex-wrap items-center gap-1.5">
                                <span class="px-2 py-0.5 rounded-md bg-amber-400/20 text-amber-200 border border-amber-300/30 text-[10px] font-extrabold uppercase tracking-wider">
                                    Mini-Story • ${esc(ms.level || 'A1')}
                                </span>
                                <span id="va-ms-done-badge"></span>
                            </div>
                            <div class="space-y-0.5">
                                <h3 class="text-base sm:text-lg font-extrabold leading-snug break-words">${esc(ms.title)}</h3>
                                ${ms.titleVi ? `<p class="text-xs sm:text-[13px] text-indigo-100/95 leading-snug break-words">${esc(ms.titleVi)}</p>` : ''}
                            </div>
                            ${headerPills.length ? `
                                <div class="flex flex-wrap items-center gap-1.5 pt-0.5">
                                    ${headerPills.map(p => `<span class="inline-flex items-center px-2 py-0.5 rounded-md bg-white/15 text-indigo-100 border border-white/15 text-[10px] sm:text-[11px] font-bold">${esc(p)}</span>`).join('')}
                                </div>
                            ` : ''}
                        </div>
                        <button type="button" onclick="window.VA_MINISTORY.close()"
                            class="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center shrink-0 cursor-pointer transition-all"
                            title="Đóng (Esc)">
                            <i class="fa-solid fa-xmark text-sm"></i>
                        </button>
                    </div>
                </div>

                <!-- Nội dung cuộn -->
                <div id="va-ms-modal-body" class="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-slate-50/40"></div>

                <!-- Thẻ tra từ ghim nổi (Floating Bar) ngay phía trên thanh điều khiển đáy -->
                <div id="va-ms-word-inspector" class="hidden shrink-0"></div>

                <!-- Thanh điều khiển phát Audio dính đáy -->
                <div class="va-ms-footer px-3 sm:px-5 py-3.5 bg-white border-t border-slate-200/90 shrink-0 space-y-2.5">
                    <div class="flex items-center gap-2.5">
                        <span id="va-ms-cur-time" class="text-[11px] font-mono font-bold text-slate-500 min-w-[44px]">0:00</span>
                        <input id="va-ms-seek" type="range" min="0" max="100" step="0.5" value="0"
                            oninput="window.VA_MINISTORY.seekByPercent(this.value)"
                            class="flex-1 accent-indigo-600 h-1.5 rounded-lg cursor-pointer">
                        <span id="va-ms-tot-time" class="text-[11px] font-mono font-bold text-slate-500 min-w-[38px] text-right">0:00</span>
                    </div>

                    <div class="flex items-center justify-between gap-2">
                        <!-- Tốc độ 1 chạm (đồng bộ kiểu trình phát ngày thường) -->
                        <button id="va-ms-speed-btn" type="button" onclick="window.VA_MINISTORY.cycleSpeed()"></button>

                        <!-- Câu trước / Play / Câu sau -->
                        <div class="flex items-center gap-2">
                            <button type="button" onclick="window.VA_MINISTORY.prevSegment()"
                                class="w-9 h-9 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 flex items-center justify-center text-sm transition-all cursor-pointer"
                                title="Câu trước (Mũi tên trái)">
                                <i class="fa-solid fa-backward-step"></i>
                            </button>
                            <button id="va-ms-play-btn" type="button" onclick="window.VA_MINISTORY.togglePlay()"></button>
                            <button type="button" onclick="window.VA_MINISTORY.nextSegment()"
                                class="w-9 h-9 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 flex items-center justify-center text-sm transition-all cursor-pointer"
                                title="Câu sau (Mũi tên phải)">
                                <i class="fa-solid fa-forward-step"></i>
                            </button>
                        </div>

                        <!-- Lặp liên tục & Xong lượt -->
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
            </div>
        `;

        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';
        document.addEventListener('keydown', handleModalKeydown);
        document.addEventListener('visibilitychange', handleVisibilityChange);

        renderModalHeaderMeta();
        renderModalBody();
    }

    function closePlayer() {
        stopAllPlayback();
        clearMediaSession();
        if (player.audio) {
            const oldAudio = player.audio;
            player.audio = null;
            try {
                oldAudio.pause();
                oldAudio.loop = false;
                oldAudio.removeAttribute('src');
                oldAudio.load();
            } catch (e) {}
        }
        const modal = document.getElementById('va-ministory-modal');
        if (modal) modal.remove();
        document.body.style.overflow = '';
        document.removeEventListener('keydown', handleModalKeydown);
        document.removeEventListener('visibilitychange', handleVisibilityChange);
        player.activeStory = null;
    }

    loadProgress();

    global.VA_MINISTORY = {
        open: openPlayer,
        close: closePlayer,
        isCompleted,
        getListenCount,
        setMode,
        togglePlay,
        continueAfterQuestion,
        prevSegment,
        nextSegment,
        seekRelative,
        seekByPercent,
        jumpToSegment,
        toggleLoopAll,
        toggleLoopSegment,
        cycleSpeed,
        setSpeed,
        toggleShowEn,
        toggleShowVi,
        toggleAutoPauseQuestion,
        inspectWord,
        closeWordInspector,
        speakWord: speakSingleWord,
        saveWord: saveTargetWordToSrs,
        completeCurrent: () => markCompleted(player.activeStory, true)
    };
})(window);