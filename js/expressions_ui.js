/**
 * UI HUB & SUBPAGES: DIỄN ĐẠT TỰ NHIÊN (js/expressions_ui.js)
 * - Gắn trực tiếp vào #view-natural-expr mà KHÔNG sửa code trong js/natural_expr_module.js
 * - Bố cục 3 thẻ (pin) xếp dọc mỗi hàng 1 thẻ:
 *     1) Việt -> Anh & AI chấm câu (mở nguyên #va-natural-expr-root kèm thanh Quay lại)
 *     2) 300 Collocations hay nhầm (Thẻ so sánh ❌/✅ + Luyện bẫy sai 10 câu + Nghe nối tiếp)
 *     3) 100 Cụm dẫn chuyện & Phản xạ (Phân loại tình huống/sắc thái + Nghe nối tiếp)
 * - Tự dùng file MP3 (ElevenLabs) khi item.audioReady === true, tự dự phòng speakText() nếu chưa xuất MP3.
 */
(function (global) {
    if (global.__VA_EXPRESSIONS_UI_LOADED__) return;
    global.__VA_EXPRESSIONS_UI_LOADED__ = true;

    const SPEED_STEPS = [0.85, 1.0, 1.15];
    const R2_AUDIO_BASE = 'https://audio.vietanhmaster.com';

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

    const audio = new Audio();
    audio.preload = 'auto';

    const ui = {
        activeView: 'hub', // 'hub' | 'ai' | 'collocation' | 'chunk'
        subMode: 'cards',  // 'cards' | 'quiz'
        group: 'all',
        level: 'all',
        status: 'all',
        query: '',
        quiz: null,
        showQuizVi: false,
        // Trạng thái nghe nối tiếp / phát thẻ
        playingItemId: null,
        playlistActive: false,
        playlistIds: [],
        playlistIdx: 0,
        playlistLoop: true,
        speed: 1.0,
        ttsTimerId: null
    };

    function eng() {
        return global.VA_EXPRESSIONS_ENGINE;
    }

    function esc(s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function notify(msg, type = 'info') {
        if (typeof global.showToast === 'function') {
            global.showToast(msg, type);
        }
    }

    // ==================== ĐẢM BẢO CÁC CONTAINER TRONG #view-natural-expr ====================
    function ensureContainers() {
        const view = document.getElementById('view-natural-expr');
        const aiRoot = document.getElementById('va-natural-expr-root');
        if (!view || !aiRoot) return null;

        let hubEl = document.getElementById('va-expr-hub-view');
        if (!hubEl) {
            hubEl = document.createElement('div');
            hubEl.id = 'va-expr-hub-view';
            hubEl.className = 'space-y-5';
            view.insertBefore(hubEl, aiRoot);
        }

        let aiBackEl = document.getElementById('va-expr-ai-backbar');
        if (!aiBackEl) {
            aiBackEl = document.createElement('div');
            aiBackEl.id = 'va-expr-ai-backbar';
            aiBackEl.className = 'hidden';
            aiBackEl.innerHTML = buildBackBarHtml(
                'Việt → Anh & AI chấm câu',
                'Viết ý tiếng Việt, thử tự dịch rồi đối chiếu cách nói bản xứ'
            );
            view.insertBefore(aiBackEl, aiRoot);
        }

        let subEl = document.getElementById('va-expr-subpage-view');
        if (!subEl) {
            subEl = document.createElement('div');
            subEl.id = 'va-expr-subpage-view';
            subEl.className = 'hidden space-y-5';
            view.appendChild(subEl);
        }

        return { view, aiRoot, hubEl, aiBackEl, subEl };
    }

    function buildBackBarHtml(title, subtitle) {
        return `
            <div class="flex items-center justify-between gap-3 bg-white rounded-2xl border border-slate-200/90 px-3.5 py-2.5 shadow-2xs">
                <button type="button" onclick="window.VA_EXPRESSIONS_HUB.backToHub()"
                    class="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 text-xs sm:text-sm font-extrabold transition-all cursor-pointer shrink-0">
                    <i class="fa-solid fa-arrow-left text-xs"></i>
                    <span>Quay lại Diễn đạt tự nhiên</span>
                </button>
                <div class="text-right min-w-0 hidden sm:block">
                    <p class="text-xs font-extrabold text-slate-800 truncate">${esc(title)}</p>
                    ${subtitle ? `<p class="text-[11px] text-slate-400 truncate">${esc(subtitle)}</p>` : ''}
                </div>
            </div>
        `;
    }

    // ==================== HỆ THỐNG PHÁT AUDIO (MP3 + DỰ PHÒNG TTS) ====================
    function stopAllAudio() {
        if (ui.ttsTimerId) {
            clearTimeout(ui.ttsTimerId);
            ui.ttsTimerId = null;
        }
        try {
            if (!audio.paused) audio.pause();
            audio.currentTime = 0;
        } catch (_) {}
        try {
            if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        } catch (_) {}
        ui.playingItemId = null;
        ui.playlistActive = false;
        syncPlayingCardStyles();
        renderPlaylistBar();
    }

    function updateMediaSession(item) {
        if (!('mediaSession' in navigator) || !item) return;
        try {
            const label = item.kind === 'chunk' ? '100 Cụm phản xạ' : '300 Collocations hay nhầm';
            navigator.mediaSession.metadata = new MediaMetadata({
                title: item.phrase,
                artist: `ViệtAnh Master • ${label}`,
                album: item.vi || ''
            });
            navigator.mediaSession.setActionHandler('play', () => {
                if (ui.playlistActive && audio.src) audio.play().catch(() => {});
            });
            navigator.mediaSession.setActionHandler('pause', () => stopAllAudio());
            navigator.mediaSession.setActionHandler('nexttrack', () => playlistStep(1));
            navigator.mediaSession.setActionHandler('previoustrack', () => playlistStep(-1));
        } catch (_) {}
    }

    function speakTextFallback(text, onDone) {
        const clean = String(text || '').trim();
        if (!clean) {
            if (onDone) onDone();
            return;
        }
        if ('speechSynthesis' in window) {
            try {
                window.speechSynthesis.cancel();
                const u = new SpeechSynthesisUtterance(clean);
                u.lang = 'en-US';
                u.rate = Math.max(0.75, Math.min(1.2, ui.speed * 0.92));
                u.onend = () => { if (onDone) onDone(); };
                u.onerror = () => { if (onDone) onDone(); };
                window.speechSynthesis.speak(u);
                return;
            } catch (_) {}
        }
        if (typeof global.speakText === 'function') {
            global.speakText(clean, null, ui.speed * 0.9, { forceTTS: true });
        }
        if (onDone) ui.ttsTimerId = setTimeout(onDone, 2800);
    }

    function playItemById(itemId, fromPlaylist = false) {
        const item = (global.VA_EXPRESSION_BY_ID || {})[itemId];
        if (!item) return;

        if (!fromPlaylist) {
            if (ui.playingItemId === itemId && !ui.playlistActive) {
                stopAllAudio();
                return;
            }
            if (ui.ttsTimerId) clearTimeout(ui.ttsTimerId);
            ui.playlistActive = false;
        }

        ui.playingItemId = itemId;
        syncPlayingCardStyles();
        renderPlaylistBar();
        updateMediaSession(item);

        const onFinished = () => {
            if (ui.playlistActive) {
                ui.ttsTimerId = setTimeout(() => playlistStep(1, true), 650);
            } else {
                ui.playingItemId = null;
                syncPlayingCardStyles();
                renderPlaylistBar();
            }
        };

    if (item.audioReady && item.audio) {
            try {
                if ('speechSynthesis' in window && window.speechSynthesis.speaking) {
                    window.speechSynthesis.cancel();
                }
            } catch (_) {}

            let fellBack = false;
            const triggerFallback = () => {
                if (fellBack || ui.playingItemId !== item.id) return;
                fellBack = true;
                playItemViaTTS(item, onFinished);
            };

            audio.onended = onFinished;
            audio.onerror = triggerFallback;
            audio.src = resolveAudioUrl(item.audio);
            audio.playbackRate = ui.speed;
            audio.load();
            const p = audio.play();
            if (p && typeof p.catch === 'function') {
                p.catch(triggerFallback);
            }
        } else {
            playItemViaTTS(item, onFinished);
        }
        }     

    function playItemViaTTS(item, onFinished) {
        speakTextFallback(item.phrase, () => {
            if (ui.playingItemId !== item.id) return;
            if (item.exampleEn) {
                ui.ttsTimerId = setTimeout(() => {
                    if (ui.playingItemId !== item.id) return;
                    speakTextFallback(item.exampleEn, onFinished);
                }, 650);
            } else if (onFinished) {
                onFinished();
            }
        });
    }

    function startOrTogglePlaylist() {
        if (ui.playlistActive) {
            stopAllAudio();
            return;
        }
        const filtered = getCurrentFilteredItems();
        if (!filtered.length) {
            notify('Chưa có cụm nào trong bộ lọc hiện tại để phát.', 'warning');
            return;
        }
        ui.playlistIds = filtered.map((x) => x.id);
        ui.playlistIdx = 0;
        ui.playlistActive = true;
        playItemById(ui.playlistIds[0], true);
        scrollCardIntoView(ui.playlistIds[0]);
    }

    function playlistStep(delta, fromAutoEnd = false) {
        if (!ui.playlistActive || !ui.playlistIds.length) return;
        let nextIdx = ui.playlistIdx + delta;
        if (nextIdx >= ui.playlistIds.length) {
            if (ui.playlistLoop) {
                nextIdx = 0;
            } else {
                stopAllAudio();
                if (fromAutoEnd) notify('Đã phát hết danh sách cụm đang lọc!', 'success');
                return;
            }
        } else if (nextIdx < 0) {
            nextIdx = ui.playlistLoop ? ui.playlistIds.length - 1 : 0;
        }
        ui.playlistIdx = nextIdx;
        const targetId = ui.playlistIds[nextIdx];
        playItemById(targetId, true);
        scrollCardIntoView(targetId);
    }

    function cycleSpeed() {
        const idx = SPEED_STEPS.indexOf(ui.speed);
        ui.speed = SPEED_STEPS[(idx + 1) % SPEED_STEPS.length];
        try { audio.playbackRate = ui.speed; } catch (_) {}
        renderPlaylistBar();
    }

    function scrollCardIntoView(itemId) {
        const el = document.querySelector(`[data-expr-card-id="${itemId}"]`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function syncPlayingCardStyles() {
        document.querySelectorAll('[data-expr-card-id]').forEach((card) => {
            const id = card.getAttribute('data-expr-card-id');
            const active = id === ui.playingItemId;
            card.classList.toggle('ring-2', active);
            card.classList.toggle('ring-indigo-500', active);
            card.classList.toggle('bg-indigo-50/35', active);

            const btn = card.querySelector('.va-expr-play-btn');
            if (btn) {
                btn.innerHTML = active
                    ? '<i class="fa-solid fa-stop text-xs"></i>'
                    : '<i class="fa-solid fa-volume-high text-xs"></i>';
            }
        });
    }

    function renderPlaylistBar() {
        const host = document.getElementById('va-expr-playlist-bar');
        if (!host) return;

        if (!ui.playlistActive || !ui.playlistIds.length) {
            host.classList.add('hidden');
            host.innerHTML = '';
            const triggerBtn = document.getElementById('va-expr-play-all-btn');
            if (triggerBtn) {
                triggerBtn.innerHTML = '<i class="fa-solid fa-headphones text-xs"></i><span>Nghe nối tiếp</span>';
            }
            return;
        }

        const item = (global.VA_EXPRESSION_BY_ID || {})[ui.playlistIds[ui.playlistIdx]];
        if (!item) return;

        host.classList.remove('hidden');
        host.innerHTML = `
            <div class="rounded-2xl bg-gradient-to-r from-indigo-900 via-indigo-800 to-violet-800 text-white px-4 py-3 shadow-md flex flex-wrap items-center justify-between gap-3">
                <div class="min-w-0 flex-1">
                    <div class="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider text-indigo-200">
                        <span class="inline-flex items-center gap-1"><i class="fa-solid fa-volume-high animate-pulse"></i> Đang phát nối tiếp ${ui.playlistIdx + 1}/${ui.playlistIds.length}</span>
                        <span>•</span>
                        <span>${item.audioReady ? 'MP3 ElevenLabs' : 'Giọng đọc nhanh TTS'}</span>
                    </div>
                    <p class="text-sm sm:text-base font-extrabold truncate mt-0.5">${esc(item.phrase)} <span class="font-normal text-indigo-200 text-xs">— ${esc(item.vi)}</span></p>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                    <button type="button" onclick="window.VA_EXPRESSIONS_HUB.playlistStep(-1)"
                        class="w-8 h-8 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer" title="Cụm trước">
                        <i class="fa-solid fa-backward-step text-xs"></i>
                    </button>
                    <button type="button" onclick="window.VA_EXPRESSIONS_HUB.stopAllAudio()"
                        class="w-9 h-9 rounded-xl bg-white text-indigo-800 hover:bg-indigo-50 flex items-center justify-center shadow-xs cursor-pointer" title="Dừng phát">
                        <i class="fa-solid fa-stop text-xs"></i>
                    </button>
                    <button type="button" onclick="window.VA_EXPRESSIONS_HUB.playlistStep(1)"
                        class="w-8 h-8 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer" title="Cụm tiếp theo">
                        <i class="fa-solid fa-forward-step text-xs"></i>
                    </button>
                    <button type="button" onclick="window.VA_EXPRESSIONS_HUB.cycleSpeed()"
                        class="px-2.5 h-8 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-extrabold cursor-pointer" title="Đổi tốc độ">
                        ${ui.speed}x
                    </button>
                </div>
            </div>
        `;

        const triggerBtn = document.getElementById('va-expr-play-all-btn');
        if (triggerBtn) {
            triggerBtn.innerHTML = '<i class="fa-solid fa-stop text-xs"></i><span>Dừng nghe</span>';
        }
    }

    // ==================== ĐIỀU HƯỚNG GIỮA HUB 3 PIN VÀ 3 TRANG CON ====================
    function openSubpage(target) {
        stopAllAudio();
        ui.activeView = target;
        ui.subMode = 'cards';
        ui.group = 'all';
        ui.level = 'all';
        ui.status = 'all';
        ui.query = '';
        ui.quiz = null;
        renderCurrentView();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function backToHub() {
        stopAllAudio();
        ui.activeView = 'hub';
        ui.quiz = null;
        renderCurrentView();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function renderCurrentView() {
        const els = ensureContainers();
        if (!els) return;

        const { hubEl, aiBackEl, aiRoot, subEl } = els;

        hubEl.classList.toggle('hidden', ui.activeView !== 'hub');
        aiBackEl.classList.toggle('hidden', ui.activeView !== 'ai');
        aiRoot.classList.toggle('hidden', ui.activeView !== 'ai');
        subEl.classList.toggle('hidden', ui.activeView !== 'collocation' && ui.activeView !== 'chunk');

        if (ui.activeView === 'hub') {
            renderHub(hubEl);
        } else if (ui.activeView === 'ai') {
            if (global.VA_NATURAL_EXPR && typeof global.VA_NATURAL_EXPR.renderPage === 'function') {
                global.VA_NATURAL_EXPR.renderPage();
            }
        } else {
            renderSubpage(subEl);
        }
    }

    // ==================== RENDER MÀN NGOÀI: 3 PIN XẾP DỌC (MỖI HÀNG 1 PIN) ====================
    function renderHub(container) {
        const E = eng();
        if (!E) return;

        const stats = E.getStats();
        const aiSummary = E.getAiHistorySummary();

        const colPct = stats.collocation.loaded > 0
            ? Math.round((stats.collocation.mastered / stats.collocation.loaded) * 100)
            : 0;
        const chkPct = stats.chunk.loaded > 0
            ? Math.round((stats.chunk.mastered / stats.chunk.loaded) * 100)
            : 0;

        container.innerHTML = `
            <!-- Banner tổng quan Diễn đạt tự nhiên -->
            <div class="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-800 to-sky-800 p-5 sm:p-6 text-white shadow-md">
                <div class="space-y-2 max-w-2xl">
                    <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 border border-white/25 text-[11px] font-extrabold uppercase tracking-wider text-sky-100">
                        <i class="fa-solid fa-comments text-amber-300"></i> Không gian Diễn Đạt Tự Nhiên
                    </span>
                    <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight">Nói tiếng Anh mượt như bản xứ</h2>
                    <p class="text-xs sm:text-sm text-indigo-100/90 leading-relaxed">
                        Chọn 1 trong 3 khu vực luyện tập bên dưới: tự dịch ý Việt–Anh có AI chấm câu, sửa triệt để các cặp từ hay ghép nhầm, hoặc bỏ túi cụm mở lời – phản xạ giao tiếp.
                    </p>
                </div>
            </div>

            <!-- 3 PIN XẾP DỌC (MỖI PIN 1 HÀNG) -->
            <div class="space-y-3.5">

                <!-- PIN 1: Việt -> Anh & AI chấm câu (giữ nguyên tính năng cũ) -->
                <button type="button" onclick="window.VA_EXPRESSIONS_HUB.openSubpage('ai')"
                    class="w-full text-left group rounded-3xl bg-white hover:bg-indigo-50/40 border-2 border-slate-200/90 hover:border-indigo-300 p-4 sm:p-5 shadow-2xs hover:shadow-md transition-all cursor-pointer">
                    <div class="flex items-center justify-between gap-4">
                        <div class="flex items-start sm:items-center gap-4 min-w-0">
                            <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-600 text-white flex items-center justify-center text-xl shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                                <i class="fa-solid fa-wand-magic-sparkles"></i>
                            </div>
                            <div class="min-w-0 space-y-1">
                                <div class="flex items-center gap-2 flex-wrap">
                                    <span class="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 text-[10px] font-extrabold uppercase tracking-wide">Mục 1 • Gemini AI</span>
                                    <span class="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold">
                                        ${aiSummary.total} câu đã luyện${aiSummary.saved ? ` • ★ ${aiSummary.saved} đã ghim` : ''}
                                    </span>
                                </div>
                                <h3 class="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-indigo-700 transition-colors">
                                    Việt → Anh Tự Nhiên &amp; AI Chấm Câu
                                </h3>
                                <p class="text-xs sm:text-sm text-slate-500 leading-relaxed">
                                    Gõ ý tiếng Việt bạn muốn nói, thử tự dịch trước rồi nhận gợi ý câu đơn giản A1–A2, câu bản xứ và bóc tách Collocations lưu SRS.
                                </p>
                            </div>
                        </div>
                        <div class="w-10 h-10 rounded-full bg-indigo-50 group-hover:bg-indigo-600 text-indigo-600 group-hover:text-white flex items-center justify-center shrink-0 transition-all">
                            <i class="fa-solid fa-chevron-right text-sm"></i>
                        </div>
                    </div>
                </button>

                <!-- PIN 2: 300 Collocations hay nhầm -->
                <button type="button" onclick="window.VA_EXPRESSIONS_HUB.openSubpage('collocation')"
                    class="w-full text-left group rounded-3xl bg-white hover:bg-emerald-50/35 border-2 border-slate-200/90 hover:border-emerald-300 p-4 sm:p-5 shadow-2xs hover:shadow-md transition-all cursor-pointer">
                    <div class="flex items-center justify-between gap-4">
                        <div class="flex items-start sm:items-center gap-4 min-w-0 flex-1">
                            <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center text-xl shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                                <i class="fa-solid fa-scale-balanced"></i>
                            </div>
                            <div class="min-w-0 flex-1 space-y-1.5">
                                <div class="flex items-center gap-2 flex-wrap">
                                    <span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold uppercase tracking-wide">Mục 2 • Sarah Eve</span>
                                    <span class="px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[10px] font-bold">❌ Sai → ✅ Chuẩn</span>
                                    <span class="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-extrabold">
                                        Đã nạp ${stats.collocation.loaded}/${stats.collocation.target} cụm
                                    </span>
                                </div>
                                <h3 class="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-emerald-700 transition-colors">
                                    300 Collocations Cố Định Hay Nhầm
                                </h3>
                                <p class="text-xs sm:text-sm text-slate-500 leading-relaxed">
                                    Xóa triệt để thói quen dịch từng chữ (<em>make a mistake, do homework, heavy rain, strong coffee...</em>) kèm luyện bẫy sai 10 câu và nghe nối tiếp.
                                </p>
                                <div class="flex items-center gap-2.5 pt-0.5 max-w-md">
                                    <div class="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                                        <div class="h-full bg-emerald-500 rounded-full transition-all" style="width: ${colPct}%"></div>
                                    </div>
                                    <span class="text-[11px] font-extrabold text-emerald-700 shrink-0">Đã thuộc ${stats.collocation.mastered}/${stats.collocation.loaded}</span>
                                </div>
                            </div>
                        </div>
                        <div class="w-10 h-10 rounded-full bg-emerald-50 group-hover:bg-emerald-600 text-emerald-600 group-hover:text-white flex items-center justify-center shrink-0 transition-all">
                            <i class="fa-solid fa-chevron-right text-sm"></i>
                        </div>
                    </div>
                </button>

                <!-- PIN 3: 100 Cụm dẫn chuyện & Phản xạ giao tiếp -->
                <button type="button" onclick="window.VA_EXPRESSIONS_HUB.openSubpage('chunk')"
                    class="w-full text-left group rounded-3xl bg-white hover:bg-violet-50/35 border-2 border-slate-200/90 hover:border-violet-300 p-4 sm:p-5 shadow-2xs hover:shadow-md transition-all cursor-pointer">
                    <div class="flex items-center justify-between gap-4">
                        <div class="flex items-start sm:items-center gap-4 min-w-0 flex-1">
                            <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-purple-600 text-white flex items-center justify-center text-xl shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                                <i class="fa-solid fa-comment-dots"></i>
                            </div>
                            <div class="min-w-0 flex-1 space-y-1.5">
                                <div class="flex items-center gap-2 flex-wrap">
                                    <span class="px-2 py-0.5 rounded-full bg-violet-100 text-violet-800 text-[10px] font-extrabold uppercase tracking-wide">Mục 3 • Eddie</span>
                                    <span class="px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-bold">Mở lời • Đồng tình • Từ chối khéo</span>
                                    <span class="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-extrabold">
                                        ${stats.chunk.loaded > 0 ? `Đã nạp ${stats.chunk.loaded}/${stats.chunk.target} mẫu` : `Sẵn sàng nạp Mẻ 7–8 (0/${stats.chunk.target})`}
                                    </span>
                                </div>
                                <h3 class="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-violet-700 transition-colors">
                                    100 Cụm Dẫn Chuyện &amp; Phản Xạ Giao Tiếp
                                </h3>
                                <p class="text-xs sm:text-sm text-slate-500 leading-relaxed">
                                    Những mẫu câu bật ra tức thì giúp hội thoại trôi chảy (<em>To be honest, Sounds good to me, Could you say that again?...</em>) chia rõ sắc thái thân mật / công sở.
                                </p>
                                ${stats.chunk.loaded > 0 ? `
                                <div class="flex items-center gap-2.5 pt-0.5 max-w-md">
                                    <div class="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                                        <div class="h-full bg-violet-500 rounded-full transition-all" style="width: ${chkPct}%"></div>
                                    </div>
                                    <span class="text-[11px] font-extrabold text-violet-700 shrink-0">Đã thuộc ${stats.chunk.mastered}/${stats.chunk.loaded}</span>
                                </div>` : ''}
                            </div>
                        </div>
                        <div class="w-10 h-10 rounded-full bg-violet-50 group-hover:bg-violet-600 text-violet-600 group-hover:text-white flex items-center justify-center shrink-0 transition-all">
                            <i class="fa-solid fa-chevron-right text-sm"></i>
                        </div>
                    </div>
                </button>

            </div>
        `;
    }

    // ==================== RENDER TRANG CON: COLLOCATIONS / CỤM PHẢN XẠ ====================
    function getCurrentFilteredItems() {
        const E = eng();
        if (!E) return [];
        const base = E.getByKind(ui.activeView);
        return E.filterItems(base, {
            group: ui.group,
            level: ui.level,
            status: ui.status,
            query: ui.query
        });
    }

    function renderSubpage(container) {
        const E = eng();
        if (!E) return;

        const isCol = ui.activeView === 'collocation';
        const allKindItems = E.getByKind(ui.activeView);
        const groups = E.getGroups(ui.activeView);
        const progress = E.loadProgress();
        const masteredSet = new Set(progress.masteredIds || []);
        const masteredCount = allKindItems.filter((i) => masteredSet.has(i.id)).length;
        const targetTotal = isCol ? 300 : 100;

        const title = isCol ? '300 Collocations Hay Nhầm' : '100 Cụm Dẫn Chuyện & Phản Xạ';
        const subtitle = isCol
            ? `Giọng Sarah Eve • Đã nạp ${allKindItems.length}/${targetTotal} cụm • Đã thuộc ${masteredCount}`
            : `Giọng Eddie • Đã nạp ${allKindItems.length}/${targetTotal} mẫu • Đã thuộc ${masteredCount}`;

        const themeGradient = isCol
            ? 'from-emerald-700 via-teal-700 to-cyan-800'
            : 'from-violet-700 via-purple-700 to-indigo-800';

        // Nếu chưa nạp dữ liệu (ví dụ Mục 3 chờ Mẻ 7–8)
        if (allKindItems.length === 0) {
            container.innerHTML = `
                ${buildBackBarHtml(title, subtitle)}
                <div class="rounded-3xl bg-white border border-slate-200 p-8 text-center space-y-3 shadow-2xs">
                    <div class="w-16 h-16 mx-auto rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center text-2xl">
                        <i class="fa-solid fa-layer-group"></i>
                    </div>
                    <h3 class="text-lg font-extrabold text-slate-900">Khung module đã sẵn sàng cho ${title}</h3>
                    <p class="text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
                        Ngay khi bạn dán dữ liệu <strong>Mẻ 7 &amp; Mẻ 8 (100 Cụm phản xạ)</strong> vào <code>data/expressions_data.js</code>, toàn bộ thẻ học, bộ lọc tình huống và trình phát giọng <strong>Eddie</strong> sẽ tự động hiển thị tại đây.
                    </p>
                    <button type="button" onclick="window.VA_EXPRESSIONS_HUB.backToHub()"
                        class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold cursor-pointer">
                        <i class="fa-solid fa-arrow-left text-xs"></i>
                        <span>Quay lại chọn mục khác</span>
                    </button>
                </div>
            `;
            return;
        }

        const filtered = getCurrentFilteredItems();
        const hasDrillable = filtered.some((x) => x.drillBlank && x.drillChoices);

        const groupPills = `
            <button type="button" onclick="window.VA_EXPRESSIONS_HUB.setGroup('all')"
                class="px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-all cursor-pointer shrink-0 ${ui.group === 'all' ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300'}">
                Tất cả (${allKindItems.length})
            </button>
            ${groups.map((g) => {
                const active = ui.group === g.id;
                const disabled = g.loadedCount === 0;
                return `
                    <button type="button"
                        ${disabled ? 'disabled' : `onclick="window.VA_EXPRESSIONS_HUB.setGroup('${g.id}')"`}
                        class="px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-all shrink-0 ${
                            disabled
                                ? 'bg-slate-50 text-slate-400 border-slate-200/70 cursor-not-allowed'
                                : active
                                    ? 'bg-indigo-600 text-white border-indigo-600 cursor-pointer'
                                    : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300 cursor-pointer'
                        }">
                        ${esc(g.title)} (${g.loadedCount}/${g.targetCount})
                    </button>
                `;
            }).join('')}
        `;

        const bodyHtml = ui.subMode === 'quiz'
            ? renderQuickFixView()
            : renderCardsGridView(filtered, masteredSet, E);

        container.innerHTML = `
            ${buildBackBarHtml(title, subtitle)}

            <!-- Header trang con -->
            <div class="rounded-3xl bg-gradient-to-r ${themeGradient} text-white p-5 sm:p-6 shadow-md">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div class="space-y-1">
                        <div class="flex items-center gap-2 flex-wrap">
                            <span class="px-2.5 py-0.5 rounded-full bg-white/15 text-[11px] font-extrabold">
                                Đã nạp ${allKindItems.length}/${targetTotal}
                            </span>
                            <span class="px-2.5 py-0.5 rounded-full bg-white/15 text-[11px] font-extrabold">
                                Đã thuộc ${masteredCount}/${allKindItems.length}
                            </span>
                        </div>
                        <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight">${esc(title)}</h2>
                        <p class="text-xs sm:text-sm text-white/85">
                            ${isCol
                                ? 'Bấm loa để nghe Cụm từ + Ví dụ (giọng Sarah Eve), đánh dấu Đã thuộc hoặc bấm Luyện bẫy sai 10 câu để khắc sâu phản xạ.'
                                : 'Học theo ngữ cảnh giao tiếp thực tế (giọng Eddie), nghe nối tiếp và lưu các mẫu hay dùng vào Sổ tay SRS.'}
                        </p>
                    </div>
                    <div class="flex items-center gap-2 flex-wrap shrink-0">
                        <button type="button" onclick="window.VA_EXPRESSIONS_HUB.setSubMode('cards')"
                            class="px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${ui.subMode === 'cards' ? 'bg-white text-slate-900 shadow-xs' : 'bg-white/15 hover:bg-white/25 text-white'}">
                            <i class="fa-solid fa-layer-group mr-1"></i>Thẻ học
                        </button>
                        ${hasDrillable ? `
                        <button type="button" onclick="window.VA_EXPRESSIONS_HUB.startQuickFix()"
                            class="px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${ui.subMode === 'quiz' ? 'bg-white text-slate-900 shadow-xs' : 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-xs'}">
                            <i class="fa-solid fa-bolt mr-1"></i>Luyện bẫy sai (10 câu)
                        </button>` : ''}
                        <button id="va-expr-play-all-btn" type="button" onclick="window.VA_EXPRESSIONS_HUB.startOrTogglePlaylist()"
                            class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-extrabold transition-all cursor-pointer">
                            <i class="fa-solid ${ui.playlistActive ? 'fa-stop' : 'fa-headphones'} text-xs"></i>
                            <span>${ui.playlistActive ? 'Dừng nghe' : 'Nghe nối tiếp'}</span>
                        </button>
                    </div>
                </div>
            </div>

            <!-- Thanh phát nối tiếp (ẩn khi chưa bật) -->
            <div id="va-expr-playlist-bar" class="hidden"></div>

            ${ui.subMode === 'cards' ? `
                <!-- Bộ lọc nhóm + tìm kiếm + trình độ -->
                <div class="bg-white rounded-2xl border border-slate-200/90 p-3.5 sm:p-4 space-y-3 shadow-2xs">
                    <div class="flex items-center gap-1.5 overflow-x-auto pb-1">
                        ${groupPills}
                    </div>
                    <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                        <div class="relative flex-1">
                            <i class="fa-solid fa-magnifying-glass text-slate-400 text-xs absolute left-3.5 top-1/2 -translate-y-1/2"></i>
                            <input id="va-expr-search-input" type="text" value="${esc(ui.query)}"
                                oninput="window.VA_EXPRESSIONS_HUB.setQuery(this.value)"
                                placeholder="Tìm nhanh cụm tiếng Anh, nghĩa tiếng Việt hoặc lỗi sai..."
                                class="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 focus:border-indigo-500 text-xs sm:text-sm outline-none" />
                        </div>
                        <div class="flex items-center gap-2">
                            <select onchange="window.VA_EXPRESSIONS_HUB.setLevel(this.value)"
                                class="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 bg-white outline-none cursor-pointer">
                                <option value="all" ${ui.level === 'all' ? 'selected' : ''}>Mọi cấp độ</option>
                                <option value="A1" ${ui.level === 'A1' ? 'selected' : ''}>A1</option>
                                <option value="A2" ${ui.level === 'A2' ? 'selected' : ''}>A2</option>
                                <option value="B1" ${ui.level === 'B1' ? 'selected' : ''}>B1</option>
                            </select>
                            <select onchange="window.VA_EXPRESSIONS_HUB.setStatus(this.value)"
                                class="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 bg-white outline-none cursor-pointer">
                                <option value="all" ${ui.status === 'all' ? 'selected' : ''}>Tất cả trạng thái</option>
                                <option value="unmastered" ${ui.status === 'unmastered' ? 'selected' : ''}>Chưa thuộc</option>
                                <option value="mastered" ${ui.status === 'mastered' ? 'selected' : ''}>Đã thuộc</option>
                            </select>
                        </div>
                    </div>
                </div>
            ` : ''}

            ${bodyHtml}
        `;

        renderPlaylistBar();
        syncPlayingCardStyles();
    }

    function renderCardsGridView(filtered, masteredSet, E) {
        if (!filtered.length) {
            return `
                <div class="bg-white rounded-3xl border border-slate-200 p-8 text-center space-y-2">
                    <p class="font-extrabold text-slate-700 text-sm">Không tìm thấy cụm nào khớp bộ lọc.</p>
                    <button type="button" onclick="window.VA_EXPRESSIONS_HUB.resetFilters()"
                        class="px-3.5 py-2 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-extrabold cursor-pointer">
                        Đặt lại bộ lọc
                    </button>
                </div>
            `;
        }

        const cardsHtml = filtered.map((item) => {
            const isMastered = masteredSet.has(item.id);
            const inBank = E.isInVocabBank(item.phrase);
            const isCol = item.kind === 'collocation';

            return `
                <div data-expr-card-id="${esc(item.id)}"
                    class="rounded-2xl bg-white border border-slate-200/90 hover:border-indigo-200 p-4 shadow-2xs transition-all flex flex-col justify-between gap-3">
                    <div class="space-y-2.5">
                        <!-- Dòng trên: Cụm từ + IPA + Nút nghe -->
                        <div class="flex items-start justify-between gap-2.5">
                            <div class="min-w-0">
                                <div class="flex items-center gap-1.5 flex-wrap">
                                    <h3 class="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">${esc(item.phrase)}</h3>
                                    <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-indigo-50 text-indigo-700">${esc(item.level || 'A2')}</span>
                                    ${item.register ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-violet-50 text-violet-700">${esc(item.register)}</span>` : ''}
                                </div>
                                ${item.ipa ? `<p class="font-mono text-xs text-indigo-600/90 mt-0.5">${esc(item.ipa)}</p>` : ''}
                                <p class="text-sm font-bold text-emerald-700 mt-1">${esc(item.vi)}</p>
                            </div>
                            <button type="button" onclick="window.VA_EXPRESSIONS_HUB.playItemById('${esc(item.id)}')"
                                class="va-expr-play-btn w-10 h-10 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center shrink-0 shadow-xs transition-all cursor-pointer"
                                title="${item.audioReady ? 'Nghe MP3 chuẩn (Cụm từ + Ví dụ)' : 'Nghe giọng đọc nhanh'}">
                                <i class="fa-solid fa-volume-high text-xs"></i>
                            </button>
                        </div>

                        <!-- Khối so sánh lỗi sai (Collocation) hoặc Ngữ cảnh dùng (Chunk) -->
                        ${isCol && item.wrongWay ? `
                            <div class="rounded-xl bg-slate-50 border border-slate-200/80 p-2.5 space-y-1.5 text-xs">
                                <div class="flex items-center gap-2 flex-wrap">
                                    <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-100 text-rose-700 font-bold line-through">
                                        <i class="fa-solid fa-xmark text-[10px]"></i>${esc(item.wrongWay)}
                                    </span>
                                    <i class="fa-solid fa-arrow-right text-slate-400 text-[10px]"></i>
                                    <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 font-extrabold">
                                        <i class="fa-solid fa-check text-[10px]"></i>${esc(item.phrase)}
                                    </span>
                                </div>
                                ${item.tipVi ? `<p class="text-slate-600 leading-relaxed"><strong class="text-amber-700">Mẹo nhớ:</strong> ${esc(item.tipVi)}</p>` : ''}
                            </div>
                        ` : ''}

                        ${!isCol && item.situation ? `
                            <div class="rounded-xl bg-violet-50/60 border border-violet-200/70 p-2.5 text-xs text-violet-950 leading-relaxed">
                                <strong class="text-violet-700">Khi nào dùng:</strong> ${esc(item.situation)}
                            </div>
                        ` : ''}

                        <!-- Câu ví dụ -->
                        ${item.exampleEn ? `
                            <div class="pt-2 border-t border-slate-100 space-y-1">
                                <p class="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed">"${esc(item.exampleEn)}"</p>
                                ${item.exampleIpa ? `<p class="font-mono text-[11px] text-indigo-500/90 leading-relaxed">${esc(item.exampleIpa)}</p>` : ''}
                                ${item.exampleVi ? `<p class="text-xs text-slate-500 leading-relaxed">${esc(item.exampleVi)}</p>` : ''}
                            </div>
                        ` : ''}
                    </div>

                    <!-- Thanh nút hành động -->
                    <div class="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                        <button type="button" onclick="window.VA_EXPRESSIONS_HUB.toggleMastered('${esc(item.id)}')"
                            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${
                                isMastered
                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                    : 'bg-white hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 border-slate-200'
                            }">
                            <i class="fa-solid ${isMastered ? 'fa-circle-check text-emerald-600' : 'fa-regular fa-circle'} text-xs"></i>
                            <span>${isMastered ? 'Đã thuộc' : 'Đánh dấu thuộc'}</span>
                        </button>

                        <button type="button" onclick="window.VA_EXPRESSIONS_HUB.saveToSRS('${esc(item.id)}')"
                            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${
                                inBank
                                    ? 'bg-amber-50 text-amber-800 border-amber-200'
                                    : 'bg-white hover:bg-amber-50 text-slate-600 hover:text-amber-800 border-slate-200'
                            }">
                            <i class="fa-solid ${inBank ? 'fa-check' : 'fa-plus'} text-[10px]"></i>
                            <span>${inBank ? 'Đã lưu SRS' : 'Lưu SRS'}</span>
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        return `
            <div class="flex items-center justify-between text-xs text-slate-500 px-1">
                <span>Đang hiển thị <strong>${filtered.length}</strong> cụm</span>
                <span>Mẹo: Bấm nút loa để nghe <strong>Cụm từ → Ví dụ</strong></span>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                ${cardsHtml}
            </div>
        `;
    }

    // ==================== LUYỆN BẪY SAI NHANH (QUICK FIX 10 CÂU) ====================
    function startQuickFix() {
        stopAllAudio();
        const E = eng();
        if (!E) return;
        const filtered = getCurrentFilteredItems();
        const pool = filtered.length >= 4 ? filtered : E.getByKind(ui.activeView);
        const session = E.createQuickFixSession(pool, 10);
        if (!session) {
            notify('Chưa có câu hỏi luyện bẫy sai cho nhóm này.', 'warning');
            return;
        }
        ui.quiz = session;
        ui.showQuizVi = false;
        ui.subMode = 'quiz';
        renderCurrentView();
    }

    function toggleQuizVi() {
        ui.showQuizVi = !ui.showQuizVi;
        renderCurrentView();
    }

    function buildQuizIpaHtml(q, answered) {
        const rawIpa = String(q && q.item && q.item.exampleIpa || '').trim();
        if (!rawIpa) return '';

        const inner = rawIpa.replace(/^\/|\/$/g, '').trim();
        const ipaTokens = inner.split(/\s+/).filter(Boolean);
        const blankTokens = String(q.prompt || '').match(/_____|[A-Za-z]+(?:['-][A-Za-z]+)*/g) || [];
        const blankIdx = blankTokens.indexOf('_____');

        if (blankIdx !== -1 && blankTokens.length === ipaTokens.length) {
            const rendered = ipaTokens.map((tok, idx) => {
                if (idx !== blankIdx) return esc(tok);
                if (!answered) {
                    return '<span class="px-1.5 py-0.5 rounded bg-amber-100/90 text-amber-800 font-bold">_____</span>';
                }
                const hlCls = q.isCorrect
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-indigo-100 text-indigo-800';
                return `<span class="px-1.5 py-0.5 rounded ${hlCls} font-bold">${esc(tok)}</span>`;
            }).join(' ');
            return `<p class="font-mono text-xs sm:text-sm text-indigo-600/90 leading-relaxed">/${rendered}/</p>`;
        }

        // Dự phòng nếu số từ lệch: chỉ hiện IPA đầy đủ sau khi đã chọn đáp án để tránh lộ bài
        if (!answered) return '';
        return `<p class="font-mono text-xs sm:text-sm text-indigo-600/90 leading-relaxed">${esc(rawIpa)}</p>`;
    }

    function selectQuizChoice(choice) {
        const E = eng();
        if (!E || !ui.quiz) return;
        const res = E.answerQuickFixQuestion(ui.quiz, choice);
        if (!res) return;
        renderCurrentView();
    }

    function nextQuizQuestion() {
        const E = eng();
        if (!E || !ui.quiz) return;
        ui.showQuizVi = false;
        E.advanceQuickFixSession(ui.quiz);
        renderCurrentView();
    }

    function renderQuickFixView() {
        const session = ui.quiz;
        if (!session) {
            return `<div class="bg-white rounded-3xl border border-slate-200 p-8 text-center">Đang chuẩn bị đề...</div>`;
        }

        if (session.finished) {
            const total = session.questions.length;
            const pct = Math.round((session.correctCount / Math.max(1, total)) * 100);
            return `
                <div class="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 text-center space-y-4 shadow-2xs">
                    <div class="w-16 h-16 mx-auto rounded-2xl ${pct >= 80 ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'} flex items-center justify-center text-3xl">
                        <i class="fa-solid ${pct >= 80 ? 'fa-trophy' : 'fa-fire'}"></i>
                    </div>
                    <div class="space-y-1">
                        <p class="text-xs font-extrabold uppercase tracking-wider text-indigo-600">Hoàn thành Luyện bẫy sai</p>
                        <h3 class="text-2xl font-black text-slate-900">Đúng ${session.correctCount}/${total} câu (${pct}%)</h3>
                        <p class="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
                            ${pct >= 80
                                ? 'Phản xạ ghép từ của bạn rất chắc tay rồi! Các câu làm đúng đã được tự động đánh dấu Đã thuộc.'
                                : 'Rất tốt — những câu chọn nhầm chính là lúc não ghi nhớ sâu nhất. Thử thêm 1 lượt 10 câu nữa nhé!'}
                        </p>
                    </div>
                    <div class="flex items-center justify-center gap-2.5 flex-wrap pt-2">
                        <button type="button" onclick="window.VA_EXPRESSIONS_HUB.startQuickFix()"
                            class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold cursor-pointer">
                            <i class="fa-solid fa-rotate-right mr-1.5"></i>Luyện thêm 10 câu mới
                        </button>
                        <button type="button" onclick="window.VA_EXPRESSIONS_HUB.setSubMode('cards')"
                            class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-extrabold cursor-pointer">
                            Xem lại danh sách thẻ
                        </button>
                    </div>
                </div>
            `;
        }

        const q = session.questions[session.currentIdx];
        const total = session.questions.length;
        const pctBar = Math.round(((session.currentIdx + (q.selectedChoice !== null ? 1 : 0)) / total) * 100);
        const answered = q.selectedChoice !== null;

        const blankHighlighted = esc(q.prompt).replace(
            '_____',
            answered
                ? `<span class="px-2.5 py-0.5 rounded-lg ${q.isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-indigo-100 text-indigo-800'} font-black">${esc(q.answer)}</span>`
                : `<span class="px-4 py-0.5 rounded-lg bg-amber-100 text-amber-800 border-b-2 border-amber-400 font-black">_____</span>`
        );

        const choicesHtml = q.choices.map((ch) => {
            const isCorrectChoice = ch.toLowerCase() === q.answer.toLowerCase();
            const isChosen = q.selectedChoice === ch;
            let cls = 'bg-white hover:bg-indigo-50 border-slate-200 hover:border-indigo-400 text-slate-800';
            if (answered) {
                if (isCorrectChoice) {
                    cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 ring-2 ring-emerald-200';
                } else if (isChosen) {
                    cls = 'bg-rose-50 border-rose-400 text-rose-800';
                } else {
                    cls = 'bg-slate-50 border-slate-200 text-slate-400 opacity-70';
                }
            }
            const safeCh = String(ch).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
            return `
                <button type="button" ${answered ? 'disabled' : `onclick="window.VA_EXPRESSIONS_HUB.selectQuizChoice('${safeCh}')"`}
                    class="p-3.5 rounded-2xl border-2 text-sm sm:text-base font-extrabold transition-all ${answered ? 'cursor-default' : 'cursor-pointer'} ${cls}">
                    ${esc(ch)}
                </button>
            `;
        }).join('');

        return `
            <div class="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 space-y-5 shadow-2xs">
                <div class="space-y-2">
                    <div class="flex items-center justify-between text-xs font-extrabold">
                        <span class="text-indigo-700">Câu ${session.currentIdx + 1} / ${total}</span>
                        <span class="text-emerald-700">Đúng: ${session.correctCount}</span>
                    </div>
                    <div class="h-2 rounded-full bg-slate-100 overflow-hidden">
                        <div class="h-full bg-indigo-600 rounded-full transition-all" style="width: ${pctBar}%"></div>
                    </div>
                </div>

                <div class="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5">
                    <div class="flex items-center justify-between gap-2 flex-wrap">
                        <span class="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">Chọn từ ghép chuẩn bản xứ</span>
                        <button type="button" onclick="window.VA_EXPRESSIONS_HUB.toggleQuizVi()"
                            class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-bold transition-all cursor-pointer ${
                                ui.showQuizVi
                                    ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                                    : 'bg-white hover:bg-slate-100 text-slate-500 border-slate-200'
                            }"
                            title="${ui.showQuizVi ? 'Ẩn nghĩa tiếng Việt' : 'Hiện nghĩa tiếng Việt'}">
                            <i class="fa-regular ${ui.showQuizVi ? 'fa-eye' : 'fa-eye-slash'} text-xs"></i>
                            <span>${ui.showQuizVi ? 'Ẩn nghĩa Việt' : 'Hiện nghĩa Việt'}</span>
                        </button>
                    </div>
                    <p class="text-base sm:text-xl font-extrabold text-slate-900 leading-relaxed">${blankHighlighted}</p>
                    ${buildQuizIpaHtml(q, answered)}
                    ${ui.showQuizVi ? `<p class="text-xs sm:text-sm text-slate-600 pt-1 border-t border-slate-200/70">${esc(q.item.exampleVi || q.item.vi)}</p>` : ''}
                </div>

                <div class="grid grid-cols-2 gap-2.5">
                    ${choicesHtml}
                </div>

                ${answered ? `
                    <div class="p-4 rounded-2xl ${q.isCorrect ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'} border space-y-2">
                        <div class="flex items-center justify-between gap-2">
                            <p class="text-sm font-extrabold ${q.isCorrect ? 'text-emerald-800' : 'text-rose-800'}">
                                <i class="fa-solid ${q.isCorrect ? 'fa-circle-check' : 'fa-circle-xmark'} mr-1.5"></i>
                                ${q.isCorrect ? 'Chính xác!' : `Chưa đúng — chuẩn bản xứ là "${esc(q.item.phrase)}"`}
                            </p>
                            <button type="button" onclick="window.VA_EXPRESSIONS_HUB.playItemById('${esc(q.item.id)}')"
                                class="w-8 h-8 rounded-full bg-white text-indigo-600 border border-indigo-200 flex items-center justify-center shrink-0 cursor-pointer" title="Nghe câu chuẩn">
                                <i class="fa-solid fa-volume-high text-xs"></i>
                            </button>
                        </div>
                        ${q.item.wrongWay ? `<p class="text-xs text-slate-700"><strong>Tránh nhầm:</strong> <span class="line-through text-rose-600">${esc(q.item.wrongWay)}</span> → <strong class="text-emerald-700">${esc(q.item.phrase)}</strong> (${esc(q.item.vi)})</p>` : ''}
                        ${q.item.tipVi ? `<p class="text-xs text-slate-700 leading-relaxed"><strong>Mẹo nhớ:</strong> ${esc(q.item.tipVi)}</p>` : ''}
                    </div>
                    <div class="flex justify-end">
                        <button type="button" onclick="window.VA_EXPRESSIONS_HUB.nextQuizQuestion()"
                            class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold cursor-pointer">
                            ${session.currentIdx < total - 1 ? 'Câu tiếp theo →' : 'Xem kết quả →'}
                        </button>
                    </div>
                ` : ''}
            </div>
        `;
    }

    // ==================== THAO TÁC BỘ LỌC & SRS ====================
    function setSubMode(mode) {
        if (mode !== 'quiz') ui.quiz = null;
        ui.subMode = mode;
        renderCurrentView();
    }

    function setGroup(g) {
        ui.group = g;
        renderCurrentView();
    }

    function setLevel(lv) {
        ui.level = lv;
        renderCurrentView();
    }

    function setStatus(st) {
        ui.status = st;
        renderCurrentView();
    }

    function setQuery(q) {
        ui.query = q;
        const subEl = document.getElementById('va-expr-subpage-view');
        if (!subEl) return;
        const input = document.getElementById('va-expr-search-input');
        const selStart = input ? input.selectionStart : null;
        renderSubpage(subEl);
        const nextInput = document.getElementById('va-expr-search-input');
        if (nextInput) {
            nextInput.focus();
            if (selStart !== null) nextInput.setSelectionRange(selStart, selStart);
        }
    }

    function resetFilters() {
        ui.group = 'all';
        ui.level = 'all';
        ui.status = 'all';
        ui.query = '';
        renderCurrentView();
    }

    function toggleMastered(itemId) {
        const E = eng();
        if (!E) return;
        const { mastered } = E.toggleMastered(itemId);
        notify(mastered ? 'Đã đánh dấu thuộc cụm này!' : 'Đã bỏ đánh dấu thuộc.', mastered ? 'success' : 'info');
        renderCurrentView();
    }

    function saveToSRS(itemId) {
        const E = eng();
        const item = (global.VA_EXPRESSION_BY_ID || {})[itemId];
        if (!E || !item) return;
        const res = E.saveItemToVocabBank(item);
        if (res.added) {
            if (typeof global.updateNotebookBadge === 'function') global.updateNotebookBadge();
            if (typeof global.updateSrsVocabBadges === 'function') global.updateSrsVocabBadges();
            notify(`Đã lưu "${item.phrase}" vào Sổ tay từ vựng (SRS)!`, 'success');
            renderCurrentView();
        } else if (res.reason === 'exists') {
            notify(`"${item.phrase}" đã có sẵn trong Sổ tay từ vựng của bạn rồi!`, 'info');
        } else {
            notify('Chưa lưu được vào Sổ tay lúc này.', 'warning');
        }
    }

    // ==================== MÓC NỐI VÀO HỆ THỐNG CHUYỂN TAB SẴN CÓ ====================
    function installNavigationHooks() {
        // 1) Hook onTabChanged: rời khỏi Diễn đạt tự nhiên thì dừng audio; quay lại thì mở Hub 3 pin
        const prevOnTab = global.onTabChanged;
        if (!prevOnTab || !prevOnTab._vaExpressionsHubWrapped) {
            const wrapped = function (tab) {
                if (typeof prevOnTab === 'function') prevOnTab(tab);
                if (tab === 'natural-expr') {
                    ui.activeView = 'hub';
                    renderCurrentView();
                } else {
                    stopAllAudio();
                }
            };
            wrapped._vaExpressionsHubWrapped = true;
            global.onTabChanged = wrapped;
        }

        // 2) Hook VA_NATURAL_EXPR.openPage để khi đang ở trang con mà bấm lại menu "Diễn đạt tự nhiên" vẫn về Hub 3 pin
        if (global.VA_NATURAL_EXPR && typeof global.VA_NATURAL_EXPR.openPage === 'function' && !global.VA_NATURAL_EXPR.openPage._vaHubWrapped) {
            const origOpen = global.VA_NATURAL_EXPR.openPage;
            const wrappedOpen = function () {
                stopAllAudio();
                ui.activeView = 'hub';
                origOpen.apply(this, arguments);
                renderCurrentView();
            };
            wrappedOpen._vaHubWrapped = true;
            global.VA_NATURAL_EXPR.openPage = wrappedOpen;
        }
    }

    function init() {
        installNavigationHooks();
        renderCurrentView();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => setTimeout(init, 60));
    } else {
        setTimeout(init, 60);
    }

    global.VA_EXPRESSIONS_HUB = {
        openSubpage,
        backToHub,
        renderCurrentView,
        setSubMode,
        setGroup,
        setLevel,
        setStatus,
        setQuery,
        resetFilters,
        toggleMastered,
        saveToSRS,
        playItemById,
        startOrTogglePlaylist,
        playlistStep,
        cycleSpeed,
        stopAllAudio,
        startQuickFix,
        toggleQuizVi,
        selectQuizChoice,
        nextQuizQuestion
    };
})(window);
