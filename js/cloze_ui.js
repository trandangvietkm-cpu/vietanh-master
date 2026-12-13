/**
 * CLOZE UI & CONTROLLER v3 (js/cloze_ui.js)
 * Đồng bộ bố cục 2 màn hình (Chọn bộ lọc -> Làm bài -> Tổng kết) với trang Phản xạ 60s.
 * - Màn hình ngoài: 1. Chọn nguồn & bộ lọc (4 nguồn) | 2. Chọn chế độ (3 thẻ) | Nút Bắt đầu ngay (10 câu).
 * - Màn hình trong: Hero có nút Dừng quay ra ngoài; duy nhất 1 nút Ẩn/Hiện dịch VI (mặc định ẩn) cạnh Tự đọc câu;
 *   dòng dịch tiếng Việt trượt ẩn/hiện mượt theo nút trên và luôn hiện sau khi trả lời.
 * - Màn hình tổng kết: Chia 2 mục Câu làm sai & Câu làm đúng, có nút Lưu SRS riêng cho từng từ + nút Đổi bộ lọc.
 */
(function (global) {
    const SESSION_SIZE = 10;
    const PREFS_KEY = 'va_cloze_prefs_v3';

    const SOURCE_META = [
        { key: 'dict', label: 'Từ điển 3K', icon: 'fa-book', desc: 'Kho câu ví dụ chuẩn CEFR A1–B2 lọc theo từ loại' },
        { key: 'pv', label: '200 Phrasal Verbs', icon: 'fa-fire-flame-curved', desc: 'Chuyên luyện đục lỗ tiểu từ (up/off/out) & cả cụm' },
        { key: 'warmup', label: '1000 từ cốt lõi', icon: 'fa-seedling', desc: 'Từ tần suất cao theo lộ trình Ngày / Tuần' },
        { key: 'stages', label: 'Sơ đồ học', icon: 'fa-route', desc: 'Phản xạ nhanh cấu trúc ngữ pháp trong tình huống thực tế' }
    ];

    const MODE_META = [
        {
            key: 'quiz',
            label: 'Trắc nghiệm',
            icon: 'fa-list-check',
            desc: 'Chọn 1 trong 4 đáp án hợp ngữ cảnh nhất (hỗ trợ phím tắt 1–4).'
        },
        {
            key: 'typing',
            label: 'Tự gõ từ',
            icon: 'fa-keyboard',
            desc: 'Tự nhớ chính tả và gõ từ còn thiếu kèm gợi ý 2 lớp (chữ đầu & IPA).'
        },
        {
            key: 'wordform',
            label: 'Chia dạng từ',
            icon: 'fa-spell-check',
            desc: 'Chia đúng thì / số nhiều từ gốc trong ngoặc dựa vào ngữ cảnh câu.'
        }
    ];

    const DICT_POS_FILTERS = [
        { key: 'ALL', label: 'Tất cả từ loại' },
        { key: 'v', label: 'Động từ (v)' },
        { key: 'n', label: 'Danh từ (n)' },
        { key: 'adj', label: 'Tính từ (adj)' },
        { key: 'adv', label: 'Trạng từ (adv)' },
        { key: 'prep', label: 'Giới từ (prep)' },
        { key: 'pron', label: 'Đại từ (pron)' },
        { key: 'conj', label: 'Liên từ (conj)' },
        { key: 'det', label: 'Hạn định (det)' }
    ];

    const clozeState = {
        pools: { dict: null, pv: null, warmup: null, stages: null },
        phase: 'setup',         // 'setup' | 'playing' | 'finished'

        source: 'dict',         // 'dict' | 'pv' | 'warmup' | 'stages'
        mode: 'quiz',           // 'quiz' | 'typing' | 'wordform'
        level: 'ALL',           // 'ALL' | 'A1' | 'A2' | 'B1' | 'B2'
        pos: 'ALL',             // 'ALL' | 'v' | 'n' | 'adj' | ...
        pvMode: 'particle',     // 'particle' | 'full'
        warmupFilter: 'ALL',    // 'ALL' | 'day_1' | 'week_1' ...
        stageId: 'ALL',         // 'ALL' | 'stage_1' ...

        hideVi: true,           // Luôn mặc định ẩn dịch VI khi mới vào trang
        autoRead: true,         // Tự đọc câu hoàn chỉnh sau khi trả lời

        questions: [],
        idx: 0,
        answered: false,
        lastCorrect: false,
        lastUserAnswer: '',
        hintStep: 0,
        aiExplain: { loading: false, text: '', error: '' },

        correctCount: 0,
        combo: 0,
        maxCombo: 0,
        sessionXP: 0,
        correctList: [],
        wrongList: []
    };

    // ==================== TIỆN ÍCH & LƯU TÙY CHỌN ====================
    function loadPrefs() {
        const raw = global.VA_STORAGE
            ? global.VA_STORAGE.getJSON(PREFS_KEY, null)
            : (() => { try { return JSON.parse(localStorage.getItem(PREFS_KEY)); } catch (e) { return null; } })();
        if (raw && typeof raw === 'object') {
            if (typeof raw.autoRead === 'boolean') clozeState.autoRead = raw.autoRead;
        }
    }

    function savePrefs() {
        const payload = { autoRead: Boolean(clozeState.autoRead) };
        if (global.VA_STORAGE) {
            global.VA_STORAGE.setJSON(PREFS_KEY, payload);
        } else {
            try { localStorage.setItem(PREFS_KEY, JSON.stringify(payload)); } catch (e) {}
        }
    }

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;').replace(/</g, '&lt;')
            .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function safeJs(str) {
        return String(str || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    }

    function goHomeView() {
        if (typeof global.switchTab === 'function') {
            global.switchTab('home');
            return;
        }
        if (typeof global.navigateTo === 'function') {
            global.navigateTo('home');
            return;
        }
        const homeBtn = document.querySelector('[data-tab="home"], [data-view="home"], button[onclick*="\'home\'"], a[onclick*="\'home\'"]');
        if (homeBtn) homeBtn.click();
    }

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

    function getPoolForSource(src = clozeState.source) {
        if (!global.ClozeEngine) return [];
        if (Array.isArray(clozeState.pools[src]) && clozeState.pools[src].length > 0) {
            return clozeState.pools[src];
        }

        let built = [];
        if (src === 'dict' && global.VA_DICTIONARY_CORE) {
            built = global.ClozeEngine.buildDictPool(global.VA_DICTIONARY_CORE);
        } else if (src === 'pv' && Array.isArray(global.VA_PHRASAL_VERBS)) {
            built = global.ClozeEngine.buildPhrasalVerbPool(global.VA_PHRASAL_VERBS);
        } else if (src === 'warmup' && Array.isArray(global.VA_WARMUP_PACKS)) {
            built = global.ClozeEngine.buildWarmupPool(global.VA_WARMUP_PACKS, global.VA_PHRASAL_VERBS);
        } else if (src === 'stages') {
            built = global.ClozeEngine.buildStagesPool();
        }

        clozeState.pools[src] = built;
        return built;
    }

    function getSourceCountLabel(src) {
        const p = getPoolForSource(src);
        if (src === 'pv') {
            return p.filter(i => i.pvMode === 'particle').length;
        }
        return p.length;
    }

    function countMatchingPool() {
        const pool = getPoolForSource(clozeState.source);
        if (!pool.length) return 0;

        let filtered = pool;
        if (clozeState.source === 'dict') {
            if (clozeState.level !== 'ALL') filtered = filtered.filter(i => i.level === clozeState.level);
            if (clozeState.pos !== 'ALL') filtered = filtered.filter(i => i.pos === clozeState.pos);
        } else if (clozeState.source === 'pv') {
            const effMode = clozeState.mode === 'wordform' ? 'full' : clozeState.pvMode;
            filtered = filtered.filter(i => i.pvMode === effMode);
            if (clozeState.level !== 'ALL') filtered = filtered.filter(i => i.level === clozeState.level);
        } else if (clozeState.source === 'warmup') {
            if (clozeState.warmupFilter !== 'ALL') {
                if (String(clozeState.warmupFilter).startsWith('week_')) {
                    const wNum = Number(String(clozeState.warmupFilter).replace('week_', ''));
                    filtered = filtered.filter(i => i.week === wNum);
                } else if (String(clozeState.warmupFilter).startsWith('day_')) {
                    const dNum = Number(String(clozeState.warmupFilter).replace('day_', ''));
                    filtered = filtered.filter(i => i.day === dNum);
                }
            }
        } else if (clozeState.source === 'stages') {
            if (clozeState.stageId !== 'ALL') filtered = filtered.filter(i => i.stageId === clozeState.stageId);
        }

        if (clozeState.mode === 'wordform' && global.ClozeEngine?.isWordFormEligible) {
            const wf = filtered.filter(global.ClozeEngine.isWordFormEligible);
            return wf.length > 0 ? wf.length : pool.filter(global.ClozeEngine.isWordFormEligible).length;
        }
        return filtered.length;
    }

    function getActiveFilterSummary() {
        const srcMeta = SOURCE_META.find(s => s.key === clozeState.source) || SOURCE_META[0];
        const parts = [srcMeta.label];

        if (clozeState.source === 'dict') {
            parts.push(clozeState.level === 'ALL' ? 'A1–B2' : clozeState.level);
            if (clozeState.pos !== 'ALL') {
                const posObj = DICT_POS_FILTERS.find(p => p.key === clozeState.pos);
                if (posObj) parts.push(posObj.label);
            }
        } else if (clozeState.source === 'pv') {
            const isFull = clozeState.mode === 'wordform' || clozeState.pvMode === 'full';
            parts.push(isFull ? 'Đục cả cụm' : 'Đục tiểu từ');
            if (clozeState.level !== 'ALL') parts.push(clozeState.level);
        } else if (clozeState.source === 'warmup') {
            if (clozeState.warmupFilter === 'ALL') parts.push('Tất cả tuần');
            else if (String(clozeState.warmupFilter).startsWith('week_')) {
                const wNum = Number(String(clozeState.warmupFilter).replace('week_', ''));
                const dStart = (wNum - 1) * 7 + 1;
                const dEnd = Math.min(wNum * 7, 100);
                parts.push(`Tuần ${wNum} (Ngày ${dStart}–${dEnd})`);
            } else if (String(clozeState.warmupFilter).startsWith('day_')) {
                parts.push(`Ngày ${String(clozeState.warmupFilter).replace('day_', '')}`);
            }
        } else if (clozeState.source === 'stages') {
            if (clozeState.stageId === 'ALL') parts.push('Tất cả chặng');
            else {
                const m = String(clozeState.stageId).match(/\d+/);
                parts.push(m ? `Chặng ${m[0]}` : clozeState.stageId);
            }
        }
        return parts.join(' • ');
    }

    function speakPhrase(text, btnEl = null, rate = 0.95) {
        const clean = String(text || '').trim();
        if (!clean) return;
        if (typeof global.speakText === 'function') {
            global.speakText(clean, btnEl, rate);
            return;
        }
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const utter = new SpeechSynthesisUtterance(clean);
            utter.lang = 'en-US';
            utter.rate = rate;
            window.speechSynthesis.speak(utter);
        }
    }

    // ==================== LUỒNG LUYỆN TẬP ====================
    function resetQuestionUiState() {
        clozeState.answered = false;
        clozeState.lastCorrect = false;
        clozeState.lastUserAnswer = '';
        clozeState.hintStep = 0;
        clozeState.aiExplain = { loading: false, text: '', error: '' };
    }

    function startNewSession(customQuestions = null) {
        const pool = getPoolForSource(clozeState.source);
        const generated = Array.isArray(customQuestions) && customQuestions.length > 0
            ? customQuestions
            : global.ClozeEngine.generateSession(pool, {
                source: clozeState.source,
                mode: clozeState.mode,
                level: clozeState.level,
                pos: clozeState.pos,
                pvMode: clozeState.pvMode,
                warmupFilter: clozeState.warmupFilter,
                stageId: clozeState.stageId,
                count: SESSION_SIZE
            });

        if (!generated.length) {
            if (typeof global.showToast === 'function') {
                global.showToast('Không có câu phù hợp với bộ lọc hiện tại. Bạn thử đổi nguồn hoặc chọn "Tất cả" nhé!', 'warning');
            }
            return;
        }

        clozeState.questions = generated;
        clozeState.phase = 'playing';
        clozeState.idx = 0;
        resetQuestionUiState();
        clozeState.correctCount = 0;
        clozeState.combo = 0;
        clozeState.maxCombo = 0;
        clozeState.sessionXP = 0;
        clozeState.correctList = [];
        clozeState.wrongList = [];
        renderClozeView();
    }

    function stopToSetup() {
        if ('speechSynthesis' in window) {
            try { window.speechSynthesis.cancel(); } catch (e) {}
        }
        clozeState.phase = 'setup';
        resetQuestionUiState();
        renderClozeView();
    }

    function submitAnswer(userAnswer) {
        if (clozeState.phase !== 'playing' || clozeState.answered) return;
        const q = clozeState.questions[clozeState.idx];
        if (!q) return;

        const isCorrect = global.ClozeEngine.checkAnswer(q, userAnswer, clozeState.mode);
        clozeState.answered = true;
        clozeState.lastCorrect = isCorrect;
        clozeState.lastUserAnswer = String(userAnswer || '').trim();

        if (isCorrect) {
            clozeState.correctCount += 1;
            clozeState.combo += 1;
            clozeState.maxCombo = Math.max(clozeState.maxCombo, clozeState.combo);
            const gained = global.ClozeEngine.calculateXP({
                mode: clozeState.mode,
                isCorrect: true,
                combo: clozeState.combo,
                usedHint: clozeState.hintStep > 0,
                hideVi: clozeState.hideVi
            });
            clozeState.sessionXP += gained;

            if (!clozeState.correctList.some(c => c.id === q.id)) {
                clozeState.correctList.push(q);
            }
            if (typeof global.addXP === 'function') global.addXP(gained);
            if (typeof global.recordDailyPracticeActivity === 'function') global.recordDailyPracticeActivity();
        } else {
            clozeState.combo = 0;
            if (!clozeState.wrongList.some(w => w.id === q.id)) {
                clozeState.wrongList.push({ ...q, userWrongAnswer: clozeState.lastUserAnswer });
            }
        }

        renderClozeView();

        if (clozeState.autoRead && q.fullSentence) {
            setTimeout(() => {
                if (clozeState.phase === 'playing' && clozeState.answered && clozeState.questions[clozeState.idx]?.id === q.id) {
                    speakPhrase(q.fullSentence, null, 0.94);
                }
            }, 140);
        }
    }

    function nextClozeQuestion() {
        if (clozeState.phase !== 'playing') return;
        if (clozeState.idx + 1 >= clozeState.questions.length) {
            clozeState.phase = 'finished';
        } else {
            clozeState.idx += 1;
            resetQuestionUiState();
        }
        renderClozeView();
    }

    // ==================== LƯU TỪ SANG SRS ====================
    function getCleanTerm(q) {
        return String(q?.word || q?.answer || '').replace(/\s*\(not\)\s*/gi, '').trim();
    }

    function isWordSavedInBank(term) {
        if (global.VA_STORAGE?.vocab) {
            return global.VA_STORAGE.vocab.has(term);
        }
        try {
            const bank = JSON.parse(localStorage.getItem('va_vocab_bank') || '[]');
            const low = String(term || '').trim().toLowerCase();
            return Array.isArray(bank) && bank.some(v => String(v?.en || '').trim().toLowerCase() === low);
        } catch (e) {
            return false;
        }
    }

    function saveItemDirectlyToSrs(q) {
        const cleanTerm = getCleanTerm(q);
        if (!cleanTerm) return { added: false, merged: false, card: null };

        const entry = {
            id: 'clz_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
            en: cleanTerm,
            lemma: q.baseHint || '',
            vi: q.vi || '',
            ipa: q.ipa || '',
            pos: q.pos || '',
            emoji: q.source === 'pv' ? '🔥' : '🧩',
            level: q.level || 'A1',
            topic: 'Điền từ ngữ cảnh',
            exampleEn: q.fullSentence || '',
            exampleVi: q.exampleVi || '',
            note: q.note || q.grammarHint || '',
            source: 'cloze'
        };

        if (global.VA_STORAGE?.vocab?.saveNormalized) {
            return global.VA_STORAGE.vocab.saveNormalized(entry, { xp: 0, syncUI: false });
        }
        if (global.VA_STORAGE?.vocab) {
            const added = global.VA_STORAGE.vocab.add(entry);
            return { added, merged: false, card: { en: cleanTerm } };
        }
        return { added: false, merged: false, card: null };
    }

    function syncSrsBadges() {
        if (typeof global.updateNotebookBadge === 'function') global.updateNotebookBadge();
        if (typeof global.syncSrsVocabTabInReview === 'function') global.syncSrsVocabTabInReview();
        if (typeof global.updateSrsVocabBadges === 'function') global.updateSrsVocabBadges();
    }

    function saveSingleItemToSrs(q) {
        if (!q) return;
        const cleanTerm = getCleanTerm(q);
        if (!cleanTerm) return;

        const res = saveItemDirectlyToSrs(q);
        syncSrsBadges();
        if (res.added && typeof global.addXP === 'function') global.addXP(2);
        if (typeof global.showToast === 'function') {
            const savedEn = (res.card && res.card.en) || cleanTerm;
            if (res.added) {
                const msg = res.switchedToLemma
                    ? `✨ Đã lưu nguyên mẫu "${savedEn}" (từ "${cleanTerm}") vào Sổ tay SRS (+2 XP)!`
                    : `✨ Đã lưu "${savedEn}" vào Sổ tay SRS (+2 XP)!`;
                global.showToast(msg, 'success');
            } else if (res.merged) {
                global.showToast(`🔗 Đã gộp biến thể "${cleanTerm}" vào thẻ gốc "${savedEn}" trong Sổ tay!`, 'success');
            } else {
                global.showToast(`"${savedEn}" đã có sẵn trong Sổ tay SRS rồi nhé!`, 'info');
            }
        }
        renderClozeView();
    }

    function saveCurrentWordToSrs() {
        const q = clozeState.questions[clozeState.idx];
        saveSingleItemToSrs(q);
    }

    function saveSummaryItemById(itemId) {
        const found = clozeState.wrongList.find(x => x.id === itemId)
            || clozeState.correctList.find(x => x.id === itemId)
            || clozeState.questions.find(x => x.id === itemId);
        if (found) saveSingleItemToSrs(found);
    }

    function saveAllWrongToSrs() {
        if (!clozeState.wrongList.length) return;
        let addedCount = 0;
        let mergedCount = 0;
        clozeState.wrongList.forEach(q => {
            const res = saveItemDirectlyToSrs(q);
            if (res.added) addedCount++;
            else if (res.merged) mergedCount++;
        });
        syncSrsBadges();
        if (addedCount > 0 && typeof global.addXP === 'function') global.addXP(addedCount * 2);
        if (typeof global.showToast === 'function') {
            if (addedCount > 0) {
                global.showToast(`✨ Đã lưu ${addedCount} từ sai vào Sổ tay SRS (+${addedCount * 2} XP) để Hộp Ôn Tập nhắc lại!`, 'success');
            } else if (mergedCount > 0) {
                global.showToast(`🔗 Đã gộp ${mergedCount} biến thể vào các thẻ gốc sẵn có trong Sổ tay!`, 'success');
            } else {
                global.showToast('Tất cả các từ sai này đều đã có sẵn trong Sổ tay SRS rồi nhé!', 'info');
            }
        }
        renderClozeView();
    }

   // ==================== GEMINI AI GIẢI THÍCH PHÂN BIỆT (QUA CỔNG CHUNG VA_GEMINI) ====================
    async function explainCurrentWithAI() {
        const q = clozeState.questions[clozeState.idx];
        if (!q || !clozeState.answered || clozeState.aiExplain.loading) return;

        const gateway = global.VA_GEMINI;
        if (!gateway || !gateway.isReady()) {
            const msg = (gateway && !gateway.isUserEnabled())
                ? 'Trợ lý Gemini AI đang tạm tắt. Hãy bật lại trong mục Gemini AI ở góc trên nhé!'
                : 'Chưa có Gemini API Key. Bấm nút "Gemini AI" ở góc trên bên phải để gắn khóa miễn phí nhé!';
            if (typeof global.showToast === 'function') global.showToast(msg, 'warning');
            if (gateway && typeof gateway.openSettings === 'function') gateway.openSettings();
            return;
        }

        const qId = q.id;
        clozeState.aiExplain = { loading: true, text: '', error: '' };
        renderClozeView();

        const wrongPart = !clozeState.lastCorrect && clozeState.lastUserAnswer
            ? `Học viên vừa chọn/gõ nhầm: "${clozeState.lastUserAnswer}". Hãy giải thích ngắn gọn vì sao "${clozeState.lastUserAnswer}" chưa hợp bằng "${q.answer}".`
            : `Học viên đã trả lời đúng. Hãy giải thích nhanh dấu hiệu ngữ cảnh giúp chọn "${q.answer}" và 1 mẹo nhớ dễ hiểu.`;

        const optionsPart = clozeState.mode === 'quiz' && Array.isArray(q.options)
            ? `Các lựa chọn trong câu: ${q.options.join(', ')}.`
            : '';

        const prompt = `Bạn là giáo viên tiếng Anh ngắn gọn, dễ hiểu cho người Việt trình độ ${q.level || 'A1'}.
Câu điền từ: "${q.sentence}"
Câu đầy đủ: "${q.fullSentence}"
Nghĩa tiếng Việt: "${q.exampleVi}"
Đáp án đúng: "${q.answer}" (từ gốc: "${q.word}", loại: ${q.posLabel}).
${optionsPart}
${wrongPart}

Trả lời bằng tiếng Việt gọn trong đúng 3 gạch đầu dòng ngắn (mỗi dòng 1 câu súc tích, không dùng bảng, không chào hỏi dài dòng):
- Tại sao chọn "${q.answer}": ...
- Phân biệt / Lưu ý dễ nhầm: ...
- Mẹo nhớ nhanh + 1 ví dụ ngắn khác: ...`;

        try {
            const { text } = await gateway.generateText(prompt, { temperature: 0.25 });
            if (clozeState.questions[clozeState.idx]?.id !== qId) return;
            clozeState.aiExplain = { loading: false, text, error: '' };
            renderClozeView();
        } catch (err) {
            if (clozeState.questions[clozeState.idx]?.id !== qId) return;
            clozeState.aiExplain = {
                loading: false,
                text: '',
                error: gateway.formatError(err)
            };
            renderClozeView();
        }
    }

    // ==================== RENDER: HERO BANNER ====================
    function formatAiTextToHtml(raw) {
        return escapeHtml(raw)
            .replace(/\*\*(.+?)\*\*/g, '<strong class="text-slate-900">$1</strong>')
            .replace(/\n+/g, '<br>');
    }

    function buildHeroBannerHTML() {
        const activeMeta = SOURCE_META.find(s => s.key === clozeState.source) || SOURCE_META[0];
        const activeModeMeta = MODE_META.find(m => m.key === clozeState.mode) || MODE_META[0];
        const matchCount = countMatchingPool();
        const isPlaying = clozeState.phase === 'playing';

        const rightWidgetHTML = isPlaying ? `
            <div class="flex items-center gap-2 self-start sm:self-auto shrink-0">
                <div class="px-3.5 py-2 rounded-2xl bg-white/12 border border-white/20 backdrop-blur-xs text-right">
                    <div class="text-[10px] font-bold uppercase tracking-wider text-indigo-100/85">Chế độ đang luyện</div>
                    <div class="text-xs sm:text-sm font-extrabold text-white flex items-center justify-end gap-1.5">
                        <i class="fa-solid ${activeModeMeta.icon} text-cyan-300 text-xs"></i>
                        <span>${escapeHtml(activeModeMeta.label)}</span>
                    </div>
                </div>
                <button type="button" onclick="window.vaClozeStop()"
                    class="px-3.5 py-2.5 rounded-2xl bg-white/20 hover:bg-white/30 text-white border border-white/25 text-xs font-extrabold transition-all cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shadow-2xs"
                    title="Dừng lượt này và quay lại chọn bộ lọc">
                    <i class="fa-solid fa-flag text-[11px]"></i>
                    <span>Dừng</span>
                </button>
            </div>
        ` : `
            <div class="flex items-center gap-2 self-start sm:self-auto shrink-0">
                <div class="px-3.5 py-2 rounded-2xl bg-white/12 border border-white/20 backdrop-blur-xs text-right">
                    <div class="text-[10px] font-bold uppercase tracking-wider text-indigo-100/85">Kho câu khớp lọc</div>
                    <div class="text-xs sm:text-sm font-extrabold text-amber-200 flex items-center justify-end gap-1.5">
                        <i class="fa-solid fa-layer-group text-amber-300 text-xs"></i>
                        <span>${matchCount.toLocaleString('vi-VN')} câu</span>
                    </div>
                </div>
                <button type="button" onclick="window.vaClozeGoHome()"
                    class="px-3.5 py-2.5 rounded-2xl bg-white/20 hover:bg-white/30 text-white border border-white/25 text-xs font-extrabold transition-all cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shadow-2xs">
                    <i class="fa-solid fa-arrow-left text-[11px]"></i>
                    <span>Trang chủ</span>
                </button>
            </div>
        `;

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
                            <span class="text-xs text-indigo-100/95 font-medium truncate">
                                ${isPlaying ? escapeHtml(getActiveFilterSummary()) : escapeHtml(activeMeta.desc)}
                            </span>
                        </div>
                        <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight leading-snug">
                            Điền từ theo ngữ cảnh
                        </h2>
                    </div>
                    ${rightWidgetHTML}
                </div>
            </div>
        `;
    }

    // ==================== RENDER: MÀN HÌNH NGOÀI (SETUP) ====================
    function buildSubFilterHTML() {
        const pillCls = (active) => active
            ? 'px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-all cursor-pointer bg-indigo-600 text-white border-indigo-600 shadow-2xs whitespace-nowrap'
            : 'px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-all cursor-pointer bg-slate-50 text-slate-600 border-slate-200 hover:border-indigo-300 hover:text-indigo-700 whitespace-nowrap';

        if (clozeState.source === 'dict') {
            const levels = ['ALL', 'A1', 'A2', 'B1', 'B2'];
            return `
                <div class="flex flex-wrap items-center gap-2">
                    <div class="flex flex-wrap items-center gap-1.5">
                        ${levels.map(lv => `
                            <button type="button" onclick="window.vaClozeSetLevel('${lv}')" class="${pillCls(clozeState.level === lv)}">
                                ${lv === 'ALL' ? 'Tất cả' : lv}
                            </button>
                        `).join('')}
                    </div>
                    <span class="hidden sm:inline text-slate-300">|</span>
                    <select onchange="window.vaClozeSetPos(this.value)"
                        class="px-3 py-1.5 rounded-xl text-xs font-extrabold border border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-300 focus:border-indigo-500 outline-none cursor-pointer">
                        ${DICT_POS_FILTERS.map(p => `
                            <option value="${p.key}" ${clozeState.pos === p.key ? 'selected' : ''}>${escapeHtml(p.label)}</option>
                        `).join('')}
                    </select>
                </div>
            `;
        }

        if (clozeState.source === 'pv') {
            const levels = ['ALL', 'A1', 'A2', 'B1'];
            const isWordForm = clozeState.mode === 'wordform';
            return `
                <div class="flex flex-wrap items-center gap-2">
                    <div class="inline-flex items-center p-0.5 rounded-xl bg-slate-100 border border-slate-200/80">
                        <button type="button" ${isWordForm ? 'disabled' : ''} onclick="window.vaClozeSetPvMode('particle')"
                            class="px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all ${isWordForm ? 'opacity-45 cursor-not-allowed' : 'cursor-pointer'} ${!isWordForm && clozeState.pvMode === 'particle' ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-600'}">
                            Đục tiểu từ (up/off/out)
                        </button>
                        <button type="button" onclick="window.vaClozeSetPvMode('full')"
                            class="px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${isWordForm || clozeState.pvMode === 'full' ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-600'}">
                            Đục cả cụm
                        </button>
                    </div>
                    <span class="hidden sm:inline text-slate-300">|</span>
                    <div class="flex flex-wrap items-center gap-1.5">
                        ${levels.map(lv => `
                            <button type="button" onclick="window.vaClozeSetLevel('${lv}')" class="${pillCls(clozeState.level === lv)}">
                                ${lv === 'ALL' ? 'Tất cả' : lv}
                            </button>
                        `).join('')}
                    </div>
                </div>
            `;
        }

        if (clozeState.source === 'warmup') {
            const warmupPool = getPoolForSource('warmup');
            const weekCounts = {};
            let maxWeekInData = 1;
            warmupPool.forEach(item => {
                const w = Number(item.week) || 1;
                weekCounts[w] = (weekCounts[w] || 0) + 1;
                if (w > maxWeekInData) maxWeekInData = w;
            });

            const totalWeeks = Math.max(15, maxWeekInData);
            const opts = [{
                key: 'ALL',
                label: 'Tất cả',
                count: warmupPool.length,
                title: `Tất cả các tuần đã có dữ liệu (${warmupPool.length} câu)`
            }];

            for (let w = 1; w <= totalWeeks; w++) {
                const dStart = (w - 1) * 7 + 1;
                const dEnd = Math.min(w * 7, 100);
                const cnt = weekCounts[w] || 0;
                opts.push({
                    key: `week_${w}`,
                    label: `Tuần ${w}`,
                    count: cnt,
                    title: cnt > 0
                        ? `Tuần ${w} (Ngày ${dStart}–${dEnd}) • ${cnt} câu`
                        : `Tuần ${w} (Ngày ${dStart}–${dEnd}) • Sắp cập nhật`
                });
            }

            return `
                <div class="flex flex-wrap items-center gap-1.5">
                    ${opts.map(o => {
                        const isAll = o.key === 'ALL';
                        const hasData = isAll || o.count > 0;
                        const active = clozeState.warmupFilter === o.key;
                        if (!hasData) {
                            return `
                                <button type="button" disabled title="${escapeHtml(o.title)}"
                                    class="px-3 py-1.5 rounded-xl text-xs font-bold border bg-slate-100/70 text-slate-400 border-slate-200/80 opacity-60 cursor-not-allowed whitespace-nowrap">
                                    ${escapeHtml(o.label)}
                                </button>
                            `;
                        }
                        return `
                            <button type="button" onclick="window.vaClozeSetWarmupFilter('${o.key}')"
                                title="${escapeHtml(o.title)}"
                                class="${pillCls(active)}">
                                ${escapeHtml(o.label)}
                            </button>
                        `;
                    }).join('')}
                </div>
            `;
        }

        const stages = global.ClozeEngine ? global.ClozeEngine.extractRegisteredStages() : [];
        const stageOpts = [{ key: 'ALL', label: 'Tất cả chặng' }];
        stages.forEach((st, idx) => {
            const sid = st.id || st.stageId || `stage_${idx + 1}`;
            const numMatch = String(sid).match(/\d+/);
            stageOpts.push({ key: sid, label: `Chặng ${numMatch ? numMatch[0] : (idx + 1)}` });
        });
        return `
            <div class="flex flex-wrap items-center gap-1.5">
                ${stageOpts.map(o => `
                    <button type="button" onclick="window.vaClozeSetStage('${o.key}')" class="${pillCls(clozeState.stageId === o.key)}">
                        ${escapeHtml(o.label)}
                    </button>
                `).join('')}
            </div>
        `;
    }

    function renderSetupScreenHTML() {
        const matchCount = countMatchingPool();
        const canStart = matchCount > 0;
        const roundCount = Math.min(SESSION_SIZE, matchCount || SESSION_SIZE);

        return `
            ${buildHeroBannerHTML()}

            <div class="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/90 shadow-sm space-y-6">
                <!-- 1. CHỌN NGUỒN & BỘ LỌC -->
                <div class="space-y-3">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <span class="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                            1. Chọn nguồn &amp; bộ lọc
                        </span>
                        <span class="text-xs font-extrabold text-indigo-600">
                            ${escapeHtml(getActiveFilterSummary())}
                        </span>
                    </div>

                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        ${SOURCE_META.map(s => {
                            const active = clozeState.source === s.key;
                            const cnt = getSourceCountLabel(s.key);
                            return `
                                <button type="button" onclick="window.vaClozeSetSource('${s.key}')"
                                    class="py-3 px-3 rounded-2xl border-2 text-xs font-extrabold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${active ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm' : 'bg-slate-50/80 hover:bg-indigo-50/60 text-slate-700 border-slate-200 hover:border-indigo-300'}">
                                    <i class="fa-solid ${s.icon} text-xs ${active ? 'text-cyan-200' : 'text-indigo-500'}"></i>
                                    <span class="truncate">${s.label}</span>
                                    <span class="text-[11px] font-bold ${active ? 'text-indigo-100' : 'text-slate-400'}">(${cnt})</span>
                                </button>
                            `;
                        }).join('')}
                    </div>

                    <div class="p-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80">
                        ${buildSubFilterHTML()}
                    </div>
                </div>

                <!-- 2. CHỌN CHẾ ĐỘ LUYỆN -->
                <div class="space-y-3">
                    <span class="block text-xs font-extrabold uppercase tracking-wider text-slate-500">
                        2. Chọn chế độ luyện
                    </span>
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        ${MODE_META.map(m => {
                            const active = clozeState.mode === m.key;
                            return `
                                <button type="button" onclick="window.vaClozeSetMode('${m.key}')"
                                    class="text-left p-4 rounded-2xl border-2 transition-all cursor-pointer space-y-2.5 ${active ? 'bg-indigo-50/75 border-indigo-600 ring-1 ring-indigo-200 shadow-2xs' : 'bg-white hover:bg-slate-50 border-slate-200 hover:border-indigo-300'}">
                                    <span class="w-9 h-9 rounded-xl flex items-center justify-center text-sm ${active ? 'bg-indigo-600 text-white shadow-2xs' : 'bg-slate-100 text-slate-600'}">
                                        <i class="fa-solid ${m.icon}"></i>
                                    </span>
                                    <div class="space-y-1">
                                        <div class="text-sm font-extrabold ${active ? 'text-indigo-950' : 'text-slate-800'}">${m.label}</div>
                                        <p class="text-xs text-slate-500 leading-relaxed font-medium">${m.desc}</p>
                                    </div>
                                </button>
                            `;
                        }).join('')}
                    </div>
                </div>

                <!-- NÚT BẮT ĐẦU (CỐ ĐỊNH 10 CÂU) -->
                <div class="space-y-2 pt-1">
                    <button type="button" ${canStart ? '' : 'disabled'} onclick="window.vaClozeStart()"
                        class="w-full py-3.5 px-6 rounded-2xl text-sm sm:text-base font-extrabold transition-all flex items-center justify-center gap-2 shadow-sm ${canStart ? 'bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}">
                        <i class="fa-solid fa-bolt text-amber-300"></i>
                        <span>${canStart ? `Bắt đầu ngay (${roundCount} câu)` : 'Nguồn đang chọn chưa có câu phù hợp'}</span>
                    </button>
                    ${!canStart ? `
                        <p class="text-center text-xs text-slate-500">
                            Thử chọn nguồn khác hoặc đặt lại bộ lọc sang "Tất cả" để bắt đầu nhé!
                        </p>
                    ` : ''}
                </div>
            </div>
        `;
    }

    // ==================== RENDER: MÀN HÌNH TRONG (PLAYING) ====================
    function renderPlayingScreenHTML() {
        const q = clozeState.questions[clozeState.idx];
        if (!q) return renderSetupScreenHTML();

        const progressPct = Math.round(((clozeState.idx + (clozeState.answered ? 1 : 0)) / clozeState.questions.length) * 100);
        const isWordFormMode = clozeState.mode === 'wordform';
        const isTypingLayout = clozeState.mode === 'typing' || isWordFormMode;

       const rawParts = String(q.sentence || '').split('_____');
        const beforeBlank = rawParts[0] || '';
        const afterBlank = rawParts.length > 1 ? rawParts.slice(1).join('_____') : '';
        const nextStartsWithPunc = /^[.,!?;:)\]]/.test(afterBlank);
        const prevEndsWithOpen = /[(["']$/.test(beforeBlank);
        const blankMarginCls = `${(beforeBlank.length === 0 || prevEndsWithOpen || /\s$/.test(beforeBlank)) ? 'ml-0' : 'ml-1'} ${(nextStartsWithPunc || /^\s/.test(afterBlank)) ? 'mr-0' : 'mr-1'}`;

        const blankCore = clozeState.answered
            ? `<span class="inline-block px-2.5 py-0.5 ${blankMarginCls} rounded-lg font-extrabold ${clozeState.lastCorrect ? 'bg-emerald-100 text-emerald-700 border border-emerald-300' : 'bg-rose-100 text-rose-700 border border-rose-300'}">${escapeHtml(q.answer)}</span>`
            : `<span class="inline-block min-w-[84px] px-3 py-0.5 ${blankMarginCls} rounded-lg border-2 border-dashed border-violet-400 bg-violet-50/70 text-violet-700 font-mono text-center">_____</span>`;

        const wordFormCue = isWordFormMode && !clozeState.answered
            ? `<span class="inline-block ml-1 ${nextStartsWithPunc ? 'mr-0' : 'mr-0.5'} px-2 py-0.5 rounded-lg bg-amber-100 text-amber-800 border border-amber-300 text-sm font-extrabold align-baseline">(${escapeHtml(q.baseHint || q.word)})</span>`
            : '';

        const sentenceHTML = rawParts.length > 1
            ? `${escapeHtml(beforeBlank)}${blankCore}${wordFormCue}${escapeHtml(afterBlank)}`
            : escapeHtml(q.sentence);

        // Dịch tiếng Việt: luôn hiện khi đã trả lời; nếu chưa trả lời thì trượt ẩn/hiện theo nút hideVi bên trên
        const showViNow = clozeState.answered || !clozeState.hideVi;
        const cleanTermForSave = getCleanTerm(q);
        const alreadySaved = isWordSavedInBank(cleanTermForSave);

        const extraTag = q.source === 'warmup' && q.dayTitle
            ? `<span class="px-2.5 py-0.5 rounded-lg text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200/70">${escapeHtml(q.dayTitle)}</span>`
            : q.source === 'stages' && q.stageShort
                ? `<span class="px-2.5 py-0.5 rounded-lg text-[11px] font-bold bg-violet-50 text-violet-700 border border-violet-200/70">${escapeHtml(q.stageShort)}</span>`
                : '';

        let hintBoxHTML = '';
        if (isTypingLayout && clozeState.hintStep > 0 && !clozeState.answered) {
            const revealChars = clozeState.hintStep === 1 ? 1 : (clozeState.hintStep === 2 ? 1 : clozeState.hintStep - 1);
            const showIpaCue = clozeState.hintStep >= 2 && q.ipa;
            hintBoxHTML = `
                <div class="text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 px-3.5 py-2.5 rounded-xl flex flex-wrap items-center gap-2">
                    <span><i class="fa-regular fa-lightbulb text-amber-500 mr-1"></i>Gợi ý:</span>
                    <span class="font-mono tracking-widest text-sm text-amber-900">${escapeHtml(global.ClozeEngine.buildTypingHint(q.answer, revealChars))}</span>
                    ${showIpaCue ? `<span class="px-2 py-0.5 rounded-md bg-white border border-amber-200 font-mono text-indigo-700">${escapeHtml(q.ipa)}</span>` : ''}
                </div>
            `;
        }

        let aiBoxHTML = '';
        if (clozeState.answered && (clozeState.aiExplain.loading || clozeState.aiExplain.text || clozeState.aiExplain.error)) {
            if (clozeState.aiExplain.loading) {
                aiBoxHTML = `
                    <div class="p-3 rounded-xl bg-indigo-50/80 border border-indigo-200 text-xs font-bold text-indigo-700 flex items-center gap-2">
                        <i class="fa-solid fa-spinner fa-spin"></i>
                        <span>Gemini AI đang phân tích ngữ cảnh và cách dùng...</span>
                    </div>
                `;
            } else if (clozeState.aiExplain.error) {
                aiBoxHTML = `
                    <div class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
                        <i class="fa-solid fa-circle-exclamation mr-1"></i>${escapeHtml(clozeState.aiExplain.error)}
                    </div>
                `;
            } else {
                aiBoxHTML = `
                    <div class="p-3.5 rounded-xl bg-white border border-indigo-200/90 text-xs sm:text-[13px] text-slate-700 leading-relaxed space-y-1.5 shadow-2xs">
                        <div class="flex items-center gap-1.5 text-[11px] font-extrabold text-indigo-700 uppercase tracking-wider">
                            <i class="fa-solid fa-wand-magic-sparkles"></i>
                            <span>Giải thích nhanh từ Gemini AI</span>
                        </div>
                        <div>${formatAiTextToHtml(clozeState.aiExplain.text)}</div>
                    </div>
                `;
            }
        }

        return `
            ${buildHeroBannerHTML()}

            <!-- Thanh điều khiển dịch VI + Tự đọc câu + Tiến độ -->
            <div class="bg-white rounded-3xl px-4 sm:px-5 py-3.5 border border-slate-200/90 shadow-2xs space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex flex-wrap items-center gap-1.5">
                        <button id="va-cloze-hide-vi-btn" type="button" onclick="window.vaClozeToggleHideVi()"
                            class="px-3 py-1.5 rounded-xl border text-xs font-extrabold transition-all cursor-pointer inline-flex items-center gap-1.5 ${clozeState.hideVi ? 'bg-violet-50 text-violet-700 border-violet-300' : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-indigo-300'}"
                            title="Bật/tắt dòng dịch tiếng Việt trước khi trả lời (ẩn dịch nhận thêm +2 XP)">
                            <i class="fa-solid ${clozeState.hideVi ? 'fa-eye-slash' : 'fa-eye'} text-[11px]"></i>
                            <span>${clozeState.hideVi ? 'Đang ẩn dịch VI (+2 XP)' : 'Đang hiện dịch VI'}</span>
                        </button>
                        <button type="button" onclick="window.vaClozeToggleAutoRead()"
                            class="px-3 py-1.5 rounded-xl border text-xs font-extrabold transition-all cursor-pointer inline-flex items-center gap-1.5 ${clozeState.autoRead ? 'bg-indigo-50 text-indigo-700 border-indigo-200' : 'bg-slate-50 text-slate-500 border-slate-200 hover:border-indigo-300'}"
                            title="Tự động đọc trọn câu tiếng Anh ngay sau khi trả lời">
                            <i class="fa-solid ${clozeState.autoRead ? 'fa-volume-high' : 'fa-volume-xmark'} text-[11px]"></i>
                            <span>Tự đọc câu</span>
                        </button>
                    </div>
                    <div class="flex items-center gap-2 text-xs font-extrabold">
                        <span class="px-2.5 py-1 rounded-xl bg-slate-100 text-slate-600">Câu ${clozeState.idx + 1}/${clozeState.questions.length}</span>
                        ${clozeState.combo >= 2 ? `<span class="px-2.5 py-1 rounded-xl bg-orange-100 text-orange-700">🔥 x${clozeState.combo}</span>` : ''}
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
                    <div class="flex flex-wrap items-center gap-1.5">
                        <span class="px-2.5 py-0.5 rounded-lg text-[11px] font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200">${escapeHtml(q.level)}</span>
                        <span class="px-2.5 py-0.5 rounded-lg text-[11px] font-bold bg-slate-100 text-slate-600">${escapeHtml(q.posLabel)}</span>
                        ${extraTag}
                    </div>
                    <div class="flex items-center gap-1.5">
                        <button type="button" onclick="window.vaClozeSpeakSentence(this, 0.95)"
                            class="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-600 text-indigo-700 hover:text-white text-xs font-bold transition-all cursor-pointer" title="Nghe cả câu">
                            <i class="fa-solid fa-volume-high mr-1"></i>Nghe câu
                        </button>
                        <button type="button" onclick="window.vaClozeSpeakSentence(this, 0.72)"
                            class="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-600 hover:text-indigo-700 text-xs font-bold transition-all cursor-pointer" title="Nghe chậm 0.75x">
                            0.75x
                        </button>
                    </div>
                </div>

                <div class="py-3.5 px-4 rounded-2xl bg-slate-50/80 border border-slate-200/70">
                    ${q.context ? `<p class="text-[11px] font-bold text-indigo-600 mb-1.5">${escapeHtml(q.context)}</p>` : ''}
                    <p class="text-lg sm:text-xl font-extrabold text-slate-900 leading-relaxed">${sentenceHTML}</p>
                    <div id="va-cloze-vi-wrap"
                         class="overflow-hidden transition-all duration-300 ease-out ${showViNow ? 'max-h-24 opacity-100 mt-2 translate-y-0' : 'max-h-0 opacity-0 mt-0 -translate-y-1'}">
                        <p class="text-xs sm:text-sm font-medium text-slate-500">“${escapeHtml(q.exampleVi)}”</p>
                    </div>
                </div>

                <!-- Khu vực Trả lời -->
                ${!isTypingLayout ? `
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
                                    onclick="window.vaClozePickOption(${i})"
                                    class="w-full text-left px-4 py-3.5 rounded-2xl border-2 text-sm sm:text-base font-extrabold flex items-center justify-between transition-all cursor-pointer ${cls}">
                                    <span>${escapeHtml(opt)}</span>
                                    <span class="w-6 h-6 rounded-lg bg-slate-100 text-slate-500 text-xs font-mono flex items-center justify-center shrink-0">${i + 1}</span>
                                </button>`;
                        }).join('')}
                    </div>
                ` : `
                    <div class="space-y-3">
                        ${isWordFormMode && !clozeState.answered ? `
                            <p class="text-xs font-semibold text-amber-800 bg-amber-50/80 border border-amber-200/80 px-3 py-2 rounded-xl">
                                <i class="fa-solid fa-spell-check text-amber-600 mr-1.5"></i>Chia đúng thì / số nhiều / dạng của từ <strong>(${escapeHtml(q.baseHint || q.word)})</strong> theo ngữ cảnh câu trên.
                            </p>
                        ` : ''}
                        ${hintBoxHTML}
                        <div class="flex flex-col sm:flex-row gap-2.5">
                            <input id="va-cloze-typing-input" type="text" autocomplete="off" autocapitalize="none" spellcheck="false"
                                ${clozeState.answered ? 'disabled' : ''}
                                value="${escapeHtml(clozeState.lastUserAnswer)}"
                                placeholder="${isWordFormMode ? 'Gõ dạng chia chuẩn của từ trong ngoặc...' : 'Nhập từ còn thiếu vào đây...'}"
                                class="flex-1 px-4 py-3 rounded-2xl border-2 border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none text-sm font-bold" />
                            ${!clozeState.answered ? `
                                <div class="flex gap-2">
                                    <button type="button" onclick="window.vaClozeHint()"
                                        class="px-3.5 py-3 rounded-2xl bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200 text-xs font-extrabold cursor-pointer whitespace-nowrap">
                                        <i class="fa-regular fa-lightbulb mr-1"></i>${clozeState.hintStep === 1 && q.ipa ? 'Xem IPA' : 'Gợi ý'}
                                    </button>
                                    <button type="button" onclick="window.vaClozeSubmitTyping()"
                                        class="px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold cursor-pointer whitespace-nowrap">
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
                            <button type="button" onclick="window.vaClozeSaveCurrentWord()"
                                class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-extrabold transition-all cursor-pointer ${alreadySaved ? 'bg-emerald-100 text-emerald-800 border-emerald-200' : 'bg-white hover:bg-indigo-50 text-indigo-700 border-indigo-200'}">
                                <i class="fa-solid ${alreadySaved ? 'fa-check' : 'fa-bookmark'}"></i>
                                <span>${alreadySaved ? 'Đã có trong SRS' : `Lưu "${escapeHtml(cleanTermForSave)}"`}</span>
                            </button>
                        </div>

                      ${(() => {
                            const cleanAns = String(q.answer || '').trim();
                            const isPvParticle = q.source === 'pv' && q.pvMode === 'particle';
                            const isInflected = !isPvParticle
                                && Boolean(cleanTermForSave)
                                && Boolean(cleanAns)
                                && cleanTermForSave.toLowerCase() !== cleanAns.toLowerCase();
                            const inflectedBtnCls = clozeState.lastCorrect
                                ? 'bg-emerald-100 hover:bg-emerald-200 text-emerald-800 border-emerald-300'
                                : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border-indigo-200';
                            return `
                                <div class="text-xs text-slate-700 flex flex-wrap items-center gap-2">
                                    ${isInflected ? '<span class="px-1.5 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-slate-600 text-[10px] font-bold uppercase tracking-wide">Từ gốc</span>' : ''}
                                    <span class="font-extrabold text-sm text-slate-900">${escapeHtml(q.word)}</span>
                                    ${q.ipa ? `<span class="text-slate-500 font-mono">${escapeHtml(q.ipa)}</span>` : ''}
                                    <button type="button" onclick="event.stopPropagation(); window.vaClozeSpeakCurrentWord(this)"
                                        class="inline-flex items-center justify-center w-7 h-7 rounded-full bg-indigo-100 hover:bg-indigo-200 text-indigo-700 transition-all cursor-pointer shrink-0"
                                        title="${isInflected ? `Nghe từ gốc &quot;${escapeHtml(cleanTermForSave)}&quot;` : 'Nghe phát âm từ'}">
                                        <i class="fa-solid fa-volume-high text-xs"></i>
                                    </button>
                                    ${isInflected ? `
                                        <span class="font-bold text-slate-400" aria-hidden="true">→</span>
                                        <button type="button" onclick="event.stopPropagation(); window.vaClozeSpeakText('${safeJs(cleanAns)}', this)"
                                            class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg border text-sm font-extrabold transition-all cursor-pointer ${inflectedBtnCls}"
                                            title="Nghe dạng chia trong câu &quot;${escapeHtml(cleanAns)}&quot;">
                                            <span>${escapeHtml(cleanAns)}</span>
                                            <i class="fa-solid fa-volume-high text-[10px] opacity-75"></i>
                                        </button>
                                    ` : ''}
                                    ${q.vi ? `<span>•</span><span>${escapeHtml(q.vi)}</span>` : ''}
                                </div>
                            `;
                        })()}

                        ${q.note || q.grammarHint || q.proTip ? `
                            <div class="px-3 py-2 rounded-xl bg-white/85 border border-slate-200/80 text-xs text-slate-700 leading-relaxed space-y-1">
                                ${q.grammarHint ? `<p><strong class="text-indigo-700">Ngữ pháp:</strong> ${escapeHtml(q.grammarHint)}</p>` : ''}
                                ${q.note ? `<p><strong class="text-indigo-700">Lưu ý:</strong> ${escapeHtml(q.note)}</p>` : ''}
                                ${q.proTip ? `<p><strong class="text-amber-700">Mẹo nhớ:</strong> ${escapeHtml(q.proTip)}</p>` : ''}
                            </div>
                        ` : ''}

                        ${aiBoxHTML}

                        <div class="pt-1 flex flex-wrap items-center justify-between gap-2">
                            <button type="button" onclick="window.vaClozeExplainAI()" ${clozeState.aiExplain.loading ? 'disabled' : ''}
                                class="px-3.5 py-2 rounded-xl bg-white hover:bg-violet-50 text-violet-700 border border-violet-200 disabled:opacity-50 text-xs font-extrabold transition-all cursor-pointer inline-flex items-center gap-1.5">
                                <i class="fa-solid ${clozeState.aiExplain.loading ? 'fa-spinner fa-spin' : 'fa-wand-magic-sparkles'}"></i>
                                <span>${clozeState.aiExplain.text ? 'Giải thích lại (AI)' : 'AI giải thích nhanh'}</span>
                            </button>
                            <button type="button" onclick="window.vaClozeNext()"
                                class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold transition-all cursor-pointer">
                                ${clozeState.idx + 1 >= clozeState.questions.length ? 'Xem kết quả' : 'Câu tiếp theo'} <i class="fa-solid fa-arrow-right ml-1"></i>
                            </button>
                        </div>
                    </div>
                ` : ''}
            </div>
        `;
    }

    // ==================== RENDER: MÀN HÌNH KẾT THÚC (2 MỤC ĐÚNG / SAI) ====================
    function buildSummaryRowHTML(item, isWrong) {
        const cleanTerm = getCleanTerm(item);
        const saved = isWordSavedInBank(cleanTerm);
        const accentCls = isWrong
            ? 'bg-rose-50/45 border-rose-200/80'
            : 'bg-emerald-50/40 border-emerald-200/80';
        const wordColor = isWrong ? 'text-rose-700' : 'text-emerald-700';

        return `
            <div class="p-3 sm:p-3.5 rounded-2xl border ${accentCls} text-xs space-y-1.5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex flex-wrap items-center gap-1.5 min-w-0">
                        <span class="font-extrabold text-sm ${wordColor}">${escapeHtml(item.answer)}</span>
                        ${item.word && item.word.toLowerCase() !== item.answer.toLowerCase()
                            ? `<span class="text-[11px] font-semibold text-slate-400">(${escapeHtml(item.word)})</span>`
                            : ''}
                        ${item.vi ? `<span class="text-slate-600 font-medium">— ${escapeHtml(item.vi)}</span>` : ''}
                        <span class="px-1.5 py-0.5 rounded-md bg-white border border-slate-200 text-[10px] font-bold text-slate-500">${escapeHtml(item.level)}</span>
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0">
                        <button type="button" onclick="window.vaClozeSpeakText('${safeJs(item.fullSentence)}', this)"
                            class="w-7 h-7 rounded-lg bg-white hover:bg-indigo-50 text-indigo-600 border border-slate-200 flex items-center justify-center cursor-pointer transition-all"
                            title="Nghe lại câu này">
                            <i class="fa-solid fa-volume-high text-[11px]"></i>
                        </button>
                        <button type="button" onclick="window.vaClozeSaveSummaryItem('${safeJs(item.id)}')"
                            class="px-2.5 py-1 rounded-lg border text-[11px] font-extrabold transition-all cursor-pointer inline-flex items-center gap-1 ${saved ? 'bg-emerald-100 text-emerald-800 border-emerald-200' : 'bg-white hover:bg-indigo-50 text-indigo-700 border-indigo-200'}"
                            title="${saved ? 'Từ này đã có trong Sổ tay SRS' : 'Lưu từ này vào Sổ tay SRS'}">
                            <i class="fa-solid ${saved ? 'fa-check' : 'fa-bookmark'} text-[10px]"></i>
                            <span>${saved ? 'Đã lưu' : 'Lưu SRS'}</span>
                        </button>
                    </div>
                </div>
                <p class="font-bold text-slate-800 leading-snug">${escapeHtml(item.fullSentence)}</p>
                <p class="text-slate-500 leading-snug">${escapeHtml(item.exampleVi)}</p>
                ${isWrong && item.userWrongAnswer ? `
                    <p class="text-[11px] font-semibold text-rose-600">
                        Bạn đã chọn/gõ: <span class="line-through font-bold">${escapeHtml(item.userWrongAnswer)}</span>
                    </p>
                ` : ''}
            </div>
        `;
    }

    function renderFinishedScreenHTML() {
        const total = clozeState.questions.length || 1;
        const acc = Math.round((clozeState.correctCount / total) * 100);
        const activeMeta = SOURCE_META.find(s => s.key === clozeState.source) || SOURCE_META[0];
        const activeMode = MODE_META.find(m => m.key === clozeState.mode) || MODE_META[0];

        const wrongSectionHTML = `
            <div class="text-left space-y-2.5 pt-3 border-t border-slate-100">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="inline-flex items-center gap-2">
                        <span class="w-6 h-6 rounded-lg bg-rose-100 text-rose-600 inline-flex items-center justify-center text-xs">
                            <i class="fa-solid fa-xmark"></i>
                        </span>
                        <span class="text-xs font-extrabold uppercase tracking-wider text-rose-700">
                            Câu làm sai (${clozeState.wrongList.length})
                        </span>
                    </div>
                    ${clozeState.wrongList.length > 0 ? `
                        <button type="button" onclick="window.vaClozeSaveAllWrong()"
                            class="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-extrabold transition-all cursor-pointer">
                            <i class="fa-solid fa-bookmark mr-1"></i>Lưu tất cả từ sai vào SRS
                        </button>
                    ` : ''}
                </div>
                ${clozeState.wrongList.length > 0 ? `
                    <div class="space-y-2 max-h-72 overflow-y-auto pr-1">
                        ${clozeState.wrongList.map(item => buildSummaryRowHTML(item, true)).join('')}
                    </div>
                ` : `
                    <p class="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-3.5 py-2.5 rounded-2xl">
                        🎉 Tuyệt đối không sai câu nào trong lượt này!
                    </p>
                `}
            </div>
        `;

        const correctSectionHTML = `
            <div class="text-left space-y-2.5 pt-3 border-t border-slate-100">
                <div class="inline-flex items-center gap-2">
                    <span class="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-600 inline-flex items-center justify-center text-xs">
                        <i class="fa-solid fa-check"></i>
                    </span>
                    <span class="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                        Câu làm đúng (${clozeState.correctList.length})
                    </span>
                </div>
                ${clozeState.correctList.length > 0 ? `
                    <div class="space-y-2 max-h-72 overflow-y-auto pr-1">
                        ${clozeState.correctList.map(item => buildSummaryRowHTML(item, false)).join('')}
                    </div>
                ` : `
                    <p class="text-xs font-medium text-slate-500 bg-slate-50 border border-slate-200/80 px-3.5 py-2.5 rounded-2xl">
                        Chưa có câu đúng trong lượt này — thử ôn lại các câu sai ngay nhé!
                    </p>
                `}
            </div>
        `;

        return `
            ${buildHeroBannerHTML()}

            <div class="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm text-center space-y-5">
                <div class="w-16 h-16 mx-auto rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center text-3xl">
                    <i class="fa-solid fa-trophy"></i>
                </div>
                <div>
                    <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900">Hoàn thành lượt Điền từ!</h3>
                    <p class="text-xs sm:text-sm text-slate-500 mt-1">
                        Bạn vừa luyện ${total} câu ngữ cảnh từ nguồn <strong>${escapeHtml(activeMeta.label)}</strong> • ${escapeHtml(activeMode.label)}
                    </p>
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

                <div class="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                    ${clozeState.wrongList.length > 0 ? `
                        <button type="button" onclick="window.vaClozeRetryWrong()"
                            class="px-4 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-extrabold transition-all cursor-pointer">
                            <i class="fa-solid fa-rotate-left mr-1.5"></i>Ôn lại ${clozeState.wrongList.length} câu sai
                        </button>` : ''}
                    <button type="button" onclick="window.vaClozeRestart()"
                        class="px-5 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold transition-all cursor-pointer">
                        <i class="fa-solid fa-play mr-1.5"></i>Luyện lượt mới (${SESSION_SIZE} câu)
                    </button>
                    <button type="button" onclick="window.vaClozeStop()"
                        class="px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 text-xs sm:text-sm font-extrabold transition-all cursor-pointer">
                        <i class="fa-solid fa-sliders mr-1.5"></i>Đổi bộ lọc
                    </button>
                </div>

                ${wrongSectionHTML}
                ${correctSectionHTML}
            </div>
        `;
    }

    // ==================== ĐIỀU PHỐI RENDER CHÍNH ====================
    function renderClozeView() {
        const container = ensureClozeViewContainer();
        if (!container) return;

        if (clozeState.phase === 'playing') {
            container.innerHTML = renderPlayingScreenHTML();
            const isTypingLayout = clozeState.mode === 'typing' || clozeState.mode === 'wordform';
            if (isTypingLayout && !clozeState.answered) {
                const input = document.getElementById('va-cloze-typing-input');
                if (input) input.focus();
            }
        } else if (clozeState.phase === 'finished') {
            container.innerHTML = renderFinishedScreenHTML();
        } else {
            container.innerHTML = renderSetupScreenHTML();
        }
    }

    // ==================== GẮN HÀM PUBLIC VÀO WINDOW ====================
    loadPrefs();

    global.onEnterClozeTab = function () {
        ensureClozeViewContainer();
        renderClozeView();
    };
    global.vaClozeGoHome = goHomeView;
    global.vaClozeStart = function () { startNewSession(); };
    global.vaClozeStop = stopToSetup;

    global.vaClozeSetSource = function (src) {
        if (!SOURCE_META.some(s => s.key === src) || clozeState.source === src) return;
        clozeState.source = src;
        clozeState.level = 'ALL';
        clozeState.pos = 'ALL';
        clozeState.warmupFilter = 'ALL';
        clozeState.stageId = 'ALL';
        renderClozeView();
    };
    global.vaClozeSetMode = function (mode) {
        const allowed = ['quiz', 'typing', 'wordform'];
        const nextMode = allowed.includes(mode) ? mode : 'quiz';
        if (clozeState.mode === nextMode) return;
        clozeState.mode = nextMode;
        renderClozeView();
    };
    global.vaClozeSetLevel = function (lv) {
        clozeState.level = lv;
        renderClozeView();
    };
    global.vaClozeSetPos = function (pos) {
        clozeState.pos = pos || 'ALL';
        renderClozeView();
    };
    global.vaClozeSetPvMode = function (pvMode) {
        clozeState.pvMode = pvMode === 'full' ? 'full' : 'particle';
        renderClozeView();
    };
    global.vaClozeSetWarmupFilter = function (val) {
        clozeState.warmupFilter = val || 'ALL';
        renderClozeView();
    };
    global.vaClozeSetStage = function (stageId) {
        clozeState.stageId = stageId || 'ALL';
        renderClozeView();
    };

    // Chuyển động mượt trực tiếp trên DOM khi bấm nút Ẩn/Hiện dịch VI (không giật trang)
    global.vaClozeToggleHideVi = function () {
        clozeState.hideVi = !clozeState.hideVi;

        const btn = document.getElementById('va-cloze-hide-vi-btn');
        if (btn) {
            btn.className = `px-3 py-1.5 rounded-xl border text-xs font-extrabold transition-all cursor-pointer inline-flex items-center gap-1.5 ${clozeState.hideVi ? 'bg-violet-50 text-violet-700 border-violet-300' : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-indigo-300'}`;
            btn.innerHTML = `<i class="fa-solid ${clozeState.hideVi ? 'fa-eye-slash' : 'fa-eye'} text-[11px]"></i><span>${clozeState.hideVi ? 'Đang ẩn dịch VI (+2 XP)' : 'Đang hiện dịch VI'}</span>`;
        }

        const viWrap = document.getElementById('va-cloze-vi-wrap');
        if (viWrap && !clozeState.answered) {
            const showViNow = !clozeState.hideVi;
            viWrap.className = `overflow-hidden transition-all duration-300 ease-out ${showViNow ? 'max-h-24 opacity-100 mt-2 translate-y-0' : 'max-h-0 opacity-0 mt-0 -translate-y-1'}`;
        }
    };

    global.vaClozeToggleAutoRead = function () {
        clozeState.autoRead = !clozeState.autoRead;
        savePrefs();
        renderClozeView();
    };
    global.vaClozePickOption = function (optIdx) {
        const q = clozeState.questions[clozeState.idx];
        const opt = q?.options?.[Number(optIdx)];
        if (opt !== undefined) submitAnswer(opt);
    };
    global.vaClozeSubmitTyping = function () {
        const input = document.getElementById('va-cloze-typing-input');
        if (!input || !input.value.trim()) return;
        submitAnswer(input.value);
    };
    global.vaClozeHint = function () {
        const q = clozeState.questions[clozeState.idx];
        if (!q || clozeState.answered) return;
        clozeState.hintStep = Math.min((q.answer || '').length + 1, clozeState.hintStep + 1);
        renderClozeView();
    };
    global.vaClozeSpeakSentence = function (btnEl = null, rate = 0.95) {
        const q = clozeState.questions[clozeState.idx];
        if (q?.fullSentence) speakPhrase(q.fullSentence, btnEl, rate);
    };
    global.vaClozeSpeakCurrentWord = function (btnEl = null) {
        const q = clozeState.questions[clozeState.idx];
        const word = getCleanTerm(q);
        if (word) speakPhrase(word, btnEl, 0.92);
    };
    global.vaClozeSpeakText = function (text, btnEl = null) {
        if (text) speakPhrase(text, btnEl, 0.94);
    };
    global.vaClozeSaveCurrentWord = saveCurrentWordToSrs;
    global.vaClozeSaveSummaryItem = saveSummaryItemById;
    global.vaClozeSaveAllWrong = saveAllWrongToSrs;
    global.vaClozeExplainAI = explainCurrentWithAI;
    global.vaClozeNext = nextClozeQuestion;
    global.vaClozeRestart = function () { startNewSession(); };
    global.vaClozeRetryWrong = function () { startNewSession([...clozeState.wrongList]); };

    // Phím tắt 1–4 (trắc nghiệm) và Enter (kiểm tra / câu tiếp) khi đang làm bài
    document.addEventListener('keydown', (e) => {
        const view = document.getElementById('view-cloze');
        if (!view || view.classList.contains('hidden') || clozeState.phase !== 'playing') return;

        const isTypingLayout = clozeState.mode === 'typing' || clozeState.mode === 'wordform';

        if (e.key === 'Enter') {
            if (clozeState.answered) {
                e.preventDefault();
                nextClozeQuestion();
            } else if (isTypingLayout) {
                e.preventDefault();
                global.vaClozeSubmitTyping();
            }
        } else if (!clozeState.answered && clozeState.mode === 'quiz' && ['1', '2', '3', '4'].includes(e.key)) {
            const idx = Number(e.key) - 1;
            const q = clozeState.questions[clozeState.idx];
            if (q?.options?.[idx]) {
                e.preventDefault();
                submitAnswer(q.options[idx]);
            }
        }
    });
})(window);