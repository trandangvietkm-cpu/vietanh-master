/**
 * SRS VOCAB ENGINE (js/srs_vocab_engine.js)
 * Tầng Logic thuần (0% DOM) — Sẵn sàng chuyển thẳng sang Next.js (lib/srsVocabEngine.js)
 * Nâng cấp: Cách B (tách Hộp 4 Dài hạn vs Thuộc vĩnh viễn), Câu ví dụ động 4 tầng (tự nhận 100 ngày),
 * Đáp án nhiễu cùng từ loại (pos), Chống trí nhớ ảo khi dùng Gợi ý & Lùi mềm Hộp 4 -> Hộp 2.
 */
(function (global) {
    // Lưu câu vừa dùng gần nhất của từng từ trong phiên để xoay vòng, tránh lặp lại 1 câu liên tiếp
    const lastUsedSentenceMap = {};

    // Bộ chỉ mục quét chéo offline (tự động xây lại nếu VA_WARMUP_PACKS / VA_PHRASAL_VERBS / VA_DICTIONARY_CORE thay đổi)
    let crossIndexCache = { signature: '', map: Object.create(null) };

    // Động từ bất quy tắc phổ biến A1–B1 để đục lỗ mượt hơn trên câu ví dụ thật
    const IRREGULAR_FORMS = {
        be: ['am', 'is', 'are', 'was', 'were', 'been', 'being'],
        break: ['broke', 'broken'],
        bring: ['brought'],
        blow: ['blew', 'blown'],
        buy: ['bought'],
        catch: ['caught'],
        choose: ['chose', 'chosen'],
        come: ['came'],
        cut: ['cut', 'cutting'],
        do: ['does', 'did', 'done'],
        drink: ['drank', 'drunk'],
        drive: ['drove', 'driven'],
        eat: ['ate', 'eaten'],
        fall: ['fell', 'fallen'],
        feel: ['felt'],
        find: ['found'],
        forget: ['forgot', 'forgotten'],
        get: ['got', 'gotten', 'getting'],
        give: ['gave', 'given'],
        go: ['goes', 'went', 'gone'],
        grow: ['grew', 'grown'],
        hang: ['hung'],
        have: ['has', 'had', 'having'],
        hear: ['heard'],
        hold: ['held'],
        keep: ['kept'],
        know: ['knew', 'known'],
        lay: ['laid'],
        leave: ['left'],
        let: ['let', 'letting'],
        lose: ['lost'],
        make: ['made', 'making'],
        meet: ['met'],
        pay: ['paid'],
        put: ['put', 'putting'],
        read: ['read'],
        run: ['ran', 'running'],
        say: ['said'],
        see: ['saw', 'seen'],
        send: ['sent'],
        set: ['set', 'setting'],
        shut: ['shut', 'shutting'],
        sit: ['sat', 'sitting'],
        sleep: ['slept'],
        speak: ['spoke', 'spoken'],
        spend: ['spent'],
        stand: ['stood'],
        take: ['took', 'taken', 'taking'],
        tell: ['told'],
        think: ['thought'],
        throw: ['threw', 'thrown'],
        understand: ['understood'],
        wake: ['woke', 'woken', 'waking'],
        wear: ['wore', 'worn'],
        win: ['won', 'winning'],
        write: ['wrote', 'written', 'writing']
    };

    function escapeRegex(str) {
        return String(str || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    function normalizeSentenceKey(str) {
        return String(str || '').trim().toLowerCase().replace(/\s+/g, ' ');
    }

   function normalizeSinglePos(pos) {
        const p = String(pos || '').trim().toLowerCase().replace(/\.$/, '');
        if (!p) return '';
        if (p === 'phr.v' || p === 'phrv' || p === 'phrasal verb' || p === 'phr v' || p.startsWith('phr')) return 'phr.v';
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

    function parsePosTags(pos) {
        const raw = String(pos || '').trim();
        if (!raw) return [];
        const parts = raw.split(/[\/,|;]+/).map(normalizeSinglePos).filter(Boolean);
        return Array.from(new Set(parts));
    }

    function normalizePos(pos) {
        const tags = parsePosTags(pos);
        return tags[0] || '';
    }

    function sharesPosTag(tagsA, tagsB) {
        if (!tagsA.length || !tagsB.length) return false;
        return tagsA.some(t => tagsB.includes(t));
    }

    function shuffleArray(arr) {
        const copy = [...arr];
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }

    function buildSingleTokenAlternatives(token) {
        const clean = String(token || '').trim().toLowerCase();
        if (!clean) return [];
        const alts = new Set();
        const esc = escapeRegex(clean);

        alts.add(`${esc}(?:s|es|ed|d|ing)?`);

        // Bỏ 'e' khi thêm -ing / -ed / -d / -s (share -> sharing, smile -> smiled)
        if (clean.length >= 3 && clean.endsWith('e') && !clean.endsWith('ee')) {
            alts.add(`${escapeRegex(clean.slice(0, -1))}(?:ing|ed|d|s)`);
        }
        // Đổi phụ âm + y -> ies / ied (try -> tried, study -> studies)
        if (clean.length >= 3 && /[^aeiou]y$/.test(clean)) {
            alts.add(`${escapeRegex(clean.slice(0, -1))}(?:ies|ied)`);
        }
        // Gấp đôi phụ âm cuối (plan -> planned, stop -> stopping)
        if (clean.length >= 3 && /[aeiou][^aeiouwxy]$/.test(clean)) {
            const lastChar = clean.slice(-1);
            alts.add(`${esc}${escapeRegex(lastChar)}(?:ed|ing)`);
        }
        // Dạng bất quy tắc
        if (IRREGULAR_FORMS[clean]) {
            IRREGULAR_FORMS[clean].forEach(f => alts.add(escapeRegex(f)));
        }

        return Array.from(alts).sort((a, b) => b.length - a.length);
    }

    /**
     * Tìm & đục lỗ từ mục tiêu trong câu ví dụ (hỗ trợ cả từ đơn, biến thể đuôi và cụm động từ)
     */
    function findWordMatchInSentence(sentence, targetWord, exactOnly = false) {
        const full = String(sentence || '').trim();
        const word = String(targetWord || '').trim();
        if (!full || word.length < 2) return null;

        // Ưu tiên khớp chính xác dạng nguyên thể trước (đẹp nhất cho Hộp 2–4)
        const exactPattern = word.split(/\s+/).map(escapeRegex).join('\\s+');
        const exactRegex = new RegExp(`\\b(${exactPattern})\\b`, 'i');
        const exactHit = full.match(exactRegex);
        if (exactHit) {
            return {
                exactAnswer: exactHit[1],
                maskedSentence: full.replace(exactRegex, '_____'),
                isExactBase: true
            };
        }

        if (exactOnly) return null;

        // Mở rộng sang dạng chia thì / số nhiều (cho câu gốc, Warmup, Phrasal Verbs và câu tự đặt)
        const parts = word.split(/\s+/).filter(Boolean);
        let flexPattern = '';
        if (parts.length === 1) {
            flexPattern = buildSingleTokenAlternatives(parts[0]).join('|');
        } else {
            const firstAlts = buildSingleTokenAlternatives(parts[0]).join('|');
            const restPattern = parts.slice(1).map(escapeRegex).join('\\s+');
            flexPattern = `(?:${firstAlts})\\s+${restPattern}`;
        }

        try {
            const flexRegex = new RegExp(`\\b(${flexPattern})\\b`, 'i');
            const flexHit = full.match(flexRegex);
            if (flexHit) {
                return {
                    exactAnswer: flexHit[1],
                    maskedSentence: full.replace(flexRegex, '_____'),
                    isExactBase: false
                };
            }
        } catch (e) {}

        return null;
    }

    /**
     * Xây dựng chỉ mục quét chéo 1 lần trong bộ nhớ (O(1) khi tạo câu hỏi SRS)
     * Tự động cập nhật ngay khi dữ liệu VA_WARMUP_PACKS mở rộng từ 7 lên 100 ngày
     */
    function getCrossSentenceIndex(dictObj, warmupPacks, phrasalVerbs) {
        const wpList = Array.isArray(warmupPacks) ? warmupPacks : [];
        const pvList = Array.isArray(phrasalVerbs) ? phrasalVerbs : [];
        const dictKeys = dictObj ? Object.keys(dictObj) : [];
        const sig = `${wpList.length}|${pvList.length}|${dictKeys.length}`;

        if (crossIndexCache.signature === sig) {
            return crossIndexCache.map;
        }

        const indexMap = Object.create(null);
        const MAX_PER_TOKEN = 8;

        const addSentence = (en, vi, source, ownerTerm) => {
            const cleanEn = String(en || '').trim();
            const cleanVi = String(vi || '').trim();
            if (!cleanEn || !cleanVi || cleanEn.length < 15 || cleanEn.length > 115) return;

            const tokens = cleanEn.toLowerCase().match(/[a-z]{2,}/g);
            if (!tokens) return;
            const seenInSent = new Set();
            const normKey = normalizeSentenceKey(cleanEn);
            const ownerLower = String(ownerTerm || '').trim().toLowerCase();

            tokens.forEach(tok => {
                if (seenInSent.has(tok)) return;
                seenInSent.add(tok);
                if (!indexMap[tok]) indexMap[tok] = [];
                const bucket = indexMap[tok];
                if (bucket.length >= MAX_PER_TOKEN) return;
                if (bucket.some(c => c.normKey === normKey)) return;
                bucket.push({ en: cleanEn, vi: cleanVi, source, ownerLower, normKey });
            });
        };

        // Ưu tiên 1: Câu từ gói 1000 từ cốt lõi (Warmup 7 -> 100 ngày) — chuẩn A1–A2 tự nhiên
        wpList.forEach(pack => {
            (pack.words || []).forEach(w => {
                addSentence(w.example, w.exampleVi, 'warmup_cross', w.term);
            });
        });

        // Ưu tiên 2: Câu từ kho Phrasal Verbs (cả câu chính lẫn mảng meanings)
        pvList.forEach(pv => {
            addSentence(pv.example, pv.exampleVi, 'phrasal_cross', pv.term);
            if (Array.isArray(pv.meanings)) {
                pv.meanings.forEach(m => addSentence(m.example, m.exampleVi, 'phrasal_cross', pv.term));
            }
        });

        // Ưu tiên 3: Quét chéo từ Từ điển Oxford 3K
        if (dictObj) {
            for (let i = 0; i < dictKeys.length; i++) {
                const k = dictKeys[i];
                const info = dictObj[k];
                if (info && info.example && info.exampleVi) {
                    addSentence(info.example, info.exampleVi, 'dict_cross', k);
                }
            }
        }

        crossIndexCache = { signature: sig, map: indexMap };
        return indexMap;
    }

    /**
     * 1. Xác định Hộp Leitner hiện tại của từ (1 | 2 | 3 | 4)
     * Giữ tối đa = 4 để tương thích hoàn toàn với thẻ 2 mặt (Hộp X/4) bên Sổ tay
     */
    function getVocabBox(item) {
        if (!item) return 1;
        if (item.foreverMastered) return 4;
        const stage = Number(item.reviewStage) || 0;
        if (stage <= 0) return 1;
        if (stage === 1) return 2;
        if (stage === 2) return 3;
        return 4;
    }

    /**
     * 2. Kiểm tra từ có đang đến hạn ôn không (tự động loại trừ từ Thuộc vĩnh viễn)
     */
    function isDueForReview(item, nowTs = Date.now()) {
        if (!item || item.foreverMastered) return false;
        const box = getVocabBox(item);
        if (box === 1) return true;
        if (!item.nextReviewDue) return true;
        return new Date(item.nextReviewDue).getTime() <= nowTs;
    }

    /**
     * 3. Thống kê số lượng từ theo Cách B:
     *    - box1..box4: chỉ đếm từ đang tham gia SRS (loại hẳn foreverMastered khỏi box4)
     *    - foreverCount: tổng số từ đã tốt nghiệp / bấm Thuộc vĩnh viễn
     */
    function getBoxStats(vocabList, nowTs = Date.now()) {
        const list = Array.isArray(vocabList) ? vocabList : [];
        const stats = {
            total: list.length,
            activeTotal: 0,
            dueTotal: 0,
            box1: 0,
            box2: 0,
            box3: 0,
            box4: 0,
            dueBox1: 0,
            dueBox2: 0,
            dueBox3: 0,
            dueBox4: 0,
            foreverCount: 0
        };

        list.forEach(item => {
            if (!item) return;
            if (item.foreverMastered) {
                stats.foreverCount += 1;
                return;
            }
            stats.activeTotal += 1;
            const box = getVocabBox(item);
            stats[`box${box}`] += 1;
            if (isDueForReview(item, nowTs)) {
                stats.dueTotal += 1;
                stats[`dueBox${box}`] += 1;
            }
        });

        return stats;
    }

    /**
     * 4. Chọn câu ví dụ ngữ cảnh thông minh theo từng Hộp (4 tầng động, 100% Offline)
     */
    function enrichVocabWithContext(item, dictObj, extraSources = null) {
        const word = String(item.en || '').trim();
        const lower = word.toLowerCase();
        const box = getVocabBox(item);

        const warmupPacks = (extraSources && Array.isArray(extraSources.warmupPacks))
            ? extraSources.warmupPacks
            : (Array.isArray(global.VA_WARMUP_PACKS) ? global.VA_WARMUP_PACKS : []);
        const phrasalVerbs = (extraSources && Array.isArray(extraSources.phrasalVerbs))
            ? extraSources.phrasalVerbs
            : (Array.isArray(global.VA_PHRASAL_VERBS) ? global.VA_PHRASAL_VERBS : []);

        const dictHit = (dictObj && dictObj[lower]) ? dictObj[lower] : null;
        const pvHit = (global.VA_PHRASAL_VERBS_BY_TERM && global.VA_PHRASAL_VERBS_BY_TERM[lower])
            || phrasalVerbs.find(p => String(p.term || '').toLowerCase() === lower)
            || null;

        // Câu ví dụ gốc của thẻ (dùng làm điểm tựa ở Hộp 1 & dự phòng ở Hộp 2–4)
        const baseEn = (item.exampleEn && item.exampleEn.trim())
            ? item.exampleEn.trim()
            : ((dictHit && dictHit.example) || (pvHit && pvHit.example) || '');
        const baseVi = (item.exampleVi && item.exampleVi.trim())
            ? item.exampleVi.trim()
            : ((dictHit && dictHit.exampleVi) || (pvHit && pvHit.exampleVi) || '');
        const baseKey = normalizeSentenceKey(baseEn);

        const seenKeys = new Set();
        const tierPrimary = [];   // Tầng 1 (câu tự đặt) + Tầng 2 (khớp trực tiếp Warmup 100 ngày / Phrasal meanings)
        const tierCross = [];     // Tầng 3 (quét chéo Warmup / Phrasal / Từ điển 3K)
        let baseCandidate = null;

        const makeCandidate = (en, vi, source, exactOnly = false) => {
            const cleanEn = String(en || '').trim();
            if (!cleanEn) return null;
            const match = findWordMatchInSentence(cleanEn, word, exactOnly);
            if (!match) return null;
            return {
                en: cleanEn,
                vi: String(vi || '').trim(),
                source,
                normKey: normalizeSentenceKey(cleanEn),
                exactAnswer: match.exactAnswer,
                maskedSentence: match.maskedSentence,
                isExactBase: match.isExactBase
            };
        };

        if (baseEn) {
            baseCandidate = makeCandidate(baseEn, baseVi, 'notebook', false);
        }

        // Hộp 1: ưu tiên giữ câu gốc quen thuộc để tạo điểm tựa nhớ
        let chosen = null;
        if (box === 1 && baseCandidate) {
            chosen = baseCandidate;
        } else {
            // Tầng 1: Câu tiếng Anh do người dùng tự đặt (CHỈ đưa vào SRS khi đã qua Gemini AI duyệt)
            const userEx = String(item.userExampleEn || '').trim();
            if (userEx && item.userExampleVerified === true) {
                const userExVi = String(item.userExampleVi || '').trim();
                const c = makeCandidate(userEx, userExVi, 'user', false);
                if (c && !seenKeys.has(c.normKey)) {
                    seenKeys.add(c.normKey);
                    tierPrimary.push(c);
                }
            }

            // Tầng 2A: Đọc động trực tiếp từ VA_WARMUP_PACKS (7 -> 100 ngày)
            for (let i = 0; i < warmupPacks.length; i++) {
                const words = warmupPacks[i]?.words || [];
                for (let j = 0; j < words.length; j++) {
                    const w = words[j];
                    if (String(w.term || '').trim().toLowerCase() === lower && w.example) {
                        const c = makeCandidate(w.example, w.exampleVi, 'warmup', false);
                        if (c && !seenKeys.has(c.normKey)) {
                            seenKeys.add(c.normKey);
                            tierPrimary.push(c);
                        }
                    }
                }
            }

            // Tầng 2B: Khớp trực tiếp trong VA_PHRASAL_VERBS (câu chính + các nghĩa mở rộng)
            if (pvHit) {
                const pvPool = [{ en: pvHit.example, vi: pvHit.exampleVi }];
                if (Array.isArray(pvHit.meanings)) {
                    pvHit.meanings.forEach(m => pvPool.push({ en: m.example, vi: m.exampleVi }));
                }
                pvPool.forEach(p => {
                    const c = makeCandidate(p.en, p.vi, 'phrasal', false);
                    if (c && !seenKeys.has(c.normKey)) {
                        seenKeys.add(c.normKey);
                        tierPrimary.push(c);
                    }
                });
            }

            // Tầng 3: Quét chéo kho Warmup + Phrasal + Từ điển 3K (chỉ lấy khớp nguyên thể cho từ đơn để sạch ngữ cảnh)
            if (!word.includes(' ') && word.length >= 2) {
                const crossMap = getCrossSentenceIndex(dictObj, warmupPacks, phrasalVerbs);
                const rawHits = crossMap[lower] || [];
                rawHits.forEach(h => {
                    if (h.ownerLower === lower && h.source === 'dict_cross') return;
                    if (seenKeys.has(h.normKey)) return;
                    const c = makeCandidate(h.en, h.vi, h.source, true);
                    if (c) {
                        seenKeys.add(c.normKey);
                        tierCross.push(c);
                    }
                });
            }

            const lastKey = lastUsedSentenceMap[lower] || '';

            const pickBestFromPool = (pool) => {
                if (!pool || pool.length === 0) return null;
                // Ưu tiên câu KHÁC câu gốc trong Sổ tay để tránh học vẹt mặt câu
                const freshPool = pool.filter(c => c.normKey !== baseKey);
                let activePool = freshPool.length > 0 ? freshPool : pool;

                // Với Hộp 2 (trắc nghiệm), ưu tiên câu giữ nguyên thể từ để không lộ đáp án theo thì
                if (box === 2) {
                    const exactBasePool = activePool.filter(c => c.isExactBase);
                    if (exactBasePool.length > 0) activePool = exactBasePool;
                }

                // Tránh lặp lại câu vừa ôn ngay trước đó nếu có >= 2 lựa chọn
                const nonRepeat = activePool.filter(c => c.normKey !== lastKey);
                const finalPool = nonRepeat.length > 0 ? nonRepeat : activePool;
                return finalPool[Math.floor(Math.random() * finalPool.length)];
            };

            // Kết hợp xoay vòng: ưu tiên Tầng 1–2 (câu tự đặt & 100 ngày), nếu chưa có hoặc mới dùng thì mở sang Tầng 3
            const freshPrimary = tierPrimary.filter(c => c.normKey !== baseKey && c.normKey !== lastKey);
            if (freshPrimary.length > 0) {
                chosen = pickBestFromPool(freshPrimary);
            } else {
                const combinedFresh = [...tierPrimary, ...tierCross].filter(c => c.normKey !== baseKey);
                chosen = pickBestFromPool(combinedFresh) || pickBestFromPool(tierPrimary) || baseCandidate;
            }
        }

        if (chosen && chosen.normKey) {
            lastUsedSentenceMap[lower] = chosen.normKey;
        }

        const fullSentence = chosen ? chosen.en : baseEn;
        const sentenceVi = chosen ? chosen.vi : baseVi;
        const exactAnswer = chosen ? chosen.exactAnswer : word;
        const maskedSentence = chosen ? chosen.maskedSentence : fullSentence;
        const hasValidBlank = Boolean(chosen);
        const contextSource = (chosen && chosen.normKey !== baseKey) ? chosen.source : 'notebook';

        return {
            ...item,
            box,
            word,
            vi: item.vi || (dictHit ? dictHit.vi : '') || (pvHit ? pvHit.vi : ''),
            ipa: item.ipa || (dictHit ? dictHit.ipa : '') || (pvHit ? pvHit.ipa : ''),
            pos: item.pos || (dictHit ? dictHit.pos : '') || (pvHit ? pvHit.pos : ''),
            note: String(item.note || '').trim(),
            fullSentence,
            maskedSentence,
            sentenceVi,
            exactAnswer,
            hasValidBlank,
            contextSource
        };
    }

    /**
     * 5. Tạo câu hỏi theo độ khó từng Hộp Leitner:
     *    - Hộp 1: Nhìn câu tô sáng từ -> Chọn nghĩa tiếng Việt
     *    - Hộp 2: Câu khuyết từ + dịch Việt -> Chọn từ tiếng Anh (ưu tiên đáp án nhiễu cùng từ loại)
     *    - Hộp 3: Ngữ cảnh mới + dịch Việt -> Tự gõ từ tiếng Anh
     *    - Hộp 4: Ngữ cảnh mới + ưu tiên Nghe -> Tự gõ củng cố trí nhớ dài hạn
     */
    function buildReviewQuestion(rawItem, allVocab, dictObj, extraSources = null) {
        const item = enrichVocabWithContext(rawItem, dictObj, extraSources);
        const mode = item.box === 1 ? 'meaning_quiz' : (item.box === 2 ? 'cloze_quiz' : 'cloze_typing');

        const dictEntries = dictObj ? Object.entries(dictObj) : [];
        const pvList = (extraSources && Array.isArray(extraSources.phrasalVerbs))
            ? extraSources.phrasalVerbs
            : (Array.isArray(global.VA_PHRASAL_VERBS) ? global.VA_PHRASAL_VERBS : []);

        const options = [];
        const targetLower = item.word.toLowerCase();
        const ansLower = item.exactAnswer.toLowerCase();
        const targetPosTags = parsePosTags(item.pos);

        if (mode === 'meaning_quiz') {
            const poolVi = [];
            (allVocab || []).forEach(v => {
                if (v.en && v.en.toLowerCase() !== targetLower && v.vi && v.vi.trim().toLowerCase() !== item.vi.trim().toLowerCase()) {
                    poolVi.push(v.vi.trim());
                }
            });
            if (poolVi.length < 3) {
                shuffleArray(dictEntries).slice(0, 25).forEach(([w, info]) => {
                    if (w.toLowerCase() !== targetLower && info?.vi && info.vi.trim().toLowerCase() !== item.vi.trim().toLowerCase()) {
                        poolVi.push(info.vi.trim());
                    }
                });
            }
            const distractors = shuffleArray([...new Set(poolVi)]).slice(0, 3);
            options.push(...shuffleArray([item.vi, ...distractors]));
        } else if (mode === 'cloze_quiz') {
            const isPhrasal = targetPosTags.includes('phr.v') || item.word.includes(' ');
            const samePosPool = [];
            const fallbackPool = [];

            const canUseWord = (w) => {
                const lw = String(w || '').trim().toLowerCase();
                return lw && lw !== targetLower && lw !== ansLower;
            };

            if (isPhrasal) {
                // Nếu mục tiêu là Phrasal Verb -> lấy đáp án nhiễu cùng là Phrasal Verb
                (allVocab || []).forEach(v => {
                    if (canUseWord(v.en) && String(v.en).includes(' ')) samePosPool.push(v.en.trim());
                });
                if (samePosPool.length < 3) {
                    shuffleArray(pvList).slice(0, 15).forEach(pv => {
                        if (canUseWord(pv.term)) samePosPool.push(pv.term.trim());
                    });
                }
            } else {
                // Ưu tiên lấy từ cùng từ loại (pos) trong Sổ tay trước
                (allVocab || []).forEach(v => {
                    if (!canUseWord(v.en) || String(v.en).includes(' ')) return;
                    const vLower = v.en.trim().toLowerCase();
                    const vPosTags = parsePosTags(v.pos || dictObj?.[vLower]?.pos);
                    if (sharesPosTag(targetPosTags, vPosTags)) {
                        samePosPool.push(v.en.trim());
                    } else {
                        fallbackPool.push(v.en.trim());
                    }
                });

                // Nếu trong Sổ tay chưa đủ 3 từ cùng loại -> lấy bù từ Từ điển 3K cùng loại từ
                if (samePosPool.length < 3 && targetPosTags.length > 0) {
                    const dictSamePos = dictEntries.filter(([w, info]) =>
                        canUseWord(w) && !w.includes(' ') && sharesPosTag(targetPosTags, parsePosTags(info?.pos))
                    );
                    shuffleArray(dictSamePos).slice(0, 12).forEach(([w]) => samePosPool.push(w));
                }

                // Dự phòng cuối cùng nếu từ tự thêm không rõ từ loại
                if (samePosPool.length < 3) {
                    shuffleArray(fallbackPool).forEach(w => samePosPool.push(w));
                }
                if (samePosPool.length < 3) {
                    shuffleArray(dictEntries).slice(0, 15).forEach(([w]) => {
                        if (canUseWord(w) && !w.includes(' ')) samePosPool.push(w);
                    });
                }
            }

            const distractors = shuffleArray([...new Set(samePosPool)]).slice(0, 3);
            options.push(...shuffleArray([item.exactAnswer, ...distractors]));
        }

        return { ...item, mode, options };
    }

    /**
     * 6. Chấm đáp án & tính trạng thái Hộp mới:
     *    - Lộ trình chuẩn SRS: 1 → 3 → 7 → 14 → 30 → 90 ngày -> Tốt nghiệp vĩnh viễn
     *    - Bấm Gợi ý (usedHint) khi trả lời đúng -> giữ nguyên Hộp (hẹn ôn lại ngày mai), tránh trí nhớ ảo
     *    - Sai ở Hộp 4 -> lùi mềm về Hộp 2 (reviewStage = 1); sai ở Hộp 1–3 -> về Hộp 1 (reviewStage = 0)
     */
    function evaluateAnswer(question, userInput, options = {}) {
        const norm = (s) => String(s || '').trim().toLowerCase().replace(/\s+/g, ' ');
        const u = norm(userInput);
        let isCorrect = false;

        if (question.mode === 'meaning_quiz') {
            isCorrect = u === norm(question.vi);
        } else {
            isCorrect = u === norm(question.exactAnswer) || u === norm(question.word);
        }

        const curStage = Number(question.reviewStage) || 0;
        const curBox = getVocabBox(question);
        const now = new Date();
        const isDue = isDueForReview(question, now.getTime());
        const usedHint = Boolean(options && options.usedHint);

        // Trường hợp ÔN SỚM (chưa đến hạn) và trả lời ĐÚNG -> Giữ nguyên Hộp & lịch hẹn cũ, không cày XP ảo
        if (isCorrect && !isDue) {
            return {
                isCorrect: true,
                isEarlyReview: true,
                usedHintHold: false,
                softLapse: false,
                xpGain: 0,
                waitDays: 0,
                newBox: curBox,
                patch: {
                    reviewStage: curStage,
                    mastered: curBox >= 4,
                    foreverMastered: Boolean(question.foreverMastered),
                    nextReviewDue: question.nextReviewDue || null
                }
            };
        }

        // Trường hợp ĐÚNG nhưng có bấm Gợi ý -> Giữ nguyên Hộp, hẹn ôn lại sau 1 ngày (chống trí nhớ ảo)
        if (isCorrect && usedHint) {
            const holdWaitDays = curStage > 0 ? 1 : 0;
            const holdDue = holdWaitDays > 0
                ? new Date(now.getTime() + holdWaitDays * 86400000).toISOString()
                : null;
            return {
                isCorrect: true,
                isEarlyReview: false,
                usedHintHold: true,
                softLapse: false,
                xpGain: 5,
                waitDays: holdWaitDays,
                newBox: curBox,
                patch: {
                    reviewStage: curStage,
                    mastered: curBox >= 4,
                    foreverMastered: false,
                    nextReviewDue: holdDue
                }
            };
        }

        let nextStage = curStage;
        let nextMastered = false;
        let nextForever = false;
        let waitDays = 0;
        let xpGain = 0;
        let softLapse = false;

        if (isCorrect) {
            nextStage = curStage + 1;
            const daysMap = { 1: 1, 2: 3, 3: 7, 4: 14, 5: 30, 6: 90 };
            xpGain = curBox === 1 ? 15 : (curBox === 2 ? 20 : 30);

            if (nextStage >= 7) {
                nextMastered = true;
                nextForever = true;
                waitDays = 0;
            } else {
                nextMastered = nextStage >= 3;
                waitDays = daysMap[nextStage] || 7;
            }
        } else {
            // Trả lời sai: Hộp 4 lùi mềm về Hộp 2 (stage 1); Hộp 1–3 về Hộp 1 (stage 0)
            if (curBox === 4) {
                nextStage = 1;
                softLapse = true;
            } else {
                nextStage = 0;
            }
            nextMastered = false;
            nextForever = false;
            waitDays = 0;
            xpGain = 0;
        }

        let nextReviewDue = null;
        if (waitDays > 0) {
            const dueDate = new Date(now.getTime() + waitDays * 86400000);
            nextReviewDue = dueDate.toISOString();
        }

        return {
            isCorrect,
            isEarlyReview: false,
            usedHintHold: false,
            softLapse,
            xpGain,
            waitDays,
            newBox: nextForever ? 4 : Math.min(4, nextStage + 1),
            patch: {
                reviewStage: nextStage,
                mastered: nextMastered,
                foreverMastered: nextForever,
                nextReviewDue
            }
        };
    }

    function buildTypingHint(answer, revealCount = 1) {
        return String(answer || '').split('').map((ch, idx) => {
            if (ch === ' ' || ch === '-') return ch;
            return idx < revealCount ? ch : '_';
        }).join(' ');
    }

    global.SrsVocabEngine = {
        getVocabBox,
        isDueForReview,
        getBoxStats,
        buildReviewQuestion,
        evaluateAnswer,
        buildTypingHint,
        normalizePos,
        parsePosTags
    };
})(window);