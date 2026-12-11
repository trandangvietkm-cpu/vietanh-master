/**
 * MODULE TRANG RIÊNG: PHẢN XẠ TỪ VỰNG 60 GIÂY (js/vocab_quiz.js)
 * - Đồng bộ giao diện trang riêng (#view-quiz) với 1000 từ cốt lõi & Phòng sát hạch cuối chặng
 * - Khai thác kho 3.299 từ offline (window.VA_DICTIONARY_CORE), 200 Phrasal Verbs (window.VA_PHRASAL_VERBS) & Sổ tay cá nhân
 * - 3 chế độ chơi: Anh -> Việt | Việt -> Anh | Nghe loa -> Chọn từ
 * - Tính điểm Combo, lưu Kỷ lục cá nhân, cộng XP tự động & cho phép lưu nhanh các từ trả lời sai
 */

(function () {
    const GAME_DURATION = 60; // giây

    let quizState = {
        phase: 'setup', // 'setup' | 'playing' | 'result'
        level: 'A1',    // 'A1' | 'A2' | 'B1' | 'B2' | 'ALL' | 'NOTEBOOK' | 'PHRASAL'
        mode: 'en2vi',  // 'en2vi' | 'vi2en' | 'listen'
        timeLeft: GAME_DURATION,
        timerId: null,
        pool: [],
        currentQ: null,
        locked: false,
        score: 0,
        answered: 0,
        combo: 0,
        maxCombo: 0,
        wrongList: [],
        isNewRecord: false,
        earnedXP: 0
    };

    function escHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function getBestScore() {
        return parseInt(localStorage.getItem('va_vocab_quiz_best') || '0', 10) || 0;
    }

    function saveBestScore(val) {
        const best = getBestScore();
        if (val > best) {
            localStorage.setItem('va_vocab_quiz_best', String(val));
            return true;
        }
        return false;
    }

    function getQuizPool(levelKey) {
        if (levelKey === 'NOTEBOOK') {
            try {
                const bank = JSON.parse(localStorage.getItem('va_vocab_bank')) || [];
                return bank
                    .filter(item => item && item.en && item.vi)
                    .map(item => ({
                        word: String(item.en).trim(),
                        vi: String(item.vi).trim(),
                        ipa: item.ipa || '',
                        pos: item.pos || '',
                        level: (item.level || 'A2').toUpperCase(),
                        example: item.exampleEn || '',
                        exampleVi: item.exampleVi || ''
                    }));
            } catch (e) {
                return [];
            }
        }

        if (levelKey === 'PHRASAL') {
            if (!Array.isArray(window.VA_PHRASAL_VERBS)) return [];
            return window.VA_PHRASAL_VERBS
                .filter(item => item && item.term && item.vi)
                .map(item => ({
                    word: String(item.term).trim(),
                    vi: String(item.vi).trim(),
                    ipa: item.ipa || '',
                    pos: item.pos || 'phr.v',
                    level: (item.level || 'A2').toUpperCase(),
                    example: item.example || '',
                    exampleVi: item.exampleVi || ''
                }));
        }

        if (typeof window.VA_DICTIONARY_CORE !== 'object' || !window.VA_DICTIONARY_CORE) return [];
        const all = Object.entries(window.VA_DICTIONARY_CORE)
            .filter(([w, d]) => w && d && d.vi)
            .map(([w, d]) => ({
                word: w.trim(),
                vi: String(d.vi).trim(),
                ipa: d.ipa || '',
                pos: d.pos || '',
                level: (d.level || 'B1').toUpperCase(),
                example: d.example || '',
                exampleVi: ''
            }));

        if (levelKey === 'ALL') return all;
        return all.filter(item => item.level === levelKey);
    }

    function shuffleArray(arr) {
        const copy = arr.slice();
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }

    function stopQuizTimer() {
        if (quizState.timerId) {
            clearInterval(quizState.timerId);
            quizState.timerId = null;
        }
    }

    function ensureQuizViewElement() {
        let viewEl = document.getElementById('view-quiz');
        if (!viewEl) {
            const mainEl = document.querySelector('main') || document.body;
            viewEl = document.createElement('div');
            viewEl.id = 'view-quiz';
            viewEl.className = 'hidden max-w-4xl mx-auto space-y-5 animate-fade-in';
            mainEl.appendChild(viewEl);
        }
        return viewEl;
    }
    function hideOtherMainViews() {
        const mainEl = document.querySelector('main');
        if (!mainEl) return;
        Array.from(mainEl.children).forEach(el => {
            if (el.id !== 'view-quiz') {
                el.classList.add('hidden');
            }
        });
    }
    
    // ==================== MỞ / ĐÓNG TRANG PHẢN XẠ 60 GIÂY ====================
    window.openVocabQuizModal = function () {
        stopQuizTimer();
        if (typeof stopAudioDrillSession === 'function') stopAudioDrillSession(false);
        if (typeof stopAllPlayback === 'function') stopAllPlayback();

        quizState.phase = 'setup';
        quizState.locked = false;

        hideOtherMainViews();
        const viewEl = ensureQuizViewElement();
        viewEl.classList.remove('hidden');

        renderQuizPage();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.closeVocabQuizModal = function () {
        stopQuizTimer();
        const viewEl = document.getElementById('view-quiz');
        if (viewEl) viewEl.classList.add('hidden');
        if (typeof switchTab === 'function') {
            switchTab('home');
        }
    };

    window.setVocabQuizLevel = function (lv) {
        quizState.level = lv;
        renderQuizPage();
    };

    window.setVocabQuizMode = function (mode) {
        quizState.mode = mode;
        renderQuizPage();
    };

    window.startVocabQuizGame = function () {
        const pool = getQuizPool(quizState.level);
        if (pool.length < 4) {
            if (typeof showToast === 'function') {
                showToast('Cần ít nhất 4 từ vựng để bắt đầu trò chơi. Hãy chọn nguồn khác hoặc lưu thêm từ!', 'warning');
            }
            return;
        }

        quizState.pool = pool;
        quizState.phase = 'playing';
        quizState.timeLeft = GAME_DURATION;
        quizState.score = 0;
        quizState.answered = 0;
        quizState.combo = 0;
        quizState.maxCombo = 0;
        quizState.wrongList = [];
        quizState.locked = false;

        nextQuizQuestion();

        stopQuizTimer();
        quizState.timerId = setInterval(() => {
            quizState.timeLeft -= 1;
            const timerEl = document.getElementById('vq-timer-text');
            const barEl = document.getElementById('vq-timer-bar');
            if (timerEl) {
                timerEl.innerText = `${quizState.timeLeft}s`;
                if (quizState.timeLeft <= 10) {
                    timerEl.className = 'font-mono text-lg sm:text-xl font-extrabold text-rose-600 animate-pulse';
                }
            }
            if (barEl) {
                const pct = Math.max(0, (quizState.timeLeft / GAME_DURATION) * 100);
                barEl.style.width = `${pct}%`;
                if (quizState.timeLeft <= 10) {
                    barEl.className = 'h-full bg-rose-500 rounded-full transition-all duration-1000 linear';
                }
            }
            if (quizState.timeLeft <= 0) {
                finishVocabQuizGame();
            }
        }, 1000);
    };

    function nextQuizQuestion() {
        const pool = quizState.pool;
        let target = pool[Math.floor(Math.random() * pool.length)];

        // Tránh lặp lại ngay câu vừa hỏi nếu kho đủ lớn
        if (quizState.currentQ && quizState.currentQ.target && pool.length > 1) {
            let tries = 0;
            while (target.word.toLowerCase() === quizState.currentQ.target.word.toLowerCase() && tries < 10) {
                target = pool[Math.floor(Math.random() * pool.length)];
                tries++;
            }
        }

        const distractors = [];
        const usedWords = new Set([target.word.toLowerCase()]);
        const usedVis = new Set([target.vi.toLowerCase()]);

        let attempts = 0;
        while (distractors.length < 3 && attempts < 80) {
            attempts++;
            const cand = pool[Math.floor(Math.random() * pool.length)];
            if (!usedWords.has(cand.word.toLowerCase()) && !usedVis.has(cand.vi.toLowerCase())) {
                usedWords.add(cand.word.toLowerCase());
                usedVis.add(cand.vi.toLowerCase());
                distractors.push(cand);
            }
        }

        const options = shuffleArray([target, ...distractors]);
        quizState.currentQ = { target, options };
        quizState.locked = false;

        renderQuizPage();

        if (quizState.mode === 'listen' && typeof speakText === 'function') {
            setTimeout(() => speakText(target.word, null, 0.9), 120);
        }
    }

    window.replayQuizAudio = function (btnEl) {
        if (quizState.currentQ && quizState.currentQ.target && typeof speakText === 'function') {
            speakText(quizState.currentQ.target.word, btnEl, 0.9);
        }
    };

    window.answerVocabQuiz = function (optIdx) {
        if (quizState.locked || quizState.phase !== 'playing' || !quizState.currentQ) return;
        quizState.locked = true;
        quizState.answered += 1;

        const { target, options } = quizState.currentQ;
        const chosen = options[optIdx];
        const isCorrect = chosen && chosen.word.toLowerCase() === target.word.toLowerCase();

        const allBtns = document.querySelectorAll('#vq-options-grid button');
        allBtns.forEach((b, i) => {
            const opt = options[i];
            const isRightBtn = opt && opt.word.toLowerCase() === target.word.toLowerCase();
            if (isRightBtn) {
                b.className = 'w-full p-4 rounded-2xl border-2 border-emerald-500 bg-emerald-50 text-emerald-900 font-extrabold text-sm sm:text-base text-left transition-all flex items-center justify-between gap-2 shadow-xs';
            } else if (i === optIdx && !isCorrect) {
                b.className = 'w-full p-4 rounded-2xl border-2 border-rose-500 bg-rose-50 text-rose-900 font-bold text-sm sm:text-base text-left transition-all flex items-center justify-between gap-2';
            } else {
                b.classList.add('opacity-45');
            }
        });

        if (isCorrect) {
            quizState.score += 1;
            quizState.combo += 1;
            if (quizState.combo > quizState.maxCombo) quizState.maxCombo = quizState.combo;
        } else {
            quizState.combo = 0;
            if (!quizState.wrongList.some(w => w.word.toLowerCase() === target.word.toLowerCase())) {
                quizState.wrongList.push(target);
            }
        }

        setTimeout(() => {
            if (quizState.phase === 'playing' && quizState.timeLeft > 0) {
                nextQuizQuestion();
            }
        }, isCorrect ? 360 : 750);
    };

    function finishVocabQuizGame() {
        stopQuizTimer();
        quizState.phase = 'result';

        const earnedXP = quizState.score + (quizState.score >= 10 ? 5 : 0);
        if (earnedXP > 0 && typeof addXP === 'function') {
            addXP(earnedXP);
        }

        quizState.isNewRecord = saveBestScore(quizState.score);
        quizState.earnedXP = earnedXP;

        renderQuizPage();
    }

    window.saveQuizWrongWord = function (encodedWord, btnEl) {
        const word = decodeURIComponent(encodedWord || '').trim();
        const item = quizState.wrongList.find(w => w.word.toLowerCase() === word.toLowerCase());
        if (!item) return;

        const res = (window.VA_STORAGE && window.VA_STORAGE.vocab && typeof window.VA_STORAGE.vocab.saveNormalized === 'function')
            ? window.VA_STORAGE.vocab.saveNormalized({
                en: item.word,
                vi: item.vi,
                ipa: item.ipa || '',
                pos: item.pos || '',
                level: item.level || 'B1',
                emoji: '⚡',
                topic: 'Phản xạ 60s',
                exampleEn: item.example || '',
                exampleVi: item.exampleVi || '',
                source: 'vocab_quiz'
            }, { xp: 2, syncUI: true })
            : { added: false, merged: false, card: { en: item.word } };

        if (typeof showToast === 'function') {
            const savedEn = (res.card && res.card.en) || item.word;
            if (res.added) {
                showToast(`✨ Đã lưu "${savedEn}" vào Sổ tay SRS (+2 XP)!`, 'success');
            } else if (res.merged) {
                showToast(`🔗 Đã gộp biến thể vào thẻ gốc "${savedEn}" trong Sổ tay!`, 'success');
            } else {
                showToast(`"${savedEn}" đã có sẵn trong Sổ tay rồi nhé!`, 'info');
            }
        }

        if (btnEl) {
            btnEl.className = 'px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-xs shrink-0';
            btnEl.innerHTML = '<i class="fa-solid fa-check mr-1"></i>Đã lưu';
            btnEl.onclick = null;
        }
    };

    function getSourceDisplayLabel(levelKey) {
        const map = {
            A1: 'A1 • Cơ bản',
            A2: 'A2 • Sơ cấp',
            B1: 'B1 • Trung cấp',
            B2: 'B2 • Khá giỏi',
            ALL: 'Tất cả 3.000 từ',
            NOTEBOOK: 'Sổ tay cá nhân',
            PHRASAL: 'Phrasal Verbs (A1–A2)'
        };
        return map[levelKey] || levelKey;
    }

    // ==================== HERO BANNER ĐỒNG BỘ 1000 TỪ CỐT LÕI ====================
    function buildQuizHeroHTML(best) {
        const isPlaying = quizState.phase === 'playing';
        return `
            <div class="relative overflow-hidden rounded-3xl p-5 sm:p-6 text-white shadow-md"
                 style="background: linear-gradient(120deg, #312e81 0%, #1d4ed8 55%, #0284c7 100%);">
                <div class="pointer-events-none absolute -right-10 -top-10 w-44 h-44 rounded-full bg-amber-400/20 blur-2xl"></div>
                <div class="pointer-events-none absolute right-24 -bottom-12 w-36 h-36 rounded-full bg-cyan-300/20 blur-2xl"></div>

                <div class="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div class="space-y-1.5 min-w-0">
                        <div class="flex flex-wrap items-center gap-2">
                            <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-[11px] font-extrabold uppercase tracking-wider">
                                <i class="fa-solid fa-bolt text-amber-300"></i>
                                <span>Phản xạ nhanh • 60 giây</span>
                            </span>
                            <span class="text-xs text-blue-100/90 font-medium">Luyện tốc độ nhận diện từ & cụm động từ</span>
                        </div>
                        <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight leading-snug">
                            Đấu trường Phản xạ Từ vựng 60s
                        </h2>
                    </div>

                    <div class="flex items-center gap-2.5 shrink-0">
                        <div class="px-4 py-2.5 rounded-2xl bg-white/12 border border-white/20 backdrop-blur-xs text-right">
                            <div class="text-[10px] font-extrabold uppercase tracking-wider text-blue-100/90">Kỷ lục của bạn</div>
                            <div class="text-base sm:text-lg font-extrabold text-amber-300 leading-tight">
                                <i class="fa-solid fa-trophy text-amber-300 text-xs mr-1"></i>${best} câu đúng
                            </div>
                        </div>
                        ${isPlaying ? `
                            <button type="button" onclick="openVocabQuizModal()"
                                class="px-3.5 py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/20 text-white text-xs font-extrabold transition-all cursor-pointer">
                                <i class="fa-solid fa-flag mr-1"></i>Dừng
                            </button>
                        ` : `
                            <button type="button" onclick="closeVocabQuizModal()"
                                class="px-3.5 py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/20 text-white text-xs font-extrabold transition-all cursor-pointer">
                                <i class="fa-solid fa-arrow-left mr-1"></i>Trang chủ
                            </button>
                        `}
                    </div>
                </div>
            </div>
        `;
    }

    // ==================== VẼ 3 MÀN HÌNH TRÊN TRANG RIÊNG ====================
    function renderQuizPage() {
        const container = ensureQuizViewElement();
        if (!container) return;

        const best = getBestScore();
        const heroHTML = buildQuizHeroHTML(best);

        // 1. MÀN HÌNH CHỌN CHẾ ĐỘ
        if (quizState.phase === 'setup') {
            const nbCount = getQuizPool('NOTEBOOK').length;
            const pvCount = getQuizPool('PHRASAL').length;

            const levels = [
                { id: 'A1', label: 'A1 (Cơ bản)' },
                { id: 'A2', label: 'A2 (Sơ cấp)' },
                { id: 'B1', label: 'B1 (Trung cấp)' },
                { id: 'B2', label: 'B2 (Khá giỏi)' },
                { id: 'ALL', label: 'Tất cả 3.000 từ' },
                { id: 'NOTEBOOK', label: `Sổ tay (${nbCount} từ)` }
            ];
            const modes = [
                { id: 'en2vi', icon: 'fa-language', title: 'Anh → Việt', desc: 'Nhìn từ tiếng Anh, chọn nhanh nghĩa tiếng Việt' },
                { id: 'vi2en', icon: 'fa-arrows-rotate', title: 'Việt → Anh', desc: 'Nhìn nghĩa tiếng Việt, bật ngay từ tiếng Anh' },
                { id: 'listen', icon: 'fa-headphones', title: 'Nghe → Chọn từ', desc: 'Nghe phát âm chuẩn và chọn đáp án chính xác' }
            ];

            container.innerHTML = `
                ${heroHTML}

                <div class="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-5 sm:p-7 space-y-6">
                    <div class="space-y-3">
                        <div class="flex items-center justify-between gap-2">
                            <label class="text-xs font-extrabold uppercase tracking-wider text-slate-500">1. Chọn nguồn từ vựng</label>
                            <span class="text-xs font-bold text-indigo-600">${getSourceDisplayLabel(quizState.level)}</span>
                        </div>

                        <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                            ${levels.map(lv => `
                                <button type="button" onclick="setVocabQuizLevel('${lv.id}')"
                                    class="px-3.5 py-3 rounded-2xl text-xs sm:text-sm font-extrabold border transition-all cursor-pointer ${quizState.level === lv.id ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm' : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40'}">
                                    ${lv.label}
                                </button>
                            `).join('')}
                        </div>

                        ${pvCount > 0 ? `
                            <button type="button" onclick="setVocabQuizLevel('PHRASAL')"
                                class="w-full px-4 py-3 rounded-2xl text-xs sm:text-sm font-extrabold border transition-all flex items-center justify-center gap-2 cursor-pointer ${quizState.level === 'PHRASAL' ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm' : 'bg-amber-50/80 text-amber-900 border-amber-200 hover:border-indigo-300'}">
                                <i class="fa-solid fa-layer-group ${quizState.level === 'PHRASAL' ? 'text-amber-300' : 'text-amber-500'}"></i>
                                <span>Cụm động từ • Phrasal Verbs (${pvCount} cụm A1–A2)</span>
                            </button>
                        ` : ''}
                    </div>

                    <div class="space-y-3 pt-2 border-t border-slate-100">
                        <label class="block text-xs font-extrabold uppercase tracking-wider text-slate-500">2. Chọn chế độ chơi</label>
                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            ${modes.map(m => `
                                <button type="button" onclick="setVocabQuizMode('${m.id}')"
                                    class="p-4 rounded-2xl border-2 text-left transition-all cursor-pointer ${quizState.mode === m.id ? 'bg-indigo-50/80 border-indigo-500 shadow-2xs' : 'bg-white border-slate-200 hover:border-indigo-300'}">
                                    <div class="w-9 h-9 rounded-xl ${quizState.mode === m.id ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-500'} flex items-center justify-center text-sm mb-2.5">
                                        <i class="fa-solid ${m.icon}"></i>
                                    </div>
                                    <div class="text-sm font-extrabold text-slate-900">${m.title}</div>
                                    <div class="text-xs text-slate-500 mt-1 leading-relaxed">${m.desc}</div>
                                </button>
                            `).join('')}
                        </div>
                    </div>

                    <div class="pt-1">
                        <button type="button" onclick="startVocabQuizGame()"
                            class="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-blue-600 to-sky-600 hover:from-indigo-700 hover:via-blue-700 hover:to-sky-700 text-white font-extrabold text-sm sm:text-base shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer">
                            <i class="fa-solid fa-bolt text-amber-300"></i>
                            <span>Bắt đầu ngay (60 giây)</span>
                        </button>
                    </div>
                </div>
            `;
            return;
        }

        // 2. MÀN HÌNH ĐANG CHƠI
        if (quizState.phase === 'playing' && quizState.currentQ) {
            const { target, options } = quizState.currentQ;
            const pct = Math.max(0, (quizState.timeLeft / GAME_DURATION) * 100);

            let promptHTML = '';
            if (quizState.mode === 'en2vi') {
                promptHTML = `
                    <div class="flex items-center justify-center gap-2 mb-1.5">
                        <span class="px-2.5 py-0.5 rounded-lg text-[11px] font-extrabold bg-indigo-100 text-indigo-700">${escHtml(target.level)}</span>
                        ${target.pos ? `<span class="px-2 py-0.5 rounded-lg text-[11px] font-bold bg-slate-200/80 text-slate-700">${escHtml(target.pos)}</span>` : ''}
                    </div>
                    <h2 class="text-2xl sm:text-4xl font-extrabold text-indigo-950 tracking-tight">${escHtml(target.word)}</h2>
                    ${target.ipa ? `<p class="font-mono text-xs sm:text-sm text-indigo-500 mt-1.5">${escHtml(target.ipa)}</p>` : ''}
                    <button type="button" onclick="replayQuizAudio(this)"
                        class="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white hover:bg-indigo-600 text-indigo-700 hover:text-white border border-indigo-200 text-xs font-bold shadow-2xs transition-all cursor-pointer">
                        <i class="fa-solid fa-volume-high"></i> Nghe phát âm
                    </button>
                `;
            } else if (quizState.mode === 'vi2en') {
                promptHTML = `
                    <span class="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">Chọn từ tiếng Anh tương ứng</span>
                    <h2 class="text-xl sm:text-3xl font-extrabold text-emerald-800 mt-2 leading-snug">${escHtml(target.vi)}</h2>
                `;
            } else {
                promptHTML = `
                    <span class="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">Nghe phát âm và chọn từ đúng</span>
                    <div class="mt-4">
                        <button type="button" onclick="replayQuizAudio(this)"
                            class="w-18 h-18 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-2xl shadow-md inline-flex items-center justify-center transition-all active:scale-95 cursor-pointer">
                            <i class="fa-solid fa-volume-high"></i>
                        </button>
                    </div>
                    <p class="text-xs text-slate-400 mt-2.5">Bấm loa để nghe lại</p>
                `;
            }

            container.innerHTML = `
                ${heroHTML}

                <div class="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
                    <!-- Thanh điểm & đồng hồ -->
                    <div class="px-5 sm:px-6 pt-4 pb-3.5 bg-slate-50 border-b border-slate-200/80 space-y-3">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <div class="flex items-center gap-2">
                                <span class="px-3 py-1 rounded-xl bg-emerald-100 text-emerald-800 text-xs sm:text-sm font-extrabold">
                                    ✓ ${quizState.score} điểm
                                </span>
                                ${quizState.combo >= 2 ? `<span class="px-3 py-1 rounded-xl bg-amber-100 text-amber-800 text-xs sm:text-sm font-extrabold">🔥 Combo x${quizState.combo}</span>` : ''}
                                <span class="hidden sm:inline-block px-2.5 py-1 rounded-xl bg-white border border-slate-200 text-slate-500 text-xs font-bold">
                                    ${getSourceDisplayLabel(quizState.level)}
                                </span>
                            </div>
                            <span id="vq-timer-text" class="font-mono text-lg sm:text-xl font-extrabold ${quizState.timeLeft <= 10 ? 'text-rose-600' : 'text-indigo-700'}">${quizState.timeLeft}s</span>
                        </div>
                        <div class="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                            <div id="vq-timer-bar" class="h-full ${quizState.timeLeft <= 10 ? 'bg-rose-500' : 'bg-indigo-600'} rounded-full transition-all duration-1000 linear" style="width: ${pct}%"></div>
                        </div>
                    </div>

                    <!-- Khung câu hỏi & 4 đáp án -->
                    <div class="p-5 sm:p-7 space-y-6">
                        <div class="text-center py-6 px-4 rounded-2xl bg-slate-50/90 border border-slate-200/80">
                            ${promptHTML}
                        </div>

                        <div id="vq-options-grid" class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            ${options.map((opt, idx) => {
                                const label = quizState.mode === 'en2vi' ? opt.vi : opt.word;
                                return `
                                    <button type="button" onclick="answerVocabQuiz(${idx})"
                                        class="w-full p-4 rounded-2xl border-2 border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/40 bg-white text-slate-800 font-bold text-sm sm:text-base text-left transition-all flex items-center justify-between gap-3 active:scale-[0.99] cursor-pointer">
                                        <span>${escHtml(label)}</span>
                                        <span class="w-7 h-7 rounded-xl bg-slate-100 text-slate-500 text-xs font-extrabold flex items-center justify-center shrink-0">${String.fromCharCode(65 + idx)}</span>
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    </div>
                </div>
            `;
            return;
        }

        // 3. MÀN HÌNH KẾT QUẢ
        if (quizState.phase === 'result') {
            const acc = quizState.answered > 0 ? Math.round((quizState.score / quizState.answered) * 100) : 0;
            const wrongHTML = quizState.wrongList.length > 0 ? `
                <div class="space-y-3 text-left">
                    <p class="text-xs font-extrabold uppercase tracking-wider text-rose-500">Các từ bạn vừa nhầm (${quizState.wrongList.length})</p>
                    <div class="space-y-2">
                        ${quizState.wrongList.map(w => {
                            const safeJsWord = String(w.word || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
                            return `
                            <div class="flex items-center justify-between gap-2 p-3 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs sm:text-sm">
                                <div class="min-w-0 flex items-center gap-2 flex-wrap">
                                    <span class="font-extrabold text-indigo-950">${escHtml(w.word)}</span>
                                    <button type="button"
                                        onclick="event.stopPropagation(); if (typeof speakText === 'function') speakText('${safeJsWord}', this, 0.95);"
                                        class="w-7 h-7 rounded-full bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white border border-indigo-200/80 inline-flex items-center justify-center shrink-0 transition-all cursor-pointer"
                                        title="Nghe phát âm từ này">
                                        <i class="fa-solid fa-volume-high text-[11px]"></i>
                                    </button>
                                    <span class="text-slate-400">•</span>
                                    <span class="font-semibold text-emerald-700">${escHtml(w.vi)}</span>
                                </div>
                                ${(window.VA_STORAGE && window.VA_STORAGE.vocab && window.VA_STORAGE.vocab.has(w.word))
                                    ? `<span class="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-xs shrink-0"><i class="fa-solid fa-check mr-1"></i>Đã lưu</span>`
                                    : `<button type="button" onclick="saveQuizWrongWord('${encodeURIComponent(w.word)}', this)"
                                        class="px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-indigo-600 text-amber-800 hover:text-white border border-amber-200 font-bold text-xs shrink-0 transition-all cursor-pointer">
                                        + Lưu
                                    </button>`}
                            </div>
                        `;
                        }).join('')}
                    </div>
                </div>
            ` : `<p class="text-sm font-bold text-emerald-700 bg-emerald-50 py-3 px-4 rounded-2xl border border-emerald-200">🎯 Quá đỉnh! Bạn không trả lời sai từ nào trong lượt này!</p>`;

            container.innerHTML = `
                ${heroHTML}

                <div class="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-5 sm:p-7 space-y-6 text-center">
                    <div class="space-y-1.5">
                        <div class="w-14 h-14 rounded-2xl bg-amber-100 text-amber-500 flex items-center justify-center text-2xl mx-auto">
                            <i class="fa-solid fa-trophy"></i>
                        </div>
                        <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900">Hết giờ!</h3>
                        ${quizState.isNewRecord ? `<span class="inline-block px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-extrabold">🔥 Kỷ lục mới!</span>` : ''}
                    </div>

                    <div class="grid grid-cols-3 gap-3">
                        <div class="p-4 rounded-2xl bg-indigo-50 border border-indigo-100">
                            <div class="text-2xl font-extrabold text-indigo-700">${quizState.score}</div>
                            <div class="text-xs font-bold text-slate-500 mt-0.5">Câu đúng</div>
                        </div>
                        <div class="p-4 rounded-2xl bg-emerald-50 border border-emerald-100">
                            <div class="text-2xl font-extrabold text-emerald-700">${acc}%</div>
                            <div class="text-xs font-bold text-slate-500 mt-0.5">Chính xác</div>
                        </div>
                        <div class="p-4 rounded-2xl bg-amber-50 border border-amber-100">
                            <div class="text-2xl font-extrabold text-amber-700">+${quizState.earnedXP || 0}</div>
                            <div class="text-xs font-bold text-slate-500 mt-0.5">XP nhận</div>
                        </div>
                    </div>

                    ${wrongHTML}

                    <div class="flex flex-wrap items-center justify-center gap-3 pt-2 border-t border-slate-100">
                        <button type="button" onclick="openVocabQuizModal()"
                            class="px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-extrabold transition-all cursor-pointer">
                            Đổi nguồn / Chế độ
                        </button>
                        <button type="button" onclick="startVocabQuizGame()"
                            class="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold shadow-sm transition-all cursor-pointer">
                            <i class="fa-solid fa-rotate-right mr-1.5"></i>Chơi lại ngay
                        </button>
                    </div>
                </div>
            `;
        }
    }

    // ==================== KHỞI TẠO & ĐỒNG BỘ SWITCH TAB ====================
    function initQuizHooks() {
        ensureQuizViewElement();

        // Tự động đóng trang Phản xạ 60s & dừng đồng hồ khi người dùng chuyển sang tab khác
        const origSwitchTab = window.switchTab;
        if (typeof origSwitchTab === 'function' && !window.__VA_QUIZ_SWITCH_HOOKED__) {
            window.__VA_QUIZ_SWITCH_HOOKED__ = true;
            window.switchTab = function (tab) {
                if (tab !== 'quiz') {
                    stopQuizTimer();
                    const viewEl = document.getElementById('view-quiz');
                    if (viewEl) viewEl.classList.add('hidden');
                }
                return origSwitchTab.apply(this, arguments);
            };
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => setTimeout(initQuizHooks, 80));
    } else {
        setTimeout(initQuizHooks, 80);
    }
})();
