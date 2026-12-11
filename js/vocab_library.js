/**
 * MODULE TRANG TỪ ĐIỂN OXFORD 3.000+ ĐỘC LẬP (js/vocab_library.js)
 * - Tự động gắn nút "Từ điển" lên thanh Header (cạnh nút Sổ tay)
 * - Gồm 3 tab chuyên biệt:
 *    1. Khám phá 3K (Lọc A1-C1, Từ loại, A-Z, Tìm nhanh, Phân trang 30 từ/trang, Lưu 1 chạm)
 *    2. Flashcard ngẫu nhiên (Lật thẻ ngẫu nhiên từ kho 3.299 từ theo trình độ, nghe loa & lưu nhanh)
 *    3. Phản xạ 60s (Lối vào Mini-game tốc độ + Kỷ lục cá nhân)
 */

(function () {
    const PAGE_SIZE = 30;

    let currentDictTab = 'browse'; // 'browse' | 'flashcard' | 'quiz'

    let libState = {
        level: 'A1',
        letter: 'ALL',
        hideSaved: false,
        page: 1
    };

    let fcState = {
        level: 'A1',
        mode: localStorage.getItem('va_fc_mode') || 'en_vi', // 'en_vi' | 'vi_en' | 'audio'
        autoSpeak: localStorage.getItem('va_fc_auto_speak') !== '0',
        hideSaved: true,
        currentItem: null,
        history: [],
        flipped: false,
        seenCount: 0
    };

    let pvState = {
        level: 'ALL',     // 'ALL' | 'A1' | 'A2'
        topic: 'ALL',     // 'ALL' | 'daily' | 'office' | 'travel' | 'food_shop'
        search: '',
        hideSaved: false,
        page: 1
    };

    const PV_TOPIC_LABELS = {
        daily: 'Hằng ngày',
        office: 'Công sở',
        travel: 'Du lịch',
        food_shop: 'Ăn uống & Mua sắm'
    };

    function getAllPhrasalVerbs() {
        if (!Array.isArray(window.VA_PHRASAL_VERBS)) return [];
        return window.VA_PHRASAL_VERBS
            .filter(item => item && item.term && item.vi)
            .map(item => ({
                id: item.id || '',
                term: String(item.term).trim(),
                termLower: String(item.term).trim().toLowerCase(),
                baseVerb: String(item.baseVerb || '').trim(),
                pos: item.pos || 'phr.v',
                ipa: item.ipa || '',
                level: String(item.level || 'A2').toUpperCase(),
                topic: item.topic || 'daily',
                separable: Boolean(item.separable),
                vi: String(item.vi).trim(),
                example: item.example || '',
                exampleVi: item.exampleVi || '',
                note: item.note || '',
                meanings: Array.isArray(item.meanings) ? item.meanings : []
            }));
    }

    let cachedAllEntries = null;

    function getAllDictionaryEntries() {
        if (cachedAllEntries) return cachedAllEntries;
        if (typeof window.VA_DICTIONARY_CORE !== 'object' || !window.VA_DICTIONARY_CORE) return [];

        cachedAllEntries = Object.entries(window.VA_DICTIONARY_CORE)
            .map(([word, data]) => ({
                word: word.trim(),
                wordLower: word.trim().toLowerCase(),
                ipa: (data && data.ipa) || '',
                pos: (data && data.pos) || '',
                vi: (data && data.vi) || '',
                level: ((data && data.level) || 'B1').toUpperCase(),
                example: (data && data.example) || '',
                exampleVi: (data && data.exampleVi) || ''
            }))
            .sort((a, b) => a.wordLower.localeCompare(b.wordLower));

        return cachedAllEntries;
    }

    function getSavedWordSet() {
        try {
            const list = (window.VA_STORAGE && window.VA_STORAGE.vocab && typeof window.VA_STORAGE.vocab.getAll === 'function')
                ? window.VA_STORAGE.vocab.getAll()
                : (JSON.parse(localStorage.getItem('va_vocab_bank')) || []);
            const set = new Set();
            list.forEach(item => {
                if (!item) return;
                if (item.en) set.add(String(item.en).trim().toLowerCase());
                if (item.lemma) set.add(String(item.lemma).trim().toLowerCase());
                if (Array.isArray(item.linkedForms)) {
                    item.linkedForms.forEach(f => {
                        const val = String((f && f.form) || f || '').trim().toLowerCase();
                        if (val) set.add(val);
                    });
                }
            });
            return set;
        } catch (e) {
            return new Set();
        }
    }

    function escHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    // ==================== 1. GẮN NÚT "TỪ ĐIỂN" LÊN HEADER & TẠO TRANG #view-dictionary ====================
    function injectDictionaryNavAndView() {
        // Đổi tiêu đề Sổ tay cho gọn và chuẩn nghĩa
        const nbView = document.getElementById('view-notebook');
        if (nbView) {
            const h2 = nbView.querySelector('h2');
            if (h2 && h2.textContent.includes('Sổ tay mẫu câu')) {
                h2.innerHTML = `<i class="fa-solid fa-bookmark text-indigo-600 mr-2"></i>Sổ tay của tôi`;
            }
        }

        // Gắn nút "Từ điển" ngay cạnh nút "Sổ tay" trên Header
        if (!document.getElementById('nav-dictionary-btn')) {
            const nbBadge = document.getElementById('notebook-badge');
            const nbNavBtn = nbBadge ? nbBadge.closest('button') : null;
            if (nbNavBtn && nbNavBtn.parentElement) {
                const dictBtn = document.createElement('button');
                dictBtn.id = 'nav-dictionary-btn';
                dictBtn.type = 'button';
                dictBtn.setAttribute('onclick', "switchTab('dictionary')");
                dictBtn.className = "inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold text-slate-600 hover:text-emerald-700 hover:bg-emerald-50 transition-all shrink-0";
                dictBtn.title = "Từ điển Oxford 3.000+ & Luyện từ";
                dictBtn.innerHTML = `<i class="fa-solid fa-book-atlas text-emerald-500"></i><span class="hidden md:inline">Từ điển</span>`;
                nbNavBtn.insertAdjacentElement('afterend', dictBtn);
            }
        }

        // Tạo khung trang #view-dictionary trong <main>
        const mainEl = document.querySelector('main');
        if (mainEl && !document.getElementById('view-dictionary')) {
            const sec = document.createElement('section');
            sec.id = 'view-dictionary';
            sec.className = 'hidden space-y-5 animate-fade-in';
            mainEl.appendChild(sec);
        }
    }

    // ==================== 2. ĐIỀU HƯỚNG TAB TRONG TRANG TỪ ĐIỂN ====================
    function autoSpeakDictFlashcard(delayMs = 80) {
        if (currentDictTab !== 'flashcard' || !fcState.currentItem) return;
        const word = fcState.currentItem.word;
        if (!word) return;
        setTimeout(() => {
            if (currentDictTab === 'flashcard' && typeof speakText === 'function') {
                speakText(word, null, 0.9);
            }
        }, delayMs);
    }

    window.switchDictionarySubTab = function (subTab) {
        currentDictTab = subTab;
        if (subTab === 'flashcard' && !fcState.currentItem) {
            pickRandomDictFlashcard(false, false);
        }
        renderDictionaryPage();
        if (subTab === 'flashcard' && fcState.mode === 'audio') {
            autoSpeakDictFlashcard(120);
        }
    };

    // --- Các hàm lọc của Tab Khám phá 3K ---
    window.setVocabLibLevel = function (lv) { libState.level = lv; libState.page = 1; renderDictionaryPage(); };
    window.setVocabLibLetter = function (letter) { libState.letter = letter; libState.page = 1; renderDictionaryPage(); };
    window.setVocabLibSearch = function (val) {
        const nextQ = String(val || '').trim();
        if (nextQ && !libState.search && libState.level !== 'ALL') {
            libState.level = 'ALL';
        }
        libState.search = nextQ;
        libState.page = 1;
        renderDictionaryPage(true);
    };
    window.toggleVocabLibHideSaved = function () { libState.hideSaved = !libState.hideSaved; libState.page = 1; renderDictionaryPage(); };
    window.setVocabLibPage = function (newPage) {
        libState.page = Math.max(1, newPage);
        renderDictionaryPage();
        const viewEl = document.getElementById('view-dictionary');
        if (viewEl) viewEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    // --- Các hàm của Tab Flashcard sàng lọc 3K ---
    function pickRandomDictFlashcard(shouldRender = true, pushHistory = true) {
        const all = getAllDictionaryEntries();
        const savedSet = getSavedWordSet();

        let pool = fcState.level === 'ALL' ? all : all.filter(e => e.level === fcState.level);
        if (fcState.hideSaved && pool.length > 0) {
            const unsavedPool = pool.filter(e => !savedSet.has(e.wordLower));
            if (unsavedPool.length > 0) {
                pool = unsavedPool;
            }
        }

        if (pool.length === 0) {
            fcState.currentItem = null;
        } else {
            if (pushHistory && fcState.currentItem) {
                fcState.history.push(fcState.currentItem);
                if (fcState.history.length > 30) fcState.history.shift();
            }

            let next = pool[Math.floor(Math.random() * pool.length)];
            if (pool.length > 1 && fcState.currentItem && next.wordLower === fcState.currentItem.wordLower) {
                next = pool[Math.floor(Math.random() * pool.length)];
            }
            fcState.currentItem = next;
            fcState.flipped = false;
            fcState.seenCount += 1;
        }

        if (shouldRender) {
            renderDictionaryPage();
            if (fcState.mode === 'audio') {
                autoSpeakDictFlashcard(100);
            }
        }
    }

    window.setDictFlashcardLevel = function (lv) {
        fcState.level = lv;
        pickRandomDictFlashcard(true, true);
    };

    window.setDictFlashcardMode = function (mode) {
        if (!['en_vi', 'vi_en', 'audio'].includes(mode)) return;
        fcState.mode = mode;
        localStorage.setItem('va_fc_mode', mode);
        fcState.flipped = false;
        renderDictionaryPage();
        if (mode === 'audio') {
            autoSpeakDictFlashcard(100);
        }
    };

    window.toggleDictFlashcardAutoSpeak = function () {
        fcState.autoSpeak = !fcState.autoSpeak;
        localStorage.setItem('va_fc_auto_speak', fcState.autoSpeak ? '1' : '0');
        renderDictionaryPage();
        if (typeof showToast === 'function') {
            showToast(fcState.autoSpeak ? "🔊 Đã bật tự động phát âm khi lật thẻ" : "🔇 Đã tắt tự động phát âm khi lật thẻ", "info");
        }
    };

    window.toggleDictFlashcardHideSaved = function () {
        fcState.hideSaved = !fcState.hideSaved;
        const savedSet = getSavedWordSet();
        if (fcState.hideSaved && fcState.currentItem && savedSet.has(fcState.currentItem.wordLower)) {
            pickRandomDictFlashcard(true, false);
        } else {
            renderDictionaryPage();
        }
    };

    window.flipDictFlashcard = function () {
        fcState.flipped = !fcState.flipped;
        renderDictionaryPage();
        if (fcState.flipped && fcState.autoSpeak) {
            autoSpeakDictFlashcard(60);
        }
    };

    window.prevDictFlashcard = function () {
        if (!Array.isArray(fcState.history) || fcState.history.length === 0) return;
        fcState.currentItem = fcState.history.pop();
        fcState.flipped = false;
        renderDictionaryPage();
        if (fcState.mode === 'audio') {
            autoSpeakDictFlashcard(100);
        }
    };

    window.nextRandomDictFlashcard = function () {
        pickRandomDictFlashcard(true, true);
    };

    window.saveAndNextDictFlashcard = function () {
        const item = fcState.currentItem;
        if (!item) return;
        const savedSet = getSavedWordSet();
        if (!savedSet.has(item.wordLower)) {
            window.saveVocabLibWord(encodeURIComponent(item.word), null);
        }
        pickRandomDictFlashcard(true, true);
    };

    // Phím tắt nhanh cho Flashcard 3K trên máy tính: Space (Lật), S (Lưu & Tiếp), → (Đã biết), ← (Thẻ trước), R (Nghe lại)
    document.addEventListener('keydown', (e) => {
        if (currentDictTab !== 'flashcard' || !fcState.currentItem) return;
        const dictView = document.getElementById('view-dictionary');
        if (!dictView || dictView.classList.contains('hidden')) return;

        const tag = (document.activeElement && document.activeElement.tagName || '').toUpperCase();
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag) || (document.activeElement && document.activeElement.isContentEditable)) return;

        if (e.code === 'Space' || e.key === ' ') {
            e.preventDefault();
            window.flipDictFlashcard();
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            window.nextRandomDictFlashcard();
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            window.prevDictFlashcard();
        } else if (e.key === 's' || e.key === 'S') {
            e.preventDefault();
            window.saveAndNextDictFlashcard();
        } else if (e.key === 'r' || e.key === 'R') {
            if (fcState.mode === 'vi_en' && !fcState.flipped) return;
            e.preventDefault();
            autoSpeakDictFlashcard(0);
        }
    });


    // --- Các hàm lọc & lưu của Tab Phrasal Verbs ---
    window.setDictPvLevel = function (lv) { pvState.level = lv; pvState.page = 1; renderDictionaryPage(); };
    window.setDictPvTopic = function (tp) { pvState.topic = tp; pvState.page = 1; renderDictionaryPage(); };
    window.setDictPvSearch = function (val) {
        pvState.search = String(val || '');
        pvState.page = 1;
        const resultsWrap = document.getElementById('dict-pv-results-wrap');
        if (resultsWrap) {
            const savedSet = new Set();
            try {
                const bank = JSON.parse(localStorage.getItem('va_vocab_bank') || '[]');
                bank.forEach(v => { if (v && v.en) savedSet.add(String(v.en).trim().toLowerCase()); });
            } catch (e) {}
            const temp = document.createElement('div');
            temp.innerHTML = buildPhrasalVerbsTabHTML(savedSet);
            const freshWrap = temp.querySelector('#dict-pv-results-wrap');
            if (freshWrap) {
                resultsWrap.innerHTML = freshWrap.innerHTML;
                return;
            }
        }
        renderDictionaryPage(false, true);
    };
    window.toggleDictPvHideSaved = function () { pvState.hideSaved = !pvState.hideSaved; pvState.page = 1; renderDictionaryPage(); };
    window.setDictPvPage = function (newPage) {
        pvState.page = Math.max(1, newPage);
        renderDictionaryPage();
        const viewEl = document.getElementById('view-dictionary');
        if (viewEl) viewEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    window.savePhrasalVerbWord = function (encodedTerm, btnEl) {
        const term = decodeURIComponent(encodedTerm || '').trim();
        if (!term) return;
        const pv = getAllPhrasalVerbs().find(item => item.termLower === term.toLowerCase());
        if (!pv) return;

        const res = (window.VA_STORAGE && window.VA_STORAGE.vocab && typeof window.VA_STORAGE.vocab.saveNormalized === 'function')
            ? window.VA_STORAGE.vocab.saveNormalized({
                en: pv.term,
                vi: pv.vi,
                ipa: pv.ipa || '',
                pos: pv.pos || 'phr.v',
                level: pv.level || 'A2',
                emoji: '🔗',
                topic: 'Phrasal Verbs',
                exampleEn: pv.example || '',
                exampleVi: pv.exampleVi || '',
                note: pv.note || '',
                source: 'phrasal_verbs'
            }, { xp: 2, syncUI: true })
            : { added: false, merged: false };

        if (!res.added && !res.merged) {
            if (typeof showToast === 'function') showToast(`Cụm "${pv.term}" đã có sẵn trong Sổ tay!`, 'info');
            return;
        }

        if (btnEl) {
            btnEl.className = "px-2.5 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-xs inline-flex items-center gap-1 shrink-0";
            btnEl.innerHTML = `<i class="fa-solid fa-check text-[10px]"></i><span>Đã lưu</span>`;
            btnEl.onclick = null;
        }

        if (typeof showToast === 'function') {
            showToast(`✨ Đã lưu cụm "${pv.term}" vào Sổ tay của bạn (+2 XP)!`, 'success');
        }
    };

    // --- Phát âm & Lưu từ 1 chạm ---
    window.speakVocabLibWord = function (encodedWord, btnEl) {
        const word = decodeURIComponent(encodedWord || '').trim();
        if (word && typeof speakText === 'function') {
            speakText(word, btnEl, 0.9);
        }
    };
    window.speakVocabLibExample = function (encodedExample, btnEl) {
        const text = decodeURIComponent(encodedExample || '').trim();
        if (text && typeof speakText === 'function') {
            speakText(text, btnEl, 0.92);
        }
    };

    window.saveVocabLibWord = function (encodedWord, btnEl) {
        const word = decodeURIComponent(encodedWord || '').trim();
        if (!word || !window.VA_DICTIONARY_CORE) return;

        const entry = window.VA_DICTIONARY_CORE[word.toLowerCase()];
        if (!entry) return;

        const res = (window.VA_STORAGE && window.VA_STORAGE.vocab && typeof window.VA_STORAGE.vocab.saveNormalized === 'function')
            ? window.VA_STORAGE.vocab.saveNormalized({
                en: word,
                vi: entry.vi || '',
                ipa: entry.ipa || '',
                pos: entry.pos || '',
                level: (entry.level || 'B1').toUpperCase(),
                emoji: '📖',
                topic: 'Oxford 3000',
                exampleEn: entry.example || '',
                exampleVi: entry.exampleVi || '',
                source: 'dictionary_core'
            }, { xp: 2, syncUI: true })
            : { added: false, merged: false, card: { en: word } };

        if (!res.added && !res.merged) {
            if (typeof showToast === 'function') showToast(`Từ "${(res.card && res.card.en) || word}" đã có sẵn trong Sổ tay!`, 'info');
            return;
        }

        if (btnEl) {
            btnEl.className = "px-2.5 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-xs inline-flex items-center gap-1 shrink-0";
            btnEl.innerHTML = `<i class="fa-solid fa-check text-[10px]"></i><span>Đã lưu</span>`;
            btnEl.onclick = null;
        }

        if (typeof showToast === 'function') {
            showToast(`✨ Đã lưu "${(res.card && res.card.en) || word}" vào Sổ tay của bạn (+2 XP)!`, 'success');
        }
    };

    // ==================== 3. VẼ NỘI DUNG TỪNG TAB ====================
    function buildBrowseTabHTML(allEntries, savedSet) {
        const levelPool = libState.level === 'ALL' ? allEntries : allEntries.filter(e => e.level === libState.level);
        const savedInLevel = levelPool.filter(e => savedSet.has(e.wordLower)).length;
        const progressPct = levelPool.length > 0 ? Math.round((savedInLevel / levelPool.length) * 100) : 0;

        const filtered = levelPool.filter(item => {
            if (libState.letter !== 'ALL' && !item.wordLower.startsWith(libState.letter.toLowerCase())) return false;
            if (libState.hideSaved && savedSet.has(item.wordLower)) return false;
            return true;
        });

        const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
        if (libState.page > totalPages) libState.page = totalPages;
        const startIdx = (libState.page - 1) * PAGE_SIZE;
        const pageItems = filtered.slice(startIdx, startIdx + PAGE_SIZE);

        const levels = ['ALL', 'A1', 'A2', 'B1', 'B2', 'C1'];
        const letters = ['ALL', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];

        const levelBtnsHTML = levels.map(lv => `
            <button type="button" onclick="setVocabLibLevel('${lv}')" class="px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all ${libState.level === lv ? 'bg-indigo-600 text-white shadow-2xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">
                ${lv === 'ALL' ? 'Tất cả' : lv}
            </button>
        `).join('');

        const letterBtnsHTML = letters.map(ch => `
            <button type="button" onclick="setVocabLibLetter('${ch}')" class="px-2 py-1 rounded-lg text-[11px] font-bold shrink-0 transition-all ${libState.letter === ch ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-700'}">
                ${ch === 'ALL' ? 'A–Z' : ch}
            </button>
        `).join('');

        const cardsHTML = pageItems.length === 0
            ? `<div class="col-span-1 md:col-span-2 bg-white rounded-3xl border border-slate-200 p-8 text-center text-sm text-slate-500">Không có từ nào khớp với bộ lọc hiện tại.</div>`
            : pageItems.map(item => {
                const isSaved = savedSet.has(item.wordLower);
                const encoded = encodeURIComponent(item.word);
                const saveBtn = isSaved
                    ? `<span class="px-2.5 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-xs inline-flex items-center gap-1 shrink-0"><i class="fa-solid fa-check text-[10px]"></i>Đã lưu</span>`
                    : `<button type="button" onclick="saveVocabLibWord('${encoded}', this)" class="px-2.5 py-1.5 rounded-xl bg-amber-50 hover:bg-indigo-600 text-amber-800 hover:text-white border border-amber-200 hover:border-indigo-600 font-bold text-xs inline-flex items-center gap-1 shrink-0 transition-all"><i class="fa-solid fa-plus text-[10px]"></i>Lưu</button>`;

                return `
                    <div class="bg-white p-4 rounded-2xl border border-slate-200/90 hover:border-indigo-300 shadow-2xs hover:shadow-sm transition-all flex flex-col justify-between gap-2.5">
                        <div class="flex items-start justify-between gap-2">
                            <div class="min-w-0 flex-1">
                                <div class="flex items-center gap-1.5 flex-wrap">
                                    <span class="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-indigo-50 text-indigo-700">${escHtml(item.level)}</span>
                                    ${item.pos ? `<span class="px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 text-slate-600">${escHtml(item.pos)}</span>` : ''}
                                </div>
                                <h4 class="text-base sm:text-lg font-extrabold text-indigo-950 mt-1 leading-snug">${escHtml(item.word)}</h4>
                                ${item.ipa ? `<p class="font-mono text-xs text-indigo-500">${escHtml(item.ipa)}</p>` : ''}
                                <p class="text-sm font-bold text-emerald-700 mt-1">${escHtml(item.vi)}</p>
                            </div>
                            <div class="flex items-center gap-1.5 shrink-0">
                                <button type="button" onclick="speakVocabLibWord('${encoded}', this)" class="w-8 h-8 rounded-full bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white flex items-center justify-center transition-all" title="Nghe phát âm">
                                    <i class="fa-solid fa-volume-high text-xs"></i>
                                </button>
                                <button type="button" onclick="if(typeof openWordDetailModal==='function') openWordDetailModal('${encoded}')" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-indigo-600 text-slate-600 hover:text-white flex items-center justify-center transition-all" title="Xem chi tiết nhiều nghĩa">
                                    <i class="fa-solid fa-circle-info text-xs"></i>
                                </button>
                                ${saveBtn}
                            </div>
                        </div>
                        ${item.example ? `
                            <div class="text-xs bg-slate-50 px-3 py-2 rounded-xl border border-slate-100 leading-relaxed flex items-center justify-between gap-2">
                                <div class="min-w-0 flex-1 space-y-0.5">
                                    <p class="text-slate-700 italic">"${escHtml(item.example)}"</p>
                                    ${item.exampleVi ? `<p class="text-[11px] text-slate-500">${escHtml(item.exampleVi)}</p>` : ''}
                                </div>
                                <button type="button" onclick="event.stopPropagation(); speakVocabLibExample('${encodeURIComponent(item.example)}', this)" class="w-7 h-7 rounded-full bg-white hover:bg-indigo-600 text-indigo-600 hover:text-white border border-slate-200 flex items-center justify-center shrink-0 transition-all cursor-pointer" title="Nghe câu ví dụ">
                                    <i class="fa-solid fa-volume-high text-[11px]"></i>
                                </button>
                            </div>
                        ` : ''}
                    </div>
                `;
            }).join('');

        const paginationHTML = totalPages > 1 ? `
            <div class="flex items-center justify-between gap-2 bg-white px-4 py-3 rounded-2xl border border-slate-200/80">
                <button type="button" onclick="setVocabLibPage(${libState.page - 1})" ${libState.page <= 1 ? 'disabled' : ''} class="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 disabled:opacity-40 disabled:pointer-events-none transition-all">
                    <i class="fa-solid fa-chevron-left mr-1"></i>Trang trước
                </button>
                <span class="text-xs font-extrabold text-slate-600">Trang ${libState.page} / ${totalPages} <span class="text-slate-400 font-medium">(${filtered.length} từ)</span></span>
                <button type="button" onclick="setVocabLibPage(${libState.page + 1})" ${libState.page >= totalPages ? 'disabled' : ''} class="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 disabled:opacity-40 disabled:pointer-events-none transition-all">
                    Trang sau<i class="fa-solid fa-chevron-right ml-1"></i>
                </button>
            </div>
        ` : '';

        return `
            <div class="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-2xs space-y-3.5">
                <!-- Thanh Tra nhanh 2 chiều tràn ngang 100% -->
                <button type="button" onclick="if (typeof openMiniLookup === 'function') openMiniLookup();"
                    class="w-full flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-indigo-50/70 text-slate-500 hover:text-indigo-700 text-xs sm:text-sm font-medium text-left border border-slate-200/80 hover:border-indigo-200 transition-all">
                    <i class="fa-solid fa-magnifying-glass text-indigo-500 text-xs sm:text-sm shrink-0"></i>
                    <span class="truncate">Tra nhanh từ Anh – Việt (3.299 từ)...</span>
                </button>

                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <p class="text-xs sm:text-sm text-slate-600">
                        Tiến độ lưu trình độ <strong>${libState.level === 'ALL' ? 'Toàn bộ' : libState.level}</strong>:
                        <strong class="text-emerald-700">${savedInLevel} / ${levelPool.length}</strong> từ (${progressPct}%)
                    </p>
                    <div class="w-full sm:w-44 h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div class="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all" style="width: ${progressPct}%"></div>
                    </div>
                </div>

                <!-- Hàng trình độ + nút Ẩn đã lưu căn gọn 2 bên -->
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex flex-wrap items-center gap-1.5">${levelBtnsHTML}</div>
                    <button type="button" onclick="toggleVocabLibHideSaved()" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition-all shrink-0 ${libState.hideSaved ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}">
                        <i class="fa-solid ${libState.hideSaved ? 'fa-eye-slash' : 'fa-eye'} mr-1"></i>Ẩn đã lưu
                    </button>
                </div>

                <div class="flex items-center gap-1 overflow-x-auto pb-1 pt-1 border-t border-slate-100">
                    ${letterBtnsHTML}
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">${cardsHTML}</div>
            ${paginationHTML}
        `;
    }
     
    function buildRandomFlashcardTabHTML(savedSet) {
        if (!fcState.currentItem) pickRandomDictFlashcard(false, false);
        const item = fcState.currentItem;
        const levels = ['ALL', 'A1', 'A2', 'B1', 'B2', 'C1'];

        const levelBar = levels.map(lv => `
            <button type="button" onclick="setDictFlashcardLevel('${lv}')" class="px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all ${fcState.level === lv ? 'bg-indigo-600 text-white shadow-2xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">
                ${lv === 'ALL' ? 'Ngẫu nhiên tất cả' : lv}
            </button>
        `).join('');

        const hasPrev = Array.isArray(fcState.history) && fcState.history.length > 0;
        const prevBtnHTML = `
            <button type="button" onclick="prevDictFlashcard()" ${hasPrev ? '' : 'disabled'}
                class="px-2.5 py-1 rounded-lg text-xs font-bold border transition-all inline-flex items-center gap-1 ${hasPrev ? 'bg-slate-50 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 border-slate-200 cursor-pointer' : 'bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed'}"
                title="Quay lại thẻ vừa lướt (Phím ←)">
                <i class="fa-solid fa-chevron-left text-[10px]"></i>
                <span>Thẻ trước</span>
            </button>
        `;

        if (!item) {
            return `<div class="bg-white rounded-3xl border border-slate-200 p-8 text-center text-sm text-slate-500">Không có dữ liệu từ vựng cho trình độ này.</div>`;
        }

        const encoded = encodeURIComponent(item.word);
        const isSaved = savedSet.has(item.wordLower);

        const modeBtnCls = (m) => fcState.mode === m
            ? 'px-3 py-1.5 rounded-xl text-xs font-extrabold bg-indigo-600 text-white shadow-2xs transition-all'
            : 'px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-white hover:text-indigo-700 transition-all';

        const studyModeBarHTML = `
            <div class="max-w-xl mx-auto flex flex-wrap items-center justify-between gap-2 bg-white px-3.5 py-2.5 rounded-2xl border border-slate-200/90 shadow-2xs">
                <div class="inline-flex items-center gap-1 bg-slate-100 p-1 rounded-xl flex-wrap">
                    <button type="button" onclick="setDictFlashcardMode('en_vi')" class="${modeBtnCls('en_vi')}" title="Hiện từ tiếng Anh (ẩn IPA) → Đoán cách đọc & nghĩa">
                        Anh → Việt
                    </button>
                    <button type="button" onclick="setDictFlashcardMode('vi_en')" class="${modeBtnCls('vi_en')}" title="Hiện nghĩa tiếng Việt → Tự bật ra từ tiếng Anh">
                        Việt → Anh
                    </button>
                    <button type="button" onclick="setDictFlashcardMode('audio')" class="${modeBtnCls('audio')}" title="Nghe phát âm → Đoán từ & nghĩa">
                        <i class="fa-solid fa-headphones mr-1 text-[11px]"></i>Nghe → Đoán
                    </button>
                </div>
                <div class="flex items-center gap-1.5 flex-wrap">
                    <button type="button" onclick="toggleDictFlashcardHideSaved()"
                        class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-extrabold border transition-all ${fcState.hideSaved ? 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100' : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'}"
                        title="Tự động bỏ qua các từ đã lưu trong Sổ tay">
                        <i class="fa-solid ${fcState.hideSaved ? 'fa-eye-slash' : 'fa-eye'} text-[11px]"></i>
                        <span>Ẩn đã lưu</span>
                    </button>
                    <button type="button" onclick="toggleDictFlashcardAutoSpeak()"
                        class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-extrabold border transition-all ${fcState.autoSpeak ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100' : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'}"
                        title="Tự động đọc phát âm chuẩn khi lật sang mặt đáp án">
                        <i class="fa-solid ${fcState.autoSpeak ? 'fa-volume-high' : 'fa-volume-xmark'} text-[11px]"></i>
                        <span>Tự đọc khi lật</span>
                    </button>
                </div>
            </div>
        `;

        // Mặt trước theo 3 chế độ (không lặp nhãn từ loại vì góc trên bên trái đã có)
        let frontFaceHTML = '';
        if (fcState.mode === 'vi_en') {
            frontFaceHTML = `
                <span class="text-[11px] font-bold uppercase tracking-wider text-indigo-500">Mặt trước (Việt → Anh) — Tự bật ra từ tiếng Anh</span>
                <h3 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">${escHtml(item.vi)}</h3>
                <p class="text-[11px] text-slate-400 mt-2">Chạm thẻ để lật xem từ tiếng Anh, phiên âm &amp; ví dụ</p>
            `;
        } else if (fcState.mode === 'audio') {
            frontFaceHTML = `
                <span class="text-[11px] font-bold uppercase tracking-wider text-indigo-500">Mặt trước (Nghe → Đoán) — Nghe kỹ &amp; đoán từ</span>
                <button type="button" onclick="event.stopPropagation(); speakVocabLibWord('${encoded}', this)"
                    class="mt-2 w-16 h-16 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-200 flex items-center justify-center text-2xl transition-all active:scale-95"
                    title="Bấm để nghe lại phát âm (Phím R)">
                    <i class="fa-solid fa-volume-high"></i>
                </button>
                <div class="mt-2">
                    <button type="button" onclick="event.stopPropagation(); if(typeof speakText==='function') speakText(decodeURIComponent('${encoded}'), this, 0.72)"
                        class="px-3 py-1 rounded-lg text-[11px] font-bold bg-white hover:bg-indigo-50 text-indigo-600 border border-indigo-200 transition-all"
                        title="Nghe chậm 0.7x">
                        <i class="fa-solid fa-gauge-simple-low mr-1"></i>Nghe chậm
                    </button>
                </div>
                <p class="text-[11px] text-slate-400 mt-1.5">Chạm khoảng trống trên thẻ để lật kiểm tra từ &amp; nghĩa</p>
            `;
        } else {
            // Chế độ 1: Anh -> Việt (ẩn IPA ở mặt trước để tự nhớ cách đọc & nghĩa)
            frontFaceHTML = `
                <span class="text-[11px] font-bold uppercase tracking-wider text-indigo-500">Mặt trước (Anh → Việt) — Tự nhẩm cách đọc &amp; nghĩa</span>
                <h3 class="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">${escHtml(item.word)}</h3>
                <p class="text-[11px] text-slate-400 mt-2">Chạm thẻ để lật kiểm tra phiên âm IPA &amp; nghĩa</p>
            `;
        }

        // Mặt sau (Đầy đủ Tiếng Anh + Nút loa + IPA + Nghĩa Việt + Ví dụ + Loa ví dụ)
        const exampleBlockHTML = item.example ? `
            <div onclick="event.stopPropagation()" class="mt-2 pt-2.5 border-t border-emerald-200/80 max-w-md w-full flex items-center justify-between gap-2.5 text-left">
                <div class="min-w-0 flex-1 space-y-0.5">
                    <p class="text-xs sm:text-sm font-semibold text-slate-800 italic">"${escHtml(item.example)}"</p>
                    ${item.exampleVi ? `<p class="text-xs text-slate-500">${escHtml(item.exampleVi)}</p>` : ''}
                </div>
                <button type="button" onclick="event.stopPropagation(); speakVocabLibExample('${encodeURIComponent(item.example)}', this)" class="w-8 h-8 rounded-full bg-white hover:bg-emerald-600 text-emerald-600 hover:text-white border border-emerald-200 shadow-2xs flex items-center justify-center shrink-0 transition-all cursor-pointer" title="Nghe câu ví dụ">
                    <i class="fa-solid fa-volume-high text-xs"></i>
                </button>
            </div>
        ` : '';

        const isEnMainOnBack = (fcState.mode === 'vi_en' || fcState.mode === 'audio');
        const backFaceHTML = `
            <span class="text-[11px] font-bold uppercase tracking-wider text-emerald-600">Mặt sau (Đáp án &amp; Ngữ cảnh thực tế)</span>
            ${isEnMainOnBack ? `
                <div class="flex items-center justify-center gap-2 mt-1 flex-wrap">
                    <h3 class="text-2xl sm:text-3xl font-extrabold text-indigo-900">${escHtml(item.word)}</h3>
                    <button type="button" onclick="event.stopPropagation(); speakVocabLibWord('${encoded}', this)" class="w-8 h-8 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center shadow-2xs transition-all" title="Nghe phát âm từ">
                        <i class="fa-solid fa-volume-high text-xs"></i>
                    </button>
                </div>
                ${item.ipa ? `<p class="font-mono text-xs sm:text-sm text-indigo-600">${escHtml(item.ipa)}</p>` : ''}
                <p class="text-base sm:text-lg font-extrabold text-emerald-800 mt-0.5">${escHtml(item.vi)}</p>
            ` : `
                <h3 class="text-xl sm:text-2xl font-extrabold text-emerald-900 mt-1">${escHtml(item.vi)}</h3>
                <div class="flex items-center justify-center gap-2 flex-wrap">
                    <span class="text-sm font-extrabold text-indigo-700">${escHtml(item.word)}</span>
                    ${item.ipa ? `<span class="font-mono text-xs text-slate-600">${escHtml(item.ipa)}</span>` : ''}
                    <button type="button" onclick="event.stopPropagation(); speakVocabLibWord('${encoded}', this)" class="w-7 h-7 rounded-full bg-white text-indigo-600 hover:bg-indigo-600 hover:text-white border border-indigo-200 flex items-center justify-center transition-all" title="Nghe phát âm từ">
                        <i class="fa-solid fa-volume-high text-[11px]"></i>
                    </button>
                </div>
            `}
            ${exampleBlockHTML}
        `;

        const saveAndNextBtnHTML = isSaved
            ? `<button type="button" onclick="nextRandomDictFlashcard()" class="px-4 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 font-extrabold text-xs inline-flex items-center gap-1.5 transition-all" title="Từ này đã có trong Sổ tay — Bấm để sang từ tiếp theo">
                   <i class="fa-solid fa-check"></i><span>Đã lưu • Tiếp</span>
               </button>`
            : `<button type="button" onclick="saveAndNextDictFlashcard()" class="px-4 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-500 text-amber-800 hover:text-white border border-amber-200 hover:border-amber-500 font-extrabold text-xs inline-flex items-center gap-1.5 transition-all" title="Lưu vào Sổ tay (+2 XP) & chuyển ngay sang từ mới (Phím S)">
                   <i class="fa-solid fa-plus"></i><span>Lưu &amp; Tiếp</span>
               </button>`;

        return `
            <div class="bg-white p-4 rounded-2xl border border-slate-200/90 flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-1.5">${levelBar}</div>
                <div class="flex items-center gap-2.5 shrink-0">
                    ${prevBtnHTML}
                    <span class="text-xs font-bold text-slate-400">Đã lướt: ${fcState.seenCount} thẻ</span>
                </div>
            </div>

            ${studyModeBarHTML}

            <div class="bg-white rounded-3xl border-2 border-indigo-200/80 shadow-md p-6 sm:p-8 max-w-xl mx-auto space-y-5 text-center">
                <div class="flex items-center justify-between text-xs font-bold text-slate-400">
                    <span class="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700">${escHtml(item.level)}${item.pos ? ' • ' + escHtml(item.pos) : ''}</span>
                    <div class="flex items-center gap-2">
                        ${isSaved ? `<span class="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-extrabold"><i class="fa-solid fa-check mr-1"></i>Đã có trong Sổ tay</span>` : ''}
                        <span>Flashcard sàng lọc 3K</span>
                    </div>
                </div>

                <div onclick="flipDictFlashcard()" class="cursor-pointer min-h-[225px] rounded-2xl border-2 border-dashed ${fcState.flipped ? 'border-emerald-300 bg-emerald-50/40' : 'border-indigo-200 bg-slate-50/70'} p-6 flex flex-col items-center justify-center gap-2 transition-all select-none">
                    ${!fcState.flipped ? frontFaceHTML : backFaceHTML}
                </div>

                <!-- 3 NÚT THAO TÁC SÀNG LỌC 1 CHẠM: LẬT THẺ • + LƯU & TIẾP • ĐÃ BIẾT -->
                <div class="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                    <button type="button" onclick="flipDictFlashcard()" class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-extrabold transition-all">
                        <i class="fa-solid fa-rotate mr-1.5"></i>${fcState.flipped ? 'Lật lại mặt trước' : 'Lật xem đáp án'}
                    </button>
                    ${saveAndNextBtnHTML}
                    <button type="button" onclick="nextRandomDictFlashcard()" class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold shadow-xs transition-all" title="Đã biết từ này, chuyển sang từ tiếp theo (Phím →)">
                        Đã biết <i class="fa-solid fa-arrow-right ml-1"></i>
                    </button>
                </div>

                <div class="hidden sm:flex flex-wrap items-center justify-center gap-3 pt-2 border-t border-slate-100 text-[11px] font-semibold text-slate-400">
                    <span><kbd class="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-600 font-mono">Space</kbd> Lật thẻ</span>
                    <span><kbd class="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-600 font-mono">S</kbd> Lưu &amp; Tiếp</span>
                    <span><kbd class="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-600 font-mono">→</kbd> Đã biết</span>
                    <span><kbd class="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-600 font-mono">←</kbd> Thẻ trước</span>
                    <span><kbd class="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-600 font-mono">R</kbd> Nghe lại</span>
                </div>
            </div>

            <details class="group max-w-xl mx-auto bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
                <summary class="flex items-center justify-between gap-2 px-4 py-3 cursor-pointer select-none list-none hover:bg-slate-50/80 transition-colors">
                    <span class="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-slate-800">
                        <i class="fa-solid fa-circle-info text-emerald-600"></i>
                        <span>Cách dùng Flashcard 3K để săn từ mới &amp; lấp lỗ hổng</span>
                    </span>
                    <span class="text-xs font-bold text-indigo-600 group-open:hidden">Xem hướng dẫn</span>
                    <span class="text-xs font-bold text-slate-400 hidden group-open:inline">Thu gọn</span>
                </summary>
                <div class="px-4 pb-4 pt-2 border-t border-slate-100 text-left space-y-2.5 text-xs text-slate-600 leading-relaxed">
                    <div class="flex items-start gap-2">
                        <span class="text-emerald-600 font-black mt-0.5">1.</span>
                        <p><strong class="text-slate-800">Sàng lọc nhanh kho 3.299 từ Oxford:</strong> Khác với Flashcard Sổ tay (ôn lại từ đã lưu), chế độ này giúp bạn rà nhanh theo từng cấp độ <strong>A1 → C1</strong> để nhặt đúng những từ mình còn thiếu, tránh mất thời gian học lại từ đã thuộc.</p>
                    </div>
                    <div class="flex items-start gap-2">
                        <span class="text-emerald-600 font-black mt-0.5">2.</span>
                        <p><strong class="text-slate-800">Quy trình lọc 1 chạm:</strong> Bật <strong>Ẩn đã lưu</strong> để không gặp lại từ cũ. Gặp từ đã vững thì bấm <strong>Đã biết →</strong> để lướt qua; gặp từ chưa biết hoặc đọc sai thì bấm <strong>+ Lưu &amp; Tiếp</strong> để đưa thẳng vào Sổ tay &amp; kích hoạt Hộp 1 SRS.</p>
                    </div>
                    <div class="flex items-start gap-2">
                        <span class="text-emerald-600 font-black mt-0.5">3.</span>
                        <p><strong class="text-slate-800">Thử thách cả 3 chiều:</strong> Đổi sang <strong>Việt → Anh</strong> hoặc <strong>Nghe → Đoán</strong> ở trình độ A1–A2 để kiểm tra xem bạn có thực sự dùng được từ cốt lõi khi nói và nghe hay chỉ quen mặt chữ.</p>
                    </div>
                </div>
            </details>
        `;
    }

    function buildPhrasalVerbsTabHTML(savedSet) {
        const allPv = getAllPhrasalVerbs();
        if (allPv.length === 0) {
            return `<div class="bg-white rounded-3xl border border-slate-200 p-8 text-center text-sm text-slate-500">Chưa tải được kho Phrasal Verbs (data/phrasal_verbs.js).</div>`;
        }

        const savedCount = allPv.filter(item => savedSet.has(item.termLower)).length;
        const progressPct = Math.round((savedCount / allPv.length) * 100);

        const q = pvState.search.toLowerCase();
        const filtered = allPv.filter(item => {
            if (pvState.level !== 'ALL' && item.level !== pvState.level) return false;
            if (pvState.topic !== 'ALL' && item.topic !== pvState.topic) return false;
            if (pvState.hideSaved && savedSet.has(item.termLower)) return false;
            if (q && !item.termLower.includes(q) && !item.vi.toLowerCase().includes(q) && !item.baseVerb.toLowerCase().includes(q)) return false;
            return true;
        });

        const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
        if (pvState.page > totalPages) pvState.page = totalPages;
        const startIdx = (pvState.page - 1) * PAGE_SIZE;
        const pageItems = filtered.slice(startIdx, startIdx + PAGE_SIZE);

        const levels = ['ALL', 'A1', 'A2', 'B1'];
        const topics = ['ALL', 'daily', 'office', 'travel', 'food_shop'];

        const levelBtnsHTML = levels.map(lv => `
            <button type="button" onclick="setDictPvLevel('${lv}')" class="px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${pvState.level === lv ? 'bg-indigo-600 text-white shadow-2xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">
                ${lv === 'ALL' ? 'Tất cả' : lv}
            </button>
        `).join('');

        const topicBtnsHTML = topics.map(tp => `
            <button type="button" onclick="setDictPvTopic('${tp}')" class="px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all cursor-pointer ${pvState.topic === tp ? 'bg-amber-500 text-white shadow-2xs' : 'bg-slate-100 text-slate-600 hover:bg-amber-50 hover:text-amber-800'}">
                ${tp === 'ALL' ? 'Mọi chủ đề' : (PV_TOPIC_LABELS[tp] || tp)}
            </button>
        `).join('');

        const cardsHTML = pageItems.length === 0
            ? `<div class="col-span-1 md:col-span-2 bg-white rounded-3xl border border-slate-200 p-8 text-center text-sm text-slate-500">Không có cụm động từ nào khớp với bộ lọc hiện tại.</div>`
            : pageItems.map(item => {
                const isSaved = savedSet.has(item.termLower);
                const encoded = encodeURIComponent(item.term);
                const saveBtn = isSaved
                    ? `<span class="px-2.5 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-xs inline-flex items-center gap-1 shrink-0"><i class="fa-solid fa-check text-[10px]"></i>Đã lưu</span>`
                    : `<button type="button" onclick="savePhrasalVerbWord('${encoded}', this)" class="px-2.5 py-1.5 rounded-xl bg-amber-50 hover:bg-indigo-600 text-amber-800 hover:text-white border border-amber-200 hover:border-indigo-600 font-bold text-xs inline-flex items-center gap-1 shrink-0 transition-all cursor-pointer"><i class="fa-solid fa-plus text-[10px]"></i>Lưu</button>`;

                const topicLabel = PV_TOPIC_LABELS[item.topic] || item.topic;
                const sepBadge = item.separable
                    ? `<span class="px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-sky-50 text-sky-700 border border-sky-200/70" title="Có thể tách tân ngữ vào giữa">Tách được</span>`
                    : `<span class="px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 text-slate-500" title="Không tách tân ngữ vào giữa">Không tách</span>`;

                return `
                    <div class="bg-white p-4 rounded-2xl border border-slate-200/90 hover:border-amber-300 shadow-2xs hover:shadow-sm transition-all flex flex-col justify-between gap-2.5">
                        <div class="flex items-start justify-between gap-2">
                            <div class="min-w-0 flex-1">
                                <div class="flex items-center gap-1.5 flex-wrap">
                                    <span class="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-indigo-50 text-indigo-700">${escHtml(item.level)}</span>
                                    <span class="px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-amber-50 text-amber-800">${escHtml(topicLabel)}</span>
                                    ${sepBadge}
                                </div>
                                <h4 class="text-base sm:text-lg font-extrabold text-indigo-950 mt-1.5 leading-snug">${escHtml(item.term)}</h4>
                                ${item.ipa ? `<p class="font-mono text-xs text-indigo-500">${escHtml(item.ipa)}</p>` : ''}
                                <p class="text-sm font-bold text-emerald-700 mt-1">${escHtml(item.vi)}</p>
                            </div>
                            <div class="flex items-center gap-1.5 shrink-0">
                                <button type="button" onclick="speakVocabLibWord('${encoded}', this)" class="w-8 h-8 rounded-full bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white flex items-center justify-center transition-all cursor-pointer" title="Nghe phát âm">
                                    <i class="fa-solid fa-volume-high text-xs"></i>
                                </button>
                                ${saveBtn}
                            </div>
                        </div>
                        ${item.example ? `
                            <div class="text-xs bg-slate-50 px-3 py-2 rounded-xl border border-slate-100 leading-relaxed flex items-center justify-between gap-2">
                                <div class="min-w-0 flex-1 space-y-0.5">
                                    <p class="text-slate-700 italic">"${escHtml(item.example)}"</p>
                                    ${item.exampleVi ? `<p class="text-[11px] text-slate-500">${escHtml(item.exampleVi)}</p>` : ''}
                                </div>
                                <button type="button" onclick="event.stopPropagation(); speakVocabLibExample('${encodeURIComponent(item.example)}', this)" class="w-7 h-7 rounded-full bg-white hover:bg-indigo-600 text-indigo-600 hover:text-white border border-slate-200 flex items-center justify-center shrink-0 transition-all cursor-pointer" title="Nghe câu ví dụ">
                                    <i class="fa-solid fa-volume-high text-[11px]"></i>
                                </button>
                            </div>
                        ` : ''}
                        ${item.note ? `
                            <div class="text-[11px] text-amber-900 bg-amber-50/80 px-3 py-1.5 rounded-xl border border-amber-200/70 leading-relaxed">
                                <i class="fa-regular fa-lightbulb text-amber-500 mr-1"></i>${escHtml(item.note)}
                            </div>
                        ` : ''}
                    </div>
                `;
            }).join('');

        const paginationHTML = totalPages > 1 ? `
            <div class="flex items-center justify-between gap-2 bg-white px-4 py-3 rounded-2xl border border-slate-200/80">
                <button type="button" onclick="setDictPvPage(${pvState.page - 1})" ${pvState.page <= 1 ? 'disabled' : ''} class="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 disabled:opacity-40 disabled:pointer-events-none transition-all cursor-pointer">
                    <i class="fa-solid fa-chevron-left mr-1"></i>Trang trước
                </button>
                <span class="text-xs font-extrabold text-slate-600">Trang ${pvState.page} / ${totalPages} <span class="text-slate-400 font-medium">(${filtered.length} cụm)</span></span>
                <button type="button" onclick="setDictPvPage(${pvState.page + 1})" ${pvState.page >= totalPages ? 'disabled' : ''} class="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 disabled:opacity-40 disabled:pointer-events-none transition-all cursor-pointer">
                    Trang sau<i class="fa-solid fa-chevron-right ml-1"></i>
                </button>
            </div>
        ` : '';

        return `
            <div class="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-2xs space-y-3.5">
                <div class="relative">
                    <i class="fa-solid fa-magnifying-glass text-amber-500 text-xs sm:text-sm absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"></i>
                    <input id="dict-pv-search-input" type="text" value="${escHtml(pvState.search)}"
                        oninput="setDictPvSearch(this.value)"
                        placeholder="Tìm cụm động từ (VD: wake up, look after, thức dậy...)"
                        class="w-full pl-9 pr-4 py-2.5 rounded-2xl bg-slate-100 focus:bg-white text-slate-800 text-xs sm:text-sm font-medium border border-slate-200/80 focus:border-amber-400 focus:ring-2 focus:ring-amber-100 outline-none transition-all" />
                </div>

                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <p class="text-xs sm:text-sm text-slate-600">
                        Tiến độ lưu Phrasal Verbs:
                        <strong class="text-emerald-700">${savedCount} / ${allPv.length}</strong> cụm (${progressPct}%)
                    </p>
                    <div class="w-full sm:w-44 h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div class="h-full bg-gradient-to-r from-amber-500 to-emerald-500 rounded-full transition-all" style="width: ${progressPct}%"></div>
                    </div>
                </div>

                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex flex-wrap items-center gap-1.5">${levelBtnsHTML}</div>
                    <button type="button" onclick="toggleDictPvHideSaved()" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition-all shrink-0 cursor-pointer ${pvState.hideSaved ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}">
                        <i class="fa-solid ${pvState.hideSaved ? 'fa-eye-slash' : 'fa-eye'} mr-1"></i>Ẩn đã lưu
                    </button>
                </div>

                <div class="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1.5 border-t border-slate-100">
                    ${topicBtnsHTML}
                </div>
            </div>

           <div id="dict-pv-results-wrap" class="space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">${cardsHTML}</div>
            ${paginationHTML}
        </div>
        `;
    }

    function renderDictionaryPage(keepFocusOnSearch = false, keepFocusOnPvSearch = false) {
        const viewEl = document.getElementById('view-dictionary');
        if (!viewEl) return;

        const allEntries = getAllDictionaryEntries();
        const savedSet = getSavedWordSet();

        let bodyHTML = '';
        if (allEntries.length === 0) {
            bodyHTML = `<div class="bg-white rounded-3xl border border-slate-200 p-8 text-center text-sm text-slate-500">Kho từ điển chưa sẵn sàng.</div>`;
        } else if (currentDictTab === 'browse') {
            bodyHTML = buildBrowseTabHTML(allEntries, savedSet);
        } else if (currentDictTab === 'flashcard') {
            bodyHTML = buildRandomFlashcardTabHTML(savedSet);
        } else {
            bodyHTML = buildPhrasalVerbsTabHTML(savedSet);
        }

        const pvCount = Array.isArray(window.VA_PHRASAL_VERBS) ? window.VA_PHRASAL_VERBS.length : 0;

        viewEl.innerHTML = `
            <!-- Hero Banner trang Từ điển (Emerald -> Teal -> Slate đồng bộ hệ thống) -->
            <div class="relative overflow-hidden rounded-3xl p-5 sm:p-6 text-white shadow-md"
                 style="background: linear-gradient(120deg, #065f46 0%, #0f766e 55%, #1e293b 100%);">
                <div class="pointer-events-none absolute -right-10 -top-10 w-44 h-44 rounded-full bg-emerald-300/20 blur-2xl"></div>
                <div class="pointer-events-none absolute right-24 -bottom-12 w-36 h-36 rounded-full bg-teal-300/20 blur-2xl"></div>

                <div class="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div class="space-y-1.5 min-w-0">
                        <div class="flex flex-wrap items-center gap-2">
                            <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-400/20 border border-emerald-300/40 text-emerald-100 text-[11px] font-extrabold uppercase tracking-wider">
                                <i class="fa-solid fa-book-atlas text-emerald-300"></i>
                                <span>Kho tra cứu offline</span>
                            </span>
                            <span class="text-xs text-emerald-100/90 font-medium">Tra cứu 2 chiều, Flashcard ngẫu nhiên & lưu từ 1 chạm</span>
                        </div>
                        <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight leading-snug">
                            Từ điển Oxford 3.000+
                        </h2>
                    </div>

                    <div class="flex flex-wrap items-center gap-2.5 shrink-0">
                        <div class="px-3.5 py-2 rounded-2xl bg-white/12 border border-white/20 backdrop-blur-xs text-left sm:text-right">
                            <div class="text-[10px] font-extrabold uppercase tracking-wider text-emerald-100/90">Dữ liệu sẵn có</div>
                            <div class="text-xs sm:text-sm font-extrabold text-white leading-tight">
                                ${allEntries.length.toLocaleString('vi-VN')} từ${pvCount > 0 ? ` • ${pvCount} cụm` : ''}
                            </div>
                        </div>
                        <button type="button" onclick="switchTab('practice')" class="px-3.5 py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-extrabold transition-all inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0">
                            <i class="fa-solid fa-arrow-left"></i>
                            <span>Luyện dịch</span>
                        </button>
                    </div>
                </div>
            </div>

            <!-- Thanh 3 Tab phụ trợ trong Từ điển -->
            <div class="bg-white p-2 rounded-2xl border border-slate-200/90 shadow-2xs">
                <div class="grid grid-cols-3 gap-1.5 bg-slate-100 p-1 rounded-xl">
                    <button type="button" onclick="switchDictionarySubTab('browse')" class="py-2.5 px-2 sm:px-4 rounded-lg text-xs sm:text-sm font-extrabold transition-all flex items-center justify-center gap-1.5 ${currentDictTab === 'browse' ? 'bg-white text-indigo-600 shadow-2xs' : 'text-slate-600 hover:text-slate-900'}">
                        <i class="fa-solid fa-compass text-emerald-500"></i>
                        <span class="truncate">Khám phá 3K</span>
                    </button>
                    <button type="button" onclick="switchDictionarySubTab('flashcard')" class="py-2.5 px-2 sm:px-4 rounded-lg text-xs sm:text-sm font-extrabold transition-all flex items-center justify-center gap-1.5 ${currentDictTab === 'flashcard' ? 'bg-white text-indigo-600 shadow-2xs' : 'text-slate-600 hover:text-slate-900'}">
                        <i class="fa-solid fa-shuffle text-amber-500"></i>
                        <span class="truncate">Flashcard</span>
                    </button>
                    <button type="button" onclick="switchDictionarySubTab('phrasal')" class="py-2.5 px-2 sm:px-4 rounded-lg text-xs sm:text-sm font-extrabold transition-all flex items-center justify-center gap-1.5 ${currentDictTab === 'phrasal' ? 'bg-white text-indigo-600 shadow-2xs' : 'text-slate-600 hover:text-slate-900'}">
                        <i class="fa-solid fa-layer-group text-amber-500"></i>
                        <span class="truncate">Phrasal Verbs</span>
                    </button>
                </div>
            </div>

            ${bodyHTML}
        `;

        if (keepFocusOnSearch) {
            const inp = document.getElementById('vocab-lib-search-input');
            if (inp) {
                inp.focus();
                inp.setSelectionRange(inp.value.length, inp.value.length);
            }
        }
        if (keepFocusOnPvSearch) {
            const pvInp = document.getElementById('dict-pv-search-input');
            if (pvInp) {
                pvInp.focus();
                pvInp.setSelectionRange(pvInp.value.length, pvInp.value.length);
            }
        }
    }

    // ==================== 3.5. KHỐI "5 TỪ GỢI Ý HÔM NAY" TRÊN TRANG CHỦ ====================
    function getDailyFiveWords() {
        const all = getAllDictionaryEntries();
        if (all.length === 0) return [];

        // Ưu tiên nhóm A1–B1 cho gần gũi thực tế (nếu ít hơn 5 từ thì lấy toàn bộ)
        const pool = all.filter(e => ['A1', 'A2', 'B1'].includes(e.level));
        const source = pool.length >= 5 ? pool : all;

        // Tạo hạt giống cố định theo ngày hiện tại (YYYY-MM-DD)
        const now = new Date();
        const dateKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
        let seed = 0;
        for (let i = 0; i < dateKey.length; i++) {
            seed = ((seed << 5) - seed + dateKey.charCodeAt(i)) | 0;
        }
        seed = Math.abs(seed) || 12345;

        const nextRand = () => {
            seed = (seed * 1664525 + 1013904223) % 4294967296;
            return seed / 4294967296;
        };

        const picked = [];
        const usedIdx = new Set();
        let guard = 0;
        while (picked.length < 5 && usedIdx.size < source.length && guard < 100) {
            guard++;
            const idx = Math.floor(nextRand() * source.length);
            if (!usedIdx.has(idx)) {
                usedIdx.add(idx);
                picked.push(source[idx]);
            }
        }
        return picked;
    }

    function renderDailyFiveWordsWidget() {
        const homeView = document.getElementById('home-daily-words-slot') || document.getElementById('view-home');
      if (!homeView) return;

      const dailyWords = getDailyFiveWords();
      if (dailyWords.length === 0) return;

      let widget = document.getElementById('va-daily-five-words-widget');
      if (!widget) {
          widget = document.createElement('div');
          widget.id = 'va-daily-five-words-widget';
          homeView.appendChild(widget);
      }

        const savedSet = getSavedWordSet();
        const todayStr = new Date().toLocaleDateString('vi-VN');

        const itemsHTML = dailyWords.map(item => {
            const isSaved = savedSet.has(item.wordLower);
            const encoded = encodeURIComponent(item.word);
            const saveBtn = isSaved
                ? `<span class="px-2 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-[11px] inline-flex items-center gap-1 shrink-0"><i class="fa-solid fa-check text-[9px]"></i>Đã lưu</span>`
                : `<button type="button" onclick="saveVocabLibWord('${encoded}', this)" class="px-2 py-1 rounded-lg bg-amber-50 hover:bg-indigo-600 text-amber-800 hover:text-white border border-amber-200 hover:border-indigo-600 font-bold text-[11px] inline-flex items-center gap-1 shrink-0 transition-all"><i class="fa-solid fa-plus text-[9px]"></i>Lưu</button>`;

            return `
                <div class="p-3.5 rounded-2xl bg-slate-50/80 hover:bg-white border border-slate-200/80 hover:border-indigo-300 transition-all flex flex-col justify-between gap-2.5">
                    <div class="flex items-start justify-between gap-2">
                        <div class="min-w-0 flex-1">
                            <div class="flex items-center gap-1.5 flex-wrap">
                                <span class="font-extrabold text-sm sm:text-base text-indigo-950">${escHtml(item.word)}</span>
                                <span class="px-1.5 py-0.2 rounded text-[10px] font-extrabold bg-indigo-50 text-indigo-700">${escHtml(item.level)}</span>
                                ${item.pos ? `<span class="text-[10px] font-bold text-slate-400">(${escHtml(item.pos)})</span>` : ''}
                            </div>
                            ${item.ipa ? `<p class="font-mono text-[11px] text-indigo-500">${escHtml(item.ipa)}</p>` : ''}
                            <p class="text-xs sm:text-sm font-semibold text-emerald-700 mt-0.5">${escHtml(item.vi)}</p>
                        </div>
                        <div class="flex items-center gap-1.5 shrink-0">
                            <button type="button" onclick="speakVocabLibWord('${encoded}', this)" class="w-8 h-8 rounded-full bg-white hover:bg-indigo-600 text-indigo-600 hover:text-white border border-slate-200 flex items-center justify-center transition-all" title="Nghe phát âm">
                                <i class="fa-solid fa-volume-high text-xs"></i>
                            </button>
                            <button type="button" onclick="if(typeof openWordDetailModal==='function') openWordDetailModal('${encoded}')" class="w-8 h-8 rounded-full bg-white hover:bg-indigo-600 text-slate-600 hover:text-white border border-slate-200 flex items-center justify-center transition-all" title="Xem chi tiết nhiều nghĩa">
                                <i class="fa-solid fa-circle-info text-xs"></i>
                            </button>
                            ${saveBtn}
                        </div>
                    </div>
                   ${item.example ? `
                    <div class="text-xs bg-white/90 px-2.5 py-2 rounded-xl border border-slate-200/70 leading-relaxed flex items-start justify-between gap-2">
                        <div class="min-w-0 space-y-0.5">
                            <p class="text-slate-700 italic">"${escHtml(item.example)}"</p>
                            ${item.exampleVi ? `<p class="text-[11px] text-slate-500">${escHtml(item.exampleVi)}</p>` : ''}
                        </div>
                        <button type="button"
                            onclick="event.stopPropagation(); typeof speakText === 'function' && speakText(decodeURIComponent('${encodeURIComponent(item.example).replace(/'/g, '%27')}'), this, 0.9)"
                            class="w-7 h-7 rounded-full bg-indigo-50 hover:bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 transition-all cursor-pointer"
                            title="Nghe câu ví dụ">
                            <i class="fa-solid fa-volume-high text-[11px]"></i>
                        </button>
                    </div>
                ` : ''}
                </div>
            `;
        }).join('');

        widget.innerHTML = `
            <div class="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200/90 shadow-2xs space-y-4">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <div>
                        <h3 class="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-2">
                            <i class="fa-solid fa-sun text-amber-500"></i>
                            <span>5 từ gợi ý hôm nay</span>
                            <span class="text-xs font-bold text-slate-400">(${todayStr})</span>
                        </h3>
                        <p class="text-xs text-slate-500 mt-0.5">Tự động làm mới 5 từ mỗi ngày lúc 0h — nghe loa và bấm lưu để tích lũy.</p>
                    </div>
                    <div class="flex items-center gap-2 shrink-0">
                        <button type="button" onclick="openVocabQuizModal()" class="px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200/80 text-xs font-extrabold transition-all inline-flex items-center gap-1.5">
                            <i class="fa-solid fa-bolt"></i><span>Phản xạ 60s</span>
                        </button>
                        <button type="button" onclick="switchTab('dictionary')" class="px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 text-xs font-extrabold transition-all inline-flex items-center gap-1.5">
                            <i class="fa-solid fa-book-atlas"></i><span>Mở Từ điển 3K</span>
                        </button>
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    ${itemsHTML}
                </div>
            </div>
        `;
        // Thanh trượt 5 phần cho Mobile (đồng bộ khi vuốt hoặc bấm chọn)
        const gridEl = widget.querySelector('.grid');
        if (gridEl && dailyWords.length > 1) {
            const bar = document.createElement('div');
            bar.className = 'va-daily-progress-bar';
            bar.innerHTML = dailyWords.map((_, idx) =>
                `<button type="button" class="va-daily-seg ${idx === 0 ? 'active' : ''}" aria-label="Từ ${idx + 1}"></button>`
            ).join('');
            gridEl.insertAdjacentElement('afterend', bar);

            const segs = Array.from(bar.querySelectorAll('.va-daily-seg'));
            const updateActiveSeg = () => {
                const step = gridEl.clientWidth + 12;
                if (step <= 12) return;
                const activeIdx = Math.max(0, Math.min(segs.length - 1, Math.round(gridEl.scrollLeft / step)));
                segs.forEach((s, i) => s.classList.toggle('active', i === activeIdx));
            };

            gridEl.addEventListener('scroll', updateActiveSeg, { passive: true });
            segs.forEach((seg, idx) => {
                seg.addEventListener('click', () => {
                    gridEl.scrollTo({ left: idx * (gridEl.clientWidth + 12), behavior: 'smooth' });
                });
            });
        }
    }

    // ==================== 4. ĐĂNG KÝ HOOK VỚI SINGLE ROUTER ====================
    window.renderDailyFiveWordsWidget = renderDailyFiveWordsWidget;
    window.onEnterDictionaryTab = function () {
        injectDictionaryNavAndView();
        renderDictionaryPage();
    };

    function initDictionaryPage() {
        injectDictionaryNavAndView();
        renderDailyFiveWordsWidget();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initDictionaryPage);
    } else {
        initDictionaryPage();
    }
})();