/**
 * SRS VOCAB UI (js/srs_vocab_ui.js)
 * Tầng Giao diện & Kết nối vào màn hình Hộp ôn tập (#view-review) cho cả Desktop & Mobile
 */
(function () {
    function srsGetRaw(key, fallback = '') {
        if (window.VA_STORAGE) return window.VA_STORAGE.getRaw(key, fallback);
        try { const v = localStorage.getItem(key); return v === null ? fallback : v; } catch (e) { return fallback; }
    }
    function srsSetRaw(key, val) {
        if (window.VA_STORAGE) { window.VA_STORAGE.setRaw(key, val); return; }
        try { localStorage.setItem(key, String(val)); } catch (e) {}
    }
    function srsGetJSON(key, fallback) {
        if (window.VA_STORAGE) return window.VA_STORAGE.getJSON(key, fallback);
        try { const r = localStorage.getItem(key); return r ? JSON.parse(r) : fallback; } catch (e) { return fallback; }
    }
    const uiState = {
        activeSubTab: 'sentences', // 'sentences' | 'vocab_srs'
        boxFilter: 'due',          // 'due' | 'all' | '1' | '2' | '3' | '4'
        sessionMode: 'due',
        sessionPoolTotal: 0,
        inSession: false,
        sessionCompleted: false,
        queue: [],
        idx: 0,
        answered: false,
        lastEval: null,
        lastInput: '',
        hintStep: 0,
        usedHint: false,
        showBox2Vi: false,
        hideBox3Vi: srsGetRaw('va_srs_box3_hide_vi', '0') === '1',
        showBox4Vi: false,
        autoSpeakOnCorrect: srsGetRaw('va_srs_auto_speak', '1') !== '0',
        sessionXP: 0,
        correctCount: 0
    };
    
    function readVocabBank() {
        if (window.VA_STORAGE?.vocab) return window.VA_STORAGE.vocab.getAll();
        return srsGetJSON('va_vocab_bank', []) || [];
    }

    function writeVocabBank(list) {
        if (window.VA_STORAGE?.vocab) window.VA_STORAGE.vocab.saveAll(list);
        else { try { localStorage.setItem('va_vocab_bank', JSON.stringify(list)); } catch (e) {} }
        if (typeof window.updateNotebookBadge === 'function') window.updateNotebookBadge();
    }

    function escapeHtml(str) {
        return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function getCachedCollocationsForWord(word) {
        const key = String(word || '').trim().toLowerCase();
        if (!key) return [];
        let cached = null;
        if (window.WordDetailService && typeof window.WordDetailService.getCachedSync === 'function') {
            cached = window.WordDetailService.getCachedSync(key);
        } else {
            try {
                const map = JSON.parse(localStorage.getItem('va_word_detail_cache_v1') || '{}');
                cached = map[key] || null;
            } catch (e) {
                cached = null;
            }
        }
        if (!cached || !Array.isArray(cached.collocations)) return [];
        return cached.collocations.filter(c => c && c.en).slice(0, 2);
    }

    // CSS chế độ tập trung trên Mobile: ẩn banner đỏ cam & 2 tab khi đang ở trong phòng ôn SRS (giữ lại thanh Header trắng trên cùng)
    function injectMobileFocusStyles() {
        if (document.getElementById('va-srs-mobile-focus-style')) return;
        const style = document.createElement('style');
        style.id = 'va-srs-mobile-focus-style';
        style.textContent = `
            @media (max-width: 768px) {
                body.va-in-srs-session #view-review [data-va-review-hero="1"],
                body.va-in-srs-session #va-review-mode-switcher {
                    display: none !important;
                }
                body.va-in-srs-session #view-review {
                    margin-top: 0 !important;
                }
                body.va-in-srs-session main {
                    padding-top: 0.75rem !important;
                }
                body.va-in-srs-session #va-srs-vocab-panel {
                    margin-top: 0 !important;
                }
            }
        `;
        document.head.appendChild(style);
    }

    function syncMobileSrsFocusClass() {
        const viewReview = document.getElementById('view-review');
        const isReviewVisible = Boolean(viewReview && !viewReview.classList.contains('hidden'));
        const isFocusActive = isReviewVisible && uiState.activeSubTab === 'vocab_srs' && (uiState.inSession || uiState.sessionCompleted);
        document.body.classList.toggle('va-in-srs-session', isFocusActive);
    }

    let reviewVisibilityObserverBound = false;
    function bindReviewVisibilityObserver() {
        if (reviewVisibilityObserverBound) return;
        const viewReview = document.getElementById('view-review');
        if (!viewReview) return;
        reviewVisibilityObserverBound = true;
        const obs = new MutationObserver(() => {
            syncMobileSrsFocusClass();
        });
        obs.observe(viewReview, { attributes: true, attributeFilter: ['class'] });
    }

    // Tự động chèn thanh chuyển đổi 2 tab + vùng chứa SRS vào #view-review
    function ensureSrsContainerInReview() {
        injectMobileFocusStyles();
        bindReviewVisibilityObserver();
        const viewReview = document.getElementById('view-review');
        if (!viewReview) return null;

        const firstEl = viewReview.firstElementChild;
        if (firstEl && firstEl.id !== 'va-review-mode-switcher' && firstEl.id !== 'va-srs-vocab-panel') {
            firstEl.setAttribute('data-va-review-hero', '1');
        }

        if (!document.getElementById('va-review-mode-switcher')) {
            const switcher = document.createElement('div');
            switcher.id = 'va-review-mode-switcher';
            switcher.className = 'flex items-center gap-1.5 p-1.5 rounded-2xl bg-slate-100 border border-slate-200/80 max-w-md mb-4';
            switcher.innerHTML = `
                <button id="va-rev-tab-sentences" type="button" onclick="window.vaSwitchReviewSubTab('sentences')"
                    class="flex-1 py-2 px-3 rounded-xl text-xs sm:text-sm font-extrabold bg-white text-indigo-700 shadow-2xs transition-all">
                    <i class="fa-solid fa-quote-left mr-1.5"></i>Ôn mẫu câu
                </button>
                <button id="va-rev-tab-vocab" type="button" onclick="window.vaSwitchReviewSubTab('vocab_srs')"
                    class="flex-1 py-2 px-3 rounded-xl text-xs sm:text-sm font-bold text-slate-600 hover:text-indigo-700 transition-all">
                    <i class="fa-solid fa-layer-group mr-1.5"></i>Ôn từ vựng (SRS)
                    <span id="va-srs-due-pill" class="ml-1 px-1.5 py-0.5 rounded-full text-[10px] bg-rose-500 text-white hidden">0</span>
                </button>
            `;
            const anchor = document.getElementById('review-sentence-guide') || document.getElementById('review-filter-bar') || document.getElementById('review-page-list');
            if (anchor && anchor.parentElement) {
                anchor.parentElement.insertBefore(switcher, anchor);
            } else {
                viewReview.prepend(switcher);
            }
        }

        let srsPanel = document.getElementById('va-srs-vocab-panel');
        if (!srsPanel) {
            srsPanel = document.createElement('div');
            srsPanel.id = 'va-srs-vocab-panel';
            srsPanel.className = 'hidden space-y-4';
            const switcher = document.getElementById('va-review-mode-switcher');
            switcher.insertAdjacentElement('afterend', srsPanel);
        }
        return srsPanel;
    }

    function updateDuePill() {
        const pill = document.getElementById('va-srs-due-pill');
        if (!pill || !window.SrsVocabEngine) return;
        const stats = window.SrsVocabEngine.getBoxStats(readVocabBank());
        pill.textContent = stats.dueTotal;
        pill.classList.toggle('hidden', stats.dueTotal === 0);
    }

    function getSentenceReviewElements() {
        const viewReview = document.getElementById('view-review');
        const els = [];
        const audioBtn = document.getElementById('review-page-audio-btn');
        if (audioBtn) els.push(audioBtn);

        if (viewReview) {
            const heroBanner = viewReview.firstElementChild;
            Array.from(viewReview.children).forEach(el => {
                if (
                    el === heroBanner ||
                    el.id === 'va-review-mode-switcher' ||
                    el.id === 'va-srs-vocab-panel'
                ) return;
                els.push(el);
            });
        }
        return els;
    }

    function enforceActiveReviewSubTab() {
        if (uiState.activeSubTab === 'vocab_srs') {
            getSentenceReviewElements().forEach(el => el.classList.add('hidden'));
            const srsPanel = document.getElementById('va-srs-vocab-panel');
            if (srsPanel) srsPanel.classList.remove('hidden');
        }
    }

    window.vaSwitchReviewSubTab = function (tab) {
        uiState.activeSubTab = tab === 'vocab_srs' ? 'vocab_srs' : 'sentences';
        const srsPanel = ensureSrsContainerInReview();
        const btnSent = document.getElementById('va-rev-tab-sentences');
        const btnVocab = document.getElementById('va-rev-tab-vocab');

        const activeCls = 'flex-1 py-2 px-3 rounded-xl text-xs sm:text-sm font-extrabold bg-white text-indigo-700 shadow-2xs transition-all';
        const inactiveCls = 'flex-1 py-2 px-3 rounded-xl text-xs sm:text-sm font-bold text-slate-600 hover:text-indigo-700 transition-all';

        if (uiState.activeSubTab === 'vocab_srs') {
            if (btnVocab) btnVocab.className = activeCls;
            if (btnSent) btnSent.className = inactiveCls;
            enforceActiveReviewSubTab();
            if (srsPanel) renderSrsPanel();
        } else {
            if (btnSent) btnSent.className = activeCls;
            if (btnVocab) btnVocab.className = inactiveCls;
            if (srsPanel) srsPanel.classList.add('hidden');
            getSentenceReviewElements().forEach(el => el.classList.remove('hidden'));
            if (typeof window.renderReviewPage === 'function') window.renderReviewPage();
        }
        updateDuePill();
        syncMobileSrsFocusClass();
    };

    window.syncSrsVocabTabInReview = function () {
        ensureSrsContainerInReview();
        updateDuePill();
        if (uiState.activeSubTab === 'vocab_srs') {
            enforceActiveReviewSubTab();
            renderSrsPanel();
            setTimeout(enforceActiveReviewSubTab, 50);
        }
    };

    if (typeof window.renderReviewPage === 'function' && !window.renderReviewPage._vaSrsWrapped) {
        const origRenderReviewPage = window.renderReviewPage;
        window.renderReviewPage = function () {
            const res = origRenderReviewPage.apply(this, arguments);
            if (uiState.activeSubTab === 'vocab_srs') {
                enforceActiveReviewSubTab();
            }
            return res;
        };
        window.renderReviewPage._vaSrsWrapped = true;
    }

    window.vaOpenSrsVocabReview = function () {
        if (typeof window.switchTab === 'function') {
            window.switchTab('review');
        }
        setTimeout(() => {
            if (typeof window.vaSwitchReviewSubTab === 'function') {
                window.vaSwitchReviewSubTab('vocab_srs');
            }
        }, 30);
    };

    window.vaOpenSrsForWord = function (vocabId) {
        if (typeof window.switchTab === 'function') {
            window.switchTab('review');
        }
        setTimeout(() => {
            if (typeof window.vaSwitchReviewSubTab === 'function') {
                window.vaSwitchReviewSubTab('vocab_srs');
            }
            startSrsSession('due', vocabId);
        }, 40);
    };

   function shuffleList(arr) {
        const copy = [...arr];
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }

    function startSrsSession(filter = 'due', priorityId = null) {
        const bank = readVocabBank();
        const filtered = bank.filter(item => {
            if (!item || item.foreverMastered) return false; // Cách B: loại hẳn Thuộc vĩnh viễn khỏi mọi phiên ôn
            if (filter === 'due') return window.SrsVocabEngine.isDueForReview(item);
            if (filter === 'all') return true;
            return String(window.SrsVocabEngine.getVocabBox(item)) === String(filter);
        });

        if (filtered.length === 0) {
            if (typeof showToast === 'function') showToast('Không có từ nào trong nhóm này để ôn!', 'info');
            return;
        }

        // Xáo trộn trước để tránh kẹt mãi 15 từ đầu ở "Ôn tự do tất cả" hoặc Hộp có >15 từ
        const ordered = shuffleList(filtered);
        if (filter === 'due') {
            // Phiên đến hạn: ưu tiên Hộp thấp trước, cùng Hộp thì ưu tiên từ quá hạn lâu hơn trước
            ordered.sort((a, b) => {
                const boxDiff = window.SrsVocabEngine.getVocabBox(a) - window.SrsVocabEngine.getVocabBox(b);
                if (boxDiff !== 0) return boxDiff;
                const dueA = a.nextReviewDue ? new Date(a.nextReviewDue).getTime() : 0;
                const dueB = b.nextReviewDue ? new Date(b.nextReviewDue).getTime() : 0;
                return dueA - dueB;
            });
        }

        if (priorityId) {
            const pIdx = ordered.findIndex(item => item.id === priorityId);
            if (pIdx > 0) {
                const [picked] = ordered.splice(pIdx, 1);
                ordered.unshift(picked);
            }
        }

        const extraSources = {
            warmupPacks: window.VA_WARMUP_PACKS || [],
            phrasalVerbs: window.VA_PHRASAL_VERBS || []
        };

        uiState.inSession = true;
        uiState.sessionCompleted = false;
        uiState.sessionMode = String(filter);
        uiState.sessionPoolTotal = ordered.length;
        uiState.queue = ordered.slice(0, 15).map(item => {
            const q = window.SrsVocabEngine.buildReviewQuestion(item, bank, window.VA_DICTIONARY_CORE || {}, extraSources);
            q._isDueAtStart = window.SrsVocabEngine.isDueForReview(item);
            return q;
        });
        uiState.idx = 0;
        uiState.answered = false;
        uiState.lastEval = null;
        uiState.lastInput = '';
        uiState.hintStep = 0;
        uiState.usedHint = false;
        uiState.showBox2Vi = false;
        uiState.showBox4Vi = false;
        uiState.sessionXP = 0;
        uiState.correctCount = 0;
        renderSrsPanel();
    }

    

    function submitSrsAnswer(userInput) {
        if (uiState.answered) return;
        const q = uiState.queue[uiState.idx];
        if (!q) return;

        const res = window.SrsVocabEngine.evaluateAnswer(q, userInput, { usedHint: uiState.usedHint });
        uiState.answered = true;
        uiState.lastEval = res;
        uiState.lastInput = userInput;

        if (res.isCorrect) {
            uiState.correctCount += 1;
            uiState.sessionXP += res.xpGain;
            if (res.xpGain > 0 && typeof addXP === 'function') addXP(res.xpGain);
            if (typeof recordDailyPracticeActivity === 'function') recordDailyPracticeActivity();
        }

        // Cập nhật thẳng vào va_vocab_bank
        const bank = readVocabBank();
        const target = bank.find(v => v.id === q.id);
        if (target) {
            Object.assign(target, res.patch);
            writeVocabBank(bank);
        }

        updateDuePill();
        renderSrsPanel();

        // Tận dụng "3 giây vàng": tự đọc trọn câu 1 lần khi làm đúng (nếu người dùng đang bật Tự đọc)
        if (res.isCorrect && uiState.autoSpeakOnCorrect && (q.fullSentence || q.word)) {
            setTimeout(() => {
                if (uiState.inSession && uiState.answered) {
                    window.vaSrsSpeakCurrentSentence(null);
                }
            }, 140);
        }
    }

    function nextSrsCard() {
        if (uiState.idx + 1 >= uiState.queue.length) {
            uiState.inSession = false;
            uiState.sessionCompleted = true;
        } else {
            uiState.idx += 1;
            uiState.answered = false;
            uiState.lastEval = null;
            uiState.lastInput = '';
            uiState.hintStep = 0;
            uiState.usedHint = false;
            uiState.showBox2Vi = false;
            uiState.showBox4Vi = false;
        }
        renderSrsPanel();
    }

    function getContextSourceBadge(source) {
        if (source === 'user') {
            return `<span class="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-indigo-50 text-indigo-700 border border-indigo-200/80"><i class="fa-solid fa-microphone-lines mr-1 text-[9px]"></i>Câu của bạn</span>`;
        }
        if (source === 'warmup' || source === 'warmup_cross') {
            return `<span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-teal-50 text-teal-700 border border-teal-200/80"><i class="fa-solid fa-sparkles mr-1 text-[9px]"></i>Ngữ cảnh 1000 từ</span>`;
        }
        if (source === 'phrasal' || source === 'phrasal_cross' || source === 'dict_cross') {
            return `<span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200/80"><i class="fa-solid fa-shuffle mr-1 text-[9px]"></i>Ngữ cảnh mới</span>`;
        }
        return '';
    }

    function renderSrsPanel() {
        const panel = document.getElementById('va-srs-vocab-panel');
        if (!panel || !window.SrsVocabEngine) return;
        syncMobileSrsFocusClass();

        const bank = readVocabBank();
        const stats = window.SrsVocabEngine.getBoxStats(bank);

        // 1. Màn hình trống nếu chưa lưu từ nào
        if (bank.length === 0) {
            panel.innerHTML = `
                <div class="bg-white rounded-3xl p-8 border border-slate-200 text-center space-y-3">
                    <div class="w-14 h-14 mx-auto rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-2xl">
                        <i class="fa-solid fa-layer-group"></i>
                    </div>
                    <h3 class="text-base sm:text-lg font-extrabold text-slate-900">Chưa có từ vựng nào để ôn</h3>
                    <p class="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">Hãy lưu từ vựng từ Từ điển 3K hoặc khi luyện dịch để kích hoạt Hộp ôn tập thông minh 4 cấp độ nhé.</p>
                    <button type="button" onclick="switchTab('dictionary')" class="px-5 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold">
                        Mở Từ điển 3K
                    </button>
                </div>`;
            return;
        }

        // 1.5. Màn hình Tổng kết sau khi hoàn thành 1 phiên ôn
        if (uiState.sessionCompleted) {
            const totalDone = uiState.queue.length;
            const correct = uiState.correctCount;
            const pct = totalDone > 0 ? Math.round((correct / totalDone) * 100) : 0;
            const xp = uiState.sessionXP;
            const mode = uiState.sessionMode;

            let iconClass = 'fa-flag-checkered text-indigo-600';
            let iconBg = 'bg-indigo-50 border-indigo-200';
            let headline = 'Hoàn thành phiên ôn!';
            let subtext = '';
            let primaryBtn = '';

            if (mode === 'due') {
                if (stats.dueTotal > 0) {
                    headline = `Hoàn thành lượt ôn ${totalDone} thẻ!`;
                    subtext = `Hôm nay vẫn còn <strong>${stats.dueTotal} từ</strong> đến hạn đang chờ bạn xử lý nốt.`;
                    const nextBatch = stats.dueTotal > 15 ? `15/${stats.dueTotal}` : stats.dueTotal;
                    primaryBtn = `
                        <button type="button" onclick="window.vaSrsStart('due')" class="px-5 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold shadow-xs transition-all">
                            <i class="fa-solid fa-play mr-1.5"></i>Ôn tiếp (${nextBatch} từ còn lại)
                        </button>`;
                } else {
                    iconClass = 'fa-trophy text-emerald-600';
                    iconBg = 'bg-emerald-50 border-emerald-200';
                    headline = 'Xuất sắc! Đã xong 100% lịch ôn hôm nay';
                    subtext = 'Tất cả từ đến hạn đã được xếp lịch ôn tự động theo đường cong trí nhớ.';
                    if (stats.activeTotal > 0) {
                        primaryBtn = `
                            <button type="button" onclick="window.vaSrsStart('all')" class="px-4 py-2.5 rounded-2xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs sm:text-sm font-extrabold transition-all">
                                <i class="fa-solid fa-shuffle mr-1.5 text-[11px]"></i>Ôn tự do thêm
                            </button>`;
                    }
                }
            } else if (mode === 'all') {
                headline = `Hoàn thành lượt Ôn tự do (${totalDone} thẻ)!`;
                subtext = xp > 0
                    ? `Bạn nhận được <strong>+${xp} XP</strong> từ các từ đến hạn; các từ ôn sớm vẫn giữ nguyên lịch cũ.`
                    : 'Lượt ôn giúp củng cố phản xạ từ vựng — lịch ôn của các từ chưa đến hạn vẫn được giữ nguyên.';
                if (stats.activeTotal > 0) {
                    const freeLabel = stats.activeTotal > 15 ? '15 từ khác' : `${stats.activeTotal} từ`;
                    primaryBtn = `
                        <button type="button" onclick="window.vaSrsStart('all')" class="px-5 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold shadow-xs transition-all">
                            <i class="fa-solid fa-shuffle mr-1.5"></i>Ôn tự do lượt mới (${freeLabel})
                        </button>`;
                }
            } else {
                const boxRemain = stats[`box${mode}`] || 0;
                headline = `Hoàn thành lượt ôn Hộp ${mode}!`;
                subtext = boxRemain > 0
                    ? `Hiện còn <strong>${boxRemain} từ</strong> đang nằm ở Hộp ${mode}.`
                    : `Hộp ${mode} hiện đã trống — làm tốt lắm!`;
                if (boxRemain > 0) {
                    const boxBatch = boxRemain > 15 ? `15/${boxRemain}` : boxRemain;
                    primaryBtn = `
                        <button type="button" onclick="window.vaSrsStart('${mode}')" class="px-5 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold shadow-xs transition-all">
                            <i class="fa-solid fa-rotate-right mr-1.5"></i>Ôn tiếp Hộp ${mode} (${boxBatch} từ)
                        </button>`;
                }
            }

            const xpCardHtml = xp > 0
                ? `<div class="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200/80">
                       <div class="text-[11px] font-bold text-amber-700">Điểm thưởng</div>
                       <div class="text-xl font-extrabold text-amber-600 mt-0.5">+${xp} XP</div>
                   </div>`
                : `<div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                       <div class="text-[11px] font-bold text-slate-500">Chế độ ôn sớm</div>
                       <div class="text-sm font-extrabold text-slate-700 mt-1.5">Giữ nguyên lịch</div>
                   </div>`;

            panel.innerHTML = `
                <div class="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-2xs text-center space-y-5">
                    <div class="w-14 h-14 mx-auto rounded-2xl border ${iconBg} flex items-center justify-center text-2xl">
                        <i class="fa-solid ${iconClass}"></i>
                    </div>
                    <div class="space-y-1.5 max-w-md mx-auto">
                        <h3 class="text-lg sm:text-xl font-extrabold text-slate-900">${headline}</h3>
                        <p class="text-xs sm:text-sm text-slate-500 leading-relaxed">${subtext}</p>
                    </div>

                    <div class="grid grid-cols-3 gap-2.5 sm:gap-3 max-w-lg mx-auto">
                        <div class="p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-200/70">
                            <div class="text-[11px] font-bold text-indigo-700">Chính xác</div>
                            <div class="text-xl font-extrabold text-indigo-700 mt-0.5">${correct}/${totalDone} <span class="text-xs font-bold">(${pct}%)</span></div>
                        </div>
                        ${xpCardHtml}
                        <div class="p-3.5 rounded-2xl ${stats.dueTotal === 0 ? 'bg-emerald-50/70 border-emerald-200/80' : 'bg-rose-50/60 border-rose-200/70'} border">
                            <div class="text-[11px] font-bold ${stats.dueTotal === 0 ? 'text-emerald-700' : 'text-rose-700'}">Còn đến hạn</div>
                            <div class="text-xl font-extrabold ${stats.dueTotal === 0 ? 'text-emerald-600' : 'text-rose-600'} mt-0.5">${stats.dueTotal} từ</div>
                        </div>
                    </div>

                    <div class="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                        ${primaryBtn}
                        <button type="button" onclick="window.vaSrsExit()" class="px-5 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition-all">
                            <i class="fa-solid fa-layer-group mr-1.5"></i>Về 4 Hộp
                        </button>
                    </div>
                </div>`;
            return;
        }

        // 2. Màn hình Tổng quan 4 Hộp Leitner (khi chưa vào phiên ôn)
        if (!uiState.inSession) {
            const dueTag = (n) => n > 0
                ? `<span class="px-1.5 py-0.5 rounded-md text-[10px] font-extrabold bg-rose-50 text-rose-600 border border-rose-200/70">${n} đến hạn</span>`
                : '';

            panel.innerHTML = `
                <details class="group bg-white rounded-2xl border border-slate-200/90 shadow-2xs px-4 py-3 text-xs sm:text-sm text-slate-600">
                    <summary class="cursor-pointer outline-none font-extrabold text-slate-800 flex items-center justify-between select-none list-none">
                        <span class="inline-flex items-center gap-2">
                            <i class="fa-solid fa-circle-info text-indigo-500"></i>
                            <span>Cách hoạt động của Hộp ôn từ SRS (1 → 90 ngày)</span>
                        </span>
                        <span class="text-[11px] font-bold text-indigo-600 shrink-0 ml-2">
                            <span class="group-open:hidden">Xem hướng dẫn</span>
                            <span class="hidden group-open:inline">Thu gọn</span>
                        </span>
                    </summary>
                    <div class="mt-3 pt-3 border-t border-slate-200/80 space-y-2.5 leading-relaxed">
                        <div class="p-3.5 rounded-xl bg-indigo-50/60 border border-indigo-100 text-slate-700 leading-relaxed space-y-1">
                            <p class="font-extrabold text-indigo-800 flex items-center gap-1.5">
                                <i class="fa-solid fa-lightbulb text-amber-500"></i>
                                <span>Vì sao có Hộp Ôn Tập Thông Minh này?</span>
                            </p>
                            <p>
                                Học trước quên sau là nỗi nản lớn nhất khi mới tự học — chính mình trước đây cũng từng loay hoay mãi. Mình làm lộ trình 4 Hộp này để nhắc bạn ôn đúng lúc sắp quên (<strong>1 → 3 → 7 → 14 → 30 → 90 ngày</strong>) và xoay vòng câu ví dụ mới để bạn dùng được thật thay vì học vẹt mặt thẻ.
                            </p>
                        </div>

                        <ul class="list-disc pl-4 space-y-1.5">
                            <li><strong>Đồng bộ từ Sổ tay &amp; Tốt nghiệp:</strong> Mọi từ bạn lưu và <em>"Câu của tôi"</em> (đã duyệt AI) bên <strong>Sổ tay</strong> đều tự chảy về đây. Vượt mốc 90 ngày (hoặc bấm <em>✓ Đã thuộc</em> ở mặt sau thẻ Sổ tay) từ sẽ tốt nghiệp vĩnh viễn.</li>
                            <li><strong>Ẩn/hiện dịch theo từng Hộp:</strong> Hộp 1 tự hiện dịch câu sau khi chọn; Hộp 2 &amp; 4 mặc định ẩn dịch để bạn luyện đọc/nghe trước; Hộp 3 có nút bật/tắt dịch linh hoạt.</li>
                            <li><strong>Quy tắc Lên / Lùi Hộp:</strong> Trả lời đúng sẽ lên Hộp &amp; giãn lịch; có bấm <em>Gợi ý</em> sẽ giữ nguyên Hộp để ôn lại ngày mai. Sai ở Hộp 1–3 về Hộp 1; sai ở Hộp 4 chỉ lùi nhẹ về Hộp 2.</li>
                        </ul>
                    </div>
                </details>

                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
                    <button type="button" onclick="window.vaSrsStart('1')" class="p-4 rounded-2xl bg-white border border-rose-200 hover:border-rose-400 text-left space-y-1 transition-all">
                        <div class="text-[11px] font-extrabold text-rose-600">HỘP 1 • MỚI</div>
                        <div class="flex items-baseline justify-between gap-1">
                            <span class="text-2xl font-extrabold text-slate-900">${stats.box1}</span>
                            ${dueTag(stats.dueBox1)}
                        </div>
                        <div class="text-[11px] text-slate-500">Chọn nghĩa Việt</div>
                    </button>
                    <button type="button" onclick="window.vaSrsStart('2')" class="p-4 rounded-2xl bg-white border border-amber-200 hover:border-amber-400 text-left space-y-1 transition-all">
                        <div class="text-[11px] font-extrabold text-amber-600">HỘP 2 • QUEN</div>
                        <div class="flex items-baseline justify-between gap-1">
                            <span class="text-2xl font-extrabold text-slate-900">${stats.box2}</span>
                            ${dueTag(stats.dueBox2)}
                        </div>
                        <div class="text-[11px] text-slate-500">Điền từ trắc nghiệm</div>
                    </button>
                    <button type="button" onclick="window.vaSrsStart('3')" class="p-4 rounded-2xl bg-white border border-indigo-200 hover:border-indigo-400 text-left space-y-1 transition-all">
                        <div class="text-[11px] font-extrabold text-indigo-600">HỘP 3 • VỮNG</div>
                        <div class="flex items-baseline justify-between gap-1">
                            <span class="text-2xl font-extrabold text-slate-900">${stats.box3}</span>
                            ${dueTag(stats.dueBox3)}
                        </div>
                        <div class="text-[11px] text-slate-500">Tự gõ theo ngữ cảnh</div>
                    </button>
                    <button type="button" onclick="window.vaSrsStart('4')" class="p-4 rounded-2xl bg-white border border-emerald-200 hover:border-emerald-400 text-left space-y-1 transition-all">
                        <div class="text-[11px] font-extrabold text-emerald-600">HỘP 4 • DÀI HẠN</div>
                        <div class="flex items-baseline justify-between gap-1">
                            <span class="text-2xl font-extrabold text-slate-900">${stats.box4}</span>
                            ${dueTag(stats.dueBox4)}
                        </div>
                        <div class="text-[11px] text-slate-500">Ôn định kỳ 7–90 ngày</div>
                    </button>
                </div>

                ${stats.foreverCount > 0 ? `
                    <div class="px-4 py-2.5 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-800">
                        <span class="font-bold">
                            <i class="fa-solid fa-trophy text-emerald-600 mr-1.5"></i>
                            Đã tốt nghiệp vĩnh viễn: <strong>${stats.foreverCount} từ</strong>
                        </span>
                        <span class="text-[11px] text-emerald-700/80">Muốn ôn lại? Mở mặt sau thẻ trong Sổ tay → bấm <strong>Học lại</strong>.</span>
                    </div>
                ` : ''}

                <div class="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div class="space-y-1">
                        <h3 class="text-base sm:text-lg font-extrabold text-slate-900">
                            ${stats.dueTotal > 0 ? `Có ${stats.dueTotal} từ đến hạn ôn hôm nay` : 'Bạn đã hoàn thành hết từ đến hạn hôm nay!'}
                        </h3>
                        <p class="text-xs text-slate-500">
                            ${stats.dueTotal > 0
                                ? 'Mỗi lượt gọn tối đa <strong>15 thẻ</strong> (~2 phút). Bấm <strong>Ôn ngay</strong> để lên Hộp &amp; nhận XP, hoặc <strong>Ôn tự do</strong> để luyện thêm (giữ nguyên lịch ôn).'
                                : 'Hôm nay bạn đã xử lý gọn lịch ôn rồi! Muốn giữ nhịp phản xạ, bấm <strong>Ôn tự do</strong> để luyện thêm 15 thẻ ngẫu nhiên nhé.'}
                        </p>
                    </div>
                    <div class="flex flex-wrap gap-2 shrink-0">
                        ${stats.dueTotal > 0 ? `
                            <button type="button" onclick="window.vaSrsStart('due')" class="px-5 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold shadow-xs">
                                <i class="fa-solid fa-play mr-1.5"></i>Ôn ngay (${stats.dueTotal > 15 ? `15/${stats.dueTotal}` : stats.dueTotal} từ)
                            </button>` : ''}
                        ${stats.activeTotal > 0 ? `
                            <button type="button" onclick="window.vaSrsStart('all')" class="px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold" title="Bốc ngẫu nhiên tối đa 15 từ trong kho đang luyện">
                                <i class="fa-solid fa-shuffle mr-1.5 text-[11px]"></i>Ôn tự do (${stats.activeTotal} từ)
                            </button>` : ''}
                    </div>
                </div>`;
            return;
        }
        

        // 3. Màn hình Phiên ôn tập SRS
        const q = uiState.queue[uiState.idx];
        const progressPct = Math.round(((uiState.idx + (uiState.answered ? 1 : 0)) / uiState.queue.length) * 100);
        const collocations = uiState.answered ? getCachedCollocationsForWord(q.word) : [];

        const boxBadge = q.box === 1
            ? 'bg-rose-50 text-rose-700 border-rose-200'
            : (q.box === 2
                ? 'bg-amber-50 text-amber-700 border-amber-200'
                : (q.box === 3
                    ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                    : 'bg-emerald-50 text-emerald-700 border-emerald-200'));

        const modeTitle = q.mode === 'meaning_quiz'
            ? 'Hộp 1 • Chọn nghĩa đúng của từ được tô sáng'
            : (q.mode === 'cloze_quiz'
                ? 'Hộp 2 • Chọn từ phù hợp điền vào chỗ trống'
                : (q.box === 4
                    ? 'Hộp 4 (Dài hạn) • Nghe & tự gõ theo ngữ cảnh mới'
                    : 'Hộp 3 • Tự gõ từ còn thiếu theo ngữ cảnh'));

        const sourceBadgeHtml = q.box >= 2 ? getContextSourceBadge(q.contextSource) : '';
        const modeNameMap = {
            due: 'Ôn đến hạn',
            all: 'Ôn tự do',
            '1': 'Hộp 1',
            '2': 'Hộp 2',
            '3': 'Hộp 3',
            '4': 'Hộp 4'
        };
        const sessionModeText = modeNameMap[uiState.sessionMode] || 'Ôn tập';
        const sessionScopeTag = uiState.sessionPoolTotal > uiState.queue.length
            ? `${sessionModeText} • ${uiState.queue.length}/${uiState.sessionPoolTotal} từ`
            : sessionModeText;
        const earlyBadgeHtml = (!q._isDueAtStart && !uiState.answered)
            ? `<span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200"><i class="fa-regular fa-clock mr-1 text-[9px]"></i>Ôn sớm • giữ lịch</span>`
            : '';

        // Dựng câu hiển thị theo từng Hộp (chuẩn 4 nấc tăng dần độ khó)
        let promptHtml = '';
        if (q.mode === 'meaning_quiz') {
            // Hộp 1: Ẩn dịch trước khi trả lời (tránh lộ nghĩa) -> Tự hiện dịch cả câu sau khi trả lời xong
            if (q.hasValidBlank) {
                const highlighted = escapeHtml(q.maskedSentence).replace('_____', `<span class="px-2 py-0.5 rounded-lg bg-indigo-100 text-indigo-800 font-extrabold">${escapeHtml(q.exactAnswer)}</span>`);
                promptHtml = `
                    <p class="text-lg sm:text-xl font-extrabold text-slate-900 leading-relaxed">${highlighted}</p>
                    ${(uiState.answered && q.sentenceVi) ? `<p class="text-sm text-slate-500 mt-1.5">“${escapeHtml(q.sentenceVi)}”</p>` : ''}
                `;
            } else {
                promptHtml = `
                    <p class="text-2xl font-extrabold text-indigo-700">${escapeHtml(q.word)} <span class="text-sm font-mono text-slate-500">${escapeHtml(q.ipa)}</span></p>
                    ${(uiState.answered && q.sentenceVi) ? `<p class="text-sm text-slate-500 mt-1.5">“${escapeHtml(q.sentenceVi)}”</p>` : ''}
                `;
            }
        } else {
            const blankEl = uiState.answered
                ? `<span class="px-2.5 py-0.5 mx-1 rounded-lg font-extrabold ${uiState.lastEval?.isCorrect ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}">${escapeHtml(q.exactAnswer)}</span>`
                : `<span class="inline-block min-w-[80px] px-2.5 py-0.5 mx-1 rounded-lg border-2 border-dashed border-indigo-400 bg-indigo-50 text-indigo-600 font-mono text-center">_____</span>`;
            const sentStr = q.hasValidBlank
                ? escapeHtml(q.maskedSentence).replace('_____', blankEl)
                : `Từ tiếng Anh nào có nghĩa là: <strong class="text-indigo-700">"${escapeHtml(q.vi)}"</strong>?`;

            const hasVi = q.hasValidBlank && Boolean(q.sentenceVi);
            let showSentenceVi = false;
            let viControlHtml = '';

            if (uiState.answered) {
                // Sau khi trả lời xong: luôn hiện đầy đủ câu dịch tiếng Việt để đối chiếu
                showSentenceVi = Boolean(q.sentenceVi);
            } else if (q.box === 2) {
                // Hộp 2: Mặc định Ẩn + nút Hiện/Ẩn dịch câu (buộc đọc câu tiếng Anh trước)
                showSentenceVi = hasVi && uiState.showBox2Vi;
                if (hasVi) {
                    viControlHtml = showSentenceVi
                        ? `<div class="mt-1.5">
                               <button type="button" onclick="window.vaSrsToggleBox2Vi()" class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-[11px] font-bold transition-all">
                                   <i class="fa-regular fa-eye-slash text-[11px]"></i><span>Ẩn dịch câu</span>
                               </button>
                           </div>`
                        : `<div class="mt-2">
                               <button type="button" onclick="window.vaSrsToggleBox2Vi()" class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold transition-all">
                                   <i class="fa-regular fa-eye text-[11px]"></i><span>Hiện dịch câu</span>
                               </button>
                           </div>`;
                }
            } else if (q.box === 3) {
                // Hộp 3: Mặc định Hiện + nút Ẩn/Hiện dịch câu (giữ nguyên khi bấm Gợi ý)
                const isBox3Hidden = hasVi && uiState.hideBox3Vi && !uiState.usedHint;
                showSentenceVi = Boolean(q.sentenceVi) && !isBox3Hidden;
                if (hasVi && !uiState.usedHint) {
                    viControlHtml = isBox3Hidden
                        ? `<div class="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
                               <span class="text-indigo-700 font-bold"><i class="fa-solid fa-headphones mr-1"></i>Đang ẩn dịch để tăng phản xạ</span>
                               <button type="button" onclick="window.vaSrsToggleBox3Vi()" class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold transition-all">
                                   <i class="fa-regular fa-eye text-[11px]"></i><span>Hiện dịch câu</span>
                               </button>
                           </div>`
                        : `<div class="mt-1.5">
                               <button type="button" onclick="window.vaSrsToggleBox3Vi()" class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-[11px] font-bold transition-all">
                                   <i class="fa-regular fa-eye-slash text-[11px]"></i><span>Ẩn dịch câu</span>
                               </button>
                           </div>`;
                }
            } else {
                // Hộp 4: Mặc định Ẩn để ưu tiên Nghe + nút Hiện dịch câu (không bật loa)
                const isBox4HiddenVi = hasVi && !uiState.showBox4Vi && !uiState.usedHint;
                showSentenceVi = Boolean(q.sentenceVi) && !isBox4HiddenVi;
                if (isBox4HiddenVi) {
                    viControlHtml = `
                        <div class="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
                            <span class="text-emerald-700 font-bold"><i class="fa-solid fa-headphones mr-1"></i>Bấm nút <strong>Nghe</strong> để bắt từ trong câu</span>
                            <button type="button" onclick="window.vaSrsRevealBox4Vi()" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold transition-all">
                                Hiện dịch câu (không bật loa)
                            </button>
                        </div>`;
                }
            }

            // Ẩn dòng "Nghĩa từ cần điền" ở Hộp 2–4 nếu câu đã có bản dịch Việt (chỉ hiện nếu câu tự đặt chưa có dịch Việt)
            const showWordMeaningCue = q.hasValidBlank && !q.sentenceVi;

            promptHtml = `
                <p class="text-lg sm:text-xl font-extrabold text-slate-900 leading-relaxed">${sentStr}</p>
                ${showSentenceVi ? `<p class="text-sm text-slate-500 mt-1.5">“${escapeHtml(q.sentenceVi)}”</p>` : ''}
                ${viControlHtml}
                ${showWordMeaningCue ? `<p class="text-xs font-bold text-indigo-600 mt-1.5">Nghĩa từ cần điền: ${escapeHtml(q.vi)}</p>` : ''}
            `;
        }

        // Dựng nội dung khung Gợi ý (Hộp 3 & 4)
        let hintBoxHtml = '';
        if (q.mode === 'cloze_typing' && uiState.hintStep > 0 && !uiState.answered) {
            hintBoxHtml = `
                <div class="text-xs bg-amber-50 border border-amber-200 px-3.5 py-2.5 rounded-xl space-y-1">
                    ${q.note ? `<div class="text-amber-900"><span class="font-extrabold"><i class="fa-solid fa-note-sticky mr-1 text-amber-600"></i>Mẹo của bạn:</span> ${escapeHtml(q.note)}</div>` : ''}
                    ${q.vi ? `<div class="text-amber-800"><span class="font-bold">Nghĩa từ:</span> <strong>${escapeHtml(q.vi)}</strong></div>` : ''}
                    <div class="font-bold text-amber-700">
                        Chữ cái gợi ý: <span class="font-mono tracking-widest ml-1">${escapeHtml(window.SrsVocabEngine.buildTypingHint(q.exactAnswer, uiState.hintStep))}</span>
                    </div>
                </div>`;
        }

        // Dựng thông báo kết quả sau khi bấm Kiểm tra
        let evalHeadline = '';
        if (uiState.answered && uiState.lastEval) {
            const ev = uiState.lastEval;
            if (ev.isCorrect) {
                if (ev.isEarlyReview) {
                    evalHeadline = `✨ Chính xác! (Ôn sớm — Giữ nguyên Hộp ${ev.newBox} & lịch hẹn cũ, +0 XP)`;
                } else if (ev.usedHintHold) {
                    evalHeadline = `💡 Chính xác! (Có dùng Gợi ý — Giữ nguyên Hộp ${ev.newBox}${ev.waitDays > 0 ? ', hẹn ôn lại ngày mai' : ''} • +${ev.xpGain} XP)`;
                } else if (ev.patch?.foreverMastered) {
                    evalHeadline = `🏆 Xuất sắc! Từ này đã vượt mốc 90 ngày và tốt nghiệp vào trí nhớ vĩnh viễn (+${ev.xpGain} XP)`;
                } else {
                    evalHeadline = `✅ Chính xác! ${ev.newBox === 4 ? 'Đạt Hộp 4 (Dài hạn)' : `Lên Hộp ${ev.newBox}`} (+${ev.xpGain} XP • Hẹn ôn sau ${ev.waitDays} ngày)`;
                }
            } else {
                const rightAns = escapeHtml(q.mode === 'meaning_quiz' ? q.vi : q.exactAnswer);
                evalHeadline = ev.softLapse
                    ? `❌ Chưa đúng — Đáp án: "${rightAns}" (Lùi mềm về Hộp 2 để củng cố ngữ cảnh)`
                    : `❌ Chưa đúng — Đáp án: "${rightAns}" (Về Hộp 1)`;
            }
        }

        panel.innerHTML = `
           <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-2">
                    <button type="button" onclick="window.vaSrsExit()" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold">
                        <i class="fa-solid fa-arrow-left mr-1"></i>4 Hộp
                    </button>
                    <span class="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-[11px] font-extrabold">${sessionScopeTag}</span>
                </div>
                <div class="flex items-center gap-2">
                    <button type="button" onclick="window.vaSrsToggleAutoSpeak()"
                        class="px-2.5 py-1 rounded-xl border text-[11px] font-bold transition-all ${uiState.autoSpeakOnCorrect ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-50 text-slate-400 border-slate-200'}"
                        title="Tự động đọc cả câu sau khi trả lời đúng">
                        <i class="fa-solid ${uiState.autoSpeakOnCorrect ? 'fa-volume-high' : 'fa-volume-xmark'} mr-1"></i>Tự đọc
                    </button>
                    <div class="text-xs font-extrabold text-slate-500">Thẻ ${uiState.idx + 1}/${uiState.queue.length} • <span class="text-amber-600">+${uiState.sessionXP} XP</span></div>
                </div>
            </div>

            <div class="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                <div class="h-full bg-indigo-600 transition-all duration-300" style="width:${progressPct}%"></div>
            </div>

            <div class="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/90 shadow-2xs space-y-5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex flex-wrap items-center gap-1.5">
                        <span class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold border ${boxBadge}">${modeTitle}</span>
                        ${sourceBadgeHtml}
                        ${earlyBadgeHtml}
                    </div>
                    <button type="button" onclick="window.vaSrsSpeakCurrentSentence(this)"
                        class="px-3 py-1.5 rounded-xl ${q.box === 4 && !uiState.answered ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs' : 'bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700'} text-xs font-bold transition-all">
                        <i class="fa-solid fa-volume-high mr-1"></i>Nghe
                    </button>
                </div>

                <div class="py-1">${promptHtml}</div>

                ${q.mode !== 'cloze_typing' ? `
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        ${q.options.map((opt, i) => {
                            const rightVal = q.mode === 'meaning_quiz' ? q.vi : q.exactAnswer;
                            const isAns = opt.toLowerCase() === rightVal.toLowerCase();
                            const isPicked = opt.toLowerCase() === uiState.lastInput.toLowerCase();
                            let cls = 'bg-slate-50 hover:bg-indigo-50 border-slate-200 text-slate-800';
                            if (uiState.answered) {
                                if (isAns) cls = 'bg-emerald-50 border-emerald-400 text-emerald-800 ring-1 ring-emerald-300';
                                else if (isPicked) cls = 'bg-rose-50 border-rose-400 text-rose-700';
                                else cls = 'bg-slate-50 border-slate-200 text-slate-400 opacity-60';
                            }
                            return `
                                <button type="button" ${uiState.answered ? 'disabled' : ''}
                                    onclick="window.vaSrsPickIndex(${i})"
                                    class="w-full text-left px-4 py-3 rounded-2xl border text-sm font-extrabold flex items-center justify-between transition-all ${cls}">
                                    <span>${escapeHtml(opt)}</span>
                                    <span class="text-[11px] font-mono opacity-50">${i + 1}</span>
                                </button>`;
                        }).join('')}
                    </div>
                ` : `
                    <div class="space-y-3">
                        ${hintBoxHtml}
                        <div class="flex flex-col sm:flex-row gap-2">
                            <input id="va-srs-typing-input" type="text" autocomplete="off" ${uiState.answered ? 'disabled' : ''}
                                value="${escapeHtml(uiState.lastInput)}" placeholder="Nhập từ tiếng Anh..."
                                class="flex-1 px-4 py-3 rounded-2xl border border-slate-300 focus:border-indigo-500 outline-none text-sm font-bold" />
                            ${!uiState.answered ? `
                                <div class="flex gap-2">
                                    <button type="button" onclick="window.vaSrsHint()" class="px-3.5 py-3 rounded-2xl bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200 text-xs font-extrabold transition-all">Gợi ý</button>
                                    <button type="button" onclick="window.vaSrsSubmitTyping()" class="px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold transition-all">Kiểm tra</button>
                                </div>` : ''}
                        </div>
                    </div>
                `}

                ${uiState.answered ? `
                    <div class="p-4 rounded-2xl border ${uiState.lastEval?.isCorrect ? 'bg-emerald-50/70 border-emerald-200' : 'bg-rose-50/70 border-rose-200'} space-y-2.5">
                        <div class="text-sm font-extrabold ${uiState.lastEval?.isCorrect ? 'text-emerald-800' : 'text-rose-800'}">
                            ${evalHeadline}
                        </div>

                        <div class="flex flex-wrap items-center gap-2 text-xs text-slate-700">
                            <strong class="text-sm text-slate-900">${escapeHtml(q.word)}</strong>
                            ${q.pos ? `<span class="px-1.5 py-0.5 rounded bg-slate-200/80 text-slate-600 text-[11px] font-semibold">${escapeHtml(q.pos)}</span>` : ''}
                            ${q.ipa ? `<span class="font-mono text-slate-500">${escapeHtml(q.ipa)}</span>` : ''}
                            <span>— ${escapeHtml(q.vi)}</span>
                            <button type="button"
                                onclick="event.stopPropagation(); window.vaSrsSpeakCurrentWord(this)"
                                class="inline-flex items-center justify-center w-7 h-7 rounded-full bg-indigo-100 hover:bg-indigo-200 text-indigo-700 transition"
                                title="Nghe phát âm từ">
                                <i class="fa-solid fa-volume-high text-xs"></i>
                            </button>
                        </div>

                        ${collocations.length > 0 ? `
                            <div class="flex flex-wrap items-center gap-1.5 pt-1">
                                <span class="text-[10px] font-extrabold uppercase text-slate-400 mr-0.5">Cụm hay gặp:</span>
                                ${collocations.map((c, ci) => `
                                    <button type="button" onclick="event.stopPropagation(); window.vaSrsSpeakCollocation(${ci}, this)"
                                        class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white hover:bg-indigo-50 border border-slate-200 text-[11px] font-bold text-slate-700 transition-all"
                                        title="${escapeHtml(c.vi || '')}">
                                        <span>${escapeHtml(c.en)}</span>
                                        <i class="fa-solid fa-volume-low text-[10px] text-indigo-600"></i>
                                    </button>
                                `).join('')}
                            </div>
                        ` : ''}

                        <div class="flex justify-end pt-1">
                            <button type="button" onclick="window.vaSrsNext()" class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold">
                                ${uiState.idx + 1 >= uiState.queue.length ? 'Hoàn thành' : 'Thẻ tiếp theo'} <i class="fa-solid fa-arrow-right ml-1"></i>
                            </button>
                        </div>
                    </div>` : ''}
            </div>
        `;

        if (q.mode === 'cloze_typing' && !uiState.answered) {
            const inp = document.getElementById('va-srs-typing-input');
            if (inp) {
                inp.focus();
                try { inp.setSelectionRange(inp.value.length, inp.value.length); } catch (e) {}
            }
        }
    }

    window.vaSrsStart = startSrsSession;
    window.vaSrsExit = function () { uiState.inSession = false; uiState.sessionCompleted = false; renderSrsPanel(); };
    window.vaSrsPick = submitSrsAnswer;
    window.vaSrsPickIndex = function (optIndex) {
        const q = uiState.queue[uiState.idx];
        const opt = q?.options?.[optIndex];
        if (opt !== undefined) submitSrsAnswer(opt);
    };
    window.vaSrsSubmitTyping = function () {
        const inp = document.getElementById('va-srs-typing-input');
        if (inp && inp.value.trim()) submitSrsAnswer(inp.value);
    };
    function captureTypingDraft() {
        const inp = document.getElementById('va-srs-typing-input');
        if (inp) uiState.lastInput = inp.value;
    }

    window.vaSrsHint = function () {
        const q = uiState.queue[uiState.idx];
        if (!q || uiState.answered) return;
        captureTypingDraft();
        uiState.usedHint = true;
        uiState.hintStep = Math.min((q.exactAnswer || '').length, uiState.hintStep + 1);
        renderSrsPanel();
    };
    window.vaSrsToggleBox2Vi = function () {
        if (uiState.answered) return;
        uiState.showBox2Vi = !uiState.showBox2Vi;
        renderSrsPanel();
    };
    window.vaSrsToggleBox3Vi = function () {
        if (uiState.answered) return;
        captureTypingDraft();
        uiState.hideBox3Vi = !uiState.hideBox3Vi;
        srsSetRaw('va_srs_box3_hide_vi', uiState.hideBox3Vi ? '1' : '0');
        renderSrsPanel();
    };
    window.vaSrsRevealBox4Vi = function () {
        if (uiState.answered) return;
        captureTypingDraft();
        uiState.showBox4Vi = true;
        renderSrsPanel();
    };
    window.vaSrsToggleAutoSpeak = function () {
        uiState.autoSpeakOnCorrect = !uiState.autoSpeakOnCorrect;
        srsSetRaw('va_srs_auto_speak', uiState.autoSpeakOnCorrect ? '1' : '0');
        renderSrsPanel();
    };
    window.vaSrsSpeak = function (text, btnEl = null) {
        const word = String(text || '').trim();
        if (!word) return;
        if (typeof speakText === 'function') {
            speakText(word, btnEl, 0.92);
            return;
        }
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const utter = new SpeechSynthesisUtterance(word);
            utter.lang = 'en-US';
            utter.rate = 0.92;
            window.speechSynthesis.speak(utter);
        }
    };
    window.vaSrsSpeakCurrentSentence = function (btnEl = null) {
        const q = uiState.queue[uiState.idx];
        if (!q) return;
        window.vaSrsSpeak(q.fullSentence || q.word, btnEl);
    };
    window.vaSrsSpeakCurrentWord = function (btnEl = null) {
        const q = uiState.queue[uiState.idx];
        if (!q) return;
        window.vaSrsSpeak(q.word, btnEl);
    };
    window.vaSrsSpeakCollocation = function (collIdx, btnEl = null) {
        const q = uiState.queue[uiState.idx];
        if (!q) return;
        const colls = getCachedCollocationsForWord(q.word);
        if (colls[collIdx]?.en) window.vaSrsSpeak(colls[collIdx].en, btnEl);
    };
    window.vaSrsNext = nextSrsCard;

    // Phím tắt 1–4 & Enter khi đang mở phiên ôn SRS
    document.addEventListener('keydown', (e) => {
        const view = document.getElementById('view-review');
        if (!view || view.classList.contains('hidden') || uiState.activeSubTab !== 'vocab_srs' || !uiState.inSession) return;

        if (e.key === 'Enter') {
            if (uiState.answered) { e.preventDefault(); nextSrsCard(); }
            else if (uiState.queue[uiState.idx]?.mode === 'cloze_typing') { e.preventDefault(); window.vaSrsSubmitTyping(); }
        } else if (!uiState.answered && uiState.queue[uiState.idx]?.mode !== 'cloze_typing' && ['1', '2', '3', '4'].includes(e.key)) {
            const opt = uiState.queue[uiState.idx]?.options?.[Number(e.key) - 1];
            if (opt) { e.preventDefault(); submitSrsAnswer(opt); }
        }
    });
})();