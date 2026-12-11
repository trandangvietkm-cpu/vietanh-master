/**
 * PURE LOGIC ENGINE: COLLOCATIONS & CỤM PHẢN XẠ (js/expressions_engine.js)
 * - Không phụ thuộc DOM -> Khi chuyển sang Next.js chỉ cần copy sang src/lib/expressionsEngine.ts
 * - Chức năng: lọc/tìm kiếm, thống kê tiến độ, tạo bài luyện bẫy sai 10 câu (Quick Fix),
 *   chấm điểm, lưu tiến độ và đồng bộ 1 chạm sang Sổ tay Từ vựng (va_vocab_bank / SRS).
 */
(function (root, factory) {
    if (typeof module === 'object' && module.exports) {
        module.exports = factory(root);
    } else {
        root.VA_EXPRESSIONS_ENGINE = factory(root);
    }
}(typeof globalThis !== 'undefined' ? globalThis : this, function (global) {
    const PROGRESS_KEY = 'va_expressions_progress_v1';
    const VOCAB_BANK_KEY = 'va_vocab_bank';

    function getDefaultStorage() {
        try {
            if (global && global.localStorage) return global.localStorage;
        } catch (_) {}
        const mem = {};
        return {
            getItem: (k) => (k in mem ? mem[k] : null),
            setItem: (k, v) => { mem[k] = String(v); }
        };
    }

    function createEmptyProgress() {
        return {
            masteredIds: [],
            quizAttempts: 0,
            quizBestPct: 0,
            totalCorrect: 0,
            totalAnswered: 0,
            updatedAt: 0
        };
    }

    function loadProgress(storage = getDefaultStorage()) {
        try {
            const raw = JSON.parse(storage.getItem(PROGRESS_KEY) || 'null');
            if (!raw || typeof raw !== 'object') return createEmptyProgress();
            return {
                masteredIds: Array.isArray(raw.masteredIds) ? Array.from(new Set(raw.masteredIds)) : [],
                quizAttempts: Number(raw.quizAttempts) || 0,
                quizBestPct: Number(raw.quizBestPct) || 0,
                totalCorrect: Number(raw.totalCorrect) || 0,
                totalAnswered: Number(raw.totalAnswered) || 0,
                updatedAt: Number(raw.updatedAt) || 0
            };
        } catch (_) {
            return createEmptyProgress();
        }
    }

    function saveProgress(progress, storage = getDefaultStorage()) {
        const payload = {
            ...createEmptyProgress(),
            ...progress,
            masteredIds: Array.from(new Set(progress.masteredIds || [])),
            updatedAt: Date.now()
        };
        try {
            storage.setItem(PROGRESS_KEY, JSON.stringify(payload));
        } catch (_) {}
        return payload;
    }

    function getBundle() {
        if (global && global.VA_EXPRESSIONS_BUNDLE) {
            return global.VA_EXPRESSIONS_BUNDLE;
        }
        return {
            version: 1,
            targets: { collocation: 300, chunk: 100 },
            groups: [],
            items: []
        };
    }

    function getAllItems(bundle = getBundle()) {
        return Array.isArray(bundle.items) ? bundle.items : [];
    }

    function getGroups(kind = null, bundle = getBundle()) {
        const groups = Array.isArray(bundle.groups) ? bundle.groups : [];
        const items = getAllItems(bundle);
        return groups
            .filter((g) => !kind || g.kind === kind)
            .map((g) => {
                const count = items.filter((it) => it.group === g.id).length;
                return { ...g, loadedCount: count };
            });
    }

    function getByKind(kind, bundle = getBundle()) {
        return getAllItems(bundle).filter((it) => it.kind === kind);
    }

    function getStats(bundle = getBundle(), progress = loadProgress()) {
        const items = getAllItems(bundle);
        const masteredSet = new Set(progress.masteredIds || []);
        const colItems = items.filter((i) => i.kind === 'collocation');
        const chkItems = items.filter((i) => i.kind === 'chunk');

        return {
            collocation: {
                target: (bundle.targets && bundle.targets.collocation) || 300,
                loaded: colItems.length,
                mastered: colItems.filter((i) => masteredSet.has(i.id)).length,
                audioReady: colItems.filter((i) => i.audioReady).length
            },
            chunk: {
                target: (bundle.targets && bundle.targets.chunk) || 100,
                loaded: chkItems.length,
                mastered: chkItems.filter((i) => masteredSet.has(i.id)).length,
                audioReady: chkItems.filter((i) => i.audioReady).length
            }
        };
    }

    function normalizeText(str) {
        return String(str || '')
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .trim();
    }

    function filterItems(items, opts = {}, progress = loadProgress()) {
        const {
            group = 'all',
            level = 'all',
            status = 'all', // 'all' | 'unmastered' | 'mastered'
            query = ''
        } = opts;

        const masteredSet = new Set(progress.masteredIds || []);
        const q = normalizeText(query);

        return (items || []).filter((item) => {
            if (group && group !== 'all' && item.group !== group) return false;
            if (level && level !== 'all' && String(item.level).toUpperCase() !== String(level).toUpperCase()) return false;
            if (status === 'mastered' && !masteredSet.has(item.id)) return false;
            if (status === 'unmastered' && masteredSet.has(item.id)) return false;
            if (q) {
                const hay = normalizeText([
                    item.phrase,
                    item.vi,
                    item.wrongWay,
                    item.tipVi,
                    item.situation,
                    item.exampleEn,
                    item.exampleVi
                ].join(' '));
                if (!hay.includes(q)) return false;
            }
            return true;
        });
    }

    function toggleMastered(itemId, storage = getDefaultStorage()) {
        const progress = loadProgress(storage);
        const set = new Set(progress.masteredIds);
        let mastered = false;
        if (set.has(itemId)) {
            set.delete(itemId);
            mastered = false;
        } else {
            set.add(itemId);
            mastered = true;
        }
        progress.masteredIds = Array.from(set);
        saveProgress(progress, storage);
        return { mastered, progress };
    }

    function shuffleArray(arr) {
        const copy = arr.slice();
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = copy[i];
            copy[i] = copy[j];
            copy[j] = tmp;
        }
        return copy;
    }

    /**
     * Tạo bộ đề Quick Fix (mặc định 10 câu) — ưu tiên cụm chưa thuộc trước.
     */
    function createQuickFixSession(items, count = 10, progress = loadProgress()) {
        const drillable = (items || []).filter((it) => {
            return it && it.drillBlank && Array.isArray(it.drillChoices) && it.drillChoices.length >= 2 && it.drillAnswer;
        });
        if (!drillable.length) return null;

        const masteredSet = new Set(progress.masteredIds || []);
        const unmastered = shuffleArray(drillable.filter((i) => !masteredSet.has(i.id)));
        const mastered = shuffleArray(drillable.filter((i) => masteredSet.has(i.id)));
        const selected = [...unmastered, ...mastered].slice(0, Math.min(count, drillable.length));

        const questions = selected.map((item) => ({
            itemId: item.id,
            item,
            prompt: item.drillBlank,
            choices: shuffleArray(item.drillChoices),
            answer: item.drillAnswer,
            selectedChoice: null,
            isCorrect: null
        }));

        return {
            questions,
            currentIdx: 0,
            correctCount: 0,
            finished: false
        };
    }

    function answerQuickFixQuestion(session, choice, storage = getDefaultStorage()) {
        if (!session || session.finished) return null;
        const q = session.questions[session.currentIdx];
        if (!q || q.selectedChoice !== null) return null;

        const isCorrect = String(choice).trim().toLowerCase() === String(q.answer).trim().toLowerCase();
        q.selectedChoice = choice;
        q.isCorrect = isCorrect;
        if (isCorrect) {
            session.correctCount += 1;
        }

        const progress = loadProgress(storage);
        progress.totalAnswered += 1;
        if (isCorrect) {
            progress.totalCorrect += 1;
            if (!progress.masteredIds.includes(q.itemId)) {
                progress.masteredIds.push(q.itemId);
            }
        }
        saveProgress(progress, storage);

        return { isCorrect, question: q, progress };
    }

    function advanceQuickFixSession(session, storage = getDefaultStorage()) {
        if (!session) return null;
        if (session.currentIdx < session.questions.length - 1) {
            session.currentIdx += 1;
            return { finished: false, session };
        }
        session.finished = true;
        const pct = Math.round((session.correctCount / Math.max(1, session.questions.length)) * 100);
        const progress = loadProgress(storage);
        progress.quizAttempts += 1;
        if (pct > progress.quizBestPct) progress.quizBestPct = pct;
        saveProgress(progress, storage);
        return { finished: true, pct, session, progress };
    }

    // --- LIÊN THÔNG SỔ TAY TỪ VỰNG (va_vocab_bank / SRS — 1 CỬA CHUẨN HÓA) ---
    function isUsingBrowserStorage(storage) {
        try {
            return Boolean(global && global.localStorage && storage === global.localStorage);
        } catch (_) {
            return false;
        }
    }

    function isInVocabBank(phrase, storage = getDefaultStorage()) {
        if (isUsingBrowserStorage(storage) && global.VA_STORAGE && global.VA_STORAGE.vocab && typeof global.VA_STORAGE.vocab.has === 'function') {
            return global.VA_STORAGE.vocab.has(phrase);
        }
        const key = String(phrase || '').trim().toLowerCase();
        if (!key) return false;
        try {
            const bank = JSON.parse(storage.getItem(VOCAB_BANK_KEY) || '[]');
            if (!Array.isArray(bank)) return false;
            return bank.some((v) => String(v && v.en || '').trim().toLowerCase() === key);
        } catch (_) {
            return false;
        }
    }

    function saveItemToVocabBank(item, storage = getDefaultStorage()) {
        if (!item || !item.phrase) return { added: false, reason: 'invalid' };

        const noteParts = [];
        if (item.kind === 'collocation') {
            noteParts.push('Collocation');
            if (item.wrongWay) noteParts.push(`Tránh nhầm: ${item.wrongWay}`);
            if (item.tipVi) noteParts.push(item.tipVi);
        } else {
            noteParts.push('Cụm phản xạ');
            if (item.register) noteParts.push(item.register);
            if (item.situation) noteParts.push(item.situation);
        }

        const entry = {
            id: 'expr_v_' + item.id + '_' + Date.now(),
            en: item.phrase,
            vi: item.vi || '',
            ipa: item.ipa || '',
            pos: item.kind === 'collocation' ? 'col' : 'phr',
            emoji: item.kind === 'collocation' ? '⚖️' : '💬',
            level: item.level || 'A2',
            topic: item.kind === 'collocation' ? '300 Collocations' : '100 Cụm phản xạ',
            exampleEn: item.exampleEn || '',
            exampleVi: item.exampleVi || '',
            note: noteParts.join(' • '),
            source: 'expressions_hub',
            reviewStage: 0,
            nextReviewDue: new Date().toISOString(),
            addedAt: new Date().toISOString()
        };

        // Ưu tiên đi qua cổng lưu 1 cửa VA_STORAGE.vocab.saveNormalized khi chạy trên trình duyệt
        if (isUsingBrowserStorage(storage) && global.VA_STORAGE && global.VA_STORAGE.vocab && typeof global.VA_STORAGE.vocab.saveNormalized === 'function') {
            const res = global.VA_STORAGE.vocab.saveNormalized(entry, { xp: 2, syncUI: true });
            return {
                added: Boolean(res.added),
                merged: Boolean(res.merged),
                reason: res.reason,
                entry: res.card || entry
            };
        }

        // Dự phòng thuần storage cho môi trường kiểm thử / Node.js
        try {
            let bank = JSON.parse(storage.getItem(VOCAB_BANK_KEY) || '[]');
            if (!Array.isArray(bank)) bank = [];
            const key = String(item.phrase).trim().toLowerCase();
            if (bank.some((v) => String(v && v.en || '').trim().toLowerCase() === key)) {
                return { added: false, reason: 'exists' };
            }
            bank.unshift(entry);
            storage.setItem(VOCAB_BANK_KEY, JSON.stringify(bank));
            return { added: true, entry };
        } catch (_) {
            return { added: false, reason: 'storage_error' };
        }
    }

    function getAiHistorySummary(storage = getDefaultStorage()) {
        try {
            const raw = JSON.parse(storage.getItem('va_natural_expr_v1') || 'null');
            const list = raw && Array.isArray(raw.history) ? raw.history : [];
            return {
                total: list.length,
                saved: list.filter((x) => x && x.saved).length
            };
        } catch (_) {
            return { total: 0, saved: 0 };
        }
    }

    return {
        PROGRESS_KEY,
        getBundle,
        getAllItems,
        getGroups,
        getByKind,
        getStats,
        filterItems,
        loadProgress,
        saveProgress,
        toggleMastered,
        createQuickFixSession,
        answerQuickFixQuestion,
        advanceQuickFixSession,
        isInVocabBank,
        saveItemToVocabBank,
        getAiHistorySummary
    };
}));
