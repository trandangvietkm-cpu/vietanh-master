/**
 * MODULE CON: ĐỘNG CƠ ÂM THANH MINI-STORY (js/ministory_audio.js)
 * Quản lý: MP3 + TTS fallback, đồng bộ câu (rAF), lặp câu/lặp bài, tua ±3s,
 * phát 1 câu độc lập (dùng cho Điền từ, Chính tả, Tự kể lại), Media Session & Wake Lock.
 */
(function (global) {
    function createAudioEngine(ctx) {
        const { player } = ctx;
        let msWakeLock = null;

        // ==================== GIỮ SÁNG MÀN HÌNH (WAKE LOCK API) ====================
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

        // ==================== MEDIA SESSION API (MÀN HÌNH KHÓA) ====================
        function setupMediaSession() {
            if (!('mediaSession' in navigator) || !player.activeStory) return;
            const ms = player.activeStory;
            const modeMap = {
                story: 'Truyện gốc (Shadowing)',
                qa: 'Nghe & Đáp tốc độ',
                cloze: 'Điền từ theo âm thanh',
                dictation: 'Chép chính tả',
                retell: 'Tự kể lại (60s)'
            };
            const modeLabel = modeMap[player.mode] || 'Mini-Story';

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
                if (!player.isPlaying) {
                    if (ctx.isDrillMode()) ctx.drills?.toggleDrillPlay();
                    else togglePlay();
                }
            });
            bindHandler('pause', () => {
                if (player.isPlaying) pausePlayback();
            });
            bindHandler('previoustrack', () => {
                if (ctx.isDrillMode()) ctx.drills?.prevDrillSegment();
                else prevSegment();
            });
            bindHandler('nexttrack', () => {
                if (ctx.isDrillMode()) ctx.drills?.nextDrillSegment();
                else nextSegment();
            });
            bindHandler('seekbackward', () => {
                if (ctx.isDrillMode()) ctx.drills?.prevDrillSegment();
                else prevSegment();
            });
            bindHandler('seekforward', () => {
                if (ctx.isDrillMode()) ctx.drills?.nextDrillSegment();
                else nextSegment();
            });
            bindHandler('seekto', (details) => {
                if (ctx.isDrillMode()) return;
                if (player.engine === 'mp3' && player.audio && details && typeof details.seekTime === 'number') {
                    const dur = player.audio.duration || 0;
                    const clamped = Math.max(0, Math.min(dur, details.seekTime));
                    player.audio.currentTime = clamped;
                    player.prevAudioTime = clamped;
                    player.lastTriggeredPauseSeg = -1;
                    player.waitingAfterQuestion = false;
                    ctx.updateProgressBarUI();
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

        // ==================== ĐỌC TỪ ĐƠN & CHỌN GIỌNG TTS ====================
        function pickTtsVoice() {
            if (!('speechSynthesis' in window)) return null;
            const voices = window.speechSynthesis.getVoices();
            const prefVoiceName = localStorage.getItem('va_tts_voice_name') || '';
            return voices.find(v => prefVoiceName && v.name === prefVoiceName)
                || voices.find(v => /en-US/i.test(v.lang) && /(Andrew|Ava|Samantha|Google US English|Natural|Aria)/i.test(v.name))
                || voices.find(v => /en-US/i.test(v.lang))
                || null;
        }

        function speakSingleWord(term, btnEl = null) {
            if (!term) return;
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
                const picked = pickTtsVoice();
                if (picked) u.voice = picked;
                window.speechSynthesis.speak(u);
            }
        }

        // ==================== DỪNG / KHỞI TẠO / HỦY AUDIO ====================
        function stopAllPlayback() {
            player.isPlaying = false;
            player.waitingAfterQuestion = false;
            player.inPauseWindow = false;
            player.pauseRemaining = 0;
            player.oneShotEnd = 0;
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
            ctx.updatePlayButtonUI();
            updateMediaSessionState();
            releaseScreenWakeLock();
        }

        function destroyAudio() {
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

            const shouldTryMp3 = ctx.isAudioReadyForCurrentView();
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
                const rawAudioUrl = ctx.getAudioUrl();
                const audio = new Audio(window.vaAudioUrl ? window.vaAudioUrl(rawAudioUrl) : rawAudioUrl);
                audio.preload = 'metadata';
                audio.playbackRate = player.speed;
                audio.playsInline = true;
                audio.loop = !ctx.isDrillMode() && !ctx.isPluginMode() && Boolean(player.loopAll);

                audio.addEventListener('loadedmetadata', () => {
                    if (player.audio !== audio) return;
                    ctx.updateProgressBarUI();
                    updateMediaSessionPositionState();
                });

                audio.addEventListener('play', () => {
                    if (player.audio !== audio) return;
                    player.isPlaying = true;
                    ctx.updatePlayButtonUI();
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
                    ctx.updatePlayButtonUI();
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
                    if (!ctx.isDrillMode() && !ctx.isPluginMode() && player.loopAll && audio.loop && dur > 3 && player.prevAudioTime > dur - 2.5 && t < 1.5) {
                        player.lastTriggeredPauseSeg = -1;
                        player.waitingAfterQuestion = false;
                        player.inPauseWindow = false;
                        player.pauseRemaining = 0;
                        player.activeSegIdx = -1;
                        ctx.markCompleted(player.activeStory, !document.hidden);
                    }
                    player.prevAudioTime = t;
                });

                audio.addEventListener('ended', () => {
                    if (player.audio !== audio) return;

                    if (ctx.isDrillMode()) {
                        const seg = ctx.getSegments()[player.drillIdx];
                        if (player.drillLoop && seg) {
                            audio.currentTime = Number(seg.start) || 0;
                            player.prevAudioTime = audio.currentTime;
                            audio.playbackRate = player.speed;
                            const p = audio.play();
                            if (p && typeof p.catch === 'function') p.catch(() => {});
                            return;
                        }
                        player.isPlaying = false;
                        if (player.rafId) {
                            cancelAnimationFrame(player.rafId);
                            player.rafId = null;
                        }
                        ctx.updatePlayButtonUI();
                        updateMediaSessionState();
                        releaseScreenWakeLock();
                        return;
                    }

                    if (player.oneShotEnd > 0) {
                        player.oneShotEnd = 0;
                        player.isPlaying = false;
                        if (player.rafId) {
                            cancelAnimationFrame(player.rafId);
                            player.rafId = null;
                        }
                        ctx.updatePlayButtonUI();
                        updateMediaSessionState();
                        releaseScreenWakeLock();
                        return;
                    }

                    ctx.markCompleted(player.activeStory, !document.hidden);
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
                                ctx.updatePlayButtonUI();
                            });
                        }
                        return;
                    }
                    player.isPlaying = false;
                    if (player.rafId) {
                        cancelAnimationFrame(player.rafId);
                        player.rafId = null;
                    }
                    ctx.updatePlayButtonUI();
                    updateMediaSessionState();
                    releaseScreenWakeLock();
                });

                audio.addEventListener('error', () => {
                    if (player.audio !== audio) return;
                    player.engine = 'tts';
                    player.isPlaying = false;
                    ctx.renderEngineBanner();
                    ctx.updatePlayButtonUI();
                    ctx.updateProgressBarUI();
                });

                player.audio = audio;
            }

            setupMediaSession();
        }

        // ==================== ĐỒNG BỘ MP3 THEO TỪNG KHUNG HÌNH ====================
        function startMp3SyncLoop() {
            if (player.rafId) cancelAnimationFrame(player.rafId);

            const tick = () => {
                if (!player.audio || player.engine !== 'mp3') return;
                const t = player.audio.currentTime || 0;
                const segs = ctx.getSegments();

                // Phát 1 câu lẻ cho tab mở rộng (như Tab 5 Tự kể lại)
                if (player.oneShotEnd > 0) {
                    if (t >= player.oneShotEnd - 0.03) {
                        player.oneShotEnd = 0;
                        player.audio.pause();
                        player.isPlaying = false;
                        player.rafId = null;
                        ctx.updatePlayButtonUI();
                        updateMediaSessionState();
                        releaseScreenWakeLock();
                        return;
                    }
                    if (player.isPlaying && !document.hidden) {
                        player.rafId = requestAnimationFrame(tick);
                    } else {
                        player.rafId = null;
                    }
                    return;
                }

                // Chế độ Điền từ / Chính tả
                if (ctx.isDrillMode()) {
                    const dSeg = segs[player.drillIdx];
                    if (dSeg && Number(dSeg.end) > Number(dSeg.start) && t >= Number(dSeg.end) - 0.03) {
                        if (player.drillLoop) {
                            player.audio.currentTime = Number(dSeg.start) || 0;
                            player.prevAudioTime = player.audio.currentTime;
                        } else {
                            player.audio.pause();
                            player.audio.currentTime = Number(dSeg.start) || 0;
                            player.prevAudioTime = player.audio.currentTime;
                            player.isPlaying = false;
                            player.rafId = null;
                            ctx.updatePlayButtonUI();
                            updateMediaSessionState();
                            releaseScreenWakeLock();
                            return;
                        }
                    }
                    if (player.isPlaying && !document.hidden) {
                        player.rafId = requestAnimationFrame(tick);
                    } else {
                        player.rafId = null;
                    }
                    return;
                }

                // Lặp 1 câu (Shadowing)
                if (player.loopSegIdx >= 0 && segs[player.loopSegIdx]) {
                    const lSeg = segs[player.loopSegIdx];
                    const endLimit = lSeg.pauseEnd || lSeg.end;
                    if (t >= endLimit - 0.04) {
                        player.audio.currentTime = lSeg.start;
                        player.prevAudioTime = lSeg.start;
                    }
                }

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
                    ctx.updatePlayButtonUI();
                    ctx.updateStageAndTranscriptUI();
                    ctx.updateProgressBarUI();
                    return;
                }

                const changed = (foundIdx !== player.activeSegIdx) || (isPauseWin !== player.inPauseWindow);
                player.activeSegIdx = foundIdx;
                player.inPauseWindow = isPauseWin;
                player.pauseRemaining = remSec;

                if (changed) {
                    ctx.updateStageAndTranscriptUI();
                } else if (isPauseWin) {
                    ctx.updatePauseCountdownUI();
                }
                ctx.updateProgressBarUI();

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
                        ctx.updatePlayButtonUI();
                        startMp3SyncLoop();
                        requestScreenWakeLock();
                    } else {
                        ctx.updateProgressBarUI();
                    }
                } else if (player.isPlaying) {
                    requestScreenWakeLock();
                }
            }
        }

        // ==================== CHẾ ĐỘ PHÁT THỬ TTS ====================
        function playDrillTts(seg, allowLoop = true) {
            if (!seg || !('speechSynthesis' in window)) {
                if (typeof global.showToast === 'function') {
                    global.showToast('Trình duyệt không hỗ trợ đọc thử TTS.', 'warning');
                }
                return;
            }
            const token = ++player.ttsSessionToken;
            player.isPlaying = true;
            requestScreenWakeLock();
            ctx.updatePlayButtonUI();

            window.speechSynthesis.cancel();
            const utter = new SpeechSynthesisUtterance(seg.en);
            utter.lang = 'en-US';
            utter.rate = Math.max(0.7, Math.min(1.25, player.speed * 0.96));
            const picked = pickTtsVoice();
            if (picked) utter.voice = picked;

            utter.onend = () => {
                if (token !== player.ttsSessionToken) return;
                if (allowLoop && player.drillLoop && player.isPlaying && ctx.isDrillMode()) {
                    player.ttsTimer = setTimeout(() => {
                        if (token !== player.ttsSessionToken || !player.isPlaying || !player.drillLoop) return;
                        playDrillTts(seg, true);
                    }, 450);
                    return;
                }
                player.isPlaying = false;
                ctx.updatePlayButtonUI();
                releaseScreenWakeLock();
            };

            utter.onerror = () => {
                if (token !== player.ttsSessionToken) return;
                player.isPlaying = false;
                ctx.updatePlayButtonUI();
                releaseScreenWakeLock();
            };

            window.speechSynthesis.speak(utter);
        }

        function playTtsFromIndex(startIdx) {
            const segs = ctx.getSegments();
            if (startIdx >= segs.length) {
                const shouldLoop = Boolean(player.loopAll && player.activeStory);
                ctx.markCompleted(player.activeStory, true);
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
                global.showToast('Trình duyệt hiện tại chưa hỗ trợ giọng đọc tự động. Vui lòng thử lại trên Chrome/Safari hoặc đợi bản thu âm chuẩn của bài này nhé!', 'warning');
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

            ctx.updatePlayButtonUI();
            ctx.updateStageAndTranscriptUI();
            ctx.updateProgressBarUI();

            const seg = segs[startIdx];
            window.speechSynthesis.cancel();
            const utter = new SpeechSynthesisUtterance(seg.en);
            utter.lang = 'en-US';
            utter.rate = Math.max(0.7, Math.min(1.25, player.speed * 0.96));
            const picked = pickTtsVoice();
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
                        ctx.updatePlayButtonUI();
                        ctx.updateStageAndTranscriptUI();
                        return;
                    }

                    const pauseMs = Math.round(ctx.getEffectivePauseSec(seg) * 1000);
                    const startedAt = Date.now();
                    player.inPauseWindow = true;
                    player.pauseRemaining = pauseMs / 1000;
                    ctx.updateStageAndTranscriptUI();

                    if (player.ttsCountdownInterval) clearInterval(player.ttsCountdownInterval);
                    player.ttsCountdownInterval = setInterval(() => {
                        if (token !== player.ttsSessionToken) {
                            clearInterval(player.ttsCountdownInterval);
                            return;
                        }
                        const left = Math.max(0, (pauseMs - (Date.now() - startedAt)) / 1000);
                        player.pauseRemaining = left;
                        ctx.updatePauseCountdownUI();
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
                ctx.updatePlayButtonUI();
                releaseScreenWakeLock();
            };

            window.speechSynthesis.speak(utter);
        }

        // ==================== ĐIỀU KHIỂN PHÁT / TẠM DỪNG / TUA ====================
        function pausePlayback() {
            player.isPlaying = false;
            player.oneShotEnd = 0;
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
            ctx.updatePlayButtonUI();
            updateMediaSessionState();
            releaseScreenWakeLock();
        }

        function togglePlay() {
            if (ctx.isDrillMode()) {
                ctx.drills?.toggleDrillPlay();
                return;
            }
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
                ctx.updatePlayButtonUI();
                updateMediaSessionState();
                startMp3SyncLoop();
                if (p && typeof p.catch === 'function') {
                    p.catch((err) => {
                        if (player.audio !== audioRef) return;
                        if (err && err.name === 'AbortError') return;
                        player.engine = 'tts';
                        ctx.renderEngineBanner();
                        ctx.updateProgressBarUI();
                        playTtsFromIndex(Math.max(0, player.activeSegIdx));
                    });
                }
            } else {
                const startIdx = (player.activeSegIdx >= 0 && player.activeSegIdx < ctx.getSegments().length)
                    ? player.activeSegIdx
                    : 0;
                playTtsFromIndex(startIdx);
            }
        }

        function playDrillSentence() {
            const seg = ctx.getSegments()[player.drillIdx];
            if (!seg) return;

            if (player.engine === 'mp3' && player.audio) {
                const audioRef = player.audio;
                const startTime = Number(seg.start) || 0;
                player.oneShotEnd = 0;
                audioRef.loop = false;
                audioRef.playbackRate = player.speed;
                audioRef.currentTime = startTime;
                player.prevAudioTime = startTime;
                const p = audioRef.play();
                player.isPlaying = true;
                ctx.updatePlayButtonUI();
                updateMediaSessionState();
                startMp3SyncLoop();
                if (p && typeof p.catch === 'function') {
                    p.catch((err) => {
                        if (player.audio !== audioRef) return;
                        if (err && err.name === 'AbortError') return;
                        player.engine = 'tts';
                        ctx.renderEngineBanner();
                        playDrillTts(seg, true);
                    });
                }
            } else {
                playDrillTts(seg, true);
            }
        }

        // Phát 1 câu lẻ bất kỳ (dùng cho Tab 5 Tự kể lại hoặc plugin khác)
        function playSegmentOnce(seg, useCurrentMp3 = false) {
            if (!seg) return;
            pausePlayback();
            const hasSlice = useCurrentMp3 && player.engine === 'mp3' && player.audio && Number(seg.end) > Number(seg.start);
            if (hasSlice) {
                const audioRef = player.audio;
                const startTime = Number(seg.start) || 0;
                player.oneShotEnd = Number(seg.end);
                audioRef.loop = false;
                audioRef.playbackRate = player.speed;
                audioRef.currentTime = startTime;
                player.prevAudioTime = startTime;
                const p = audioRef.play();
                player.isPlaying = true;
                ctx.updatePlayButtonUI();
                updateMediaSessionState();
                startMp3SyncLoop();
                if (p && typeof p.catch === 'function') {
                    p.catch((err) => {
                        if (player.audio !== audioRef) return;
                        if (err && err.name === 'AbortError') return;
                        player.oneShotEnd = 0;
                        playDrillTts(seg, false);
                    });
                }
            } else {
                playDrillTts(seg, false);
            }
        }

        function continueAfterQuestion() {
            const segs = ctx.getSegments();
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
                ctx.updatePlayButtonUI();
                startMp3SyncLoop();
                if (p && typeof p.catch === 'function') p.catch(() => {});
            } else {
                playTtsFromIndex(qIdx + 1);
            }
        }

        function prevSegment() {
            if (ctx.isDrillMode()) {
                ctx.drills?.prevDrillSegment();
                return;
            }
            const segs = ctx.getSegments();
            if (!segs.length) return;
            const curIdx = ctx.getCurrentSegmentIndex();
            if (curIdx < 0) {
                jumpToSegment(0);
                return;
            }
            if (player.inPauseWindow || player.waitingAfterQuestion) {
                jumpToSegment(curIdx);
                return;
            }
            jumpToSegment(Math.max(0, curIdx - 1));
        }

        function nextSegment() {
            if (ctx.isDrillMode()) {
                ctx.drills?.nextDrillSegment();
                return;
            }
            const segs = ctx.getSegments();
            if (!segs.length) return;
            const curIdx = ctx.getCurrentSegmentIndex();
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
                player.inPauseWindow = false;
                player.pauseRemaining = 0;
                if (player.isPlaying && player.audio.paused) {
                    player.audio.playbackRate = player.speed;
                    const p = player.audio.play();
                    if (p && typeof p.catch === 'function') p.catch(() => {});
                }
                ctx.updateStageAndTranscriptUI();
                ctx.updateProgressBarUI();
                updateMediaSessionPositionState();
            } else {
                if (deltaSec < 0) prevSegment();
                else nextSegment();
            }
        }

        function seekByPercent(pct) {
            const segs = ctx.getSegments();
            if (player.engine === 'mp3' && player.audio && player.audio.duration) {
                const next = (Number(pct) / 100) * player.audio.duration;
                player.audio.currentTime = next;
                player.prevAudioTime = next;
                player.lastTriggeredPauseSeg = -1;
                player.waitingAfterQuestion = false;
                ctx.updateProgressBarUI();
                updateMediaSessionPositionState();
            } else if (segs.length > 0) {
                const idx = Math.min(segs.length - 1, Math.floor((Number(pct) / 100) * segs.length));
                playTtsFromIndex(idx);
            }
        }

        function jumpToSegment(idx) {
            const segs = ctx.getSegments();
            const seg = segs[idx];
            if (!seg) return;

            if (player.loopSegIdx >= 0 && player.loopSegIdx !== idx) {
                player.loopSegIdx = -1;
                ctx.renderTranscriptList();
            }

            player.waitingAfterQuestion = false;
            player.inPauseWindow = false;
            player.pauseRemaining = 0;
            player.lastTriggeredPauseSeg = -1;
            player.oneShotEnd = 0;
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
                ctx.updatePlayButtonUI();
                ctx.updateStageAndTranscriptUI();
                ctx.updateProgressBarUI();
                updateMediaSessionPositionState();
                startMp3SyncLoop();
                if (p && typeof p.catch === 'function') {
                    p.catch((err) => {
                        if (player.audio !== audioRef) return;
                        if (err && err.name === 'AbortError') return;
                        player.engine = 'tts';
                        ctx.renderEngineBanner();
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
                ctx.renderTranscriptList();
            }
            if (player.audio && !ctx.isDrillMode() && !ctx.isPluginMode()) {
                player.audio.loop = Boolean(player.loopAll);
            }
            ctx.renderLoopAllButton();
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
                    ctx.renderLoopAllButton();
                }
                player.loopSegIdx = idx;
                jumpToSegment(idx);
                if (typeof global.showToast === 'function') global.showToast('🔁 Đang lặp lại câu này để bạn luyện Shadowing!', 'info');
            }
            ctx.renderTranscriptList();
        }

        return {
            initAudioForCurrentMode,
            stopAllPlayback,
            destroyAudio,
            pausePlayback,
            togglePlay,
            playDrillSentence,
            playSegmentOnce,
            continueAfterQuestion,
            prevSegment,
            nextSegment,
            seekRelative,
            seekByPercent,
            jumpToSegment,
            toggleLoopAll,
            toggleLoopSegment,
            speakSingleWord,
            handleVisibilityChange,
            updateMediaSessionPositionState
        };
    }

    global._VA_MS_AUDIO = { create: createAudioEngine };
})(window);