/**
 * PWA INSTALL GUIDE MODAL (js/pwa_install_guide.js)
 * - Tự động thay nút "Tâm sự tác giả" trong cửa sổ Chào mừng người mới thành "Cài ra màn hình chính"
 * - Mở trang hướng dẫn trực quan cho iPhone (Safari) & Android (Chrome), hỗ trợ cài 1 chạm khi trình duyệt cho phép
 */
(function () {
    if (window.__VA_PWA_INSTALL_GUIDE_LOADED__) return;
    window.__VA_PWA_INSTALL_GUIDE_LOADED__ = true;

    let deferredPrompt = null;
    let activePlatform = detectDefaultPlatform();
    let openerContext = { fromOnboarding: false, onboardingEl: null };

    function detectDefaultPlatform() {
        const ua = navigator.userAgent || '';
        const isAndroid = /Android/i.test(ua);
        return isAndroid ? 'android' : 'ios';
    }

    function isStandaloneMode() {
        return (
            window.matchMedia('(display-mode: standalone)').matches ||
            window.navigator.standalone === true
        );
    }

    // Bắt sự kiện cài đặt 1 chạm trên Android Chrome / Edge
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        if (isModalOpen()) renderModalContent();
    });

    window.addEventListener('appinstalled', () => {
        deferredPrompt = null;
        if (typeof window.showToast === 'function') {
            window.showToast('Đã cài ViệtAnh Master ra màn hình chính thành công!', 'success');
        }
        if (isModalOpen()) renderModalContent();
    });

    function ensureStyle() {
        if (document.getElementById('va-pwa-guide-style')) return;
        const style = document.createElement('style');
        style.id = 'va-pwa-guide-style';
        style.textContent = `
            html.va-dark #va-pwa-install-modal .va-pwa-card {
                background-color: #0f172a;
                color: #f1f5f9;
                border-color: #334155;
            }
            html.va-dark #va-pwa-install-modal .va-pwa-step {
                background-color: #1e293b;
                border-color: #334155;
            }
            html.va-dark #va-pwa-install-modal .va-pwa-muted {
                color: #94a3b8;
            }
            html.va-dark #va-pwa-install-modal .va-pwa-footer {
                background-color: #0f172a;
                border-color: #334155;
            }
        `;
        document.head.appendChild(style);
    }

    function ensureModal() {
        ensureStyle();
        let modal = document.getElementById('va-pwa-install-modal');
        if (modal) return modal;

        modal = document.createElement('div');
        modal.id = 'va-pwa-install-modal';
        modal.className =
            'hidden fixed inset-0 z-[10005] bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-label', 'Hướng dẫn cài ứng dụng ra màn hình chính');

        modal.addEventListener('click', (e) => {
            if (e.target === modal) closePwaInstallGuide();
        });

        document.body.appendChild(modal);
        return modal;
    }

    function isModalOpen() {
        const modal = document.getElementById('va-pwa-install-modal');
        return Boolean(modal && !modal.classList.contains('hidden'));
    }

    async function triggerNativeInstall() {
        if (!deferredPrompt) return;
        try {
            deferredPrompt.prompt();
            const choice = await deferredPrompt.userChoice;
            if (choice && choice.outcome === 'accepted') {
                deferredPrompt = null;
            }
        } catch (_) {}
        if (isModalOpen()) renderModalContent();
    }

    function buildIosStepsHtml() {
        return `
            <div class="space-y-2.5">
                <div class="va-pwa-step flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <div class="w-8 h-8 rounded-xl bg-indigo-600 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5">1</div>
                    <div class="text-xs sm:text-sm leading-relaxed">
                        <p class="font-extrabold text-slate-900 dark:text-white">Mở <span class="text-indigo-600">vietanhmaster.com</span> bằng trình duyệt Safari</p>
                        <p class="va-pwa-muted text-xs text-slate-500 mt-0.5">Tính năng cài app trên iPhone/iPad hoạt động chuẩn nhất trên Safari (biểu tượng la bàn xanh).</p>
                    </div>
                </div>

                <div class="va-pwa-step flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <div class="w-8 h-8 rounded-xl bg-indigo-600 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5">2</div>
                    <div class="text-xs sm:text-sm leading-relaxed">
                        <p class="font-extrabold text-slate-900 dark:text-white">
                            Bấm nút <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-sky-100 text-sky-700 font-extrabold text-xs"><i class="fa-solid fa-arrow-up-from-bracket"></i> Chia sẻ (Share)</span>
                        </p>
                        <p class="va-pwa-muted text-xs text-slate-500 mt-0.5">Nằm ở thanh công cụ chính giữa cạnh dưới màn hình iPhone (hoặc góc trên bên phải trên iPad).</p>
                    </div>
                </div>

                <div class="va-pwa-step flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <div class="w-8 h-8 rounded-xl bg-indigo-600 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5">3</div>
                    <div class="text-xs sm:text-sm leading-relaxed">
                        <p class="font-extrabold text-slate-900 dark:text-white">
                            Cuộn xuống chọn <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-indigo-100 text-indigo-700 font-extrabold text-xs"><i class="fa-regular fa-square-plus"></i> Thêm vào MH chính</span>
                        </p>
                        <p class="va-pwa-muted text-xs text-slate-500 mt-0.5">Nếu máy dùng tiếng Anh, mục này có tên là <strong>Add to Home Screen</strong>.</p>
                    </div>
                </div>

                <div class="va-pwa-step flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <div class="w-8 h-8 rounded-xl bg-emerald-600 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5">4</div>
                    <div class="text-xs sm:text-sm leading-relaxed">
                        <p class="font-extrabold text-slate-900 dark:text-white">Bấm <span class="text-emerald-600">Thêm (Add)</span> ở góc trên bên phải</p>
                        <p class="va-pwa-muted text-xs text-slate-500 mt-0.5">Biểu tượng <strong>ViệtAnh Master</strong> sẽ xuất hiện ngay ngoài màn hình chính như một ứng dụng thực thụ.</p>
                    </div>
                </div>
            </div>
        `;
    }

    function buildAndroidStepsHtml() {
        const nativeBtnHtml = deferredPrompt
            ? `
                <div class="mb-3 p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div class="text-xs sm:text-sm text-emerald-900">
                        <p class="font-extrabold"><i class="fa-solid fa-bolt text-emerald-600 mr-1"></i>Thiết bị hỗ trợ cài nhanh 1 chạm!</p>
                        <p class="text-xs text-emerald-700 mt-0.5">Bấm nút bên cạnh để thêm ViệtAnh Master ra màn hình chính ngay lập tức.</p>
                    </div>
                    <button type="button" onclick="window.VA_PWA_GUIDE.installNow()"
                        class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-sm shrink-0 cursor-pointer">
                        <i class="fa-solid fa-download mr-1.5"></i>Cài ngay 1 chạm
                    </button>
                </div>
            `
            : '';

        return `
            ${nativeBtnHtml}
            <div class="space-y-2.5">
                <div class="va-pwa-step flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <div class="w-8 h-8 rounded-xl bg-emerald-600 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5">1</div>
                    <div class="text-xs sm:text-sm leading-relaxed">
                        <p class="font-extrabold text-slate-900 dark:text-white">Mở <span class="text-emerald-600">vietanhmaster.com</span> bằng trình duyệt Chrome</p>
                        <p class="va-pwa-muted text-xs text-slate-500 mt-0.5">Trình duyệt Chrome (hoặc Samsung Internet) hỗ trợ cài ứng dụng đầy đủ nhất trên Android.</p>
                    </div>
                </div>

                <div class="va-pwa-step flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <div class="w-8 h-8 rounded-xl bg-emerald-600 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5">2</div>
                    <div class="text-xs sm:text-sm leading-relaxed">
                        <p class="font-extrabold text-slate-900 dark:text-white">
                            Bấm biểu tượng <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-slate-200 text-slate-800 font-extrabold text-xs"><i class="fa-solid fa-ellipsis-vertical"></i> 3 chấm</span> ở góc trên bên phải
                        </p>
                        <p class="va-pwa-muted text-xs text-slate-500 mt-0.5">Menu tùy chọn của trình duyệt Chrome sẽ trượt xuống.</p>
                    </div>
                </div>

                <div class="va-pwa-step flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <div class="w-8 h-8 rounded-xl bg-emerald-600 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5">3</div>
                    <div class="text-xs sm:text-sm leading-relaxed">
                        <p class="font-extrabold text-slate-900 dark:text-white">
                            Chọn <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-emerald-100 text-emerald-800 font-extrabold text-xs"><i class="fa-solid fa-mobile-screen-button"></i> Cài đặt ứng dụng</span> hoặc <span class="font-extrabold">Thêm vào MH chính</span>
                        </p>
                        <p class="va-pwa-muted text-xs text-slate-500 mt-0.5">Nếu máy dùng tiếng Anh, chọn <strong>Install app</strong> hoặc <strong>Add to Home screen</strong>.</p>
                    </div>
                </div>

                <div class="va-pwa-step flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <div class="w-8 h-8 rounded-xl bg-indigo-600 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5">4</div>
                    <div class="text-xs sm:text-sm leading-relaxed">
                        <p class="font-extrabold text-slate-900 dark:text-white">Bấm <span class="text-indigo-600">Cài đặt (Install)</span> để xác nhận</p>
                        <p class="va-pwa-muted text-xs text-slate-500 mt-0.5">Chờ 2 giây là biểu tượng <strong>ViệtAnh Master</strong> đã sẵn sàng ngay trên màn hình điện thoại.</p>
                    </div>
                </div>
            </div>
        `;
    }

    function renderModalContent() {
        const modal = ensureModal();
        const installed = isStandaloneMode();

        modal.innerHTML = `
            <div class="va-pwa-card w-full max-w-2xl max-h-[90vh] bg-white rounded-3xl shadow-2xl border border-slate-200/80 flex flex-col overflow-hidden">
                <!-- Header tím xanh đồng bộ với màn hình Chào mừng -->
                <div class="bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 text-white px-5 py-4 sm:px-6 sm:py-5 flex items-start justify-between gap-3 shrink-0">
                    <div>
                        <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 text-[10px] sm:text-[11px] font-extrabold tracking-wide uppercase mb-1.5">
                            <i class="fa-solid fa-mobile-screen-button"></i>
                            <span>Cài đặt nhanh • Không cần App Store / CH Play</span>
                        </div>
                        <h2 class="text-lg sm:text-xl font-extrabold leading-snug">
                            Cài ViệtAnh Master ra màn hình chính
                        </h2>
                    </div>
                    <button type="button" onclick="window.VA_PWA_GUIDE.close()"
                        class="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center shrink-0 transition-all cursor-pointer"
                        title="Đóng">
                        <i class="fa-solid fa-xmark text-sm"></i>
                    </button>
                </div>

                <!-- Nội dung cuộn mượt -->
                <div class="flex-1 overflow-y-auto px-5 py-4 sm:px-6 space-y-4">
                    ${installed ? `
                        <div class="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-bold flex items-center gap-2.5">
                            <i class="fa-solid fa-circle-check text-emerald-600 text-base shrink-0"></i>
                            <span>Tuyệt vời! Bạn đang sử dụng ViệtAnh Master ở chế độ ứng dụng ngoài màn hình chính rồi.</span>
                        </div>
                    ` : ''}

                    <!-- 3 lợi ích ngắn gọn -->
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <div class="p-3 rounded-2xl bg-indigo-50/70 border border-indigo-100 text-xs">
                            <p class="font-extrabold text-indigo-700"><i class="fa-solid fa-expand mr-1"></i>Toàn màn hình</p>
                            <p class="text-slate-600 mt-0.5">Ẩn thanh địa chỉ web, rộng thoáng như app thật.</p>
                        </div>
                        <div class="p-3 rounded-2xl bg-violet-50/70 border border-violet-100 text-xs">
                            <p class="font-extrabold text-violet-700"><i class="fa-solid fa-bolt mr-1"></i>Vào học 1 chạm</p>
                            <p class="text-slate-600 mt-0.5">Không cần gõ lại link mỗi ngày, giữ vững streak.</p>
                        </div>
                        <div class="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-100 text-xs">
                            <p class="font-extrabold text-emerald-700"><i class="fa-solid fa-headphones mr-1"></i>Nghe Podcast mượt</p>
                            <p class="text-slate-600 mt-0.5">Phát xuyên khóa màn hình ổn định, nhẹ bộ nhớ.</p>
                        </div>
                    </div>

                    <!-- Tab chọn iPhone / Android -->
                    <div class="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-slate-100">
                        <button type="button" onclick="window.VA_PWA_GUIDE.setPlatform('ios')"
                            class="py-2 px-3 rounded-xl text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                                activePlatform === 'ios'
                                    ? 'bg-white text-indigo-700 shadow-sm'
                                    : 'text-slate-600 hover:text-slate-900'
                            }">
                            <i class="fa-brands fa-apple text-base"></i>
                            <span>iPhone / iPad (Safari)</span>
                        </button>
                        <button type="button" onclick="window.VA_PWA_GUIDE.setPlatform('android')"
                            class="py-2 px-3 rounded-xl text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                                activePlatform === 'android'
                                    ? 'bg-white text-emerald-700 shadow-sm'
                                    : 'text-slate-600 hover:text-slate-900'
                            }">
                            <i class="fa-brands fa-android text-base"></i>
                            <span>Android (Chrome)</span>
                        </button>
                    </div>

                    <!-- Các bước cài chi tiết -->
                    ${activePlatform === 'ios' ? buildIosStepsHtml() : buildAndroidStepsHtml()}

                    <!-- Lưu ý quan trọng khi mở từ Zalo / Facebook / TikTok -->
                    <div class="p-3.5 rounded-2xl bg-amber-50 border border-amber-200/90 text-xs text-amber-900 leading-relaxed flex items-start gap-2.5">
                        <i class="fa-solid fa-triangle-exclamation text-amber-500 text-sm mt-0.5 shrink-0"></i>
                        <div>
                            <strong>Không thấy nút "Thêm vào MH chính"?</strong> Nếu bạn vừa bấm link từ <strong>Zalo, Facebook hoặc TikTok</strong>, hãy bấm dấu <strong>⋯</strong> ở góc trên bên phải rồi chọn <strong>"Mở bằng Safari"</strong> (iPhone) hoặc <strong>"Mở bằng Chrome"</strong> (Android) trước nhé.
                        </div>
                    </div>
                </div>

                <!-- Thanh nút đáy -->
                <div class="va-pwa-footer px-5 py-3.5 sm:px-6 border-t border-slate-100 bg-white flex items-center justify-between gap-3 shrink-0">
                    ${openerContext.fromOnboarding ? `
                        <button type="button" onclick="window.VA_PWA_GUIDE.close()"
                            class="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-extrabold transition-all cursor-pointer">
                            <i class="fa-solid fa-arrow-left text-xs"></i>
                            <span>Quay lại hướng dẫn</span>
                        </button>
                        <button type="button" onclick="window.VA_PWA_GUIDE.finishAndStart()"
                            class="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold shadow-sm transition-all cursor-pointer">
                            <span>Bắt đầu học ngay!</span>
                        </button>
                    ` : `
                        <span class="text-xs text-slate-400">Miễn phí • An toàn • Không tốn dung lượng máy</span>
                        <button type="button" onclick="window.VA_PWA_GUIDE.close()"
                            class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold shadow-sm transition-all cursor-pointer">
                            Đã hiểu
                        </button>
                    `}
                </div>
            </div>
        `;
    }

    function openPwaInstallGuide(opts = {}) {
        openerContext = {
            fromOnboarding: Boolean(opts.fromOnboarding),
            onboardingEl: opts.onboardingEl || null
        };
        activePlatform = detectDefaultPlatform();
        const modal = ensureModal();
        renderModalContent();
        modal.classList.remove('hidden');
    }

    function closePwaInstallGuide() {
        const modal = document.getElementById('va-pwa-install-modal');
        if (modal) modal.classList.add('hidden');
    }

    function finishAndStart() {
        const onboardingEl = openerContext.onboardingEl;
        closePwaInstallGuide();
        if (onboardingEl) {
            const startBtn = Array.from(onboardingEl.querySelectorAll('button')).find((b) =>
                (b.textContent || '').toLowerCase().includes('bắt đầu học ngay')
            );
            if (startBtn) startBtn.click();
        }
    }

    function setPlatform(p) {
        if (p !== 'ios' && p !== 'android') return;
        activePlatform = p;
        renderModalContent();
    }

    // --- TỰ ĐỘNG THAY NÚT "TÂM SỰ TÁC GIẢ" TRONG MODAL CHÀO MỪNG NGƯỜI MỚI ---
    function findOnboardingContainer(el) {
        let cur = el ? el.parentElement : null;
        let depth = 0;
        while (cur && cur !== document.body && depth < 10) {
            const txt = (cur.textContent || '').toLowerCase();
            if (
                (txt.includes('chào mừng đến với việtanh master') || txt.includes('hướng dẫn cho người mới')) &&
                txt.includes('bắt đầu học ngay')
            ) {
                return cur;
            }
            cur = cur.parentElement;
            depth++;
        }
        return null;
    }

    function patchOnboardingButton() {
        const candidates = document.querySelectorAll('button, a');
        candidates.forEach((btn) => {
            if (btn.dataset.vaPwaReplaced === '1') return;
            // Không đụng tới nút Tâm sự tác giả ở Sidebar máy tính hoặc Menu điện thoại
            if (btn.closest('#va-desktop-sidebar, #va-system-menu-sheet, #va-pwa-install-modal')) return;

            const txt = (btn.textContent || '').trim().toLowerCase();
            if (!txt.includes('tâm sự tác giả')) return;

            const modalBox = findOnboardingContainer(btn);
            if (!modalBox) return;

            // Tạo bản sao sạch để gỡ bỏ mọi sự kiện onclick/addEventListener cũ của Tâm sự tác giả
            const newBtn = document.createElement('button');
            newBtn.type = 'button';
            newBtn.dataset.vaPwaReplaced = '1';
            newBtn.title = 'Hướng dẫn cài ViệtAnh Master ra màn hình chính điện thoại';
            newBtn.className =
                'inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200/80 text-xs sm:text-sm font-extrabold transition-all cursor-pointer';
            newBtn.innerHTML = `
                <i class="fa-solid fa-mobile-screen-button text-indigo-600"></i>
                <span>Cài app ra màn hình</span>
            `;
            newBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                openPwaInstallGuide({ fromOnboarding: true, onboardingEl: modalBox });
            });

            if (btn.parentNode) {
                btn.parentNode.replaceChild(newBtn, btn);
            }
        });
    }

    function hookOnboardingOpener() {
        if (typeof window.openOnboardingGuide === 'function' && !window.openOnboardingGuide._vaPwaWrapped) {
            const orig = window.openOnboardingGuide;
            const wrapped = function () {
                const res = orig.apply(this, arguments);
                setTimeout(patchOnboardingButton, 30);
                setTimeout(patchOnboardingButton, 180);
                return res;
            };
            wrapped._vaPwaWrapped = true;
            window.openOnboardingGuide = wrapped;
        }
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isModalOpen()) {
            closePwaInstallGuide();
        }
    });

    function closeMobileMenuSheet(sheet) {
        if (!sheet) return;
        const closeIcon = sheet.querySelector('.fa-xmark, .fa-times');
        const closeBtn = closeIcon ? closeIcon.closest('button') : null;
        if (closeBtn) {
            closeBtn.click();
            return;
        }
        if (typeof window.closeMobileSystemMenu === 'function') {
            window.closeMobileSystemMenu();
            return;
        }
        if (typeof window.closeMobileMenu === 'function') {
            window.closeMobileMenu();
            return;
        }
        sheet.classList.add('hidden');
    }

    function findMobileMenuContainer() {
        const byId = document.getElementById('va-system-menu-sheet');
        if (byId) return byId;

        // Dự phòng tự dò sheet Menu điện thoại nếu ID khác tên (loại trừ Sidebar máy tính)
        const btns = Array.from(document.querySelectorAll('button, a'));
        for (const b of btns) {
            if (b.closest('#va-desktop-sidebar, aside, #va-pwa-install-modal')) continue;
            if (!(b.textContent || '').toLowerCase().includes('hướng dẫn học')) continue;
            let cur = b.parentElement;
            for (let d = 0; cur && cur !== document.body && d < 6; d++, cur = cur.parentElement) {
                const txt = (cur.textContent || '').toLowerCase();
                if (txt.includes('sao lưu') || txt.includes('tâm sự tác giả')) {
                    return cur;
                }
            }
        }
        return null;
    }

    function mountMobileMenuShortcut() {
        const sheet = findMobileMenuContainer();
        if (!sheet) return;
        if (sheet.querySelector('[data-va-pwa-menu-shortcut="1"]')) return;

        const buttons = Array.from(sheet.querySelectorAll('button, a'));
        const refBtn =
            buttons.find((b) => (b.textContent || '').toLowerCase().includes('hướng dẫn học')) ||
            buttons.find((b) => (b.textContent || '').toLowerCase().includes('tâm sự tác giả'));
        if (!refBtn || !refBtn.parentNode) return;

        // Nhân bản ô sẵn có để giữ khớp 100% bo góc, màu sắc và lưới của mobile_shell.js
        const shortcut = refBtn.cloneNode(true);
        shortcut.removeAttribute('id');
        shortcut.removeAttribute('onclick');
        shortcut.dataset.vaPwaMenuShortcut = '1';
        shortcut.title = 'Hướng dẫn cài ViệtAnh Master ra màn hình chính điện thoại';

        // Đổi icon sang điện thoại nhưng giữ nguyên cỡ chữ & màu sắc gốc của theme
        const icon = shortcut.querySelector('i');
        if (icon) {
            const keepClasses = Array.from(icon.classList).filter(
                (c) =>
                    !c.startsWith('fa-') ||
                    /^(fa-solid|fa-regular|fa-brands|fa-fw|fa-xs|fa-sm|fa-lg|fa-xl|fa-2xl)$/.test(c)
            );
            if (!keepClasses.includes('fa-solid')) keepClasses.unshift('fa-solid');
            keepClasses.push('fa-mobile-screen-button');
            icon.className = keepClasses.join(' ');
        }

        // Đổi chữ tiêu đề (và dòng mô tả phụ nếu ô có 2 dòng)
        const textEls = Array.from(shortcut.querySelectorAll('span, p, div')).filter(
            (el) => el.children.length === 0 && (el.textContent || '').trim().length > 0
        );
        if (textEls.length > 0) {
            textEls[0].textContent = 'Cài app ra màn hình';
            if (textEls.length > 1) {
                textEls[1].textContent = 'Thêm ra MH chính iPhone / Android';
            }
        } else {
            shortcut.innerHTML =
                '<i class="fa-solid fa-mobile-screen-button"></i> <span>Cài app ra màn hình</span>';
        }

        shortcut.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            closeMobileMenuSheet(sheet);
            setTimeout(() => openPwaInstallGuide({ fromOnboarding: false }), 60);
        });

        refBtn.insertAdjacentElement('afterend', shortcut);
    }

    function init() {
        hookOnboardingOpener();
        patchOnboardingButton();
        mountMobileMenuShortcut();

        // Theo dõi khi modal chào mừng hoặc Menu điện thoại được render
        const observer = new MutationObserver(() => {
            patchOnboardingButton();
            mountMobileMenuShortcut();
        });
        observer.observe(document.body, { childList: true, subtree: true });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => setTimeout(init, 100));
    } else {
        setTimeout(init, 100);
    }

    window.VA_PWA_GUIDE = {
        open: openPwaInstallGuide,
        close: closePwaInstallGuide,
        setPlatform,
        installNow: triggerNativeInstall,
        finishAndStart
    };
    window.openPwaInstallGuide = openPwaInstallGuide;
})();