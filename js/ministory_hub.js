/**
 * PODCAST / MINI-STORY HUB (js/ministory_hub.js)
 * Trang riêng tổng hợp toàn bộ Mini-Story & Trình phát Podcast nối tiếp toàn màn hình
 * - Hỗ trợ phát file MP3 liền mạch theo từng tab (VA_PODCAST_MIX_MANIFEST) để phát xuyên khóa màn hình iOS/Android
 * - Tự dự phòng về file lẻ từng tuần nếu chưa có manifest hoặc lỗi tải file gộp
 */
(function () {
    if (window.__VA_PODCAST_HUB_LOADED__) return;
    window.__VA_PODCAST_HUB_LOADED__ = true;

    const SPEED_STEPS = [0.8, 0.9, 1.0, 1.1, 1.25];
    const SLEEP_STEPS = [0, 15, 30, 45];
    const SPEED_STORAGE_KEY = 'va_podcast_playlist_speed';
    const R2_AUDIO_BASE = 'https://audio.vietanhmaster.com';

    const MODE_META = {
        story: { label: 'Truyện gốc', short: 'Hiện tại', icon: 'fa-book-open' },
        past: { label: 'Quá khứ', short: 'POV Quá khứ', icon: 'fa-clock-rotate-left' },
        future: { label: 'Tương lai', short: 'POV Tương lai', icon: 'fa-wand-magic-sparkles' },
        qa: { label: 'Nghe & Đáp', short: 'Q&A Phản xạ', icon: 'fa-comments' }
    };

    const audio = new Audio();
    audio.preload = 'auto';
    audio.setAttribute('playsinline', '');

    function loadSavedSpeed() {
        try {
            const v = parseFloat(localStorage.getItem(SPEED_STORAGE_KEY));
            if (SPEED_STEPS.includes(v)) return v;
        } catch (_) {}
        return 1.0;
    }

    function saveSpeed(v) {
        try {
            localStorage.setItem(SPEED_STORAGE_KEY, String(v));
        } catch (_) {}
    }

    const state = {
        panelOpen: false,
        mode: 'story',
        queue: [],
        currentIdx: 0,
        isPlaying: false,
        isSeeking: false,
        loopAll: true,
        speed: loadSavedSpeed(),
        showTranscript: true,
        showVi: true,
        sleepMin: 0,
        sleepEndAt: 0,
        sleepTimerId: null,
        lastSegIdx: -1,
        consecutiveErrors: 0,
        // Trạng thái file gộp liền mạch (Cách 1)
        isMixMode: false,
        mixUrl: '',
        mixDuration: 0,
        loadedMixUrl: '',
        pendingSeekTime: null
    };

    function escapeHtml(str) {
        return String(str == null ? '' : str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function formatTime(sec) {
        const s = Math.max(0, Math.floor(Number(sec) || 0));
        const m = Math.floor(s / 60);
        const r = s % 60;
        return `${m}:${r < 10 ? '0' : ''}${r}`;
    }

    function notify(msg, type = 'info') {
        if (typeof window.showToast === 'function') {
            window.showToast(msg, type);
        }
    }

    function resolveAudioUrl(url) {
        if (!url) return '';
        if (/^https?:\/\//i.test(url)) return url;
        const clean = String(url).replace(/^\.\//, '').replace(/^\/+/, '');
        const isLocal = /^(localhost|127\.0\.0\.1|192\.168\.)/.test(location.hostname);
        if (!isLocal && clean.startsWith('audio/')) {
            return `${R2_AUDIO_BASE}/${clean}`;
        }
        return url;
    }

    // 1. Lấy danh sách Mini-Story từ dữ liệu sẵn có (ministories_data.js)
    function getStoriesList() {
        const raw =
            window.VA_MINISTORIES ||
            window.MINISTORIES_DATA ||
            window.VA_MINISTORIES_DATA ||
            [];
        if (Array.isArray(raw)) return raw;
        if (raw && typeof raw === 'object') {
            return Object.keys(raw).map((k) => {
                const item = raw[k];
                return typeof item === 'object' ? { week: Number(k) || k, ...item } : null;
            }).filter(Boolean);
        }
        return [];
    }

    function getMixManifestForMode(mode) {
        const m = window.VA_PODCAST_MIX_MANIFEST;
        if (!m || !m.modes || !m.modes[mode]) return null;
        const entry = m.modes[mode];
        if (!entry.audio || !Array.isArray(entry.chapters) || !entry.chapters.length) return null;
        return entry;
    }

    function buildQueue(mode) {
        const stories = getStoriesList();
        const items = [];

        stories.forEach((story, idx) => {
            const week = Number(story.week || story.weekNumber || (idx + 1));
            const days = story.days || story.dayRange || `Ngày ${(week - 1) * 7 + 1}–${Math.min(week * 7, 100)}`;
            const titleEn = story.title || story.titleEn || `Mini-Story Tuần ${week}`;
            const titleVi = story.titleVi || story.subtitle || '';

            let audioUrl = '';
            let segments = [];
            let durationSec = 0;

            if (mode === 'story') {
                if (story.audioReady === false || !story.audioMainStory) return;
                audioUrl = story.audioMainStory;
                segments = Array.isArray(story.storySegments) ? story.storySegments : [];
                durationSec = Number(story.storyDurationSec) || 0;
            } else if (mode === 'qa') {
                if (story.audioReady === false || !story.audioListenAnswer) return;
                audioUrl = story.audioListenAnswer;
                segments = Array.isArray(story.qaSegments) ? story.qaSegments : [];
                durationSec = Number(story.qaDurationSec) || 0;
            } else if (mode === 'past' || mode === 'future') {
                const povs = Array.isArray(story.povs) ? story.povs : [];
                const pov = povs.find((p) => p && p.key === mode);
                if (!pov || pov.audioReady === false || !pov.audio) return;
                audioUrl = pov.audio;
                segments = Array.isArray(pov.segments) ? pov.segments : [];
                durationSec = Number(pov.durationSec) || 0;
            }

            if (!audioUrl) return;

            items.push({
                storyId: story.id || `ms_warmup_week_${week}`,
                week,
                days,
                level: story.level || 'A1–A2',
                titleEn,
                titleVi,
                audioUrl: resolveAudioUrl(audioUrl),
                segments,
                durationSec
            });
        });

        return items;
    }

    // Gắn mốc thời gian từ manifest vào queue nếu khớp đủ tuần
    function prepareSessionForMode(mode) {
        const items = buildQueue(mode);
        const mixInfo = getMixManifestForMode(mode);

        if (mixInfo && items.length > 0) {
            const chapterByWeek = new Map();
            mixInfo.chapters.forEach((ch) => chapterByWeek.set(Number(ch.week), ch));

            const allMatched = items.every((it) => chapterByWeek.has(Number(it.week)));
            if (allMatched) {
                const enriched = items.map((it) => {
                    const ch = chapterByWeek.get(Number(it.week));
                    return {
                        ...it,
                        mixStart: Number(ch.start) || 0,
                        mixEnd: Number(ch.end) || 0,
                        mixDuration: Number(ch.duration) || it.durationSec || 0
                    };
                });
                return {
                    queue: enriched,
                    isMixMode: true,
                    mixUrl: resolveAudioUrl(mixInfo.audio),
                    mixDuration: Number(mixInfo.totalDuration) || 0
                };
            }
        }

        return {
            queue: items,
            isMixMode: false,
            mixUrl: '',
            mixDuration: 0
        };
    }

    function getCurrentTrack() {
        return state.queue[state.currentIdx] || null;
    }

    function getLocalTime(track) {
        const raw = Number(audio.currentTime) || 0;
        if (state.isMixMode && track) {
            const local = raw - (track.mixStart || 0);
            const maxDur = track.mixDuration || track.durationSec || 0;
            return maxDur > 0 ? Math.min(Math.max(0, local), maxDur) : Math.max(0, local);
        }
        return raw;
    }

    function getLocalDuration(track) {
        if (state.isMixMode && track) {
            return track.mixDuration || track.durationSec || 0;
        }
        return Number.isFinite(audio.duration) && audio.duration > 0
            ? audio.duration
            : (track ? track.durationSec : 0);
    }

    function findMixChapterIndex(t) {
        if (!state.queue.length) return 0;
        const time = Math.max(0, Number(t) || 0);
        let found = 0;
        for (let i = 0; i < state.queue.length; i++) {
            if (time >= (state.queue[i].mixStart || 0) - 0.15) {
                found = i;
            } else {
                break;
            }
        }
        return found;
    }

    function syncMixChapterFromTime(forceRender = false) {
        if (!state.isMixMode || !state.queue.length) return false;
        const newIdx = findMixChapterIndex(audio.currentTime || 0);
        if (newIdx !== state.currentIdx) {
            state.currentIdx = newIdx;
            state.lastSegIdx = -1;
            const track = getCurrentTrack();
            updateMediaSessionMetadata(track);
            if (state.panelOpen) {
                renderPlaylistPanel();
            } else {
                updatePlaybackButtonsUI();
            }
            highlightActiveCard();
            return true;
        }
        if (forceRender && state.panelOpen) {
            updateProgressUI();
            updateTranscriptUI(true);
        }
        return false;
    }

    function syncBodyScroll() {
        document.body.style.overflow = state.panelOpen ? 'hidden' : '';
    }

    function ensureFullscreenOverlay() {
        let overlay = document.getElementById('va-podcast-fullscreen-overlay');
        if (overlay) return overlay;

        overlay = document.createElement('div');
        overlay.id = 'va-podcast-fullscreen-overlay';
        overlay.className = 'hidden fixed inset-0 z-[9998] bg-gradient-to-b from-indigo-950 via-slate-900 to-slate-950 text-white';
        overlay.style.height = '100dvh';
        document.body.appendChild(overlay);
        return overlay;
    }

    // 2. Mở trình phát Mini-Story đầy đủ (5 tab luyện tập) khi bấm vào thẻ tập
    function openStoryByWeek(weekNum) {
        if (state.panelOpen) {
            state.panelOpen = false;
            const overlay = document.getElementById('va-podcast-fullscreen-overlay');
            if (overlay) overlay.classList.add('hidden');
            syncBodyScroll();
        }
        pausePlaylist();

        const stories = getStoriesList();
        const target = stories.find((s, idx) => {
            const w = Number(s.week || s.weekNumber || (idx + 1));
            return w === Number(weekNum) || String(s.id) === String(weekNum);
        });
        const storyKey = target ? (target.id || target) : `ms_warmup_week_${weekNum}`;

        if (window.VA_MINISTORY && typeof window.VA_MINISTORY.open === 'function') {
            window.VA_MINISTORY.open(storyKey);
            return;
        }
        if (window.VA_MINISTORY && typeof window.VA_MINISTORY.openWeek === 'function') {
            window.VA_MINISTORY.openWeek(weekNum);
            return;
        }
        if (typeof window.openMiniStory === 'function') {
            window.openMiniStory(storyKey);
            return;
        }
        if (typeof window.openMinistoryModal === 'function') {
            window.openMinistoryModal(storyKey);
            return;
        }
        if (typeof switchTab === 'function') switchTab('warmup');
    }

    // --- MEDIA SESSION API (Khóa màn hình & Tai nghe Bluetooth) ---
    function updateMediaSessionMetadata(track) {
        if (!('mediaSession' in navigator) || !track) return;
        try {
            const pngArtworkUrl = new URL('./icons/apple-touch-icon.png', location.href).href;
            const modeLabel = (MODE_META[state.mode] || MODE_META.story).short;

            navigator.mediaSession.metadata = new MediaMetadata({
                title: `Tuần ${track.week}: ${track.titleEn}`,
                artist: `ViệtAnh Master • ${modeLabel}`,
                album: `Mini-Story Podcast (${state.currentIdx + 1}/${state.queue.length})`,
                artwork: [{ src: pngArtworkUrl, sizes: '180x180', type: 'image/png' }]
            });
        } catch (_) {}
    }

    function updateMediaSessionPosition() {
        if (!('mediaSession' in navigator) || typeof navigator.mediaSession.setPositionState !== 'function') return;
        const dur = Number(audio.duration);
        if (!Number.isFinite(dur) || dur <= 0) return;
        try {
            navigator.mediaSession.setPositionState({
                duration: dur,
                playbackRate: audio.playbackRate || state.speed || 1,
                position: Math.min(Math.max(0, audio.currentTime || 0), dur)
            });
        } catch (_) {}
    }

    function setupMediaSessionHandlers() {
        if (!('mediaSession' in navigator)) return;
        const bind = (action, fn) => {
            try { navigator.mediaSession.setActionHandler(action, fn); } catch (_) {}
        };
        bind('play', () => resumePlaylist());
        bind('pause', () => pausePlaylist());
        bind('previoustrack', () => prevTrack());
        bind('nexttrack', () => nextTrack());
        bind('seekbackward', (d) => seekBy(-(d && d.seekOffset ? d.seekOffset : 5)));
        bind('seekforward', (d) => seekBy(d && d.seekOffset ? d.seekOffset : 5));
        bind('seekto', (d) => {
            if (d && Number.isFinite(d.seekTime) && Number.isFinite(audio.duration)) {
                audio.currentTime = Math.min(Math.max(0, d.seekTime), audio.duration);
                if (!syncMixChapterFromTime(false)) {
                    updateProgressUI();
                    updateTranscriptUI(true);
                }
                updateMediaSessionPosition();
            }
        });
    }
    setupMediaSessionHandlers();

    // --- ĐIỀU KHIỂN CHUỖI PHÁT NỐI TIẾP ---
    function loadTrack(idx, autoPlay) {
        if (!state.queue.length) return;
        const safeIdx = Math.max(0, Math.min(idx, state.queue.length - 1));
        state.currentIdx = safeIdx;
        state.lastSegIdx = -1;

        const track = getCurrentTrack();
        if (!track) return;

        if (state.isMixMode && state.mixUrl) {
            const targetTime = Math.max(0, Number(track.mixStart) || 0);
            audio.loop = state.loopAll;

            if (state.loadedMixUrl === state.mixUrl && audio.src) {
                // Đang ở cùng 1 file gộp -> chỉ tua tới đúng tuần, KHÔNG đổi src / KHÔNG load()
                if (audio.readyState >= 1) {
                    audio.currentTime = targetTime;
                    state.pendingSeekTime = null;
                } else {
                    state.pendingSeekTime = targetTime;
                }
                audio.playbackRate = state.speed;
            } else {
                state.loadedMixUrl = state.mixUrl;
                state.pendingSeekTime = targetTime > 0 ? targetTime : null;
                audio.src = state.mixUrl;
                audio.playbackRate = state.speed;
                audio.load();
            }
        } else {
            state.loadedMixUrl = '';
            state.pendingSeekTime = null;
            audio.loop = false;
            audio.src = track.audioUrl;
            audio.playbackRate = state.speed;
            audio.load();
        }

        updateMediaSessionMetadata(track);
        renderPlaylistPanel();
        highlightActiveCard();
        updateHeaderPlayingDot();
        updateMediaSessionPosition();

        if (autoPlay && audio.paused) {
            const p = audio.play();
            if (p && typeof p.catch === 'function') {
                p.catch(() => {
                    state.isPlaying = false;
                    updatePlaybackButtonsUI();
                    updateHeaderPlayingDot();
                });
            }
        }
    }

    function startPlaylist(startWeek = null) {
        const session = prepareSessionForMode(state.mode);
        if (!session.queue.length) {
            notify('Chưa có file MP3 nào sẵn sàng cho chế độ này.', 'warning');
            return;
        }

        state.queue = session.queue;
        state.isMixMode = session.isMixMode;
        state.mixUrl = session.mixUrl;
        state.mixDuration = session.mixDuration;
        state.panelOpen = true;
        state.consecutiveErrors = 0;
        syncBodyScroll();

        let targetIdx = 0;
        if (startWeek != null) {
            const foundIdx = session.queue.findIndex((t) => Number(t.week) === Number(startWeek));
            if (foundIdx === -1) {
                state.panelOpen = false;
                syncBodyScroll();
                notify(`Tuần ${startWeek} chưa có file MP3 ở chế độ ${(MODE_META[state.mode] || MODE_META.story).label}.`, 'warning');
                return;
            }
            targetIdx = foundIdx;
        }

        if (state.isMixMode && state.loadedMixUrl === state.mixUrl && audio.src) {
            const alreadyAtTarget = state.currentIdx === targetIdx && findMixChapterIndex(audio.currentTime || 0) === targetIdx;
            if (alreadyAtTarget) {
                renderPlaylistPanel();
                if (audio.paused) resumePlaylist();
                return;
            }
            loadTrack(targetIdx, true);
            return;
        }

        const currentTrack = getCurrentTrack();
        const sameSingleTrack =
            !state.isMixMode &&
            currentTrack &&
            audio.src &&
            audio.src.includes(session.queue[targetIdx].audioUrl.replace(/^\.\//, '')) &&
            state.currentIdx === targetIdx;

        if (sameSingleTrack) {
            renderPlaylistPanel();
            if (audio.paused) resumePlaylist();
        } else {
            loadTrack(targetIdx, true);
        }
    }

    function reopenFullscreen() {
        if (!state.queue.length) {
            startPlaylist();
            return;
        }
        state.panelOpen = true;
        syncBodyScroll();
        renderPlaylistPanel();
    }

    function minimizePlayer() {
        state.panelOpen = false;
        syncBodyScroll();
        const overlay = document.getElementById('va-podcast-fullscreen-overlay');
        if (overlay) overlay.classList.add('hidden');
        updatePlaybackButtonsUI();
        highlightActiveCard();
    }

    function closePlayerPanel() {
        pausePlaylist();
        clearSleepTimer();
        state.panelOpen = false;
        syncBodyScroll();
        const overlay = document.getElementById('va-podcast-fullscreen-overlay');
        if (overlay) {
            overlay.classList.add('hidden');
            overlay.innerHTML = '';
        }
        updatePlaybackButtonsUI();
        highlightActiveCard();
    }

    function resumePlaylist() {
        if (!state.queue.length) {
            startPlaylist();
            return;
        }
        audio.playbackRate = state.speed;
        const p = audio.play();
        if (p && typeof p.catch === 'function') {
            p.catch(() => {
                state.isPlaying = false;
                updatePlaybackButtonsUI();
                updateHeaderPlayingDot();
            });
        }
    }

    function pausePlaylist() {
        if (!audio.paused) {
            audio.pause();
        }
        state.isPlaying = false;
        updatePlaybackButtonsUI();
        updateHeaderPlayingDot();
    }

    function togglePlayPause() {
        if (!state.queue.length) {
            startPlaylist();
            return;
        }
        if (audio.paused) {
            resumePlaylist();
        } else {
            pausePlaylist();
        }
    }

    function nextTrack(fromAutoEnd = false) {
        if (!state.queue.length) return;
        if (state.currentIdx < state.queue.length - 1) {
            loadTrack(state.currentIdx + 1, true);
        } else if (state.loopAll) {
            loadTrack(0, true);
        } else {
            pausePlaylist();
            if (fromAutoEnd) {
                notify('Đã phát trọn bộ danh sách Podcast!', 'success');
            }
        }
    }

    function prevTrack() {
        if (!state.queue.length) return;
        const track = getCurrentTrack();
        if (getLocalTime(track) > 4) {
            audio.currentTime = state.isMixMode && track ? (track.mixStart || 0) : 0;
            updateProgressUI();
            updateTranscriptUI(true);
            updateMediaSessionPosition();
            return;
        }
        if (state.currentIdx > 0) {
            loadTrack(state.currentIdx - 1, true);
        } else if (state.loopAll) {
            loadTrack(state.queue.length - 1, true);
        } else {
            audio.currentTime = state.isMixMode && track ? (track.mixStart || 0) : 0;
        }
    }

    function seekBy(deltaSec) {
        if (!Number.isFinite(audio.duration)) return;
        audio.currentTime = Math.min(Math.max(0, (audio.currentTime || 0) + deltaSec), audio.duration);
        if (!syncMixChapterFromTime(false)) {
            updateProgressUI();
            updateTranscriptUI(true);
        }
        updateMediaSessionPosition();
    }

    function seekToSegment(segIdx) {
        const track = getCurrentTrack();
        if (!track || !track.segments || !track.segments[segIdx]) return;
        const seg = track.segments[segIdx];
        const offset = Math.max(0, Number(seg.start) || 0);
        const targetTime = state.isMixMode ? (track.mixStart || 0) + offset : offset;
        audio.currentTime = targetTime;
        if (audio.paused) resumePlaylist();
        updateProgressUI();
        updateTranscriptUI(true);
        updateMediaSessionPosition();
    }

    function setMode(newMode) {
        if (!MODE_META[newMode] || newMode === state.mode) return;
        const session = prepareSessionForMode(newMode);
        if (!session.queue.length) {
            notify(`Chưa có file MP3 sẵn sàng cho chế độ ${MODE_META[newMode].label}.`, 'warning');
            return;
        }
        const prevTrackObj = getCurrentTrack();
        const wasPlaying = !audio.paused;

        state.mode = newMode;
        state.queue = session.queue;
        state.isMixMode = session.isMixMode;
        state.mixUrl = session.mixUrl;
        state.mixDuration = session.mixDuration;
        state.consecutiveErrors = 0;

        let nextIdx = 0;
        if (prevTrackObj) {
            const matchIdx = session.queue.findIndex((t) => t.week === prevTrackObj.week);
            if (matchIdx >= 0) nextIdx = matchIdx;
        }

        loadTrack(nextIdx, wasPlaying || state.panelOpen);
    }

    function cycleSpeed() {
        const curIdx = SPEED_STEPS.indexOf(state.speed);
        state.speed = SPEED_STEPS[(curIdx + 1) % SPEED_STEPS.length];
        saveSpeed(state.speed);
        audio.playbackRate = state.speed;
        updateMediaSessionPosition();
        updateUtilityButtonsUI();
    }

    function toggleLoop() {
        state.loopAll = !state.loopAll;
        if (state.isMixMode) {
            audio.loop = state.loopAll;
        }
        updateUtilityButtonsUI();
    }

    function clearSleepTimer() {
        if (state.sleepTimerId) {
            clearInterval(state.sleepTimerId);
            state.sleepTimerId = null;
        }
        state.sleepMin = 0;
        state.sleepEndAt = 0;
    }

    function cycleSleepTimer() {
        const curIdx = SLEEP_STEPS.indexOf(state.sleepMin);
        const nextMin = SLEEP_STEPS[(curIdx + 1) % SLEEP_STEPS.length];
        clearSleepTimer();

        if (nextMin > 0) {
            state.sleepMin = nextMin;
            state.sleepEndAt = Date.now() + nextMin * 60 * 1000;
            state.sleepTimerId = setInterval(() => {
                const remainMs = state.sleepEndAt - Date.now();
                if (remainMs <= 0) {
                    clearSleepTimer();
                    pausePlaylist();
                    updateUtilityButtonsUI();
                    notify('Đã hết giờ hẹn tắt Podcast.', 'info');
                } else {
                    updateUtilityButtonsUI();
                }
            }, 10000);
            notify(`Sẽ tự tắt Podcast sau ${nextMin} phút.`, 'info');
        } else {
            notify('Đã tắt hẹn giờ ngủ.', 'info');
        }
        updateUtilityButtonsUI();
    }

    function toggleTranscript() {
        state.showTranscript = !state.showTranscript;
        renderPlaylistPanel();
    }

    function toggleVi() {
        state.showVi = !state.showVi;
        renderPlaylistPanel();
    }

    function openCurrentInModal() {
        const track = getCurrentTrack();
        if (!track) return;
        openStoryByWeek(track.week);
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && state.panelOpen) {
            closePlayerPanel();
        }
    });

    // --- SỰ KIỆN AUDIO ---
    audio.addEventListener('play', () => {
        state.isPlaying = true;
        audio.playbackRate = state.speed;
        if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'playing';
        updatePlaybackButtonsUI();
        updateHeaderPlayingDot();
        highlightActiveCard();
        updateMediaSessionPosition();
    });

    audio.addEventListener('playing', () => {
        state.consecutiveErrors = 0;
    });

    audio.addEventListener('pause', () => {
        state.isPlaying = false;
        if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'paused';
        updatePlaybackButtonsUI();
        updateHeaderPlayingDot();
        highlightActiveCard();
    });

    audio.addEventListener('loadedmetadata', () => {
        audio.playbackRate = state.speed;
        if (state.isMixMode && state.pendingSeekTime != null) {
            const target = Math.min(Math.max(0, state.pendingSeekTime), Number(audio.duration) || state.pendingSeekTime);
            state.pendingSeekTime = null;
            try {
                audio.currentTime = target;
            } catch (_) {}
        }
        updateProgressUI();
        updateTranscriptUI(true);
        updateMediaSessionPosition();
    });

    audio.addEventListener('timeupdate', () => {
        if (state.isMixMode && !state.isSeeking) {
            if (syncMixChapterFromTime(false)) return;
        }
        updateProgressUI();
        updateTranscriptUI(false);
    });

    audio.addEventListener('ended', () => {
        if (state.isMixMode) {
            if (!state.loopAll) {
                pausePlaylist();
                notify('Đã phát trọn bộ danh sách Podcast!', 'success');
            }
            return;
        }
        nextTrack(true);
    });

    audio.addEventListener('error', () => {
        if (!state.queue.length) return;

        // Dự phòng tự động về phát file lẻ nếu file gộp mix chưa lên R2 hoặc bị lỗi
        if (state.isMixMode) {
            state.isMixMode = false;
            state.loadedMixUrl = '';
            state.pendingSeekTime = null;
            audio.loop = false;
            loadTrack(state.currentIdx, true);
            return;
        }

        const track = getCurrentTrack();
        state.consecutiveErrors += 1;
        if (state.consecutiveErrors >= Math.min(3, state.queue.length)) {
            pausePlaylist();
            notify('Không tải được file âm thanh Podcast. Vui lòng kiểm tra kết nối mạng.', 'warning');
            return;
        }
        if (track) {
            notify(`Không tải được audio Tuần ${track.week}, đang chuyển sang tập tiếp theo...`, 'warning');
        }
        nextTrack(true);
    });

    // --- CẬP NHẬT UI NHẸ ---
    function getActiveSegmentIndex(track, curTime) {
        if (!track || !Array.isArray(track.segments) || !track.segments.length) return -1;
        for (let i = 0; i < track.segments.length; i++) {
            const seg = track.segments[i];
            const st = Number(seg.start) || 0;
            const en = Number(seg.pauseEnd) || Number(seg.end) || 0;
            if (en > st && curTime >= st && curTime < en) return i;
        }
        let fallback = 0;
        for (let i = 0; i < track.segments.length; i++) {
            const st = Number(track.segments[i].start) || 0;
            if (curTime >= st) fallback = i;
        }
        return fallback;
    }

    function updateProgressUI() {
        const curEl = document.getElementById('va-pl-cur-time');
        const durEl = document.getElementById('va-pl-dur-time');
        const slider = document.getElementById('va-pl-slider');
        const track = getCurrentTrack();

        const dur = getLocalDuration(track);
        const cur = getLocalTime(track);

        if (curEl) curEl.textContent = formatTime(cur);
        if (durEl) durEl.textContent = formatTime(dur);
        if (slider && !state.isSeeking && dur > 0) {
            slider.value = String(Math.min(1000, Math.round((cur / dur) * 1000)));
        }
    }

    function updateTranscriptUI(force) {
        if (!state.panelOpen || !state.showTranscript) return;
        const listEl = document.getElementById('va-pl-transcript-list');
        if (!listEl) return;

        const track = getCurrentTrack();
        if (!track || !track.segments.length) return;

        const segIdx = getActiveSegmentIndex(track, getLocalTime(track));
        if (!force && segIdx === state.lastSegIdx) return;

        const prevEl = state.lastSegIdx >= 0
            ? listEl.querySelector(`[data-seg-idx="${state.lastSegIdx}"]`)
            : null;
        if (prevEl) {
            prevEl.classList.remove('bg-indigo-500/25', 'border-indigo-400', 'ring-1', 'ring-indigo-400/50', 'opacity-100');
            prevEl.classList.add('bg-white/5', 'border-white/10', 'opacity-65');
        }

        state.lastSegIdx = segIdx;

        const activeEl = listEl.querySelector(`[data-seg-idx="${segIdx}"]`);
        if (activeEl) {
            activeEl.classList.remove('bg-white/5', 'border-white/10', 'opacity-65');
            activeEl.classList.add('bg-indigo-500/25', 'border-indigo-400', 'ring-1', 'ring-indigo-400/50', 'opacity-100');
            activeEl.scrollIntoView({ behavior: force ? 'auto' : 'smooth', block: 'center' });
        }
    }

    function updatePlaybackButtonsUI() {
        const playBtn = document.getElementById('va-pl-play-btn');
        if (playBtn) {
            playBtn.innerHTML = state.isPlaying
                ? '<i class="fa-solid fa-pause text-base"></i>'
                : '<i class="fa-solid fa-play text-base ml-0.5"></i>';
            playBtn.title = state.isPlaying ? 'Tạm dừng' : 'Phát tiếp';
        }
        const bannerBtn = document.getElementById('va-podcast-banner-play-all');
        if (bannerBtn) {
            const total = state.queue.length || buildQueue('story').length || getStoriesList().length;
            const curTrack = getCurrentTrack();
            if (state.isPlaying && curTrack) {
                bannerBtn.innerHTML = `<i class="fa-solid fa-expand text-sm"></i><span>Đang phát Tuần ${curTrack.week} • Mở toàn màn hình</span>`;
            } else {
                bannerBtn.innerHTML = `<i class="fa-solid fa-circle-play text-base"></i><span>Phát liên tục (1 → ${total})</span>`;
            }
        }
    }

    function updateUtilityButtonsUI() {
        const spdBtn = document.getElementById('va-pl-speed-btn');
        if (spdBtn) spdBtn.textContent = `${state.speed}x`;

        const loopBtn = document.getElementById('va-pl-loop-btn');
        if (loopBtn) {
            loopBtn.className = state.loopAll
                ? 'inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-extrabold bg-indigo-500 text-white shadow-sm transition-all'
                : 'inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold bg-white/10 text-slate-300 hover:bg-white/15 transition-all';
        }

        const sleepBtn = document.getElementById('va-pl-sleep-btn');
        if (sleepBtn) {
            let label = 'Hẹn giờ';
            let active = false;
            if (state.sleepEndAt > Date.now()) {
                const remainMin = Math.max(1, Math.ceil((state.sleepEndAt - Date.now()) / 60000));
                label = `${remainMin}p`;
                active = true;
            }
            sleepBtn.innerHTML = `<i class="fa-regular fa-moon text-xs"></i><span>${label}</span>`;
            sleepBtn.className = active
                ? 'inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-extrabold bg-violet-500 text-white shadow-sm transition-all'
                : 'inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold bg-white/10 text-slate-300 hover:bg-white/15 transition-all';
        }

        const viBtn = document.getElementById('va-pl-vi-btn');
        if (viBtn) {
            viBtn.className = state.showVi
                ? 'inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-extrabold bg-emerald-500/25 text-emerald-300 border border-emerald-400/40 transition-all'
                : 'inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold bg-white/10 text-slate-400 hover:bg-white/15 transition-all';
        }
    }

    function updateHeaderPlayingDot() {
        const dot = document.getElementById('va-header-podcast-dot');
        if (dot) {
            dot.classList.toggle('hidden', !state.isPlaying);
        }
    }

    function highlightActiveCard() {
        const activeTrack = (state.isPlaying || state.panelOpen) ? getCurrentTrack() : null;
        document.querySelectorAll('[data-podcast-week]').forEach((card) => {
            const w = Number(card.getAttribute('data-podcast-week'));
            const isCurrent = Boolean(activeTrack && activeTrack.week === w);
            card.classList.toggle('ring-2', isCurrent);
            card.classList.toggle('ring-indigo-500', isCurrent);

            const badge = card.querySelector('.va-card-playing-badge');
            if (badge) {
                badge.classList.toggle('hidden', !isCurrent);
                badge.innerHTML = state.isPlaying
                    ? '<i class="fa-solid fa-volume-high text-[10px]"></i> Đang phát'
                    : '<i class="fa-solid fa-pause text-[10px]"></i> Tạm dừng';
            }
        });
    }

    function renderPlaylistPanel() {
        const overlay = ensureFullscreenOverlay();
        if (!overlay) return;

        if (!state.panelOpen || !state.queue.length) {
            overlay.classList.add('hidden');
            syncBodyScroll();
            updatePlaybackButtonsUI();
            return;
        }

        const track = getCurrentTrack();
        if (!track) return;

        overlay.classList.remove('hidden');
        syncBodyScroll();
        state.lastSegIdx = -1;

        const modeTabsHtml = Object.keys(MODE_META).map((key) => {
            const m = MODE_META[key];
            const active = key === state.mode;
            return `
                <button type="button" onclick="window.VA_PODCAST_HUB.setMode('${key}')"
                    class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all shrink-0 ${
                        active
                            ? 'bg-indigo-500 text-white shadow-sm'
                            : 'bg-white/10 text-slate-300 hover:bg-white/15'
                    }">
                    <i class="fa-solid ${m.icon} text-[11px]"></i>
                    <span>${m.label}</span>
                </button>
            `;
        }).join('');

        const bodyHtml = state.showTranscript
            ? `
                <div id="va-pl-transcript-list" class="space-y-2.5 pb-4">
                    ${track.segments.length
                        ? track.segments.map((seg, idx) => {
                            const roleTag = seg.role === 'question'
                                ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-400/20 text-amber-300">Hỏi</span>`
                                : seg.role === 'answer'
                                    ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-400/20 text-emerald-300">Đáp</span>`
                                    : `<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-indigo-400/20 text-indigo-200">Câu ${idx + 1}/${track.segments.length}</span>`;
                            return `
                                <div data-seg-idx="${idx}"
                                    onclick="window.VA_PODCAST_HUB.seekToSegment(${idx})"
                                    class="cursor-pointer rounded-2xl border bg-white/5 border-white/10 opacity-65 hover:opacity-100 p-3.5 transition-all">
                                    <div class="flex items-center justify-between gap-2 mb-1">
                                        ${roleTag}
                                        <span class="text-[10px] font-semibold text-slate-400 tabular-nums">${formatTime(seg.start)}</span>
                                    </div>
                                    <p class="text-sm sm:text-base font-bold text-white leading-relaxed">${escapeHtml(seg.en || '')}</p>
                                    ${state.showVi && seg.vi ? `<p class="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">${escapeHtml(seg.vi)}</p>` : ''}
                                </div>
                            `;
                        }).join('')
                        : `<p class="text-center text-xs text-slate-400 py-10">Chưa có dữ liệu lời thoại cho tập này.</p>`
                    }
                </div>
            `
            : `
                <div class="h-full flex flex-col items-center justify-center text-center px-4">
                    <div class="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-600 shadow-2xl flex flex-col items-center justify-center mb-5 ring-4 ring-white/10">
                        <span class="text-xs font-extrabold uppercase tracking-widest text-indigo-100">Tuần</span>
                        <span class="text-4xl font-black leading-none mt-1">${track.week}</span>
                    </div>
                    <p class="text-xs font-bold uppercase tracking-wider text-indigo-300 mb-1">Chế độ nghe thụ động (ẩn chữ)</p>
                    <p class="text-sm text-slate-300 max-w-sm">Bạn có thể khóa màn hình điện thoại, Podcast sẽ tự động phát liền mạch xuyên suốt các tuần.</p>
                </div>
            `;

        const statusBadgeLabel = state.isMixMode
            ? `PHÁT LIỀN MẠCH • ${state.currentIdx + 1}/${state.queue.length}`
            : `PHÁT NỐI TIẾP • ${state.currentIdx + 1}/${state.queue.length}`;

        overlay.innerHTML = `
            <div class="w-full max-w-2xl mx-auto h-full flex flex-col px-4 sm:px-6"
                style="padding-top: max(14px, env(safe-area-inset-top)); padding-bottom: max(16px, env(safe-area-inset-bottom));">

                <!-- Thanh trên cùng -->
                <div class="flex items-center justify-between gap-2 shrink-0">
                    <div class="flex items-center gap-1.5 flex-wrap min-w-0">
                        <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-extrabold ${state.isMixMode ? 'bg-emerald-500/25 text-emerald-200 border border-emerald-400/30' : 'bg-white/15 text-indigo-100'}">
                            <i class="fa-solid ${state.isMixMode ? 'fa-wave-square' : 'fa-list-ol'} text-[10px]"></i>
                            <span>${statusBadgeLabel}</span>
                        </span>
                        <span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/10 text-slate-200">
                            Tuần ${track.week} • ${escapeHtml(track.days)}
                        </span>
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0">
                        <button type="button" onclick="window.VA_PODCAST_HUB.openCurrentInModal()"
                            class="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-indigo-100 text-xs font-extrabold transition-all"
                            title="Mở đủ 5 tab luyện tập cho tuần này">
                            <i class="fa-solid fa-graduation-cap text-xs"></i>
                            <span class="hidden sm:inline">Luyện bài</span>
                        </button>
                        <button type="button" onclick="window.VA_PODCAST_HUB.minimizePlayer()"
                            class="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all"
                            title="Thu nhỏ về danh sách (nhạc vẫn phát)">
                            <i class="fa-solid fa-chevron-down text-sm"></i>
                        </button>
                        <button type="button" onclick="window.VA_PODCAST_HUB.closePlayer()"
                            class="w-9 h-9 rounded-full bg-white/15 hover:bg-rose-500 text-white flex items-center justify-center transition-all"
                            title="Đóng và quay lại danh sách Podcast">
                            <i class="fa-solid fa-xmark text-base"></i>
                        </button>
                    </div>
                </div>

                <!-- Tiêu đề tập & Chuyển chuỗi phát -->
                <div class="mt-3 shrink-0">
                    <h2 class="text-lg sm:text-xl font-extrabold text-white leading-snug">
                        ${escapeHtml(track.titleEn)}
                    </h2>
                    ${track.titleVi ? `<p class="text-xs sm:text-sm text-indigo-200/80 mt-0.5">${escapeHtml(track.titleVi)}</p>` : ''}
                    <div class="flex items-center gap-1.5 overflow-x-auto pb-1 mt-3">
                        ${modeTabsHtml}
                    </div>
                </div>

                <!-- Vùng lời thoại cuộn tự do ở giữa -->
                <div class="flex-1 min-h-0 overflow-y-auto mt-3 pr-0.5" style="-webkit-overflow-scrolling: touch;">
                    ${bodyHtml}
                </div>

                <!-- Khu vực điều khiển ghim đáy màn hình -->
                <div class="shrink-0 pt-3 mt-2 border-t border-white/10">
                    <div class="flex items-center gap-2.5">
                        <span id="va-pl-cur-time" class="text-[11px] font-bold text-slate-300 w-9 text-right tabular-nums">0:00</span>
                        <input id="va-pl-slider" type="range" min="0" max="1000" value="0"
                            class="flex-1 h-1.5 accent-indigo-400 cursor-pointer rounded-lg" />
                        <span id="va-pl-dur-time" class="text-[11px] font-bold text-slate-300 w-9 tabular-nums">${formatTime(getLocalDuration(track))}</span>
                    </div>

                    <div class="mt-3 flex items-center justify-center gap-3">
                        <button type="button" onclick="window.VA_PODCAST_HUB.prevTrack()"
                            class="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all"
                            title="Tập trước">
                            <i class="fa-solid fa-backward-step text-sm"></i>
                        </button>
                        <button type="button" onclick="window.VA_PODCAST_HUB.seekBy(-5)"
                            class="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-xs font-extrabold transition-all"
                            title="Lùi 5 giây">
                            -5s
                        </button>
                        <button id="va-pl-play-btn" type="button" onclick="window.VA_PODCAST_HUB.toggleContinuous()"
                            class="w-14 h-14 rounded-full bg-indigo-500 hover:bg-indigo-400 text-white shadow-xl flex items-center justify-center transition-all"
                            title="Phát / Tạm dừng">
                            <i class="fa-solid fa-play text-base ml-0.5"></i>
                        </button>
                        <button type="button" onclick="window.VA_PODCAST_HUB.seekBy(5)"
                            class="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-xs font-extrabold transition-all"
                            title="Tới 5 giây">
                            +5s
                        </button>
                        <button type="button" onclick="window.VA_PODCAST_HUB.nextTrack()"
                            class="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all"
                            title="Tập tiếp theo">
                            <i class="fa-solid fa-forward-step text-sm"></i>
                        </button>
                    </div>

                    <div class="mt-3 flex items-center justify-center gap-1.5 flex-wrap">
                        <button id="va-pl-speed-btn" type="button" onclick="window.VA_PODCAST_HUB.cycleSpeed()"
                            class="px-2.5 py-1.5 rounded-xl text-xs font-extrabold bg-white/10 text-white hover:bg-white/20 transition-all"
                            title="Đổi tốc độ đọc">
                            ${state.speed}x
                        </button>
                        <button id="va-pl-loop-btn" type="button" onclick="window.VA_PODCAST_HUB.toggleLoop()"
                            title="Lặp lại toàn bộ chuỗi khi hết tập cuối">
                            <i class="fa-solid fa-repeat text-xs"></i>
                            <span>Lặp chuỗi</span>
                        </button>
                        <button id="va-pl-sleep-btn" type="button" onclick="window.VA_PODCAST_HUB.cycleSleepTimer()"
                            title="Hẹn giờ tự tắt">
                            <i class="fa-regular fa-moon text-xs"></i>
                            <span>Hẹn giờ</span>
                        </button>
                        <button id="va-pl-vi-btn" type="button" onclick="window.VA_PODCAST_HUB.toggleVi()"
                            title="Ẩn / hiện nghĩa Tiếng Việt">
                            <span>VI</span>
                        </button>
                        <button type="button" onclick="window.VA_PODCAST_HUB.toggleTranscript()"
                            class="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-white/10 text-slate-200 hover:bg-white/20 transition-all"
                            title="Ẩn / hiện lời thoại">
                            <i class="fa-solid ${state.showTranscript ? 'fa-eye-slash' : 'fa-eye'} text-xs"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;

        // Gắn sự kiện kéo thanh tua mượt mà trong phạm vi tuần hiện tại
        const slider = document.getElementById('va-pl-slider');
        if (slider) {
            const startSeek = () => { state.isSeeking = true; };
            const endSeek = () => {
                if (!state.isSeeking) return;
                state.isSeeking = false;
                const localDur = getLocalDuration(track);
                if (localDur > 0) {
                    const localTarget = (Number(slider.value) / 1000) * localDur;
                    audio.currentTime = state.isMixMode
                        ? (track.mixStart || 0) + localTarget
                        : localTarget;
                    updateProgressUI();
                    updateTranscriptUI(true);
                    updateMediaSessionPosition();
                }
            };
            slider.addEventListener('pointerdown', startSeek);
            slider.addEventListener('touchstart', startSeek, { passive: true });
            slider.addEventListener('input', () => {
                const localDur = getLocalDuration(track);
                const curEl = document.getElementById('va-pl-cur-time');
                if (curEl && localDur > 0) {
                    curEl.textContent = formatTime((Number(slider.value) / 1000) * localDur);
                }
            });
            slider.addEventListener('change', endSeek);
            slider.addEventListener('pointerup', endSeek);
            slider.addEventListener('touchend', endSeek);
        }

        updatePlaybackButtonsUI();
        updateUtilityButtonsUI();
        updateProgressUI();
        updateTranscriptUI(true);
    }

    // 3. Tạo và gắn giao diện trang #view-podcast vào <main>
    function ensurePodcastView() {
        let view = document.getElementById('view-podcast');
        if (view) return view;

        const mainEl = document.querySelector('main');
        if (!mainEl) return null;

        view = document.createElement('section');
        view.id = 'view-podcast';
        view.className = 'hidden max-w-5xl mx-auto px-3 sm:px-6 pb-24 pt-2';
        mainEl.appendChild(view);
        return view;
    }

    // 4. Vẽ nội dung trang Podcast / Mini-Story
    function renderPodcastHub() {
        const view = ensurePodcastView();
        if (!view) return;

        const stories = getStoriesList();
        const total = stories.length;
        const readyCount = buildQueue('story').length;

        const cardsHtml = total > 0
            ? stories.map((story, idx) => {
                const week = Number(story.week || story.weekNumber || (idx + 1));
                const titleEn = escapeHtml(story.title || story.titleEn || `Mini-Story Tuần ${week}`);
                const titleVi = escapeHtml(story.titleVi || story.subtitle || 'Luyện nghe – nói & phản xạ theo ngữ cảnh');
                const days = escapeHtml(story.days || story.dayRange || `Ngày ${(week - 1) * 7 + 1}–${Math.min(week * 7, 100)}`);
                const level = escapeHtml(story.level || 'A1–A2');
                const hasMp3 = story.audioReady !== false && Boolean(story.audioMainStory);

                return `
                    <div data-podcast-week="${week}"
                        onclick="window.VA_PODCAST_HUB.playWeek(${week})"
                        class="group cursor-pointer rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 p-4 shadow-sm hover:shadow-md hover:border-indigo-300 transition-all flex items-center justify-between gap-3">
                        <div class="flex items-center gap-3.5 min-w-0">
                            <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white flex flex-col items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                                <span class="text-[10px] font-bold uppercase opacity-85 leading-none">Tuần</span>
                                <span class="text-base font-extrabold leading-tight">${week}</span>
                            </div>
                            <div class="min-w-0">
                                <div class="flex items-center gap-1.5 flex-wrap mb-0.5">
                                    <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-indigo-50 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-200">${days}</span>
                                    <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">${level}</span>
                                    <span class="va-card-playing-badge hidden inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-indigo-600 text-white"></span>
                                </div>
                                <h3 class="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white truncate">${titleEn}</h3>
                                <p class="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">${titleVi}</p>
                            </div>
                        </div>
                        <button type="button"
                            onclick="event.stopPropagation(); window.VA_PODCAST_HUB.playContinuous(${week})"
                            class="w-10 h-10 rounded-full ${hasMp3 ? 'bg-indigo-600 hover:bg-indigo-700 text-white' : 'bg-slate-200 text-slate-400'} flex items-center justify-center shrink-0 shadow-sm transition-all"
                            title="Phát nối tiếp toàn màn hình từ Tuần ${week}">
                            <i class="fa-solid fa-play text-xs ml-0.5"></i>
                        </button>
                    </div>
                `;
            }).join('')
            : `
                <div class="rounded-2xl bg-white border border-slate-200 p-8 text-center text-slate-500 text-sm">
                    Đang tải danh sách Mini-Story &amp; Podcast...
                </div>
            `;

        view.innerHTML = `
            <!-- Banner giới thiệu Podcast xuyên khóa màn hình -->
            <div class="rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 text-white p-5 sm:p-6 shadow-lg mb-5 relative overflow-hidden">
                <div class="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-[11px] font-extrabold tracking-wide mb-2">
                            <i class="fa-solid fa-headphones"></i>
                            <span>PODCAST • MINI-STORY (${total} TẬP)</span>
                        </div>
                        <h1 class="text-xl sm:text-2xl font-extrabold leading-snug">
                            Nghe Podcast xuyên khóa màn hình
                        </h1>
                        <p class="text-xs sm:text-sm text-indigo-100 mt-1.5 max-w-xl leading-relaxed">
                            Bấm <strong>Phát liên tục</strong> hoặc nút <strong>▶</strong> ở bất kỳ tuần nào để nghe nối tiếp toàn màn hình. Bấm vào tên truyện để mở đầy đủ 5 tab luyện tập.
                        </p>
                    </div>
                    ${total > 0 ? `
                    <button id="va-podcast-banner-play-all" type="button"
                        onclick="window.VA_PODCAST_HUB.startOrToggleAll()"
                        class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-white text-indigo-700 font-extrabold text-xs sm:text-sm shadow hover:bg-indigo-50 transition-all shrink-0">
                        <i class="fa-solid fa-circle-play text-base"></i>
                        <span>Phát liên tục (1 → ${readyCount || total})</span>
                    </button>` : ''}
                </div>
            </div>

            <!-- Danh sách các tập Mini-Story -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                ${cardsHtml}
            </div>
        `;

        updatePlaybackButtonsUI();
        highlightActiveCard();
    }

    function startOrToggleAll() {
        if (state.isPlaying && state.queue.length) {
            reopenFullscreen();
        } else {
            startPlaylist();
        }
    }

    // 5. Mở trang Podcast (ẩn các view-* khác trong <main>)
    function openPodcastPage() {
        const mainEl = document.querySelector('main');
        if (mainEl) {
            Array.from(mainEl.children).forEach((el) => {
                if (el.id && el.id.startsWith('view-')) el.classList.add('hidden');
            });
        }
        const view = ensurePodcastView();
        renderPodcastHub();
        if (view) view.classList.remove('hidden');

        if (typeof window.onTabChanged === 'function') {
            window.onTabChanged('podcast');
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // 6. Gắn nút Podcast sát cạnh logo bên trái + ẩn nút XP trên mobile
    function mountHeaderPodcastButton() {
        const headerInner = document.querySelector('header > div');
        if (!headerInner) return;

        if (!document.getElementById('va-podcast-header-style')) {
            const style = document.createElement('style');
            style.id = 'va-podcast-header-style';
            style.textContent = `
                @media (max-width: 768px) {
                    .va-hide-on-mobile-xp { display: none !important; }
                    #va-header-podcast-btn { margin-left: 8px; margin-right: auto; }
                }
            `;
            document.head.appendChild(style);
        }

        const starIcon = headerInner.querySelector('.fa-star');
        if (starIcon) {
            const xpPill = starIcon.closest('[id*="xp"], button, div');
            if (xpPill && xpPill !== headerInner) {
                xpPill.classList.add('va-hide-on-mobile-xp');
            }
        }

        if (document.getElementById('va-header-podcast-btn')) return;

        const btn = document.createElement('button');
        btn.id = 'va-header-podcast-btn';
        btn.type = 'button';
        btn.onclick = () => openPodcastPage();
        btn.title = 'Nghe Podcast & Mini-Story xuyên khóa màn hình';
        btn.className =
            'relative inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-violet-50 hover:bg-violet-100 text-violet-700 border border-violet-200/80 text-xs font-extrabold transition-all shrink-0';
        btn.innerHTML = `
            <i class="fa-solid fa-headphones text-violet-600 text-xs"></i>
            <span>Podcast</span>
            <span id="va-header-podcast-dot" class="hidden w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        `;

        const logoImg = headerInner.querySelector('img[src*="logo-va"]');
        const logoBlock = logoImg ? logoImg.closest('header > div > *') : null;

        if (logoBlock) {
            logoBlock.insertAdjacentElement('afterend', btn);
        } else {
            headerInner.appendChild(btn);
        }
    }

    window.VA_PODCAST_HUB = {
        open: openPodcastPage,
        render: renderPodcastHub,
        playWeek: openStoryByWeek,
        playContinuous: startPlaylist,
        startOrToggleAll,
        reopenFullscreen,
        minimizePlayer,
        pauseContinuous: pausePlaylist,
        toggleContinuous: togglePlayPause,
        nextTrack,
        prevTrack,
        seekBy,
        seekToSegment,
        setMode,
        cycleSpeed,
        toggleLoop,
        cycleSleepTimer,
        toggleTranscript,
        toggleVi,
        openCurrentInModal,
        closePlayer: closePlayerPanel
    };

    function init() {
        mountHeaderPodcastButton();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => setTimeout(init, 120));
    } else {
        setTimeout(init, 120);
    }
})();