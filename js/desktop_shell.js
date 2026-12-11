/**
 * DESKTOP SHELL (js/desktop_shell.js)
 * Sidebar trái cố định + Thanh tra nhanh 3.299 từ trên Header cho màn hình máy tính (>= 769px)
 */
(function () {
    function isDesktop() {
        return window.innerWidth >= 769;
    }

    // 1. Tạo Sidebar cố định bên trái
    function mountDesktopSidebar() {
        if (document.getElementById('va-desktop-sidebar')) return;

        const sidebar = document.createElement('aside');
        sidebar.id = 'va-desktop-sidebar';
        sidebar.innerHTML = `
            <!-- Đầu Sidebar: Logo -->
            <div class="va-ds-header">
                <div class="va-ds-brand" onclick="switchTab('home')">
                    <div class="va-ds-logo" style="background:transparent; box-shadow:none; padding:0; overflow:visible;"><img src="./icons/logo-va.svg" alt="ViệtAnh Master" style="width:100%; height:100%; object-fit:contain; display:block;"></div>
                    <div class="va-ds-brand-text">
                        <div class="va-ds-title"><span class="va-brand-vietanh">ViệtAnh</span> <span class="va-brand-master">Master</span></div>
                        <div class="va-ds-sub va-brand-slogan">Tự học chắc gốc A1–B1</div>
                    </div>
                </div>
            </div>

            <!-- Nút thu gọn tròn nổi bám viền phải Sidebar -->
            <button type="button" id="va-ds-collapse-btn" class="va-ds-collapse-btn" title="Thu gọn / Mở rộng thanh bên">
                <i class="fa-solid fa-chevron-left"></i>
            </button>

            <!-- Danh mục điều hướng cuộn mượt -->
            <nav class="va-ds-nav">
                <button type="button" class="va-ds-item" data-ds-key="home" onclick="vaDesktopNav('home')">
                    <i class="fa-solid fa-house"></i><span>Trang chủ</span>
                </button>
                <button type="button" class="va-ds-item" data-ds-key="roadmap" onclick="vaDesktopNav('roadmap')">
                    <i class="fa-solid fa-map-location-dot"></i><span>Sơ đồ học</span>
                </button>

                <div class="va-ds-group-label">LUYỆN TẬP</div>
                <button type="button" class="va-ds-item" data-ds-key="topic" onclick="vaDesktopNav('topic')">
                    <i class="fa-solid fa-layer-group"></i><span>Chủ đề tự do</span>
                </button>
                <button type="button" class="va-ds-item" data-ds-key="dictionary" onclick="vaDesktopNav('dictionary')">
                    <i class="fa-solid fa-book"></i><span>Từ điển 3K</span>
                </button>
                <button type="button" class="va-ds-item" data-ds-key="warmup" onclick="vaDesktopNav('warmup')">
                    <i class="fa-solid fa-fire"></i><span>1000 từ cốt lõi</span>
                </button>
                <button type="button" class="va-ds-item" data-ds-key="quiz60" onclick="vaDesktopNav('quiz60')">
                    <i class="fa-solid fa-bolt"></i><span>Phản xạ 60s</span>
                </button>
                <button type="button" class="va-ds-item" data-ds-key="cloze" onclick="vaDesktopNav('cloze')">
                    <i class="fa-solid fa-puzzle-piece"></i><span>Điền từ ngữ cảnh</span>
                </button>
                <button type="button" class="va-ds-item" data-ds-key="podcast" onclick="vaDesktopNav('podcast')">
                  <i class="fa-solid fa-headphones"></i><span>Podcast / Truyện</span>
                </button>

                <div class="va-ds-group-label">THƯ VIỆN CÁ NHÂN</div>
                <button type="button" class="va-ds-item" data-ds-key="notebook" onclick="vaDesktopNav('notebook')">
                    <i class="fa-solid fa-bookmark"></i><span>Sổ tay</span>
                    <span id="va-ds-notebook-badge" class="va-ds-badge">0</span>
                </button>
                <button type="button" class="va-ds-item" data-ds-key="review" onclick="vaDesktopNav('review')">
                    <i class="fa-solid fa-brain"></i><span>Hộp ôn tập</span>
                    <span id="va-ds-review-badge" class="va-ds-badge va-ds-badge-rose" style="display:none;">0</span>
                </button>
               
                <button type="button" class="va-ds-item" onclick="typeof openOnboardingGuide === 'function' && openOnboardingGuide()">
                     <i class="fa-solid fa-compass"></i><span>Hướng dẫn học</span>
                </button>
                <button type="button" class="va-ds-item" onclick="typeof openFeedbackModal === 'function' && openFeedbackModal()">
                     <i class="fa-solid fa-comment-dots"></i><span>Góp ý & Đóng góp</span>
                </button>
            </nav>

            <!-- Chân Sidebar ghim cố định sát đáy -->
            <div class="va-ds-footer">
                <button type="button" class="va-ds-author-btn" onclick="typeof toggleAuthorModal === 'function' && toggleAuthorModal(true)">
                    <span>💌</span><span>Tâm sự tác giả</span>
                </button>
                <div class="va-ds-profile-row">
                    <button type="button" class="va-ds-profile-btn" onclick="vaDesktopNav('profile')" title="Hồ sơ học viên">
                        <span class="va-ds-avatar" id="va-ds-avatar">H</span>
                        <span class="va-ds-username" id="va-ds-username">Học viên ViệtAnh</span>
                    </button>
                    <button type="button" id="va-ds-theme-btn" class="va-ds-icon-btn" onclick="vaToggleDesktopTheme()" title="Đổi giao diện Sáng / Tối">
                        <i class="fa-solid fa-moon"></i>
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(sidebar);

        // Nút thu gọn Sidebar
        const collapseBtn = document.getElementById('va-ds-collapse-btn');
        if (localStorage.getItem('va_ds_collapsed') === '1') {
            document.body.classList.add('va-ds-collapsed');
        }
        collapseBtn?.addEventListener('click', () => {
            document.body.classList.toggle('va-ds-collapsed');
            localStorage.setItem('va_ds_collapsed', document.body.classList.contains('va-ds-collapsed') ? '1' : '0');
        });
    }

    // 2. Gắn thanh Tra nhanh từ Anh - Việt (3.299 từ) vào Header Desktop
    function mountDesktopHeaderSearch() {
        const headerInner = document.querySelector('header > div');
        if (!headerInner || document.getElementById('va-desktop-dict-search-wrap')) return;

        const wrap = document.createElement('div');
        wrap.id = 'va-desktop-dict-search-wrap';
        wrap.className = 'va-ds-header-search';
        wrap.innerHTML = `
            <i class="fa-solid fa-magnifying-glass va-ds-search-icon"></i>
            <input id="va-desktop-dict-input" type="search" autocomplete="off" placeholder="Tra nhanh từ Anh – Việt (3.299 từ)..." />
            <div id="va-desktop-dict-dropdown" class="va-ds-dict-dropdown hidden"></div>
        `;

        headerInner.insertBefore(wrap, headerInner.firstChild);

        const input = document.getElementById('va-desktop-dict-input');
        const dropdown = document.getElementById('va-desktop-dict-dropdown');

        function renderQuickDictResults(query) {
            const q = (query || '').trim().toLowerCase();
            if (!q || typeof window.VA_DICTIONARY_CORE !== 'object' || !window.VA_DICTIONARY_CORE) {
                dropdown.classList.add('hidden');
                dropdown.innerHTML = '';
                return;
            }

            const entries = Object.entries(window.VA_DICTIONARY_CORE);
            const matches = [];
            const seen = new Set();

        for (let i = 0; i < entries.length; i++) {
            const [word, info] = entries[i];
            const wLower = word.toLowerCase();
            const vi = (info.vi || '').toLowerCase();
            if (wLower.startsWith(q) || wLower.includes(q) || vi.includes(q)) {
                matches.push({ word, ...info, exact: wLower === q ? 2 : (wLower.startsWith(q) ? 1 : 0) });
                seen.add(wLower);
            }
        }

            const pvList = Array.isArray(window.VA_PHRASAL_VERBS) ? window.VA_PHRASAL_VERBS : [];
        for (let i = 0; i < pvList.length; i++) {
            const pv = pvList[i];
            if (!pv || !pv.term) continue;
            const wLower = pv.term.toLowerCase();
            if (seen.has(wLower)) continue;
            const vi = (pv.vi || '').toLowerCase();
            if (wLower.startsWith(q) || wLower.includes(q) || vi.includes(q)) {
                matches.push({ word: pv.term, ...pv, exact: wLower === q ? 2 : (wLower.startsWith(q) ? 1 : 0) });
                seen.add(wLower);
            }
        }

        // Nếu người dùng gõ biến thể (VD: managers, meant, worked), tự đẩy nguyên mẫu chuẩn lên đầu danh sách
        if (window.VA_LEMMA_RESOLVER && typeof window.VA_LEMMA_RESOLVER.resolve === 'function') {
            const resolvedQ = window.VA_LEMMA_RESOLVER.resolve(q);
            const lemmaLow = resolvedQ && resolvedQ.lemma ? resolvedQ.lemma.toLowerCase() : '';
            if (lemmaLow && lemmaLow !== q && window.VA_DICTIONARY_CORE[lemmaLow] && !seen.has(lemmaLow)) {
                matches.push({ word: resolvedQ.lemma, ...window.VA_DICTIONARY_CORE[lemmaLow], exact: 3 });
                seen.add(lemmaLow);
            }
        }

        matches.sort((a, b) => b.exact - a.exact || a.word.length - b.word.length);
        const top = matches.slice(0, 20);

            if (top.length === 0) {
                const rawQ = (query || '').trim();
                const safeQ = rawQ.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
                dropdown.innerHTML = `
                    <div class="va-ds-dict-empty" style="display:flex; flex-direction:column; align-items:center; gap:8px; padding:14px 12px;">
                        <span>Không tìm thấy từ "<strong>${safeQ}</strong>" trong kho 3.299 từ.</span>
                        <button type="button" onclick="window.__vaQuickAddOutsideDict && window.__vaQuickAddOutsideDict('${encodeURIComponent(rawQ)}')"
                            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold transition-all">
                            <i class="fa-solid fa-plus text-[10px]"></i>
                            <span>Thêm nhanh "${safeQ}" vào Sổ tay</span>
                        </button>
                    </div>
                `;
                dropdown.classList.remove('hidden');
                return;
            }

            dropdown.innerHTML = top.map(item => {
                const safeWord = item.word.replace(/'/g, "\\'");
                const safeVi = (item.vi || '').replace(/'/g, "\\'");
                const alreadySaved = Boolean(window.VA_STORAGE && window.VA_STORAGE.vocab && window.VA_STORAGE.vocab.has(item.word));
                const saveActionBtn = alreadySaved
                    ? `<button type="button" disabled title="Đã lưu trong Sổ tay"><i class="fa-solid fa-check text-emerald-600"></i></button>`
                    : `<button type="button" onclick="saveWordToVocabBank && saveWordToVocabBank('${safeWord}', '${safeVi}', this, { source: 'desktop_search' })" title="Lưu vào Sổ tay"><i class="fa-solid fa-plus"></i></button>`;
                return `
                    <div class="va-ds-dict-row">
                        <div class="va-ds-dict-info">
                            <div class="va-ds-dict-top">
                                <span class="va-ds-dict-word">${item.word}</span>
                                <span class="va-ds-dict-ipa">${item.ipa || ''}</span>
                                ${item.level ? `<span class="va-ds-dict-lvl">${item.level}</span>` : ''}
                            </div>
                            <div class="va-ds-dict-vi">${item.vi || ''}</div>
                        </div>
                        <div class="va-ds-dict-actions">
                            <button type="button" onclick="speakText && speakText('${safeWord}', this, 0.9)" title="Nghe phát âm"><i class="fa-solid fa-volume-high"></i></button>
                            ${saveActionBtn}
                            <button type="button" onclick="openWordDetailModal('${encodeURIComponent(item.word)}')" title="Xem chi tiết nhiều nghĩa">
                                <i class="fa-solid fa-circle-info"></i>
                            </button>
                        </div>
                    </div>
                `;
            }).join('');
            dropdown.classList.remove('hidden');
        }

        input.addEventListener('input', (e) => renderQuickDictResults(e.target.value));
        input.addEventListener('focus', (e) => {
            if (e.target.value.trim()) renderQuickDictResults(e.target.value);
        });
        document.addEventListener('click', (e) => {
            if (!wrap.contains(e.target)) dropdown.classList.add('hidden');
        });
    }

    // 3. Điều hướng từ Sidebar
    window.vaDesktopNav = function (key) {
        if (key === 'home') {
            typeof switchTab === 'function' && switchTab('home');
        } else if (key === 'roadmap') {
            typeof switchTab === 'function' && switchTab('practice');
            typeof switchPracticeMode === 'function' && switchPracticeMode('structure');
            typeof switchStructureViewMode === 'function' && switchStructureViewMode('roadmap');
        } else if (key === 'topic') {
            typeof switchTab === 'function' && switchTab('practice');
            typeof switchPracticeMode === 'function' && switchPracticeMode('topic');
        } else if (key === 'dictionary') {
            const dictBtn = document.getElementById('nav-dictionary-btn');
            if (dictBtn) dictBtn.click();
            else if (typeof switchTab === 'function') switchTab('dictionary');
        } else if (key === 'quiz60') {
            if (typeof openVocabQuizModal === 'function') openVocabQuizModal();
            else if (typeof startVocabQuiz === 'function') startVocabQuiz();
            else {
                const quizBtn = document.querySelector('[onclick*="Quiz"], [onclick*="quiz"]');
                if (quizBtn) quizBtn.click();
            }
        } else if (key === 'cloze') {
            typeof switchTab === 'function' && switchTab('cloze');
        } else if (key === 'warmup') {
            typeof switchTab === 'function' && switchTab('warmup');    
        } else if (key === 'podcast') {
            if (window.VA_PODCAST_HUB && typeof window.VA_PODCAST_HUB.open === 'function') {
                window.VA_PODCAST_HUB.open();
            }
        } else if (key === 'notebook') {
            typeof switchTab === 'function' && switchTab('notebook');
        } else if (key === 'review') {
            typeof switchTab === 'function' && switchTab('review');
       
        } else if (key === 'profile') {
            typeof switchTab === 'function' && switchTab('profile');
        }
        setTimeout(syncDesktopSidebarState, 80);
    };

    // 4. Đổi Sáng / Tối từ chân Sidebar
    window.vaToggleDesktopTheme = function () {
        const isDark = document.documentElement.classList.toggle('va-dark');
        localStorage.setItem('va_theme', isDark ? 'dark' : 'light');
        syncDesktopSidebarState();
    };

    // 5. Đồng bộ trạng thái Active, Badge số & Icon Sáng/Tối
    function syncDesktopSidebarState() {
        const nbSrc = document.getElementById('notebook-badge');
        const nbDst = document.getElementById('va-ds-notebook-badge');
        if (nbSrc && nbDst) nbDst.textContent = nbSrc.textContent || '0';

        const rvSrc = document.getElementById('review-badge-count');
        const rvDst = document.getElementById('va-ds-review-badge');
        if (rvSrc && rvDst) {
            const count = parseInt(rvSrc.textContent || '0', 10) || 0;
            rvDst.textContent = count;
            rvDst.style.display = count > 0 ? 'inline-flex' : 'none';
        }

        const themeBtn = document.getElementById('va-ds-theme-btn');
        if (themeBtn) {
            const isDark = document.documentElement.classList.contains('va-dark');
            themeBtn.innerHTML = isDark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
        }

        // Xác định mục đang Active
        let activeKey = 'home';
        const isVisible = (id) => {
            const el = document.getElementById(id);
            return el && !el.classList.contains('hidden');
        };
        if (isVisible('view-notebook')) activeKey = 'notebook';
        else if (isVisible('view-review')) activeKey = 'review';
        else if (isVisible('view-dictionary') || isVisible('view-vocab-library')) activeKey = 'dictionary';
        else if (isVisible('view-cloze')) activeKey = 'cloze';
        else if (isVisible('view-podcast')) activeKey = 'podcast';
        else if (isVisible('view-warmup')) activeKey = 'warmup';
        else if (isVisible('view-practice')) {
            activeKey = isVisible('topic-mode-container') ? 'topic' : 'roadmap';
        }

        document.querySelectorAll('#va-desktop-sidebar .va-ds-item').forEach(btn => {
            btn.classList.toggle('is-active', btn.dataset.dsKey === activeKey);
        });
    }

    function init() {
        mountDesktopSidebar();
        mountDesktopHeaderSearch();
        syncDesktopSidebarState();

        // Tự đồng bộ lại mỗi khi người dùng bấm chuyển tab hoặc lưu từ
        document.addEventListener('click', () => {
            if (isDesktop()) setTimeout(syncDesktopSidebarState, 100);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();