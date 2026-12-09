/**
 * LÕI THU ÂM 1 LUỒNG & CHẤM GIỌNG NÓI WHISPER AI (js/stt_engine.js)
 * Dùng chung cho: Sơ đồ học, Mini-Story (Tự kể lại) và 1000 từ cốt lõi.
 * - Chỉ mở duy nhất 1 luồng MediaRecorder → triệt tiêu lỗi xung đột micro trên iOS Safari / PWA.
 * - Tự chọn định dạng audio/mp4 (iOS) hoặc audio/webm;codecs=opus (Android/PC).
 * - Gửi bản thu lên Cloudflare Workers AI (stt.vietanhmaster.com) có link dự phòng.
 */
(function (global) {
    const PRIMARY_URL = 'https://stt.vietanhmaster.com';
    const BACKUP_URL = 'https://vietanh-stt.trandangvietkm.workers.dev';

    let activeSession = null;

    function isIOS() {
        return /iPad|iPhone|iPod/.test(navigator.userAgent) ||
            (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    }

    function isSupported() {
        return Boolean(
            navigator.mediaDevices &&
            typeof navigator.mediaDevices.getUserMedia === 'function' &&
            typeof global.MediaRecorder !== 'undefined'
        );
    }

    function stopPageAudio() {
        try { if (global.speechSynthesis) global.speechSynthesis.cancel(); } catch (e) {}
        try {
            document.querySelectorAll('audio').forEach((a) => {
                try { a.pause(); } catch (e) {}
            });
        } catch (e) {}
    }

    function pickMimeType() {
        const list = isIOS()
            ? ['audio/mp4', 'audio/mp4;codecs=mp4a.40.2', 'audio/webm;codecs=opus', 'audio/webm']
            : ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'];
        if (typeof MediaRecorder.isTypeSupported !== 'function') return '';
        return list.find((t) => MediaRecorder.isTypeSupported(t)) || '';
    }

    function buildRecorder(stream, mimeType, audioBitsPerSecond) {
        if (mimeType && audioBitsPerSecond) {
            try { return new MediaRecorder(stream, { mimeType, audioBitsPerSecond }); } catch (e) {}
        }
        if (mimeType) {
            try { return new MediaRecorder(stream, { mimeType }); } catch (e) {}
        }
        if (audioBitsPerSecond) {
            try { return new MediaRecorder(stream, { audioBitsPerSecond }); } catch (e) {}
        }
        return new MediaRecorder(stream);
    }

    async function postToWorker(url, blob, signal) {
        const res = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': blob.type || 'application/octet-stream' },
            body: blob,
            signal
        });
        let data = null;
        try { data = await res.json(); } catch (e) {}
        if (!res.ok || !data || !data.ok) {
            const err = new Error((data && data.error) ? data.error : `HTTP ${res.status}`);
            err.status = res.status;
            throw err;
        }
        return String(data.text || '').trim();
    }

    async function transcribeBlob(blob, options = {}) {
        const timeoutMs = Number(options.timeoutMs) || 20000;
        const controller = options.controller || new AbortController();
        const timer = setTimeout(() => {
            try { controller.abort(); } catch (e) {}
        }, timeoutMs);

        try {
            try {
                return await postToWorker(PRIMARY_URL, blob, controller.signal);
            } catch (primaryErr) {
                if (!primaryErr.status && primaryErr.name !== 'AbortError') {
                    return await postToWorker(BACKUP_URL, blob, controller.signal);
                }
                throw primaryErr;
            }
        } finally {
            clearTimeout(timer);
        }
    }

    function formatSttError(err) {
        if (err && err.name === 'AbortError') {
            return 'Kết nối tới máy chủ chấm phát âm quá lâu. Hãy kiểm tra mạng và thử lại nhé!';
        }
        if (!navigator.onLine) {
            return 'Thiết bị đang ngoại tuyến (Offline). Bạn vẫn nghe lại được bản ghi; hãy bật mạng để AI chấm điểm.';
        }
        if (err && err.status === 413) {
            return 'Bản thu vượt quá dung lượng cho phép của máy chủ. Hãy thử thu ngắn gọn hơn nhé!';
        }
        return 'Hệ thống AI chấm phát âm đang bận tạm thời. Bạn hãy thử lại sau vài giây nhé!';
    }

    function stopActiveSession(cancel = false) {
        if (!activeSession) return;
        const s = activeSession;
        if (cancel) s.cancel();
        else s.stop();
    }

    function createSession(options = {}) {
        const cfg = {
            maxDurationMs: Number(options.maxDurationMs) || 18000,
            maxBytes: Number(options.maxBytes) || 1_450_000,
            autoStopSilence: options.autoStopSilence !== false,
            silenceMs: Number(options.silenceMs) || 2200,
            audioBitsPerSecond: Number(options.audioBitsPerSecond) || 0,
            autoTranscribe: options.autoTranscribe !== false,
            timeoutMs: Number(options.timeoutMs) || 20000,
            onStart: options.onStart || null,
            onTick: options.onTick || null,
            onRecorded: options.onRecorded || null,
            onTranscribing: options.onTranscribing || null,
            onResult: options.onResult || null,
            onError: options.onError || null,
            onEnd: options.onEnd || null
        };

        let isRecording = false;
        let isAnalyzing = false;
        let cancelled = false;
        let stream = null;
        let recorder = null;
        let chunks = [];
        let tickTimer = null;
        let maxTimer = null;
        let audioCtx = null;
        let vadRaf = null;
        let fetchController = null;
        let startedAt = 0;

        function clearTimers() {
            if (tickTimer) { clearInterval(tickTimer); tickTimer = null; }
            if (maxTimer) { clearTimeout(maxTimer); maxTimer = null; }
            if (vadRaf) { cancelAnimationFrame(vadRaf); vadRaf = null; }
            if (audioCtx) {
                const ctx = audioCtx;
                audioCtx = null;
                try { ctx.close(); } catch (e) {}
            }
        }

        function releaseStream() {
            if (stream) {
                try { stream.getTracks().forEach((t) => t.stop()); } catch (e) {}
                stream = null;
            }
        }

        function startVad(mediaStream) {
            if (!cfg.autoStopSilence) return;
            try {
                const AudioCtx = global.AudioContext || global.webkitAudioContext;
                if (!AudioCtx) return;
                const ctx = new AudioCtx();
                audioCtx = ctx;
                if (ctx.state === 'suspended') ctx.resume().catch(() => {});

                const src = ctx.createMediaStreamSource(mediaStream);
                const analyser = ctx.createAnalyser();
                analyser.fftSize = 1024;
                src.connect(analyser);

                const buf = new Uint8Array(analyser.fftSize);
                let speechFrames = 0;
                let hasSpoken = false;
                let silenceStart = 0;

                const tick = () => {
                    if (!isRecording || cancelled) return;
                    analyser.getByteTimeDomainData(buf);
                    let sum = 0;
                    for (let i = 0; i < buf.length; i++) {
                        const v = (buf[i] - 128) / 128;
                        sum += v * v;
                    }
                    const rms = Math.sqrt(sum / buf.length);
                    const now = Date.now();

                    if (now - startedAt > 600) {
                        if (rms > 0.022) {
                            speechFrames++;
                            if (speechFrames >= 8) hasSpoken = true;
                            silenceStart = 0;
                        } else if (hasSpoken && rms < 0.013) {
                            if (!silenceStart) silenceStart = now;
                            if (now - silenceStart >= cfg.silenceMs) {
                                session.stop();
                                return;
                            }
                        }
                    }
                    vadRaf = requestAnimationFrame(tick);
                };
                vadRaf = requestAnimationFrame(tick);
            } catch (e) {}
        }

        const session = {
            async start() {
                if (activeSession && activeSession !== session) {
                    activeSession.cancel();
                }
                activeSession = session;
                cancelled = false;

                if (window.location.protocol === 'file:') {
                    cfg.onError && cfg.onError('Đang mở qua file:// — hãy chạy bằng http://localhost hoặc HTTPS để trình duyệt cấp quyền Micro.');
                    cfg.onEnd && cfg.onEnd();
                    return false;
                }
                if (!isSupported()) {
                    cfg.onError && cfg.onError('Trình duyệt hiện tại chưa hỗ trợ ghi âm (MediaRecorder). Hãy dùng Safari mới nhất hoặc Chrome.');
                    cfg.onEnd && cfg.onEnd();
                    return false;
                }

                stopPageAudio();

                try {
                    try {
                        stream = await navigator.mediaDevices.getUserMedia({
                            audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
                        });
                    } catch (cErr) {
                        if (cErr && (cErr.name === 'OverconstrainedError' || cErr.name === 'TypeError')) {
                            stream = await navigator.mediaDevices.getUserMedia({ audio: true });
                        } else {
                            throw cErr;
                        }
                    }
                } catch (err) {
                    if (cancelled) return false;
                    const name = err?.name || '';
                    let msg = 'Không thể mở Micro lúc này. Hãy thử bấm lại nhé!';
                    if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
                        msg = 'Ứng dụng chưa được cấp quyền Micro. Hãy vào Cài đặt Safari/Trình duyệt → Micro → Cho phép.';
                    } else if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
                        msg = 'Không tìm thấy Micro trên thiết bị.';
                    }
                    cfg.onError && cfg.onError(msg, err);
                    cfg.onEnd && cfg.onEnd();
                    return false;
                }

                if (cancelled) {
                    releaseStream();
                    return false;
                }

                chunks = [];
                const pickedMime = pickMimeType();
                recorder = buildRecorder(stream, pickedMime, cfg.audioBitsPerSecond);

                recorder.ondataavailable = (ev) => {
                    if (ev.data && ev.data.size > 0) chunks.push(ev.data);
                };

                recorder.onerror = (ev) => {
                    if (cancelled) return;
                    clearTimers();
                    releaseStream();
                    isRecording = false;
                    cfg.onError && cfg.onError('Có lỗi nhỏ trong lúc thu âm. Hãy bấm thử lại nhé!', ev);
                    cfg.onEnd && cfg.onEnd();
                };

                recorder.onstop = async () => {
                    clearTimers();
                    releaseStream();
                    isRecording = false;
                    const durationSec = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
                    const finalMime = (recorder && recorder.mimeType) || pickedMime || (isIOS() ? 'audio/mp4' : 'audio/webm');
                    recorder = null;

                    if (cancelled) return;

                    const blob = new Blob(chunks, { type: finalMime });
                    if (!blob || blob.size < 500) {
                        cfg.onError && cfg.onError('Đoạn thu âm quá ngắn — hãy đọc to rõ rồi mới bấm dừng nhé!');
                        cfg.onEnd && cfg.onEnd();
                        return;
                    }

                    const url = URL.createObjectURL(blob);
                    const payload = { blob, url, mime: finalMime, durationSec };
                    cfg.onRecorded && cfg.onRecorded(payload);

                    if (!cfg.autoTranscribe) {
                        cfg.onEnd && cfg.onEnd();
                        return;
                    }

                    if (blob.size > cfg.maxBytes) {
                        cfg.onError && cfg.onError('Bản thu vượt quá dung lượng tối đa cho phép. Bạn vẫn nghe lại được bản ghi vừa thu; hãy thử nói ngắn gọn hơn để AI chấm nhé!');
                        cfg.onEnd && cfg.onEnd();
                        return;
                    }

                    isAnalyzing = true;
                    fetchController = new AbortController();
                    cfg.onTranscribing && cfg.onTranscribing(payload);

                    try {
                        const text = await transcribeBlob(blob, {
                            timeoutMs: cfg.timeoutMs,
                            controller: fetchController
                        });
                        if (cancelled) return;
                        cfg.onResult && cfg.onResult({ ...payload, text });
                    } catch (err) {
                        if (cancelled) return;
                        cfg.onError && cfg.onError(formatSttError(err), err);
                    } finally {
                        isAnalyzing = false;
                        fetchController = null;
                        if (!cancelled) cfg.onEnd && cfg.onEnd();
                    }
                };

                try {
                    startedAt = Date.now();
                    isRecording = true;
                    recorder.start(); // Không truyền timeslice để iOS Safari xuất file MP4 liền mạch
                    cfg.onStart && cfg.onStart();

                    let elapsed = 0;
                    tickTimer = setInterval(() => {
                        if (!isRecording || cancelled) return;
                        elapsed++;
                        cfg.onTick && cfg.onTick(elapsed);
                    }, 1000);

                    maxTimer = setTimeout(() => {
                        if (isRecording && !cancelled) session.stop();
                    }, cfg.maxDurationMs);

                    startVad(stream);
                    return true;
                } catch (e) {
                    clearTimers();
                    releaseStream();
                    isRecording = false;
                    cfg.onError && cfg.onError('Không khởi động được bộ ghi âm. Hãy thử lại nhé!', e);
                    cfg.onEnd && cfg.onEnd();
                    return false;
                }
            },

            stop() {
                clearTimers();
                if (recorder && recorder.state !== 'inactive') {
                    try { recorder.stop(); } catch (e) { releaseStream(); isRecording = false; }
                } else {
                    releaseStream();
                    isRecording = false;
                }
            },

            cancel() {
                cancelled = true;
                clearTimers();
                if (fetchController) {
                    try { fetchController.abort(); } catch (e) {}
                    fetchController = null;
                }
                if (recorder && recorder.state !== 'inactive') {
                    try { recorder.stop(); } catch (e) {}
                }
                releaseStream();
                isRecording = false;
                isAnalyzing = false;
                if (activeSession === session) activeSession = null;
            },

            isRecording: () => isRecording,
            isAnalyzing: () => isAnalyzing
        };

        return session;
    }

    global.VA_STT = {
        PRIMARY_URL,
        BACKUP_URL,
        isIOS,
        isSupported,
        stopPageAudio,
        transcribeBlob,
        createSession,
        stopActiveSession
    };
})(window);