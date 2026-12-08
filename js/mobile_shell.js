/**
 * ViệtAnh Master — Mobile Native Shell & Theme Switcher (js/mobile_shell.js)
 * - Chuyển đổi giao diện 2 chế độ: Sáng (Light) / Tối (Dark), lưu bền vững trong localStorage
 * - Thanh điều hướng đáy (Bottom Navigation Bar 5 nút) cho Mobile, tự ẩn trong Phòng luyện
 * - Menu hệ thống dạng Bottom Sheet trượt từ dưới lên (tích hợp Tra nhanh, Sáng/Tối & công cụ)
 */
(function () {
    if (window.__VA_MOBILE_SHELL_LOADED__) return;
    window.__VA_MOBILE_SHELL_LOADED__ = true;

    const THEME_KEY = 'va_theme';

    // ==================== 1. QUẢN LÝ GIAO DIỆN SÁNG / TỐI ====================
    function getTheme() {
        return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
    }

    function applyTheme(mode) {
        const isDark = mode === 'dark';
        document.documentElement.classList.toggle('va-dark', isDark);
        localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
        syncThemeButtonsUI(isDark);
    }

    function syncThemeButtonsUI(isDark) {
        const pcBtn = document.getElementById('va-desktop-theme-btn');
        if (pcBtn) {
            pcBtn.innerHTML = isDark
                ? '<i class="fa-solid fa-sun text-amber-400 text-sm"></i>'
                : '<i class="fa-solid fa-moon text-indigo-500 text-sm"></i>';
            pcBtn.title = isDark ? 'Chuyển sang chế độ Sáng' : 'Chuyển sang chế độ Tối';
        }

        const sheetBtn = document.getElementById('va-sheet-theme-btn');
        if (sheetBtn) {
            sheetBtn.innerHTML = isDark
                ? '<i class="fa-solid fa-sun text-amber-400 text-xs"></i><span>Sáng</span>'
                : '<i class="fa-solid fa-moon text-indigo-500 text-xs"></i><span>Tối</span>';
        }
    }

    window.toggleThemeMode = function () {
        applyTheme(getTheme() === 'dark' ? 'light' : 'dark');
    };

    window.setThemeMode = function (mode) {
        applyTheme(mode === 'dark' ? 'dark' : 'light');
    };

    function injectDesktopThemeButton() {
        if (document.getElementById('va-desktop-theme-btn')) return;
        const authArea = document.getElementById('user-auth-area');
        if (!authArea || !authArea.parentElement) return;

        const btn = document.createElement('button');
        btn.id = 'va-desktop-theme-btn';
        btn.type = 'button';
        btn.onclick = () => window.toggleThemeMode();
        btn.className = 'hidden md:inline-flex w-9 h-9 items-center justify-center rounded-xl text-slate-600 hover:bg-indigo-50/80 border border-slate-200/80 transition-all';
        authArea.parentElement.insertBefore(btn, authArea);
        syncThemeButtonsUI(getTheme() === 'dark');
    }

    // ==================== 2. TÌM & KẾT NỐI NÚT TỪ ĐIỂN CỦA VOCAB_LIBRARY ====================
    function findHeaderDictionaryButton() {
        const headerBtns = document.querySelectorAll('header button');
        for (const btn of headerBtns) {
            const txt = (btn.textContent || '').trim().toLowerCase();
            if (txt.includes('từ điển') || (btn.id && btn.id.toLowerCase().includes('vocab-lib'))) {
                return btn;
            }
        }
        return null;
    }

    function markMobileHiddenHeaderButtons() {
        const dictBtn = findHeaderDictionaryButton();
        if (dictBtn) dictBtn.classList.add('va-hide-on-mobile-header');
    }

    window.openDictionaryFromShell = function () {
        closeSystemMenuSheet();
        if (typeof switchTab === 'function') switchTab('dictionary');
    };

    window.openGeminiFromShell = function () {
        closeSystemMenuSheet();
        if (typeof window.openGeminiSettingsPage === 'function') {
            window.openGeminiSettingsPage();
            return;
        }
        if (typeof window.openAiSettingsPage === 'function') {
            window.openAiSettingsPage();
            return;
        }
        const aiView = document.getElementById('view-ai-settings');
        if (aiView) {
            const mainEl = document.querySelector('main');
            if (mainEl) {
                Array.from(mainEl.children).forEach(el => {
                    if (el.id && el.id.startsWith('view-')) el.classList.add('hidden');
                });
            }
            aiView.classList.remove('hidden');
            window.scrollTo(0, 0);
        }
    };

    // ==================== 3. THANH ĐIỀU HƯỚNG ĐÁY (BOTTOM NAV 5 NÚT) ====================
    function setBottomNavActive(key) {
        document.querySelectorAll('#va-mobile-bottom-nav .va-bnav-item').forEach(btn => {
            const isActive = btn.getAttribute('data-bnav') === key;
            btn.classList.toggle('is-active', isActive);
        });
    }

    function syncShellBadges() {
        const nbCount = document.getElementById('notebook-badge')?.innerText?.trim() || '0';
        const rvBadgeEl = document.getElementById('review-badge-count');
        const rvCount = rvBadgeEl && rvBadgeEl.style.display !== 'none' ? (rvBadgeEl.innerText || '0').trim() : '0';

        const bnavNb = document.getElementById('va-bnav-nb-badge');
        if (bnavNb) {
            bnavNb.innerText = nbCount;
            bnavNb.style.display = Number(nbCount) > 0 ? 'inline-flex' : 'none';
        }

        const sheetNb = document.getElementById('va-sheet-nb-badge');
        if (sheetNb) sheetNb.innerText = nbCount;

        const sheetRv = document.getElementById('va-sheet-rv-badge');
        if (sheetRv) {
            sheetRv.innerText = rvCount;
            sheetRv.style.display = Number(rvCount) > 0 ? 'inline-flex' : 'none';
        }
    }

    function injectBottomNav() {
        if (document.getElementById('va-mobile-bottom-nav')) return;

        const nav = document.createElement('nav');
        nav.id = 'va-mobile-bottom-nav';
        nav.setAttribute('aria-label', 'Điều hướng di động');
        nav.innerHTML = `
            <button type="button" class="va-bnav-item is-active" data-bnav="home" onclick="switchTab('home')">
                <span class="va-bnav-icon"><i class="fa-solid fa-house"></i></span>
                <span class="va-bnav-label">Trang chủ</span>
            </button>
            <button type="button" class="va-bnav-item" data-bnav="practice" onclick="switchTab('practice')">
                <span class="va-bnav-icon"><i class="fa-solid fa-pen-nib"></i></span>
                <span class="va-bnav-label">Luyện tập</span>
            </button>
            <button type="button" class="va-bnav-item" data-bnav="dict" onclick="openDictionaryFromShell()">
                <span class="va-bnav-icon"><i class="fa-solid fa-book"></i></span>
                <span class="va-bnav-label">Từ điển</span>
            </button>
            <button type="button" class="va-bnav-item" data-bnav="notebook" onclick="switchTab('notebook')">
                <span class="va-bnav-icon relative">
                    <i class="fa-solid fa-bookmark"></i>
                    <span id="va-bnav-nb-badge" class="va-bnav-badge" style="display:none;">0</span>
                </span>
                <span class="va-bnav-label">Sổ tay</span>
            </button>
            <button type="button" class="va-bnav-item" data-bnav="menu" onclick="openSystemMenuSheet()">
                <span class="va-bnav-icon"><i class="fa-solid fa-bars"></i></span>
                <span class="va-bnav-label">Menu</span>
            </button>
        `;
        document.body.appendChild(nav);
        syncShellBadges();
    }

    // ==================== 4. MENU HỆ THỐNG DẠNG BOTTOM SHEET ====================
    function injectSystemMenuSheet() {
        if (document.getElementById('va-system-menu-sheet')) return;

        const overlay = document.createElement('div');
        overlay.id = 'va-system-menu-sheet';
        overlay.className = 'va-sheet-backdrop';
        overlay.innerHTML = `
            <div class="va-sheet-panel" role="dialog" aria-modal="true" aria-label="Menu hệ thống">
                <div class="va-sheet-handle"></div>

                <!-- Header Menu: Tiêu đề + Nút đổi Sáng/Tối + Nút đóng -->
                <div class="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                    <h3 class="text-base font-extrabold text-slate-900">Menu hệ thống</h3>
                    <div class="flex items-center gap-2">
                        <button id="va-sheet-theme-btn" type="button" onclick="toggleThemeMode()"
                            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200 transition-all">
                            <i class="fa-solid fa-moon text-indigo-500 text-xs"></i><span>Tối</span>
                        </button>
                        <button type="button" onclick="closeSystemMenuSheet()"
                            class="w-8 h-8 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center transition-all" title="Đóng">
                            <i class="fa-solid fa-xmark text-sm"></i>
                        </button>
                    </div>
                </div>

                <!-- Ô tra từ nhanh mở Mini-Lookup -->
                <button type="button" onclick="closeSystemMenuSheet(); if(typeof openMiniLookup==='function') openMiniLookup();"
                    class="w-full mt-3 mb-3.5 flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-slate-100 text-slate-500 text-xs font-medium text-left border border-slate-200/80">
                    <i class="fa-solid fa-magnifying-glass text-indigo-500 text-xs"></i>
                    <span>Tra nhanh từ Anh – Việt (3.299 từ)...</span>
                </button>

                <!-- Chia 3 nhóm rõ ràng giúp người mới dễ tìm, đỡ ngợp -->
                <div class="space-y-4 pb-2 max-h-[65vh] overflow-y-auto pr-0.5">
                    <!-- Nhóm 1: Học hằng ngày (4 ô cân đối) -->
                    <div class="space-y-2">
                        <div class="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 px-1">Học hằng ngày</div>
                        <div class="grid grid-cols-2 gap-2.5">
                            <button type="button" onclick="closeSystemMenuSheet(); switchTab('home');" class="va-sheet-tile">
                                <i class="fa-solid fa-house text-indigo-500"></i>
                                <span>Trang chủ</span>
                            </button>
                            <button type="button" onclick="closeSystemMenuSheet(); switchTab('practice'); switchPracticeMode('structure'); backToStructureLibrary();" class="va-sheet-tile">
                                <i class="fa-solid fa-map-location-dot text-blue-500"></i>
                                <span>Sơ đồ học</span>
                            </button>
                            <button type="button" onclick="closeSystemMenuSheet(); if(window.VA_WARMUP && typeof window.VA_WARMUP.openWarmupPage==='function') window.VA_WARMUP.openWarmupPage(); else switchTab('warmup');" class="va-sheet-tile">
                                <i class="fa-solid fa-fire text-orange-500"></i>
                                <span>1000 từ cốt lõi</span>
                            </button>
                            <button type="button" onclick="closeSystemMenuSheet(); switchTab('review');" class="va-sheet-tile justify-between">
                                <span class="flex items-center gap-2 min-w-0"><i class="fa-solid fa-brain text-rose-500"></i><span class="truncate">Hộp ôn tập</span></span>
                                <span id="va-sheet-rv-badge" class="px-1.5 py-0.2 rounded-full text-[10px] font-extrabold bg-rose-600 text-white" style="display:none;">0</span>
                            </button>
                        </div>
                    </div>

                    <!-- Nhóm 2: Luyện tập & Tra cứu (Cặp Chủ đề tự do + Diễn đạt tự nhiên, Từ điển 3K + IPA) -->
                    <div class="space-y-2">
                        <div class="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 px-1">Luyện tập &amp; Tra cứu</div>
                        <div class="grid grid-cols-2 gap-2.5">
                            <button type="button" onclick="closeSystemMenuSheet(); switchTab('practice'); switchPracticeMode('topic');" class="va-sheet-tile">
                                <i class="fa-solid fa-layer-group text-purple-500"></i>
                                <span>Chủ đề tự do</span>
                            </button>
                            <button type="button" data-va-natural-expr-nav="1" onclick="closeSystemMenuSheet(); if(window.VA_NATURAL_EXPR && typeof window.VA_NATURAL_EXPR.openPage==='function') window.VA_NATURAL_EXPR.openPage(); else switchTab('natural-expr');" class="va-sheet-tile">
                                <i class="fa-solid fa-comments text-violet-600"></i>
                                <span>Diễn đạt tự nhiên</span>
                            </button>
                            <button type="button" onclick="openDictionaryFromShell()" class="va-sheet-tile">
                                <i class="fa-solid fa-book text-emerald-600"></i>
                                <span>Từ điển 3K</span>
                            </button>
                            <button type="button" onclick="closeSystemMenuSheet(); switchTab('notebook');" class="va-sheet-tile justify-between">
                                <span class="flex items-center gap-2 min-w-0"><i class="fa-solid fa-bookmark text-indigo-500"></i><span class="truncate">Sổ tay</span></span>
                                <span id="va-sheet-nb-badge" class="px-1.5 py-0.2 rounded-full text-[10px] font-extrabold bg-indigo-100 text-indigo-700">0</span>
                            </button>
                            <button type="button" onclick="closeSystemMenuSheet(); if(typeof openVocabQuizModal==='function') openVocabQuizModal();" class="va-sheet-tile">
                                <i class="fa-solid fa-bolt text-amber-500"></i>
                                <span>Phản xạ 60s</span>
                            </button>
                            <button type="button" onclick="closeSystemMenuSheet(); switchTab('cloze');" class="va-sheet-tile">
                                <i class="fa-solid fa-puzzle-piece text-indigo-600"></i>
                                <span>Điền từ ngữ cảnh</span>
                            </button>
                           <button type="button" onclick="closeSystemMenuSheet(); if(window.VA_PODCAST_HUB && typeof window.VA_PODCAST_HUB.open==='function') window.VA_PODCAST_HUB.open();" class="va-sheet-tile">
                                 <i class="fa-solid fa-headphones text-violet-600"></i>
                                 <span>Podcast / Truyện</span>
                            </button>
                        </div>
                    </div>

                    <!-- Nhóm 3: Cá nhân & Hỗ trợ (6 ô cân đối) -->
                    <div class="space-y-2">
                        <div class="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 px-1">Cá nhân &amp; Hỗ trợ</div>
                        <div class="grid grid-cols-2 gap-2.5">
                            <button type="button" onclick="closeSystemMenuSheet(); switchTab('profile');" class="va-sheet-tile">
                                <i class="fa-regular fa-circle-user text-amber-500"></i>
                                <span>Hồ sơ học viên</span>
                            </button>
                            <button type="button" onclick="openGeminiFromShell()" class="va-sheet-tile">
                                <i class="fa-solid fa-wand-magic-sparkles text-indigo-500"></i>
                                <span>Cài đặt Gemini AI</span>
                            </button>
                            <button type="button" onclick="closeSystemMenuSheet(); if(typeof openBackupRestoreSection==='function') openBackupRestoreSection(); else if(typeof switchTab==='function') switchTab('profile');" class="va-sheet-tile">
                                <i class="fa-solid fa-download text-teal-600"></i>
                                <span>Sao lưu &amp; Khôi phục</span>
                            </button>
                            <button type="button" onclick="closeSystemMenuSheet(); if(typeof openOnboardingGuide==='function') openOnboardingGuide();" class="va-sheet-tile">
                                <i class="fa-solid fa-compass text-blue-600"></i>
                                <span>Hướng dẫn học</span>
                            </button>
                            <button type="button" onclick="closeSystemMenuSheet(); if(typeof openFeedbackModal==='function') openFeedbackModal();" class="va-sheet-tile">
                                <i class="fa-solid fa-comment-dots text-sky-600"></i>
                                <span>Góp ý &amp; Đóng góp</span>
                            </button>
                            <button type="button" onclick="closeSystemMenuSheet(); if(typeof toggleAuthorModal==='function') toggleAuthorModal(true);" class="va-sheet-tile">
                                <i class="fa-solid fa-envelope-open-text text-rose-500"></i>
                                <span>Tâm sự tác giả</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeSystemMenuSheet();
        });
        document.body.appendChild(overlay);
        syncThemeButtonsUI(getTheme() === 'dark');
        syncShellBadges();
    }

    window.openSystemMenuSheet = function () {
        injectSystemMenuSheet();
        syncShellBadges();
        syncThemeButtonsUI(getTheme() === 'dark');
        const sheet = document.getElementById('va-system-menu-sheet');
        if (sheet) sheet.classList.add('active');
    };

    window.closeSystemMenuSheet = function () {
        const sheet = document.getElementById('va-system-menu-sheet');
        if (sheet) sheet.classList.remove('active');
    };

    // ==================== 5. ĐỒNG BỘ TAB & KHỞI TẠO ====================
    function wrapSwitchTabForBottomNav() {
        const origSwitchTab = window.switchTab;
        if (typeof origSwitchTab !== 'function') return;
        window.switchTab = function (tab) {
            origSwitchTab.apply(this, arguments);
            if (tab === 'home' || tab === 'practice' || tab === 'notebook') {
                setBottomNavActive(tab);
            } else if (tab === 'review') {
                setBottomNavActive('menu');
            }
            syncShellBadges();
        };
    }

    // ==================== 5. ĐỒNG BỘ TAB VỚI SINGLE ROUTER & KHỞI TẠO ====================
window.onTabChanged = function (tab) {
    if (tab === 'home' || tab === 'practice' || tab === 'notebook') {
        setBottomNavActive(tab);
    } else if (tab === 'dictionary') {
        setBottomNavActive('dict');
    } else {
        setBottomNavActive('menu');
    }
    syncShellBadges();
};

function initMobileShell() {
    applyTheme(getTheme());
    injectDesktopThemeButton();
    injectBottomNav();
    injectSystemMenuSheet();
    window.onTabChanged((typeof state !== 'undefined' && state.activeTab) ? state.activeTab : 'home');

    ['notebook-badge', 'review-badge-count'].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            new MutationObserver(syncShellBadges).observe(el, {
                childList: true, characterData: true, attributes: true, subtree: true
            });
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeSystemMenuSheet();
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMobileShell);
} else {
    initMobileShell();
}
})();
/**
 * GLOBAL MOBILE KEYBOARD GUARD (Toàn hệ thống)
 * - Tự nhận diện thanh điều hướng ghim đáy trên mobile (gắn data-va-kb-hide="true").
 * - Kết hợp focusin/focusout + visualViewport + bắt trường hợp DOM bị thay thế bằng innerHTML
 *   để bật/tắt class `va-keyboard-open` chuẩn trên cả iOS Safari & Android Chrome.
 */
(function initGlobalMobileKeyboardGuard() {
    if (window.__VA_MOBILE_KB_GUARD_INIT__) return;
    window.__VA_MOBILE_KB_GUARD_INIT__ = true;

    const NON_TEXT_INPUT_TYPES = new Set([
        'button', 'submit', 'reset', 'checkbox', 'radio',
        'range', 'file', 'color', 'hidden', 'image'
    ]);

    let baseViewportHeight = window.innerHeight || 0;
    let vvKeyboardActive = false;
    let syncTimer = null;

    function isMobileViewport() {
        return window.matchMedia('(max-width: 1023px)').matches;
    }

    function isEditableElement(el) {
        if (!el || el.nodeType !== 1) return false;
        if (el.disabled || el.readOnly) return false;
        if (el.isContentEditable) return true;
        const tag = (el.tagName || '').toUpperCase();
        if (tag === 'TEXTAREA') return true;
        if (tag === 'INPUT') {
            const type = String(el.type || 'text').toLowerCase();
            return !NON_TEXT_INPUT_TYPES.has(type);
        }
        return false;
    }

    // Tự tìm & gắn dấu cho thanh bottom nav mobile (tránh đụng nhầm modal hoặc thanh có ô input)
    function tagMobileFixedBottomBars() {
        if (!isMobileViewport()) return;

        const knownSelectors = [
            '#mobile-bottom-nav',
            '.mobile-bottom-nav',
            '#va-mobile-bottom-nav',
            '.va-mobile-bottom-nav',
            'nav.fixed.bottom-0',
            '[id*="bottom-nav"]',
            '[class*="bottom-nav"]'
        ].join(', ');

        document.querySelectorAll(knownSelectors).forEach(el => {
            if (!el.closest('#va-ministory-modal, [role="dialog"]')) {
                el.setAttribute('data-va-kb-hide', 'true');
            }
        });

        // Dự phòng: quét thêm các thanh fixed sát đáy màn hình chứa >= 2 nút điều hướng và không có input
        document.querySelectorAll('nav, footer, body > div').forEach(el => {
            if (el.hasAttribute('data-va-kb-hide')) return;
            if (el.closest('#va-ministory-modal, [role="dialog"], .va-author-backdrop')) return;
            if (el.querySelector('input, textarea, [contenteditable="true"]')) return;

            const style = window.getComputedStyle(el);
            if (style.position !== 'fixed' || style.display === 'none') return;

            const rect = el.getBoundingClientRect();
            const isNearBottom = Math.abs(window.innerHeight - rect.bottom) <= 24 || style.bottom === '0px';
            const isNavHeight = rect.height >= 40 && rect.height <= 120;
            const isFullWidth = rect.width >= window.innerWidth * 0.8;
            const hasNavItems = el.querySelectorAll('button, a').length >= 2;

            if (isNearBottom && isNavHeight && isFullWidth && hasNavItems) {
                el.setAttribute('data-va-kb-hide', 'true');
            }
        });
    }

    function setKeyboardOpen(open) {
        const shouldOpen = Boolean(open) && isMobileViewport();
        document.documentElement.classList.toggle('va-keyboard-open', shouldOpen);
        document.body.classList.toggle('va-keyboard-open', shouldOpen);
    }

    function syncKeyboardState() {
        if (!isMobileViewport()) {
            vvKeyboardActive = false;
            setKeyboardOpen(false);
            return;
        }
        const active = document.activeElement;
        const hasFocusedInput = isEditableElement(active) && document.body.contains(active);
        setKeyboardOpen(hasFocusedInput || vvKeyboardActive);
    }

    function scheduleSync(delayMs = 150) {
        if (syncTimer) clearTimeout(syncTimer);
        syncTimer = setTimeout(syncKeyboardState, delayMs);
    }

    // 1. Khi focus vào bất kỳ ô gõ chữ nào trên toàn app -> ẩn bottom nav ngay lập tức
    document.addEventListener('focusin', (e) => {
        if (!isMobileViewport() || !isEditableElement(e.target)) return;
        tagMobileFixedBottomBars();
        setKeyboardOpen(true);

        // Cuộn nhẹ ô nhập liệu vào vùng nhìn thoáng sau khi bàn phím trượt lên
        setTimeout(() => {
            if (document.activeElement === e.target && typeof e.target.scrollIntoView === 'function') {
                try {
                    e.target.scrollIntoView({ block: 'center', behavior: 'smooth' });
                } catch (err) {}
            }
        }, 260);
    }, true);

    // 2. Khi rời ô nhập liệu (bấm nút ✓ đóng bàn phím iOS hoặc chạm ra ngoài)
    document.addEventListener('focusout', () => {
        scheduleSync(120);
    }, true);

    // 3. Dự phòng khi bấm nút (Kiểm tra / Dừng / Đổi tab) làm DOM render lại bằng innerHTML mà không phát focusout
    document.addEventListener('click', () => {
        if (document.body.classList.contains('va-keyboard-open')) {
            scheduleSync(180);
        }
    }, true);

    // 4. Theo dõi chiều cao thực tế qua VisualViewport (chuẩn cho cả iOS Safari & Android Back button)
    if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', () => {
            if (!isMobileViewport()) {
                vvKeyboardActive = false;
                setKeyboardOpen(false);
                return;
            }
            const vvH = window.visualViewport.height;
            const winH = window.innerHeight;
            if (!vvKeyboardActive && vvH > baseViewportHeight) {
                baseViewportHeight = vvH;
            }
            const refHeight = Math.max(baseViewportHeight, winH);
            const drop = refHeight - vvH;

            if (drop > 130) {
                tagMobileFixedBottomBars();
                vvKeyboardActive = true;
                setKeyboardOpen(true);
            } else if (vvKeyboardActive && drop < 80) {
                vvKeyboardActive = false;
                setKeyboardOpen(false);
            }
        });
    }

    // 5. Cập nhật lại mốc chiều cao khi xoay màn hình
    window.addEventListener('orientationchange', () => {
        vvKeyboardActive = false;
        setKeyboardOpen(false);
        setTimeout(() => {
            baseViewportHeight = window.innerHeight || 0;
            tagMobileFixedBottomBars();
        }, 350);
    });

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => setTimeout(tagMobileFixedBottomBars, 150));
    } else {
        setTimeout(tagMobileFixedBottomBars, 150);
    }
})();