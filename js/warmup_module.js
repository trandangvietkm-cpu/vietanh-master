/**
 * MODULE: 100 NGÀY LÀM CHỦ 1000 TỪ CỐT LÕI (js/warmup_module.js)
 * - Trang riêng độc lập: #view-warmup (Menu: "1000 từ cốt lõi")
 * - Thanh lối tắt nhỏ gọn trên Trang chủ: #va-home-warmup-slot
 * - Tab Học tách rõ 2 nhóm: 10 từ vựng cốt lõi & 2 Phrasal Verbs
 * - Tab Nghe chép 12 câu/ngày (dùng MP3 sẵn có + evaluateDictationStrict)
 * - Tab Đặt câu tích hợp "AI Chấm câu" lưu vĩnh viễn vào localStorage + nút Áp dụng câu chuẩn & Sang từ tiếp theo
 * - Lộ trình: Khởi động 7 ngày đầu (84 mục) — Mở khóa trọn bộ 100 ngày (1000 từ + 200 Phrasal Verbs)
 * - Lưu ý kiến trúc (Hướng 1): Giao diện khóa đúng 7 ngày đầu khi IS_PRO_USER = false,
 *   nhưng KHÔNG sửa mảng window.VA_WARMUP_PACKS để SRS vẫn tận dụng ngữ cảnh Ngày 8–100 chạy ngầm.
 */
(function (global) {
    const STORAGE_KEY = 'va_warmup_progress_v1';
    const FREE_DAYS_LIMIT = 7;
    const TOTAL_ROADMAP_DAYS = 100;
    const DAYS_PER_WEEK = 7;
    const TOTAL_WEEKS = Math.ceil(TOTAL_ROADMAP_DAYS / DAYS_PER_WEEK); // 15 tuần
    const IS_PRO_USER = true; // Bản Beta / Tặng cộng đồng: mở toàn bộ 100 ngày miễn phí

    let progress = {
        activeDay: 1,
        completedDays: [],        // [1, 2, ...]
        checkedItems: {},         // { "1": ["w:morning", "pv:pv_wake_up", ...] }
        customSentences: {},      // { "morning": "I drink tea every morning." }
        aiFeedbackMap: {},        // { "morning": { sentence, isCorrect, usedTargetWord, score, corrected, naturalSuggestion, explanationVi } }
        dictationDone: {},         // { "warmup_day_01_1": true, ... }
        speechBestScores: {}      // { "warmup_day_01_1": 92, ... }
    };

    let pageState = {
        tab: 'learn',             // 'learn' | 'review' | 'dictation' | 'sentence'
        selectedSentenceTerm: '',
        openReviewDay: null,      // Accordion: mặc định mở ngày ôn gần nhất
        isGrading: false,
        dictationIndex: 0,
        dictationSpeed: 0.85,
        dictationInput: '',
        dictationResult: null,
        dictationRevealed: [],
        dictationShowPeek: false
    };

   const DEV_PREVIEW_KEY = '__dev_warmup_preview';

    function wuStoreGet(key, fallback = '') {
        if (global.VA_STORAGE) return global.VA_STORAGE.getRaw(key, fallback);
        try { const v = localStorage.getItem(key); return v === null ? fallback : v; } catch (e) { return fallback; }
    }
    function wuStoreSet(key, val) {
        if (global.VA_STORAGE) { global.VA_STORAGE.setRaw(key, val); return; }
        try { localStorage.setItem(key, String(val)); } catch (e) {}
    }
    function wuStoreRemove(key) {
        if (global.VA_STORAGE) { global.VA_STORAGE.remove(key); return; }
        try { localStorage.removeItem(key); } catch (e) {}
    }
    function wuStoreGetJSON(key, fallback) {
        if (global.VA_STORAGE) return global.VA_STORAGE.getJSON(key, fallback);
        try { const r = localStorage.getItem(key); return r ? JSON.parse(r) : fallback; } catch (e) { return fallback; }
    }
    function wuStoreSetJSON(key, val) {
        if (global.VA_STORAGE) { global.VA_STORAGE.setJSON(key, val); return; }
        try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
    }

    function isDevPreviewActive() {
        try {
            const params = new URLSearchParams(window.location.search || '');
            if (params.get('warmup_preview') === '1') return true;
            if (params.get('warmup_preview') === '0') return false;
            return wuStoreGet(DEV_PREVIEW_KEY, '') === '1';
        } catch (e) {
            return false;
        }
    }

    function isUnlockedAll() {
        return IS_PRO_USER || isDevPreviewActive();
    }

    function setDevPreview(enabled) {
        if (enabled) wuStoreSet(DEV_PREVIEW_KEY, '1');
        else wuStoreRemove(DEV_PREVIEW_KEY);
        loadProgress();
        renderAll();
        if (typeof global.showToast === 'function') {
            global.showToast(
                enabled
                    ? '🔓 Đã bật Chế độ Test tác giả (mở toàn bộ ngày đã có dữ liệu).'
                    : '🔒 Đã quay về chế độ người dùng thường (khóa 7 ngày đầu).',
                'info'
            );
        }
    }

    function isDayUnlocked(day) {
        const num = Number(day) || 1;
        return isUnlockedAll() || num <= FREE_DAYS_LIMIT;
    }

    function loadProgress() {
        try {
            const raw = wuStoreGetJSON(STORAGE_KEY, null);
            if (raw && typeof raw === 'object') {
                progress.activeDay = Number(raw.activeDay) || 1;
                progress.completedDays = Array.isArray(raw.completedDays) ? raw.completedDays : [];
                progress.checkedItems = (raw.checkedItems && typeof raw.checkedItems === 'object') ? raw.checkedItems : {};
                progress.customSentences = (raw.customSentences && typeof raw.customSentences === 'object') ? raw.customSentences : {};
                progress.aiFeedbackMap = (raw.aiFeedbackMap && typeof raw.aiFeedbackMap === 'object') ? raw.aiFeedbackMap : {};
                progress.dictationDone = (raw.dictationDone && typeof raw.dictationDone === 'object') ? raw.dictationDone : {};
                progress.speechBestScores = (raw.speechBestScores && typeof raw.speechBestScores === 'object') ? raw.speechBestScores : {};
            }
        } catch (e) {}

        if (!isDayUnlocked(progress.activeDay)) {
            progress.activeDay = FREE_DAYS_LIMIT;
        }
    }

    function resetDictationState(idx = 0) {
        pageState.dictationIndex = idx;
        pageState.dictationInput = '';
        pageState.dictationResult = null;
        pageState.dictationRevealed = [];
        pageState.dictationShowPeek = false;
    }

    function saveProgress() {
        try {
        wuStoreSetJSON(STORAGE_KEY, progress);
        } catch (e) {}
    }

    function esc(s) {
        return String(s || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function safeJsStr(s) {
        return String(s || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    }

    function getAllPacks() {
        return Array.isArray(global.VA_WARMUP_PACKS) ? global.VA_WARMUP_PACKS : [];
    }

    function getPacks() {
        const all = getAllPacks();
        if (isUnlockedAll()) return all;
        return all.filter(p => isDayUnlocked(p.day));
    }

    function getPackByDay(day) {
        const num = Number(day) || 1;
        const unlocked = getPacks();
        if (!isDayUnlocked(num)) return unlocked[0] || null;
        return unlocked.find(p => p.day === num) || unlocked[0] || null;
    }

    function isTrialCompleted() {
        if (isUnlockedAll()) return false;
        const unlocked = getPacks();
        if (unlocked.length < FREE_DAYS_LIMIT) return false;
        return unlocked.every(p => progress.completedDays.includes(p.day));
    }

    function resolvePhrasalVerbs(pvIds) {
        const all = Array.isArray(global.VA_PHRASAL_VERBS) ? global.VA_PHRASAL_VERBS : [];
        return (pvIds || []).map(id => all.find(pv => pv.id === id)).filter(Boolean);
    }

    function getDayItems(pack) {
        if (!pack) return [];
        const wordItems = (pack.words || []).map((w, idx) => ({
            key: `w:${w.term.toLowerCase()}`,
            audioId: `${pack.id}_${idx + 1}`,
            type: 'word',
            term: w.term,
            pos: w.pos || '',
            ipa: w.ipa || '',
            level: w.level || 'A1',
            vi: w.vi || '',
            example: w.example || '',
            exampleIpa: w.exampleIpa || '',
            exampleVi: w.exampleVi || '',
            note: ''
        }));

        const wordOffset = (pack.words || []).length;
        const pvItems = resolvePhrasalVerbs(pack.phrasalVerbIds).map((pv, idx) => ({
            key: `pv:${pv.id}`,
            audioId: `${pack.id}_${wordOffset + idx + 1}`,
            type: 'pv',
            id: pv.id,
            term: pv.term,
            pos: pv.pos || 'phr.v',
            ipa: pv.ipa || '',
            level: pv.level || 'A1',
            vi: pv.vi || '',
            example: pv.example || '',
            exampleIpa: pv.exampleIpa || '',
            exampleVi: pv.exampleVi || '',
            note: pv.note || ''
        }));

        return [...wordItems, ...pvItems];
    }

    function getCheckedSet(day) {
        const list = progress.checkedItems[String(day)];
        return new Set(Array.isArray(list) ? list : []);
    }

    function getTotalStats() {
        const packs = getPacks();
        let totalItems = 0;
        let checkedCount = 0;
        let completedDaysCount = 0;
        packs.forEach(p => {
            const items = getDayItems(p);
            const set = getCheckedSet(p.day);
            totalItems += items.length;
            checkedCount += items.filter(it => set.has(it.key)).length;
            if (progress.completedDays.includes(p.day)) {
                completedDaysCount += 1;
            }
        });
        return {
            availableDays: packs.length,
            completedDaysCount,
            checkedCount,
            totalItems
        };
    }

    function toggleItemChecked(day, itemKey) {
        const num = Number(day);
        if (!isDayUnlocked(num)) {
            showProUnlockInfo('locked_day');
            return;
        }
        const dKey = String(num);
        const pack = getPackByDay(num);
        if (!pack) return;
        const items = getDayItems(pack);
        const set = getCheckedSet(num);
        const wasTrialDone = isTrialCompleted();

        if (set.has(itemKey)) set.delete(itemKey);
        else set.add(itemKey);

        progress.checkedItems[dKey] = Array.from(set);

        const doneCount = items.filter(it => set.has(it.key)).length;
        const wasDone = progress.completedDays.includes(num);

        if (items.length > 0 && doneCount === items.length) {
            if (!wasDone) {
                progress.completedDays.push(num);
                progress.completedDays.sort((a, b) => a - b);
                if (typeof global.showToast === 'function' && !isTrialCompleted()) {
                    global.showToast(`🎉 Tuyệt vời! Bạn đã thuộc đủ ${items.length}/${items.length} mục và hoàn thành Ngày ${num}!`, 'success');
                }
            }
        } else if (wasDone) {
            progress.completedDays = progress.completedDays.filter(d => d !== num);
        }

        const isNowTrialDone = isTrialCompleted();
        saveProgress();
        renderAll();

        // Tự động bật Popup chúc mừng & mời nâng cấp ngay khi hoàn thành đủ 7/7 ngày dùng thử
        if (!wasTrialDone && isNowTrialDone) {
            setTimeout(() => showProUnlockInfo('completed_trial'), 320);
        }
    }

    function handleDayStatusClick(day) {
        const num = Number(day);
        if (!isDayUnlocked(num)) {
            showProUnlockInfo('locked_day');
            return;
        }
        const pack = getPackByDay(num);
        if (!pack) return;
        const items = getDayItems(pack);
        const checkedSet = getCheckedSet(num);
        const doneCount = items.filter(it => checkedSet.has(it.key)).length;

        if (doneCount < items.length) {
            if (pageState.tab !== 'learn') {
                pageState.tab = 'learn';
                renderWarmupPage();
            }
            if (typeof global.showToast === 'function') {
                global.showToast(`Hãy tích thuộc đủ ${items.length} mục bên dưới (hiện tại ${doneCount}/${items.length}) để tự động hoàn thành Ngày ${num}!`, 'info');
            }
            return;
        }

        const totalDays = getPacks().length;
        if (num < totalDays) {
            selectActiveDay(num + 1);
            if (typeof global.showToast === 'function') {
                global.showToast(`Chuyển sang Ngày ${num + 1}!`, 'success');
            }
        } else {
            showProUnlockInfo(isTrialCompleted() ? 'completed_trial' : 'locked_day');
        }
    }

    function scrollDayPills(dir) {
        const el = document.getElementById('va-wu-day-pills');
        if (!el) return;
        el.scrollBy({ left: dir * 220, behavior: 'smooth' });
    }
    function getWeekForDay(day) {
        const num = Math.max(1, Math.min(Number(day) || 1, TOTAL_ROADMAP_DAYS));
        return Math.ceil(num / DAYS_PER_WEEK);
    }

    function getWeekRange(weekNum) {
        const w = Math.max(1, Math.min(Number(weekNum) || 1, TOTAL_WEEKS));
        const startDay = (w - 1) * DAYS_PER_WEEK + 1;
        const endDay = Math.min(w * DAYS_PER_WEEK, TOTAL_ROADMAP_DAYS);
        return { week: w, startDay, endDay };
    }

    function isWeekUnlocked(weekNum) {
        const { startDay } = getWeekRange(weekNum);
        return isDayUnlocked(startDay);
    }

    function getPacksForWeek(weekNum) {
        const { startDay, endDay } = getWeekRange(weekNum);
        return getPacks().filter(p => p.day >= startDay && p.day <= endDay);
    }

    function getWeekCompletionStats(weekNum) {
        const { startDay, endDay } = getWeekRange(weekNum);
        const totalInWeek = endDay - startDay + 1;
        const unlockedPacks = getPacksForWeek(weekNum);
        const doneCount = unlockedPacks.filter(p => progress.completedDays.includes(p.day)).length;
        return {
            week: weekNum,
            startDay,
            endDay,
            totalInWeek,
            unlockedCount: unlockedPacks.length,
            doneCount,
            isComplete: unlockedPacks.length > 0 && doneCount === totalInWeek,
            isUnlocked: isWeekUnlocked(weekNum)
        };
    }

    function getNextSuggestedDay() {
        const unlocked = getPacks();
        if (unlocked.length === 0) return 1;
        const firstIncomplete = unlocked.find(p => !progress.completedDays.includes(p.day));
        return firstIncomplete ? firstIncomplete.day : unlocked[unlocked.length - 1].day;
    }

    function selectWeek(weekNum) {
        const w = Math.max(1, Math.min(Number(weekNum) || 1, TOTAL_WEEKS));
        if (!isWeekUnlocked(w)) {
            renderWarmupPage();
            showProUnlockInfo('locked_day');
            return;
        }
        const weekPacks = getPacksForWeek(w);
        if (weekPacks.length === 0) {
            if (typeof global.showToast === 'function') {
                global.showToast(`Tuần ${w} chưa có dữ liệu từ vựng.`, 'info');
            }
            return;
        }
        const targetPack = weekPacks.find(p => !progress.completedDays.includes(p.day)) || weekPacks[0];
        selectActiveDay(targetPack.day);
    }

    function stepWeek(dir) {
        const currentWeek = getWeekForDay(progress.activeDay);
        const nextWeek = currentWeek + (Number(dir) || 0);
        if (nextWeek < 1 || nextWeek > TOTAL_WEEKS) return;
        selectWeek(nextWeek);
    }

    function jumpToSuggestedDay() {
        const target = getNextSuggestedDay();
        selectActiveDay(target);
        if (typeof global.showToast === 'function') {
            global.showToast(`Đã chuyển về Ngày ${target} (Tuần ${getWeekForDay(target)})!`, 'info');
        }
    }

    function notifyUpcomingMiniStory(weekNum) {
        if (typeof global.showToast === 'function') {
            global.showToast(`📖 Chuyện ngắn Phản xạ Tuần ${weekNum} đang được biên soạn và sẽ mở sớm!`, 'info');
        }
    }

    function scrollActiveWeekChipIntoView() {
        const strip = document.getElementById('va-wu-week-strip');
        const activeBtn = strip ? strip.querySelector('[data-active-week="1"]') : null;
        if (!strip || !activeBtn) return;
        const targetLeft = activeBtn.offsetLeft - (strip.clientWidth / 2) + (activeBtn.clientWidth / 2);
        strip.scrollLeft = Math.max(0, targetLeft);
    }

    function completeDay(day) {
        const num = Number(day);
        if (!isDayUnlocked(num)) {
            showProUnlockInfo('locked_day');
            return;
        }
        const pack = getPackByDay(num);
        if (!pack) return;
        const wasTrialDone = isTrialCompleted();

        const allKeys = getDayItems(pack).map(it => it.key);
        progress.checkedItems[String(num)] = allKeys;

        if (!progress.completedDays.includes(num)) {
            progress.completedDays.push(num);
            progress.completedDays.sort((a, b) => a - b);
        }

        const totalDays = getPacks().length;
        if (num < totalDays) {
            progress.activeDay = num + 1;
            const nextPack = getPackByDay(progress.activeDay);
            pageState.tab = 'learn';
            pageState.openReviewDay = null;
            resetDictationState(0);
            pageState.selectedSentenceTerm = (nextPack && nextPack.words && nextPack.words[0]) ? nextPack.words[0].term : '';
        }

        const isNowTrialDone = isTrialCompleted();
        saveProgress();
        renderAll();

        if (!wasTrialDone && isNowTrialDone) {
            setTimeout(() => showProUnlockInfo('completed_trial'), 320);
        } else if (typeof global.showToast === 'function') {
            global.showToast(`🎉 Tuyệt vời! Bạn đã hoàn thành Ngày ${num}!`, 'success');
        }
    }

    function selectActiveDay(day) {
        const num = Number(day) || 1;
        if (!isDayUnlocked(num)) {
            showProUnlockInfo('locked_day');
            return;
        }
        const pack = getPackByDay(num);
        if (!pack) return;
        progress.activeDay = num;
        pageState.openReviewDay = null;
        resetDictationState(0);
        pageState.selectedSentenceTerm = (pack.words && pack.words[0]) ? pack.words[0].term : '';
        saveProgress();
        renderAll();
    }

    function setPageTab(tab) {
        pageState.tab = tab;
        renderWarmupPage();
    }

    function toggleReviewAccordion(reviewDay) {
        const num = Number(reviewDay);
        pageState.openReviewDay = (pageState.openReviewDay === num) ? -1 : num;
        renderWarmupPage();
    }

    function selectSentenceTerm(term) {
        pageState.selectedSentenceTerm = term;
        renderWarmupPage();
    }

    function saveCustomSentence(term) {
        const input = document.getElementById('va-wu-sentence-input');
        if (!input) return;
        const val = input.value.trim();
        if (!val) {
            if (typeof global.showToast === 'function') global.showToast('Hãy gõ 1 câu tiếng Anh trước khi lưu nhé!', 'warning');
            input.focus();
            return;
        }
        const key = term.toLowerCase();
     progress.customSentences[key] = val;
     if (progress.aiFeedbackMap[key] && progress.aiFeedbackMap[key].sentence !== val) {
         delete progress.aiFeedbackMap[key];
     }
        saveProgress();
        if (typeof global.showToast === 'function') global.showToast(`Đã lưu câu đặt với từ "${term}"!`, 'success');
        renderWarmupPage();
    }

    function syncWarmupSentenceToVocabSRS(item, verifiedSentenceEn, verifiedSentenceVi = '') {
        const term = String(item?.term || '').trim();
        const sentenceEn = String(verifiedSentenceEn || '').trim();
        const sentenceVi = String(verifiedSentenceVi || '').trim();
        if (!term || !sentenceEn) return { status: 'skipped', term };

        try {
            let bank = global.VA_STORAGE?.vocab
                ? global.VA_STORAGE.vocab.getAll()
                : (wuStoreGetJSON('va_vocab_bank', []) || []);
            if (!Array.isArray(bank)) bank = [];

            const existingIdx = bank.findIndex(
                v => String(v?.en || '').trim().toLowerCase() === term.toLowerCase()
            );

            let status = 'created';
            if (existingIdx !== -1) {
                const existing = bank[existingIdx];
                existing.userExampleEn = sentenceEn;
                existing.userExampleVi = sentenceVi || existing.userExampleVi || '';
                existing.userExampleVerified = true;
                if (!existing.ipa && item.ipa) existing.ipa = item.ipa;
                if (!existing.pos && item.pos) existing.pos = item.pos;
                if (!existing.exampleEn && item.example) existing.exampleEn = item.example;
                if (!existing.exampleVi && item.exampleVi) existing.exampleVi = item.exampleVi;
                status = 'updated';
            } else {
                const isPv = item.type === 'pv';
                const newEntry = {
                    id: 'wu_v_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
                    en: term,
                    vi: item.vi || '',
                    ipa: item.ipa || '',
                    pos: item.pos || (isPv ? 'phr.v' : ''),
                    emoji: isPv ? '🔥' : '📘',
                    imageUrl: '',
                    level: item.level || 'A1',
                    topic: '1000 từ cốt lõi',
                    exampleEn: item.example || '',
                    exampleVi: item.exampleVi || '',
                    userExampleEn: sentenceEn,
                    userExampleVi: sentenceVi,
                    userExampleVerified: true,
                    note: item.note
                        ? `${item.note} • Lưu tự động từ 1000 từ cốt lõi`
                        : 'Đặt câu đạt chuẩn từ 1000 từ cốt lõi',
                    source: 'warmup_1000',
                    starred: false,
                    mastered: false,
                    foreverMastered: false,
                    reviewStage: 0,
                    nextReviewDue: null,
                    addedAt: new Date().toISOString()
                };
                bank.unshift(newEntry);
                status = 'created';
            }

            if (global.VA_STORAGE?.vocab) global.VA_STORAGE.vocab.saveAll(bank);
            else wuStoreSetJSON('va_vocab_bank', bank);
            if (typeof global.updateNotebookBadge === 'function') global.updateNotebookBadge();
            if (typeof global.syncSrsVocabTabInReview === 'function') global.syncSrsVocabTabInReview();
            if (typeof global.updateSrsVocabBadges === 'function') global.updateSrsVocabBadges();

            return { status, term };
        } catch (e) {
            return { status: 'error', term };
        }
    }

    function applyCorrectedSentence(term) {
        const key = String(term || '').toLowerCase();
        const fb = progress.aiFeedbackMap[key];
        if (!fb || !fb.corrected) return;
        progress.customSentences[key] = fb.corrected;
        fb.sentence = fb.corrected;
        fb.isCorrect = true;

        const pack = getPackByDay(progress.activeDay);
        const item = getDayItems(pack).find(it => it.term.toLowerCase() === key) || { term };
        const syncRes = syncWarmupSentenceToVocabSRS(item, fb.corrected, fb.sentenceVi || '');
        if (syncRes.status === 'created' || syncRes.status === 'updated') {
            fb.srsSyncStatus = syncRes.status;
        }

        saveProgress();
        if (typeof global.showToast === 'function') {
            if (syncRes.status === 'created') {
                global.showToast(`✅ Đã áp dụng câu chuẩn & tự động lưu "${term}" vào Sổ tay → SRS (Hộp 1) & Podcast!`, 'success');
            } else if (syncRes.status === 'updated') {
                global.showToast(`✅ Đã áp dụng câu chuẩn & cập nhật câu vào thẻ "${term}" trong Sổ tay → SRS!`, 'success');
            } else {
                global.showToast('Đã áp dụng và lưu câu chuẩn!', 'success');
            }
        }
        renderWarmupPage();
    }

    function goToNextSentenceTerm(currentTerm) {
        const pack = getPackByDay(progress.activeDay);
        const items = getDayItems(pack);
        if (items.length === 0) return;
        const idx = items.findIndex(it => it.term.toLowerCase() === String(currentTerm || '').toLowerCase());
        const nextIdx = (idx >= 0 && idx + 1 < items.length) ? idx + 1 : 0;
        pageState.selectedSentenceTerm = items[nextIdx].term;
        renderWarmupPage();
        setTimeout(() => {
            const input = document.getElementById('va-wu-sentence-input');
            if (input) input.focus();
        }, 50);
    }

    // ==================== LOGIC TAB NGHE CHÉP (DICTATION) ====================
    function getDictationItems(pack) {
        return getDayItems(pack).filter(it => it && it.example);
    }

    function evaluateWarmupDictation(userText, targetSentence) {
        if (typeof global.evaluateDictationStrict === 'function') {
            return global.evaluateDictationStrict(userText, targetSentence);
        }
        const norm = (w) => String(w || '').toLowerCase().replace(/[^a-z0-9']/g, '');
        const targetTokens = String(targetSentence || '').trim().split(/\s+/).filter(Boolean).map(raw => ({ raw, norm: norm(raw) }));
        const userTokens = String(userText || '').trim().split(/\s+/).filter(Boolean).map(raw => ({ raw, norm: norm(raw) }));
        const matchedTargetIdx = new Set();
        targetTokens.forEach((t, i) => {
            if (userTokens[i] && userTokens[i].norm === t.norm) matchedTargetIdx.add(i);
        });
        const missingCount = targetTokens.length - matchedTargetIdx.size;
        const extraWrongCount = Math.max(0, userTokens.length - matchedTargetIdx.size);
        return {
            targetTokens,
            userTokens,
            matchedTargetIdx,
            extraWrongCount,
            missingCount,
            isPerfect: targetTokens.length > 0 && missingCount === 0 && extraWrongCount === 0
        };
    }

    function playWarmupDictationAudio(btnEl = null) {
        const pack = getPackByDay(progress.activeDay);
        const list = getDictationItems(pack);
        const item = list[pageState.dictationIndex];
        if (!item || typeof global.speakText !== 'function') return;
        global.speakText(item.example, btnEl, pageState.dictationSpeed, { audioId: item.audioId });
    }

    function selectDictationIndex(idx, autoPlay = true) {
        const pack = getPackByDay(progress.activeDay);
        const list = getDictationItems(pack);
        if (list.length === 0) return;
        const safeIdx = Math.max(0, Math.min(Number(idx) || 0, list.length - 1));
        resetDictationState(safeIdx);
        renderWarmupPage();
        setTimeout(() => {
            const input = document.getElementById('va-wu-dict-input');
            if (input) input.focus();
            if (autoPlay) playWarmupDictationAudio();
        }, 120);
    }

    function cycleWarmupDictationSpeed() {
        const speeds = [0.7, 0.85, 1.0];
        const idx = speeds.indexOf(pageState.dictationSpeed);
        pageState.dictationSpeed = speeds[(idx + 1) % speeds.length];
        renderWarmupPage();
        playWarmupDictationAudio();
    }

    function toggleWarmupDictationPeek() {
        const input = document.getElementById('va-wu-dict-input');
        if (input) pageState.dictationInput = input.value;
        pageState.dictationShowPeek = !pageState.dictationShowPeek;
        renderWarmupPage();
    }

    function checkWarmupDictation() {
        const pack = getPackByDay(progress.activeDay);
        const list = getDictationItems(pack);
        const item = list[pageState.dictationIndex];
        const input = document.getElementById('va-wu-dict-input');
        if (!item || !input) return;

        const userText = input.value.trim();
        pageState.dictationInput = input.value;
        if (!userText) {
            if (typeof global.showToast === 'function') global.showToast('Hãy nghe câu tiếng Anh và gõ lại trước khi kiểm tra nhé!', 'warning');
            input.focus();
            return;
        }

        const evalRes = evaluateWarmupDictation(userText, item.example);
        pageState.dictationResult = evalRes;

        if (evalRes.isPerfect) {
            progress.dictationDone[item.audioId] = true;
            pageState.dictationShowPeek = false;
            saveProgress();
        }
        renderWarmupPage();
    }

    function revealNextWarmupDictationHint() {
        const pack = getPackByDay(progress.activeDay);
        const list = getDictationItems(pack);
        const item = list[pageState.dictationIndex];
        const input = document.getElementById('va-wu-dict-input');
        if (!item) return;

        if (input) pageState.dictationInput = input.value;
        const evalRes = evaluateWarmupDictation(pageState.dictationInput, item.example);
        pageState.dictationResult = evalRes;

        let nextRevealIdx = -1;
        for (let i = 0; i < evalRes.targetTokens.length; i++) {
            if (!evalRes.matchedTargetIdx.has(i) && !pageState.dictationRevealed.includes(i)) {
                nextRevealIdx = i;
                break;
            }
        }

        if (nextRevealIdx !== -1) {
            pageState.dictationRevealed.push(nextRevealIdx);
            if (typeof global.speakText === 'function') {
                global.speakText(evalRes.targetTokens[nextRevealIdx].norm, null, 0.9, { forceTTS: true });
            }
            renderWarmupPage();
        } else if (typeof global.showToast === 'function') {
            global.showToast('Tất cả các từ đã được gợi ý — hãy gõ lại đầy đủ để hoàn thành câu nhé!', 'info');
        }
    }

    function handleWarmupDictationKeydown(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (pageState.dictationResult && pageState.dictationResult.isPerfect) {
                const pack = getPackByDay(progress.activeDay);
                const list = getDictationItems(pack);
                if (pageState.dictationIndex + 1 < list.length) {
                    selectDictationIndex(pageState.dictationIndex + 1, true);
                } else if (typeof global.showToast === 'function') {
                    global.showToast('🎉 Bạn đã hoàn thành câu cuối cùng của bài Nghe chép hôm nay!', 'success');
                }
            } else {
                checkWarmupDictation();
            }
        } else if (e.key === 'F1') {
            e.preventDefault();
            playWarmupDictationAudio();
        }
    }

   // ==================== AI CHẤM CÂU QUA CỔNG CHUNG VA_GEMINI ====================
    const WARMUP_GRADE_SCHEMA = {
        type: 'OBJECT',
        properties: {
            isCorrect: { type: 'BOOLEAN' },
            usedTargetWord: { type: 'BOOLEAN' },
            score: { type: 'NUMBER' },
            corrected: { type: 'STRING' },
            sentenceVi: { type: 'STRING' },
            naturalSuggestion: { type: 'STRING' },
            explanationVi: { type: 'STRING' }
        },
        required: ['isCorrect', 'usedTargetWord', 'score', 'corrected', 'sentenceVi', 'naturalSuggestion', 'explanationVi']
    };

    function openGeminiSettingsShortcut() {
        if (typeof global.openGeminiSettingsPage === 'function') {
            global.openGeminiSettingsPage();
            return;
        }
        const triggers = Array.from(document.querySelectorAll('button, a, [role="button"]'));
        const geminiBtn =
            document.querySelector(
                '[onclick*="ai-settings"], [onclick*="AiSettings"], [onclick*="aiSettings"], [onclick*="gemini"], [data-tab="ai-settings"], [data-view="ai-settings"], #nav-ai-btn'
            ) ||
            triggers.find(el => {
                const txt = (el.textContent || '').trim();
                return /cài đặt gemini ai|^gemini ai$/i.test(txt) && !/hồ sơ|tài khoản/i.test(txt);
            });

        if (geminiBtn) {
            geminiBtn.click();
            return;
        }
        if (typeof global.openAiSettingsModal === 'function') {
            global.openAiSettingsModal();
            return;
        }
        if (typeof global.switchTab === 'function') {
            global.switchTab('ai-settings');
        }
    }

    async function gradeSentenceWithAI(term) {
        if (pageState.isGrading) return;

        const input = document.getElementById('va-wu-sentence-input');
        const sentence = input ? input.value.trim() : (progress.customSentences[term.toLowerCase()] || '').trim();
        if (!sentence) {
            if (typeof global.showToast === 'function') global.showToast('Hãy gõ 1 câu tiếng Anh trước khi bấm AI Chấm câu nhé!', 'warning');
            if (input) input.focus();
            return;
        }

        progress.customSentences[term.toLowerCase()] = sentence;
        saveProgress();

        const gateway = global.VA_GEMINI;
        if (!gateway || !gateway.isReady()) {
            if (gateway && !gateway.isUserEnabled()) {
                if (typeof global.showToast === 'function') global.showToast('Gemini AI đang tạm tắt. Hãy bật lại trong Cài đặt Gemini AI.', 'warning');
                return;
            }
            progress.aiFeedbackMap[term.toLowerCase()] = {
                sentence,
                needApiKey: true,
                error: 'Chưa tìm thấy Gemini API Key trong cài đặt của app.'
            };
            renderWarmupPage();
            return;
        }

        const pack = getPackByDay(progress.activeDay);
        const item = getDayItems(pack).find(it => it.term.toLowerCase() === term.toLowerCase());
        const meaningVi = item ? item.vi : '';

        pageState.isGrading = true;
        renderWarmupPage();

        const prompt = [
            'Bạn là một người bạn học tiếng Anh thân thiện, đồng hành cùng người dùng Việt Nam trình độ A1–B1.',
            'QUY TẮC XƯNG HÔ BẮT BUỘC: Luôn xưng "mình" và gọi người học là "bạn" (không xưng thầy/cô/em).',
            `Bạn ấy đang tự đặt 1 câu tiếng Anh với từ/cụm mục tiêu: "${term}" (nghĩa: ${meaningVi}).`,
            `Câu bạn ấy viết: "${sentence}"`,
            'Hãy chấm câu ngắn gọn, thực tế và CHỈ trả về JSON hợp lệ theo đúng cấu trúc:',
            '{',
            '  "isCorrect": true/false (true nếu câu đúng ngữ pháp và dùng đúng nghĩa từ mục tiêu; false nếu sai ngữ pháp hoặc dùng sai nghĩa),',
            '  "usedTargetWord": true/false,',
            '  "score": 0-10,',
            '  "corrected": "Câu tiếng Anh đã sửa chuẩn ngữ pháp (nếu đã đúng thì giữ nguyên, chỉ chỉnh viết hoa/dấu câu cho gọn)",',
            '  "sentenceVi": "Dịch nghĩa tiếng Việt ngắn gọn, tự nhiên của câu chuẩn",',
            '  "naturalSuggestion": "1 cách nói ngắn gọn, tự nhiên hơn như người bản xứ",',
            '  "explanationVi": "Nhận xét 1-2 câu theo giọng bạn - mình (khen điểm làm tốt và chỉ rõ lỗi nếu có)"',
            '}'
        ].join('\n');

        try {
            const { parsed } = await gateway.generateJSON(prompt, WARMUP_GRADE_SCHEMA, { temperature: 0.2 });

            const isCorrect = Boolean(parsed.isCorrect);
            const usedTargetWord = parsed.usedTargetWord !== false;
            const score = Number(parsed.score) || 0;
            const corrected = String(parsed.corrected || sentence).trim();
            const sentenceVi = String(parsed.sentenceVi || '').trim();
            const isPass = isCorrect && usedTargetWord;

            let srsSyncStatus = '';
            if (isPass && item) {
                const syncRes = syncWarmupSentenceToVocabSRS(item, corrected || sentence, sentenceVi);
                if (syncRes.status === 'created' || syncRes.status === 'updated') {
                    srsSyncStatus = syncRes.status;
                    if (typeof global.showToast === 'function') {
                        if (syncRes.status === 'created') {
                            global.showToast(`🎉 Đạt ${score}/10! Đã tự động lưu "${term}" & câu của bạn vào Sổ tay → SRS (Hộp 1) & Podcast!`, 'success');
                        } else {
                            global.showToast(`🎉 Đạt ${score}/10! Đã tự động cập nhật câu đặt vào thẻ "${term}" trong Sổ tay → SRS & Podcast!`, 'success');
                        }
                    }
                }
            }

            progress.aiFeedbackMap[term.toLowerCase()] = {
                sentence,
                isCorrect,
                usedTargetWord,
                score,
                corrected,
                sentenceVi,
                naturalSuggestion: String(parsed.naturalSuggestion || '').trim(),
                explanationVi: String(parsed.explanationVi || '').trim(),
                srsSyncStatus,
                error: ''
            };
            saveProgress();
        } catch (err) {
            progress.aiFeedbackMap[term.toLowerCase()] = {
                sentence,
                error: gateway.formatError(err)
            };
        } finally {
            pageState.isGrading = false;
            renderWarmupPage();
        }
    }

    function openWarmupPage(day = null) {
        if (day) selectActiveDay(day);
        if (typeof global.switchTab === 'function') {
            global.switchTab('warmup');
        } else {
            const view = document.getElementById('view-warmup');
            if (view) {
                view.classList.remove('hidden');
                view.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
        renderWarmupPage();
    }

    function closeProUpgradeModal() {
        const modal = document.getElementById('va-wu-pro-modal');
        if (modal) modal.remove();
        document.removeEventListener('keydown', handleProModalEsc);
    }

    function handleProModalEsc(e) {
        if (e.key === 'Escape') closeProUpgradeModal();
    }

    function handleProUpgradeAction() {
        closeProUpgradeModal();
        if (PRO_UPGRADE_URL) {
            window.open(PRO_UPGRADE_URL, '_blank', 'noopener');
            return;
        }
        // Tự tìm nút "Góp ý & Đóng góp" trên menu (hỗ trợ cả desktop & mobile)
        const triggers = Array.from(document.querySelectorAll('button, a, [role="button"]'));
        const feedbackBtn =
            document.querySelector('[onclick*="feedback"], [onclick*="Feedback"], [data-tab="feedback"]') ||
            triggers.find(el => /góp ý\s*&\s*đóng góp/i.test(el.textContent || '') && el.offsetParent !== null) ||
            triggers.find(el => /góp ý\s*&\s*đóng góp/i.test(el.textContent || '')) ||
            triggers.find(el => /góp ý/i.test(el.textContent || ''));

        if (feedbackBtn) {
            feedbackBtn.click();
        }
        if (typeof global.showToast === 'function') {
            global.showToast('💛 Cảm ơn bạn đã quan tâm! Hãy để lại lời nhắn ở mục Góp ý & Đóng góp để nhận ưu đãi mở khóa sớm bản 100 ngày nhé.', 'success');
        }
    }

    function showProUnlockInfo(mode = 'auto') {
        closeProUpgradeModal();

        const stats = getTotalStats();
        const trialDone = isTrialCompleted();
        const isCelebration = mode === 'completed_trial' || (mode === 'auto' && trialDone);
        const pct = stats.totalItems > 0 ? Math.round((stats.checkedCount / stats.totalItems) * 100) : 0;
        const remainingDays = TOTAL_ROADMAP_DAYS - FREE_DAYS_LIMIT;
        const remainingWords = remainingDays * 10;
        const remainingPvs = remainingDays * 2;

        const headerBadge = isCelebration
            ? `<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-400/20 text-emerald-200 border border-emerald-300/30 text-[11px] font-extrabold uppercase tracking-wider">
                   <i class="fa-solid fa-trophy text-amber-300"></i>
                   Hoàn thành chặng khởi động
               </span>`
            : `<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-200 border border-amber-300/30 text-[11px] font-extrabold uppercase tracking-wider">
                   <i class="fa-solid fa-crown text-amber-300"></i>
                   Lộ trình nâng cấp Pro
               </span>`;

        const titleText = isCelebration
            ? `Chúc mừng bạn đã chinh phục trọn vẹn ${FREE_DAYS_LIMIT} ngày đầu!`
            : `Mở khóa trọn bộ ${TOTAL_ROADMAP_DAYS} ngày làm chủ 1000 từ cốt lõi`;

        const leadText = isCelebration
            ? `Phần khó nhất khi tự học tiếng Anh là xây thói quen 10 phút mỗi ngày — và bạn vừa chứng minh mình làm được (${stats.checkedCount}/${stats.totalItems} mục). Đừng để đứt nhịp, hãy tiếp tục hành trình với ${remainingDays} ngày tiếp theo!`
            : `Bạn đã đi được ${stats.completedDaysCount}/${stats.availableDays} ngày đầu tiên (${stats.checkedCount}/${stats.totalItems} mục • ${pct}%). Nâng cấp để mở khóa liền mạch từ Ngày ${FREE_DAYS_LIMIT + 1} đến Ngày ${TOTAL_ROADMAP_DAYS}.`;

        const statsStrip = isCelebration
            ? `<div class="grid grid-cols-3 gap-2 text-center">
                   <div class="p-2.5 rounded-2xl bg-emerald-50 border border-emerald-200/80">
                       <p class="text-lg font-extrabold text-emerald-700">${FREE_DAYS_LIMIT}/${FREE_DAYS_LIMIT}</p>
                       <p class="text-[11px] font-bold text-emerald-800/80">Ngày hoàn thành</p>
                   </div>
                   <div class="p-2.5 rounded-2xl bg-indigo-50 border border-indigo-200/80">
                       <p class="text-lg font-extrabold text-indigo-700">${FREE_DAYS_LIMIT * 10}</p>
                       <p class="text-[11px] font-bold text-indigo-800/80">Từ cốt lõi</p>
                   </div>
                   <div class="p-2.5 rounded-2xl bg-amber-50 border border-amber-200/80">
                       <p class="text-lg font-extrabold text-amber-700">${FREE_DAYS_LIMIT * 2}</p>
                       <p class="text-[11px] font-bold text-amber-800/80">Phrasal Verbs</p>
                   </div>
               </div>`
            : `<div class="p-3 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-1.5">
                   <div class="flex items-center justify-between text-xs font-extrabold text-slate-700">
                       <span>Tiến độ ${FREE_DAYS_LIMIT} ngày khởi động của bạn</span>
                       <span class="text-indigo-600">${stats.checkedCount}/${stats.totalItems} mục (${pct}%)</span>
                   </div>
                   <div class="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                       <div class="h-full rounded-full bg-gradient-to-r from-indigo-600 to-emerald-500 transition-all" style="width: ${pct}%"></div>
                   </div>
               </div>`;

        const wrapper = document.createElement('div');
        wrapper.id = 'va-wu-pro-modal';
        wrapper.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs';
        wrapper.onclick = function (e) {
            if (e.target === wrapper) closeProUpgradeModal();
        };

        wrapper.innerHTML = `
            <div class="va-wu-modal-card w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200/90 overflow-hidden">
                <!-- Header gradient đồng bộ ViệtAnh Master -->
                <div class="relative bg-gradient-to-br from-indigo-900 via-indigo-800 to-blue-800 p-5 sm:p-6 text-white">
                    <button type="button" onclick="window.VA_WARMUP.closeProUpgradeModal()"
                        class="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-all cursor-pointer"
                        title="Đóng">
                        <i class="fa-solid fa-xmark text-sm"></i>
                    </button>
                    <div class="space-y-2.5 pr-8">
                        ${headerBadge}
                        <h3 class="text-lg sm:text-xl font-extrabold leading-snug tracking-tight">${titleText}</h3>
                        <p class="text-xs sm:text-sm text-indigo-100/95 leading-relaxed">${leadText}</p>
                    </div>
                </div>

                <!-- Nội dung quyền lợi & Thành tích -->
                <div class="p-5 sm:p-6 space-y-4">
                    ${statsStrip}

                    <div class="space-y-2.5">
                        <p class="text-xs font-extrabold uppercase tracking-wider text-slate-400">Quyền lợi khi mở khóa trọn bộ ${TOTAL_ROADMAP_DAYS} ngày</p>
                        <div class="space-y-2 text-xs sm:text-sm text-slate-700">
                            <div class="flex items-start gap-2.5">
                                <span class="w-5 h-5 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5">
                                    <i class="fa-solid fa-layer-group text-[10px]"></i>
                                </span>
                                <p><strong>Mở trọn Ngày ${FREE_DAYS_LIMIT + 1} – Ngày ${TOTAL_ROADMAP_DAYS}:</strong> Bổ sung thêm <strong>${remainingWords} từ cốt lõi</strong> Oxford A1–B1 &amp; <strong>${remainingPvs} Phrasal Verbs</strong> giao tiếp thực tế.</p>
                            </div>
                            <div class="flex items-start gap-2.5">
                                <span class="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                                    <i class="fa-solid fa-headphones text-[10px]"></i>
                                </span>
                                <p><strong>Audio thu âm chuẩn &amp; Nghe chép 1.200 câu:</strong> Luyện phản xạ nghe – nói – chép chính tả trọn lộ trình mọi lúc mọi nơi.</p>
                            </div>
                            <div class="flex items-start gap-2.5">
                                <span class="w-5 h-5 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center shrink-0 mt-0.5">
                                    <i class="fa-solid fa-wand-magic-sparkles text-[10px]"></i>
                                </span>
                                <p><strong>AI Chấm câu tích hợp &amp; Đồng bộ đa thiết bị:</strong> Không cần tự gắn API Key, đồng bộ Sổ tay &amp; SRS xuyên suốt điện thoại và máy tính trên phiên bản nâng cấp.</p>
                            </div>
                        </div>
                    </div>

                    <!-- Nút hành động -->
                    <div class="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                        <button type="button" onclick="window.VA_WARMUP.handleProUpgradeAction()"
                            class="flex-1 py-3 px-4 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-xs sm:text-sm font-extrabold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer">
                            <i class="fa-solid fa-crown"></i>
                            <span>${isCelebration ? `Mở khóa tiếp Ngày ${FREE_DAYS_LIMIT + 1}–${TOTAL_ROADMAP_DAYS}` : 'Đăng ký nhận suất mở khóa sớm'}</span>
                        </button>
                        <button type="button" onclick="window.VA_WARMUP.closeProUpgradeModal()"
                            class="py-3 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition-all cursor-pointer">
                            ${isCelebration ? `Ôn lại ${FREE_DAYS_LIMIT} ngày đầu` : 'Để sau'}
                        </button>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(wrapper);
        document.addEventListener('keydown', handleProModalEsc);
    }

    // ==================== 1. DỮ LIỆU TÓM TẮT & LỐI TẮT TRÊN TRANG CHỦ ====================
    function getHomeSummary() {
        loadProgress();
        const packs = getPacks();
        if (packs.length === 0) {
            return {
                activeDay: 1,
                availableDays: FREE_DAYS_LIMIT,
                title: '10 từ + 2 Phrasal Verbs',
                doneCount: 0,
                totalItems: 12,
                isDayDone: false,
                completedDaysCount: 0
            };
        }
        const currentPack = getPackByDay(progress.activeDay) || packs[0];
        const items = getDayItems(currentPack);
        const checkedSet = getCheckedSet(currentPack.day);
        const doneCount = items.filter(it => checkedSet.has(it.key)).length;
        const isDayDone = progress.completedDays.includes(currentPack.day);
        return {
            activeDay: currentPack.day,
            availableDays: packs.length,
            title: currentPack.title || '',
            doneCount,
            totalItems: items.length,
            isDayDone,
            completedDaysCount: progress.completedDays.length
        };
    }

    function renderHomeShortcut() {
        const slot = document.getElementById('va-home-warmup-slot');
        if (!slot) return;

        // Nếu Trang chủ đã tích hợp 1000 từ cốt lõi vào Bước 2 của bảng dẫn đường thì ẩn slot rời để tránh lặp
        const homeTop = document.getElementById('home-workspace-top');
        if (homeTop && homeTop.innerHTML.includes("openQuickSkillMode('warmup')")) {
            slot.classList.add('hidden');
            slot.innerHTML = '';
            return;
        }

        const packs = getPacks();
        if (packs.length === 0) {
            slot.classList.add('hidden');
            slot.innerHTML = '';
            return;
        }
        slot.classList.remove('hidden');

        const currentPack = getPackByDay(progress.activeDay) || packs[0];
        const items = getDayItems(currentPack);
        const checkedSet = getCheckedSet(currentPack.day);
        const doneCount = items.filter(it => checkedSet.has(it.key)).length;
        const isDayDone = progress.completedDays.includes(currentPack.day);

        slot.innerHTML = `
            <div onclick="window.VA_WARMUP.openWarmupPage()"
                class="group cursor-pointer bg-white hover:bg-indigo-50/40 rounded-2xl border border-indigo-200/80 hover:border-indigo-300 px-4 py-3 shadow-2xs transition-all flex items-center justify-between gap-3">
                <div class="flex items-center gap-3 min-w-0">
                    <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-blue-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                        <i class="fa-solid fa-fire text-amber-300 text-base"></i>
                    </div>
                    <div class="min-w-0">
                        <div class="flex items-center gap-2 flex-wrap">
                            <span class="font-extrabold text-sm text-slate-900 group-hover:text-indigo-700 transition-colors truncate">1000 từ cốt lõi</span>
                            <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold ${isDayDone ? 'bg-emerald-100 text-emerald-700' : 'bg-indigo-100 text-indigo-700'}">
                                Ngày ${currentPack.day}/${packs.length} • ${isDayDone ? 'Đã xong' : `${doneCount}/${items.length} mục`}
                            </span>
                        </div>
                        <p class="text-xs text-slate-500 truncate mt-0.5">
                            ${esc(currentPack.title)} — 10 phút mỗi ngày • 10 từ + 2 Phrasal Verbs
                        </p>
                    </div>
                </div>
                <div class="flex items-center gap-2 shrink-0">
                    <span class="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-indigo-600 group-hover:bg-indigo-700 text-white text-xs font-extrabold transition-all">
                        <span>Học ngay</span>
                        <i class="fa-solid fa-arrow-right text-[10px]"></i>
                    </span>
                    <i class="fa-solid fa-chevron-right text-slate-400 group-hover:text-indigo-600 sm:hidden text-xs"></i>
                </div>
            </div>
        `;
    }

    // ==================== 2. TÍCH HỢP AUDIO DRILL (KHÔNG CHỒNG POPUP) ====================
    function startAudioDrillForDay(day) {
        const pack = getPackByDay(day);
        if (!pack) return;
        const items = getDayItems(pack);
        const drillList = items
            .filter(it => it.example)
            .map(it => ({
                id: it.audioId,
                vi: it.exampleVi,
                sampleCasual: it.example,
                ipa: it.exampleIpa || ''
            }));

        if (typeof global.openAudioDrillModal === 'function' && drillList.length > 0) {
            global.openAudioDrillModal({
                title: `Ngày ${pack.day}: ${pack.title}`,
                list: drillList,
                startIndex: 0
            });
        } else if (typeof global.showToast === 'function') {
            global.showToast('Không tìm thấy trình phát Audio Drill.', 'warning');
        }
    }

    // ==================== HELPER RENDER THẺ TỪ / PHRASAL VERB ====================
    function renderLearnCard(it, packDay, checkedSet) {
        const isChecked = checkedSet.has(it.key);
        const isPv = it.type === 'pv';
        const speakWord = safeJsStr(it.term);
        const speakEx = safeJsStr(it.example);
        const audioIdSafe = safeJsStr(it.audioId || '');
        const detailBtn = typeof global.openWordDetailModal === 'function'
            ? `<button type="button" onclick="event.stopPropagation(); openWordDetailModal('${speakWord}')" class="px-2 py-1 rounded-lg bg-slate-100 hover:bg-indigo-100 text-slate-600 hover:text-indigo-700 text-[11px] font-bold transition-all cursor-pointer" title="${isPv ? 'Xem chi tiết cụm động từ' : 'Mở Từ điển 3K'}">Chi tiết</button>`
            : '';

        return `
            <div class="p-4 rounded-2xl border transition-all flex flex-col justify-between ${isChecked ? 'bg-emerald-50/60 border-emerald-200' : (isPv ? 'bg-indigo-50/50 border-indigo-200/80' : 'bg-white border-slate-200')}">
                <div class="flex items-start justify-between gap-2">
                    <div class="space-y-1 min-w-0">
                        <div class="flex items-center gap-2 flex-wrap">
                            <span class="font-extrabold text-base ${isPv ? 'text-indigo-900' : 'text-slate-900'}">${esc(it.term)}</span>
                            ${it.pos ? `<span class="px-1.5 py-0.5 rounded bg-slate-100 text-[10px] font-bold text-slate-600">${esc(it.pos)}</span>` : ''}
                            ${it.ipa ? `<span class="font-mono text-xs text-indigo-600">${esc(it.ipa)}</span>` : ''}
                        </div>
                        <p class="text-xs sm:text-sm font-bold text-emerald-700">${esc(it.vi)}</p>
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0">
                        <button type="button" onclick="event.stopPropagation(); if(typeof speakText==='function') speakText('${speakWord}', this, 0.9, { forceTTS: true })"
                            class="w-8 h-8 rounded-full bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white flex items-center justify-center transition-all cursor-pointer" title="Nghe từ">
                            <i class="fa-solid fa-volume-high text-xs"></i>
                        </button>
                        ${detailBtn}
                        <button type="button" onclick="window.VA_WARMUP.toggleItemChecked(${packDay}, '${safeJsStr(it.key)}')"
                            class="w-8 h-8 rounded-full border flex items-center justify-center transition-all cursor-pointer ${isChecked ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-slate-300 text-slate-400 hover:border-emerald-500 hover:text-emerald-600'}"
                            title="${isChecked ? 'Bỏ đánh dấu' : 'Đánh dấu đã nhớ'}">
                            <i class="fa-solid fa-check text-xs"></i>
                        </button>
                    </div>
                </div>
                <div class="mt-2.5 pt-2.5 border-t border-slate-200/70 flex items-start justify-between gap-2">
                    <div class="space-y-0.5 min-w-0">
                        <p class="text-xs sm:text-sm font-semibold text-slate-800">"${esc(it.example)}"</p>
                        ${it.exampleIpa ? `<p class="font-mono text-[11px] text-indigo-500/90 break-words">${esc(it.exampleIpa)}</p>` : ''}
                        <p class="text-xs text-slate-500">${esc(it.exampleVi)}</p>
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0">
                        <button type="button" onclick="event.stopPropagation(); if(typeof speakText==='function') speakText('${speakEx}', this, 0.85, { audioId: '${audioIdSafe}' })"
                            class="w-7 h-7 rounded-full bg-white hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 flex items-center justify-center transition-all cursor-pointer" title="Nghe câu ví dụ">
                            <i class="fa-solid fa-play text-[10px]"></i>
                        </button>
                        <button type="button" onclick="event.stopPropagation(); window.VA_WARMUP.openSpeechPractice(${packDay}, '${audioIdSafe}')"
                            class="h-7 ${progress.speechBestScores[it.audioId] ? 'px-2 gap-1' : 'w-7'} rounded-full border flex items-center justify-center transition-all cursor-pointer ${(progress.speechBestScores[it.audioId] || 0) >= 80 ? 'bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border-emerald-300' : 'bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white border-rose-200'}"
                            title="Luyện đọc & chấm phát âm câu ví dụ">
                            <i class="fa-solid fa-microphone text-[10px]"></i>
                            ${progress.speechBestScores[it.audioId] ? `<span class="text-[10px] font-extrabold">${progress.speechBestScores[it.audioId]}%</span>` : ''}
                        </button>
                    </div>
                </div>
                ${it.note ? `<p class="mt-2 text-[11px] text-amber-800 bg-amber-50 border border-amber-200/80 rounded-xl px-2.5 py-1.5"><i class="fa-solid fa-lightbulb text-amber-500 mr-1"></i>${esc(it.note)}</p>` : ''}
            </div>
        `;
    }

    // ==================== 3. TRANG RIÊNG: 100 NGÀY LÀM CHỦ 1000 TỪ CỐT LÕI ====================
    function renderWarmupPage() {
        const container = document.getElementById('va-warmup-page-root');
        if (!container) return;

        const packs = getPacks();
        if (packs.length === 0) {
            container.innerHTML = `<div class="bg-white rounded-3xl p-6 border border-slate-200 text-center text-sm text-slate-500">Chưa có dữ liệu 1000 từ cốt lõi.</div>`;
            return;
        }

        const pack = getPackByDay(progress.activeDay) || packs[0];
        const items = getDayItems(pack);
        const checkedSet = getCheckedSet(pack.day);
        const doneCount = items.filter(it => checkedSet.has(it.key)).length;
        const isDayDone = progress.completedDays.includes(pack.day);
        const reviewPacks = (pack.reviewDays || []).map(d => getPackByDay(d)).filter(Boolean);
        const stats = getTotalStats();

        const currentWeek = getWeekForDay(pack.day);
        const weekRange = getWeekRange(currentWeek);
        const weekPacks = getPacksForWeek(currentWeek);
        const weekStats = getWeekCompletionStats(currentWeek);
        const suggestedDay = getNextSuggestedDay();

        const weekOptionsHtml = Array.from({ length: TOTAL_WEEKS }, (_, idx) => {
            const ws = getWeekCompletionStats(idx + 1);
            const statusSuffix = !ws.isUnlocked
                ? ' 🔒 (Pro)'
                : (ws.isComplete ? ` ✓ (${ws.doneCount}/${ws.totalInWeek})` : ` (${ws.doneCount}/${ws.totalInWeek})`);
            return `<option value="${ws.week}" ${ws.week === currentWeek ? 'selected' : ''} class="text-slate-900">Tuần ${ws.week} • Ngày ${ws.startDay}–${ws.endDay}${statusSuffix}</option>`;
        }).join('');

        const weekChipsHtml = Array.from({ length: TOTAL_WEEKS }, (_, idx) => {
            const ws = getWeekCompletionStats(idx + 1);
            const isCurrent = ws.week === currentWeek;
            let cls = 'bg-white/10 hover:bg-white/20 text-indigo-100 border-white/15';
            let icon = '';
            if (isCurrent) {
                cls = 'bg-white text-indigo-800 border-white shadow-sm';
                if (ws.isComplete) icon = '<i class="fa-solid fa-check text-[9px] text-emerald-600"></i>';
            } else if (!ws.isUnlocked) {
                cls = 'bg-slate-900/25 hover:bg-amber-500/25 text-amber-200/90 border-amber-300/25';
                icon = '<i class="fa-solid fa-lock text-[8px]"></i>';
            } else if (ws.isComplete) {
                cls = 'bg-emerald-400/25 hover:bg-emerald-400/35 text-emerald-100 border-emerald-300/40';
                icon = '<i class="fa-solid fa-check text-[9px]"></i>';
            }
            return `
                <button type="button" ${isCurrent ? 'data-active-week="1"' : ''}
                    onclick="window.VA_WARMUP.selectWeek(${ws.week})"
                    class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold border transition-all flex items-center gap-1 shrink-0 cursor-pointer ${cls}"
                    title="Tuần ${ws.week}: Ngày ${ws.startDay}–${ws.endDay}${!ws.isUnlocked ? ' (Bản Pro)' : ` • Đã xong ${ws.doneCount}/${ws.totalInWeek} ngày`}">
                    ${icon}
                    <span>T${ws.week}</span>
                </button>
            `;
        }).join('');

        const dayPillsHtml = weekPacks.map(p => {
            const done = progress.completedDays.includes(p.day);
            const isCurrent = p.day === pack.day;
            let cls = 'bg-white text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 border-slate-200';
            if (isCurrent) {
                cls = 'bg-indigo-600 text-white border-indigo-600 shadow-sm ring-2 ring-amber-300/80';
            } else if (done) {
                cls = 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100';
            }
            return `
                <button type="button" onclick="window.VA_WARMUP.selectActiveDay(${p.day})"
                    class="px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-all flex items-center gap-1.5 shrink-0 cursor-pointer ${cls}"
                    title="Ngày ${p.day}: ${esc(p.title)}">
                    ${done ? '<i class="fa-solid fa-check text-[10px]"></i>' : ''}
                    <span>Ngày ${p.day}</span>
                </button>
            `;
        }).join('');

        const weekAttachKey = `warmup_week_${currentWeek}`;
        const weekMs = (global.VA_MINISTORY_BY_ATTACH && global.VA_MINISTORY_BY_ATTACH[weekAttachKey]) || null;
        const weekMsDone = weekMs && global.VA_MINISTORY && typeof global.VA_MINISTORY.isCompleted === 'function'
            ? global.VA_MINISTORY.isCompleted(weekMs.id)
            : false;
        const weekMsListenCount = weekMs && global.VA_MINISTORY && typeof global.VA_MINISTORY.getListenCount === 'function'
            ? global.VA_MINISTORY.getListenCount(weekMs.id)
            : 0;

        const miniStoryPillHtml = weekMs ? `
            <button type="button" onclick="window.VA_MINISTORY && window.VA_MINISTORY.open('${safeJsStr(weekMs.id)}')"
                class="px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-all flex items-center gap-1.5 shrink-0 cursor-pointer ${weekMsDone ? 'bg-emerald-500 text-white border-emerald-400 shadow-xs' : 'bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-600 hover:to-fuchsia-600 text-white border-violet-300/60 shadow-xs'}"
                title="Chuyện ngắn Phản xạ (Hỏi–Đáp) tổng ôn Tuần ${currentWeek}">
                <i class="fa-solid ${weekMsDone ? 'fa-circle-check' : 'fa-headphones'} text-[10px]"></i>
                <span>Mini-Story Tuần ${currentWeek}</span>
            </button>
        ` : `
            <button type="button" onclick="window.VA_WARMUP.notifyUpcomingMiniStory(${currentWeek})"
                class="px-3 py-1.5 rounded-xl text-xs font-extrabold border border-dashed border-violet-300/50 bg-white/10 hover:bg-white/20 text-violet-100 transition-all flex items-center gap-1.5 shrink-0 cursor-pointer"
                title="Chuyện ngắn Phản xạ tổng ôn Tuần ${currentWeek} sắp ra mắt">
                <i class="fa-solid fa-headphones text-[10px] opacity-80"></i>
                <span>Mini-Story Tuần ${currentWeek} (Sắp có)</span>
            </button>
        `;

        const miniStoryBadgeAccess = weekMs && weekMs.isPro ? 'Pro' : 'Miễn phí';
        const miniStoryDesc = weekMs && weekMs.subtitle
            ? `${esc(weekMs.subtitle)} — Nghe–Đáp phản xạ (ẩn chữ), POV 3 thì &amp; Tự kể lại.`
            : `Nghe – đáp tốc độ (ẩn chữ) &amp; Truyện gốc đồng bộ phụ đề tổng ôn cho Ngày ${weekRange.startDay}–${weekRange.endDay}.`;

        const miniStoryBannerHtml = weekMs ? `
            <!-- Thẻ Chuyện ngắn Phản xạ (Mini-Story) tổng ôn Tuần ${currentWeek} -->
            <div class="bg-gradient-to-r from-violet-50 via-white to-indigo-50 rounded-3xl border border-violet-200/90 p-4 sm:p-5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
                <div class="flex items-start sm:items-center gap-3.5 min-w-0">
                    <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white flex items-center justify-center shrink-0 shadow-sm text-lg">
                        <i class="fa-solid fa-headphones"></i>
                    </div>
                    <div class="min-w-0 space-y-0.5">
                        <div class="flex flex-wrap items-center gap-1.5">
                            <span class="px-2 py-0.5 rounded-md bg-violet-100 text-violet-800 text-[10px] font-extrabold uppercase tracking-wider">Tổng ôn Tuần ${currentWeek} • ${miniStoryBadgeAccess}</span>
                            ${weekMs.level ? `<span class="px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-700 text-[10px] font-extrabold">${esc(weekMs.level)}</span>` : ''}
                            ${weekMsDone
                                ? `<span class="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700 text-[10px] font-extrabold"><i class="fa-solid fa-check mr-0.5"></i>Đã nghe ${weekMsListenCount} lượt</span>`
                                : `<span class="px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 text-[10px] font-extrabold">+20 XP</span>`}
                        </div>
                        <h4 class="font-extrabold text-sm sm:text-base text-slate-900 leading-snug">
                            Chuyện ngắn Phản xạ: ${esc(weekMs.titleVi || weekMs.title)}
                        </h4>
                        <p class="text-xs text-slate-600 leading-relaxed">
                            ${miniStoryDesc}
                        </p>
                    </div>
                </div>
                <button type="button" onclick="window.VA_MINISTORY && window.VA_MINISTORY.open('${safeJsStr(weekMs.id)}')"
                    class="w-full sm:w-auto px-4 py-2.5 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white text-xs sm:text-sm font-extrabold shadow-sm transition-all flex items-center justify-center gap-1.5 shrink-0 cursor-pointer">
                    <i class="fa-solid fa-play text-xs"></i>
                    <span>${weekMsDone ? 'Nghe &amp; Đáp lại' : 'Nghe &amp; Đáp ngay'}</span>
                </button>
            </div>
        ` : `
            <!-- Thẻ chờ Chuyện ngắn Phản xạ Tuần ${currentWeek} (tự kích hoạt khi thêm vào ministories_data.js) -->
            <div class="bg-gradient-to-r from-slate-50 via-white to-violet-50/60 rounded-3xl border border-dashed border-violet-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div class="flex items-start sm:items-center gap-3.5 min-w-0">
                    <div class="w-11 h-11 rounded-2xl bg-violet-100 text-violet-600 flex items-center justify-center shrink-0 text-base">
                        <i class="fa-solid fa-headphones"></i>
                    </div>
                    <div class="min-w-0 space-y-0.5">
                        <span class="inline-block px-2 py-0.5 rounded-md bg-violet-100/80 text-violet-700 text-[10px] font-extrabold uppercase tracking-wider">Tổng ôn Tuần ${currentWeek} • Sắp ra mắt</span>
                        <h4 class="font-extrabold text-sm sm:text-base text-slate-800 leading-snug">
                            Chuyện ngắn Phản xạ Tuần ${currentWeek} (Ngày ${weekRange.startDay}–${weekRange.endDay})
                        </h4>
                        <p class="text-xs text-slate-500 leading-relaxed">
                            Bài tổng ôn Nghe–Đáp &amp; Tự kể lại 3 thì cho bộ từ Tuần ${currentWeek} sẽ tự động hiển thị tại đây ngay khi hoàn tất dữ liệu.
                        </p>
                    </div>
                </div>
            </div>
        `;

        const lockedPillHtml = !isUnlockedAll() ? `
            <button type="button" onclick="window.VA_WARMUP.showProUnlockInfo('locked_day')"
                class="px-3 py-1.5 rounded-xl text-xs font-extrabold border border-dashed border-amber-300 bg-amber-50/80 text-amber-800 hover:bg-amber-100 transition-all flex items-center gap-1.5 shrink-0 cursor-pointer"
                title="Mở khóa trọn bộ ${TOTAL_ROADMAP_DAYS} ngày (Ngày ${FREE_DAYS_LIMIT + 1} – ${TOTAL_ROADMAP_DAYS})">
                <i class="fa-solid fa-lock text-[10px] text-amber-600"></i>
                <span>Tuần 2–${TOTAL_WEEKS} (Pro)</span>
            </button>
        ` : '';

        const tabBtn = (id, icon, label) => {
            const active = pageState.tab === id;
            return `
                <button type="button" onclick="window.VA_WARMUP.setPageTab('${id}')"
                    class="flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-extrabold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${active ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-600 hover:text-indigo-700'}">
                    <i class="fa-solid ${icon}"></i>
                    <span>${label}</span>
                </button>
            `;
        };

        let bodyHtml = '';

        if (pageState.tab === 'learn') {
            const wordItems = items.filter(it => it.type !== 'pv');
            const pvItems = items.filter(it => it.type === 'pv');
            const wordDone = wordItems.filter(it => checkedSet.has(it.key)).length;
            const pvDone = pvItems.filter(it => checkedSet.has(it.key)).length;

            bodyHtml = `
                <div class="space-y-6">
                    <!-- Nhóm 1: 10 từ cốt lõi -->
                    <div class="space-y-3">
                        <div class="flex items-center justify-between gap-2 px-1">
                            <div class="flex items-center gap-2">
                                <span class="w-6 h-6 rounded-lg bg-slate-900 text-white text-xs font-extrabold flex items-center justify-center">1</span>
                                <h4 class="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-800">${wordItems.length} từ vựng cốt lõi</h4>
                            </div>
                            <span class="text-xs font-bold text-slate-500">Đã thuộc ${wordDone}/${wordItems.length}</span>
                        </div>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                            ${wordItems.map(it => renderLearnCard(it, pack.day, checkedSet)).join('')}
                        </div>
                    </div>

                    <!-- Nhóm 2: 2 Phrasal Verbs -->
                    ${pvItems.length > 0 ? `
                        <div class="space-y-3 pt-2 border-t border-slate-200/80">
                            <div class="flex items-center justify-between gap-2 px-1">
                                <div class="flex items-center gap-2">
                                    <span class="w-6 h-6 rounded-lg bg-indigo-600 text-white text-xs font-extrabold flex items-center justify-center">2</span>
                                    <h4 class="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-indigo-800">${pvItems.length} cụm động từ giao tiếp (Phrasal Verbs)</h4>
                                </div>
                                <span class="text-xs font-bold text-indigo-600">Đã thuộc ${pvDone}/${pvItems.length}</span>
                            </div>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                                ${pvItems.map(it => renderLearnCard(it, pack.day, checkedSet)).join('')}
                            </div>
                        </div>
                    ` : ''}
                </div>
            `;
        } else if (pageState.tab === 'review') {
            if (reviewPacks.length === 0) {
                bodyHtml = `
                    <div class="p-8 text-center bg-white rounded-2xl border border-slate-200 space-y-2">
                        <i class="fa-solid fa-seedling text-3xl text-emerald-500"></i>
                        <p class="font-extrabold text-slate-800 text-sm sm:text-base">Ngày 1 chưa có bài cũ cần ôn!</p>
                        <p class="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">Từ Ngày 2 trở đi, hệ thống sẽ tự động nhắc bạn ôn lại 10–20 từ của các ngày trước theo nhịp lặp lại ngắt quãng.</p>
                    </div>
                `;
            } else {
                const defaultOpenDay = reviewPacks[0] ? reviewPacks[0].day : null;
                const activeOpenDay = pageState.openReviewDay === null ? defaultOpenDay : pageState.openReviewDay;

                bodyHtml = `<div class="space-y-2.5">` + reviewPacks.map((rp, idx) => {
                    const rItems = getDayItems(rp);
                    const isOpen = activeOpenDay === rp.day;
                    const diffDays = pack.day - rp.day;
                    const badgeTime = diffDays === 1 ? 'Hôm qua' : `${diffDays} ngày trước`;

                    const chips = isOpen ? rItems.map(it => `
                        <button type="button" onclick="if(typeof speakText==='function') speakText('${safeJsStr(it.term)}', this, 0.9, { forceTTS: true })"
                            class="text-left p-3 rounded-xl bg-white hover:bg-indigo-50/70 border border-slate-200 transition-all space-y-0.5 cursor-pointer">
                            <div class="flex items-center justify-between gap-1">
                                <span class="font-extrabold text-xs sm:text-sm text-slate-900">${esc(it.term)}</span>
                                <i class="fa-solid fa-volume-high text-[10px] text-indigo-500"></i>
                            </div>
                            <p class="text-[11px] font-semibold text-slate-500">${esc(it.vi)}</p>
                        </button>
                    `).join('') : '';

                    return `
                        <div class="bg-white rounded-2xl border transition-all overflow-hidden ${isOpen ? 'border-indigo-200 shadow-2xs' : 'border-slate-200 hover:border-indigo-200'}">
                            <div onclick="window.VA_WARMUP.toggleReviewAccordion(${rp.day})"
                                class="px-4 py-3 flex flex-wrap items-center justify-between gap-2 cursor-pointer select-none ${isOpen ? 'bg-indigo-50/50 border-b border-indigo-100' : 'hover:bg-slate-50'}">
                                <div class="flex items-center gap-2.5 min-w-0">
                                    <span class="w-6 h-6 rounded-lg ${isOpen ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-500'} flex items-center justify-center shrink-0 transition-all">
                                        <i class="fa-solid ${isOpen ? 'fa-chevron-down' : 'fa-chevron-right'} text-[10px]"></i>
                                    </span>
                                    <div class="flex items-center gap-2 flex-wrap min-w-0">
                                        <h4 class="text-xs sm:text-sm font-extrabold text-slate-900 truncate">Ngày ${rp.day}: ${esc(rp.title)}</h4>
                                        <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600">${badgeTime}</span>
                                        <span class="text-[11px] font-semibold text-slate-400">${rItems.length} mục</span>
                                    </div>
                                </div>
                                <button type="button" onclick="event.stopPropagation(); window.VA_WARMUP.startAudioDrillForDay(${rp.day})"
                                    class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-extrabold transition-all cursor-pointer shrink-0">
                                    <i class="fa-solid fa-headphones text-[11px]"></i>
                                    <span>Nghe–Nói nhanh</span>
                                </button>
                            </div>
                            ${isOpen ? `<div class="p-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 bg-slate-50/30">${chips}</div>` : ''}
                        </div>
                    `;
                }).join('') + `</div>`;
            }
        } else if (pageState.tab === 'dictation') {
            const dList = getDictationItems(pack);
            const curIdx = Math.max(0, Math.min(pageState.dictationIndex, Math.max(0, dList.length - 1)));
            const curItem = dList[curIdx];
            const dDoneCount = dList.filter(it => Boolean(progress.dictationDone[it.audioId])).length;
            const evalRes = pageState.dictationResult;
            const isPerfect = Boolean(evalRes && evalRes.isPerfect);

            const numPills = dList.map((it, idx) => {
                const done = Boolean(progress.dictationDone[it.audioId]);
                const isSel = idx === curIdx;
                let cls = 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300';
                if (isSel) cls = 'bg-indigo-600 text-white border-indigo-600 shadow-2xs';
                else if (done) cls = 'bg-emerald-50 text-emerald-700 border-emerald-200';
                return `
                    <button type="button" onclick="window.VA_WARMUP.selectDictationIndex(${idx}, true)"
                        class="w-8 h-8 rounded-xl text-xs font-extrabold border transition-all flex items-center justify-center cursor-pointer ${cls}"
                        title="Câu ${idx + 1}: ${esc(it.term)}">
                        ${done && !isSel ? '<i class="fa-solid fa-check text-[10px]"></i>' : (idx + 1)}
                    </button>
                `;
            }).join('');

            let dictFeedbackHtml = '';
            if (evalRes && curItem) {
                if (evalRes.isPerfect) {
                    dictFeedbackHtml = `
                        <div class="rounded-2xl border-2 border-emerald-300 bg-emerald-50/80 p-4 space-y-2">
                            <div class="flex flex-wrap items-center justify-between gap-2">
                                <span class="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-emerald-800">
                                    <i class="fa-solid fa-circle-check text-emerald-600 text-base"></i>
                                    Chính xác 100%!
                                </span>
                                ${curIdx + 1 < dList.length ? `
                                    <button type="button" onclick="window.VA_WARMUP.selectDictationIndex(${curIdx + 1}, true)"
                                        class="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition-all cursor-pointer">
                                        Sang câu ${curIdx + 2} <i class="fa-solid fa-arrow-right ml-1"></i>
                                    </button>
                                ` : `<span class="text-xs font-extrabold text-emerald-700">🎉 Đã chép xong câu cuối!</span>`}
                            </div>
                            <p class="text-sm sm:text-base font-extrabold text-slate-900">${esc(curItem.example)}</p>
                            ${curItem.exampleIpa ? `<p class="font-mono text-xs text-indigo-600">${esc(curItem.exampleIpa)}</p>` : ''}
                            <p class="text-xs text-slate-600 italic">"${esc(curItem.exampleVi)}"</p>
                        </div>
                    `;
                } else {
                    const pillsHtml = evalRes.targetTokens.map((tok, idx) => {
                        if (evalRes.matchedTargetIdx.has(idx)) {
                            return `<span class="inline-block px-2 py-0.5 rounded-lg bg-emerald-100 text-emerald-800 border border-emerald-200 font-extrabold text-xs sm:text-sm">${esc(tok.raw)}</span>`;
                        }
                        if (pageState.dictationRevealed.includes(idx)) {
                            return `<span class="inline-block px-2 py-0.5 rounded-lg bg-amber-100 text-amber-900 border border-amber-300 font-extrabold text-xs sm:text-sm" title="Từ gợi ý">${esc(tok.raw)}</span>`;
                        }
                        return `<span class="inline-block px-2.5 py-0.5 rounded-lg bg-slate-100 text-slate-400 border border-slate-200 font-mono font-extrabold text-xs tracking-widest">____</span>`;
                    }).join(' ');

                    const extraNote = evalRes.extraWrongCount > 0
                        ? ` • Có <strong>${evalRes.extraWrongCount}</strong> từ sai chính tả hoặc thừa.`
                        : '';

                    dictFeedbackHtml = `
                        <div class="rounded-2xl border border-rose-200 bg-rose-50/30 p-4 space-y-2.5">
                            <p class="text-xs font-extrabold text-rose-700">
                                <i class="fa-solid fa-ear-listen mr-1"></i>Đúng ${evalRes.matchedTargetIdx.size}/${evalRes.targetTokens.length} từ — hãy nghe lại và sửa tiếp!
                            </p>
                            <div class="flex flex-wrap items-center gap-1.5">${pillsHtml}</div>
                            <p class="text-[11px] text-slate-500">Còn thiếu <strong>${evalRes.missingCount}</strong> từ${extraNote}</p>
                        </div>
                    `;
                }
            }

            bodyHtml = curItem ? `
                <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <div class="flex items-center gap-2">
                            <span class="px-2.5 py-1 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-extrabold">Câu ${curIdx + 1} / ${dList.length}</span>
                            <span class="text-xs font-bold text-emerald-700">Đã chép chuẩn: ${dDoneCount}/${dList.length}</span>
                        </div>
                        <span class="text-[11px] text-slate-400">Phím tắt: <strong>F1</strong> nghe lại • <strong>Enter</strong> kiểm tra</span>
                    </div>

                    <div class="flex flex-wrap gap-1.5">${numPills}</div>

                    <!-- Thanh phát âm thanh MP3 -->
                    <div class="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-100 flex flex-wrap items-center justify-between gap-3">
                        <div class="flex items-center gap-3">
                            <button type="button" onclick="window.VA_WARMUP.playWarmupDictationAudio(this)"
                                class="w-12 h-12 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm flex items-center justify-center text-lg transition-all cursor-pointer shrink-0" title="Nghe câu tiếng Anh (F1)">
                                <i class="fa-solid fa-volume-high"></i>
                            </button>
                            <div>
                                <p class="text-xs sm:text-sm font-extrabold text-indigo-950">Bấm loa để nghe & gõ lại chính xác câu tiếng Anh</p>
                                <p class="text-xs text-slate-600">Từ khóa: <strong class="text-indigo-700">${esc(curItem.term)}</strong> (${esc(curItem.vi)})</p>
                            </div>
                        </div>
                        <div class="flex items-center gap-1.5">
                            <button type="button" onclick="window.VA_WARMUP.cycleWarmupDictationSpeed()"
                                class="px-3 py-1.5 rounded-xl bg-white hover:bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-extrabold transition-all cursor-pointer">
                                Tốc độ: ${pageState.dictationSpeed}x
                            </button>
                            <button type="button" onclick="window.VA_WARMUP.toggleWarmupDictationPeek()"
                                class="px-3 py-1.5 rounded-xl bg-white hover:bg-amber-50 text-slate-700 border border-slate-200 text-xs font-bold transition-all cursor-pointer">
                                <i class="fa-regular ${pageState.dictationShowPeek ? 'fa-eye-slash text-amber-600' : 'fa-eye text-slate-500'} mr-1"></i>${pageState.dictationShowPeek ? 'Ẩn đáp án' : 'Xem đáp án'}
                            </button>
                        </div>
                    </div>

                    ${pageState.dictationShowPeek ? `
                        <div class="p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 space-y-0.5">
                            <p class="text-xs sm:text-sm font-extrabold text-slate-900">${esc(curItem.example)}</p>
                            ${curItem.exampleIpa ? `<p class="font-mono text-[11px] text-indigo-600">${esc(curItem.exampleIpa)}</p>` : ''}
                            <p class="text-xs text-slate-600">${esc(curItem.exampleVi)}</p>
                        </div>
                    ` : ''}

                    <textarea id="va-wu-dict-input" rows="2"
                        onkeydown="window.VA_WARMUP.handleWarmupDictationKeydown(event)"
                        class="w-full rounded-xl border border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 p-3 text-sm font-semibold text-slate-800"
                        placeholder="Gõ lại chính xác câu tiếng Anh bạn vừa nghe...">${esc(pageState.dictationInput)}</textarea>

                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <div class="flex items-center gap-2">
                            <button type="button" onclick="window.VA_WARMUP.revealNextWarmupDictationHint()"
                                class="px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-extrabold transition-all cursor-pointer">
                                <i class="fa-solid fa-lightbulb mr-1"></i>Gợi ý 1 từ
                            </button>
                        </div>
                        <div class="flex items-center gap-2">
                            <button type="button" onclick="window.VA_WARMUP.checkWarmupDictation()"
                                class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold shadow-xs transition-all cursor-pointer">
                                <i class="fa-solid fa-check-double mr-1.5"></i>Kiểm tra
                            </button>
                            ${curIdx + 1 < dList.length ? `
                                <button type="button" onclick="window.VA_WARMUP.selectDictationIndex(${curIdx + 1}, true)"
                                    class="px-3.5 py-2 rounded-xl ${isPerfect ? 'bg-emerald-600 hover:bg-emerald-700 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'} text-xs sm:text-sm font-extrabold transition-all cursor-pointer">
                                    Câu tiếp <i class="fa-solid fa-arrow-right ml-1 text-xs"></i>
                                </button>
                            ` : ''}
                        </div>
                    </div>

                    ${dictFeedbackHtml}
                </div>
            ` : `<div class="p-6 text-center text-sm text-slate-500">Chưa có câu ví dụ để nghe chép.</div>`;
        } else if (pageState.tab === 'sentence') {
            const activeTerm = pageState.selectedSentenceTerm || (items[0] ? items[0].term : '');
            const activeItem = items.find(it => it.term === activeTerm) || items[0];
            const savedVal = progress.customSentences[activeTerm.toLowerCase()] || '';
            const fb = progress.aiFeedbackMap[activeTerm.toLowerCase()] || null;

            const pills = items.map(it => {
                const hasSaved = Boolean(progress.customSentences[it.term.toLowerCase()]);
                const isSel = it.term === activeTerm;
                return `
                    <button type="button" onclick="window.VA_WARMUP.selectSentenceTerm('${safeJsStr(it.term)}')"
                        class="px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${isSel ? 'bg-indigo-600 text-white border-indigo-600' : (hasSaved ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300')}">
                        ${hasSaved ? '<i class="fa-solid fa-check mr-1 text-[10px]"></i>' : ''}${esc(it.term)}
                    </button>
                `;
            }).join('');

            let feedbackHtml = '';
            if (fb) {
                if (fb.needApiKey) {
                    feedbackHtml = `
                        <div class="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-3">
                            <div class="space-y-0.5">
                                <p class="text-xs sm:text-sm font-extrabold text-amber-900">
                                    <i class="fa-solid fa-key text-amber-600 mr-1.5"></i>Chưa có Gemini API Key (Chế độ Test)
                                </p>
                                <p class="text-xs text-amber-800">Hãy nhập API Key trong mục <strong>Gemini AI</strong> ở góc trên bên phải để test tính năng chấm câu.</p>
                            </div>
                            <button type="button" onclick="window.VA_WARMUP.openGeminiSettingsShortcut()"
                                class="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold transition-all cursor-pointer">
                                Mở cài đặt Gemini AI
                            </button>
                        </div>
                    `;
                } else if (fb.error) {
                    feedbackHtml = `
                        <div class="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs sm:text-sm text-rose-800 font-semibold">
                            <i class="fa-solid fa-triangle-exclamation text-rose-600 mr-1.5"></i>${esc(fb.error)}
                        </div>
                    `;
                } else {
                    const badgeCls = fb.isCorrect
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                        : 'bg-amber-100 text-amber-800 border-amber-200';
                    const badgeLabel = fb.isCorrect ? 'Chuẩn ngữ pháp' : 'Cần chỉnh nhẹ';
                    feedbackHtml = `
                        <div class="p-4 rounded-2xl border ${fb.isCorrect ? 'bg-emerald-50/60 border-emerald-200' : 'bg-amber-50/50 border-amber-200'} space-y-3">
                            <div class="flex flex-wrap items-center justify-between gap-2">
                                <div class="flex items-center gap-2">
                                    <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold border ${badgeCls}">
                                        <i class="fa-solid ${fb.isCorrect ? 'fa-circle-check' : 'fa-wand-magic-sparkles'} mr-1"></i>${badgeLabel}
                                    </span>
                                    ${!fb.usedTargetWord ? `<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-100 text-rose-700">Chưa dùng từ "${esc(activeTerm)}"</span>` : ''}
                                </div>
                                <span class="text-xs sm:text-sm font-extrabold text-indigo-700">Điểm: ${fb.score}/10</span>
                            </div>

                            <div class="space-y-2 text-xs sm:text-sm">
                                <div class="p-3 rounded-xl bg-white border border-slate-200/80 flex items-center justify-between gap-2">
                                    <div>
                                        <span class="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">Câu chuẩn gợi ý</span>
                                        <p class="font-extrabold text-slate-900">${esc(fb.corrected)}</p>
                                    </div>
                                    <button type="button" onclick="if(typeof speakText==='function') speakText('${safeJsStr(fb.corrected)}', this, 0.9, { forceTTS: true })"
                                        class="w-8 h-8 rounded-full bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white flex items-center justify-center shrink-0 transition-all cursor-pointer" title="Nghe câu chuẩn">
                                        <i class="fa-solid fa-volume-high text-xs"></i>
                                    </button>
                                </div>

                                ${fb.naturalSuggestion ? `
                                    <div class="p-3 rounded-xl bg-indigo-50/60 border border-indigo-100 flex items-center justify-between gap-2">
                                        <div>
                                            <span class="text-[10px] font-extrabold uppercase tracking-wider text-indigo-500 block">Cách nói tự nhiên hơn</span>
                                            <p class="font-bold text-indigo-950">${esc(fb.naturalSuggestion)}</p>
                                        </div>
                                        <button type="button" onclick="if(typeof speakText==='function') speakText('${safeJsStr(fb.naturalSuggestion)}', this, 0.9, { forceTTS: true })"
                                            class="w-8 h-8 rounded-full bg-white hover:bg-indigo-600 text-indigo-600 hover:text-white border border-indigo-200 flex items-center justify-center shrink-0 transition-all cursor-pointer" title="Nghe câu tự nhiên">
                                            <i class="fa-solid fa-volume-high text-xs"></i>
                                        </button>
                                    </div>
                                ` : ''}

                                ${fb.explanationVi ? `
                                    <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">
                                        <i class="fa-solid fa-comment-dots text-indigo-500 mr-1.5"></i>${esc(fb.explanationVi)}
                                    </p>
                                ` : ''}
                            </div>

                            ${(fb.srsSyncStatus === 'created' || fb.srsSyncStatus === 'updated') ? `
                                <div class="p-3 rounded-xl bg-emerald-100/80 border border-emerald-300/90 flex flex-wrap items-center justify-between gap-2 text-xs">
                                    <span class="font-extrabold text-emerald-900 flex items-center gap-1.5">
                                        <i class="fa-solid fa-circle-check text-emerald-600"></i>
                                        <span>${fb.srsSyncStatus === 'created'
                                            ? `Đã tự động lưu "${esc(activeTerm)}" &amp; câu của bạn vào Sổ tay (Hộp 1 SRS &amp; Podcast)`
                                            : `Đã tự động cập nhật câu đặt vào thẻ "${esc(activeTerm)}" trong Sổ tay (SRS &amp; Podcast)`}</span>
                                    </span>
                                    <button type="button" onclick="if(typeof switchTab==='function') switchTab('notebook');"
                                        class="px-2.5 py-1 rounded-lg bg-white hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-300 text-[11px] font-extrabold transition-all cursor-pointer shrink-0">
                                        Xem Sổ tay →
                                    </button>
                                </div>
                            ` : ''}

                            <!-- 2 nút hành động nhanh sau khi AI chấm -->
                            <div class="pt-3 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-2">
                                ${(!fb.isCorrect && fb.corrected && fb.corrected !== fb.sentence) ? `
                                    <button type="button" onclick="window.VA_WARMUP.applyCorrectedSentence('${safeJsStr(activeTerm)}')"
                                        class="px-3.5 py-2 rounded-xl bg-white hover:bg-emerald-50 text-emerald-700 border border-emerald-300 text-xs font-extrabold transition-all cursor-pointer">
                                        <i class="fa-solid fa-check-to-slot mr-1.5"></i>Áp dụng câu chuẩn &amp; Lưu SRS
                                    </button>
                                ` : `<span class="text-[11px] font-bold text-emerald-700"><i class="fa-solid fa-bookmark mr-1"></i>${fb.srsSyncStatus ? 'Đã đồng bộ tự động sang Sổ tay SRS' : 'Đã lưu kết quả chấm vào máy'}</span>`}
                                ${(() => {
                                    const curIdx = items.findIndex(it => it.term === activeTerm);
                                    const nextItem = (curIdx >= 0 && curIdx + 1 < items.length) ? items[curIdx + 1] : null;
                                    return nextItem ? `
                                        <button type="button" onclick="window.VA_WARMUP.goToNextSentenceTerm('${safeJsStr(activeTerm)}')"
                                            class="ml-auto px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-xs transition-all cursor-pointer">
                                            Sang từ "${esc(nextItem.term)}" <i class="fa-solid fa-arrow-right ml-1"></i>
                                        </button>
                                    ` : '';
                                })()}
                            </div>
                        </div>
                    `;
                }
            }

            bodyHtml = `
                <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
                    <p class="text-xs sm:text-sm font-bold text-slate-600">Chọn 1 từ bên dưới và tự đặt 1 câu tiếng Anh gắn với cuộc sống của chính bạn (Level 3):</p>
                    <div class="flex flex-wrap gap-1.5">${pills}</div>
                    ${activeItem ? `
                        <div class="p-3.5 rounded-xl bg-indigo-50/60 border border-indigo-100 space-y-1">
                            <div class="flex items-center justify-between">
                                <span class="font-extrabold text-sm sm:text-base text-indigo-900">${esc(activeItem.term)} — ${esc(activeItem.vi)}</span>
                                <span class="font-mono text-xs text-indigo-600">${esc(activeItem.ipa)}</span>
                            </div>
                            <p class="text-xs sm:text-sm text-slate-600 italic">Gợi ý mẫu: "${esc(activeItem.example)}"</p>
                        </div>
                        <textarea id="va-wu-sentence-input" rows="3"
                            class="w-full rounded-xl border border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 p-3 text-sm text-slate-800"
                            placeholder="Thử đặt 1 câu với '${esc(activeItem.term)}' bằng tiếng Anh...">${esc(savedVal)}</textarea>
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <span class="text-xs text-slate-400">Khi AI chấm đạt, từ &amp; câu của bạn tự động lưu sang Sổ tay → SRS &amp; Podcast.</span>
                            <div class="flex flex-wrap items-center gap-2">
                                <button type="button" onclick="window.VA_WARMUP.saveCustomSentence('${safeJsStr(activeItem.term)}')"
                                    class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-extrabold border border-slate-200 transition-all cursor-pointer">
                                    <i class="fa-solid fa-floppy-disk mr-1.5"></i>Lưu câu của tôi
                                </button>
                                <button type="button" onclick="window.VA_WARMUP.gradeSentenceWithAI('${safeJsStr(activeItem.term)}')"
                                    ${pageState.isGrading ? 'disabled' : ''}
                                    class="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 disabled:opacity-60 text-white text-xs sm:text-sm font-extrabold shadow-sm transition-all cursor-pointer">
                                    ${pageState.isGrading
                                        ? '<i class="fa-solid fa-spinner fa-spin mr-1.5"></i>Đang chấm câu...'
                                        : '<i class="fa-solid fa-wand-magic-sparkles mr-1.5"></i>AI Chấm câu'}
                                </button>
                            </div>
                        </div>
                        ${feedbackHtml}
                    ` : ''}
                </div>
            `;
        }

        const devBannerHtml = isDevPreviewActive()
       ? '<div class="rounded-2xl border border-amber-300 bg-amber-50 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold text-amber-900">' +
           '<span><i class="fa-solid fa-flask text-amber-600 mr-1.5"></i>Chế độ Test tác giả: Đang mở toàn bộ ' + packs.length + ' ngày có dữ liệu (người dùng thường vẫn khóa ' + FREE_DAYS_LIMIT + ' ngày đầu)</span>' +
           '<button type="button" onclick="window.VA_WARMUP.setDevPreview(false)" class="px-3 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white cursor-pointer">Về chế độ khóa 7 ngày</button>' +
         '</div>'
       : '';

        container.innerHTML = `
        ${devBannerHtml}
          <!-- Header Trang: 100 ngày làm chủ 1000 từ cốt lõi -->
            <div class="bg-gradient-to-r from-indigo-900 via-indigo-800 to-blue-800 rounded-3xl p-4 sm:p-6 text-white shadow-md space-y-3 sm:space-y-4">
                <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2.5 sm:gap-3">
                    <div class="space-y-0.5 sm:space-y-1">
                        <span class="text-[11px] sm:text-xs font-bold text-indigo-200 inline-flex items-center">
                            <i class="fa-solid fa-bolt text-amber-300 mr-1"></i>10 phút mỗi ngày • 10 từ + 2 Phrasal Verbs
                        </span>
                        <h2 class="text-lg sm:text-2xl font-extrabold tracking-tight leading-snug">100 ngày làm chủ 1000 từ cốt lõi</h2>
                    </div>
                    <div class="bg-white/15 backdrop-blur-xs rounded-xl sm:rounded-2xl px-3 py-1.5 sm:px-3.5 sm:py-2 flex sm:block items-center justify-between gap-2 sm:text-right shrink-0">
                        <p class="text-[10px] uppercase tracking-wider text-indigo-200 font-bold">Tiến độ của bạn</p>
                        <p class="text-xs sm:text-base font-extrabold text-white">${stats.completedDaysCount}/${stats.availableDays} ngày • ${stats.checkedCount}/${stats.totalItems} mục</p>
                    </div>
                </div>

                <!-- Điều hướng theo 15 Tuần + tối đa 7 ngày/tuần -->
                <div class="space-y-2 sm:space-y-2.5">
                    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <div class="flex items-center gap-1.5 w-full sm:w-auto flex-nowrap">
                            <button type="button" onclick="window.VA_WARMUP.stepWeek(-1)"
                                ${currentWeek <= 1 ? 'disabled' : ''}
                                class="w-8 h-8 rounded-xl bg-white/15 hover:bg-white/25 disabled:opacity-40 disabled:cursor-not-allowed text-white flex items-center justify-center transition-all cursor-pointer shrink-0"
                                title="Tuần trước">
                                <i class="fa-solid fa-chevron-left text-xs"></i>
                            </button>
                            <select id="va-wu-week-select" onchange="window.VA_WARMUP.selectWeek(this.value)"
                                class="flex-1 min-w-0 sm:flex-none bg-white/15 hover:bg-white/20 text-white border border-white/25 rounded-xl px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-extrabold focus:outline-none focus:ring-2 focus:ring-amber-300 cursor-pointer truncate">
                                ${weekOptionsHtml}
                            </select>
                            <button type="button" onclick="window.VA_WARMUP.stepWeek(1)"
                                ${currentWeek >= TOTAL_WEEKS ? 'disabled' : ''}
                                class="w-8 h-8 rounded-xl bg-white/15 hover:bg-white/25 disabled:opacity-40 disabled:cursor-not-allowed text-white flex items-center justify-center transition-all cursor-pointer shrink-0"
                                title="Tuần sau">
                                <i class="fa-solid fa-chevron-right text-xs"></i>
                            </button>
                            <span class="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 text-[11px] font-bold text-indigo-100 shrink-0">
                                <i class="fa-solid fa-calendar-week text-amber-300 text-[10px]"></i>
                                <span>Tuần ${currentWeek}/${TOTAL_WEEKS} • Xong ${weekStats.doneCount}/${weekStats.totalInWeek} ngày</span>
                            </span>
                        </div>
                        ${pack.day !== suggestedDay ? `
                            <button type="button" onclick="window.VA_WARMUP.jumpToSuggestedDay()"
                                class="self-start sm:self-auto px-2.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-900 text-[11px] font-extrabold shadow-xs transition-all flex items-center gap-1 cursor-pointer shrink-0">
                                <i class="fa-solid fa-location-crosshairs text-[10px]"></i>
                                <span>Về Ngày ${suggestedDay}</span>
                            </button>
                        ` : ''}
                    </div>

                    <!-- Dải chip tổng quan 15 Tuần (chỉ hiện trên Tablet/Desktop để tránh 2 thanh cuộn trên Mobile) -->
                    <div id="va-wu-week-strip" class="hidden sm:flex va-wu-days-scroll items-center gap-1 overflow-x-auto py-0.5 pb-1 scroll-smooth">
                        ${weekChipsHtml}
                    </div>

                    <!-- Dải ngày của Tuần đang chọn (tối đa 7 ngày + Mini-Story Tuần) -->
                    <div class="relative pt-1.5 border-t border-white/15">
                        <div id="va-wu-day-pills" class="va-wu-days-scroll flex items-center gap-1.5 overflow-x-auto py-1 px-0.5 pr-6 scroll-smooth">
                            ${dayPillsHtml}
                            ${miniStoryPillHtml}
                            ${lockedPillHtml}
                        </div>
                        <div class="pointer-events-none absolute top-1.5 right-0 bottom-0 w-7 bg-gradient-to-l from-blue-800 to-transparent rounded-r-xl sm:hidden"></div>
                    </div>
                </div>
            </div>

            <!-- Khối nội dung Ngày đang chọn -->
            <div class="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
                <div class="px-5 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3 bg-slate-50/70">
                    <div>
                        <span class="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600">Tuần ${currentWeek}/${TOTAL_WEEKS} • Ngày ${pack.day} / ${TOTAL_ROADMAP_DAYS}</span>
                        <h3 class="text-base sm:text-lg font-extrabold text-slate-900">${esc(pack.title)}</h3>
                        <p class="text-xs text-slate-500">${esc(pack.subtitle)}</p>
                    </div>
                    <div class="flex flex-wrap items-center gap-2">
                        <button type="button" onclick="window.VA_WARMUP.startAudioDrillForDay(${pack.day})"
                            class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs sm:text-sm font-extrabold border border-indigo-200 transition-all cursor-pointer">
                            <i class="fa-solid fa-headphones"></i>
                            <span>Nghe–Nói 12 câu</span>
                        </button>
                        ${isDayDone ? `
                            <span class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs sm:text-sm font-extrabold">
                                <i class="fa-solid fa-circle-check text-emerald-600"></i>
                                <span>Đã xong Ngày ${pack.day}</span>
                            </span>
                            ${pack.day < packs.length ? `
                                <button type="button" onclick="window.VA_WARMUP.handleDayStatusClick(${pack.day})"
                                    class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-sm transition-all cursor-pointer">
                                    <span>Sang Ngày ${pack.day + 1}</span>
                                    <i class="fa-solid fa-arrow-right text-xs"></i>
                                </button>
                           ` : (!isUnlockedAll() ? `
                                <button type="button" onclick="window.VA_WARMUP.showProUnlockInfo('${isTrialCompleted() ? 'completed_trial' : 'locked_day'}')"
                                    class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-xs sm:text-sm font-extrabold shadow-sm transition-all cursor-pointer">
                                    <i class="fa-solid fa-crown text-xs"></i>
                                    <span>Mở khóa Ngày ${FREE_DAYS_LIMIT + 1}</span>
                                </button>
                            ` : '')}
                        ` : `
                            <button type="button" onclick="window.VA_WARMUP.handleDayStatusClick(${pack.day})"
                                class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 text-xs sm:text-sm font-extrabold transition-all cursor-pointer"
                                title="Tích thuộc đủ ${items.length} mục bên dưới để tự động hoàn thành">
                                <i class="fa-regular fa-circle-check text-slate-400"></i>
                                <span>Tiến độ: ${doneCount}/${items.length}</span>
                            </button>
                        `}
                    </div>
                </div>

                <!-- Thanh 4 Tab -->
                <div class="px-4 sm:px-5 pt-3.5 pb-2 bg-slate-50/40">
                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5 bg-slate-200/75 p-1 rounded-2xl max-w-2xl">
                        ${tabBtn('learn', 'fa-book-open', `Học (${doneCount}/${items.length})`)}
                        ${tabBtn('review', 'fa-rotate-left', `Ôn cũ (${reviewPacks.length})`)}
                        ${tabBtn('dictation', 'fa-keyboard', `Nghe chép`)}
                        ${tabBtn('sentence', 'fa-pen-nib', 'Đặt câu')}
                    </div>
                </div>

                <!-- Nội dung Tab -->
                <div class="p-4 sm:p-5 bg-slate-50/40">
                    ${bodyHtml}
                </div>
            </div>

            ${miniStoryBannerHtml}

            ${!isUnlockedAll() ? `
            <!-- Banner định hướng mở khóa 100 ngày (chuẩn bị cho bản Next.js) -->
            <div class="bg-gradient-to-r ${isTrialCompleted() ? 'from-emerald-50 via-white to-amber-50 border-emerald-200/90' : 'from-amber-50 via-white to-indigo-50 border-amber-200/80'} rounded-2xl border p-4 flex flex-wrap items-center justify-between gap-3">
                <div class="flex items-center gap-3 min-w-0">
                    <div class="w-10 h-10 rounded-xl ${isTrialCompleted() ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'} flex items-center justify-center shrink-0">
                        <i class="fa-solid ${isTrialCompleted() ? 'fa-trophy' : 'fa-crown'}"></i>
                    </div>
                    <div class="min-w-0">
                        <p class="font-extrabold text-sm text-slate-900">
                            ${isTrialCompleted()
                                ? `Chúc mừng bạn đã hoàn thành ${FREE_DAYS_LIMIT} ngày đầu (${stats.checkedCount}/${stats.totalItems} mục)!`
                                : 'Mở khóa trọn bộ 100 ngày (1000 từ cốt lõi + 200 Phrasal Verbs)'}
                        </p>
                        <p class="text-xs text-slate-600">
                            ${isTrialCompleted()
                                ? `Sẵn sàng giữ vững đà học để chinh phục tiếp Ngày ${FREE_DAYS_LIMIT + 1}–${TOTAL_ROADMAP_DAYS} kèm Audio thu âm sẵn &amp; AI Chấm câu tích hợp.`
                                : `Chinh phục trọn bộ Ngày ${FREE_DAYS_LIMIT + 1}–${TOTAL_ROADMAP_DAYS} kèm Audio thu âm chuẩn &amp; AI Chấm câu tích hợp trong phiên bản nâng cấp sắp tới.`}
                        </p>
                    </div>
                </div>
                <button type="button" onclick="window.VA_WARMUP.showProUnlockInfo('${isTrialCompleted() ? 'completed_trial' : 'auto'}')"
                    class="px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-xs font-extrabold shadow-xs transition-all shrink-0 cursor-pointer">
                    ${isTrialCompleted() ? `Mở khóa Ngày ${FREE_DAYS_LIMIT + 1}–${TOTAL_ROADMAP_DAYS}` : 'Xem quyền lợi bản Pro'}
                </button>
            </div>
           ` : ''}
        `;
        scrollActiveWeekChipIntoView();
    }

    function renderAll() {
        loadProgress();
        renderHomeShortcut();
        renderWarmupPage();
        const homeView = document.getElementById('view-home');
        if (homeView && !homeView.classList.contains('hidden') && typeof global.renderHomeDashboard === 'function') {
            global.renderHomeDashboard();
        }
    }

    function injectWarmupStyles() {
        if (document.getElementById('va-warmup-inline-style')) return;
        const st = document.createElement('style');
        st.id = 'va-warmup-inline-style';
        st.textContent = `
            .va-wu-days-scroll {
                scrollbar-width: thin;
                scrollbar-color: rgba(255,255,255,0.45) rgba(255,255,255,0.12);
            }
            .va-wu-days-scroll::-webkit-scrollbar {
                height: 6px;
            }
            .va-wu-days-scroll::-webkit-scrollbar-track {
                background: rgba(255,255,255,0.12);
                border-radius: 999px;
            }
            .va-wu-days-scroll::-webkit-scrollbar-thumb {
                background: rgba(255,255,255,0.48);
                border-radius: 999px;
            }
                @media (max-width: 639px) {
                .va-wu-days-scroll {
                    scrollbar-width: none;
                }
                .va-wu-days-scroll::-webkit-scrollbar {
                    display: none;
                }
            }
            @keyframes vaWuPopIn {
                from { opacity: 0; transform: translateY(10px) scale(0.97); }
                to { opacity: 1; transform: translateY(0) scale(1); }
            }
            .va-wu-modal-card {
                animation: vaWuPopIn 0.22s ease-out;
            }
        `;
        document.head.appendChild(st);
    }

    document.addEventListener('DOMContentLoaded', () => {
        injectWarmupStyles();
        loadProgress();
        renderAll();
    });

    loadProgress();

// ==================== 4. POPUP LUYỆN PHÁT ÂM CÂU VÍ DỤ (FULL MÀN HÌNH - 1 LUỒNG WHISPER AI) ====================
    const STT_WORKER_URL = 'https://stt.vietanhmaster.com';
    const STT_WORKER_BACKUP_URL = 'https://vietanh-stt.trandangvietkm.workers.dev';
    const STT_MAX_RECORD_MS = 18000;   // Giới hạn 18 giây/câu để luôn gọn nhẹ < 1.5MB
    const STT_REQUEST_TIMEOUT_MS = 18000;

    let speechModalState = {
        isOpen: false,
        day: 1,
        audioId: '',
        speed: 0.85,
        isRecording: false,
        isAnalyzing: false,
        isReplaying: false,
        recordSec: 0,
        heardText: '',
        errorMsg: '',
        wordResults: [],
        totalPercent: 0,
        recordedAudioUrl: null,
        recordedMime: '',
        mediaRecorder: null,
        mediaStream: null,
        audioChunks: [],
        replayPlayer: null,
        recordTimer: null,
        maxRecordTimer: null,
        audioCtx: null,
        vadRafId: null,
        abortController: null,
        sessionId: 0
    };

    const SPEECH_NUM_MAP = {
        zero: '0', one: '1', two: '2', three: '3', four: '4', five: '5',
        six: '6', seven: '7', eight: '8', nine: '9', ten: '10', eleven: '11', twelve: '12'
    };

    function isIOSDevice() {
        return /iPad|iPhone|iPod/.test(navigator.userAgent) ||
            (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    }

    function normalizeSpeechSentence(raw) {
        let s = String(raw || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
        s = s.replace(/[’‘`]/g, "'");
        s = s.replace(/\bi'm\b/g, 'i am')
            .replace(/\b(you|we|they)'re\b/g, '$1 are')
            .replace(/\b(he|she|it)'s\b/g, '$1 is')
            .replace(/\b(i|you|we|they|he|she|it)'ll\b/g, '$1 will')
            .replace(/\b(i|you|we|they)'ve\b/g, '$1 have')
            .replace(/\bwon't\b/g, 'will not')
            .replace(/\bcan't\b/g, 'cannot')
            .replace(/\bdon't\b/g, 'do not')
            .replace(/\bdoesn't\b/g, 'does not')
            .replace(/\bdidn't\b/g, 'did not')
            .replace(/\bisn't\b/g, 'is not')
            .replace(/\baren't\b/g, 'are not')
            .replace(/\bwasn't\b/g, 'was not')
            .replace(/\bweren't\b/g, 'were not');
        s = s.replace(/\b(\d{1,2}):00\b/g, '$1')
            .replace(/\b(\d{1,2})\s*(a\.?m\.?|p\.?m\.?)\b/gi, '$1 $2')
            .replace(/\ba\.m\.?/gi, 'am')
            .replace(/\bp\.m\.?/gi, 'pm');
        s = s.replace(/\b(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\b/g, m => SPEECH_NUM_MAP[m] || m);
        return s.replace(/[^a-z0-9'\s]/g, ' ').replace(/\s+/g, ' ').trim();
    }

    function calcWordSimilarity(a, b) {
        const s1 = normalizeSpeechSentence(a).replace(/\s+/g, '');
        const s2 = normalizeSpeechSentence(b).replace(/\s+/g, '');
        if (!s1 || !s2) return 0;
        if (s1 === s2) return 100;
        const m = s1.length, n = s2.length;
        const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
        for (let i = 0; i <= m; i++) dp[i][0] = i;
        for (let j = 0; j <= n; j++) dp[0][j] = j;
        for (let i = 1; i <= m; i++) {
            for (let j = 1; j <= n; j++) {
                const cost = s1[i - 1] === s2[j - 1] ? 0 : 1;
                dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
            }
        }
        return Math.max(0, Math.round((1 - dp[m][n] / Math.max(m, n)) * 100));
    }

    function evaluateWarmupSpeech(targetSentence, spokenText) {
        const targetWords = String(targetSentence || '').trim().split(/\s+/).filter(Boolean);
        const spokenNormWords = normalizeSpeechSentence(spokenText).split(' ').filter(Boolean);
        if (targetWords.length === 0) return { wordResults: [], totalPercent: 0 };
        if (spokenNormWords.length === 0) {
            return { wordResults: targetWords.map(w => ({ word: w, score: 0 })), totalPercent: 0 };
        }

        // Gióng hàng từ theo đúng thứ tự câu mẫu (DP alignment)
        const targetNorms = targetWords.map(w => normalizeSpeechSentence(w).replace(/\s+/g, ''));
        const m = targetNorms.length;
        const n = spokenNormWords.length;
        const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

        for (let i = 1; i <= m; i++) {
            for (let j = 1; j <= n; j++) {
                const sim = calcWordSimilarity(targetNorms[i - 1], spokenNormWords[j - 1]);
                const matchVal = sim >= 45 ? dp[i - 1][j - 1] + sim : -1;
                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1], matchVal);
            }
        }

        const scores = new Array(m).fill(0);
        let i = m, j = n;
        while (i > 0 && j > 0) {
            const sim = calcWordSimilarity(targetNorms[i - 1], spokenNormWords[j - 1]);
            if (sim >= 45 && dp[i][j] === dp[i - 1][j - 1] + sim) {
                scores[i - 1] = sim;
                i--;
                j--;
            } else if (dp[i - 1][j] >= dp[i][j - 1]) {
                i--;
            } else {
                j--;
            }
        }

        const wordResults = targetWords.map((w, idx) => ({ word: w, score: scores[idx] }));
        const totalPercent = Math.round(scores.reduce((sum, sc) => sum + sc, 0) / m);
        return { wordResults, totalPercent };
    }

    function clearSpeechTimersAndVad() {
        if (speechModalState.recordTimer) {
            clearInterval(speechModalState.recordTimer);
            speechModalState.recordTimer = null;
        }
        if (speechModalState.maxRecordTimer) {
            clearTimeout(speechModalState.maxRecordTimer);
            speechModalState.maxRecordTimer = null;
        }
        if (speechModalState.vadRafId) {
            cancelAnimationFrame(speechModalState.vadRafId);
            speechModalState.vadRafId = null;
        }
        if (speechModalState.audioCtx) {
            const ctx = speechModalState.audioCtx;
            speechModalState.audioCtx = null;
            try { ctx.close(); } catch (e) {}
        }
    }

    function abortPendingSttRequest() {
        if (speechModalState.abortController) {
            try { speechModalState.abortController.abort(); } catch (e) {}
            speechModalState.abortController = null;
        }
    }

    function stopActiveAudioBeforeMic() {
        try { if (global.speechSynthesis) global.speechSynthesis.cancel(); } catch (e) {}
        try {
            document.querySelectorAll('audio').forEach(a => {
                try { a.pause(); } catch (e) {}
            });
        } catch (e) {}
        if (speechModalState.replayPlayer) {
            try { speechModalState.replayPlayer.pause(); } catch (e) {}
            speechModalState.replayPlayer = null;
            speechModalState.isReplaying = false;
        }
    }

    function releaseMediaStream(streamRef = null) {
        const s = streamRef || speechModalState.mediaStream;
        if (s) {
            try { s.getTracks().forEach(t => t.stop()); } catch (e) {}
            if (!streamRef || speechModalState.mediaStream === streamRef) {
                speechModalState.mediaStream = null;
            }
        }
    }

    function stopWarmupMic(skipRender = false) {
        clearSpeechTimersAndVad();
        speechModalState.isRecording = false;

        const mr = speechModalState.mediaRecorder;
        if (mr && mr.state !== 'inactive') {
            try {
                mr.stop();
            } catch (e) {
                releaseMediaStream();
                speechModalState.mediaRecorder = null;
            }
        } else {
            releaseMediaStream();
            speechModalState.mediaRecorder = null;
        }

        if (!skipRender && speechModalState.isOpen) renderSpeechPracticeModal();
    }

    function handleSpeechModalEsc(e) {
        if (e.key === 'Escape') closeSpeechPractice();
    }

    function closeSpeechPractice() {
        speechModalState.sessionId++;
        abortPendingSttRequest();
        speechModalState.isAnalyzing = false;
        stopWarmupMic(true);
        stopActiveAudioBeforeMic();
        if (speechModalState.recordedAudioUrl) {
            try { URL.revokeObjectURL(speechModalState.recordedAudioUrl); } catch (e) {}
            speechModalState.recordedAudioUrl = null;
        }
        speechModalState.isOpen = false;
        const modal = document.getElementById('va-wu-speech-modal');
        if (modal) modal.remove();
        document.body.style.overflow = '';
        document.removeEventListener('keydown', handleSpeechModalEsc);
        renderWarmupPage();
    }

    function getSpeechModalContext() {
        const pack = getPackByDay(speechModalState.day);
        const list = getDictationItems(pack);
        const idx = list.findIndex(it => it.audioId === speechModalState.audioId);
        const safeIdx = idx >= 0 ? idx : 0;
        return { pack, list, idx: safeIdx, item: list[safeIdx] || null };
    }

    function openSpeechPractice(day, audioId) {
        speechModalState.sessionId++;
        abortPendingSttRequest();
        speechModalState.isAnalyzing = false;
        stopWarmupMic(true);
        stopActiveAudioBeforeMic();
        if (speechModalState.recordedAudioUrl) {
            try { URL.revokeObjectURL(speechModalState.recordedAudioUrl); } catch (e) {}
            speechModalState.recordedAudioUrl = null;
        }
        speechModalState.isOpen = true;
        speechModalState.day = Number(day) || progress.activeDay;
        speechModalState.audioId = String(audioId || '');
        speechModalState.recordSec = 0;
        speechModalState.heardText = '';
        speechModalState.errorMsg = '';
        speechModalState.wordResults = [];
        speechModalState.totalPercent = 0;

        document.body.style.overflow = 'hidden';
        document.addEventListener('keydown', handleSpeechModalEsc);
        renderSpeechPracticeModal();
    }

    function stepWarmupSpeechItem(dir) {
        const { pack, list, idx } = getSpeechModalContext();
        if (!pack || list.length === 0) return;
        const nextIdx = (idx + dir + list.length) % list.length;
        openSpeechPractice(pack.day, list[nextIdx].audioId);
    }

    function cycleWarmupSpeechSpeed() {
        const speeds = [0.7, 0.85, 1.0];
        const i = speeds.indexOf(speechModalState.speed);
        speechModalState.speed = speeds[(i + 1) % speeds.length];
        renderSpeechPracticeModal();
        playWarmupSpeechSample();
    }

    function playWarmupSpeechSample(btnEl = null) {
        const { item } = getSpeechModalContext();
        if (!item || typeof global.speakText !== 'function') return;
        if (speechModalState.isRecording) {
            speechModalState.sessionId++;
            stopWarmupMic();
        }
        stopActiveAudioBeforeMic();
        global.speakText(item.example, btnEl, speechModalState.speed, { audioId: item.audioId });
    }

    function startSilenceAutoStop(stream, currentSessionId) {
        try {
            const AudioCtx = global.AudioContext || global.webkitAudioContext;
            if (!AudioCtx) return;
            const ctx = new AudioCtx();
            speechModalState.audioCtx = ctx;
            if (ctx.state === 'suspended') ctx.resume().catch(() => {});

            const source = ctx.createMediaStreamSource(stream);
            const analyser = ctx.createAnalyser();
            analyser.fftSize = 1024;
            source.connect(analyser);

            const data = new Uint8Array(analyser.fftSize);
            const startedAt = Date.now();
            let speechFrames = 0;
            let hasSpoken = false;
            let silenceStart = 0;

            const tick = () => {
                if (!speechModalState.isRecording || speechModalState.sessionId !== currentSessionId) return;
                analyser.getByteTimeDomainData(data);
                let sum = 0;
                for (let k = 0; k < data.length; k++) {
                    const v = (data[k] - 128) / 128;
                    sum += v * v;
                }
                const rms = Math.sqrt(sum / data.length);
                const now = Date.now();

                // Chỉ kích hoạt tự dừng sau khi đã nói rõ ràng ít nhất ~250ms và im lặng 2.2 giây
                if (now - startedAt > 600) {
                    if (rms > 0.022) {
                        speechFrames++;
                        if (speechFrames >= 8) hasSpoken = true;
                        silenceStart = 0;
                    } else if (hasSpoken && rms < 0.013) {
                        if (!silenceStart) silenceStart = now;
                        if (now - silenceStart >= 2200) {
                            stopWarmupMic();
                            return;
                        }
                    }
                }
                speechModalState.vadRafId = requestAnimationFrame(tick);
            };
            speechModalState.vadRafId = requestAnimationFrame(tick);
        } catch (e) {
            // Không ảnh hưởng nếu trình duyệt hạn chế AudioContext; người dùng vẫn bấm nút dừng bình thường
        }
    }

    async function postAudioToWhisperWorker(url, blob, signal) {
        const res = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': blob.type || 'application/octet-stream' },
            body: blob,
            signal
        });
        let data = null;
        try { data = await res.json(); } catch (e) {}
        if (!res.ok || !data || !data.ok) {
            const err = new Error((data && data.error) ? data.error : `HTTP ${res.status}`);
            err.status = res.status;
            throw err;
        }
        return String(data.text || '').trim();
    }

    async function analyzeRecordedAudioWithWhisper(blob, currentSessionId, item) {
        speechModalState.isAnalyzing = true;
        speechModalState.errorMsg = '';
        speechModalState.heardText = 'Đang gửi bản thu cho AI Whisper phân tích phát âm...';
        if (speechModalState.isOpen) renderSpeechPracticeModal();

        abortPendingSttRequest();
        const controller = new AbortController();
        speechModalState.abortController = controller;
        const timeoutId = setTimeout(() => {
            try { controller.abort(); } catch (e) {}
        }, STT_REQUEST_TIMEOUT_MS);

        try {
            let transcript = '';
            try {
                transcript = await postAudioToWhisperWorker(STT_WORKER_URL, blob, controller.signal);
            } catch (primaryErr) {
                // Nếu lỗi mạng/DNS ở tên miền phụ thì tự thử lại qua đường link workers.dev dự phòng
                if (!primaryErr.status && primaryErr.name !== 'AbortError') {
                    transcript = await postAudioToWhisperWorker(STT_WORKER_BACKUP_URL, blob, controller.signal);
                } else {
                    throw primaryErr;
                }
            }

            if (speechModalState.sessionId !== currentSessionId) return;

            if (!transcript) {
                speechModalState.heardText = '';
                speechModalState.wordResults = [];
                speechModalState.totalPercent = 0;
                speechModalState.errorMsg = 'AI chưa nghe rõ câu tiếng Anh trong bản thu. Bạn có thể bấm NGHE LẠI GIỌNG BẠN để kiểm tra hoặc bấm ĐỌC THỬ lại nhé!';
            } else {
                const evalRes = evaluateWarmupSpeech(item.example, transcript);
                speechModalState.heardText = transcript;
                speechModalState.wordResults = evalRes.wordResults;
                speechModalState.totalPercent = evalRes.totalPercent;
                speechModalState.errorMsg = '';

                const prevBest = Number(progress.speechBestScores[item.audioId]) || 0;
                if (evalRes.totalPercent > prevBest) {
                    progress.speechBestScores[item.audioId] = evalRes.totalPercent;
                    saveProgress();
                }
            }
        } catch (err) {
            if (speechModalState.sessionId !== currentSessionId) return;
            speechModalState.heardText = '';
            if (err && err.name === 'AbortError') {
                speechModalState.errorMsg = 'Kết nối tới máy chủ chấm phát âm quá lâu. Bạn hãy kiểm tra mạng và bấm ĐỌC LẠI nhé!';
            } else if (!navigator.onLine) {
                speechModalState.errorMsg = 'Thiết bị đang ngoại tuyến (Offline). Bạn vẫn nghe lại được bản ghi vừa thu; hãy bật mạng để AI chấm điểm.';
            } else if (err && err.status === 413) {
                speechModalState.errorMsg = 'Đoạn thu âm quá dài (vượt 1.5MB). Hãy đọc gọn câu mẫu trong dưới 15 giây nhé!';
            } else {
                speechModalState.errorMsg = 'Hệ thống AI chấm phát âm đang bận tạm thời. Bạn hãy thử bấm ĐỌC LẠI sau vài giây nhé!';
            }
        } finally {
            clearTimeout(timeoutId);
            if (speechModalState.abortController === controller) {
                speechModalState.abortController = null;
            }
            if (speechModalState.sessionId === currentSessionId) {
                speechModalState.isAnalyzing = false;
                if (speechModalState.isOpen) renderSpeechPracticeModal();
            }
        }
    }

    function updateSpeechEvalDom() {
        const { item } = getSpeechModalContext();
        if (!item) return;

        const pillsEl = document.getElementById('va-wu-sp-pills');
        const heardEl = document.getElementById('va-wu-sp-heard');
        const pctEl = document.getElementById('va-wu-sp-pct');
        const barEl = document.getElementById('va-wu-sp-bar');
        const bestEl = document.getElementById('va-wu-sp-best');
        const statusEl = document.getElementById('va-wu-sp-status');
        const replayWrap = document.getElementById('va-wu-sp-replay-wrap');
        const errEl = document.getElementById('va-wu-sp-err');

        if (pillsEl) {
            if (speechModalState.wordResults.length) {
                pillsEl.classList.remove('hidden');
                pillsEl.innerHTML = speechModalState.wordResults.map(r => {
                    let cls = 'bg-rose-50 text-rose-700 border-rose-200';
                    if (r.score >= 80) cls = 'bg-emerald-50 text-emerald-700 border-emerald-200';
                    else if (r.score >= 50) cls = 'bg-amber-50 text-amber-800 border-amber-200';
                    return `<span class="inline-flex flex-col items-center px-2.5 py-1 rounded-xl border text-xs font-extrabold ${cls}">
                        <span>${esc(r.word)}</span>
                        <span class="text-[10px] opacity-80">${r.score}%</span>
                    </span>`;
                }).join('');
            } else {
                pillsEl.classList.add('hidden');
                pillsEl.innerHTML = '';
            }
        }

        if (heardEl) {
            heardEl.textContent = speechModalState.heardText || 'Bấm nút ĐỌC THỬ ở trên và đọc to câu tiếng Anh...';
        }

        const pct = speechModalState.totalPercent;
        const barColor = pct >= 80 ? 'bg-emerald-500' : (pct >= 50 ? 'bg-amber-500' : 'bg-rose-500');
        if (pctEl) pctEl.textContent = `${pct}%`;
        if (barEl) {
            barEl.className = `h-full ${barColor} rounded-full transition-all duration-300`;
            barEl.style.width = `${pct}%`;
        }

        if (statusEl) {
            if (speechModalState.isRecording) {
                statusEl.className = 'inline-block px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-rose-100 text-rose-700';
                statusEl.textContent = `ĐANG THU ÂM • ${speechModalState.recordSec}s`;
            } else if (speechModalState.isAnalyzing) {
                statusEl.className = 'inline-block px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-indigo-100 text-indigo-700';
                statusEl.textContent = 'WHISPER AI ĐANG CHẤM...';
            } else {
                statusEl.className = 'inline-block px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-emerald-100 text-emerald-800';
                statusEl.textContent = 'WHISPER AI SẴN SÀNG';
            }
        }

        const bestScore = Number(progress.speechBestScores[item.audioId]) || 0;
        if (bestEl) {
            if (bestScore > 0) {
                bestEl.classList.remove('hidden');
                bestEl.textContent = `Cao nhất: ${bestScore}%`;
            } else {
                bestEl.classList.add('hidden');
            }
        }

        if (replayWrap) {
            replayWrap.innerHTML = speechModalState.recordedAudioUrl ? `
                <button type="button" onclick="window.VA_WARMUP.replayWarmupVoice(this)"
                    class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${speechModalState.isReplaying ? 'bg-rose-100 text-rose-700' : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700'}">
                    <i class="fa-solid ${speechModalState.isReplaying ? 'fa-stop' : 'fa-play'} text-[10px]"></i>
                    <span>${speechModalState.isReplaying ? 'ĐANG PHÁT...' : 'NGHE LẠI GIỌNG BẠN'}</span>
                </button>
            ` : '';
        }

        if (errEl) {
            if (speechModalState.errorMsg) {
                errEl.classList.remove('hidden');
                errEl.innerHTML = `<i class="fa-solid fa-triangle-exclamation mr-1.5"></i>${esc(speechModalState.errorMsg)}`;
            } else {
                errEl.classList.add('hidden');
                errEl.innerHTML = '';
            }
        }
    }

    async function toggleWarmupMic() {
        if (speechModalState.isAnalyzing) return;

        if (speechModalState.isRecording) {
            stopWarmupMic();
            return;
        }

        if (window.location.protocol === 'file:') {
            speechModalState.errorMsg = 'Bạn đang mở trực tiếp file HTML (file://). Hãy chạy qua http://localhost:8000 (hoặc bản web HTTPS) để trình duyệt cấp quyền Micro!';
            renderSpeechPracticeModal();
            return;
        }

        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
            speechModalState.errorMsg = 'Trình duyệt hiện tại chưa hỗ trợ ghi âm (MediaRecorder). Hãy mở bằng Safari mới nhất hoặc Chrome.';
            renderSpeechPracticeModal();
            return;
        }

        const { item } = getSpeechModalContext();
        if (!item) return;

        stopActiveAudioBeforeMic();
        abortPendingSttRequest();
        if (speechModalState.recordedAudioUrl) {
            try { URL.revokeObjectURL(speechModalState.recordedAudioUrl); } catch (e) {}
            speechModalState.recordedAudioUrl = null;
        }

        const currentSessionId = ++speechModalState.sessionId;
        speechModalState.errorMsg = '';
        speechModalState.wordResults = [];
        speechModalState.totalPercent = 0;
        speechModalState.recordSec = 0;

        let stream = null;
        try {
            try {
                stream = await navigator.mediaDevices.getUserMedia({
                    audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
                });
            } catch (constraintErr) {
                // Dự phòng cho các thiết bị không chấp nhận cấu hình lọc âm nâng cao
                if (constraintErr && (constraintErr.name === 'OverconstrainedError' || constraintErr.name === 'TypeError')) {
                    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
                } else {
                    throw constraintErr;
                }
            }
        } catch (err) {
            if (speechModalState.sessionId !== currentSessionId) return;
            const name = err?.name || '';
            if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
                speechModalState.errorMsg = 'Ứng dụng chưa được cấp quyền Micro. Hãy vào Cài đặt Safari/Trình duyệt → Micro → chọn Cho phép rồi thử lại.';
            } else if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
                speechModalState.errorMsg = 'Không tìm thấy Micro trên thiết bị.';
            } else {
                speechModalState.errorMsg = 'Không thể mở Micro lúc này (có thể ứng dụng khác đang dùng mic). Hãy thử bấm ĐỌC THỬ lại!';
            }
            if (speechModalState.isOpen) renderSpeechPracticeModal();
            return;
        }

        // Nếu người dùng đã đóng popup hoặc đổi câu trong lúc chờ cấp quyền mic
        if (!speechModalState.isOpen || speechModalState.sessionId !== currentSessionId) {
            releaseMediaStream(stream);
            return;
        }

        speechModalState.mediaStream = stream;
        speechModalState.audioChunks = [];

        const mimeCandidates = isIOSDevice()
            ? ['audio/mp4', 'audio/mp4;codecs=mp4a.40.2', 'audio/webm;codecs=opus', 'audio/webm']
            : ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'];

        const pickedMime = typeof MediaRecorder.isTypeSupported === 'function'
            ? (mimeCandidates.find(t => MediaRecorder.isTypeSupported(t)) || '')
            : '';

        let mr;
        try {
            mr = pickedMime ? new MediaRecorder(stream, { mimeType: pickedMime }) : new MediaRecorder(stream);
        } catch (e) {
            mr = new MediaRecorder(stream);
        }

        speechModalState.mediaRecorder = mr;
        speechModalState.isRecording = true;
        speechModalState.heardText = 'Đang thu giọng đọc của bạn... Đọc xong hãy bấm Dừng (hoặc im lặng 2 giây để tự chấm).';

        mr.ondataavailable = (ev) => {
            if (ev.data && ev.data.size > 0) speechModalState.audioChunks.push(ev.data);
        };

        mr.onstop = () => {
            clearSpeechTimersAndVad();
            releaseMediaStream(stream);
            if (speechModalState.mediaRecorder === mr) speechModalState.mediaRecorder = null;
            speechModalState.isRecording = false;

            // Nếu đã chuyển câu hoặc đóng popup thì bỏ qua không gửi chấm
            if (!speechModalState.isOpen || speechModalState.sessionId !== currentSessionId) return;

            const finalMime = mr.mimeType || pickedMime || (isIOSDevice() ? 'audio/mp4' : 'audio/webm');
            const blob = new Blob(speechModalState.audioChunks, { type: finalMime });

            if (!blob || blob.size < 500) {
                speechModalState.heardText = '';
                speechModalState.errorMsg = 'Đoạn thu âm quá ngắn — hãy bấm ĐỌC THỬ, đọc to rõ trọn câu rồi mới bấm dừng nhé!';
                renderSpeechPracticeModal();
                return;
            }

            if (speechModalState.recordedAudioUrl) {
                try { URL.revokeObjectURL(speechModalState.recordedAudioUrl); } catch (e) {}
            }
            speechModalState.recordedAudioUrl = URL.createObjectURL(blob);
            speechModalState.recordedMime = finalMime;

            if (blob.size > 1_450_000) {
                speechModalState.heardText = '';
                speechModalState.errorMsg = 'Bản thu vượt quá 1.5MB. Bạn vẫn nghe lại được ở nút trên; hãy bấm ĐỌC LẠI ngắn gọn hơn để AI chấm nhé!';
                renderSpeechPracticeModal();
                return;
            }

            analyzeRecordedAudioWithWhisper(blob, currentSessionId, item);
        };

        mr.onerror = () => {
            if (speechModalState.sessionId !== currentSessionId) return;
            speechModalState.errorMsg = 'Có lỗi nhỏ trong lúc thu âm. Hãy bấm ĐỌC THỬ lại nhé!';
            stopWarmupMic();
        };

        try {
            // Không truyền timeslice để iOS Safari xuất trọn 1 file MP4 hoàn chỉnh, không bị vỡ âm
            mr.start();
            renderSpeechPracticeModal();

            // Đếm giây thu âm trên nút & tự dừng an toàn ở mốc 18 giây
            speechModalState.recordTimer = setInterval(() => {
                if (!speechModalState.isRecording || speechModalState.sessionId !== currentSessionId) return;
                speechModalState.recordSec++;
                const lbl = document.getElementById('va-wu-sp-mic-label');
                if (lbl) lbl.textContent = `ĐANG THU ${speechModalState.recordSec}s... (BẤM ĐỂ CHẤM)`;
                const statusEl = document.getElementById('va-wu-sp-status');
                if (statusEl) statusEl.textContent = `ĐANG THU ÂM • ${speechModalState.recordSec}s`;
            }, 1000);

            speechModalState.maxRecordTimer = setTimeout(() => {
                if (speechModalState.isRecording && speechModalState.sessionId === currentSessionId) {
                    stopWarmupMic();
                }
            }, STT_MAX_RECORD_MS);

            // Tự động phát hiện im lặng ~2.2s sau khi người học đọc xong
            startSilenceAutoStop(stream, currentSessionId);
        } catch (e) {
            releaseMediaStream(stream);
            speechModalState.isRecording = false;
            speechModalState.errorMsg = 'Không khởi động được bộ ghi âm. Hãy thử bấm ĐỌC THỬ lại nhé!';
            renderSpeechPracticeModal();
        }
    }

    function replayWarmupVoice() {
        if (speechModalState.isReplaying && speechModalState.replayPlayer) {
            try { speechModalState.replayPlayer.pause(); } catch (e) {}
            speechModalState.replayPlayer = null;
            speechModalState.isReplaying = false;
            updateSpeechEvalDom();
            return;
        }

        if (!speechModalState.recordedAudioUrl) {
            if (typeof global.showToast === 'function') {
                global.showToast('Chưa có bản ghi âm. Hãy bấm ĐỌC THỬ và đọc to câu trước nhé!', 'info');
            }
            return;
        }

        try {
            stopActiveAudioBeforeMic();
            const audio = new Audio(speechModalState.recordedAudioUrl);
            audio.volume = 1.0;
            audio.playsInline = true;
            speechModalState.replayPlayer = audio;
            speechModalState.isReplaying = true;
            updateSpeechEvalDom();

            const resetReplay = () => {
                if (speechModalState.replayPlayer === audio) {
                    speechModalState.replayPlayer = null;
                    speechModalState.isReplaying = false;
                    if (speechModalState.isOpen) updateSpeechEvalDom();
                }
            };
            audio.onended = resetReplay;
            audio.onerror = () => {
                resetReplay();
                if (typeof global.showToast === 'function') {
                    global.showToast('Không phát được bản ghi âm này. Hãy bấm ĐỌC LẠI để thu bản mới nhé!', 'warning');
                }
            };

            const playPromise = audio.play();
            if (playPromise && typeof playPromise.catch === 'function') {
                playPromise.catch(() => {
                    resetReplay();
                    if (typeof global.showToast === 'function') {
                        global.showToast('Trình duyệt đang chặn phát âm thanh. Hãy bấm lại nút NGHE LẠI GIỌNG BẠN!', 'warning');
                    }
                });
            }
        } catch (e) {
            speechModalState.isReplaying = false;
            updateSpeechEvalDom();
        }
    }

    function renderSpeechPracticeModal() {
        if (!speechModalState.isOpen) return;
        const { pack, list, idx, item } = getSpeechModalContext();
        if (!pack || !item) return;

        let modal = document.getElementById('va-wu-speech-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'va-wu-speech-modal';
            modal.className = 'fixed inset-0 z-50 bg-slate-50 flex flex-col overflow-hidden';
            document.body.appendChild(modal);
        }

        const words = String(item.example || '').trim().split(/\s+/).filter(Boolean);
        const ipaTokens = String(item.exampleIpa || '').replace(/^\/|\/$/g, '').trim().split(/\s+/).filter(Boolean);
        const alignIpa = ipaTokens.length === words.length;

        const wordBoxesHtml = words.map((w, i) => {
            const clean = safeJsStr(w.replace(/[^a-zA-Z0-9'-]/g, '') || w);
            const wIpa = alignIpa ? `/${ipaTokens[i]}/` : '';
            return `
                <button type="button" onclick="if(typeof speakText==='function') speakText('${clean}', this, 0.9, { forceTTS: true })"
                    class="px-3 py-2 rounded-2xl bg-white hover:bg-indigo-50 border border-indigo-100 hover:border-indigo-300 shadow-2xs transition-all text-center cursor-pointer">
                    <span class="block text-sm sm:text-base font-extrabold text-slate-900">${esc(w)}</span>
                    ${wIpa ? `<span class="block font-mono text-[11px] text-slate-400 mt-0.5">${esc(wIpa)}</span>` : ''}
                </button>
            `;
        }).join('');

        let micBtnCls = 'bg-white hover:bg-rose-50 text-rose-600 border border-rose-200';
        let micIcon = 'fa-microphone';
        let micLabel = speechModalState.wordResults.length ? 'ĐỌC LẠI' : 'ĐỌC THỬ';
        if (speechModalState.isRecording) {
            micBtnCls = 'bg-rose-500 hover:bg-rose-600 text-white animate-pulse';
            micIcon = 'fa-stop';
            micLabel = speechModalState.recordSec > 0
                ? `ĐANG THU ${speechModalState.recordSec}s... (BẤM ĐỂ CHẤM)`
                : 'ĐANG THU... (BẤM ĐỂ CHẤM)';
        } else if (speechModalState.isAnalyzing) {
            micBtnCls = 'bg-indigo-600 text-white opacity-90 cursor-wait';
            micIcon = 'fa-spinner fa-spin';
            micLabel = 'AI ĐANG CHẤM...';
        }

        modal.innerHTML = `
            <div class="bg-white border-b border-slate-200 px-4 sm:px-6 py-3 flex items-center justify-between gap-3 shrink-0">
                <div class="min-w-0">
                    <span class="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600">
                        Ngày ${pack.day} • Câu ${idx + 1}/${list.length} • Luyện phát âm
                    </span>
                    <h3 class="text-sm sm:text-base font-extrabold text-slate-900 truncate">
                        ${esc(item.term)} <span class="font-semibold text-emerald-700">— ${esc(item.vi)}</span>
                    </h3>
                </div>
                <button type="button" onclick="window.VA_WARMUP.closeSpeechPractice()"
                    class="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center shrink-0 transition-all cursor-pointer" title="Đóng (Esc)">
                    <i class="fa-solid fa-xmark text-base"></i>
                </button>
            </div>

            <div class="flex-1 overflow-y-auto p-4 sm:p-6">
                <div class="max-w-3xl mx-auto space-y-4">
                    <div class="bg-indigo-50/50 rounded-3xl border-2 border-indigo-200/80 p-4 sm:p-6 space-y-4 shadow-xs">
                        <div class="flex flex-wrap items-center justify-between gap-2.5">
                            <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-100 text-indigo-700 text-xs font-extrabold">
                                <i class="fa-regular fa-circle-dot"></i>
                                <span>Câu mẫu &amp; Luyện phát âm</span>
                            </span>
                            <div class="flex flex-wrap items-center gap-2">
                                <button type="button" onclick="window.VA_WARMUP.toggleWarmupMic()" ${speechModalState.isAnalyzing ? 'disabled' : ''}
                                    class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold shadow-sm transition-all cursor-pointer ${micBtnCls}">
                                    <i class="fa-solid ${micIcon}"></i>
                                    <span id="va-wu-sp-mic-label">${micLabel}</span>
                                </button>
                                <button type="button" onclick="window.VA_WARMUP.cycleWarmupSpeechSpeed()"
                                    class="px-3 py-2 rounded-full bg-white hover:bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-extrabold transition-all cursor-pointer">
                                    ${speechModalState.speed}x
                                </button>
                                <button type="button" onclick="window.VA_WARMUP.playWarmupSpeechSample(this)"
                                    class="w-9 h-9 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center shadow-sm transition-all cursor-pointer" title="Nghe câu mẫu">
                                    <i class="fa-solid fa-volume-high text-xs"></i>
                                </button>
                            </div>
                        </div>

                        <div class="flex flex-wrap gap-2 pt-1">${wordBoxesHtml}</div>
                        ${!alignIpa && item.exampleIpa ? `<p class="font-mono text-xs sm:text-sm text-indigo-600">${esc(item.exampleIpa)}</p>` : ''}
                        <p class="text-xs sm:text-sm text-slate-600 italic">"${esc(item.exampleVi)}"</p>

                        <p class="text-xs font-bold text-indigo-600/90 pt-2 border-t border-indigo-200/60">
                            <i class="fa-regular fa-hand-pointer mr-1"></i>Mẹo: Chạm trực tiếp vào bất kỳ ô từ vựng nào ở trên để nghe phát âm lẻ.
                        </p>

                        <div class="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-xs space-y-4">
                            <div class="flex items-center justify-between border-b border-slate-100 pb-3">
                                <span class="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                                    <span class="w-2 h-2 rounded-full bg-indigo-500"></span>
                                    KẾT QUẢ PHÁT ÂM (AI):
                                </span>
                                <div id="va-wu-sp-replay-wrap"></div>
                            </div>

                            <div id="va-wu-sp-err" class="hidden p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900"></div>

                            <div id="va-wu-sp-pills" class="hidden flex flex-wrap gap-2"></div>

                            <div class="bg-slate-50 px-3.5 py-2.5 rounded-xl border border-slate-200/60 text-xs sm:text-sm text-slate-600 italic">
                                Hệ thống nghe thành: <strong id="va-wu-sp-heard" class="text-indigo-700 not-italic"></strong>
                            </div>

                            <div class="flex items-center justify-between pt-2 border-t border-slate-100">
                                <div class="space-y-1">
                                    <span class="text-[11px] font-bold uppercase text-slate-400 block">SO KHỚP CÂU MẪU</span>
                                    <div class="flex items-center gap-1.5">
                                        <span id="va-wu-sp-status" class="inline-block px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-emerald-100 text-emerald-800">WHISPER AI SẴN SÀNG</span>
                                        <span id="va-wu-sp-best" class="hidden inline-block px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-indigo-100 text-indigo-700"></span>
                                    </div>
                                </div>
                                <div class="text-right">
                                    <span class="text-[10px] font-bold uppercase text-slate-400 block">GIỐNG</span>
                                    <span id="va-wu-sp-pct" class="text-2xl sm:text-3xl font-extrabold text-indigo-600">0%</span>
                                    <div class="w-28 h-1.5 bg-slate-100 rounded-full overflow-hidden mt-1 ml-auto">
                                        <div id="va-wu-sp-bar" class="h-full bg-rose-500 rounded-full transition-all duration-300" style="width: 0%"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="bg-white border-t border-slate-200 px-4 sm:px-6 py-3 shrink-0">
                <div class="max-w-3xl mx-auto flex items-center justify-between gap-3">
                    <button type="button" onclick="window.VA_WARMUP.stepWarmupSpeechItem(-1)"
                        class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-extrabold transition-all cursor-pointer">
                        <i class="fa-solid fa-arrow-left mr-1.5"></i>Câu trước
                    </button>
                    <button type="button" onclick="window.VA_WARMUP.stepWarmupSpeechItem(1)"
                        class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold shadow-xs transition-all cursor-pointer">
                        Câu tiếp <i class="fa-solid fa-arrow-right ml-1.5"></i>
                    </button>
                </div>
            </div>
        `;

        updateSpeechEvalDom();
    }

    global.VA_WARMUP = {
        renderAll,
        setDevPreview,
        getHomeSummary,
        renderHomeShortcut,
        renderWarmupPage,
        openWarmupPage,
        selectActiveDay,
        selectWeek,
        stepWeek,
        jumpToSuggestedDay,
        notifyUpcomingMiniStory,
        setPageTab,
        toggleReviewAccordion,
        toggleItemChecked,
        handleDayStatusClick,
        scrollDayPills,
        completeDay,
        startAudioDrillForDay,
        selectSentenceTerm,
        saveCustomSentence,
        applyCorrectedSentence,
        goToNextSentenceTerm,
        gradeSentenceWithAI,
        playWarmupDictationAudio,
        selectDictationIndex,
        cycleWarmupDictationSpeed,
        toggleWarmupDictationPeek,
        checkWarmupDictation,
        revealNextWarmupDictationHint,
        handleWarmupDictationKeydown,
        openGeminiSettingsShortcut,
        showProUnlockInfo,
        closeProUpgradeModal,
        handleProUpgradeAction,
        openSpeechPractice,
        closeSpeechPractice,
        toggleWarmupMic,
        replayWarmupVoice,
        cycleWarmupSpeechSpeed,
        playWarmupSpeechSample,
        stepWarmupSpeechItem
    };
})(window);
