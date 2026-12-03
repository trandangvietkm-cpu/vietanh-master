/**
 * CLOZE UI & CONTROLLER (js/cloze_ui.js)
 * Tầng Giao diện & Kết nối với hệ thống ViệtAnh Master
 * - Đồng bộ Hero Banner bo tròn (Violet -> Indigo -> Cyan) với 1000 từ cốt lõi & Phản xạ 60s
 * - Tối ưu hiển thị gọn gàng trên cả Desktop & Mobile
 */
(function () {
    const SESSION_SIZE = 10;

    const clozeState = {
        pool: [],
        level: 'ALL',     // 'ALL' | 'A1' | 'A2' | 'B1' | 'B2'
        mode: 'quiz',     // 'quiz' | 'typing'
        questions: [],
        idx: 0,
        answered: false,
        lastCorrect: false,
        lastUserAnswer: '',
        hintStep: 0,
        correctCount: 0,
        combo: 0,
        maxCombo: 0,
        sessionXP: 0,
        wrongList: [],
        isFinished: false
    };

    function ensureClozeViewContainer() {
        let el = document.getElementById('view-cloze');
        if (el) {
            el.className = el.classList.contains('hidden')
                ? 'hidden max-w-4xl mx-auto space-y-5 animate-fade-in'
                : 'max-w-4xl mx-auto space-y-5 animate-fade-in';
            return el;
        }
        const mainEl = document.querySelector('main');
        if (!mainEl) return null;

        el = document.createElement('section');
        el.id = 'view-cloze';
        el.className = 'hidden max-w-4xl mx-auto space-y-5 animate-fade-in';
        mainEl.appendChild(el);
        return el;
    }

    function ensurePoolReady() {
        if (clozeState.pool.length === 0 && window.ClozeEngine && window.VA_DICTIONARY_CORE) {
            clozeState.pool = window.ClozeEngine.buildClozePool(window.VA_DICTIONARY_CORE);
        }
        return clozeState.pool;
    }

    function startNewSession(customQuestions = null) {
        const pool = ensurePoolReady();
        clozeState.questions = Array.isArray(customQuestions) && customQuestions.length > 0
            ? customQuestions
            : window.ClozeEngine.generateSession(pool, { level: clozeState.level, count: SESSION_SIZE });

        clozeState.idx = 0;
        clozeState.answered = false;
        clozeState.lastCorrect = false;
        clozeState.lastUserAnswer = '';
        clozeState.hintStep = 0;
        clozeState.correctCount = 0;
        clozeState.combo = 0;
        clozeState.maxCombo = 0;
        clozeState.sessionXP = 0;
        clozeState.wrongList = [];
        clozeState.isFinished = false;
        renderClozeView();
    }

    function submitAnswer(userAnswer) {
        if (clozeState.answered || clozeState.isFinished) return;
        const q = clozeState.questions[clozeState.idx];
        if (!q) return;

        const isCorrect = window.ClozeEngine.checkAnswer(q, userAnswer);
        clozeState.answered = true;
        clozeState.lastCorrect = isCorrect;
        clozeState.lastUserAnswer = userAnswer;

        if (isCorrect) {
            clozeState.correctCount += 1;
            clozeState.combo += 1;
            clozeState.maxCombo = Math.max(clozeState.maxCombo, clozeState.combo);
            const gained = window.ClozeEngine.calculateXP({
                mode: clozeState.mode,
                isCorrect: true,
                combo: clozeState.combo,
                usedHint: clozeState.hintStep > 0
            });
            clozeState.sessionXP += gained;

            if (typeof addXP === 'function') addXP(gained);
            if (typeof recordDailyPracticeActivity === 'function') recordDailyPracticeActivity();
        } else {
            clozeState.combo = 0;
            if (!clozeState.wrongList.some(w => w.id === q.id)) {
                clozeState.wrongList.push(q);
            }
        }

        renderClozeView();
    }

    function nextClozeQuestion() {
        if (clozeState.idx + 1 >= clozeState.questions.length) {
            clozeState.isFinished = true;
        } else {
            clozeState.idx += 1;
            clozeState.answered = false;
            clozeState.lastCorrect = false;
            clozeState.lastUserAnswer = '';
            clozeState.hintStep = 0;
        }
        renderClozeView();
    }

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;').replace(/</g, '&lt;')
            .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function buildClozeHeroHTML(poolCount) {
        return `
            <div class="relative overflow-hidden rounded-3xl p-5 sm:p-6 text-white shadow-md"
                 style="background: linear-gradient(120deg, #5b21b6 0%, #4338ca 55%, #0891b2 100%);">
                <div class="pointer-events-none absolute -right-10 -top-10 w-44 h-44 rounded-full bg-cyan-300/20 blur-2xl"></div>
                <div class="pointer-events-none absolute right-24 -bottom-12 w-36 h-36 rounded-full bg-violet-300/20 blur-2xl"></div>

                <div class="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div class="space-y-1.5 min-w-0">
                        <div class="flex flex-wrap items-center gap-2">
                            <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-400/20 border border-cyan-300/40 text-cyan-100 text-[11px] font-extrabold uppercase tracking-wider">
                                <i class="fa-solid fa-puzzle-piece text-cyan-300"></i>
                                <span>Luyện ngữ cảnh • Cloze</span>
                            </span>
                            <span class="text-xs text-indigo-100/90 font-medium">Kho ${poolCount.toLocaleString('vi-VN')} câu ví dụ thực tế từ Từ điển 3K</span>
                        </div>
                        <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight leading-snug">
                            Điền từ theo ngữ cảnh
                        </h2>
                    </div>

                    <div class="inline-flex items-center p-1 rounded-2xl bg-white/15 border border-white/25 backdrop-blur-xs self-start sm:self-auto shrink-0">
                        <button type="button" onclick="window.vaClozeSetMode('quiz')"
                            class="px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${clozeState.mode === 'quiz' ? 'bg-white text-indigo-700 shadow-xs' : 'text-white/90 hover:text-white'}">
                            <i class="fa-solid fa-list-check mr-1"></i>Trắc nghiệm
                        </button>
                        <button type="button" onclick="window.vaClozeSetMode('typing')"
                            class="px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${clozeState.mode === 'typing' ? 'bg-white text-indigo-700 shadow-xs' : 'text-white/90 hover:text-white'}">
                            <i class="fa-solid fa-keyboard mr-1"></i>Tự gõ từ
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    function renderClozeView() {
        const container = ensureClozeViewContainer();
        if (!container) return;

        const pool = ensurePoolReady();
        if (pool.length === 0) {
            container.innerHTML = `
                <div class="bg-white rounded-3xl p-8 border border-slate-200 text-center space-y-2">
                    <p class="text-base font-extrabold text-slate-800">Chưa tải được kho Từ điển 3K</p>
                    <p class="text-xs text-slate-500">Vui lòng kiểm tra file data/dictionary_core.js đã được nhúng trong index.html.</p>
                </div>`;
            return;
        }

        const heroHTML = buildClozeHeroHTML(pool.length);

        // Màn hình Tổng kết cuối lượt
        if (clozeState.isFinished) {
            const total = clozeState.questions.length || 1;
            const acc = Math.round((clozeState.correctCount / total) * 100);
            container.innerHTML = `
                ${heroHTML}
                <div class="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm text-center space-y-5">
                    <div class="w-16 h-16 mx-auto rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center text-3xl">
                        <i class="fa-solid fa-trophy"></i>
                    </div>
                    <div>
                        <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900">Hoàn thành lượt Điền từ!</h3>
                        <p class="text-xs sm:text-sm text-slate-500 mt-1">Bạn đã luyện ${total} câu ngữ cảnh thực tế từ Từ điển 3K</p>
                    </div>
                    <div class="grid grid-cols-3 gap-3 max-w-md mx-auto">
                        <div class="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-100">
                            <div class="text-xl font-extrabold text-emerald-600">${acc}%</div>
                            <div class="text-[11px] font-bold text-slate-500">Chính xác</div>
                        </div>
                        <div class="p-3.5 rounded-2xl bg-amber-50 border border-amber-100">
                            <div class="text-xl font-extrabold text-amber-600">+${clozeState.sessionXP}</div>
                            <div class="text-[11px] font-bold text-slate-500">XP nhận</div>
                        </div>
                        <div class="p-3.5 rounded-2xl bg-indigo-50 border border-indigo-100">
                            <div class="text-xl font-extrabold text-indigo-600">${clozeState.maxCombo}</div>
                            <div class="text-[11px] font-bold text-slate-500">Combo max</div>
                        </div>
                    </div>
                    <div class="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                        ${clozeState.wrongList.length > 0 ? `
                            <button type="button" onclick="window.vaClozeRetryWrong()"
                                class="px-4 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-extrabold transition-all cursor-pointer">
                                <i class="fa-solid fa-rotate-left mr-1.5"></i>Ôn lại ${clozeState.wrongList.length} câu sai
                            </button>` : ''}
                        <button type="button" onclick="window.vaClozeRestart()"
                            class="px-5 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold transition-all cursor-pointer">
                            <i class="fa-solid fa-play mr-1.5"></i>Luyện lượt mới (10 câu)
                        </button>
                    </div>
                </div>`;
            return;
        }

        const q = clozeState.questions[clozeState.idx];
        if (!q) return;

        const progressPct = Math.round(((clozeState.idx + (clozeState.answered ? 1 : 0)) / clozeState.questions.length) * 100);
        const safeFullSentence = q.fullSentence.replace(/'/g, "\\'");
        const safeWord = q.word.replace(/'/g, "\\'");
        const safeVi = q.vi.replace(/'/g, "\\'");

        const blankDisplay = clozeState.answered
            ? `<span class="inline-block px-2.5 py-0.5 mx-1 rounded-lg font-extrabold ${clozeState.lastCorrect ? 'bg-emerald-100 text-emerald-700 border border-emerald-300' : 'bg-rose-100 text-rose-700 border border-rose-300'}">${escapeHtml(q.answer)}</span>`
            : `<span class="inline-block min-w-[84px] px-3 py-0.5 mx-1 rounded-lg border-2 border-dashed border-violet-400 bg-violet-50/70 text-violet-700 font-mono text-center">_____</span>`;
        const sentenceHTML = escapeHtml(q.sentence).replace('_____', blankDisplay);

        const levels = ['ALL', 'A1', 'A2', 'B1', 'B2'];

        container.innerHTML = `
            ${heroHTML}

            <!-- Thanh lọc cấp độ + Tiến độ -->
            <div class="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/90 shadow-2xs space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2.5">
                    <div class="flex flex-wrap items-center gap-1.5">
                        ${levels.map(lv => `
                            <button type="button" onclick="window.vaClozeSetLevel('${lv}')"
                                class="px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${clozeState.level === lv ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xs' : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-indigo-300'}">
                                ${lv === 'ALL' ? 'Tất cả' : lv}
                            </button>`).join('')}
                    </div>
                    <div class="flex items-center gap-2.5 text-xs font-extrabold">
                        <span class="px-2.5 py-1 rounded-xl bg-slate-100 text-slate-600">Câu ${clozeState.idx + 1}/${clozeState.questions.length}</span>
                        ${clozeState.combo >= 2 ? `<span class="px-2.5 py-1 rounded-xl bg-orange-100 text-orange-700">🔥 Combo x${clozeState.combo}</span>` : ''}
                        <span class="px-2.5 py-1 rounded-xl bg-amber-50 text-amber-600 border border-amber-200/70">+${clozeState.sessionXP} XP</span>
                    </div>
                </div>
                <div class="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div class="h-full bg-gradient-to-r from-violet-600 to-cyan-500 transition-all duration-300 rounded-full" style="width:${progressPct}%"></div>
                </div>
            </div>

            <!-- Thẻ Câu hỏi chính -->
            <div class="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/90 shadow-sm space-y-5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex items-center gap-2">
                        <span class="px-2.5 py-0.5 rounded-lg text-[11px] font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200">${q.level}</span>
                        <span class="px-2.5 py-0.5 rounded-lg text-[11px] font-bold bg-slate-100 text-slate-600">${escapeHtml(q.posLabel)}</span>
                    </div>
                    <div class="flex items-center gap-1.5">
                        <button type="button" onclick="typeof speakText === 'function' && speakText('${safeFullSentence}', this, 0.95)"
                            class="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-600 text-indigo-700 hover:text-white text-xs font-bold transition-all cursor-pointer" title="Nghe cả câu">
                            <i class="fa-solid fa-volume-high mr-1"></i>Nghe câu
                        </button>
                        <button type="button" onclick="typeof speakText === 'function' && speakText('${safeFullSentence}', this, 0.72)"
                            class="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-600 hover:text-indigo-700 text-xs font-bold transition-all cursor-pointer" title="Nghe chậm 0.75x">
                            0.75x
                        </button>
                    </div>
                </div>

                <div class="space-y-2.5 py-3 px-4 rounded-2xl bg-slate-50/80 border border-slate-200/70">
                    <p class="text-lg sm:text-xl font-extrabold text-slate-900 leading-relaxed">${sentenceHTML}</p>
                    <p class="text-xs sm:text-sm font-medium text-slate-500">“${escapeHtml(q.exampleVi)}”</p>
                </div>

                <!-- Khu vực Trả lời -->
                ${clozeState.mode === 'quiz' ? `
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        ${q.options.map((opt, i) => {
                            const isAns = opt.toLowerCase() === q.answer.toLowerCase();
                            const isPicked = opt.toLowerCase() === clozeState.lastUserAnswer.toLowerCase();
                            let cls = 'bg-white hover:bg-indigo-50/50 border-slate-200 text-slate-800 hover:border-indigo-400';
                            if (clozeState.answered) {
                                if (isAns) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 ring-1 ring-emerald-300';
                                else if (isPicked) cls = 'bg-rose-50 border-rose-500 text-rose-800';
                                else cls = 'bg-slate-50 border-slate-200 text-slate-400 opacity-55';
                            }
                            return `
                                <button type="button" ${clozeState.answered ? 'disabled' : ''}
                                    onclick="window.vaClozePickOption('${opt.replace(/'/g, "\\'")}')"
                                    class="w-full text-left px-4 py-3.5 rounded-2xl border-2 text-sm sm:text-base font-extrabold flex items-center justify-between transition-all cursor-pointer ${cls}">
                                    <span>${escapeHtml(opt)}</span>
                                    <span class="w-6 h-6 rounded-lg bg-slate-100 text-slate-500 text-xs font-mono flex items-center justify-center shrink-0">${i + 1}</span>
                                </button>`;
                        }).join('')}
                    </div>
                ` : `
                    <div class="space-y-3">
                        ${clozeState.hintStep > 0 && !clozeState.answered ? `
                            <div class="text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 px-3.5 py-2.5 rounded-xl">
                                Gợi ý: <span class="font-mono tracking-widest ml-1">${escapeHtml(window.ClozeEngine.buildTypingHint(q.answer, clozeState.hintStep))}</span>
                            </div>` : ''}
                        <div class="flex flex-col sm:flex-row gap-2.5">
                            <input id="va-cloze-typing-input" type="text" autocomplete="off"
                                ${clozeState.answered ? 'disabled' : ''}
                                value="${escapeHtml(clozeState.lastUserAnswer)}"
                                placeholder="Nhập từ còn thiếu vào đây..."
                                class="flex-1 px-4 py-3 rounded-2xl border-2 border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none text-sm font-bold" />
                            ${!clozeState.answered ? `
                                <div class="flex gap-2">
                                    <button type="button" onclick="window.vaClozeHint()"
                                        class="px-3.5 py-3 rounded-2xl bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200 text-xs font-extrabold cursor-pointer">
                                        <i class="fa-regular fa-lightbulb mr-1"></i>Gợi ý
                                    </button>
                                    <button type="button" onclick="window.vaClozeSubmitTyping()"
                                        class="px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold cursor-pointer">
                                        Kiểm tra
                                    </button>
                                </div>` : ''}
                        </div>
                    </div>
                `}

                <!-- Phản hồi sau khi trả lời -->
                ${clozeState.answered ? `
                    <div class="p-4 rounded-2xl border ${clozeState.lastCorrect ? 'bg-emerald-50/70 border-emerald-200' : 'bg-rose-50/70 border-rose-200'} space-y-3">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <div class="text-sm font-extrabold ${clozeState.lastCorrect ? 'text-emerald-800' : 'text-rose-800'}">
                                ${clozeState.lastCorrect ? '✅ Chính xác!' : `❌ Chưa đúng — Đáp án là: "${escapeHtml(q.answer)}"`}
                            </div>
                            <button type="button" onclick="typeof saveWordToVocabBank === 'function' && saveWordToVocabBank('${safeWord}', '${safeVi}', this)"
                                class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-extrabold transition-all cursor-pointer">
                                <i class="fa-solid fa-bookmark"></i><span>Lưu từ "${escapeHtml(q.word)}"</span>
                            </button>
                        </div>
                        <div class="text-xs text-slate-700 flex flex-wrap items-center gap-2">
                            <span class="font-extrabold text-sm text-slate-900">${escapeHtml(q.word)}</span>
                            ${q.ipa ? `<span class="text-slate-500 font-mono">${escapeHtml(q.ipa)}</span>` : ''}
                            <button type="button" onclick="event.stopPropagation(); window.vaClozeSpeakCurrentWord(this)"
                                class="inline-flex items-center justify-center w-7 h-7 rounded-full bg-indigo-100 hover:bg-indigo-200 text-indigo-700 transition-all cursor-pointer shrink-0"
                                title="Nghe phát âm từ &quot;${escapeHtml(q.word)}&quot;">
                                <i class="fa-solid fa-volume-high text-xs"></i>
                            </button>
                            <span>•</span>
                            <span>${escapeHtml(q.vi)}</span>
                        </div>
                        <div class="pt-1 flex justify-end">
                            <button type="button" onclick="window.vaClozeNext()"
                                class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold transition-all cursor-pointer">
                                ${clozeState.idx + 1 >= clozeState.questions.length ? 'Xem kết quả' : 'Câu tiếp theo'} <i class="fa-solid fa-arrow-right ml-1"></i>
                            </button>
                        </div>
                    </div>
                ` : ''}
            </div>
        `;

        if (clozeState.mode === 'typing' && !clozeState.answered) {
            const input = document.getElementById('va-cloze-typing-input');
            if (input) input.focus();
        }
    }

    // Các hàm public gắn vào window
    window.onEnterClozeTab = function () {
        ensureClozeViewContainer();
        if (clozeState.questions.length === 0) startNewSession();
        else renderClozeView();
    };
    window.vaClozeSetLevel = function (lv) {
        clozeState.level = lv;
        startNewSession();
    };
    window.vaClozeSetMode = function (mode) {
        clozeState.mode = mode === 'typing' ? 'typing' : 'quiz';
        renderClozeView();
    };
    window.vaClozePickOption = function (opt) { submitAnswer(opt); };
    window.vaClozeSubmitTyping = function () {
        const input = document.getElementById('va-cloze-typing-input');
        if (!input || !input.value.trim()) return;
        submitAnswer(input.value);
    };
    window.vaClozeHint = function () {
        const q = clozeState.questions[clozeState.idx];
        if (!q || clozeState.answered) return;
        clozeState.hintStep = Math.min((q.answer || '').length, clozeState.hintStep + 1);
        renderClozeView();
    };
    window.vaClozeSpeakCurrentWord = function (btnEl = null) {
        const q = clozeState.questions[clozeState.idx];
        const word = String(q?.word || q?.answer || '').trim();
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
    window.vaClozeNext = nextClozeQuestion;
    window.vaClozeRestart = function () { startNewSession(); };
    window.vaClozeRetryWrong = function () { startNewSession([...clozeState.wrongList]); };

    // Phím tắt 1–4 (trắc nghiệm) và Enter (kiểm tra / câu tiếp) khi đang mở tab Cloze
    document.addEventListener('keydown', (e) => {
        const view = document.getElementById('view-cloze');
        if (!view || view.classList.contains('hidden') || clozeState.isFinished) return;

        if (e.key === 'Enter') {
            if (clozeState.answered) {
                e.preventDefault();
                nextClozeQuestion();
            } else if (clozeState.mode === 'typing') {
                e.preventDefault();
                window.vaClozeSubmitTyping();
            }
        } else if (!clozeState.answered && clozeState.mode === 'quiz' && ['1', '2', '3', '4'].includes(e.key)) {
            const q = clozeState.questions[clozeState.idx];
            const opt = q?.options?.[Number(e.key) - 1];
            if (opt) {
                e.preventDefault();
                submitAnswer(opt);
            }
        }
    });
})();
