/**
 * MODULE CHI TIẾT TỪ VỰNG ĐA NGHĨA (js/word_detail_modal.js)
 * Kiến trúc 2 lớp:
 *  1. WordDetailService: Đọc Offline (Từ điển 3K + 200 Phrasal Verbs + Warmup) + Quét bài học (chống lộ đáp án) + Gọi Gemini AI (JSON chuẩn) + Cache localStorage
 *  2. WordDetailUI: Popup dùng chung cho cả Desktop (Modal) & Mobile (Bottom Sheet)
 */

(function (global) {
    const CACHE_KEY = 'va_word_detail_cache_v1';

    function escHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function normalizeWord(word) {
        return String(word || '').trim().toLowerCase().replace(/\s+/g, ' ');
    }
function normalizePosToken(raw) {
        const p = String(raw || '').trim().toLowerCase().replace(/\.$/, '');
        if (!p) return '';
        if (p === 'phr.v' || p === 'phrv' || p === 'phrasal verb' || p === 'phr v') return 'phr.v';
        if (p === 'noun' || p === 'n') return 'n';
        if (p === 'verb' || p === 'v') return 'v';
        if (p === 'adjective' || p === 'adj') return 'adj';
        if (p === 'adverb' || p === 'adv') return 'adv';
        if (p === 'preposition' || p === 'prep') return 'prep';
        if (p === 'conjunction' || p === 'conj') return 'conj';
        if (p === 'pronoun' || p === 'pron') return 'pron';
        if (p === 'determiner' || p === 'det') return 'det';
        if (p === 'interjection' || p === 'interj') return 'interj';
        return p;
    }

    function buildCombinedPosTags(entry, aiDetail) {
        const tags = [];
        const addRaw = (raw) => {
            if (!raw) return;
            String(raw).split(/[\/,|;]+/).forEach(part => {
                const tok = normalizePosToken(part);
                if (tok && !tags.includes(tok)) tags.push(tok);
            });
        };
        if (entry && entry.pos) addRaw(entry.pos);
        if (aiDetail && Array.isArray(aiDetail.senses)) {
            aiDetail.senses.forEach(s => { if (s && s.pos) addRaw(s.pos); });
        }
        return tags;
    }

    function renderHeaderPosPillsHTML(entry, aiDetail) {
        const tags = buildCombinedPosTags(entry, aiDetail);
        if (tags.length === 0) return '';
        const MAX_VISIBLE = 3;
        const visible = tags.slice(0, MAX_VISIBLE);
        const hidden = tags.slice(MAX_VISIBLE);

        const pills = visible.map(t =>
            `<span class="px-2 py-0.5 rounded-md text-[11px] font-bold bg-slate-100 text-slate-600">${escHtml(t)}</span>`
        );
        if (hidden.length > 0) {
            pills.push(
                `<span class="px-1.5 py-0.5 rounded-md text-[10px] font-extrabold bg-slate-100 text-slate-500" title="Thêm: ${escHtml(hidden.join(', '))}">+${hidden.length}</span>`
            );
        }
        return pills.join('');
    }

    function syncModalHeaderPosBadge(entry, aiDetail) {
        const el = document.getElementById('va-wd-header-pos');
        if (!el) return;
        const html = renderHeaderPosPillsHTML(entry, aiDetail);
        el.innerHTML = html;
        el.className = html ? 'inline-flex items-center gap-1 flex-wrap' : 'hidden';
    }

    function formatSenseIpa(rawIpa) {
        const clean = String(rawIpa || '').trim().replace(/^\/+|\/+$/g, '').trim();
        return clean ? `/${clean}/` : '';
    }

    function normalizeIpaKey(rawIpa) {
        return String(rawIpa || '').toLowerCase().replace(/[\/\[\]\s]/g, '');
    }

    function buildWordRegex(word, flags = 'i') {
        const key = normalizeWord(word);
        if (!key || key.length < 2) return null;
        const parts = key.split(' ');
        if (parts.length >= 2) {
            const first = parts[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const rest = parts.slice(1).map(p => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('\\s+');
            return new RegExp(`(\\b${first}(?:s|es|ed|ing)?\\s+${rest}\\b)`, flags);
        }
        const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        return new RegExp(`(\\b${escapedKey}(?:s|es|ed|ing)?\\b)`, flags);
    }

    function getAppState() {
        try {
            if (typeof state !== 'undefined' && state) return state;
        } catch (e) {}
        return global.state || null;
    }

    function isInPracticeView() {
        const view = document.getElementById('view-practice');
        if (view) return !view.classList.contains('hidden');
        const badge = document.getElementById('badge-level');
        return !!(badge && badge.offsetParent !== null);
    }

    function getActivePracticeQuestion() {
        try {
            if (typeof getActiveQuestionObject === 'function') return getActiveQuestionObject();
            if (typeof global.getActiveQuestionObject === 'function') return global.getActiveQuestionObject();
        } catch (e) {}
        return null;
    }

    function highlightTargetWord(sentence, word) {
        const raw = String(sentence || '');
        const regex = buildWordRegex(word, 'gi');
        if (!raw || !regex) return escHtml(raw);

        let result = '';
        let lastIndex = 0;
        let match;

        while ((match = regex.exec(raw)) !== null) {
            result += escHtml(raw.slice(lastIndex, match.index));
            result += `<mark class="bg-amber-200/80 text-slate-900 font-extrabold px-1 rounded">${escHtml(match[0])}</mark>`;
            lastIndex = regex.lastIndex;
        }
        result += escHtml(raw.slice(lastIndex));
        return result;
    }

    function vaWdSpeak(encodedText, btnEl, rate = 0.9) {
        const text = decodeURIComponent(encodedText || '').trim();
        if (!text) return;
        if (typeof global.speakText === 'function') {
            global.speakText(text, btnEl || null, rate);
        } else if (typeof speakText === 'function') {
            speakText(text, btnEl || null, rate);
        }
    }

    function resolveWordWithLemma(rawWord) {
        if (global.VA_LEMMA_RESOLVER && typeof global.VA_LEMMA_RESOLVER.resolve === 'function') {
            return global.VA_LEMMA_RESOLVER.resolve(rawWord);
        }
        const clean = String(rawWord || '').trim();
        return {
            raw: clean, cleaned: clean, canonical: clean, lemma: clean,
            normalizedKey: clean.toLowerCase(), formType: 'base',
            autoNormalizeOnSave: false, recommendMergeToLemma: false,
            changedFromRaw: false, inflectionLabelVi: '', inflections: null,
            formIpa: '', dictEntry: null, lemmaDictEntry: null
        };
    }

    function vaWdSaveWord(encodedWord, btnEl, keepForm = false) {
        const word = decodeURIComponent(encodedWord || '').trim();
        if (!word) return;

        const entry = WordDetailService.getOfflineEntry(word);
        const resolved = resolveWordWithLemma(word);
        const isPv = Boolean(entry && entry.isPhrasalVerb);

        const payload = {
            en: (entry && entry.term && !entry.isLemmaFallback) ? entry.term : word,
            vi: (entry && entry.vi) ? entry.vi : '',
            ipa: (keepForm && resolved.formIpa) ? resolved.formIpa : ((entry && entry.ipa) ? entry.ipa : ''),
            pos: (entry && entry.pos) ? entry.pos : (isPv ? 'phr.v' : ''),
            emoji: isPv ? '🔥' : '📘',
            level: (entry && entry.level) ? entry.level : 'A1',
            topic: (entry && entry.topic) ? entry.topic : (isPv ? 'Phrasal Verbs' : (entry && entry.isWarmupFallback ? '1000 từ cốt lõi' : 'Từ điển')),
            exampleEn: (entry && entry.example) ? entry.example : '',
            exampleVi: (entry && entry.exampleVi) ? entry.exampleVi : '',
            note: (entry && entry.note) ? entry.note : '',
            source: isPv ? 'phrasal_verbs' : 'word_detail'
        };

        if (global.VA_STORAGE && global.VA_STORAGE.vocab && typeof global.VA_STORAGE.vocab.saveNormalized === 'function') {
            const res = global.VA_STORAGE.vocab.saveNormalized(payload, {
                keepForm: Boolean(keepForm),
                xp: 2,
                syncUI: true
            });

            if (typeof global.showToast === 'function') {
                if (res.added) {
                    const savedTerm = res.card ? res.card.en : word;
                    const msg = res.switchedToLemma
                        ? `✨ Đã lưu nguyên mẫu "${savedTerm}" (từ "${resolved.cleaned}") vào Sổ tay (+2 XP)!`
                        : `✨ Đã lưu "${savedTerm}" vào Sổ tay (+2 XP)!`;
                    global.showToast(msg, 'success');
                } else if (res.merged) {
                    global.showToast(`🔗 Đã gộp biến thể "${resolved.cleaned}" vào thẻ gốc "${res.card.en}" trong Sổ tay!`, 'success');
                } else {
                    const existingEn = res.card ? res.card.en : word;
                    global.showToast(`"${existingEn}" đã có sẵn trong Sổ tay rồi nhé!`, 'info');
                }
            }

            if (btnEl) {
                const badge = document.createElement('span');
                badge.className = 'px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-xs inline-flex items-center gap-1';
                badge.innerHTML = '<i class="fa-solid fa-check text-[10px]"></i>Đã lưu';
                btnEl.replaceWith(badge);
            }
            return;
        }

        // Dự phòng nếu storage_manager chưa cập nhật
        if (typeof global.saveDictSearchWord === 'function') {
            global.saveDictSearchWord(encodedWord, btnEl);
        }
    }

    function vaWdRevealSpoiler(el) {
        if (!el) return;
        const textEl = el.querySelector('[data-wd-spoiler-text]');
        const hintEl = el.querySelector('[data-wd-spoiler-hint]');
        if (textEl) {
            textEl.classList.remove('blur-[5px]', 'select-none', 'opacity-70');
        }
        if (hintEl) hintEl.remove();
        el.removeAttribute('onclick');
        el.classList.remove('cursor-pointer');
    }

    function vaWdToggleExtraLessons(btnEl) {
        const extraBox = document.getElementById('va-wd-extra-lessons');
        if (!extraBox || !btnEl) return;
        const isHidden = extraBox.classList.contains('hidden');
        extraBox.classList.toggle('hidden');
        const count = btnEl.getAttribute('data-extra-count') || '';
        btnEl.innerHTML = isHidden
            ? `<i class="fa-solid fa-chevron-up text-[10px]"></i><span>Thu gọn bớt câu ví dụ</span>`
            : `<i class="fa-solid fa-chevron-down text-[10px]"></i><span>Xem thêm ${escHtml(count)} câu trong bài học</span>`;
    }

    function openGeminiSettingsFromModal() {
        closeWordDetailModal();
        const candidates = Array.from(document.querySelectorAll('header button, nav button, aside button, button'));
        const geminiBtn = candidates.find(b => {
            if (b.closest('#va-word-detail-modal')) return false;
            const title = String(b.getAttribute('title') || '');
            const text = String(b.textContent || '').trim();
            return title.includes('Gemini AI') || text === 'Gemini AI';
        });
        if (geminiBtn) {
            geminiBtn.click();
            return;
        }
        if (typeof global.openGeminiSettings === 'function') {
            global.openGeminiSettings();
        } else if (typeof global.switchTab === 'function') {
            global.switchTab('gemini');
        }
    }

    // ==================== LỚP 1: DỊCH VỤ DỮ LIỆU (SẴN SÀNG CHUYỂN DATABASE) ====================
    const WordDetailService = {
        getCachedSync(word) {
            const key = normalizeWord(word);
            if (!key) return null;
            try {
                const map = JSON.parse(localStorage.getItem(CACHE_KEY) || '{}');
                return map[key] || null;
            } catch (e) {
                return null;
            }
        },

        async getCached(word) {
            return this.getCachedSync(word);
        },

        async saveCache(word, payload) {
            const key = normalizeWord(word);
            if (!key || !payload) return;
            try {
                const map = JSON.parse(localStorage.getItem(CACHE_KEY) || '{}');
                map[key] = { ...payload, cachedAt: new Date().toISOString() };
                localStorage.setItem(CACHE_KEY, JSON.stringify(map));
                global.dispatchEvent(new CustomEvent('va-word-detail-updated', {
                    detail: { word: key, payload: map[key] }
                }));
            } catch (e) {
                console.warn('[WordDetailService] Không thể lưu cache:', e);
            }
        },

        getOfflineEntry(word) {
            const key = normalizeWord(word);
            if (!key) return null;

            // 1. Tra trong kho Từ điển Oxford 3.000+
            const dict = (typeof global.VA_DICTIONARY_CORE === 'object' && global.VA_DICTIONARY_CORE) ? global.VA_DICTIONARY_CORE : {};
            if (dict[key]) return dict[key];

            // 2. Tra trong kho 200 Phrasal Verbs của hệ thống
            const pvList = Array.isArray(global.VA_PHRASAL_VERBS) ? global.VA_PHRASAL_VERBS : [];
            const pvMatch = pvList.find(pv => pv && normalizeWord(pv.term) === key);
            if (pvMatch) {
                return {
                    term: pvMatch.term,
                    pos: pvMatch.pos || 'phr.v',
                    level: pvMatch.level || 'A1',
                    ipa: pvMatch.ipa || '',
                    vi: pvMatch.vi || '',
                    example: pvMatch.example || '',
                    exampleIpa: pvMatch.exampleIpa || '',
                    exampleVi: pvMatch.exampleVi || '',
                    note: pvMatch.note || '',
                    topic: pvMatch.topic || pvMatch.category || '',
                    separable: typeof pvMatch.separable === 'boolean' ? pvMatch.separable : null,
                    isPhrasalVerb: true
                };
            }

            // 3. Dự phòng tra trong lộ trình 1000 từ cốt lõi (VA_WARMUP_PACKS)
            const packs = Array.isArray(global.VA_WARMUP_PACKS) ? global.VA_WARMUP_PACKS : [];
            for (const pack of packs) {
                const words = Array.isArray(pack && pack.words) ? pack.words : [];
                const found = words.find(w => w && normalizeWord(w.term) === key);
                if (found) {
                    return {
                        term: found.term,
                        pos: found.pos || '',
                        level: found.level || 'A1',
                        ipa: found.ipa || '',
                        vi: found.vi || '',
                        example: found.example || '',
                        exampleIpa: found.exampleIpa || '',
                        exampleVi: found.exampleVi || '',
                        note: '',
                        isWarmupFallback: true
                    };
                }
            }
            // 4. Dự phòng tra trong Sổ tay cá nhân (va_vocab_bank) cho từ người dùng tự thêm ngoài kho 3K
            try {
                const bank = (global.VA_STORAGE && global.VA_STORAGE.vocab && typeof global.VA_STORAGE.vocab.getAll === 'function')
                    ? global.VA_STORAGE.vocab.getAll()
                    : JSON.parse(localStorage.getItem('va_vocab_bank') || '[]');
                if (Array.isArray(bank)) {
                    const saved = bank.find(v => v && normalizeWord(v.en) === key);
                    if (saved) {
                        return {
                            term: saved.en,
                            pos: saved.pos || '',
                            level: saved.level || 'A2',
                            ipa: saved.ipa || '',
                            vi: saved.vi || '',
                            example: saved.exampleEn || saved.userExampleEn || '',
                            exampleIpa: '',
                            exampleVi: saved.exampleVi || saved.userExampleVi || '',
                            note: saved.note || '',
                            topic: saved.topic || '',
                            isUserVocabFallback: true
                        };
                    }
                }
            } catch (e) {}

            // 5. Nếu từ tra cứu là dạng biến thể (VD: meant -> mean, managers -> manager), lấy nghĩa nền từ nguyên mẫu và gắn đúng IPA của biến thể
            const resolved = resolveWordWithLemma(key);
            if (resolved && resolved.lemma && resolved.lemma.toLowerCase() !== key) {
                const lemmaEntry = dict[resolved.lemma.toLowerCase()];
                if (lemmaEntry) {
                    return {
                        ...lemmaEntry,
                        term: resolved.cleaned,
                        ipa: resolved.formIpa || lemmaEntry.ipa || '',
                        lemma: resolved.lemma,
                        lemmaIpa: lemmaEntry.ipa || '',
                        isLemmaFallback: true
                    };
                }
            }
            return null;
        },

        // Quét câu ví dụ trong lộ trình bài học (có chống lộ đáp án khi đang ở phòng Luyện dịch)
        findLessonExamples(word, limit = 12) {
            const wordRegex = buildWordRegex(word, 'i');
            if (!wordRegex) return [];

            const structs = (typeof SENTENCE_STRUCTURES !== 'undefined' && Array.isArray(SENTENCE_STRUCTURES))
                ? SENTENCE_STRUCTURES
                : (Array.isArray(global.SENTENCE_STRUCTURES) ? global.SENTENCE_STRUCTURES : []);

            const appState = getAppState();
            const completedMap = (appState && appState.completedSituations) ? appState.completedSituations : {};
            const inPractice = isInPracticeView();
            const activeQ = inPractice ? getActivePracticeQuestion() : null;
            const activeSitId = activeQ && activeQ.id ? String(activeQ.id) : '';
            const activeStructId = (inPractice && appState && appState.practiceMode === 'structure') ? appState.selectedStructureId : null;
            const activeSitIndex = (inPractice && appState && appState.practiceMode === 'structure') ? Number(appState.currentSituationIndex) : -1;

            const matches = [];

            for (const st of structs) {
                if (matches.length >= limit) break;
                const sits = Array.isArray(st.situations) ? st.situations : [];
                for (let idx = 0; idx < sits.length; idx++) {
                    if (matches.length >= limit) break;
                    const sit = sits[idx];
                    const en = String(sit.sampleCasual || '');
                    if (!en || !wordRegex.test(en)) continue;

                    // Ẩn hoàn toàn câu người dùng đang dịch hiện tại
                    const isCurrentActive = inPractice && (
                        (activeSitId && sit.id && String(sit.id) === activeSitId) ||
                        (activeStructId && st.id === activeStructId && idx === activeSitIndex)
                    );
                    if (isCurrentActive) continue;

                    const score = sit.id ? (completedMap[sit.id] || 0) : 0;
                    const isCompleted = score >= 7;

                    matches.push({
                        structId: st.id,
                        structName: st.shortName || st.title,
                        sitIndex: idx,
                        sitId: sit.id || '',
                        en: en,
                        vi: sit.vi || '',
                        isCompleted: isCompleted,
                        shouldBlur: inPractice && !isCompleted
                    });
                }
            }

            // Khi đang luyện dịch, ưu tiên đưa các câu đã hoàn thành lên trước
            if (inPractice && matches.length > 1) {
                matches.sort((a, b) => Number(b.isCompleted) - Number(a.isCompleted));
            }
            return matches;
        },

        getGeminiApiKey() {
            const appState = getAppState();
            const candidates = [
                localStorage.getItem('va_gemini_api_key'),
                localStorage.getItem('gemini_api_key'),
                localStorage.getItem('GEMINI_API_KEY'),
                global.GEMINI_API_KEY,
                (appState && appState.apiKey) ? appState.apiKey : ''
            ];
            return String(candidates.find(k => k && String(k).trim().length > 10) || '').trim();
        },

        // Gọi Gemini AI và ép trả về đúng Schema JSON chuẩn sư phạm
        async fetchDeepDetailFromAI(word, offlineEntry) {
            const apiKey = this.getGeminiApiKey();
            if (!apiKey) {
                throw new Error('NO_API_KEY');
            }

            const savedModel = localStorage.getItem('va_gemini_model')
                || localStorage.getItem('gemini_model')
                || (document.getElementById('gemini-model-select') ? document.getElementById('gemini-model-select').value : '');

            const modelsToTry = Array.from(new Set([
                savedModel,
                global.GEMINI_MODEL,
                'gemini-flash-lite-latest',
                'gemini-flash-latest',
                'gemini-2.5-flash-lite',
                'gemini-2.5-flash'
            ].filter(Boolean)));

            const resolvedWord = resolveWordWithLemma(word);
            const isInflectedForm = Boolean(resolvedWord && resolvedWord.lemma && resolvedWord.lemma.toLowerCase() !== resolvedWord.cleaned.toLowerCase());
            const baseMeaning = offlineEntry ? `${offlineEntry.pos || ''} - ${offlineEntry.vi || ''}` : '';
            const inflectionRule = isInflectedForm
                ? `
6. ĐẶC BIỆT (TỪ BIẾN THỂ): "${resolvedWord.cleaned}" là ${resolvedWord.inflectionLabelVi || 'dạng biến thể của'} từ nguyên mẫu "${resolvedWord.lemma}".
   - MỌI câu ví dụ "enEx" trong "senses" BẮT BUỘC phải chứa đúng từ "${resolvedWord.cleaned}" (KHÔNG viết ví dụ chỉ dùng nguyên mẫu "${resolvedWord.lemma}").
   - Tách rõ nghĩa là dạng chia của "${resolvedWord.lemma}" với các nghĩa/cụm cố định độc lập của riêng "${resolvedWord.cleaned}" (nếu có, ví dụ "be meant for", "meant to be").
   - "collocations" CHỈ liệt kê cụm thực sự dùng tự nhiên với "${resolvedWord.cleaned}".`
                : '';

            const prompt = `Bạn là từ điển Anh-Việt chuẩn sư phạm cho người Việt học trình độ A1-B1.
Hãy phân tích từ/cụm tiếng Anh: "${resolvedWord.cleaned || word}" ${baseMeaning ? `(nghĩa cơ bản: ${baseMeaning})` : ''}.
Trả về DUY NHẤT một JSON hợp lệ (không thêm markdown) theo đúng cấu trúc:
{
  "word": "${resolvedWord.cleaned || word}",
  "lemma": "${resolvedWord.lemma || resolvedWord.cleaned || word}",
  "is_inflected": ${isInflectedForm ? 'true' : 'false'},
  "senses": [
    { "pos": "n/v/adj/adv/phr.v...", "ipa": "", "vi": "nghĩa tiếng Việt ngắn gọn", "enEx": "câu ví dụ tiếng Anh ngắn tự nhiên", "viEx": "dịch tiếng Việt" }
  ],
  "collocations": [
    { "en": "cụm từ hay đi kèm", "vi": "nghĩa tiếng Việt" }
  ],
  "synonyms": [],
  "antonyms": [],
  "usage_note": "1-2 câu lưu ý ngắn gọn giúp người Việt dùng tự nhiên và tránh lỗi hay mắc."
}
QUY TẮC BẮT BUỘC:
1. "senses": tối đa 4 nghĩa phổ biến nhất (ưu tiên đủ các từ loại chính nếu có). Trường "ipa": CHỈ điền phiên âm IPA chuẩn giọng Mỹ (General American / US, dạng /.../, có âm /r/ cuối, không cần dấu chấm tách âm tiết; ví dụ record: /ˈrekərd/ và /rɪˈkɔːrd/) khi từ loại/nghĩa đó có cách đọc hoặc trọng âm KHÁC với cách đọc chính (như record, present, project, live, tear, read); nếu đọc giống nhau thì để chuỗi rỗng "".
2. "collocations": tối đa 4 cụm từ thực tế hay đi kèm trong đời sống.
3. "synonyms": CHỈ liệt kê từ đồng nghĩa thật sự có thể thay thế tương đương về sắc thái/ngữ nghĩa (tối đa 3 từ). TUYỆT ĐỐI KHÔNG lấy từ bao hàm hoặc tên nhóm chung cho danh từ chỉ vật cụ thể (ví dụ KHÔNG trả về "fruit" cho "apple", KHÔNG trả về "furniture" cho "table", KHÔNG trả về "animal" cho "dog"). Nếu từ đó không có từ đồng nghĩa tương đương tự nhiên, BẮT BUỘC trả về mảng rỗng [].
4. "antonyms": CHỈ liệt kê từ trái nghĩa rõ ràng (tối đa 3 từ). Nếu không có (như danh từ chỉ đồ vật), trả về [].
5. "usage_note": Viết chính xác, dễ hiểu cho người mới; nếu có trích dẫn phiên âm IPA trong ghi chú thì BẮT BUỘC dùng cùng chuẩn IPA giọng Mỹ (US) với mục "senses"; TRÁNH khẳng định quy tắc ngữ pháp tuyệt đối hóa kiểu "luôn luôn phải..." hoặc "không bao giờ..." khi tiếng Anh vẫn có ngoại lệ (hãy dùng cách diễn đạt chính xác như "thường đi với...", "trong hầu hết trường hợp...").${inflectionRule}`;

            let res = null;
            let lastStatus = 0;
            for (const model of modelsToTry) {
                const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
                res = await fetch(endpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        contents: [{ parts: [{ text: prompt }] }],
                        generationConfig: {
                            temperature: 0.2,
                            responseMimeType: 'application/json'
                        }
                    })
                });
                lastStatus = res.status;
                if (res.ok) break;
                if (res.status !== 404 && res.status !== 503 && res.status !== 429) break;
            }

            if (!res || !res.ok) {
                throw new Error(`API_ERROR_${lastStatus}`);
            }
            const data = await res.json();
            const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
            const cleanJson = rawText.replace(/^```json\s*|\s*```$/g, '').trim();
            const parsed = JSON.parse(cleanJson);

            const normalized = {
                word: parsed.word || resolvedWord.cleaned || word,
                lemma: parsed.lemma || resolvedWord.lemma || word,
                is_inflected: Boolean(typeof parsed.is_inflected === 'boolean' ? parsed.is_inflected : isInflectedForm),
                senses: Array.isArray(parsed.senses)
                    ? parsed.senses.slice(0, 4).map(s => ({
                        ...s,
                        ipa: formatSenseIpa(s && s.ipa)
                    }))
                    : [],
                collocations: Array.isArray(parsed.collocations) ? parsed.collocations.slice(0, 4) : [],
                synonyms: Array.isArray(parsed.synonyms) ? parsed.synonyms.filter(Boolean).slice(0, 3) : [],
                antonyms: Array.isArray(parsed.antonyms) ? parsed.antonyms.filter(Boolean).slice(0, 3) : [],
                usage_note: String(parsed.usage_note || '').trim()
            };

            await this.saveCache(word, normalized);
            return normalized;
        }
    };

    // ==================== LỚP 2: GIAO DIỆN POPUP DÙNG CHUNG (DESKTOP + MOBILE) ====================
    function getWordBankMatch(word) {
        if (global.VA_STORAGE && global.VA_STORAGE.vocab && typeof global.VA_STORAGE.vocab.findMatch === 'function') {
            return global.VA_STORAGE.vocab.findMatch(word);
        }
        try {
            const bank = JSON.parse(localStorage.getItem('va_vocab_bank') || '[]');
            const target = normalizeWord(word);
            const idx = bank.findIndex(v => normalizeWord(v && v.en) === target);
            return { matchType: idx !== -1 ? 'exact' : 'none', index: idx, card: idx !== -1 ? bank[idx] : null, resolved: resolveWordWithLemma(word) };
        } catch (e) {
            return { matchType: 'none', index: -1, card: null, resolved: resolveWordWithLemma(word) };
        }
    }

    function isWordSavedInBank(word) {
        return getWordBankMatch(word).matchType !== 'none';
    }

   function renderDeepAnalysisHTML(detail, word, mainIpa = '') {
        if (!detail) return '';
        const encodedWord = encodeURIComponent(word || detail.word || '');
        const mainIpaKey = normalizeIpaKey(mainIpa);
        const senseIpaKeys = (detail.senses || []).map(s => normalizeIpaKey(s && s.ipa)).filter(Boolean);
        const hasDistinctSenseIpas = new Set(senseIpaKeys).size > 1;

        const sensesHtml = (detail.senses || []).length > 0 ? `
            <div class="space-y-2">
                <div class="flex items-center justify-between gap-2">
                    <h4 class="text-xs font-extrabold uppercase tracking-wider text-indigo-600 flex items-center gap-1.5">
                        <i class="fa-solid fa-layer-group"></i> Các nghĩa &amp; Từ loại phổ biến
                    </h4>
                    <button type="button" onclick="triggerDeepWordAI('${encodedWord}', true)"
                        class="text-[11px] font-bold text-slate-400 hover:text-indigo-600 inline-flex items-center gap-1 transition-colors cursor-pointer"
                        title="Gọi Gemini AI phân tích mới lại cho từ này">
                        <i class="fa-solid fa-rotate text-[10px]"></i><span>Phân tích lại</span>
                    </button>
                </div>
                <div class="space-y-2">
                    ${detail.senses.map(s => {
                        const encEx = encodeURIComponent(s.enEx || '');
                        const senseIpa = formatSenseIpa(s.ipa);
                        const senseIpaKey = normalizeIpaKey(senseIpa);
                        const showSenseIpa = Boolean(
                            senseIpa && (hasDistinctSenseIpas || (mainIpaKey && senseIpaKey !== mainIpaKey))
                        );
                        return `
                            <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                                <div class="flex items-center gap-2 flex-wrap">
                                    ${s.pos ? `<span class="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-indigo-50 text-indigo-700 border border-indigo-200/70">${escHtml(s.pos)}</span>` : ''}
                                    ${showSenseIpa ? `<span class="font-mono text-[11px] font-semibold text-indigo-600 bg-white px-1.5 py-0.5 rounded border border-indigo-100">${escHtml(senseIpa)}</span>` : ''}
                                    <span class="text-sm font-extrabold text-slate-900">${escHtml(s.vi)}</span>
                                </div>
                                ${s.enEx ? `
                                    <div class="flex items-start justify-between gap-2 pt-0.5">
                                        <div class="text-xs leading-relaxed">
                                            <p class="font-semibold text-slate-700 italic">"${escHtml(s.enEx)}"</p>
                                            ${s.viEx ? `<p class="text-slate-500">${escHtml(s.viEx)}</p>` : ''}
                                        </div>
                                        <button type="button" onclick="vaWdSpeak('${encEx}', this, 0.9)"
                                            class="w-7 h-7 rounded-full bg-white hover:bg-indigo-600 text-indigo-600 hover:text-white border border-slate-200 flex items-center justify-center shrink-0 transition-all cursor-pointer" title="Nghe câu ví dụ">
                                            <i class="fa-solid fa-volume-low text-[11px]"></i>
                                        </button>
                                    </div>
                                ` : ''}
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        ` : '';

        const collocationsHtml = (detail.collocations || []).length > 0 ? `
            <div class="space-y-2">
                <h4 class="text-xs font-extrabold uppercase tracking-wider text-emerald-600 flex items-center gap-1.5">
                    <i class="fa-solid fa-link"></i> Cụm từ hay đi kèm
                </h4>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    ${detail.collocations.map(c => {
                        const encCol = encodeURIComponent(c.en || '');
                        return `
                            <div class="p-2.5 rounded-xl bg-emerald-50/60 border border-emerald-200/70 flex items-center justify-between gap-2">
                                <div class="min-w-0">
                                    <div class="text-xs font-extrabold text-slate-900">${escHtml(c.en)}</div>
                                    <div class="text-[11px] text-slate-600">${escHtml(c.vi)}</div>
                                </div>
                                <button type="button" onclick="vaWdSpeak('${encCol}', this, 0.9)"
                                    class="w-7 h-7 rounded-full bg-white hover:bg-indigo-600 text-indigo-600 hover:text-white border border-slate-200 flex items-center justify-center shrink-0 transition-all cursor-pointer" title="Nghe cụm từ">
                                    <i class="fa-solid fa-volume-low text-[11px]"></i>
                                </button>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        ` : '';

        const synAntHtml = ((detail.synonyms || []).length > 0 || (detail.antonyms || []).length > 0) ? `
            <div class="flex flex-wrap gap-4 pt-1">
                ${(detail.synonyms || []).length > 0 ? `
                    <div class="space-y-1.5">
                        <span class="text-[11px] font-extrabold text-slate-500 uppercase">Đồng nghĩa</span>
                        <div class="flex flex-wrap gap-1.5">
                            ${detail.synonyms.map(w => `
                                <button type="button" onclick="openWordDetailModal('${encodeURIComponent(w)}')"
                                    class="px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-50 hover:bg-indigo-600 text-indigo-700 hover:text-white border border-indigo-200/70 transition-all cursor-pointer">
                                    ${escHtml(w)}
                                </button>
                            `).join('')}
                        </div>
                    </div>
                ` : ''}
                ${(detail.antonyms || []).length > 0 ? `
                    <div class="space-y-1.5">
                        <span class="text-[11px] font-extrabold text-slate-500 uppercase">Trái nghĩa</span>
                        <div class="flex flex-wrap gap-1.5">
                            ${detail.antonyms.map(w => `
                                <button type="button" onclick="openWordDetailModal('${encodeURIComponent(w)}')"
                                    class="px-2.5 py-1 rounded-full text-xs font-bold bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white border border-rose-200/70 transition-all cursor-pointer">
                                    ${escHtml(w)}
                                </button>
                            `).join('')}
                        </div>
                    </div>
                ` : ''}
            </div>
        ` : '';

        const noteHtml = detail.usage_note ? `
            <div class="p-3 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-xs text-slate-700 leading-relaxed flex items-start gap-2">
                <i class="fa-solid fa-lightbulb text-amber-500 mt-0.5 shrink-0"></i>
                <div><strong class="text-slate-900">Lưu ý dùng từ:</strong> ${escHtml(detail.usage_note)}</div>
            </div>
        ` : '';

        return `<div class="space-y-4">${sensesHtml}${collocationsHtml}${synAntHtml}${noteHtml}</div>`;
    }

    function renderRelatedPhrasalVerbsHTML(word, entry) {
        if (entry && entry.isPhrasalVerb) return '';
        const key = normalizeWord(word);
        const list = (global.VA_PHRASAL_VERBS_BY_BASE && global.VA_PHRASAL_VERBS_BY_BASE[key]) || [];
        if (list.length === 0) return '';

        const itemsHtml = list.map(pv => {
            const encSpeak = encodeURIComponent(pv.example || pv.term || '');
            return `
                <div class="p-3 rounded-xl bg-indigo-50/60 border border-indigo-100 space-y-1">
                    <div class="flex items-center justify-between gap-2">
                        <div class="flex items-center gap-2 flex-wrap">
                            <span class="font-extrabold text-sm text-slate-900">${escHtml(pv.term)}</span>
                            ${pv.ipa ? `<span class="font-mono text-[11px] text-indigo-600">${escHtml(pv.ipa)}</span>` : ''}
                            ${pv.level ? `<span class="px-1.5 py-0.5 rounded bg-white text-[10px] font-bold text-indigo-700 border border-indigo-200">${escHtml(pv.level)}</span>` : ''}
                        </div>
                        <button type="button" onclick="vaWdSpeak('${encSpeak}', this, 0.9)" class="w-7 h-7 rounded-full bg-white hover:bg-indigo-600 text-indigo-600 hover:text-white border border-indigo-200 flex items-center justify-center shrink-0 transition-all cursor-pointer" title="Nghe ví dụ">
                            <i class="fa-solid fa-volume-high text-[11px]"></i>
                        </button>
                    </div>
                    <p class="text-xs font-bold text-slate-700">${escHtml(pv.vi)}</p>
                    ${pv.example ? `<p class="text-xs text-slate-800 italic">"${escHtml(pv.example)}"</p>` : ''}
                    ${pv.exampleIpa ? `<p class="font-mono text-[11px] text-indigo-500">${escHtml(pv.exampleIpa)}</p>` : ''}
                    ${pv.exampleVi ? `<p class="text-[11px] text-slate-500">${escHtml(pv.exampleVi)}</p>` : ''}
                    ${pv.note ? `<p class="text-[11px] text-slate-700 bg-amber-50/80 border border-amber-200/70 rounded-lg px-2 py-1 mt-1"><i class="fa-solid fa-lightbulb text-amber-500 mr-1"></i>${escHtml(pv.note)}</p>` : ''}
                </div>
            `;
        }).join('');

        return `
            <div class="space-y-2 pt-2 border-t border-slate-100">
                <div class="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-indigo-700">
                    <i class="fa-solid fa-link"></i>
                    <span>Cụm động từ hay dùng với "${escHtml(word)}" (${list.length})</span>
                </div>
                <div class="space-y-2">${itemsHtml}</div>
            </div>
        `;
    }

    function renderLessonItemHTML(m, targetWord) {
        const highlightedEn = highlightTargetWord(m.en, targetWord);
        const enBlockHtml = m.shouldBlur
            ? `
                <div onclick="vaWdRevealSpoiler(this)" class="cursor-pointer space-y-0.5" title="Chạm để mở câu tiếng Anh">
                    <div data-wd-spoiler-text class="text-xs font-bold text-slate-800 blur-[5px] select-none opacity-70 transition-all">"${highlightedEn}"</div>
                    <div data-wd-spoiler-hint class="inline-flex items-center gap-1 text-[10px] font-bold text-amber-600">
                        <i class="fa-solid fa-eye-slash text-[9px]"></i>
                        <span>Câu chưa hoàn thành • Chạm để xem tiếng Anh</span>
                    </div>
                </div>
            `
            : `<div class="text-xs font-bold text-slate-800">"${highlightedEn}"</div>`;

        return `
            <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2">
                <div class="min-w-0 space-y-0.5">
                    <div class="flex items-center gap-1.5 flex-wrap text-[10px] font-bold text-indigo-600">
                        <span>${escHtml(m.structName)} • Câu ${m.sitIndex + 1}</span>
                        ${m.isCompleted ? `<span class="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 text-[9px]">Đã xong</span>` : ''}
                    </div>
                    ${enBlockHtml}
                    <div class="text-[11px] text-slate-500">${escHtml(m.vi)}</div>
                </div>
                <button type="button" onclick="closeWordDetailModal(); if(typeof jumpToSituation==='function') jumpToSituation('${m.structId}', ${m.sitIndex});"
                    class="px-2.5 py-1.5 rounded-xl bg-white hover:bg-indigo-600 text-indigo-600 hover:text-white border border-slate-200 text-[11px] font-extrabold shrink-0 transition-all cursor-pointer">
                    Mở câu
                </button>
            </div>
        `;
    }

    function closeWordDetailModal() {
        const existing = document.getElementById('va-word-detail-modal');
        if (existing) existing.remove();
        document.body.style.overflow = '';
    }

    async function triggerDeepWordAI(encodedWord, forceRefresh = false) {
        const word = decodeURIComponent(encodedWord || '').trim();
        const container = document.getElementById('va-wd-ai-section');
        if (!word || !container) return;

        if (!forceRefresh) {
            const cached = await WordDetailService.getCached(word);
        if (cached) {
           const offlineEntry = WordDetailService.getOfflineEntry(word);
           container.innerHTML = renderDeepAnalysisHTML(cached, word, offlineEntry ? offlineEntry.ipa : '');
           syncModalHeaderPosBadge(offlineEntry, cached);
           return;
         }  
        }

        container.innerHTML = `
            <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-2">
                <i class="fa-solid fa-spinner fa-spin text-indigo-600 text-lg"></i>
                <p class="text-xs font-bold text-slate-600">Gemini AI đang phân tích nhiều nghĩa &amp; cụm từ cho "${escHtml(word)}"...</p>
            </div>
        `;

       try {
       const offlineEntry = WordDetailService.getOfflineEntry(word);
       const detail = await WordDetailService.fetchDeepDetailFromAI(word, offlineEntry);
       container.innerHTML = renderDeepAnalysisHTML(detail, word, offlineEntry ? offlineEntry.ipa : '');
       syncModalHeaderPosBadge(offlineEntry, detail);
          } catch (err) {
            const msg = String((err && err.message) || '');
            const isNoKey = msg === 'NO_API_KEY';
            const isAuthErr = msg.includes('401') || msg.includes('403');
            const isQuotaErr = msg.includes('429');

            let friendlyText = 'Không thể kết nối AI lúc này. Hãy kiểm tra mạng hoặc thử lại sau vài giây nhé.';
            if (isNoKey) {
                friendlyText = 'Tính năng này dùng Gemini AI miễn phí của riêng bạn. Hãy gắn Gemini API Key 1 lần duy nhất để mở khóa phân tích chuyên sâu & tự lưu về máy nhé!';
            } else if (isAuthErr) {
                friendlyText = 'Gemini API Key hiện chưa hợp lệ hoặc đã hết hạn. Hãy mở cài đặt Gemini AI để kiểm tra lại khóa nhé.';
            } else if (isQuotaErr) {
                friendlyText = 'Khóa Gemini AI đang tạm chạm giới hạn lượt gọi/phút. Bạn chờ khoảng 30 giây rồi bấm Thử lại nhé.';
            }

            container.innerHTML = `
                <div class="p-4 rounded-2xl ${isNoKey ? 'bg-indigo-50/70 border-indigo-200 text-slate-700' : 'bg-rose-50 border-rose-200 text-rose-700'} border text-xs space-y-3">
                    <p class="font-bold leading-relaxed">${friendlyText}</p>
                    <div class="flex flex-wrap items-center gap-2">
                        ${(isNoKey || isAuthErr) ? `
                            <button type="button" onclick="openGeminiSettingsFromModal()"
                                class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold inline-flex items-center gap-1.5 transition-all cursor-pointer">
                                <i class="fa-solid fa-key text-[10px]"></i>
                                <span>Mở cài đặt Gemini AI</span>
                            </button>
                        ` : ''}
                        <button type="button" onclick="triggerDeepWordAI('${encodeURIComponent(word)}', true)"
                            class="px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold hover:bg-slate-100 transition-all cursor-pointer">
                            Thử lại
                        </button>
                    </div>
                </div>
            `;
        }
    }

    async function openWordDetailModal(rawWord) {
        const decodedRaw = decodeURIComponent(String(rawWord || '')).trim();
        if (!decodedRaw) return;

        const resolved = resolveWordWithLemma(decodedRaw);
        const word = resolved.cleaned || decodedRaw;

        closeWordDetailModal();

        const encoded = encodeURIComponent(word);
        const externalSlug = encodeURIComponent(word.toLowerCase().replace(/\s+/g, '-'));
        const entry = WordDetailService.getOfflineEntry(word);
        const lessonMatches = WordDetailService.findLessonExamples(word, 12);
        const cachedAI = await WordDetailService.getCached(word);
        const bankMatch = getWordBankMatch(word);
        const headerPosPillsHtml = renderHeaderPosPillsHTML(entry, cachedAI);

        const hasDistinctLemma = Boolean(resolved && resolved.lemma && resolved.lemma.toLowerCase() !== word.toLowerCase());
        const encodedLemma = hasDistinctLemma ? encodeURIComponent(resolved.lemma) : '';
        const lemmaIpa = (resolved && resolved.lemmaDictEntry && resolved.lemmaDictEntry.ipa)
            || (entry && entry.lemmaIpa)
            || '';
        const displayIpa = (resolved && resolved.formIpa && hasDistinctLemma)
            ? resolved.formIpa
            : ((entry && entry.ipa) || '');

        let saveBtnHtml = '';
        if (bankMatch.matchType === 'exact' || bankMatch.matchType === 'linked_form') {
            saveBtnHtml = `<span class="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-xs inline-flex items-center gap-1"><i class="fa-solid fa-check text-[10px]"></i>Đã lưu</span>`;
        } else if (bankMatch.matchType === 'lemma' && bankMatch.card) {
            saveBtnHtml = `<button type="button" onclick="vaWdSaveWord('${encoded}', this, false)"
                class="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-600 text-indigo-700 hover:text-white border border-indigo-200 font-bold text-xs inline-flex items-center gap-1 transition-all cursor-pointer"
                title="Từ gốc đã có trong Sổ tay — bấm để gộp ghi chú biến thể này vào thẻ gốc">
                <i class="fa-solid fa-link text-[10px]"></i>Gộp vào "${escHtml(bankMatch.card.en)}"
               </button>`;
        } else if (hasDistinctLemma && (resolved.autoNormalizeOnSave || resolved.recommendMergeToLemma)) {
            saveBtnHtml = `<button type="button" onclick="vaWdSaveWord('${encoded}', this, false)"
                class="px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-indigo-600 text-amber-800 hover:text-white border border-amber-200 font-bold text-xs inline-flex items-center gap-1 transition-all cursor-pointer"
                title="Lưu từ nguyên mẫu (khuyên dùng để tránh trùng SRS)">
                <i class="fa-solid fa-plus text-[10px]"></i>Lưu "${escHtml(resolved.lemma)}"
               </button>`;
        } else {
            saveBtnHtml = `<button type="button" onclick="vaWdSaveWord('${encoded}', this, false)"
                class="px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-indigo-600 text-amber-800 hover:text-white border border-amber-200 font-bold text-xs inline-flex items-center gap-1 transition-all cursor-pointer">
                <i class="fa-solid fa-plus text-[10px]"></i>Lưu từ
               </button>`;
        }

        const lemmaBannerHtml = hasDistinctLemma ? `
            <div class="p-3 rounded-2xl bg-amber-50/85 border border-amber-200/90 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <div class="space-y-0.5 text-amber-950">
                    <p class="leading-relaxed">
                        <strong class="text-slate-900">${escHtml(word)}</strong>
                        ${resolved.formIpa ? `<span class="font-mono text-[11px] text-indigo-700 ml-1">${escHtml(resolved.formIpa)}</span>` : ''}
                        là ${escHtml(resolved.inflectionLabelVi || 'dạng biến thể của')}
                        <strong class="text-indigo-700">${escHtml(resolved.lemma)}</strong>
                        ${lemmaIpa ? `<span class="font-mono text-[11px] text-slate-500 ml-0.5">${escHtml(lemmaIpa)}</span>` : ''}.
                    </p>
                    ${resolved.inflections && resolved.inflections.v1 ? `
                        <p class="text-[11px] text-amber-800/90 font-mono">
                            ${escHtml(resolved.inflections.v1)} → ${escHtml(resolved.inflections.v2)} → ${escHtml(resolved.inflections.v3)}
                        </p>
                    ` : ''}
                </div>
                <div class="flex items-center gap-1.5 shrink-0 flex-wrap">
                    <button type="button" onclick="openWordDetailModal('${encodedLemma}')"
                        class="px-2.5 py-1.5 rounded-xl bg-white hover:bg-indigo-600 text-indigo-700 hover:text-white border border-indigo-200 text-[11px] font-extrabold transition-all cursor-pointer">
                        Xem từ gốc "${escHtml(resolved.lemma)}" →
                    </button>
                    ${resolved.recommendMergeToLemma && bankMatch.matchType === 'none' ? `
                        <button type="button" onclick="vaWdSaveWord('${encoded}', this, true)"
                            class="px-2.5 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 text-[11px] font-bold transition-all cursor-pointer"
                            title="Lưu riêng dạng biến thể này thành 1 thẻ độc lập">
                            Lưu riêng "${escHtml(word)}"
                        </button>
                    ` : ''}
                </div>
            </div>
        ` : '';

        const separableBadgeHtml = (entry && typeof entry.separable === 'boolean')
            ? `<span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200/80">${entry.separable ? 'Tách được' : 'Không tách'}</span>`
            : '';

        const encEntryExample = entry && entry.example ? encodeURIComponent(entry.example) : '';
        const offlineCardHtml = entry ? `
            <div class="p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-200/70 space-y-2">
                <div class="flex items-center gap-2 flex-wrap">
                    ${entry.pos ? `<span class="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-white text-indigo-700 border border-indigo-200/80">${escHtml(entry.pos)}</span>` : ''}
                    <p class="text-sm sm:text-base font-extrabold text-emerald-700">${escHtml(entry.vi)}</p>
                </div>
                ${entry.example ? `
                    <div class="flex items-start justify-between gap-2">
                        <div class="space-y-0.5 min-w-0">
                            <p class="text-xs sm:text-sm font-semibold text-slate-800 italic">"${escHtml(entry.example)}"</p>
                            ${entry.exampleIpa ? `<p class="font-mono text-[11px] text-indigo-600/90 break-words">${escHtml(entry.exampleIpa)}</p>` : ''}
                            ${entry.exampleVi ? `<p class="text-xs text-slate-500">${escHtml(entry.exampleVi)}</p>` : ''}
                        </div>
                        <button type="button" onclick="vaWdSpeak('${encEntryExample}', this, 0.85)"
                            class="w-7 h-7 rounded-full bg-white hover:bg-indigo-600 text-indigo-600 hover:text-white border border-indigo-200 flex items-center justify-center shrink-0 transition-all cursor-pointer" title="Nghe câu ví dụ">
                            <i class="fa-solid fa-volume-low text-[11px]"></i>
                        </button>
                    </div>
                ` : ''}
                ${entry.note ? `
                    <p class="text-[11px] text-amber-900 bg-amber-50/90 border border-amber-200/80 rounded-xl px-2.5 py-1.5 leading-relaxed">
                        <i class="fa-solid fa-lightbulb text-amber-500 mr-1"></i>${escHtml(entry.note)}
                    </p>
                ` : ''}
            </div>
        ` : '';

        const INITIAL_SHOW = 3;
        const primaryMatches = lessonMatches.slice(0, INITIAL_SHOW);
        const extraMatches = lessonMatches.slice(INITIAL_SHOW);

        const lessonHtml = lessonMatches.length > 0 ? `
            <div class="space-y-2">
                <div class="flex items-center justify-between gap-2">
                    <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                        <i class="fa-solid fa-graduation-cap text-indigo-500"></i> Xuất hiện trong bài học của bạn (${lessonMatches.length})
                    </h4>
                </div>
                <div class="space-y-1.5">
                    ${primaryMatches.map(m => renderLessonItemHTML(m, word)).join('')}
                </div>
                ${extraMatches.length > 0 ? `
                    <div id="va-wd-extra-lessons" class="hidden space-y-1.5">
                        ${extraMatches.map(m => renderLessonItemHTML(m, word)).join('')}
                    </div>
                    <button type="button" data-extra-count="${extraMatches.length}" onclick="vaWdToggleExtraLessons(this)"
                        class="w-full py-2 px-3 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-600 hover:text-indigo-700 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer">
                        <i class="fa-solid fa-chevron-down text-[10px]"></i>
                        <span>Xem thêm ${extraMatches.length} câu trong bài học</span>
                    </button>
                ` : ''}
            </div>
        ` : '';

         const aiSectionHtml = cachedAI
       ? renderDeepAnalysisHTML(cachedAI, word, entry ? entry.ipa : '')
       : `
                <button type="button" onclick="triggerDeepWordAI('${encoded}', false)"
                    class="w-full py-3 px-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer">
                    <i class="fa-solid fa-wand-magic-sparkles"></i>
                    <span>Giải thích nhiều nghĩa &amp; Cụm từ (AI)</span>
                </button>
            `;

        const modal = document.createElement('div');
        modal.id = 'va-word-detail-modal';
        modal.className = 'fixed inset-0 z-[9990] bg-slate-900/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4';
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeWordDetailModal();
        });

        modal.innerHTML = `
            <div class="bg-white w-full sm:max-w-xl max-h-[88vh] rounded-t-3xl sm:rounded-3xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden">
                <!-- TẦNG 1: HEADER -->
                <div class="px-5 py-4 border-b border-slate-200 flex items-start justify-between gap-3 shrink-0">
                    <div class="min-w-0 space-y-1">
                        <div class="flex items-center gap-2 flex-wrap">
                            <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900 leading-none">${escHtml(word)}</h3>
                          <span id="va-wd-header-pos" class="${headerPosPillsHtml ? 'inline-flex items-center gap-1 flex-wrap' : 'hidden'}">${headerPosPillsHtml}</span>
                            ${entry && entry.level ? `<span class="px-2 py-0.5 rounded-md text-[11px] font-extrabold bg-indigo-50 text-indigo-700">${escHtml(entry.level)}</span>` : ''}
                            ${separableBadgeHtml}
                        </div>
                        ${displayIpa ? `<p class="font-mono text-xs text-indigo-600">${escHtml(displayIpa)}</p>` : ''}
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0">
                        <button type="button" onclick="vaWdSpeak('${encoded}', this, 0.9)"
                            class="w-9 h-9 rounded-full bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white flex items-center justify-center transition-all cursor-pointer" title="Nghe phát âm">
                            <i class="fa-solid fa-volume-high text-xs"></i>
                        </button>
                        ${saveBtnHtml}
                        <button type="button" onclick="closeWordDetailModal()"
                            class="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-all cursor-pointer" title="Đóng">
                            <i class="fa-solid fa-xmark text-sm"></i>
                        </button>
                    </div>
                </div>

                <!-- NỘI DUNG CUỘN -->
                <div class="flex-1 overflow-y-auto px-5 py-4 space-y-5">
                    <!-- Dải dẫn hướng từ nguyên mẫu (khi tra biến thể như meant / managers) -->
                    ${lemmaBannerHtml}
                    <!-- Nghĩa cốt lõi Offline -->
                    ${offlineCardHtml}
                    ${renderRelatedPhrasalVerbsHTML(word, entry)}

                    <!-- TẦNG 2: PHÂN TÍCH CHUYÊN SÂU AI + CACHE -->
                    <div id="va-wd-ai-section">${aiSectionHtml}</div>

                    <!-- Xuất hiện trong bài học -->
                    ${lessonHtml}
                </div>

                <!-- TẦNG 3: CHÂN POPUP (TRA CỨU NGOÀI) -->
                <div class="px-5 py-3 border-t border-slate-200 bg-slate-50/70 flex items-center justify-between gap-2 text-[11px] font-bold text-slate-500 shrink-0">
                    <span>Tra cứu mở rộng:</span>
                    <div class="flex items-center gap-3">
                        <a href="https://www.oxfordlearnersdictionaries.com/definition/english/${externalSlug}" target="_blank" rel="noopener" class="text-indigo-600 hover:underline inline-flex items-center gap-1">
                            Oxford <i class="fa-solid fa-arrow-up-right-from-square text-[9px]"></i>
                        </a>
                        <a href="https://dictionary.cambridge.org/dictionary/english/${externalSlug}" target="_blank" rel="noopener" class="text-indigo-600 hover:underline inline-flex items-center gap-1">
                            Cambridge <i class="fa-solid fa-arrow-up-right-from-square text-[9px]"></i>
                        </a>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeWordDetailModal();
    });

    global.WordDetailService = WordDetailService;
    global.openWordDetailModal = openWordDetailModal;
    global.closeWordDetailModal = closeWordDetailModal;
    global.triggerDeepWordAI = triggerDeepWordAI;
    global.vaWdSpeak = vaWdSpeak;
    global.vaWdSaveWord = vaWdSaveWord;
    global.vaWdRevealSpoiler = vaWdRevealSpoiler;
    global.vaWdToggleExtraLessons = vaWdToggleExtraLessons;
    global.openGeminiSettingsFromModal = openGeminiSettingsFromModal;
})(window);