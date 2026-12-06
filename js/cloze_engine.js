/**
 * CLOZE ENGINE v2 (js/cloze_engine.js)
 * Tầng Logic thuần (0% DOM) — Kết nối 4 nguồn độc lập với Hộp SRS:
 * 1. Từ điển 3K (VA_DICTIONARY_CORE)
 * 2. 200 Phrasal Verbs (VA_PHRASAL_VERBS — hỗ trợ đục tiểu từ & đục cả cụm)
 * 3. 1000 từ cốt lõi (VA_WARMUP_PACKS)
 * 4. Sơ đồ học (VA_DATA_REGISTRY — các Chặng ngữ pháp giao tiếp)
 * Tích hợp VA_WORD_MATCHER (bắt động từ bất quy tắc, tách đại từ) & chống lộ đuôi đáp án nhiễu.
 */
(function (global) {
    const POS_LABELS = {
        n: 'Danh từ (n)',
        v: 'Động từ (v)',
        adj: 'Tính từ (adj)',
        adv: 'Trạng từ (adv)',
        prep: 'Giới từ (prep)',
        conj: 'Liên từ (conj)',
        phr: 'Cụm từ (phr)',
        'phr.v': 'Cụm động từ (phr.v)',
        pron: 'Đại từ (pron)',
        det: 'Từ hạn định (det)',
        interj: 'Thán từ (interj)',
        grammar: 'Ngữ pháp'
    };

    const COMMON_PARTICLES = [
        'up', 'off', 'on', 'out', 'in', 'down', 'back', 'away',
        'for', 'over', 'into', 'through', 'around', 'by', 'with',
        'after', 'about', 'to', 'along', 'ahead', 'across', 'apart', 'together'
    ];

    // Bảng quy đổi dạng rút gọn/chia thì về từ gốc cho nguồn Sơ đồ học (dùng cho chế độ Chia dạng từ)
    const GRAMMAR_BASE_MAP = {
        am: 'be', is: 'be', are: 'be', was: 'be', were: 'be',
        "isn't": 'be (not)', "aren't": 'be (not)', "wasn't": 'be (not)', "weren't": 'be (not)',
        has: 'have', had: 'have',
        "don't have": 'have (not)', "doesn't have": 'have (not)',
        does: 'do', did: 'do', "don't": 'do (not)', "doesn't": 'do (not)', "didn't": 'do (not)'
    };

    // Nhóm nhiễu ngữ pháp tự nhiên cho Sơ đồ học
    const GRAMMAR_DISTRACTOR_GROUPS = [
        ['am', 'is', 'are', "isn't", "aren't", 'was', 'were'],
        ['my', 'your', 'his', 'her', 'our', 'their', 'its'],
        ['this', 'that', 'these', 'those'],
        ['have', 'has', "don't have", "doesn't have", 'had'],
        ['there is', 'there are', "there isn't", "there aren't", 'is there', 'are there'],
        ['do', 'does', 'did', "don't", "doesn't", "didn't"],
        ['in', 'on', 'at', 'for', 'to', 'from', 'with', 'about'],
        ['some', 'any', 'many', 'much', 'a', 'an', 'the']
    ];

    // Bảng V2 bất quy tắc nhỏ dùng để đồng bộ đuôi cho 3 đáp án nhiễu (tránh lộ đáp án)
    const IRREGULAR_PAST = {
        ask: 'asked', be: 'was', become: 'became', begin: 'began', blow: 'blew',
        break: 'broke', bring: 'brought', build: 'built', buy: 'bought', catch: 'caught',
        choose: 'chose', come: 'came', cost: 'cost', cut: 'cut', deal: 'dealt',
        do: 'did', draw: 'drew', drink: 'drank', drive: 'drove', eat: 'ate',
        fall: 'fell', feel: 'felt', fight: 'fought', find: 'found', fly: 'flew',
        forget: 'forgot', get: 'got', give: 'gave', go: 'went', grow: 'grew',
        hang: 'hung', have: 'had', hear: 'heard', hide: 'hid', hit: 'hit',
        hold: 'held', hurt: 'hurt', keep: 'kept', know: 'knew', lay: 'laid',
        lead: 'led', leave: 'left', lend: 'lent', let: 'let', lose: 'lost',
        make: 'made', mean: 'meant', meet: 'met', pay: 'paid', put: 'put',
        read: 'read', ride: 'rode', ring: 'rang', rise: 'rose', run: 'ran',
        say: 'said', see: 'saw', sell: 'sold', send: 'sent', set: 'set',
        shake: 'shook', show: 'showed', shut: 'shut', sing: 'sang', sit: 'sat',
        sleep: 'slept', speak: 'spoke', spend: 'spent', stand: 'stood', steal: 'stole',
        stick: 'stuck', swim: 'swam', take: 'took', teach: 'taught', tear: 'tore',
        tell: 'told', think: 'thought', throw: 'threw', understand: 'understood',
        wake: 'woke', wear: 'wore', win: 'won', write: 'wrote'
    };

    const STOPWORDS = new Set([
        'a', 'an', 'the', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'her', 'us', 'them',
        'and', 'or', 'but', 'so', 'to', 'of', 'in', 'on', 'at', 'by', 'for', 'with', 'very', 'too', 'here', 'there'
    ]);

    function escapeRegex(str) {
        return String(str || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    function normalizeText(str) {
        return String(str || '')
            .replace(/[’‘`]/g, "'")
            .trim()
            .toLowerCase()
            .replace(/\s+/g, ' ');
    }

    function shuffleArray(arr) {
        const copy = [...arr];
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }

    function matchCaseLike(sample, word) {
        if (!sample || !word) return word;
        if (sample[0] === sample[0].toUpperCase() && sample[0] !== sample[0].toLowerCase()) {
            return word[0].toUpperCase() + word.slice(1);
        }
        return word;
    }

    // ==================== TÌM TỪ TRONG CÂU (ƯU TIÊN VA_WORD_MATCHER) ====================
    function findTermMatch(sentence, term, isPhrasal = false) {
        const src = String(sentence || '');
        const cleanTerm = String(term || '').trim();
        if (!src || !cleanTerm) return null;

        // Tầng ưu tiên: VA_WORD_MATCHER (bắt chuẩn bất quy tắc, đổi chính tả, tách đại từ)
        if (global.VA_WORD_MATCHER && typeof global.VA_WORD_MATCHER.findTargetMatches === 'function') {
            const hits = global.VA_WORD_MATCHER.findTargetMatches(src, [
                { term: cleanTerm, type: isPhrasal ? 'pv' : 'core' }
            ]);
            if (Array.isArray(hits) && hits.length > 0) {
                const first = hits[0];
                return {
                    start: first.start,
                    end: first.end,
                    text: src.slice(first.start, first.end)
                };
            }
        }

        // Nhánh dự phòng bằng regex
        const parts = cleanTerm.split(/\s+/).filter(Boolean);
        let regex;
        if (parts.length >= 2) {
            const vEsc = escapeRegex(parts[0]);
            const restEsc = parts.slice(1).map(escapeRegex).join('\\s+');
            regex = new RegExp(`\\b(${vEsc}(?:s|es|ed|d|ing)?\\s+${restEsc})\\b`, 'i');
        } else {
            const wEsc = escapeRegex(cleanTerm);
            regex = new RegExp(`\\b(${wEsc}(?:s|es|ed|d|ing)?)\\b`, 'i');
        }
        const m = src.match(regex);
        if (!m || typeof m.index !== 'number') return null;
        return {
            start: m.index,
            end: m.index + m[0].length,
            text: m[0]
        };
    }

    function maskSpan(sentence, start, end) {
        return sentence.slice(0, start) + '_____' + sentence.slice(end);
    }

    // ==================== CHIA DẠNG TỪ CHO ĐÁP ÁN NHIỄU (CHỐNG LỘ ĐUÔI) ====================
    function toIngForm(base) {
        const w = String(base || '').toLowerCase();
        if (!w) return w;
        if (w.endsWith('ie')) return w.slice(0, -2) + 'ying';
        if (w.endsWith('e') && !w.endsWith('ee') && w.length > 2) return w.slice(0, -1) + 'ing';
        if (/^[a-z]*[^aeiou][aeiou][bdgmnprt]$/.test(w) && w.length <= 5 && !/[wxy]$/.test(w)) {
            return w + w[w.length - 1] + 'ing';
        }
        return w + 'ing';
    }

    function toPastForm(base) {
        const w = String(base || '').toLowerCase();
        if (!w) return w;
        if (IRREGULAR_PAST[w]) return IRREGULAR_PAST[w];
        if (w.endsWith('e')) return w + 'd';
        if (/[^aeiou]y$/.test(w)) return w.slice(0, -1) + 'ied';
        if (/^[a-z]*[^aeiou][aeiou][bdgmnprt]$/.test(w) && w.length <= 5 && !/[wxy]$/.test(w)) {
            return w + w[w.length - 1] + 'ed';
        }
        return w + 'ed';
    }

    function toSForm(base) {
        const w = String(base || '').toLowerCase();
        if (!w) return w;
        if (w === 'have') return 'has';
        if (w === 'be') return 'is';
        if (/[^aeiou]y$/.test(w)) return w.slice(0, -1) + 'ies';
        if (/(?:s|ss|sh|ch|x|z|o)$/.test(w)) return w + 'es';
        return w + 's';
    }

    function detectInflectionType(baseWord, answerWord, pos) {
        const b = normalizeText(baseWord);
        const a = normalizeText(answerWord);
        if (!b || !a || b === a) return 'base';

        // Cụm động từ: xét theo động từ đầu
        const bParts = b.split(' ');
        const aParts = a.split(' ');
        const bHead = bParts[0];
        const aHead = aParts[0];

        if (aHead === bHead) return 'base';
        if (aHead.endsWith('ing') && !bHead.endsWith('ing')) return 'ing';
        if (aHead.endsWith('ed') && !bHead.endsWith('ed')) return 'past';
        if ((aHead.endsWith('ies') || aHead.endsWith('es') || aHead.endsWith('s')) && !bHead.endsWith('s')) return 's';
        if (pos === 'v' || pos === 'phr.v' || IRREGULAR_PAST[bHead] === aHead) return 'past';
        return 'other';
    }

    function inflectDistractor(baseWord, inflType, sampleAnswer) {
        const clean = String(baseWord || '').trim();
        if (!clean || inflType === 'base' || inflType === 'other') return matchCaseLike(sampleAnswer, clean);

        const parts = clean.split(/\s+/);
        let head = parts[0];
        if (inflType === 'ing') head = toIngForm(head);
        else if (inflType === 'past') head = toPastForm(head);
        else if (inflType === 's') head = toSForm(head);

        const combined = parts.length > 1 ? `${head} ${parts.slice(1).join(' ')}` : head;
        return matchCaseLike(sampleAnswer, combined);
    }

    // ==================== NGUỒN 1: TỪ ĐIỂN 3K ====================
    function buildDictPool(dictObj) {
        if (!dictObj || typeof dictObj !== 'object') return [];
        const pool = [];

        for (const [rawWord, info] of Object.entries(dictObj)) {
            if (!info || !info.example || !info.exampleVi) continue;
            const word = String(rawWord || '').trim();
            if (!word || word.length < 2 || word.endsWith('-')) continue;

            const isPhrasal = word.includes(' ') && (info.pos === 'phr.v' || info.pos === 'v');
            const m = findTermMatch(info.example, word, isPhrasal);
            if (!m) continue;

            const exactAnswer = m.text;
            const maskedSentence = maskSpan(info.example, m.start, m.end);

            pool.push({
                id: `dict_${word.toLowerCase().replace(/\s+/g, '_')}`,
                source: 'dict',
                word,
                baseHint: word,
                ipa: info.ipa || '',
                pos: info.pos || '',
                posLabel: POS_LABELS[info.pos] || info.pos || 'Từ vựng',
                vi: info.vi || '',
                level: (info.level || 'A1').toUpperCase(),
                sentence: maskedSentence,
                fullSentence: info.example,
                exampleVi: info.exampleVi,
                answer: exactAnswer,
                allowBaseFallback: true
            });
        }
        return pool;
    }

    // ==================== NGUỒN 2: 200 PHRASAL VERBS ====================
    function buildPhrasalVerbPool(pvList) {
        if (!Array.isArray(pvList) || pvList.length === 0) return [];
        const pool = [];
        const seenKeys = new Set();

        pvList.forEach(item => {
            if (!item || !item.term) return;
            const term = String(item.term).trim();
            const parts = term.split(/\s+/).filter(Boolean);
            if (parts.length < 2) return;
            const particleStr = parts.slice(1).join(' ');
            const baseVerb = String(item.baseVerb || parts[0]).toLowerCase();
            const level = (item.level || 'A1').toUpperCase();
            const fallbackVi = item.vi || item.meanings?.[0]?.vi || '';

            // Lấy toàn bộ câu ví dụ (gồm câu chính + mảng meanings nếu có nhiều nghĩa)
            const variants = [];
            if (item.example && item.exampleVi) {
                variants.push({ example: item.example, exampleVi: item.exampleVi, vi: fallbackVi });
            }
            if (Array.isArray(item.meanings)) {
                item.meanings.forEach(mObj => {
                    if (!mObj?.example || !mObj?.exampleVi) return;
                    const dup = variants.some(v => normalizeText(v.example) === normalizeText(mObj.example));
                    if (!dup) {
                        variants.push({
                            example: mObj.example,
                            exampleVi: mObj.exampleVi,
                            vi: mObj.vi || fallbackVi
                        });
                    }
                });
            }

            variants.forEach((v, vIdx) => {
                const m = findTermMatch(v.example, term, true);
                if (!m) return;

                const span = m.text;
                const spanWords = span.trim().split(/\s+/);
                const isContiguous = spanWords.length === parts.length;

                // 1) Dạng ĐỤC TIỂU TỪ (chỉ che phần particle cuối, hoạt động chuẩn cả với cụm tách đại từ!)
                const particleRe = new RegExp(`\\b${escapeRegex(particleStr)}$`, 'i');
                const pMatch = span.match(particleRe);
                if (pMatch && typeof pMatch.index === 'number') {
                    const pStart = m.start + pMatch.index;
                    const pEnd = m.end;
                    const exactParticle = v.example.slice(pStart, pEnd);
                    const pKey = `pv_p_${item.id}_${vIdx}`;
                    if (!seenKeys.has(pKey)) {
                        seenKeys.add(pKey);
                        pool.push({
                            id: pKey,
                            source: 'pv',
                            pvMode: 'particle',
                            baseVerb,
                            word: term,
                            baseHint: term,
                            ipa: item.ipa || '',
                            pos: 'phr.v',
                            posLabel: 'Tiểu từ cụm động từ',
                            vi: v.vi || fallbackVi,
                            note: item.note || '',
                            level,
                            sentence: maskSpan(v.example, pStart, pEnd),
                            fullSentence: v.example,
                            exampleVi: v.exampleVi,
                            answer: exactParticle,
                            allowBaseFallback: false
                        });
                    }
                }

                // 2) Dạng ĐỤC CẢ CỤM (chỉ dùng cho các câu liền cụm để 1 ô nhập không bị tách đôi)
                if (isContiguous) {
                    const fKey = `pv_f_${item.id}_${vIdx}`;
                    if (!seenKeys.has(fKey)) {
                        seenKeys.add(fKey);
                        pool.push({
                            id: fKey,
                            source: 'pv',
                            pvMode: 'full',
                            baseVerb,
                            word: term,
                            baseHint: term,
                            ipa: item.ipa || '',
                            pos: 'phr.v',
                            posLabel: 'Cụm động từ (phr.v)',
                            vi: v.vi || fallbackVi,
                            note: item.note || '',
                            level,
                            sentence: maskSpan(v.example, m.start, m.end),
                            fullSentence: v.example,
                            exampleVi: v.exampleVi,
                            answer: span,
                            allowBaseFallback: true
                        });
                    }
                }
            });
        });

        return pool;
    }

    // ==================== NGUỒN 3: 1000 TỪ VỰNG CỐT LÕI ====================
    function buildWarmupPool(packs, pvList) {
        if (!Array.isArray(packs) || packs.length === 0) return [];
        const pvById = {};
        if (Array.isArray(pvList)) {
            pvList.forEach(p => { if (p && p.id) pvById[p.id] = p; });
        }

        const pool = [];
        packs.forEach(pack => {
            const day = Number(pack.day) || 1;
            const week = Math.ceil(day / 7);
            const dayLabel = `Ngày ${day}${pack.title ? ' • ' + pack.title : ''}`;

            // 10 từ cốt lõi của ngày
            if (Array.isArray(pack.words)) {
                pack.words.forEach((w, wIdx) => {
                    if (!w || !w.term || !w.example || !w.exampleVi) return;
                    const isPhr = w.term.includes(' ');
                    const m = findTermMatch(w.example, w.term, isPhr);
                    if (!m) return;

                    pool.push({
                        id: `wu_d${day}_w${wIdx}_${w.term.toLowerCase().replace(/\s+/g, '_')}`,
                        source: 'warmup',
                        day,
                        week,
                        dayTitle: dayLabel,
                        word: w.term,
                        baseHint: w.term,
                        ipa: w.ipa || '',
                        pos: w.pos || '',
                        posLabel: POS_LABELS[w.pos] || w.pos || 'Từ cốt lõi',
                        vi: w.vi || '',
                        level: (w.level || 'A1').toUpperCase(),
                        sentence: maskSpan(w.example, m.start, m.end),
                        fullSentence: w.example,
                        exampleVi: w.exampleVi,
                        answer: m.text,
                        allowBaseFallback: true
                    });
                });
            }

            // 2 Phrasal Verbs liên kết của ngày (nếu có)
            if (Array.isArray(pack.phrasalVerbIds)) {
                pack.phrasalVerbIds.forEach(pvId => {
                    const pv = pvById[pvId];
                    if (!pv || !pv.example || !pv.exampleVi) return;
                    const m = findTermMatch(pv.example, pv.term, true);
                    if (!m) return;
                    const spanWords = m.text.trim().split(/\s+/);
                    const termParts = pv.term.trim().split(/\s+/);
                    if (spanWords.length !== termParts.length) return;

                    pool.push({
                        id: `wu_d${day}_${pv.id}`,
                        source: 'warmup',
                        day,
                        week,
                        dayTitle: dayLabel,
                        word: pv.term,
                        baseHint: pv.term,
                        ipa: pv.ipa || '',
                        pos: 'phr.v',
                        posLabel: 'Cụm động từ (phr.v)',
                        vi: pv.vi || pv.meanings?.[0]?.vi || '',
                        note: pv.note || '',
                        level: (pv.level || 'A1').toUpperCase(),
                        sentence: maskSpan(pv.example, m.start, m.end),
                        fullSentence: pv.example,
                        exampleVi: pv.exampleVi,
                        answer: m.text,
                        allowBaseFallback: true
                    });
                });
            }
        });

        return pool;
    }

    // ==================== NGUỒN 4: SƠ ĐỒ HỌC (CHẶNG 1 – 5) ====================
    function extractRegisteredStages() {
        const reg = global.VA_DATA_REGISTRY;
        const allStructures = Array.isArray(global.SENTENCE_STRUCTURES_DATA)
            ? global.SENTENCE_STRUCTURES_DATA
            : (Array.isArray(global.structuresData) ? global.structuresData : []);

        if (!allStructures.length) return [];

        // Lấy tên tiêu đề từng chặng từ VA_DATA_REGISTRY.getLoadedStages() nếu có
        const metaById = {};
        if (reg && typeof reg.getLoadedStages === 'function') {
            const loaded = reg.getLoadedStages();
            if (Array.isArray(loaded)) {
                loaded.forEach(item => {
                    if (item && item.stageId) metaById[item.stageId] = item;
                });
            }
        }

        // Gom toàn bộ cấu trúc theo stageId (tự động nhận đủ từ stage_1 đến stage_8+ khi có dữ liệu)
        const grouped = {};
        allStructures.forEach(st => {
            if (!st || typeof st !== 'object') return;
            const sid = String(st.stageId || 'stage_1').trim();
            if (!grouped[sid]) {
                grouped[sid] = {
                    id: sid,
                    stageId: sid,
                    title: metaById[sid]?.title || st.stage || sid,
                    structures: []
                };
            }
            grouped[sid].structures.push(st);
        });

        // Sắp xếp đúng thứ tự Chặng 1 -> Chặng 8+ và chỉ giữ các chặng có bài học
        return Object.values(grouped)
            .filter(stage => stage.structures.length > 0)
            .sort((a, b) => {
                const na = Number((String(a.id).match(/\d+/) || [999])[0]);
                const nb = Number((String(b.id).match(/\d+/) || [999])[0]);
                return na - nb;
            });
    }

    function findExactPatternInSentence(sentence, patterns) {
        if (!Array.isArray(patterns) || !patterns.length) return null;
        // Ưu tiên cụm dài hơn trước (vd: "there aren't" trước "are", "doesn't have" trước "have")
        const sorted = [...patterns]
            .map(p => String(p || '').trim())
            .filter(p => p.length >= 2 && !p.startsWith("'"))
            .sort((a, b) => b.length - a.length);

        for (const pat of sorted) {
            const escPat = escapeRegex(pat).replace(/\s+/g, '\\s+');
            const re = new RegExp(`(?<![A-Za-z'])(${escPat})(?![A-Za-z'])`, 'i');
            const m = sentence.match(re);
            if (m && typeof m.index === 'number') {
                return { start: m.index, end: m.index + m[0].length, text: m[0], pattern: pat };
            }
        }
        return null;
    }

    function buildStagesPool() {
        const stages = extractRegisteredStages();
        if (!stages.length) return [];

        const pool = [];
        stages.forEach((stage, sIdx) => {
            const stageId = stage.id || stage.stageId || `stage_${sIdx + 1}`;
            const numMatch = String(stageId).match(/\d+/);
            const stageNum = numMatch ? Number(numMatch[0]) : (sIdx + 1);
            const stageShort = `Chặng ${stageNum}`;
            const stageTitle = stage.title || stageShort;
            const structures = Array.isArray(stage.structures) ? stage.structures : [];

            structures.forEach(struct => {
                const situations = Array.isArray(struct.situations) ? struct.situations : [];
                const reqPatterns = Array.isArray(struct.requiredPatterns) ? struct.requiredPatterns : [];
                const structLabel = struct.shortName || struct.title || 'Ngữ pháp';

                situations.forEach((sit, sitIdx) => {
                    const sentence = String(sit.sampleCasual || sit.sampleFormal || '').trim();
                    const vi = String(sit.vi || '').trim();
                    if (!sentence || !vi) return;

                    // Ưu tiên 1: Đục lỗ đúng mẫu ngữ pháp trọng tâm của trạm (requiredPatterns)
                    let m = findExactPatternInSentence(sentence, reqPatterns);
                    let isGrammarBlank = Boolean(m);
                    let word = m ? m.text.toLowerCase() : '';
                    let meaningVi = structLabel;
                    let baseHint = word;

                    if (isGrammarBlank) {
                        const mappedBase = GRAMMAR_BASE_MAP[normalizeText(m.text)];
                        if (mappedBase) baseHint = mappedBase;
                    } else {
                        // Ưu tiên 2: Đục lỗ từ vựng trong hints / keywords
                        const hintList = Array.isArray(sit.hints) ? sit.hints : [];
                        for (const h of hintList) {
                            if (!h?.en) continue;
                            const hm = findTermMatch(sentence, h.en, h.en.includes(' '));
                            if (hm) {
                                m = hm;
                                word = h.en;
                                baseHint = h.en;
                                meaningVi = h.vi || structLabel;
                                break;
                            }
                        }
                        if (!m && Array.isArray(sit.keywords)) {
                            for (const kw of sit.keywords) {
                                if (!kw || STOPWORDS.has(kw.toLowerCase())) continue;
                                const km = findTermMatch(sentence, kw, kw.includes(' '));
                                if (km) {
                                    m = km;
                                    word = kw;
                                    baseHint = kw;
                                    break;
                                }
                            }
                        }
                    }

                    if (!m) return;

                    pool.push({
                        id: `st_${stageId}_${sit.id || (struct.id + '_' + sitIdx)}`,
                        source: 'stages',
                        stageId,
                        stageNum,
                        stageShort,
                        stageTitle,
                        structId: struct.id || '',
                        structPatterns: reqPatterns,
                        isGrammarBlank,
                        context: sit.context || '',
                        grammarHint: sit.grammarHint || '',
                        proTip: sit.aiExplanation?.pro_tip || '',
                        word: baseHint,
                        baseHint,
                        ipa: sit.ipa || '',
                        pos: isGrammarBlank ? 'grammar' : 'v',
                        posLabel: structLabel,
                        vi: meaningVi,
                        level: (sit.level || struct.level || 'A1').toUpperCase(),
                        sentence: maskSpan(sentence, m.start, m.end),
                        fullSentence: sentence,
                        exampleVi: vi,
                        answer: m.text,
                        allowBaseFallback: !isGrammarBlank
                    });
                });
            });
        });

        return pool;
    }

    // ==================== SINH 3 ĐÁP ÁN NHIỄU THÔNG MINH (KHÔNG LỘ ĐUÔI) ====================
    function pickSmartDistractors(q, allPool) {
        const ansNorm = normalizeText(q.answer);
        const wordNorm = normalizeText(q.word);

        // Trường hợp 1: Phrasal Verb — Đục tiểu từ (ưu tiên tiểu từ cùng động từ gốc)
        if (q.source === 'pv' && q.pvMode === 'particle') {
            const ansWordCount = ansNorm.split(' ').length;
            const sameBaseParticles = allPool
                .filter(d => d.pvMode === 'particle' && d.baseVerb === q.baseVerb && normalizeText(d.answer) !== ansNorm)
                .map(d => d.answer);

            const otherPoolParticles = allPool
                .filter(d => d.pvMode === 'particle' && normalizeText(d.answer) !== ansNorm && normalizeText(d.answer).split(' ').length === ansWordCount)
                .map(d => d.answer);

            const picked = [];
            const pushUnique = (val) => {
                const vNorm = normalizeText(val);
                if (!vNorm || vNorm === ansNorm) return;
                if (picked.some(x => normalizeText(x) === vNorm)) return;
                picked.push(matchCaseLike(q.answer, val.toLowerCase()));
            };

            shuffleArray(sameBaseParticles).forEach(p => { if (picked.length < 3) pushUnique(p); });
            shuffleArray(otherPoolParticles).forEach(p => { if (picked.length < 3) pushUnique(p); });
            shuffleArray(COMMON_PARTICLES).forEach(p => { if (picked.length < 3) pushUnique(p); });

            return picked.slice(0, 3);
        }

        // Trường hợp 2: Sơ đồ học — Đục mẫu ngữ pháp (lấy từ nhóm ngữ pháp dễ nhầm)
        if (q.source === 'stages' && q.isGrammarBlank) {
            const picked = [];
            const pushUnique = (val) => {
                const vNorm = normalizeText(val);
                if (!vNorm || vNorm === ansNorm || vNorm.startsWith("'")) return;
                if (picked.some(x => normalizeText(x) === vNorm)) return;
                picked.push(matchCaseLike(q.answer, val));
            };

            // Ưu tiên từ chính requiredPatterns của trạm ngữ pháp đó
            if (Array.isArray(q.structPatterns)) {
                shuffleArray(q.structPatterns).forEach(p => { if (picked.length < 3) pushUnique(p); });
            }
            // Bổ sung từ nhóm nhiễu ngữ pháp chuẩn
            const matchingGroup = GRAMMAR_DISTRACTOR_GROUPS.find(grp => grp.includes(ansNorm));
            if (matchingGroup) {
                shuffleArray(matchingGroup).forEach(p => { if (picked.length < 3) pushUnique(p); });
            }
            // Dự phòng từ cùng chặng
            if (picked.length < 3) {
                const sibs = allPool.filter(d => d.isGrammarBlank && normalizeText(d.answer) !== ansNorm);
                shuffleArray(sibs).forEach(d => { if (picked.length < 3) pushUnique(d.answer); });
            }
            return picked.slice(0, 3);
        }

        // Trường hợp 3: Từ vựng / Phrasal Verb cả cụm (chống lộ đuôi -s/-ed/-ing)
        const inflType = detectInflectionType(q.word, q.answer, q.pos);
        const sameModePool = q.source === 'pv'
            ? allPool.filter(d => d.pvMode === 'full')
            : allPool;

        const baseFilter = (d) =>
            normalizeText(d.word) !== wordNorm &&
            normalizeText(d.answer) !== ansNorm;

        // Ưu tiên A: Cùng từ loại, cùng cấp độ, VÀ câu ví dụ đã sẵn cùng dạng chia (100% từ thật)
        let tierA = sameModePool.filter(d =>
            baseFilter(d) &&
            d.pos && d.pos === q.pos &&
            d.level === q.level &&
            detectInflectionType(d.word, d.answer, d.pos) === inflType
        );
        // Ưu tiên B: Cùng từ loại, cùng dạng chia
        let tierB = sameModePool.filter(d =>
            baseFilter(d) &&
            d.pos && d.pos === q.pos &&
            detectInflectionType(d.word, d.answer, d.pos) === inflType
        );
        // Ưu tiên C: Cùng từ loại & cấp độ (tự chia đuôi cho khớp inflType)
        let tierC = sameModePool.filter(d => baseFilter(d) && d.pos && d.pos === q.pos && d.level === q.level);
        let tierD = sameModePool.filter(d => baseFilter(d) && d.pos && d.pos === q.pos);
        let tierE = sameModePool.filter(baseFilter);

        const picked = [];
        const addVal = (rawText) => {
            const vNorm = normalizeText(rawText);
            if (!vNorm || vNorm === ansNorm || vNorm === wordNorm) return;
            if (picked.some(x => normalizeText(x) === vNorm)) return;
            picked.push(matchCaseLike(q.answer, rawText));
        };

        shuffleArray(tierA).forEach(d => { if (picked.length < 3) addVal(d.answer); });
        shuffleArray(tierB).forEach(d => { if (picked.length < 3) addVal(d.answer); });

        const fallbackTiers = [tierC, tierD, tierE];
        for (const tier of fallbackTiers) {
            if (picked.length >= 3) break;
            shuffleArray(tier).forEach(d => {
                if (picked.length < 3) {
                    const formatted = inflectDistractor(d.word, inflType, q.answer);
                    addVal(formatted);
                }
            });
        }

        return picked.slice(0, 3);
    }

    // ==================== LỌC & SINH LƯỢT LUYỆN (10 CÂU) ====================
    function isWordFormEligible(item) {
        if (!item || !item.answer || !item.baseHint) return false;
        if (item.source === 'pv' && item.pvMode === 'particle') return false;
        const ans = normalizeText(item.answer);
        const base = normalizeText(item.baseHint);
        return Boolean(ans && base && ans !== base);
    }

    function generateSession(pool, {
        source = 'dict',
        mode = 'quiz',
        level = 'ALL',
        pos = 'ALL',
        pvMode = 'particle',
        warmupFilter = 'ALL',
        stageId = 'ALL',
        count = 10
    } = {}) {
        if (!Array.isArray(pool) || pool.length === 0) return [];

        let filtered = pool;

        if (source === 'dict') {
            if (level !== 'ALL') filtered = filtered.filter(i => i.level === level);
            if (pos !== 'ALL') filtered = filtered.filter(i => i.pos === pos);
        } else if (source === 'pv') {
            const effectivePvMode = mode === 'wordform' ? 'full' : pvMode;
            filtered = filtered.filter(i => i.pvMode === effectivePvMode);
            if (level !== 'ALL') filtered = filtered.filter(i => i.level === level);
        } else if (source === 'warmup') {
            if (warmupFilter !== 'ALL') {
                if (String(warmupFilter).startsWith('week_')) {
                    const wNum = Number(String(warmupFilter).replace('week_', ''));
                    filtered = filtered.filter(i => i.week === wNum);
                } else if (String(warmupFilter).startsWith('day_')) {
                    const dNum = Number(String(warmupFilter).replace('day_', ''));
                    filtered = filtered.filter(i => i.day === dNum);
                }
            }
        } else if (source === 'stages') {
            if (stageId !== 'ALL') filtered = filtered.filter(i => i.stageId === stageId);
        }

        // Chế độ Chia dạng từ: chỉ giữ câu mà đáp án biến đổi khác từ gốc
        if (mode === 'wordform') {
            const wfItems = filtered.filter(isWordFormEligible);
            if (wfItems.length > 0) {
                filtered = wfItems;
            } else {
                // Nếu bộ lọc con quá hẹp không có câu biến đổi, nới rộng trong cùng nguồn
                filtered = pool.filter(isWordFormEligible);
            }
        }

        if (filtered.length === 0) return [];

        const selected = shuffleArray(filtered).slice(0, Math.min(count, filtered.length));

        return selected.map(q => {
            const distractors = pickSmartDistractors(q, pool);
            const options = shuffleArray([q.answer, ...distractors]);
            return { ...q, options };
        });
    }

    // ==================== CHẤM ĐIỂM & TÍNH XP ====================
    function checkAnswer(question, userInput, mode = 'quiz') {
        if (!question) return false;
        const u = normalizeText(userInput);
        if (!u) return false;

        const ans = normalizeText(question.answer);
        if (u === ans) return true;

        // Chế độ Chia dạng từ, tiểu từ Phrasal Verb và ngữ pháp Sơ đồ học: bắt buộc đúng dạng chia
        if (mode === 'wordform' || !question.allowBaseFallback) {
            return false;
        }
        return u === normalizeText(question.word);
    }

    function calculateXP({ mode = 'quiz', isCorrect = false, combo = 0, usedHint = false, hideVi = false }) {
        if (!isCorrect) return 0;
        let base = 10;
        if (mode === 'wordform') base = usedHint ? 12 : 18;
        else if (mode === 'typing') base = usedHint ? 10 : 15;

        const comboBonus = combo >= 3 ? 5 : 0;
        const pureEnBonus = hideVi ? 2 : 0;
        return base + comboBonus + pureEnBonus;
    }

    function buildTypingHint(answer, revealCount = 1) {
        const chars = String(answer || '').split('');
        return chars.map((ch, idx) => {
            if (ch === ' ' || ch === '-' || ch === "'") return ch;
            return idx < revealCount ? ch : '_';
        }).join(' ');
    }

    global.ClozeEngine = {
        POS_LABELS,
        buildClozePool: buildDictPool, // Giữ tương thích ngược
        buildDictPool,
        buildPhrasalVerbPool,
        buildWarmupPool,
        buildStagesPool,
        extractRegisteredStages,
        generateSession,
        checkAnswer,
        calculateXP,
        buildTypingHint,
        isWordFormEligible
    };
})(window);