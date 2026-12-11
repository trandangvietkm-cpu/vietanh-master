/**
 * MODULE 3: ĐIỀU KHIỂN GIAO DIỆN & TƯƠNG TÁC HỌC VIÊN (js/app_controller.js)
 * Phụ trách: Điều hướng Tab, Trang chủ Dashboard, Bộ lọc CEFR/Ngữ pháp, Thư viện Cấu trúc,
 *            Phòng luyện tập, Thanh công cụ đáy (Floating Dock), Phím tắt & Modal Tâm sự tác giả.
 */

        function switchTab(tab) {
           const targetTab = ['home', 'practice', 'notebook', 'review', 'dictionary', 'profile', 'cloze', 'warmup', 'natural-expr'].includes(tab)
                ? tab
                : 'practice';
            state.activeTab = targetTab;

            if (typeof stopAudioDrillSession === 'function') stopAudioDrillSession(false);

            // 1. Ẩn đồng loạt mọi màn hình view-* bên trong <main>
            const mainEl = document.querySelector('main');
            if (mainEl) {
                Array.from(mainEl.children).forEach(el => {
                    if (el.id && el.id.startsWith('view-')) {
                        el.classList.add('hidden');
                    }
                });
            }

            // 2. Gỡ trạng thái phòng luyện mặc định
            document.body.classList.remove('va-in-workspace', 'va-in-topic-practice');
            if (targetTab !== 'practice' && typeof resetReviewBoxSessionTracker === 'function') {
                resetReviewBoxSessionTracker();
            }

            // 3. Mở đúng 1 màn hình mục tiêu
            if (targetTab === 'home') {
                document.getElementById('view-home')?.classList.remove('hidden');
                if (typeof renderHomeDashboard === 'function') renderHomeDashboard();
                if (typeof window.renderDailyFiveWordsWidget === 'function') window.renderDailyFiveWordsWidget();
            } else if (targetTab === 'notebook') {
                document.getElementById('view-notebook')?.classList.remove('hidden');
                if (typeof window.onEnterNotebookTab === 'function') {
                    window.onEnterNotebookTab();
                } else if (typeof renderNotebook === 'function') {
                    renderNotebook();
                }
            } else if (targetTab === 'review') {
                document.getElementById('view-review')?.classList.remove('hidden');
                if (typeof renderReviewPage === 'function') renderReviewPage();
            } else if (targetTab === 'dictionary') {
                if (typeof window.onEnterDictionaryTab === 'function') window.onEnterDictionaryTab();
                document.getElementById('view-dictionary')?.classList.remove('hidden');
            } else if (targetTab === 'profile') {
                document.getElementById('view-profile')?.classList.remove('hidden');
                if (typeof window.onEnterProfileTab === 'function') window.onEnterProfileTab();
            } else if (targetTab === 'warmup') {
                document.getElementById('view-warmup')?.classList.remove('hidden');
                if (window.VA_WARMUP && typeof window.VA_WARMUP.renderWarmupPage === 'function') {
                    window.VA_WARMUP.renderWarmupPage();
                }
            } else if (targetTab === 'natural-expr') {
                document.getElementById('view-natural-expr')?.classList.remove('hidden');
                if (window.VA_NATURAL_EXPR && typeof window.VA_NATURAL_EXPR.renderPage === 'function') {
                    window.VA_NATURAL_EXPR.renderPage();
                }
            } else if (targetTab === 'cloze') {
                 if (typeof window.onEnterClozeTab === 'function') window.onEnterClozeTab();
                document.getElementById('view-cloze')?.classList.remove('hidden');
            } else {
                document.getElementById('view-practice')?.classList.remove('hidden');
                if (state.practiceMode === 'structure' && state.selectedStructureId) {
                    document.body.classList.add('va-in-workspace');
                } else if (state.practiceMode === 'topic') {
                    document.body.classList.add('va-in-topic-practice');
                }
            }

            // 4. Đồng bộ trạng thái nút Từ điển trên Header & Bottom Nav Mobile
            const dictBtn = document.getElementById('nav-dictionary-btn');
            if (dictBtn) {
                dictBtn.className = targetTab === 'dictionary'
                    ? "inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs sm:text-sm font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200 transition-all shrink-0"
                    : "inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold text-slate-600 hover:text-emerald-700 hover:bg-emerald-50 transition-all shrink-0";
            }
            if (typeof window.onTabChanged === 'function') {
                window.onTabChanged(targetTab);
            }

            window.scrollTo(0, 0);
        }

// [Đã tách Trang chủ Dashboard, Bộ lọc & Sơ đồ học 8 Chặng sang: js/dashboard_roadmap.js]

function syncTopicSubTabButtonsUI(target) {
            const btnPractice = document.getElementById('topic-tab-practice-btn');
            const btnDictation = document.getElementById('topic-tab-dictation-btn');
            const btnAudio = document.getElementById('topic-tab-audiodrill-btn');

            const activeCls = "inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-xs font-extrabold bg-white text-indigo-700 shadow-xs transition-all";
            const activeDictCls = "inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-xs font-extrabold bg-white text-emerald-700 shadow-xs transition-all";
            const inactiveCls = "inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-xs font-bold text-slate-600 hover:text-indigo-700 transition-all";

            if (btnPractice) { btnPractice.className = inactiveCls; btnPractice.setAttribute('aria-selected', 'false'); }
            if (btnDictation) { btnDictation.className = inactiveCls; btnDictation.setAttribute('aria-selected', 'false'); }
            if (btnAudio) { btnAudio.className = inactiveCls; btnAudio.setAttribute('aria-selected', 'false'); }

            // Đồng bộ cụm 3 Tab viên thuốc trên Banner Checkpoint cuối Chặng
            const cpPractice = document.getElementById('cp-tab-practice-btn');
            const cpDictation = document.getElementById('cp-tab-dictation-btn');
            const cpAudio = document.getElementById('cp-tab-audiodrill-btn');

            const cpActivePractice = "inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold bg-white text-orange-700 shadow-xs transition-all";
            const cpActiveDict = "inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold bg-white text-emerald-700 shadow-xs transition-all";
            const cpActiveAudio = "inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold bg-white text-indigo-700 shadow-xs transition-all";
            const cpInactive = "inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-white/90 hover:text-white hover:bg-white/10 transition-all";

            if (cpPractice) {
                cpPractice.className = cpInactive;
                cpPractice.setAttribute('aria-selected', 'false');
                cpPractice.innerHTML = `<i class="fa-solid fa-bolt text-amber-200 text-xs"></i><span>Luyện dịch</span>`;
            }
            if (cpDictation) {
                cpDictation.className = cpInactive;
                cpDictation.setAttribute('aria-selected', 'false');
                cpDictation.innerHTML = `<i class="fa-solid fa-pen-nib text-emerald-200 text-xs"></i><span>Nghe chép</span>`;
            }
            if (cpAudio) {
                cpAudio.className = cpInactive;
                cpAudio.setAttribute('aria-selected', 'false');
                cpAudio.innerHTML = `<i class="fa-solid fa-headphones text-amber-200 text-xs"></i><span>Nghe–Nói</span>`;
            }

            if (target === 'dictation') {
                if (btnDictation) { btnDictation.className = activeDictCls; btnDictation.setAttribute('aria-selected', 'true'); }
                if (cpDictation) {
                    cpDictation.className = cpActiveDict;
                    cpDictation.setAttribute('aria-selected', 'true');
                    cpDictation.innerHTML = `<i class="fa-solid fa-pen-nib text-emerald-600 text-xs"></i><span>Nghe chép</span>`;
                }
            } else if (target === 'audiodrill') {
                if (btnAudio) { btnAudio.className = activeCls; btnAudio.setAttribute('aria-selected', 'true'); }
                if (cpAudio) {
                    cpAudio.className = cpActiveAudio;
                    cpAudio.setAttribute('aria-selected', 'true');
                    cpAudio.innerHTML = `<i class="fa-solid fa-headphones text-indigo-600 text-xs"></i><span>Nghe–Nói</span>`;
                }
            } else {
                if (btnPractice) { btnPractice.className = activeCls; btnPractice.setAttribute('aria-selected', 'true'); }
                if (cpPractice) {
                    cpPractice.className = cpActivePractice;
                    cpPractice.setAttribute('aria-selected', 'true');
                    cpPractice.innerHTML = `<i class="fa-solid fa-bolt text-amber-500 text-xs"></i><span>Luyện dịch</span>`;
                }
            }
        }

        function switchTopicSubTab(tab) {
            const target = (tab === 'dictation' || tab === 'audiodrill') ? tab : 'practice';
            state.topicSubTab = target;
            syncTopicSubTabButtonsUI(target);

            const dictationPanel = document.getElementById('ws-dictation-panel');
            const audiodrillPanel = document.getElementById('ws-audiodrill-panel');
            const exerciseCard = document.getElementById('shared-exercise-card');
            const resultPanel = document.getElementById('result-panel');
            const emptyStateEl = document.getElementById('topic-empty-state');

            if (typeof stopAudioDrillSession === 'function') stopAudioDrillSession(false);

            if (dictationPanel) dictationPanel.classList.add('hidden');
            if (audiodrillPanel) audiodrillPanel.classList.add('hidden');
            if (exerciseCard) exerciseCard.classList.add('hidden');

            if (!state.filteredList || state.filteredList.length === 0) {
                if (emptyStateEl) emptyStateEl.classList.remove('hidden');
                return;
            }

            if (target === 'dictation') {
                if (resultPanel) resultPanel.classList.add('hidden');
                if (dictationPanel) dictationPanel.classList.remove('hidden');
                if (typeof initDictationTabForList === 'function') {
                    const contextKey = state.activeCheckpointStageId
                        ? `cp_${state.activeCheckpointStageId}`
                        : `topic_${state.currentTopic}_${state.currentLevel}_${state.topicTenseFilter}_${state.topicFormFilter}`;
                    initDictationTabForList(state.filteredList, contextKey, state.currentIndex || 0);
                }
            } else if (target === 'audiodrill') {
                if (resultPanel) resultPanel.classList.add('hidden');
                if (audiodrillPanel) audiodrillPanel.classList.remove('hidden');
                if (typeof mountAudioDrillIntoPanel === 'function') {
                    const cpStageInfo = (state.activeCheckpointStageId && typeof getStageInfoById === 'function')
                        ? getStageInfoById(state.activeCheckpointStageId)
                        : null;
                    const topicTitle = state.activeCheckpointStageId === 'review_box'
                ? 'Phiên ôn tập câu sai'
                : (state.activeCheckpointStageId
                    ? (cpStageInfo ? `Checkpoint ${cpStageInfo.shortTitle}` : 'Ôn trộn cuối Chặng')
                    : (state.currentTopic && state.currentTopic !== 'all' ? (TOPIC_LABELS[state.currentTopic] || 'Chủ đề tự do') : 'Chủ đề tự do'));
                    mountAudioDrillIntoPanel(state.filteredList, topicTitle, state.currentIndex || 0, null);
                }
            } else {
                if (exerciseCard) exerciseCard.classList.remove('hidden');
                renderCurrentQuestion();
            }
        }

        function switchWorkspaceSubTab(tab) {
            const target = (tab === 'theory' || tab === 'dictation' || tab === 'audiodrill') ? tab : 'practice';
            state.workspaceSubTab = target;

            const theoryPanel = document.getElementById('ws-theory-panel');
            const dictationPanel = document.getElementById('ws-dictation-panel');
            const audiodrillPanel = document.getElementById('ws-audiodrill-panel');
            const stepperCard = document.getElementById('ws-stepper-card');
            const exerciseCard = document.getElementById('shared-exercise-card');
            const resultPanel = document.getElementById('result-panel');
            const btnTheory = document.getElementById('ws-tab-theory-btn');
            const btnPractice = document.getElementById('ws-tab-practice-btn');
            const btnDictation = document.getElementById('ws-tab-dictation-btn');
            const btnAudio = document.getElementById('ws-tab-audiodrill-btn');
            const detailsBody = document.getElementById('formula-details-body');

            const activeCls = "inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-white text-indigo-700 shadow-xs transition-all";
            const activeDictCls = "inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-white text-emerald-700 shadow-xs transition-all";
            const inactiveCls = "inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-full text-xs font-bold text-slate-600 hover:text-indigo-700 transition-all";

            if (typeof stopAudioDrillSession === 'function') stopAudioDrillSession(false);

            if (theoryPanel) theoryPanel.classList.add('hidden');
            if (dictationPanel) dictationPanel.classList.add('hidden');
            if (audiodrillPanel) audiodrillPanel.classList.add('hidden');
            if (stepperCard) stepperCard.classList.add('hidden');
            if (exerciseCard) exerciseCard.classList.add('hidden');

            if (btnTheory) { btnTheory.className = inactiveCls; btnTheory.setAttribute('aria-selected', 'false'); }
            if (btnPractice) { btnPractice.className = inactiveCls; btnPractice.setAttribute('aria-selected', 'false'); }
            if (btnDictation) { btnDictation.className = inactiveCls; btnDictation.setAttribute('aria-selected', 'false'); }
            if (btnAudio) { btnAudio.className = inactiveCls; btnAudio.setAttribute('aria-selected', 'false'); }

            if (target === 'theory') {
                if (theoryPanel) theoryPanel.classList.remove('hidden');
                const curStruct = (SENTENCE_STRUCTURES || []).find(s => s.id === state.selectedStructureId);
                if (curStruct) renderStationVocabInTheory(curStruct);
                if (detailsBody) detailsBody.classList.remove('hidden');
                if (btnTheory) { btnTheory.className = activeCls; btnTheory.setAttribute('aria-selected', 'true'); }
            } else if (target === 'dictation') {
                if (resultPanel) resultPanel.classList.add('hidden');
                if (dictationPanel) dictationPanel.classList.remove('hidden');
                if (btnDictation) { btnDictation.className = activeDictCls; btnDictation.setAttribute('aria-selected', 'true'); }
                if (typeof initDictationTabForCurrentStruct === 'function') {
                    initDictationTabForCurrentStruct();
                }
            } else if (target === 'audiodrill') {
                if (resultPanel) resultPanel.classList.add('hidden');
                if (audiodrillPanel) audiodrillPanel.classList.remove('hidden');
                if (btnAudio) { btnAudio.className = activeCls; btnAudio.setAttribute('aria-selected', 'true'); }
                if (typeof initAudioDrillTabForCurrentStruct === 'function') {
                    initAudioDrillTabForCurrentStruct();
                }
            } else {
                if (stepperCard) stepperCard.classList.remove('hidden');
                if (exerciseCard) exerciseCard.classList.remove('hidden');
                if (btnPractice) { btnPractice.className = activeCls; btnPractice.setAttribute('aria-selected', 'true'); }
                scrollActiveStepperBtnIntoView();
            }
        }

        function backToStructureLibrary() {
            state.selectedStructureId = null;
            if (typeof resetReviewBoxSessionTracker === 'function') resetReviewBoxSessionTracker();
            document.body.classList.remove('va-in-workspace');
            document.getElementById('structure-library-view').classList.remove('hidden');
            document.getElementById('structure-workspace-view').classList.add('hidden');
            document.getElementById('shared-exercise-card').classList.add('hidden');
            document.getElementById('result-panel').classList.add('hidden');
            const dictPanel = document.getElementById('ws-dictation-panel');
            const adPanel = document.getElementById('ws-audiodrill-panel');
            if (dictPanel) dictPanel.classList.add('hidden');
            if (adPanel) adPanel.classList.add('hidden');
            if (typeof stopAudioDrillSession === 'function') stopAudioDrillSession(false);
            if (typeof stopAllPlayback === 'function') stopAllPlayback();
            switchStructureViewMode(state.structViewMode || 'roadmap');
        }

        function openStructureWorkspace(structId) {
            const struct = SENTENCE_STRUCTURES.find(s => s.id === structId);
            if (!struct) return;

            state.selectedStructureId = structId;
            document.body.classList.add('va-in-workspace');

            // Nếu người dùng đang chọn bộ lọc (Trình độ, Trạng thái, Thì, Thể câu...), ưu tiên nhảy vào tình huống đầu tiên khớp bộ lọc
            let targetIndex = struct.situations.findIndex(sit => doesSituationMatchGrammarFilters(sit, struct) && (state.completedSituations[sit.id] || 0) < 7);
            if (targetIndex === -1) {
                targetIndex = struct.situations.findIndex(sit => doesSituationMatchGrammarFilters(sit, struct));
            }
            if (targetIndex === -1) {
                targetIndex = struct.situations.findIndex(sit => (state.completedSituations[sit.id] || 0) < 7);
            }
            state.currentSituationIndex = targetIndex !== -1 ? targetIndex : 0;

            document.getElementById('structure-library-view').classList.add('hidden');
            document.getElementById('structure-workspace-view').classList.remove('hidden');

            // Điền thông tin bảng công thức (Tab Lý thuyết) & tên ngắn trên thanh tiêu đề
            const miniTitleEl = document.getElementById('ws-mini-struct-name');
            if (miniTitleEl) miniTitleEl.innerText = struct.shortName || struct.title;
            document.getElementById('ws-struct-title').innerText = `${struct.number}. ${struct.title}`;
            document.getElementById('ws-struct-formula').innerText = struct.formula;
            document.getElementById('ws-struct-desc').innerText = struct.description;
            document.getElementById('ws-struct-tips').innerHTML = (struct.tips || []).map(t => `<p>${t}</p>`).join('');

            // Đảm bảo nút Luyện Nghe–Nói (Audio Drill) xuất hiện trên thanh tiêu đề Trạm
            if (typeof ensureAudioDrillTriggerButton === 'function') ensureAudioDrillTriggerButton();
            
            // Render dải Từ vựng trọng tâm của Trạm trong Tab Lý thuyết
            renderStationVocabInTheory(struct);

            // Điều hướng thông minh theo trạng thái Trạm (sẵn sàng chuyển Next.js):
            // - Trạm mới tinh (chưa đạt câu nào & chưa có câu sai) -> mở Tab Lý thuyết trước
            // - Trạm đang học dở hoặc đã hoàn thành -> mở thẳng Tab Luyện dịch
            const hasAnyAttempt = (struct.situations || []).some(sit =>
                (state.completedSituations && (state.completedSituations[sit.id] || 0) >= 7) ||
                (state.failedSituations && state.failedSituations[sit.id] !== undefined)
            );
            const initialTab = hasAnyAttempt ? 'practice' : 'theory';

            switchWorkspaceSubTab(initialTab);
            renderSituationStepper();
            renderCurrentQuestion();
            
        }

        function toggleFormulaBox() {
            state.formulaExpanded = !state.formulaExpanded;
            const body = document.getElementById('formula-details-body');
            const icon = document.getElementById('formula-chevron');
            if (state.formulaExpanded) {
                body.classList.remove('hidden');
                icon.className = "fa-solid fa-chevron-up text-xs";
            } else {
                body.classList.add('hidden');
                icon.className = "fa-solid fa-chevron-down text-xs";
            }
        }

        function toggleLockFilterInWorkspace(checked) {
            state.lockFilterInWorkspace = checked;
            renderSituationStepper();
        }

        function clearWorkspaceFilter() {
            resetStructFilters();
            renderSituationStepper();
            showToast("Đã tắt bộ lọc, hiển thị toàn bộ các tình huống!", "info");
        }

        function scrollStepperHorizontal(offset) {
            const stepper = document.getElementById('situation-stepper');
            if (stepper) {
                stepper.scrollBy({ left: offset, behavior: 'smooth' });
            }
        }

        function toggleStepperExpandLayout() {
            state.stepperGridExpanded = !state.stepperGridExpanded;
            const stepper = document.getElementById('situation-stepper');
            const textEl = document.getElementById('toggle-stepper-layout-text');
            const iconEl = document.getElementById('toggle-stepper-layout-icon');
            if (!stepper) return;

            if (state.stepperGridExpanded) {
                stepper.className = "grid grid-cols-5 sm:grid-cols-10 gap-2 py-1 flex-1";
                if (textEl) textEl.innerText = "Thu gọn 1 dòng";
                if (iconEl) iconEl.className = "fa-solid fa-bars-staggered text-[10px]";
            } else {
                stepper.className = "flex items-center gap-2 overflow-x-auto scroll-smooth py-1 px-0.5 flex-1";
                if (textEl) textEl.innerText = "Xem tất cả";
                if (iconEl) iconEl.className = "fa-solid fa-grip text-[10px]";
                scrollActiveStepperBtnIntoView();
            }
        }

        function scrollActiveStepperBtnIntoView() {
            if (state.stepperGridExpanded) return;
            requestAnimationFrame(() => {
                const activeBtn = document.getElementById(`sit-step-btn-${state.currentSituationIndex}`);
                const stepper = document.getElementById('situation-stepper');
                if (activeBtn && stepper) {
                    const targetLeft = activeBtn.offsetLeft - (stepper.clientWidth / 2) + (activeBtn.clientWidth / 2);
                    stepper.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
                }
            });
        }

        function renderSituationStepper() {
            const struct = SENTENCE_STRUCTURES.find(s => s.id === state.selectedStructureId);
            if (!struct) return;

            const totalSits = struct.situations.length;
            const completedCount = struct.situations.filter(sit => (state.completedSituations[sit.id] || 0) >= 7).length;
            document.getElementById('struct-completed-badge').innerText = completedCount;
            const totalBadgeEl = document.getElementById('struct-total-badge');
            if (totalBadgeEl) totalBadgeEl.innerText = totalSits;
            const titleEl = document.getElementById('ws-stepper-title');
            if (titleEl) titleEl.innerText = `Lộ trình ${totalSits} tình huống`;

            const hasFilter = hasAnyActiveStructFilter();
            const matchingIndices = [];
            struct.situations.forEach((s, i) => {
                if (doesSituationMatchGrammarFilters(s, struct)) matchingIndices.push(i);
            });

            // Hiển thị huy hiệu bộ lọc & nút gạt "Chỉ chuyển qua câu khớp bộ lọc" ngay trên thanh Stepper
            const filterBadge = document.getElementById('ws-active-filter-badge');
            const lockWrap = document.getElementById('ws-lock-filter-wrap');
            const lockCheck = document.getElementById('ws-lock-filter-checkbox');

            if (hasFilter && matchingIndices.length < totalSits) {
                if (filterBadge) {
                    filterBadge.classList.remove('hidden');
                    filterBadge.innerHTML = `<i class="fa-solid fa-filter mr-1"></i>Khớp bộ lọc: ${matchingIndices.length}/${totalSits} câu <button type="button" onclick="clearWorkspaceFilter()" class="ml-1.5 text-rose-600 hover:underline font-extrabold" title="Xóa bộ lọc để hiện sáng toàn bộ các câu">✕ Bỏ lọc</button>`;
                }
                if (lockWrap) lockWrap.classList.remove('hidden');
                if (lockCheck) lockCheck.checked = state.lockFilterInWorkspace;
            } else {
                if (filterBadge) filterBadge.classList.add('hidden');
                if (lockWrap) lockWrap.classList.add('hidden');
            }

            const stepper = document.getElementById('situation-stepper');
            stepper.innerHTML = struct.situations.map((sit, idx) => {
                const isActive = idx === state.currentSituationIndex;
                const passScore = state.completedSituations[sit.id] || 0;
                const failScore = state.failedSituations[sit.id];
                const isDone = passScore >= 7;
                const isFailed = !isDone && failScore !== undefined;
                const isMatched = !hasFilter || matchingIndices.includes(idx);
                const sitCefr = normalizeCEFRLevel(sit.level);

                let btnStyle = "bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200";
                let statusIcon = "";
                let tooltip = `${sit.context} [${sitCefr}]`;

                if (isDone) {
                    tooltip += passScore >= 9 ? ' (Chuẩn xác)' : ' (Đạt chuẩn)';
                    statusIcon = '<i class="fa-solid fa-check text-[10px] text-emerald-600"></i>';
                } else if (isFailed) {
                    tooltip += ' (Chưa đạt • Cần làm lại)';
                    statusIcon = '<i class="fa-solid fa-exclamation text-[10px] text-amber-600"></i>';
                }

                if (isActive) {
                    btnStyle = "bg-indigo-600 text-white border-indigo-600 ring-2 ring-indigo-300 font-extrabold shadow-xs";
                    if (isDone) statusIcon = '<i class="fa-solid fa-check text-[10px] text-emerald-300"></i>';
                    else if (isFailed) statusIcon = '<i class="fa-solid fa-exclamation text-[10px] text-amber-300"></i>';
                } else if (isDone) {
                    btnStyle = "bg-emerald-50 text-emerald-700 border-emerald-300 font-bold";
                } else if (isFailed) {
                    btnStyle = "bg-amber-50 text-amber-800 border-amber-300 font-bold";
                } else if (hasFilter && isMatched) {
                    btnStyle = "bg-indigo-50/80 text-indigo-800 border-indigo-300 font-bold ring-1 ring-indigo-200";
                }

                const dimClass = (hasFilter && !isMatched && !isActive) ? "opacity-40 hover:opacity-80" : "";

                return `
                    <button id="sit-step-btn-${idx}" onclick="selectSituation(${idx})" class="relative min-w-[54px] sm:min-w-[60px] h-11 px-2 rounded-xl border text-xs sm:text-sm flex flex-col items-center justify-center leading-none shrink-0 transition-all ${btnStyle} ${dimClass}" title="${tooltip}">
                        <div class="flex items-center gap-0.5">
                            <span>${idx + 1}</span>
                            ${statusIcon}
                        </div>
                        <span class="text-[9px] font-bold opacity-75 mt-0.5">${sitCefr}</span>
                    </button>
                `;
            }).join('');

            // Tự động cuộn mượt mà đưa ô câu hỏi hiện tại vào chính giữa thanh trượt ngang
            scrollActiveStepperBtnIntoView();
        }

        function selectSituation(index) {
            state.currentSituationIndex = index;
            renderSituationStepper();
            renderCurrentQuestion();
        }

        // Cập nhật giao diện Streak & XP
        // Lấy đối tượng câu hỏi hiện hành (tùy theo chế độ Structure hay Topic)
        function getActiveQuestionObject() {
            if (state.practiceMode === 'structure') {
                const struct = SENTENCE_STRUCTURES.find(s => s.id === state.selectedStructureId);
                if (!struct) return null;
                const sit = struct.situations[state.currentSituationIndex];
                return {
                    ...sit,
                    isStructureMode: true,
                    structureInfo: struct
                };
            } else {
                return state.filteredList[state.currentIndex];
            }
        }

        // Hiển thị câu hỏi hiện tại lên giao diện
        function renderCurrentQuestion() {
            const question = getActiveQuestionObject();
            if (!question) return;
            if (typeof initSessionAttemptForQuestion === 'function') {
                initSessionAttemptForQuestion(question);
            }

            // Cập nhật badges & số thứ tự
            const levelInfo = LEVEL_LABELS[normalizeCEFRLevel(question.level)] || LEVEL_LABELS.B1;
            const levelBadge = document.getElementById('badge-level');
            levelBadge.innerText = levelInfo.text;
            levelBadge.className = `px-2.5 py-1 rounded-lg text-xs font-semibold border ${levelInfo.color}`;

            // Cập nhật nhãn Thì & Thể câu trên thanh tiêu đề câu hỏi
            const grammarMeta = getQuestionGrammarMeta(question, question.structureInfo);
            const tenseBadge = document.getElementById('badge-tense');
            const formBadge = document.getElementById('badge-form');
            if (tenseBadge) {
                tenseBadge.innerText = TENSE_LABELS[grammarMeta.tense] || "Thì Hiện tại";
            }
            if (formBadge) {
                formBadge.innerText = FORM_LABELS[grammarMeta.form] || "Khẳng định (+)";
                const formColors = {
                    affirmative: "bg-blue-50 text-blue-700 border-blue-100",
                    negative: "bg-rose-50 text-rose-700 border-rose-100",
                    question: "bg-amber-50 text-amber-800 border-amber-200"
                };
                formBadge.className = `px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${formColors[grammarMeta.form] || formColors.affirmative}`;
            }

            const promptLabelEl = document.getElementById('exercise-prompt-label');
            if (promptLabelEl) {
                promptLabelEl.innerText = question.isStructureMode
                    ? "Dịch câu sau sang tiếng Anh (áp dụng cấu trúc mục tiêu):"
                    : "Dịch câu sau sang tiếng Anh thật tự nhiên (phản xạ tổng hợp):";
            }

            if (question.isStructureMode) {
                const total = question.structureInfo.situations.length;
                const cur = state.currentSituationIndex + 1;
                const rawContext = question.context || '';
                const syncedContext = /^Tình huống\s+\d+/i.test(rawContext)
                    ? rawContext.replace(/^Tình huống\s+\d+(?:\s*\/\s*\d+)?/i, `Tình huống ${cur}/${total}`)
                    : (rawContext ? `Tình huống ${cur}/${total} • ${rawContext}` : `Tình huống ${cur}/${total}`);
                document.getElementById('badge-topic').innerText = syncedContext;
                document.getElementById('question-counter').innerText = `Tình huống ${cur} / ${total}`;
                
                const nextNum = cur < total ? cur + 1 : 1;
                document.getElementById('next-btn-label').innerText = `Tình huống tiếp (${nextNum}/${total})`;
                document.getElementById('result-next-btn-label').innerText = cur < total 
                    ? `Sang tình huống tiếp theo (${cur + 1}/${total})` 
                    : `Ôn lại từ tình huống 1/${total}`;
            } else {
                const topicTitle = TOPIC_LABELS[question.topic] || "Hàng ngày";
                const cpPrefix = state.activeCheckpointStageId === 'review_box'
                ? `🔄 Ôn câu sai • `
                 : (state.activeCheckpointStageId ? `🏆 Checkpoint • ` : '');
                document.getElementById('badge-topic').innerText = `${cpPrefix}${topicTitle}`;
                document.getElementById('question-counter').innerText = `Câu ${state.currentIndex + 1} / ${state.filteredList.length}`;
                document.getElementById('next-btn-label').innerText = "Câu tiếp theo";
                document.getElementById('result-next-btn-label').innerText = "Sang câu tiếp theo";
            }

            // Câu tiếng Việt
            document.getElementById('vietnamese-sentence').innerText = `"${question.vi}"`;
            const modalViEl = document.getElementById('hint-modal-vi-sentence');
            if (modalViEl) modalViEl.innerText = `"${question.vi}"`;

            // Reset 3 mức Gợi ý & đóng popup nếu đang mở
            state.activeHints = { 1: false, 2: false, 3: false };
            state.currentHintTab = 1;
            const hintsModalEl = document.getElementById('hints-popup-modal');
            if (hintsModalEl) hintsModalEl.classList.add('hidden');
            [1, 2, 3].forEach(lvl => {
                const box = document.getElementById(`hint-level-${lvl}`);
                if (box) box.classList.add('hidden');
            });
            updateHintButtonsUI();

            // Render Mức 1: Chỉ hiển thị từ vựng/cụm thực từ (tách hintForm/hintVi vs lemma/lemmaVi chuẩn Next.js)
            const hintsList = document.getElementById('hints-list');
            const cleanVocabHints = filterCleanVocabHints(question);
            if (cleanVocabHints.length > 0) {
                const escHintAttr = (v) => String(v || '')
                    .replace(/&/g, '&amp;')
                    .replace(/"/g, '&quot;')
                    .replace(/</g, '&lt;')
                    .replace(/>/g, '&gt;');
                hintsList.innerHTML = cleanVocabHints.map(h => {
                    const resolvedHint = (window.VA_LEMMA_RESOLVER && typeof window.VA_LEMMA_RESOLVER.resolveHintItem === 'function')
                        ? window.VA_LEMMA_RESOLVER.resolveHintItem(h)
                        : {
                            hintForm: h.hintForm || h.en || '',
                            hintVi: h.hintVi || h.vi || '',
                            lemma: h.lemma || h.en || '',
                            lemmaVi: h.lemmaVi || h.vi || ''
                        };
                    const displayEn = resolvedHint.hintForm || h.en || '';
                    const displayVi = resolvedHint.hintVi || h.vi || '';
                    return `
                    <div class="inline-flex items-center gap-1.5 bg-white border border-amber-200 px-3 py-1.5 rounded-xl text-xs shadow-xs"
                         data-hint-form="${escHintAttr(displayEn)}"
                         data-hint-lemma="${escHintAttr(resolvedHint.lemma)}"
                         data-hint-vi="${escHintAttr(displayVi)}"
                         data-lemma-vi="${escHintAttr(resolvedHint.lemmaVi)}">
                        <span class="font-bold text-indigo-700">${displayEn}</span>
                        <span class="text-slate-400">•</span>
                        <span class="text-slate-600">${displayVi}</span>
                        <button onclick="speakText('${String(displayEn).replace(/'/g, "\\'")}', this)" class="ml-1 text-slate-400 hover:text-indigo-600" title="Nghe từ này">
                            <i class="fa-solid fa-volume-low"></i>
                        </button>
                    </div>
                `;
                }).join('');
            } else {
                hintsList.innerHTML = `
                    <div class="text-xs text-amber-800/90 bg-white/80 border border-amber-200/70 px-3 py-2 rounded-xl leading-relaxed">
                        Câu này dùng toàn từ vựng cơ bản — bạn có thể chuyển sang <strong>Mức 2 (Ngữ pháp)</strong> để xem công thức nhé.
                    </div>
                `;
            }

            // Render Mức 2 (Ngữ pháp: gắn thêm công thức Trạm nếu chưa có) & Mức 3 (Khung ghép câu chuẩn)
            const pedagogy = buildRichPedagogyData(question);
            const stFormula = (question.isStructureMode && question.structureInfo && question.structureInfo.formula)
                ? question.structureInfo.formula
                : '';
            const formulaBanner = (stFormula && !String(pedagogy.grammarHint || '').includes(stFormula))
                ? `<div class="mb-2 px-3 py-1.5 rounded-lg bg-white border border-blue-200/80 text-[11px] font-mono font-semibold text-blue-800">${stFormula}</div>`
                : '';
            document.getElementById('hint-grammar-text').innerHTML = `${formulaBanner}<div>${pedagogy.grammarHint}</div>`;
            document.getElementById('hint-construction-text').innerHTML = buildMaskedConstructionHint(question);

            // Reset ô nhập liệu & khung kết quả
            document.getElementById('user-translation').value = '';
            document.getElementById('user-translation').focus();
            document.getElementById('result-panel').classList.add('hidden');
            document.getElementById('loading-panel').classList.add('hidden');
            updateShowAnswerButtonUI(false);
            setPrimaryButtonMode('check');
            state.lastResult = null;

            // Dọn thông báo kết quả cũ & cập nhật thanh trạng thái câu đến hạn trong Phiên ôn tập câu sai
            document.getElementById('va-review-due-inline-notice')?.remove();
            if (typeof syncAiGenerateButtonVisibility === 'function') {
                syncAiGenerateButtonVisibility();
            }
            if (typeof syncReviewBoxSessionOnQuestionRender === 'function') {
                syncReviewBoxSessionOnQuestionRender();
            }

        }

        function updateShowAnswerButtonUI(isShowing) {
            const iconEl = document.getElementById('show-answer-icon');
            const textEl = document.getElementById('show-answer-text');
            if (!iconEl || !textEl) return;
            if (isShowing) {
                iconEl.className = "fa-regular fa-eye-slash text-emerald-600";
                textEl.innerText = "Thu gọn đáp án";
            } else {
                iconEl.className = "fa-regular fa-eye text-emerald-600";
                textEl.innerText = "Xem đáp án";
            }
        }

        function toggleResultBodyCollapse(forceExpand = null) {
            const detailsBody = document.getElementById('result-details-body');
            const iconEl = document.getElementById('collapse-result-icon');
            const textEl = document.getElementById('collapse-result-text');
            if (!detailsBody) return;

            const shouldExpand = forceExpand !== null ? forceExpand : detailsBody.classList.contains('hidden');
            if (shouldExpand) {
                detailsBody.classList.remove('hidden');
                if (iconEl) iconEl.className = "fa-solid fa-chevron-up text-xs";
                if (textEl) textEl.innerText = "Thu gọn";
            } else {
                detailsBody.classList.add('hidden');
                if (iconEl) iconEl.className = "fa-solid fa-chevron-down text-xs";
                if (textEl) textEl.innerText = "Mở rộng";
            }
        }

        function hideResultPanel() {
            const resultPanel = document.getElementById('result-panel');
            if (resultPanel) resultPanel.classList.add('hidden');
            updateShowAnswerButtonUI(false);
            setPrimaryButtonMode('check');
            document.getElementById('user-translation').focus();
        }

        // Tập mảnh ngữ pháp đơn lẻ không nên đưa vào Mức 1 (Từ vựng) làm rác Sổ tay
        const VA_GRAMMAR_ONLY_HINTS = new Set([
            'am', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
            "i'm", "you're", "he's", "she's", "it's", "we're", "they're",
            "isn't", "aren't", "wasn't", "weren't",
            'do', 'does', 'did', "don't", "doesn't", "didn't",
            'have', 'has', 'had', "haven't", "hasn't", "hadn't",
            "i've", "you've", "we've", "they've",
            'will', "won't", 'would', 'can', "can't", 'could', 'should', 'must',
            'a', 'an', 'the',
            'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'her', 'us', 'them',
            'my', 'your', 'his', 'its', 'our', 'their',
            'this', 'that', 'these', 'those',
            'and', 'but', 'or', 'so', 'not', 'no', 'yes'
        ]);

        function normalizeHintToken(text) {
            return String(text || '').toLowerCase().trim().replace(/^[^a-z0-9']+|[^a-z0-9']+$/gi, '');
        }

        // Lọc từ vựng sạch cho Mức 1 (chỉ giữ thực từ / cụm từ đáng lưu Sổ tay)
       function filterCleanVocabHints(question) {
            const rawHints = Array.isArray(question && question.hints) ? question.hints : [];

            const rePronounPlusAux = /^(i|you|he|she|it|we|they|this|that|these|those|there)\s+(am|is|are|was|were|do|does|did|have|has|had|don't|doesn't|didn't|isn't|aren't|wasn't|weren't|haven't|hasn't|hadn't|can|can't|cannot|will|won't|would|wouldn't|could|couldn't|should|shouldn't|must)(\s+not)?$/i;
            const reAuxPlusPronoun = /^(am|is|are|was|were|do|does|did|have|has|had|don't|doesn't|didn't|isn't|aren't|wasn't|weren't|haven't|hasn't|hadn't|can|can't|will|won't|would|could|should)\s+(i|you|he|she|it|we|they|there|this|that|these|those)(\s+not)?$/i;
            const reContractedPronoun = /^(i'm|you're|he's|she's|it's|we're|they're|that's|there's|i've|you've|we've|they've|i'll|you'll|he'll|she'll|we'll|they'll)(\s+not)?$/i;
            const reFormulaNote = /^(v-?ing|v-?ed|v-?s\/es|to be|s\s*\+|a\s*\/\s*an|am\/is\/are|do\/does|is\/are|was\/were|have\/has)/i;
            const reWhOrModalChunk = /^(what|where|when|who|why|how|which)\s+(am|is|are|was|were|do|does|did)$|^(can|could|may)\s+i\s+have$/i;

            return rawHints.filter(h => {
                const rawTerm = h && (h.hintForm || h.en);
                if (!rawTerm) return false;
                const cleanFull = String(rawTerm)
                    .toLowerCase()
                    .replace(/[’`]/g, "'")
                    .replace(/[.?!,…]+$/g, '')
                    .replace(/\s+/g, ' ')
                    .trim();

                if (!cleanFull) return false;
                if (VA_GRAMMAR_ONLY_HINTS.has(cleanFull)) return false;
                if (rePronounPlusAux.test(cleanFull)) return false;
                if (reAuxPlusPronoun.test(cleanFull)) return false;
                if (reContractedPronoun.test(cleanFull)) return false;
                if (reFormulaNote.test(cleanFull)) return false;
                return true;
            });
        }

        // Tạo khung gợi ý Mức 3: Đúng thứ tự trái -> phải & chỉ che đúng ngữ pháp + từ vựng trọng tâm
        function buildMaskedConstructionHint(question) {
            const sample = (question && question.sampleCasual ? question.sampleCasual : '').trim();
            if (!sample) return 'Hãy ghép câu theo đúng công thức của cấu trúc mục tiêu.';

            // 1) Mạch ý (Bước 1 -> Bước 2 -> ...)
            let stepsHtml = '';
            if (Array.isArray(question.buildSteps) && question.buildSteps.length > 0) {
                stepsHtml = `
                    <div class="flex flex-wrap items-center gap-1.5 mb-3">
                        ${question.buildSteps.map((step, idx) => `
                            <span class="inline-flex items-center gap-1 bg-purple-100/90 text-purple-800 px-2.5 py-1 rounded-lg text-xs font-semibold">
                                <span class="font-extrabold">Bước ${idx + 1}:</span> ${step}
                            </span>
                            ${idx < question.buildSteps.length - 1 ? '<span class="text-purple-400 text-xs font-bold">→</span>' : ''}
                        `).join('')}
                    </div>
                `;
            } else {
                // Fallback cho 195 câu cũ: sắp xếp hints theo vị trí xuất hiện thực tế từ trái -> phải trong câu đáp án
                const lowerSample = sample.toLowerCase();
                const orderedHints = (question.hints || [])
                    .filter(h => h && h.en && h.vi)
                    .map(h => {
                        const needle = String(h.en).toLowerCase().trim();
                        const pos = lowerSample.indexOf(needle);
                        return { ...h, _pos: pos >= 0 ? pos : 9999 };
                    })
                    .sort((a, b) => a._pos - b._pos);

                if (orderedHints.length >= 2) {
                    stepsHtml = `
                        <div class="flex flex-wrap items-center gap-1.5 mb-3">
                            ${orderedHints.map((h, idx) => `
                                <span class="inline-flex items-center gap-1 bg-purple-100/90 text-purple-800 px-2.5 py-1 rounded-lg text-xs font-semibold">
                                    <span class="font-extrabold">Ý ${idx + 1}:</span> ${h.vi}
                                </span>
                                ${idx < orderedHints.length - 1 ? '<span class="text-purple-400 text-xs font-bold">→</span>' : ''}
                            `).join('')}
                        </div>
                    `;
                }
            }

            // 2) Nếu câu đã có sentenceFrame chuẩn (Chặng 4-8 hoặc câu đã biên tập): render trực tiếp nhãn [gợi ý]
            if (question.sentenceFrame && String(question.sentenceFrame).trim()) {
                const frameRendered = String(question.sentenceFrame)
                    .replace(/\[([^\]]+)\]/g, (_, label) =>
                        `<span class="inline-block px-2 py-0.5 mx-0.5 rounded-md bg-purple-100 text-purple-800 border border-purple-300/80 text-xs font-bold">${label.trim()}</span>`
                    );
                return `
                    ${stepsHtml}
                    <div class="text-xs text-slate-500 mb-1.5">Khung câu gợi ý (điền các phần trong ô tím):</div>
                    <div class="font-semibold text-slate-900 text-sm sm:text-base leading-loose">${frameRendered}</div>
                `;
            }

            // 3) Fallback thông minh cho 195 câu cũ: KHÔNG lấy keywords (tránh che hi/and),
            //    ưu tiên che cân bằng giữa Ngữ pháp mục tiêu (requiredPatterns) + Từ vựng thực (cleanVocabHints)
            const tokens = sample.split(/\s+/).filter(Boolean);
            const reqPatterns = ((question.structureInfo && question.structureInfo.requiredPatterns) || [])
                .map(p => String(p || '').toLowerCase().trim())
                .filter(Boolean);

            const vocabWordSet = new Set();
            filterCleanVocabHints(question).forEach(h => {
                String(h.en || '').split(/\s+/).forEach(part => {
                    const c = normalizeHintToken(part);
                    if (c.length >= 2 && !VA_GRAMMAR_ONLY_HINTS.has(c)) vocabWordSet.add(c);
                });
            });

            const neverMaskSet = new Set([
                'hi', 'hello', 'hey', 'please', 'thanks', 'thank',
                'and', 'but', 'or', 'so', 'too', 'also', 'well'
            ]);

            const isProperNounMidSentence = (token, idx) => {
                if (idx === 0) return false;
                const core = token.replace(/^[^a-zA-Z']+|[^a-zA-Z']+$/g, '');
                if (!core || /^I($|')/.test(core)) return false;
                return /^[A-Z][a-z]+$/.test(core);
            };

            const matchesRequiredGrammar = (clean) => {
                if (!clean) return false;
                return reqPatterns.some(pat => {
                    if (pat.startsWith("'")) return clean.endsWith(pat); // khớp 'm, 's, 're với I'm, she's...
                    if (pat === 'ing' || pat === '-ing') return clean.length > 4 && clean.endsWith('ing');
                    return clean === pat;
                });
            };

            const vocabIndices = [];
            const grammarIndices = [];
            const fallbackIndices = [];

            tokens.forEach((tok, idx) => {
                const clean = normalizeHintToken(tok);
                if (!clean || neverMaskSet.has(clean) || isProperNounMidSentence(tok, idx)) return;

                const isVocab = vocabWordSet.has(clean);
                const isGrammar = matchesRequiredGrammar(clean);

                if (isVocab) vocabIndices.push(idx);
                else if (isGrammar) grammarIndices.push(idx);
                else if (clean.length >= 4 && !VA_GRAMMAR_ONLY_HINTS.has(clean)) fallbackIndices.push(idx);
            });

            // Giới hạn che ~40-45% số từ (tối thiểu 2, tối đa 4 ô trống)
            const maxBlanks = tokens.length <= 3
                ? 1
                : Math.min(4, Math.max(2, Math.round(tokens.length * 0.45)));

            const maskedSet = new Set();

            // Chia đều suất che: ưu tiên lấy ít nhất 1-2 từ vựng mục tiêu + 1-2 điểm ngữ pháp mục tiêu
            const vocabQuota = Math.min(vocabIndices.length, Math.ceil(maxBlanks / 2));
            for (let i = 0; i < vocabQuota && maskedSet.size < maxBlanks; i++) {
                maskedSet.add(vocabIndices[i]);
            }
            for (const idx of grammarIndices) {
                if (maskedSet.size >= maxBlanks) break;
                maskedSet.add(idx);
            }
            for (const idx of vocabIndices) {
                if (maskedSet.size >= maxBlanks) break;
                maskedSet.add(idx);
            }
            for (const idx of fallbackIndices) {
                if (maskedSet.size >= maxBlanks) break;
                maskedSet.add(idx);
            }

            const maskedSentence = tokens.map((tok, idx) => {
                if (!maskedSet.has(idx)) return tok;
                const m = tok.match(/^([^a-zA-Z0-9']*)([a-zA-Z0-9'-]+)([^a-zA-Z0-9']*)$/);
                const lead = m ? m[1] : '';
                const trail = m ? m[3] : '';
                return `${lead}<span class="inline-block px-1 mx-0.5 text-purple-600 font-extrabold tracking-widest border-b-2 border-purple-400">_____</span>${trail}`;
            }).join(' ');

            return `
                ${stepsHtml}
                <div class="text-xs text-slate-500 mb-1.5">Khung câu gợi ý (tự điền ${maskedSet.size} chỗ trống trọng tâm):</div>
                <div class="font-semibold text-slate-900 text-sm sm:text-base leading-relaxed">${maskedSentence}</div>
            `;
        }

        function openHintsModal(initialLevel = null) {
            const modal = document.getElementById('hints-popup-modal');
            if (!modal) return;
            modal.classList.remove('hidden');

            const targetLvl = [1, 2, 3].includes(initialLevel)
                ? initialLevel
                : (state.currentHintTab || 1);
            toggleHintLevel(targetLvl);
        }

        function closeHintsModal() {
            const modal = document.getElementById('hints-popup-modal');
            if (modal) modal.classList.add('hidden');
            const inputEl = document.getElementById('user-translation');
            if (inputEl) inputEl.focus();
        }

        function toggleHintLevel(level) {
            const lvl = [1, 2, 3].includes(level) ? level : 1;
            state.currentHintTab = lvl;
            state.activeHints[lvl] = true;

            const activeQ = (typeof getActiveQuestionObject === 'function') ? getActiveQuestionObject() : null;
            if (typeof markSessionHintUsed === 'function') {
                markSessionHintUsed(lvl);
            }
            if (typeof window.vaMarkReviewHintUsed === 'function' && activeQ) {
                window.vaMarkReviewHintUsed(activeQ, lvl);
            }

            [1, 2, 3].forEach(i => {
                const box = document.getElementById(`hint-level-${i}`);
                if (!box) return;
                if (i === lvl) box.classList.remove('hidden');
                else box.classList.add('hidden');
            });
            updateHintButtonsUI();
            if (typeof renderReviewHintRuleNoticeInModal === 'function') {
                renderReviewHintRuleNoticeInModal(lvl);
            }
        }

        function updateHintButtonsUI() {
            const configs = {
                1: {
                    active: "flex items-center justify-center gap-1.5 text-xs font-extrabold py-2 px-2 rounded-xl bg-amber-500 text-white shadow-xs transition-all",
                    inactive: "flex items-center justify-center gap-1.5 text-xs font-bold py-2 px-2 rounded-xl text-amber-800 hover:bg-white/70 transition-all",
                    badgeActive: "w-4 h-4 rounded-full bg-white text-amber-600 text-[10px] font-extrabold flex items-center justify-center",
                    badgeInactive: "w-4 h-4 rounded-full bg-amber-200/90 text-amber-800 text-[10px] font-extrabold flex items-center justify-center",
                    label: "Từ vựng"
                },
                2: {
                    active: "flex items-center justify-center gap-1.5 text-xs font-extrabold py-2 px-2 rounded-xl bg-blue-600 text-white shadow-xs transition-all",
                    inactive: "flex items-center justify-center gap-1.5 text-xs font-bold py-2 px-2 rounded-xl text-blue-800 hover:bg-white/70 transition-all",
                    badgeActive: "w-4 h-4 rounded-full bg-white text-blue-600 text-[10px] font-extrabold flex items-center justify-center",
                    badgeInactive: "w-4 h-4 rounded-full bg-blue-200/90 text-blue-800 text-[10px] font-extrabold flex items-center justify-center",
                    label: "Ngữ pháp"
                },
                3: {
                    active: "flex items-center justify-center gap-1.5 text-xs font-extrabold py-2 px-2 rounded-xl bg-purple-600 text-white shadow-xs transition-all",
                    inactive: "flex items-center justify-center gap-1.5 text-xs font-bold py-2 px-2 rounded-xl text-purple-800 hover:bg-white/70 transition-all",
                    badgeActive: "w-4 h-4 rounded-full bg-white text-purple-600 text-[10px] font-extrabold flex items-center justify-center",
                    badgeInactive: "w-4 h-4 rounded-full bg-purple-200/90 text-purple-800 text-[10px] font-extrabold flex items-center justify-center",
                    label: "Tạo câu"
                }
            };

            [1, 2, 3].forEach(lvl => {
                const btn = document.getElementById(`hint-btn-${lvl}`);
                if (!btn) return;
                const cfg = configs[lvl];
                const isSelected = state.currentHintTab === lvl;
                btn.className = isSelected ? cfg.active : cfg.inactive;
                btn.innerHTML = `
                    <span class="${isSelected ? cfg.badgeActive : cfg.badgeInactive}">${lvl}</span>
                    <span>${cfg.label}</span>
                `;
            });

            // Cập nhật badge số mức gợi ý đã mở trên nút Gợi ý chính
            const usedCount = [1, 2, 3].filter(i => state.activeHints[i]).length;
            const badge = document.getElementById('hint-used-count-badge');
            if (badge) {
                if (usedCount > 0) {
                    badge.innerText = `${usedCount}/3`;
                    badge.classList.remove('hidden');
                } else {
                    badge.classList.add('hidden');
                }
            }
        }

        // Chức năng Xem đáp án trực tiếp & Các cách nói tương tự (Hỗ trợ bấm lần nữa để thu gọn)
        function showDirectAnswer() {
            const resultPanel = document.getElementById('result-panel');
            if (resultPanel && !resultPanel.classList.contains('hidden') && state.lastResult && state.lastResult.isDirectAnswerView) {
                hideResultPanel();
                return;
            }

            const question = getActiveQuestionObject();
            if (!question) return;
            if (typeof markSessionDirectAnswerViewed === 'function') {
                markSessionDirectAnswerViewed();
            }

            const pedagogy = buildRichPedagogyData(question);
            const directResult = {
                score: 0,
                isDirectAnswerView: true,
                used_target_structure: true,
                title: "Đáp án chuẩn & Các cách diễn đạt tương tự",
                feedback: question.isStructureMode
                    ? `Nghe phát âm câu mẫu, xem các cách nói tương đương bên dưới rồi tự gõ lại để nhớ cấu trúc "${question.structureInfo.shortName}".`
                    : "Nghe phát âm câu mẫu, xem các cách nói tương đương bên dưới rồi tự gõ lại để ghi nhớ.",
                casual_native: question.sampleCasual,
                formal_native: question.sampleFormal,
                alternatives: pedagogy.alternatives
            };

            displayEvaluationResult(directResult, question, "");
        }

        function nextQuestion() {
            if (state.practiceMode === 'structure') {
                const struct = SENTENCE_STRUCTURES.find(s => s.id === state.selectedStructureId);
                if (!struct) return;

                if (hasAnyActiveStructFilter() && state.lockFilterInWorkspace) {
                    const matched = [];
                    struct.situations.forEach((s, idx) => {
                        if (doesSituationMatchGrammarFilters(s, struct)) matched.push(idx);
                    });
                    if (matched.length > 0) {
                        const nextMatch = matched.find(i => i > state.currentSituationIndex);
                        state.currentSituationIndex = nextMatch !== undefined ? nextMatch : matched[0];
                        renderSituationStepper();
                        renderCurrentQuestion();
                        return;
                    }
                }

                state.currentSituationIndex = (state.currentSituationIndex + 1) % struct.situations.length;
                renderSituationStepper();
                renderCurrentQuestion();
            } else {
                if (state.activeCheckpointStageId === 'review_box') {
                    if (handleNextQuestionInReviewBox()) return;
                }
                state.currentIndex = (state.currentIndex + 1) % state.filteredList.length;
                renderCurrentQuestion();
            }
             }
        // 8. CÁC HÀM TIỆN ÍCH (CLIPBOARD, TOAST, EXPONENTIAL BACKOFF)
        function copySentence(elementId) {
            const text = document.getElementById(elementId).innerText.replace(/^["']|["']$/g, '');
            const tempInput = document.createElement('textarea');
            tempInput.value = text;
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand('copy');
            document.body.removeChild(tempInput);
            showToast("Đã sao chép câu tiếng Anh vào bộ nhớ tạm!", "success");
        }

        function showToast(message, type = "info") {
            const container = document.getElementById('toast-container');
            const toast = document.createElement('div');
            
            const colors = {
                success: "bg-slate-900 text-white border-l-4 border-emerald-400",
                warning: "bg-slate-900 text-white border-l-4 border-amber-400",
                info: "bg-slate-900 text-white border-l-4 border-indigo-400"
            };

            const icons = {
                success: "fa-circle-check text-emerald-400",
                warning: "fa-triangle-exclamation text-amber-400",
                info: "fa-circle-info text-indigo-400"
            };

            toast.className = `pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg text-xs sm:text-sm font-medium transition-all transform translate-y-2 opacity-0 ${colors[type] || colors.info}`;
            toast.innerHTML = `<i class="fa-solid ${icons[type] || icons.info}"></i><span>${message}</span>`;

            container.appendChild(toast);
            requestAnimationFrame(() => {
                toast.classList.remove('translate-y-2', 'opacity-0');
            });

            setTimeout(() => {
                toast.classList.add('opacity-0', 'translate-y-2');
                setTimeout(() => toast.remove(), 300);
            }, 3000);
        }

        async function fetchWithBackoff(url, options, retries = 3, delay = 1000) {
            for (let i = 0; i < retries; i++) {
                try {
                    const res = await fetch(url, options);
                    if (res.ok || res.status < 500) return res;
                } catch (e) {
                    if (i === retries - 1) throw e;
                }
                await new Promise(r => setTimeout(r, delay * Math.pow(2, i)));
            }
            throw new Error("Max retries reached");
        }

    // ==================== ĐIỀU KHIỂN THANH TRƯỢT ĐÁY & PHÍM TẮT ====================
        // 1. Lùi về câu hỏi / tình huống trước đó (Nút <)
        function prevQuestion() {
            if (state.practiceMode === 'structure') {
                const struct = SENTENCE_STRUCTURES.find(s => s.id === state.selectedStructureId);
                if (!struct) return;

                if (hasAnyActiveStructFilter() && state.lockFilterInWorkspace) {
                    const matched = [];
                    struct.situations.forEach((s, idx) => {
                        if (doesSituationMatchGrammarFilters(s, struct)) matched.push(idx);
                    });
                    if (matched.length > 0) {
                        const prevMatches = matched.filter(i => i < state.currentSituationIndex);
                        state.currentSituationIndex = prevMatches.length > 0 ? prevMatches[prevMatches.length - 1] : matched[matched.length - 1];
                        renderSituationStepper();
                        renderCurrentQuestion();
                        return;
                    }
                }

                state.currentSituationIndex = (state.currentSituationIndex - 1 + struct.situations.length) % struct.situations.length;
                renderSituationStepper();
                renderCurrentQuestion();
            } else {
                state.currentIndex = (state.currentIndex - 1 + state.filteredList.length) % state.filteredList.length;
                renderCurrentQuestion();
            }
        }

        // 2. Làm lại câu hiện tại (Nút Làm lại / Esc)
        function retryCurrentQuestion() {
            const inputEl = document.getElementById('user-translation');
            if (inputEl) {
                inputEl.value = '';
                inputEl.focus();
            }
            hideResultPanel();
            if (typeof resetSpeechEvalPanel === 'function') resetSpeechEvalPanel();
            showToast("Đã làm mới ô nhập để bạn dịch lại!", "info");
        }

        // 3. Lắng nghe phím tắt toàn cục (F1: Phát âm, F4: Hiện đáp án, Esc: Làm lại)
        document.addEventListener('keydown', (e) => {
            const sharedCard = document.getElementById('shared-exercise-card');
            if (!sharedCard || sharedCard.classList.contains('hidden')) return;

            if (e.key === 'F1') {
                e.preventDefault();
                speakTargetAnswer(0.95);
            } else if (e.key === 'F4') {
                e.preventDefault();
                showDirectAnswer();
            } else if (e.key === 'Escape') {
                e.preventDefault();
                const aiVarKeyModal = document.getElementById('va-ai-variation-key-modal');
                if (aiVarKeyModal) {
                    aiVarKeyModal.remove();
                    return;
                }
                const reviewCompleteModal = document.getElementById('va-review-complete-modal');
                if (reviewCompleteModal) {
                    reviewCompleteModal.remove();
                    return;
                }
                const topicFilterModal = document.getElementById('topic-filter-modal');
                if (topicFilterModal && !topicFilterModal.classList.contains('hidden')) {
                    closeTopicFilterModal();
                    return;
                }
                const structFilterModal = document.getElementById('struct-filter-modal');
                if (structFilterModal && !structFilterModal.classList.contains('hidden')) {
                    closeStructFilterModal();
                    return;
                }
                const hintsModal = document.getElementById('hints-popup-modal');
                if (hintsModal && !hintsModal.classList.contains('hidden')) {
                    closeHintsModal();
                    return;
                }
                retryCurrentQuestion();
            }
        });
  // ==================== TỰ ĐỘNG ĐỒNG BỘ NÚT KIỂM TRA <-> TIẾP TỤC ====================
        state.primaryBtnMode = 'check'; // 'check' | 'next'

        function setPrimaryButtonMode(mode) {
            state.primaryBtnMode = mode;
            const btn = document.getElementById('submit-btn');
            if (!btn) return;

            const textEl = document.getElementById('submit-btn-text');
            const kbdEl = document.getElementById('submit-btn-kbd');
            const mobIconEl = document.getElementById('submit-btn-mobile-icon');

            if (mode === 'next') {
                btn.className = "w-12 h-10 sm:w-auto sm:flex-1 sm:py-2.5 sm:px-6 rounded-full bg-amber-500 hover:bg-amber-600 text-white flex items-center justify-center gap-1.5 text-xs sm:text-sm font-extrabold whitespace-nowrap shadow-md shadow-amber-200 transition-all";
                if (kbdEl) kbdEl.className = "hidden md:inline-block px-1.5 py-0.5 bg-amber-600/80 text-amber-50 border border-amber-400/50 rounded text-[10px] font-mono";
                if (mobIconEl) mobIconEl.className = "fa-solid fa-arrow-right sm:hidden text-sm";
                if (textEl) textEl.innerHTML = `Tiếp tục <i class="fa-solid fa-arrow-right text-[11px] ml-0.5"></i>`;
            } else {
                btn.className = "w-12 h-10 sm:w-auto sm:flex-1 sm:py-2.5 sm:px-6 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center gap-1.5 text-xs sm:text-sm font-extrabold whitespace-nowrap shadow-md shadow-indigo-200 transition-all";
                if (kbdEl) kbdEl.className = "hidden md:inline-block px-1.5 py-0.5 bg-indigo-500/80 text-indigo-100 border border-indigo-400/50 rounded text-[10px] font-mono";
                if (mobIconEl) mobIconEl.className = "fa-solid fa-check sm:hidden text-sm";
                if (textEl) textEl.innerText = "Kiểm tra";
            }
        }

        function handlePrimaryDockAction() {
            if (document.getElementById('va-review-complete-modal')) return;
            const resultPanel = document.getElementById('result-panel');
            const isResultVisible = resultPanel && !resultPanel.classList.contains('hidden');

            if (state.primaryBtnMode === 'next' || isResultVisible) {
                nextQuestion();
                setPrimaryButtonMode('check');
            } else {
                evaluateTranslation();
            }
        }

        // Tự động theo dõi bảng kết quả (#result-panel): Hễ hiện kết quả là đổi sang "Tiếp tục", ẩn đi là về "Kiểm tra"
        document.addEventListener('DOMContentLoaded', () => {
            const resultPanel = document.getElementById('result-panel');
            const submitBtn = document.getElementById('submit-btn');
            const textarea = document.getElementById('user-translation');

            // Đảm bảo nút submit luôn gọi hàm thông minh mới
            if (submitBtn) {
                submitBtn.setAttribute('onclick', 'handlePrimaryDockAction()');
            }

            // Khi học viên gõ sửa lại chữ trong ô -> Đổi nút về lại "Kiểm tra" để chấm lại
            if (textarea) {
                textarea.addEventListener('input', () => {
                    if (state.primaryBtnMode === 'next') {
                        setPrimaryButtonMode('check');
                    }
                });
            }

            if (resultPanel) {
                const observer = new MutationObserver(() => {
                    const isVisible = !resultPanel.classList.contains('hidden');
                    setPrimaryButtonMode(isVisible ? 'next' : 'check');
                    if (isVisible && state.activeCheckpointStageId === 'review_box') {
                        handleReviewBoxAfterGrade();
                        // Kiểm tra lại nhẹ sau 80ms phòng trường hợp va_review_box được ghi ngay sau khi hiện bảng kết quả
                        setTimeout(() => {
                            if (!resultPanel.classList.contains('hidden') && state.activeCheckpointStageId === 'review_box') {
                                handleReviewBoxAfterGrade();
                            }
                        }, 80);
                    }
                });
                observer.observe(resultPanel, { attributes: true, attributeFilter: ['class'] });
            }
        });

// [Đã tách Tìm kiếm toàn màn hình, Hộp ôn tập & Modal Tâm sự tác giả sang: js/modals_search.js]
// ==================== ĐỒNG BỘ THÔNG BÁO HOÀN THÀNH CÂU ĐẾN HẠN HÔM NAY (PHIÊN ÔN CÂU SAI) ====================
const reviewBoxSessionTracker = {
    active: false,
    listRef: null,
    initialDueCount: 0,
    prevDueCount: 0,
    dueDoneAnnounced: false,
    dueModalShown: false
};

function isReviewBoxItemDue(item, nowTs = Date.now()) {
    if (!item) return false;
    const rawDue = item.nextReviewDue ?? item.nextReview ?? item.dueDate ?? item.nextReviewDate ?? item.nextReviewAt ?? 0;
    if (!rawDue) return true;
    let ts = NaN;
    if (typeof rawDue === 'number') {
        ts = rawDue;
    } else if (typeof rawDue === 'string') {
        const trimmed = rawDue.trim();
        if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
            const parts = trimmed.split('-').map(Number);
            ts = new Date(parts[0], parts[1] - 1, parts[2], 0, 0, 0, 0).getTime();
        } else {
            ts = new Date(trimmed).getTime();
        }
    }
    if (Number.isNaN(ts)) return true;
    return ts <= nowTs;
}

function getReviewBoxDueStats() {
    let list = [];
    try {
        const raw = JSON.parse(localStorage.getItem('va_review_box') || '[]');
        if (Array.isArray(raw)) list = raw;
    } catch (e) {}

    const nowTs = Date.now();
    let dueCount = 0;
    let upcomingCount = 0;
    list.forEach(item => {
        if (isReviewBoxItemDue(item, nowTs)) dueCount += 1;
        else upcomingCount += 1;
    });

    return {
        list,
        total: list.length,
        dueCount,
        upcomingCount
    };
}

function getSrsVocabDueCountForReviewModal() {
    try {
        const bank = JSON.parse(localStorage.getItem('va_vocab_bank') || '[]');
        if (window.SrsVocabEngine && typeof window.SrsVocabEngine.getBoxStats === 'function') {
            return window.SrsVocabEngine.getBoxStats(bank).dueTotal || 0;
        }
    } catch (e) {}
    return 0;
}

function doesReviewListMatchQuestion(reviewItem, questionObj) {
    if (!reviewItem || !questionObj) return false;
    const qId = questionObj.id !== undefined && questionObj.id !== null ? String(questionObj.id).trim() : '';
    const itemSid = String(reviewItem.situationId || reviewItem.id || reviewItem.sitId || '').trim();
    if (qId && itemSid && itemSid === qId) return true;
    const norm = (s) => (typeof normalizeReviewMatchVi === 'function')
        ? normalizeReviewMatchVi(s)
        : String(s || '').replace(/^["'“”‘’]+|["'“”‘’]+$/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
    const qVi = norm(questionObj.vi);
    const itemVi = norm(reviewItem.vi);
    return Boolean(qVi && itemVi && qVi === itemVi);
}

function getCurrentQuestionReviewRecord(stats = null) {
    const q = (typeof getActiveQuestionObject === 'function') ? getActiveQuestionObject() : null;
    if (!q) return null;
    const st = stats || getReviewBoxDueStats();
    return st.list.find(rb => doesReviewListMatchQuestion(rb, q)) || null;
}

function renderReviewHintRuleNoticeInModal(activeLvl = 1) {
    const modal = document.getElementById('hints-popup-modal');
    if (!modal) return;

    let noticeEl = document.getElementById('va-hints-review-rule-banner');
    if (state.activeCheckpointStageId !== 'review_box') {
        if (noticeEl) noticeEl.classList.add('hidden');
        return;
    }

    if (!noticeEl) {
        const tabBar = document.getElementById('hint-btn-1')?.parentElement;
        if (!tabBar || !tabBar.parentElement) return;
        noticeEl = document.createElement('div');
        noticeEl.id = 'va-hints-review-rule-banner';
        tabBar.parentElement.insertBefore(noticeEl, tabBar);
    }

    const rec = getCurrentQuestionReviewRecord();
    const srsStage = Number(rec?.srsStage) || 1;
    const isStage2 = srsStage >= 2;
    const isLvl3 = Number(activeLvl) === 3;

    noticeEl.classList.remove('hidden');
    if (isStage2) {
        noticeEl.className = 'mb-3 px-3.5 py-2.5 rounded-2xl bg-rose-50/90 border border-rose-200/90 text-[11px] sm:text-xs text-rose-900 leading-relaxed flex items-start gap-2';
        noticeEl.innerHTML = `
            <i class="fa-solid fa-shield-halved text-rose-500 mt-0.5 shrink-0"></i>
            <span><strong>Vòng xóa sổ (Nấc 2/2):</strong> Dùng bất kỳ mức Gợi ý nào sẽ <strong>giữ nguyên Nấc 2/2 &amp; hẹn ôn lại ngày mai</strong> (hãy tự dịch không cần gợi ý để gỡ khỏi Hộp nhé!).</span>
        `;
    } else if (isLvl3) {
        noticeEl.className = 'mb-3 px-3.5 py-2.5 rounded-2xl bg-amber-50/95 border border-amber-300/90 text-[11px] sm:text-xs text-amber-950 leading-relaxed flex items-start gap-2';
        noticeEl.innerHTML = `
            <i class="fa-solid fa-triangle-exclamation text-amber-500 mt-0.5 shrink-0"></i>
            <span>Bạn đang mở <strong>Mức 3 (Tạo câu)</strong> ở Nấc 1/2 — câu này sẽ <strong>giữ nguyên Nấc 1/2 &amp; hẹn ôn lại ngày mai</strong> để tránh trí nhớ ảo nhé.</span>
        `;
    } else {
        noticeEl.className = 'mb-3 px-3.5 py-2.5 rounded-2xl bg-indigo-50/80 border border-indigo-200/80 text-[11px] sm:text-xs text-indigo-950 leading-relaxed flex items-start gap-2';
        noticeEl.innerHTML = `
            <i class="fa-solid fa-circle-info text-indigo-500 mt-0.5 shrink-0"></i>
            <span><strong>Phiên ôn câu sai (Nấc 1/2):</strong> Xem <strong>Mức 1–2</strong> vẫn được lên Nấc 2 bình thường. Riêng <strong>Mức 3 (Tạo câu)</strong> sẽ giữ Nấc 1 &amp; hẹn ôn lại ngày mai.</span>
        `;
    }
}

function syncAiGenerateButtonVisibility() {
    const aiGenBtn = document.getElementById('ai-generate-btn');
    if (!aiGenBtn) return;
    const isReviewOrSpecialSession = state.activeCheckpointStageId === 'review_box'
        || (state.practiceMode !== 'structure' && Boolean(state.activeCheckpointStageId));
    aiGenBtn.classList.toggle('hidden', isReviewOrSpecialSession);
}

function resetReviewBoxSessionTracker() {
    reviewBoxSessionTracker.active = false;
    reviewBoxSessionTracker.listRef = null;
    reviewBoxSessionTracker.initialDueCount = 0;
    reviewBoxSessionTracker.prevDueCount = 0;
    reviewBoxSessionTracker.dueDoneAnnounced = false;
    reviewBoxSessionTracker.dueModalShown = false;
    const banner = document.getElementById('va-review-due-status-banner');
    if (banner) banner.classList.add('hidden');
    document.getElementById('va-review-due-inline-notice')?.remove();
    syncAiGenerateButtonVisibility();
}

function ensureReviewDueStatusBannerElement() {
    let banner = document.getElementById('va-review-due-status-banner');
    if (!banner) {
        const cpBanner = document.getElementById('checkpoint-mode-banner');
        if (!cpBanner || !cpBanner.parentElement) return null;
        banner = document.createElement('div');
        banner.id = 'va-review-due-status-banner';
        banner.className = 'hidden mx-3 sm:mx-0';
        cpBanner.insertAdjacentElement('afterend', banner);
    }
    return banner;
}

function renderReviewDueStatusBanner(stats = null) {
    const banner = ensureReviewDueStatusBannerElement();
    if (!banner) return;

    if (state.activeCheckpointStageId !== 'review_box') {
        banner.classList.add('hidden');
        return;
    }

    const st = stats || getReviewBoxDueStats();
    banner.classList.remove('hidden');

    const curRec = getCurrentQuestionReviewRecord(st);
    const curStage = Number(curRec?.srsStage) || 1;
    const curStagePill = curRec
        ? (curStage >= 2
            ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200 font-extrabold text-[11px]">Nấc 2/2 • Vòng xóa sổ</span>`
            : `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 font-extrabold text-[11px]">Nấc 1/2 • Cần sửa</span>`)
        : '';

    // Trường hợp 1: Vẫn còn câu đến hạn hôm nay -> hiển thị dải tiến độ gọn nhẹ + Nấc hiện tại của câu
    if (st.dueCount > 0) {
        const upcomingNote = st.upcomingCount > 0
            ? `<span class="text-slate-400">•</span><span class="text-slate-500 font-semibold">${st.upcomingCount} câu chưa tới hạn</span>`
            : '';
        banner.innerHTML = `
            <div class="bg-white rounded-2xl border border-amber-200/90 px-4 py-2.5 shadow-2xs flex flex-wrap items-center justify-between gap-2 text-xs">
                <div class="flex items-center gap-2 flex-wrap">
                    <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 font-extrabold">
                        <i class="fa-solid fa-bullseye text-[10px]"></i>
                        <span>Đến hạn hôm nay: ${st.dueCount} câu</span>
                    </span>
                    ${curStagePill}
                    ${upcomingNote}
                </div>
                <span class="text-[11px] text-slate-400 font-medium hidden sm:inline">Hoàn thành hết câu đến hạn để hoàn tất nhiệm vụ hôm nay</span>
            </div>
        `;
        return;
    }

    // Trường hợp 2: Vừa làm xong câu đến hạn cuối cùng trong phiên này (dueCount về 0) -> Banner xanh chúc mừng gọn, không lặp nút
    if (reviewBoxSessionTracker.initialDueCount > 0 || reviewBoxSessionTracker.dueDoneAnnounced) {
        const detailText = st.upcomingCount > 0
            ? `Mục đến hạn hôm nay đã về <strong>0</strong>. Hiện chỉ còn <strong>${st.upcomingCount} câu chưa tới hạn</strong> — bạn có thể dừng ở đây hoặc ôn sớm thêm nhé!`
            : `Mục đến hạn hôm nay đã về <strong>0</strong> và Hộp ôn tập mẫu câu của bạn đã sạch bóng!`;
        banner.innerHTML = `
            <div class="bg-emerald-50/90 rounded-2xl border-2 border-emerald-300 px-4 py-3 shadow-xs flex items-start sm:items-center gap-3 animate-fade-in">
                <div class="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center text-base shrink-0 shadow-2xs">
                    <i class="fa-solid fa-circle-check"></i>
                </div>
                <div class="min-w-0">
                    <div class="text-xs sm:text-sm font-extrabold text-emerald-900 leading-snug">
                        🎉 Đã hoàn thành toàn bộ câu đến hạn hôm nay!
                    </div>
                    <p class="text-[11px] sm:text-xs text-emerald-800/90 leading-relaxed mt-0.5">${detailText}</p>
                </div>
            </div>
        `;
        return;
    }

    // Trường hợp 3: Vào phòng khi vốn đã 0 câu đến hạn (đang ôn sớm các câu chưa tới hạn)
    banner.innerHTML = `
        <div class="bg-emerald-50/70 rounded-2xl border border-emerald-200 px-4 py-2.5 flex items-center gap-2 text-xs">
            <i class="fa-solid fa-circle-check text-emerald-600 shrink-0"></i>
            <span class="text-emerald-900 font-bold">
                Đã xong câu đến hạn hôm nay (0)
                ${st.upcomingCount > 0 ? `<span class="font-medium text-emerald-800/85"> • Bạn đang ôn sớm ${st.upcomingCount} câu chưa tới hạn (giữ nguyên lịch hẹn cũ)</span>` : ''}
            </span>
        </div>
    `;
}

function ensureReviewDueNoticeStyles() {
    if (document.getElementById('va-review-due-notice-style')) return;
    const st = document.createElement('style');
    st.id = 'va-review-due-notice-style';
    st.textContent = `
        #va-review-due-inline-notice {
            background: linear-gradient(90deg, #059669 0%, #0d9488 100%) !important;
            color: #ffffff !important;
        }
        #va-review-due-inline-notice .va-due-title {
            color: #ffffff !important;
        }
        #va-review-due-inline-notice .va-due-sub {
            color: rgba(236, 253, 245, 0.95) !important;
        }
        #va-review-due-inline-notice .va-due-btn-back {
            background-color: #ffffff !important;
            color: #065f46 !important;
            border: 1px solid rgba(255, 255, 255, 0.9) !important;
        }
        #va-review-due-inline-notice .va-due-btn-back:hover {
            background-color: #ecfdf5 !important;
            color: #064e3b !important;
        }
        #va-review-due-inline-notice .va-due-btn-srs {
            background-color: #fbbf24 !important;
            color: #0f172a !important;
            border: 1px solid #f59e0b !important;
        }
        #va-review-due-inline-notice .va-due-btn-srs:hover {
            background-color: #fcd34d !important;
            color: #0f172a !important;
        }
    `;
    document.head.appendChild(st);
}

function renderInlineDueDoneNoticeInResultPanel(stats) {
    const resultPanel = document.getElementById('result-panel');
    const scoreHeader = document.getElementById('score-header');
    if (!resultPanel || !scoreHeader) return;

    ensureReviewDueNoticeStyles();
    document.getElementById('va-review-due-inline-notice')?.remove();

    const srsDue = getSrsVocabDueCountForReviewModal();
    const notice = document.createElement('div');
    notice.id = 'va-review-due-inline-notice';
    notice.className = 'px-5 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3';

    const subLine = stats.upcomingCount > 0
        ? `Mục đến hạn hôm nay đã về 0 (còn ${stats.upcomingCount} câu chưa tới hạn cho lịch hẹn sau).`
        : 'Mục đến hạn hôm nay đã về 0 — Hộp ôn tập mẫu câu đã sạch bóng!';

    notice.innerHTML = `
        <div class="flex items-center gap-2.5 min-w-0 flex-1">
            <span class="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center text-sm shrink-0">
                <i class="fa-solid fa-trophy text-amber-200"></i>
            </span>
            <div class="min-w-0">
                <p class="va-due-title text-xs sm:text-sm font-extrabold leading-snug">Bạn đã hoàn thành nhiệm vụ câu đến hạn hôm nay!</p>
                <p class="va-due-sub text-[11px] leading-snug mt-0.5">${subLine}</p>
            </div>
        </div>
        <div class="flex items-center gap-2 shrink-0">
            ${srsDue > 0 && typeof window.vaOpenSrsVocabReview === 'function' ? `
                <button type="button" onclick="window.vaOpenSrsVocabReview()"
                    class="va-due-btn-srs inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold shadow-xs transition-all cursor-pointer">
                    <i class="fa-solid fa-layer-group text-[11px]"></i>
                    <span>Ôn từ SRS (${srsDue})</span>
                </button>
            ` : ''}
            <button type="button" onclick="window.vaExitReviewSessionToBox()"
                class="va-due-btn-back inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold shadow-xs transition-all cursor-pointer">
                <i class="fa-solid fa-arrow-left text-[10px]"></i>
                <span>Về Hộp ôn tập</span>
            </button>
        </div>
    `;

    scoreHeader.insertAdjacentElement('afterend', notice);
}

function syncReviewBoxSessionOnQuestionRender() {
    if (state.activeCheckpointStageId !== 'review_box') {
        if (reviewBoxSessionTracker.active) resetReviewBoxSessionTracker();
        return;
    }

    const stats = getReviewBoxDueStats();
    const isNewSession = !reviewBoxSessionTracker.active || reviewBoxSessionTracker.listRef !== state.filteredList;
    if (isNewSession) {
        reviewBoxSessionTracker.active = true;
        reviewBoxSessionTracker.listRef = state.filteredList;
        reviewBoxSessionTracker.initialDueCount = stats.dueCount;
        reviewBoxSessionTracker.prevDueCount = stats.dueCount;
        reviewBoxSessionTracker.dueDoneAnnounced = false;
        reviewBoxSessionTracker.dueModalShown = false;
    }

    renderReviewDueStatusBanner(stats);
}

function handleReviewBoxAfterGrade() {
    if (state.activeCheckpointStageId !== 'review_box') return;
    if (!reviewBoxSessionTracker.active) {
        syncReviewBoxSessionOnQuestionRender();
    }

    const stats = getReviewBoxDueStats();
    const justFinishedDueToday = (
        stats.dueCount === 0 &&
        (reviewBoxSessionTracker.prevDueCount > 0 || (reviewBoxSessionTracker.initialDueCount > 0 && !reviewBoxSessionTracker.dueDoneAnnounced))
    );

    if (justFinishedDueToday) {
        reviewBoxSessionTracker.dueDoneAnnounced = true;
        if (typeof showToast === 'function') {
            showToast('🎉 Tuyệt vời! Bạn đã hoàn thành toàn bộ câu mẫu đến hạn hôm nay!', 'success');
        }
    }

    reviewBoxSessionTracker.prevDueCount = stats.dueCount;
    renderReviewDueStatusBanner(stats);

    // Nếu vừa hoàn thành câu đến hạn hôm nay trong phiên -> hiện dải chúc mừng ngay trong khung kết quả (#result-panel)
    if (stats.dueCount === 0 && reviewBoxSessionTracker.dueDoneAnnounced && !document.getElementById('va-review-due-inline-notice')) {
        renderInlineDueDoneNoticeInResultPanel(stats);
    }
}

function handleNextQuestionInReviewBox() {
    const stats = getReviewBoxDueStats();
    const totalInList = Array.isArray(state.filteredList) ? state.filteredList.length : 0;

    // 1. Hộp ôn tập đã trống 100% (không còn cả câu đến hạn lẫn chưa tới hạn)
    if (stats.total === 0) {
        showReviewBoxCompleteModal('all_clear', stats);
        return true;
    }

    // 2. Mục "Đến hạn hôm nay" đã về 0 (chỉ còn câu chưa tới hạn)
    if (stats.dueCount === 0) {
        // 2A. Vừa hoàn thành các câu đến hạn trong phiên này -> bật Modal chúc mừng 1 lần
        if ((reviewBoxSessionTracker.initialDueCount > 0 || reviewBoxSessionTracker.dueDoneAnnounced) && !reviewBoxSessionTracker.dueModalShown) {
            reviewBoxSessionTracker.dueModalShown = true;
            showReviewBoxCompleteModal('due_done', stats);
            return true;
        }
        // 2B. Đang ôn sớm và vừa đi hết câu cuối trong lượt -> bật Modal tổng kết thay vì tự lặp lại âm thầm
        if (totalInList === 0 || state.currentIndex + 1 >= totalInList) {
            showReviewBoxCompleteModal('early_round_done', stats);
            return true;
        }
        return false;
    }

    // 3. Vẫn còn câu đến hạn hôm nay (stats.dueCount > 0): ưu tiên nhảy tới câu đến hạn tiếp theo trong danh sách
    if (totalInList > 0) {
        const nowTs = Date.now();
        for (let step = 1; step <= totalInList; step++) {
            const candidateIdx = (state.currentIndex + step) % totalInList;
            const candidateQ = state.filteredList[candidateIdx];
            const matchedItem = stats.list.find(rb => doesReviewListMatchQuestion(rb, candidateQ));
            if (matchedItem && isReviewBoxItemDue(matchedItem, nowTs)) {
                // Nếu quay về đúng câu hiện tại (chỉ còn 1 câu trong list và câu đó vẫn chưa xong) -> cho làm lại bình thường
                state.currentIndex = candidateIdx;
                renderCurrentQuestion();
                return true;
            }
        }
        // Tất cả các câu trong phiên hiện tại đều đã không còn đến hạn, nhưng Hộp ôn tập vẫn còn câu đến hạn khác
        showReviewBoxCompleteModal('single_done_more_due', stats);
        return true;
    }

    return false;
}

window.vaReviewContinueEarly = function () {
    document.getElementById('va-review-complete-modal')?.remove();
    reviewBoxSessionTracker.dueModalShown = true;

    const stats = getReviewBoxDueStats();
    const list = Array.isArray(state.filteredList) ? state.filteredList : [];
    if (list.length > 0) {
        for (let step = 1; step <= list.length; step++) {
            const idx = (state.currentIndex + step) % list.length;
            const q = list[idx];
            if (stats.list.some(rb => doesReviewListMatchQuestion(rb, q))) {
                state.currentIndex = idx;
                renderCurrentQuestion();
                return;
            }
        }
    }
    if (typeof window.startReviewBoxSession === 'function' && stats.total > 0) {
        window.startReviewBoxSession(null);
    } else {
        switchTab('review');
    }
};

window.vaReviewRestartRound = function () {
    document.getElementById('va-review-complete-modal')?.remove();
    if (Array.isArray(state.filteredList) && state.filteredList.length > 0) {
        state.currentIndex = 0;
        renderCurrentQuestion();
    } else {
        switchTab('review');
    }
};

window.vaReviewStartRemainingDue = function () {
    document.getElementById('va-review-complete-modal')?.remove();
    if (typeof window.startReviewBoxSession === 'function') {
        window.startReviewBoxSession(null);
    } else {
        switchTab('review');
    }
};

window.vaExitReviewSessionToBox = function () {
    document.getElementById('va-review-complete-modal')?.remove();
    state.activeCheckpointStageId = null;
    resetReviewBoxSessionTracker();
    switchTab('review');
};

function showReviewBoxCompleteModal(mode = 'all_clear', statsOverride = null) {
    document.getElementById('va-review-complete-modal')?.remove();

    const stats = statsOverride || getReviewBoxDueStats();
    const srsDueCount = getSrsVocabDueCountForReviewModal();
    const roundTotal = Array.isArray(state.filteredList) ? state.filteredList.length : 0;

    let iconHtml = '<i class="fa-solid fa-trophy"></i>';
    let iconBgCls = 'bg-emerald-100 text-emerald-600';
    let titleText = 'Hộp ôn tập đã sạch bóng!';
    let bodyHtml = 'Tuyệt vời! Bạn đã hoàn thành toàn bộ các câu sai. Không còn câu nào chờ ôn nữa nhé!';
    let extraActionBtn = '';

    if (mode === 'due_done') {
        iconHtml = '<i class="fa-solid fa-circle-check"></i>';
        iconBgCls = 'bg-emerald-100 text-emerald-600';
        titleText = 'Đã hoàn thành câu đến hạn hôm nay!';
        bodyHtml = `Tuyệt vời! Mục <strong>Đến hạn hôm nay</strong> đã về <strong>0</strong> — bạn đã hoàn thành trọn vẹn nhiệm vụ ôn mẫu câu hôm nay rồi! Hiện chỉ còn <strong>${stats.upcomingCount} câu chưa tới hạn</strong> đang chờ tới lịch hẹn tiếp theo.`;
        if (stats.upcomingCount > 0) {
            extraActionBtn = `
                <button type="button" onclick="window.vaReviewContinueEarly()"
                    class="w-full py-2.5 px-4 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200/80 text-xs sm:text-sm font-extrabold transition-all cursor-pointer">
                    <i class="fa-solid fa-forward-step mr-1.5"></i>Ôn sớm thêm (${stats.upcomingCount} câu chưa tới hạn)
                </button>`;
        }
    } else if (mode === 'early_round_done') {
        iconHtml = '<i class="fa-solid fa-flag-checkered"></i>';
        iconBgCls = 'bg-indigo-100 text-indigo-600';
        titleText = 'Hoàn thành lượt ôn sớm!';
        bodyHtml = `Bạn đã ôn xong toàn bộ <strong>${roundTotal} câu</strong> trong lượt này. Hôm nay không còn câu nào đến hạn (<strong>0 câu</strong>) — lịch hẹn cũ của các câu ôn sớm vẫn được giữ nguyên nhé.`;
        extraActionBtn = `
            <button type="button" onclick="window.vaReviewRestartRound()"
                class="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition-all cursor-pointer">
                <i class="fa-solid fa-rotate-right mr-1.5"></i>Ôn lại lượt này thêm lần nữa
            </button>`;
    } else if (mode === 'single_done_more_due') {
        iconHtml = '<i class="fa-solid fa-circle-check"></i>';
        iconBgCls = 'bg-amber-100 text-amber-600';
        titleText = 'Bạn đã xử lý xong câu này!';
        bodyHtml = `Hôm nay vẫn còn <strong>${stats.dueCount} câu đến hạn</strong> khác trong Hộp ôn tập đang chờ bạn hoàn thành nốt.`;
        extraActionBtn = `
            <button type="button" onclick="window.vaReviewStartRemainingDue()"
                class="w-full py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-extrabold shadow-xs transition-all cursor-pointer">
                <i class="fa-solid fa-play mr-1.5"></i>Ôn tiếp ${stats.dueCount} câu đến hạn còn lại
            </button>`;
    }

    const srsShortcutBtn = (mode !== 'single_done_more_due' && srsDueCount > 0 && typeof window.vaOpenSrsVocabReview === 'function')
        ? `<button type="button" onclick="document.getElementById('va-review-complete-modal')?.remove(); window.vaOpenSrsVocabReview();"
               class="w-full py-2.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-900 text-xs sm:text-sm font-extrabold shadow-2xs transition-all cursor-pointer">
               <i class="fa-solid fa-layer-group mr-1.5"></i>Sang ôn từ vựng SRS (${srsDueCount} từ đến hạn)
           </button>`
        : '';

    const modal = document.createElement('div');
    modal.id = 'va-review-complete-modal';
    modal.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs';
    modal.onclick = (e) => {
        if (e.target === modal) modal.remove();
    };
    modal.innerHTML = `
        <div class="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-slate-200 p-6 sm:p-7 text-center space-y-4 animate-fade-in">
            <div class="w-16 h-16 mx-auto rounded-2xl ${iconBgCls} flex items-center justify-center text-3xl shadow-xs">
                ${iconHtml}
            </div>
            <div class="space-y-1.5">
                <h3 class="text-lg sm:text-xl font-extrabold text-slate-900">${titleText}</h3>
                <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${bodyHtml}</p>
            </div>
            <div class="space-y-2 pt-1">
                ${srsShortcutBtn}
                ${extraActionBtn}
                <div class="flex flex-col sm:flex-row gap-2">
                    <button type="button" onclick="window.vaExitReviewSessionToBox()"
                        class="flex-1 py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-extrabold shadow-xs transition-all cursor-pointer">
                        Về Hộp ôn tập
                    </button>
                    <button type="button" onclick="document.getElementById('va-review-complete-modal')?.remove(); switchTab('home');"
                        class="flex-1 py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-bold transition-all cursor-pointer">
                        Về Trang chủ
                    </button>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}
