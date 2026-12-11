/**
 * BỘ MÁY CHUẨN HÓA DẠNG TỪ & ĐỊNH TUYẾN NGUYÊN MẪU (js/lemma_resolver.js)
 * Kiến trúc thuần logic (không phụ thuộc DOM) — sẵn sàng chuyển sang lib/engines/lemma-resolver.ts trong Next.js.
 *
 * Chức năng:
 *  1. Làm sạch đầu vào (cắt dấu câu bám rìa, hạ chữ hoa đầu câu nhưng giữ danh từ riêng hợp lệ)
 *  2. Tra bảng bất quy tắc (meant -> mean, children -> child), danh sách ngoại lệ số nhiều (clothes, glasses, news...)
 *     và từ tách nghĩa độc lập (building, excited, left...)
 *  3. Tự động quy đổi biến thể có quy tắc về nguyên mẫu có thật trong VA_DICTIONARY_CORE (managers -> manager, worked -> work)
 *  4. Chuẩn hóa đối tượng gợi ý Phòng luyện dịch (tách hintForm/hintVi vs lemma/lemmaVi)
 */
(function (global) {
    if (global.VA_LEMMA_RESOLVER) return;

    function getData() {
        return global.VA_LEMMA_DATA || {
            IRREGULAR_VERBS: {},
            IRREGULAR_NOUNS: {},
            IRREGULAR_ADJECTIVES: {},
            PLURAL_ALWAYS: [],
            MEANING_SHIFT_PLURALS: [],
            LEXICALIZED_STANDALONE: [],
            PROPER_NOUNS: {}
        };
    }

    function getDict() {
        return (typeof global.VA_DICTIONARY_CORE === 'object' && global.VA_DICTIONARY_CORE)
            ? global.VA_DICTIONARY_CORE
            : {};
    }

    let _cachedSets = null;
    function getSets() {
        const d = getData();
        if (_cachedSets && _cachedSets._ref === d) return _cachedSets;
        _cachedSets = {
            _ref: d,
            pluralAlways: new Set((d.PLURAL_ALWAYS || []).map(w => String(w).toLowerCase())),
            meaningShiftPlurals: new Set((d.MEANING_SHIFT_PLURALS || []).map(w => String(w).toLowerCase())),
            lexicalized: new Set((d.LEXICALIZED_STANDALONE || []).map(w => String(w).toLowerCase()))
        };
        return _cachedSets;
    }

    /**
     * Làm sạch chuỗi từ và chuẩn hóa chữ hoa/thường thông minh:
     * - "Meant." -> "meant"
     * - "Vietnamese" -> "Vietnamese"
     * - "TV" -> "TV"
     * - "English menu" -> "English menu"
     */
    function cleanDisplayTerm(raw) {
        const stripped = String(raw || '')
            .replace(/[’`]/g, "'")
            .replace(/^[\s"'“”‘’(\[{.,!?;:]+|[\s"'“”‘’)\]}.,!?;:]+$/g, '')
            .replace(/\s+/g, ' ')
            .trim();
        if (!stripped) return '';

        const properMap = getData().PROPER_NOUNS || {};
        const lowerFull = stripped.toLowerCase();
        if (Object.prototype.hasOwnProperty.call(properMap, lowerFull)) {
            return properMap[lowerFull];
        }

        const tokens = stripped.split(' ');
        const normalizedTokens = tokens.map((tok, idx) => {
            const low = tok.toLowerCase();
            if (Object.prototype.hasOwnProperty.call(properMap, low)) {
                return properMap[low];
            }
            // Giữ các từ viết tắt toàn chữ hoa ngắn (2-4 ký tự, ví dụ ATM, IELTS) nếu không phải từ tiếng Anh thường
            if (/^[A-Z]{2,4}$/.test(tok) && !getDict()[low]) {
                return tok;
            }
            // Giữ danh từ riêng ở giữa câu (VD: "Hanoi" trong "in Hanoi") nếu không nằm trong từ điển thường
            if (idx > 0 && /^[A-Z][a-z]+$/.test(tok) && !getDict()[low]) {
                return tok;
            }
            return low;
        });

        return normalizedTokens.join(' ');
    }

    function normalizeKey(raw) {
        return cleanDisplayTerm(raw).toLowerCase();
    }

    function formatDisplayForLemma(lemmaLower) {
        const properMap = getData().PROPER_NOUNS || {};
        if (Object.prototype.hasOwnProperty.call(properMap, lemmaLower)) {
            return properMap[lemmaLower];
        }
        return lemmaLower;
    }

    function isKnownPhrase(lower) {
        if (!lower) return false;
        const dict = getDict();
        if (dict[lower]) return true;
        if (Array.isArray(global.VA_PHRASAL_VERBS)) {
            if (global.VA_PHRASAL_VERBS.some(pv => pv && String(pv.term || '').trim().toLowerCase() === lower)) {
                return true;
            }
        }
        if (global.VA_EXPRESSION_BY_ID && typeof global.VA_EXPRESSION_BY_ID === 'object') {
            const vals = Object.values(global.VA_EXPRESSION_BY_ID);
            if (vals.some(x => x && String(x.phrase || '').trim().toLowerCase() === lower)) {
                return true;
            }
        }
        return false;
    }

    // Danh sách từ tận cùng bằng -s KHÔNG phải số nhiều (phòng trường hợp không có trong Từ điển 3K)
    const NON_PLURAL_S_GUARD = new Set([
        'always', 'besides', 'towards', 'afterwards', 'backwards', 'forwards', 'upwards', 'downwards',
        'nowadays', 'sometimes', 'others', 'ours', 'yours', 'theirs', 'hers', 'whereas', 'perhaps',
        'alias', 'atlas', 'bias', 'canvas', 'chaos', 'christmas', 'cosmos', 'ethos', 'pathos', 'logos',
        'focus', 'campus', 'status', 'bonus', 'virus', 'minus', 'plus', 'census', 'consensus', 'genius',
        'radius', 'syllabus', 'stimulus', 'citrus', 'cactus', 'octopus', 'fungus', 'apparatus', 'walrus',
        'lens', 'iris', 'oasis', 'pelvis', 'tennis', 'cannabis', 'metropolis', 'acropolis',
        'diagnosis', 'prognosis', 'hypothesis', 'parenthesis', 'synthesis', 'analysis', 'paralysis',
        'ellipsis', 'synopsis', 'celsius', 'business', 'address', 'princess', 'actress', 'waitress'
    ]);

    const COMMON_PREFIXES = [
        'super', 'under', 'inter', 'trans', 'micro', 'macro', 'multi', 'cyber',
        'over', 'down', 'anti', 'auto', 'semi', 'mini', 'mega', 'tele', 'post', 'self',
        'pre', 'sub', 'out', 'non', 'dis', 'mis', 'mid', 'tri',
        'co', 're', 'un', 'in', 'up', 'ex', 'de', 'bi', 'e'
    ];

    const COMPOUND_HEADS = new Set([
        'mate', 'worker', 'maker', 'holder', 'keeper', 'owner', 'user', 'player', 'driver',
        'writer', 'reader', 'speaker', 'learner', 'manager', 'leader', 'member', 'builder',
        'shop', 'store', 'room', 'house', 'book', 'board', 'card', 'list', 'note', 'box',
        'bag', 'line', 'time', 'day', 'way', 'work', 'app', 'site', 'cast', 'shot', 'sheet',
        'mail', 'load', 'print', 'screen', 'phone', 'ware', 'bot', 'blog', 'vlog', 'chat',
        'code', 'link', 'tag', 'bar', 'tab', 'pad', 'top', 'set', 'kit', 'pack',
        'up', 'out', 'in', 'off', 'on', 'back', 'down', 'over'
    ]);

    let _extraVocabCache = { sig: '', set: new Set() };
    function getExtraKnownWords() {
        const repoLen = Array.isArray(global.VOCAB_REPOSITORY_DATA) ? global.VOCAB_REPOSITORY_DATA.length : 0;
        const packsLen = Array.isArray(global.VA_WARMUP_PACKS) ? global.VA_WARMUP_PACKS.length : 0;
        const sig = `${repoLen}_${packsLen}`;
        if (_extraVocabCache.sig === sig) return _extraVocabCache.set;

        const set = new Set();
        if (repoLen > 0) {
            for (const item of global.VOCAB_REPOSITORY_DATA) {
                const t = String((item && (item.term || item.word)) || '').trim().toLowerCase();
                if (t && !t.includes(' ')) set.add(t);
            }
        }
        if (packsLen > 0) {
            for (const pack of global.VA_WARMUP_PACKS) {
                const words = Array.isArray(pack && pack.words) ? pack.words : [];
                for (const w of words) {
                    const t = String((w && (w.term || w.word)) || '').trim().toLowerCase();
                    if (t && !t.includes(' ')) set.add(t);
                }
            }
        }
        _extraVocabCache = { sig, set };
        return set;
    }

    function isKnownSingleBase(cand, dict) {
        if (!cand || cand.length < 2) return false;
        if (dict[cand]) return true;
        if (getExtraKnownWords().has(cand)) return true;
        return false;
    }

    /**
     * Nhận diện từ gốc hợp lệ kể cả khi nằm ngoài kho 3.299 từ (VD: coworker, teammate, freelancer, webinar, spreadsheet...)
     */
    function isValidExtendedBase(cand, dict) {
        if (!cand || cand.length < 3) return false;
        if (isKnownSingleBase(cand, dict)) return true;

        // Lớp 1: Tiền tố ghép hoặc dạng có gạch nối (co + worker -> coworker / co-worker, sub + title -> subtitle, down + load -> download)
        for (const pref of COMMON_PREFIXES) {
            if (cand.startsWith(pref) && cand.length >= pref.length + 3) {
                const rest = cand.slice(pref.length);
                const hyphened = `${pref}-${rest}`;
                if (dict[hyphened] || isKnownSingleBase(rest, dict)) {
                    return true;
                }
            }
        }

        // Lớp 2: Từ ghép 2 thành phần (team + mate, spread + sheet, screen + shot, dead + line, flash + card, start + up...)
        if (cand.length >= 6) {
            for (let i = 3; i <= cand.length - 2; i++) {
                const left = cand.slice(0, i);
                const right = cand.slice(i);
                if (isKnownSingleBase(left, dict) && (isKnownSingleBase(right, dict) || COMPOUND_HEADS.has(right))) {
                    return true;
                }
            }
        }

        return false;
    }

    function isProductiveRegularNounPlural(lower) {
        if (!lower || lower.length < 6 || NON_PLURAL_S_GUARD.has(lower)) return null;
        if (lower.endsWith('ities') && lower.length >= 7) {
            return lower.slice(0, -3) + 'y';
        }
        if (lower.endsWith('ologies') && lower.length >= 9) {
            return lower.slice(0, -3) + 'y';
        }
        if (/(?:ers|ors|ists|tions|sions|ments|ships|hoods|isms|ables|ibles|grams|phones|casts|shots|sheets|boards|cards|lists|notes|books|mates|rooms|shops|stores|works|apps|sites)$/.test(lower)) {
            return lower.slice(0, -1);
        }
        return null;
    }

    function tryRegularRules(lower, dict) {
        const has = (cand) => Boolean(cand && cand.length >= 2 && dict[cand]);

        // 1. Số nhiều / chia ngôi 3 (-ies, -es, -s)
        if (lower.length > 3 && lower.endsWith('s') && !lower.endsWith('ss') && !lower.endsWith('us') && !lower.endsWith('is') && !NON_PLURAL_S_GUARD.has(lower)) {
            const candidates = [];
            if (lower.endsWith('ies') && lower.length > 4) {
                candidates.push(lower.slice(0, -3) + 'y');
            }
            if (lower.endsWith('es') && /(ches|shes|xes|zes|ses|oes)$/.test(lower)) {
                candidates.push(lower.slice(0, -2));
            }
            candidates.push(lower.slice(0, -1));

            // Ưu tiên 1: Khớp trực tiếp trong Từ điển lõi 3K
            for (const cand of candidates) {
                if (has(cand)) {
                    const entry = dict[cand];
                    const posStr = String(entry.pos || '').toLowerCase();
                    const isVerb = posStr === 'v' || posStr.startsWith('v/') || posStr.startsWith('v,');
                    return {
                        lemma: cand,
                        formType: isVerb ? 'regular_verb_s' : 'regular_plural',
                        inflectionLabelVi: isVerb ? 'dạng chia ngôi 3 của' : 'dạng số nhiều của'
                    };
                }
            }

            // Ưu tiên 2: Từ mở rộng (có trong 8 chặng/1000 từ, tiền tố ghép như co+worker, từ ghép như team+mate)
            for (const cand of candidates) {
                if (isValidExtendedBase(cand, dict)) {
                    return {
                        lemma: cand,
                        formType: 'regular_plural',
                        inflectionLabelVi: 'dạng số nhiều của'
                    };
                }
            }

            // Ưu tiên 3: Hậu tố danh từ năng suất ngoài 3K (freelancers -> freelancer, notifications -> notification, priorities -> priority...)
            const prodBase = isProductiveRegularNounPlural(lower);
            if (prodBase) {
                return {
                    lemma: prodBase,
                    formType: 'regular_plural',
                    inflectionLabelVi: 'dạng số nhiều của'
                };
            }
        }

        // 2. Quá khứ có quy tắc (-ied, -ed, -d, gấp đôi phụ âm)
        if (lower.length > 4 && lower.endsWith('ed')) {
            const candidates = [];
            if (lower.endsWith('ied')) {
                candidates.push(lower.slice(0, -3) + 'y');
            }
            const stemEd = lower.slice(0, -2);
            const stemD = lower.slice(0, -1);
            candidates.push(stemEd);
            candidates.push(stemD);
            if (stemEd.length >= 3 && stemEd[stemEd.length - 1] === stemEd[stemEd.length - 2]) {
                candidates.push(stemEd.slice(0, -1));
            }

            for (const cand of candidates) {
                if (has(cand) || isValidExtendedBase(cand, dict)) {
                    return {
                        lemma: cand,
                        formType: 'regular_past',
                        inflectionLabelVi: 'dạng quá khứ (-ed) của'
                    };
                }
            }
        }

        // 3. Dạng V-ing (-ying -> -ie, -ing, +e, bỏ gấp đôi phụ âm)
        if (lower.length > 4 && lower.endsWith('ing')) {
            const candidates = [];
            if (lower.endsWith('ying')) {
                candidates.push(lower.slice(0, -4) + 'ie');
            }
            const stem = lower.slice(0, -3);
            candidates.push(stem);
            candidates.push(stem + 'e');
            if (stem.length >= 3 && stem[stem.length - 1] === stem[stem.length - 2]) {
                candidates.push(stem.slice(0, -1));
            }

            for (const cand of candidates) {
                if (has(cand) || isValidExtendedBase(cand, dict)) {
                    return {
                        lemma: cand,
                        formType: 'regular_ing',
                        inflectionLabelVi: 'dạng V-ing của'
                    };
                }
            }
        }

        // 4. So sánh hơn / nhất (-ier/-iest, -er/-est) — CHỈ áp dụng nếu từ gốc là adj/adv
        if (lower.length > 4 && (lower.endsWith('er') || lower.endsWith('est'))) {
            const isEst = lower.endsWith('est');
            const candidates = [];
            if (isEst) {
                if (lower.endsWith('iest')) candidates.push(lower.slice(0, -4) + 'y');
                const stem = lower.slice(0, -3);
                candidates.push(stem, stem + 'e');
                if (stem.length >= 3 && stem[stem.length - 1] === stem[stem.length - 2]) {
                    candidates.push(stem.slice(0, -1));
                }
            } else {
                if (lower.endsWith('ier')) candidates.push(lower.slice(0, -3) + 'y');
                const stem = lower.slice(0, -2);
                candidates.push(stem, stem + 'e');
                if (stem.length >= 3 && stem[stem.length - 1] === stem[stem.length - 2]) {
                    candidates.push(stem.slice(0, -1));
                }
            }

            for (const cand of candidates) {
                if (has(cand)) {
                    const posStr = String(dict[cand].pos || '').toLowerCase();
                    if (/\b(adj|adv)\b/.test(posStr)) {
                        return {
                            lemma: cand,
                            formType: isEst ? 'regular_superlative' : 'regular_comparative',
                            inflectionLabelVi: isEst ? 'dạng so sánh nhất của' : 'dạng so sánh hơn của'
                        };
                    }
                }
            }
        }

        return null;
    }

    /**
     * Phân giải 1 từ hoặc cụm từ tiếng Anh về trạng thái chuẩn hóa đầy đủ.
     * @param {string} rawWord
     * @param {object} opts { keepForm?: boolean, pos?: string, explicitLemma?: string }
     */
    function resolve(rawWord, opts = {}) {
        const raw = String(rawWord || '').trim();
        const cleaned = cleanDisplayTerm(raw);
        const lower = cleaned.toLowerCase();
        const dict = getDict();
        const data = getData();
        const sets = getSets();
        const keepForm = Boolean(opts && opts.keepForm);
        const posHint = String((opts && opts.pos) || '').trim().toLowerCase();

        if (!cleaned) {
            return {
                raw,
                cleaned: '',
                canonical: '',
                lemma: '',
                normalizedKey: '',
                formType: 'empty',
                autoNormalizeOnSave: false,
                recommendMergeToLemma: false,
                changedFromRaw: false,
                inflectionLabelVi: '',
                inflections: null,
                formIpa: '',
                dictEntry: null,
                lemmaDictEntry: null
            };
        }

        // Nếu bài học truyền sẵn explicitLemma (từ JSON gợi ý đã chuẩn hóa hintForm/lemma)
        if (opts && opts.explicitLemma) {
            const expClean = cleanDisplayTerm(opts.explicitLemma);
            const expLower = expClean.toLowerCase();
            if (expLower && expLower !== lower) {
                const lemmaEntry = dict[expLower] || null;
                const canonical = keepForm ? cleaned : expClean;
                return {
                    raw,
                    cleaned,
                    canonical,
                    lemma: expClean,
                    normalizedKey: canonical.toLowerCase(),
                    formType: 'explicit_lemma',
                    autoNormalizeOnSave: !keepForm,
                    recommendMergeToLemma: false,
                    changedFromRaw: canonical !== raw,
                    inflectionLabelVi: 'dạng biến thể của',
                    inflections: null,
                    formIpa: '',
                    dictEntry: dict[canonical.toLowerCase()] || lemmaEntry,
                    lemmaDictEntry: lemmaEntry
                };
            }
        }

        // Cụm nhiều từ
        if (lower.includes(' ')) {
            if (!isKnownPhrase(lower)) {
                const artMatch = lower.match(/^(?:a|an|the)\s+([a-z'-]+)$/);
                if (artMatch && artMatch[1]) {
                    const sub = resolve(artMatch[1], { keepForm, pos: posHint });
                    if (sub.lemmaDictEntry || sub.dictEntry) {
                        const canonical = keepForm ? cleaned : sub.canonical;
                        return {
                            ...sub,
                            raw,
                            cleaned,
                            canonical,
                            normalizedKey: canonical.toLowerCase(),
                            formType: sub.formType === 'base' ? 'article_noun' : sub.formType,
                            autoNormalizeOnSave: !keepForm,
                            changedFromRaw: canonical !== raw,
                            inflectionLabelVi: sub.formType === 'base' ? 'dạng kèm mạo từ của' : sub.inflectionLabelVi
                        };
                    }
                }
            }
            const exactEntry = dict[lower] || null;
            return {
                raw,
                cleaned,
                canonical: cleaned,
                lemma: cleaned,
                normalizedKey: lower,
                formType: 'phrase',
                autoNormalizeOnSave: false,
                recommendMergeToLemma: false,
                changedFromRaw: cleaned !== raw,
                inflectionLabelVi: '',
                inflections: null,
                formIpa: '',
                dictEntry: exactEntry,
                lemmaDictEntry: exactEntry
            };
        }

        // 1. Ngoại lệ luôn số nhiều / số nhiều đổi nghĩa -> TUYỆT ĐỐI không cắt -s
        if (sets.pluralAlways.has(lower) || sets.meaningShiftPlurals.has(lower)) {
            const exactEntry = dict[lower] || null;
            return {
                raw,
                cleaned,
                canonical: cleaned,
                lemma: cleaned,
                normalizedKey: lower,
                formType: sets.pluralAlways.has(lower) ? 'plural_always' : 'meaning_shift_plural',
                autoNormalizeOnSave: false,
                recommendMergeToLemma: false,
                changedFromRaw: cleaned !== raw,
                inflectionLabelVi: '',
                inflections: null,
                formIpa: exactEntry ? (exactEntry.ipa || '') : '',
                dictEntry: exactEntry,
                lemmaDictEntry: exactEntry
            };
        }

        // Nhóm động từ nguyên mẫu độc lập đồng âm với V2/V3 của động từ khác
        // (VD: lay [v: đặt, để, đẻ trứng] vs V2 của lie [nằm]; ground, wound, bore, saw, found)
        const HOMOGRAPH_BASE_VERBS = new Set(['lay', 'ground', 'wound', 'bore', 'saw', 'found']);

        // 2. Động từ bất quy tắc (meant -> mean, bought -> buy, went -> go...)
        const irrVerb = (data.IRREGULAR_VERBS || {})[lower];
        if (irrVerb) {
            const lemmaDisplay = formatDisplayForLemma(irrVerb.lemma);
            const lemmaEntry = dict[irrVerb.lemma] || null;
            const exactEntry = dict[lower] || null;
            // Nhóm động từ nguyên mẫu đồng âm có mục từ riêng trong Từ điển lõi 3K (như "lay" = đặt/để)
            // -> luôn giữ độc lập kể cả khi posHint === 'v' (chỉ đính kèm relatedLemma để tham khảo).
            // Các từ tách nghĩa khác (left [adj], lost [adj], thought [n]) -> giữ độc lập nếu không ép pos='v'.
            const isHomographHeadword = HOMOGRAPH_BASE_VERBS.has(lower) && Boolean(exactEntry);
            const isStandaloneLex = isHomographHeadword || (sets.lexicalized.has(lower) && Boolean(exactEntry) && posHint !== 'v');
            if (isStandaloneLex) {
                return {
                    raw,
                    cleaned,
                    canonical: cleaned,
                    lemma: cleaned,
                    relatedLemma: lemmaDisplay,
                    normalizedKey: lower,
                    formType: 'lexicalized',
                    autoNormalizeOnSave: false,
                    recommendMergeToLemma: false,
                    changedFromRaw: cleaned !== raw,
                    inflectionLabelVi: `cũng là dạng chia của`,
                    inflections: { v1: irrVerb.v1, v2: irrVerb.v2, v3: irrVerb.v3 },
                    formIpa: irrVerb.ipa || (exactEntry ? exactEntry.ipa : ''),
                    dictEntry: exactEntry,
                    lemmaDictEntry: lemmaEntry
                };
            }

            const canonical = keepForm ? cleaned : lemmaDisplay;
            const labelMap = {
                irregular_v2_v3: 'dạng quá khứ (V2/V3) của',
                irregular_v2: 'dạng quá khứ (V2) của',
                irregular_v3: 'dạng quá khứ phân từ (V3) của',
                irregular_present: 'dạng chia hiện tại của'
            };

            return {
                raw,
                cleaned,
                canonical,
                lemma: lemmaDisplay,
                normalizedKey: canonical.toLowerCase(),
                formType: irrVerb.formType || 'irregular_verb',
                autoNormalizeOnSave: false,
                recommendMergeToLemma: !keepForm,
                hasLexicalizedSense: Boolean(irrVerb.hasLexicalizedSense),
                changedFromRaw: canonical !== raw,
                inflectionLabelVi: labelMap[irrVerb.formType] || 'dạng bất quy tắc của',
                inflections: { v1: irrVerb.v1, v2: irrVerb.v2, v3: irrVerb.v3 },
                formIpa: irrVerb.ipa || '',
                dictEntry: keepForm ? exactEntry : lemmaEntry,
                lemmaDictEntry: lemmaEntry
            };
        }

        // 3. Danh từ số nhiều bất quy tắc (children -> child, women -> woman...)
        const irrNoun = (data.IRREGULAR_NOUNS || {})[lower];
        if (irrNoun) {
            const lemmaDisplay = formatDisplayForLemma(irrNoun.lemma);
            const lemmaEntry = dict[irrNoun.lemma] || null;
            const exactEntry = dict[lower] || null;

            if (irrNoun.keepStandaloneDefault && !opts.forceLemma) {
                return {
                    raw,
                    cleaned,
                    canonical: cleaned,
                    lemma: cleaned,
                    relatedLemma: lemmaDisplay,
                    normalizedKey: lower,
                    formType: 'lexicalized',
                    autoNormalizeOnSave: false,
                    recommendMergeToLemma: false,
                    changedFromRaw: cleaned !== raw,
                    inflectionLabelVi: irrNoun.note || 'số nhiều của',
                    inflections: { singular: irrNoun.lemma, plural: lower },
                    formIpa: irrNoun.ipa || (exactEntry ? exactEntry.ipa : ''),
                    dictEntry: exactEntry || lemmaEntry,
                    lemmaDictEntry: lemmaEntry
                };
            }

            const canonical = keepForm ? cleaned : lemmaDisplay;
            return {
                raw,
                cleaned,
                canonical,
                lemma: lemmaDisplay,
                normalizedKey: canonical.toLowerCase(),
                formType: 'irregular_noun',
                autoNormalizeOnSave: !keepForm,
                recommendMergeToLemma: !keepForm,
                changedFromRaw: canonical !== raw,
                inflectionLabelVi: 'dạng số nhiều bất quy tắc của',
                inflections: { singular: irrNoun.lemma, plural: lower },
                formIpa: irrNoun.ipa || '',
                dictEntry: keepForm ? exactEntry : lemmaEntry,
                lemmaDictEntry: lemmaEntry
            };
        }

        // 4. Tính từ so sánh bất quy tắc (better -> good, worse -> bad...)
        const irrAdj = (data.IRREGULAR_ADJECTIVES || {})[lower];
        if (irrAdj) {
            const lemmaDisplay = formatDisplayForLemma(irrAdj.lemma);
            const lemmaEntry = dict[irrAdj.lemma] || null;
            const exactEntry = dict[lower] || null;
            const keepDefault = Boolean(irrAdj.keepStandaloneDefault) || keepForm;
            const canonical = keepDefault ? cleaned : lemmaDisplay;
            return {
                raw,
                cleaned,
                canonical,
                lemma: keepDefault ? cleaned : lemmaDisplay,
                relatedLemma: lemmaDisplay,
                normalizedKey: canonical.toLowerCase(),
                formType: keepDefault ? 'lexicalized' : irrAdj.formType,
                autoNormalizeOnSave: !keepDefault,
                recommendMergeToLemma: false,
                changedFromRaw: canonical !== raw,
                inflectionLabelVi: irrAdj.formType === 'irregular_superlative' ? 'dạng so sánh nhất của' : 'dạng so sánh hơn của',
                inflections: null,
                formIpa: irrAdj.ipa || '',
                dictEntry: exactEntry || lemmaEntry,
                lemmaDictEntry: lemmaEntry
            };
        }

        // 5. Từ nguyên mẫu / Từ tách nghĩa độc lập đã có trực tiếp trong Từ điển lõi (VD: teacher, manager, building, excited, abandoned)
        if (sets.lexicalized.has(lower) || dict[lower]) {
            const exactEntry = dict[lower] || null;
            return {
                raw,
                cleaned,
                canonical: cleaned,
                lemma: cleaned,
                normalizedKey: lower,
                formType: 'base',
                autoNormalizeOnSave: false,
                recommendMergeToLemma: false,
                changedFromRaw: cleaned !== raw,
                inflectionLabelVi: '',
                inflections: null,
                formIpa: exactEntry ? (exactEntry.ipa || '') : '',
                dictEntry: exactEntry,
                lemmaDictEntry: exactEntry
            };
        }

        // 6. Biến thể có quy tắc (managers -> manager, students -> student, worked -> work, playing -> play...)
        const reg = tryRegularRules(lower, dict);
        if (reg) {
            const lemmaDisplay = formatDisplayForLemma(reg.lemma);
            const lemmaEntry = dict[reg.lemma] || null;
            const canonical = keepForm ? cleaned : lemmaDisplay;
            return {
                raw,
                cleaned,
                canonical,
                lemma: lemmaDisplay,
                normalizedKey: canonical.toLowerCase(),
                formType: reg.formType,
                autoNormalizeOnSave: !keepForm,
                recommendMergeToLemma: false,
                changedFromRaw: canonical !== raw,
                inflectionLabelVi: reg.inflectionLabelVi,
                inflections: null,
                formIpa: '',
                dictEntry: lemmaEntry,
                lemmaDictEntry: lemmaEntry
            };
        }

        // 7. Mặc định: giữ nguyên dạng đã làm sạch chữ hoa/dấu câu
        return {
            raw,
            cleaned,
            canonical: cleaned,
            lemma: cleaned,
            normalizedKey: lower,
            formType: 'base',
            autoNormalizeOnSave: false,
            recommendMergeToLemma: false,
            changedFromRaw: cleaned !== raw,
            inflectionLabelVi: '',
            inflections: null,
            formIpa: '',
            dictEntry: null,
            lemmaDictEntry: null
        };
    }

    /**
     * Tách 2 lớp hiển thị & lưu trữ cho 1 mục gợi ý Phòng luyện dịch:
     * { hintForm, lemma, hintVi, lemmaVi, ipa, pos, level, resolved }
     */
    function resolveHintItem(hint) {
        if (!hint || typeof hint !== 'object') return null;
        const hintForm = String(hint.hintForm || hint.en || '').trim();
        const hintVi = String(hint.hintVi || hint.vi || '').trim();
        if (!hintForm) return null;

        const resolved = resolve(hintForm, {
            explicitLemma: hint.lemma || ''
        });

        const lemma = String(hint.lemma || resolved.canonical || hintForm).trim();
        const dictEntry = resolved.lemmaDictEntry || resolved.dictEntry || null;
        const lemmaVi = String(
            hint.lemmaVi ||
            (lemma.toLowerCase() !== hintForm.toLowerCase() && dictEntry && dictEntry.vi ? dictEntry.vi : '') ||
            hintVi
        ).trim();

        return {
            hintForm,
            hintVi,
            lemma,
            lemmaVi,
            ipa: (dictEntry && dictEntry.ipa) || '',
            pos: (dictEntry && dictEntry.pos) || '',
            level: (dictEntry && dictEntry.level) || '',
            changedToLemma: lemma.toLowerCase() !== hintForm.toLowerCase(),
            resolved
        };
    }

    global.VA_LEMMA_RESOLVER = {
        cleanDisplayTerm,
        normalizeKey,
        resolve,
        resolveHintItem
    };
})(window);
