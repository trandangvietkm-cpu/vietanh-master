/**
 * MODULE 2: TRÍ TUỆ NHÂN TẠO, CHẤM ĐIỂM & PHÁT ÂM (js/ai_evaluator.js)
 * Mô hình chấm điểm tinh gọn: So khớp chặt đa đáp án (Strict Multi-Answer) + Word-Level Diff chuẩn xác + Gemini AI Fallback.
 */

        // Hàm tự động sinh dữ liệu Gợi ý Mức 2 (Ngữ pháp), Mức 3 (Cách tạo câu) & Các cách nói tương tự
        function buildRichPedagogyData(question) {
            let grammarHint = question.grammarHint || "";
            if (!grammarHint) {
                if (question.isStructureMode && question.structureInfo) {
                    const st = question.structureInfo;
                    const ctx = (question.context || "").toLowerCase();
                    let tenseNote = "Chú ý chia thì của động từ chính phù hợp với ngữ cảnh thời gian trong câu.";
                    if (ctx.includes("quá khứ") || question.vi.toLowerCase().includes("hôm qua") || question.vi.toLowerCase().includes("trước đây")) {
                        tenseNote = "Ngữ cảnh xảy ra trong quá khứ nên cần chia động từ ở thì Quá khứ (V-ed/V2 hoặc had + V3 đối với câu ước quá khứ).";
                    } else if (ctx.includes("tương lai") || question.vi.toLowerCase().includes("sẽ")) {
                        tenseNote = "Ngữ cảnh hướng tới tương lai nên ưu tiên dùng 'will' hoặc động từ khuyết thiếu phù hợp.";
                    } else if (ctx.includes("câu hỏi") || question.vi.includes("?")) {
                        tenseNote = "Đây là câu nghi vấn/lịch sự, hãy chú ý đảo trợ động từ / To be lên trước chủ ngữ.";
                    }
                    grammarHint = `Áp dụng công thức <strong>${st.formula}</strong>. ${tenseNote}`;
                } else {
                    const isQuestion = question.vi.includes("?");
                    grammarHint = isQuestion
                        ? "Đây là câu hỏi giao tiếp thực tế: Hãy đảo trợ động từ hoặc To be (Do/Does/Did/Is/Are/Can/Would...) lên trước chủ ngữ."
                        : "Xác định rõ mệnh đề chính (Chủ ngữ + Động từ chia theo thì) và liên từ nối hai vế câu (so, because, to, when...) sao cho tự nhiên.";
                }
            }

            let constructionHint = question.constructionHint || "";
            if (!constructionHint) {
                const words = question.sampleCasual.split(' ');
                const masked = words.map((w, idx) => {
                    if (idx < 2 || idx === words.length - 1 || w.length <= 3 || idx % 2 === 0) return w;
                    return '<span class="text-indigo-500 font-mono">___</span>';
                }).join(' ');

                const hintSteps = (question.hints || []).map((h, i) => `<span class="inline-block bg-purple-100 text-purple-800 px-2 py-0.5 rounded-md text-xs font-semibold mr-1 mb-1">Bước ${i + 1}: ${h.en}</span>`).join(' <i class="fa-solid fa-arrow-right text-[10px] text-purple-400 mr-1"></i> ');

                constructionHint = `
                    <div class="mb-2">${hintSteps}</div>
                    <div class="text-xs text-slate-500 mb-1">Khung câu gợi ý (điền vào chỗ trống):</div>
                    <div class="font-semibold text-slate-900">${masked}</div>
                `;
            }

            let alternatives = question.alternatives || [];
            if (!alternatives || alternatives.length === 0) {
                alternatives = generateAlternativeExpressions(question);
            }

            return { grammarHint, constructionHint, alternatives };
        }

        function toGerundPhrase(verb) {
            if (!verb) return "";
            const v = verb.toLowerCase().trim();
            const map = {
                drive: "driving", commute: "commuting", fix: "fixing", resolve: "resolving",
                deliver: "delivering", master: "mastering", achieve: "achieving", prepare: "preparing",
                walk: "walking", get: "getting", reach: "reaching", export: "exporting",
                quit: "quitting", leave: "leaving", make: "making", finish: "finishing",
                complete: "completing", sign: "signing", register: "registering"
            };
            if (map[v]) return map[v];
            if (v.endsWith("e") && !v.endsWith("ee")) return v.slice(0, -1) + "ing";
            return v + "ing";
        }

        function buildCleanStructuralVariation(question) {
            const casual = (question.sampleCasual || "").trim();
            const formal = (question.sampleFormal || "").trim();
            const sid = (question.isStructureMode && question.structureInfo) ? question.structureInfo.id : "";

            if (sid === "struct_1" || /^it\s+(usually\s+)?(takes|took|will take|'ll take)/i.test(casual)) {
                let m = casual.match(/^It\s+(?:usually\s+)?takes\s+me\s+(.*?)\s+to\s+(\w+)\b(.*)$/i);
                if (m) return { label: "Cấu trúc tương đương (Spend + time + V-ing)", en: `I usually spend ${m[1]} ${toGerundPhrase(m[2])}${m[3]}` };
                m = casual.match(/^It\s+took\s+me\s+(.*?)\s+to\s+(\w+)\b(.*)$/i);
                if (m) return { label: "Cấu trúc tương đương (Spent + time + V-ing)", en: `I spent ${m[1]} ${toGerundPhrase(m[2])}${m[3]}` };
                m = casual.match(/^It\s+took\s+our\s+team\s+(.*?)\s+to\s+(\w+)\b(.*)$/i);
                if (m) return { label: "Cấu trúc tương đương (Spent + time + V-ing)", en: `Our team spent ${m[1]} ${toGerundPhrase(m[2])}${m[3]}` };
                m = casual.match(/^How\s+long\s+did\s+it\s+take\s+you\s+to\s+(\w+)\b(.*)$/i);
                if (m) return { label: "Cấu trúc tương đương (How much time did you spend...)", en: `How much time did you spend ${toGerundPhrase(m[1])}${m[2]}` };
            }

            if (sid === "struct_2" || /would you (guys )?mind/i.test(casual)) {
                if (/would you (?:guys )?mind if i/i.test(casual)) {
                    const alt = casual.replace(/Would you (?:guys )?mind if I (\w+)/i, "Is it okay with you if I $1");
                    return { label: "Giao tiếp thân mật (Is it okay if I...)", en: alt };
                }
                const alt = casual.replace(/Would you mind/i, "Do you mind");
                if (alt !== casual) return { label: "Giao tiếp thân mật (Do you mind + V-ing)", en: alt };
            }

            if (sid === "struct_3" || /not only/i.test(casual)) {
                const alt = casual
                    .replace(/not only/i, "both")
                    .replace(/,\s*but\s+(?:she's|he's|it's|she|he|it|they)\s+also/i, " and")
                    .replace(/\s+but\s+also\s+/i, " as well as ");
                if (alt !== casual) return { label: "Biến thể tương đương (Both... and / As well as)", en: alt };
            }

            if (sid === "struct_4" || /used to/i.test(casual)) {
                if (/am|is|are|m|s|re\s+(?:already\s+|totally\s+|still\s+not\s+)?used to/i.test(casual)) {
                    const alt = casual.replace(/used to/i, "accustomed to");
                    return { label: "Biến thể nâng cao (Be accustomed to)", en: alt };
                }
                const alt = casual.replace(/I used to/i, "Back then, I would often");
                if (alt !== casual) return { label: "Diễn đạt thói quen xưa (Would often + V)", en: alt };
            }

            if (sid === "struct_5" || /no matter/i.test(casual)) {
                const alt = casual
                    .replace(/No matter how/i, "However")
                    .replace(/No matter what/i, "Whatever")
                    .replace(/No matter where/i, "Wherever")
                    .replace(/No matter who/i, "Whoever")
                    .replace(/No matter when/i, "Whenever");
                if (alt !== casual) return { label: "Rút gọn chuẩn bản xứ (However / Whatever / Wherever)", en: alt };
            }

            if (sid === "struct_6" || /\bi wish\b/i.test(casual)) {
                const alt = casual.replace(/\bI wish\b/i, "If only");
                if (alt !== casual) return { label: "Nhấn mạnh cảm xúc (If only - Giá như...)", en: alt };
            }

            if (/high time|about time/i.test(casual)) {
                const alt = /high time/i.test(casual)
                    ? casual.replace(/high time/i, "about time")
                    : casual.replace(/about time/i, "high time");
                return { label: "Biến thể tương đương (It's about/high time)", en: alt };
            }

            let naturalAlt = casual
                .replace(/^Can we /i, "Could we possibly ")
                .replace(/^Do you have /i, "Have you got ")
                .replace(/^I'm feeling /i, "I feel ")
                .replace(/\ba lot of\b/i, "plenty of")
                .replace(/\babout\b/i, "roughly");

            if (naturalAlt === casual && formal && formal !== casual) {
                naturalAlt = formal.replace(/approximately/i, "around").replace(/prior to/i, "before");
            }

            return {
                label: "Biến thể giao tiếp linh hoạt (Alternative)",
                en: naturalAlt
            };
        }

        function generateAlternativeExpressions(question) {
            const casual = (question.sampleCasual || "").trim();
            const formal = (question.sampleFormal || "").trim();
            const list = [];

            if (formal && formal.toLowerCase() !== casual.toLowerCase()) {
                list.push({
                    label: "Trang trọng / Công việc (Formal)",
                    en: formal,
                    speakable: formal
                });
            }

            const structVar = buildCleanStructuralVariation(question);
            if (structVar && structVar.en && structVar.en.toLowerCase() !== casual.toLowerCase() && structVar.en.toLowerCase() !== formal.toLowerCase()) {
                list.push({
                    label: structVar.label,
                    en: structVar.en,
                    speakable: structVar.en
                });
            }

            if (list.length < 2) {
                const secondAlt = (formal || casual)
                    .replace(/approximately/i, "roughly")
                    .replace(/about (\d+)/i, "around $1")
                    .replace(/every morning/i, "each morning")
                    .replace(/right now/i, "at the moment");
                if (secondAlt.toLowerCase() !== casual.toLowerCase() && !list.some(x => x.en.toLowerCase() === secondAlt.toLowerCase())) {
                    list.push({
                        label: "Diễn đạt tương đương (Natural Variation)",
                        en: secondAlt,
                        speakable: secondAlt
                    });
                }
            }

            return list;
        }

        // BỘ CHUYỂN ĐỔI PHIÊN ÂM QUỐC TẾ IPA (ENGLISH -> IPA TRANSCRIBER)
        const IPA_DICT = {
            "i": "aɪ", "i'm": "aɪm", "i've": "aɪv", "i'd": "aɪd", "i'll": "aɪl", "me": "miː", "my": "maɪ",
            "you": "juː", "you're": "jʊr", "you'll": "juːl", "you'd": "juːd", "your": "jʊr", "we": "wiː", "we've": "wiːv", "we'll": "wiːl", "our": "ˈaʊər", "us": "ʌs",
            "he": "hiː", "he's": "hiːz", "his": "hɪz", "him": "hɪm", "she": "ʃiː", "she's": "ʃiːz", "her": "hɜːr",
            "it": "ɪt", "it's": "ɪts", "it'll": "ˈɪtəl", "they": "ðeɪ", "their": "ðɛr", "them": "ðɛm",
            "is": "ɪz", "am": "æm", "are": "ɑːr", "was": "wʌz", "were": "wɜːr", "be": "biː", "been": "bɪn", "being": "ˈbiːɪŋ",
            "have": "hæv", "has": "hæz", "had": "hæd", "hadn't": "ˈhædənt", "having": "ˈhævɪŋ",
            "do": "duː", "does": "dʌz", "doesn't": "ˈdʌzənt", "did": "dɪd", "didn't": "ˈdɪdənt", "don't": "doʊnt",
            "will": "wɪl", "would": "wʊd", "wouldn't": "ˈwʊdənt", "can": "kæn", "can't": "kænt", "could": "kʊd", "should": "ʃʊd", "may": "meɪ", "might": "maɪt", "must": "mʌst",
            "the": "ðə", "a": "ə", "an": "æn", "this": "ðɪs", "that": "ðæt", "these": "ðiːz", "those": "ðoʊz",
            "to": "tuː", "of": "ʌv", "in": "ɪn", "on": "ɑːn", "at": "æt", "for": "fɔːr", "with": "wɪð", "from": "frʌm", "by": "baɪ", "about": "əˈbaʊt", "around": "əˈraʊnd", "into": "ˈɪntuː", "under": "ˈʌndər", "over": "ˈoʊvər", "after": "ˈæftər", "before": "bɪˈfɔːr", "prior": "ˈpraɪər", "during": "ˈdʊrɪŋ", "while": "waɪl", "within": "wɪˈðɪn", "up": "ʌp", "down": "daʊn", "out": "aʊt", "off": "ɔːf", "through": "θruː",
            "and": "ænd", "or": "ɔːr", "but": "bʌt", "so": "soʊ", "because": "bɪˈkɔːz", "if": "ɪf", "when": "wɛn", "where": "wɛr", "who": "huː", "what": "wʌt", "how": "haʊ", "as": "æz", "than": "ðæn", "though": "ðoʊ",
            "not": "nɑːt", "no": "noʊ", "all": "ɔːl", "any": "ˈɛni", "some": "sʌm", "many": "ˈmɛni", "much": "mʌtʃ", "more": "mɔːr", "most": "moʊst", "other": "ˈʌðər", "others": "ˈʌðərz", "such": "sʌtʃ", "only": "ˈoʊnli", "also": "ˈɔːlsoʊ", "too": "tuː", "very": "ˈvɛri", "quite": "kwaɪt", "just": "dʒʌst", "still": "stɪl", "already": "ɔːlˈrɛdi", "always": "ˈɔːlweɪz", "usually": "ˈjuːʒuəli", "typically": "ˈtɪpɪkli", "often": "ˈɔːfən", "never": "ˈnɛvər",
            "isn't": "ˈɪzənt", "aren't": "ɑːrnt", "wasn't": "ˈwɑːzənt", "weren't": "wɜːrnt", "doctor": "ˈdɑːktər", "nurse": "nɜːrs", "student": "ˈstuːdənt", "students": "ˈstuːdənts", "national": "ˈnæʃənəl", "university": "ˌjuːnɪˈvɜːrsəti"
        };

        function fallbackWordToIPA(word) {
            if (typeof window.VA_DICTIONARY_CORE === 'object' && window.VA_DICTIONARY_CORE && window.VA_DICTIONARY_CORE[word]?.ipa) {
                return window.VA_DICTIONARY_CORE[word].ipa.replace(/^\/|\/$/g, '');
            }
            let w = word.toLowerCase();
            w = w.replace(/tion$/g, 'ʃən')
                 .replace(/sion$/g, 'ʒən')
                 .replace(/ing$/g, 'ɪŋ')
                 .replace(/ed$/g, 'd')
                 .replace(/ly$/g, 'li')
                 .replace(/er$/g, 'ər')
                 .replace(/ee/g, 'iː')
                 .replace(/ea/g, 'iː')
                 .replace(/oo/g, 'uː')
                 .replace(/ou/g, 'aʊ')
                 .replace(/ow/g, 'oʊ')
                 .replace(/ai/g, 'eɪ')
                 .replace(/ay/g, 'eɪ')
                 .replace(/sh/g, 'ʃ')
                 .replace(/ch/g, 'tʃ')
                 .replace(/th/g, 'θ')
                 .replace(/ph/g, 'f')
                 .replace(/ck/g, 'k');
            return w;
        }

        function sentenceToIPA(sentence) {
            if (!sentence) return "";
            const clean = sentence.replace(/^["']|["']$/g, '').trim();
            const tokens = clean.split(/\s+/);
            const ipaWords = tokens.map(token => {
                const puncMatch = token.match(/^([^a-zA-Z0-9']*)([a-zA-Z0-9'-]+)([^a-zA-Z0-9']*)$/);
                if (!puncMatch) return token;
                const [, prefix, core, suffix] = puncMatch;
                const lower = core.toLowerCase();
                const mapped = IPA_DICT[lower] || fallbackWordToIPA(lower);
                const pause = /[.,;!?—-]/.test(suffix) ? suffix + " " : "";
                return mapped + pause;
            });
            return `/${ipaWords.join(' ').replace(/\s+/g, ' ').trim()}/`;
        }

        function speakTargetAnswer(rate = 0.95, btnEl = null) {
            const question = getActiveQuestionObject();
            if (!question) return;
            speakText(question.sampleCasual, btnEl, rate, { audioId: question.id });
        }

        // ==================== 4. HỆ THỐNG CHẤM CHẶT ĐA ĐÁP ÁN & WORD DIFF ====================
        const CONTRACTION_EXPANSION_MAP = {
            "i'm": ["i", "am"], "you're": ["you", "are"], "he's": ["he", "is"], "she's": ["she", "is"],
            "it's": ["it", "is"], "we're": ["we", "are"], "they're": ["they", "are"],
            "i've": ["i", "have"], "you've": ["you", "have"], "we've": ["we", "have"], "they've": ["they", "have"],
            "i'd": ["i", "would"], "you'd": ["you", "would"], "he'd": ["he", "would"], "she'd": ["she", "would"], "we'd": ["we", "would"], "they'd": ["they", "would"], "it'd": ["it", "would"],
            "i'll": ["i", "will"], "you'll": ["you", "will"], "he'll": ["he", "will"], "she'll": ["she", "will"], "it'll": ["it", "will"], "we'll": ["we", "will"], "they'll": ["they", "will"],
            "'ll": ["will"],
            "don't": ["do", "not"], "doesn't": ["does", "not"], "didn't": ["did", "not"],
            "won't": ["will", "not"], "can't": ["can", "not"], "cannot": ["can", "not"],
            "couldn't": ["could", "not"], "wouldn't": ["would", "not"], "shouldn't": ["should", "not"],
            "isn't": ["is", "not"], "aren't": ["are", "not"], "wasn't": ["was", "not"], "weren't": ["were", "not"],
            "haven't": ["have", "not"], "hasn't": ["has", "not"], "hadn't": ["had", "not"],
            "that's": ["that", "is"], "there's": ["there", "is"], "let's": ["let", "us"],
            "what's": ["what", "is"], "where's": ["where", "is"], "who's": ["who", "is"],
            "here's": ["here", "is"], "how's": ["how", "is"], "when's": ["when", "is"], "why's": ["why", "is"]
        };

        const OFFLINE_SYNONYM_GROUPS = [
            ["hi", "hello", "hey"],
            ["big", "large", "huge"],
            ["small", "little", "tiny"],
            ["nice", "good", "beautiful", "pretty", "lovely", "kind", "friendly", "great"],
            ["happy", "glad", "joyful"],
            ["tired", "exhausted", "sleepy"],
            ["smart", "intelligent", "clever"],
            ["fast", "quick", "rapid"],
            ["mom", "mum", "mother"],
            ["dad", "father"],
            ["kids", "children"],
            ["kid", "child"],
            ["movie", "film"],
            ["movies", "films"],
            ["fridge", "refrigerator"],
            ["restroom", "bathroom", "toilet", "washroom"],
            ["shop", "store"],
            ["shops", "stores"],
            ["cafe", "café"],
            ["office", "company", "workplace"],
            ["colleagues", "coworkers"],
            ["colleague", "coworker"],
            ["staff", "employees", "workers"],
            ["trip", "holiday", "vacation"],
            ["near", "nearby", "close"],
            ["very", "really", "quite", "so"],
            ["often", "frequently"],
            ["job", "occupation", "work"],
            ["chef", "cook"],
            ["tv", "television"],
            ["phone", "cellphone", "mobile"],
            ["wifi", "wi-fi"],
            ["email", "e-mail"],
            // Động từ kèm đủ dạng chia phổ biến
            ["learn", "study"],
            ["learns", "studies"],
            ["learned", "learnt", "studied"],
            ["learning", "studying"],
            ["start", "begin"],
            ["starts", "begins"],
            ["started", "began"],
            ["starting", "beginning"],
            ["finish", "complete"],
            ["finishes", "completes"],
            ["finished", "completed"],
            ["finishing", "completing"],
            ["buy", "purchase"],
            ["buys", "purchases"],
            ["bought", "purchased"],
            ["buying", "purchasing"]
        ];

        const OFFLINE_SYNONYM_MAP = {};
        OFFLINE_SYNONYM_GROUPS.forEach(group => {
            group.forEach(w => {
                if (!OFFLINE_SYNONYM_MAP[w]) OFFLINE_SYNONYM_MAP[w] = new Set();
                group.forEach(other => OFFLINE_SYNONYM_MAP[w].add(other));
            });
        });

        function areWordsSynonyms(w1, w2) {
            if (!w1 || !w2) return false;
            if (w1 === w2) return true;
            return Boolean(OFFLINE_SYNONYM_MAP[w1] && OFFLINE_SYNONYM_MAP[w1].has(w2));
        }

        const NUMBER_WORD_EQUIV = {
            "1": "one", "2": "two", "3": "three", "4": "four", "5": "five",
            "6": "six", "7": "seven", "8": "eight", "9": "nine", "10": "ten",
            "15": "fifteen", "20": "twenty", "30": "thirty", "45": "forty-five", "60": "sixty"
        };

        function escapeRegexPattern(str) {
            return String(str || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        }

        function hasExactWholeWordOrPhrase(haystack, needle) {
            const h = (haystack || '').toLowerCase().trim();
            const n = (needle || '').toLowerCase().trim();
            if (!h || !n) return false;
            const re = new RegExp(`(?:^|[^a-z0-9'])${escapeRegexPattern(n)}(?:$|[^a-z0-9'])`, 'i');
            return re.test(h);
        }

        function normalizeSingleTokenForDiff(rawToken) {
            const clean = (rawToken || "")
                .toLowerCase()
                .replace(/[’‘`]/g, "'")
                .replace(/^(wi)-(fi)$/i, "wifi")
                .replace(/^(e)-(mail)$/i, "email")
                .replace(/^[^a-z0-9':.-]+|[^a-z0-9'-]+$/g, "");
            if (!clean) return [];

            // 1. Chuẩn hóa AM / PM (a.m., a.m, am, p.m., p.m, pm)
            if (/^a\.?m\.?$/i.test(clean)) return ["am"];
            if (/^p\.?m\.?$/i.test(clean)) return ["pm"];

            // 2. Chuẩn hóa o'clock / oclock (châm chước thiếu dấu nháy đơn; c'clock vẫn báo sai)
            if (clean === "oclock" || clean === "o'clock") return ["o'clock"];

            // 3. Chuẩn hóa giờ viết liền (6am, 6:00am, 6a.m., 6:00p.m.)
            const gluedTime = clean.match(/^0?(\d{1,2})(?::00)?(a\.?m\.?|p\.?m\.?)$/i);
            if (gluedTime) {
                const hourNum = gluedTime[1];
                const period = gluedTime[2].toLowerCase().startsWith("a") ? "am" : "pm";
                return [NUMBER_WORD_EQUIV[hourNum] || hourNum, period];
            }

            // 4. Chuẩn hóa giờ chẵn có :00 (6:00, 06:00 -> 6 -> six)
            const exactHour = clean.match(/^0?(\d{1,2}):00$/);
            if (exactHour) {
                const hourNum = exactHour[1];
                return [NUMBER_WORD_EQUIV[hourNum] || hourNum];
            }

            const stripped = clean.replace(/^[^a-z0-9'-]+|[^a-z0-9'-]+$/g, "");
            if (!stripped) return [];
            const noHyphen = stripped.replace(/-/g, "");
            if (noHyphen === "wifi" || noHyphen === "email") return [noHyphen];
            if (CONTRACTION_EXPANSION_MAP[stripped]) {
                return CONTRACTION_EXPANSION_MAP[stripped];
            }
            if (NUMBER_WORD_EQUIV[stripped]) {
                return [NUMBER_WORD_EQUIV[stripped]];
            }
            return [stripped];
        }

        const PHRASE_EQUIV_2WORDS = [
            [["get", "up"], ["wake", "up"]],
            [["gets", "up"], ["wakes", "up"]],
            [["got", "up"], ["woke", "up"]],
            [["getting", "up"], ["waking", "up"]],
            [["each", "day"], ["every", "day"]],
            [["each", "morning"], ["every", "morning"]],
            [["each", "evening"], ["every", "evening"]],
            [["each", "night"], ["every", "night"]],
            [["each", "week"], ["every", "week"]],
            [["each", "year"], ["every", "year"]],
            [["a", "bit"], ["a", "little"]],
            [["sort", "of"], ["kind", "of"]],
            [["for", "sure"], ["of", "course"]],
            [["right", "away"], ["at", "once"]]
        ];

        function tokenizeToExpandedAtoms(text) {
            const rawTokens = (text || "").trim().split(/\s+/).filter(Boolean);
            const atoms = [];
            rawTokens.forEach((raw, origIdx) => {
                const parts = normalizeSingleTokenForDiff(raw);
                if (parts.length === 0) return;
                parts.forEach(p => {
                    atoms.push({ norm: p, raw, origIdx });
                });
            });

            // Chuẩn hóa cụm 2 từ tương đương (giữ nguyên origIdx để hiển thị Diff chính xác)
            for (let i = 0; i < atoms.length - 1; i++) {
                const w1 = atoms[i].norm;
                const w2 = atoms[i + 1].norm;
                for (let k = 0; k < PHRASE_EQUIV_2WORDS.length; k++) {
                    const [src, dst] = PHRASE_EQUIV_2WORDS[k];
                    if (w1 === src[0] && w2 === src[1]) {
                        atoms[i].norm = dst[0];
                        atoms[i + 1].norm = dst[1];
                        break;
                    }
                }
            }

            return { rawTokens, atoms };
        }

        function calcLevenshteinDistance(a, b) {
            if (a === b) return 0;
            if (!a) return b.length;
            if (!b) return a.length;
            const m = a.length, n = b.length;
            const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
            for (let i = 0; i <= m; i++) dp[i][0] = i;
            for (let j = 0; j <= n; j++) dp[0][j] = j;
            for (let i = 1; i <= m; i++) {
                for (let j = 1; j <= n; j++) {
                    const cost = a[i - 1] === b[j - 1] ? 0 : 1;
                    dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
                }
            }
            return dp[m][n];
        }

        function isStrictLightTypo(userWord, targetWord) {
            if (!userWord || !targetWord || userWord === targetWord) return false;
            if (userWord.length < 5 || targetWord.length < 5) return false;
            if (userWord[0] !== targetWord[0]) return false;
            if (userWord === targetWord + 's' || targetWord === userWord + 's') return false;
            if (userWord === targetWord + 'd' || targetWord === userWord + 'd') return false;
            return calcLevenshteinDistance(userWord, targetWord) === 1;
        }

        // Thuật toán Word-level Diff: Tách bạch rõ Từ sai/thừa vs Sai trật tự từ vs Từ còn thiếu (không bao giờ báo mâu thuẫn!)
        function computeWordLevelDiff(userText, refText) {
            const uData = tokenizeToExpandedAtoms(userText);
            const rData = tokenizeToExpandedAtoms(refText);
            const uAtoms = uData.atoms;
            const rAtoms = rData.atoms;
            const m = uAtoms.length;
            const n = rAtoms.length;

            const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
            for (let i = 1; i <= m; i++) {
                for (let j = 1; j <= n; j++) {
                    if (areWordsSynonyms(uAtoms[i - 1].norm, rAtoms[j - 1].norm)) {
                        dp[i][j] = dp[i - 1][j - 1] + 1;
                    } else {
                        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
                    }
                }
            }

            const matchedUserAtomIdx = new Set();
            const matchedRefAtomIdx = new Set();
            let i = m, j = n;
            while (i > 0 && j > 0) {
                if (areWordsSynonyms(uAtoms[i - 1].norm, rAtoms[j - 1].norm)) {
                    matchedUserAtomIdx.add(i - 1);
                    matchedRefAtomIdx.add(j - 1);
                    i--;
                    j--;
                } else if (dp[i - 1][j] >= dp[i][j - 1]) {
                    i--;
                } else {
                    j--;
                }
            }

            const refNormSet = new Set(rAtoms.map(a => a.norm));
            const userNormSet = new Set(uAtoms.map(a => a.norm));

            const userTokenStatus = uData.rawTokens.map((raw, origIdx) => {
                const atomIndices = [];
                uAtoms.forEach((a, idx) => {
                    if (a.origIdx === origIdx) atomIndices.push(idx);
                });
                const matchedCount = atomIndices.filter(idx => matchedUserAtomIdx.has(idx)).length;
                const isExactMatch = atomIndices.length > 0 && matchedCount === atomIndices.length;
                const normStr = atomIndices.map(idx => uAtoms[idx].norm).join(' ');

                // Nếu từ này có trong câu đáp án nhưng bị xếp sai chỗ -> đánh dấu 'misplaced'
                const isMisplaced = !isExactMatch && atomIndices.length > 0 && atomIndices.every(idx => refNormSet.has(uAtoms[idx].norm));

                return {
                    raw,
                    norm: normStr,
                    status: isExactMatch ? 'match' : (isMisplaced ? 'misplaced' : 'wrong'),
                    suggestion: ''
                };
            });

            const unmatchedRefTokens = [];
            const refAtomUsedByTypo = new Set();
            rAtoms.forEach((a, idx) => {
                if (!matchedRefAtomIdx.has(idx)) {
                    unmatchedRefTokens.push({ idx, norm: a.norm, raw: a.raw });
                }
            });

            let typoCount = 0;
            userTokenStatus.forEach(tok => {
                if (tok.status !== 'wrong' || tok.norm.includes(' ')) return;
                const bestCand = unmatchedRefTokens.find(cand =>
                    !refAtomUsedByTypo.has(cand.idx) && isStrictLightTypo(tok.norm, cand.norm)
                );
                if (bestCand) {
                    tok.status = 'typo';
                    tok.suggestion = bestCand.raw.replace(/^[^a-zA-Z0-9']+|[^a-zA-Z0-9']+$/g, '');
                    refAtomUsedByTypo.add(bestCand.idx);
                    typoCount++;
                }
            });

            const missingWords = [];
            const misplacedWords = [];
            const seenMissing = new Set();
            const seenMisplaced = new Set();

            unmatchedRefTokens.forEach(cand => {
                if (refAtomUsedByTypo.has(cand.idx)) return;
                const cleanDisp = cand.raw.replace(/^[^a-zA-Z0-9']+|[^a-zA-Z0-9']+$/g, '');
                if (!cleanDisp) return;

                // Nếu từ đã có trong câu người dùng viết nhưng sai chỗ -> đưa vào misplacedWords, KHÔNG đưa vào missingWords!
                if (userNormSet.has(cand.norm)) {
                    if (!seenMisplaced.has(cand.norm)) {
                        seenMisplaced.add(cand.norm);
                        misplacedWords.push(cleanDisp);
                    }
                } else if (!seenMissing.has(cand.norm)) {
                    seenMissing.add(cand.norm);
                    missingWords.push(cleanDisp);
                }
            });

            const matchedAtoms = matchedUserAtomIdx.size;
            const denom = Math.max(m, n, 1);
            const ratio = Math.min(1, (matchedAtoms + typoCount * 0.7) / denom);
            const wrongCount = userTokenStatus.filter(t => t.status === 'wrong').length;
            const misplacedCount = userTokenStatus.filter(t => t.status === 'misplaced').length;

            return {
                refText,
                userTokens: userTokenStatus,
                missingWords,
                misplacedWords,
                matchedAtoms,
                typoCount,
                wrongCount,
                misplacedCount,
                ratio
            };
        }

        function escapeHtmlSafe(str) {
            return String(str || '')
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;');
        }

        function resolveVerdictTier(score, isPassed) {
            if (!isPassed || score < 7.0) return 'retry';
            if (score >= 9.0) return 'excellent';
            return 'passed';
        }

        // Kiểm tra ngữ pháp nghiêm ngặt theo công thức cấu trúc & DẠNG CÂU HỎI (Đảo trợ động từ)
        function verifyStrictStructureSyntax(question, cleanUser, userExpandedText) {
            const sample = (question.sampleCasual || "").toLowerCase().trim();
            const isQuestionPrompt = (question.vi || "").trim().endsWith("?") || sample.endsWith("?");

            // Kiểm tra đảo ngữ câu hỏi tổng quát (áp dụng cho cả chế độ Cấu trúc lẫn Chủ đề)
            if (isQuestionPrompt) {
                if (/^how\s+long\b/i.test(sample)) {
                    const hasAux = /\bhow\s+long\s+(do|does|did|will|would|can|could|have|has|had|is|are|was|were)\b/i.test(userExpandedText);
                    if (!hasAux) {
                        return { valid: false, partial: false, reason: "Câu hỏi với 'How long' cần đảo trợ động từ (do/does/did/will/can...) lên trước chủ ngữ." };
                    }
                }
                const sampleExpanded = tokenizeToExpandedAtoms(sample).atoms.map(a => a.norm).join(' ');
                if (/^(am|is|are|was|were|do|does|did|can|could|will|would|have|has|had)\b/i.test(sampleExpanded)) {
                    const startsWithQuestionInversion = /^(am|is|are|was|were|do|does|did|can|could|will|would|have|has|had|what|where|when|who|why|how|which|isn't|aren't|wasn't|weren't|don't|doesn't|didn't|won't|can't|couldn't|wouldn't|shouldn't)\b/i.test(cleanUser);
                    if (!startsWithQuestionInversion) {
                        return {
                            valid: false,
                            partial: true,
                            reason: "Đây là câu hỏi — bạn cần đảo động từ To be hoặc trợ động từ (Is, Are, Isn't, Do, Does...) lên đầu câu, không giữ trật tự câu khẳng định."
                        };
                    }
                }
            }

            if (!question.isStructureMode || !question.structureInfo) {
                return { valid: true, partial: false, reason: "" };
            }

            const sid = question.structureInfo.id;

            if (sid === "struct_1") {
                if (/^how\s+long\b/i.test(sample)) {
                    const validQuestionInversion = /\bhow\s+long\s+(does|did|will|would|can|could)\s+it\s+take\b/i.test(userExpandedText);
                    const validSpendQuestion = /\bhow\s+(much\s+time|long)\s+(do|does|did|will)\s+\w+\s+spend\b/i.test(userExpandedText);
                    if (!validQuestionInversion && !validSpendQuestion) {
                        return { valid: false, partial: true, reason: "Thiếu trợ động từ đảo ngữ: 'How long did/does/will it take + (someone) + to V?'." };
                    }
                } else if (!/\b(take|takes|took|taking)\b/i.test(cleanUser)) {
                    return { valid: false, partial: false, reason: "Bạn chưa dùng động từ 'take / takes / took' của cấu trúc mục tiêu." };
                }
                if (/\bto\s+\w+/i.test(sample) && !/\bto\s+[a-z]+/i.test(cleanUser)) {
                    return { valid: false, partial: true, reason: "Thiếu giới từ 'to' trước động từ nguyên mẫu (It takes + [thời gian] + to V)." };
                }
                return { valid: true, partial: false, reason: "" };
            }

            if (sid === "struct_2") {
                if (!/\b(would|do)\s+you\s+(guys\s+)?mind\b/i.test(cleanUser)) {
                    return { valid: false, partial: /\bmind\b/i.test(cleanUser), reason: "Câu nhờ vả/xin phép lịch sự cần đảo ngữ 'Would you mind...' hoặc 'Do you mind...'." };
                }
                return { valid: true, partial: false, reason: "" };
            }

            if (sid === "struct_3") {
                if (!/\bnot\s+only\b/i.test(cleanUser) || !/\b(but|also)\b/i.test(cleanUser)) {
                    return { valid: false, partial: /\bnot\s+only\b/i.test(cleanUser), reason: "Cấu trúc này yêu cầu đủ cặp liên từ 'not only ... but (also) ...'." };
                }
                return { valid: true, partial: false, reason: "" };
            }

            if (sid === "struct_4") {
                if (!/\bused?\s+to\b/i.test(cleanUser)) {
                    return { valid: false, partial: false, reason: "Bạn chưa sử dụng cụm 'used to' (hoặc 'use to')." };
                }
                return { valid: true, partial: false, reason: "" };
            }

            if (sid === "struct_5") {
                if (!/(\bno\s+matter\s+(how|what|where|who|when|which)\b|\b(however|whatever|wherever|whoever|whenever)\b)/i.test(cleanUser)) {
                    return { valid: false, partial: false, reason: "Cấu trúc này cần mở đầu mệnh đề bằng 'No matter + how/what/where/who/when' (hoặc However/Whatever)." };
                }
                return { valid: true, partial: false, reason: "" };
            }

            if (sid === "struct_6") {
                if (!/(\bwish\b|\bif\s+only\b)/i.test(cleanUser)) {
                    return { valid: false, partial: false, reason: "Bạn chưa sử dụng 'I wish' (hoặc 'If only') cho câu ước." };
                }
                return { valid: true, partial: false, reason: "" };
            }

            if (Array.isArray(question.structureInfo.requiredPatterns) && question.structureInfo.requiredPatterns.length > 0) {
                const matchedPat = question.structureInfo.requiredPatterns.some(pat => {
                    const patExpanded = tokenizeToExpandedAtoms(pat).atoms.map(a => a.norm).join(' ');
                    return hasExactWholeWordOrPhrase(cleanUser, pat)
                        || hasExactWholeWordOrPhrase(userExpandedText, pat)
                        || (patExpanded && hasExactWholeWordOrPhrase(userExpandedText, patExpanded));
                });
                if (!matchedPat) {
                    return { valid: false, partial: false, reason: `Bạn chưa áp dụng đúng cấu trúc trọng tâm "${question.structureInfo.shortName}".` };
                }
            }

            const isNegPrompt = question.form === 'negative' || /\b(not|no|never)\b/i.test(tokenizeToExpandedAtoms(sample).atoms.map(a => a.norm).join(' '));
            if (isNegPrompt && !/\b(not|no|never)\b/i.test(userExpandedText)) {
                return { valid: false, partial: true, reason: "Câu đề bài mang nghĩa phủ định nhưng câu dịch của bạn chưa có từ phủ định (not / n't / no)." };
            }

            return { valid: true, partial: false, reason: "" };
        }

        function checkSentenceFormat(userText, question) {
            const trimmed = (userText || "").trim();
            const issues = [];
            let formatScore = 0;

            if (/^[A-Z]/.test(trimmed)) {
                formatScore += 0.5;
            } else {
                issues.push("chưa viết hoa chữ cái đầu câu");
            }

            const promptIsQuestion = (question.vi || "").trim().endsWith("?") || (question.sampleCasual || "").trim().endsWith("?");
            if (promptIsQuestion) {
                if (trimmed.endsWith("?")) {
                    formatScore += 0.5;
                } else {
                    issues.push("câu hỏi cần có dấu chấm hỏi (?) ở cuối");
                }
            } else if (/[.!?]$/.test(trimmed)) {
                formatScore += 0.5;
            } else {
                issues.push("thiếu dấu câu kết thúc (., ?, !)");
            }
            // Nhắc nhẹ cách viết giờ chuẩn nhất (vẫn chấm Đạt, chỉ góp ý hình thức)
            if (/\b[ap]\.m(?!\.)\b/i.test(trimmed)) {
                issues.push('cách viết giờ chuẩn nhất nên dùng "AM/PM" (vd: 6 AM, 6:00 AM) hoặc đủ 2 dấu chấm "a.m./p.m."');
            }
            if (/\boclock\b/i.test(trimmed)) {
                issues.push('từ chỉ giờ chuẩn nhất cần có dấu nháy đơn: "o\'clock"');
            }

            return { formatScore, issues };
        }

        // Bộ chấm điểm Offline tinh gọn: So khớp chặt đa đáp án (Strict Multi-Answer)
        function localSmartEvaluator(question, userText) {
            const trimmedUser = (userText || "").trim();
            const cleanUser = trimmedUser.toLowerCase().replace(/[’‘`]/g, "'").replace(/[.,!?;:"()]/g, ' ').replace(/\s+/g, ' ').trim();
            const userExpandedAtoms = tokenizeToExpandedAtoms(trimmedUser).atoms;
            const userExpandedText = userExpandedAtoms.map(a => a.norm).join(' ');

            // Gom toàn bộ đáp án chuẩn chấp nhận được (Casual, Formal, Alternatives)
            const pedagogy = buildRichPedagogyData(question);
            const candidateRefs = [];
            if (question.sampleCasual) candidateRefs.push(question.sampleCasual);
            if (question.sampleFormal && question.sampleFormal !== question.sampleCasual) candidateRefs.push(question.sampleFormal);
            (question.alternatives || []).forEach(a => { if (a && a.en) candidateRefs.push(a.en); });
            (pedagogy.alternatives || []).forEach(a => { if (a && a.en) candidateRefs.push(a.en); });

            const uniqueRefs = Array.from(new Set(candidateRefs.map(s => s.trim()).filter(Boolean)));
            let bestDiff = computeWordLevelDiff(trimmedUser, uniqueRefs[0] || "");
            for (let k = 1; k < uniqueRefs.length; k++) {
                const candDiff = computeWordLevelDiff(trimmedUser, uniqueRefs[k]);
                if (candDiff.ratio > bestDiff.ratio) {
                    bestDiff = candDiff;
                }
            }

            const syntaxCheck = verifyStrictStructureSyntax(question, cleanUser, userExpandedText);
            const usedTargetStructure = syntaxCheck.valid;
            const formatCheck = checkSentenceFormat(trimmedUser, question);

            const hasDuplicateVerbGlitch = /\b(is|am|are|was|were|do|does|did|have|has|had)\s+\1\b/i.test(userExpandedText)
                || /\b(isn't|aren't|wasn't|weren't|don't|doesn't|didn't|haven't|hasn't|hadn't)\s+(is|am|are|was|were|do|does|did|have|has|had)\b/i.test(userExpandedText);

            // Kiểm tra khớp chính xác 100% theo thứ tự từ với bất kỳ đáp án chuẩn nào trong kho
            const isExactContentMatch = !hasDuplicateVerbGlitch && uniqueRefs.some(ref => {
                const refAtoms = tokenizeToExpandedAtoms(ref).atoms;
                if (refAtoms.length === 0 || refAtoms.length !== userExpandedAtoms.length) return false;
                return refAtoms.every((ra, idx) => areWordsSynonyms(ra.norm, userExpandedAtoms[idx].norm));
            });

            // Trường hợp chỉ gõ nhầm 1 lỗi chính tả nhẹ nhưng đúng 100% cấu trúc, vị trí từ và không thiếu/thừa từ
            const isOnlyMinorTypo = !isExactContentMatch
                && usedTargetStructure
                && !hasDuplicateVerbGlitch
                && bestDiff.wrongCount === 0
                && bestDiff.misplacedCount === 0
                && bestDiff.missingWords.length === 0
                && bestDiff.typoCount === 1;

            let score = 4.0;
            let verdict = 'retry';
            let title = "";
            let feedback = "";

            if (isExactContentMatch && usedTargetStructure) {
                if (formatCheck.issues.length === 0) {
                    score = 10.0;
                    verdict = 'excellent';
                    title = "Chuẩn xác! Diễn đạt rất tự nhiên";
                    feedback = "Câu dịch của bạn khớp chuẩn xác với đáp án bản xứ cả về từ vựng, ngữ pháp lẫn hình thức.";
                } else {
                    score = 8.5;
                    verdict = 'passed';
                    title = "Đạt chuẩn — Lưu ý nhỏ về hình thức";
                    feedback = `Nội dung và ngữ pháp hoàn toàn chính xác! Chỉ lưu ý nhỏ: ${formatCheck.issues.join(' và ')}.`;
                }
            } else if (isOnlyMinorTypo) {
                score = 8.0;
                verdict = 'passed';
                title = "Đạt chuẩn — Gõ nhầm nhẹ chính tả";
                feedback = `Bạn đã viết đúng cấu trúc và trật tự từ, chỉ gõ nhầm nhẹ 1 từ (xem gợi ý màu vàng phía trên).`;
            } else {
                // Chấm chặt: Sai cấu trúc, sai trật tự từ, thiếu từ hoặc khác từ mẫu -> Chưa chính xác (retry)
                score = Math.min(6.0, Math.max(2.0, Math.round(bestDiff.ratio * 6 * 2) / 2));
                verdict = 'retry';

                if (!usedTargetStructure && syntaxCheck.reason) {
                    title = "Chưa chính xác — Lỗi cấu trúc / Ngữ pháp";
                    feedback = `${syntaxCheck.reason} Hãy đối chiếu với Câu trả lời chuẩn bên dưới, hoặc bấm "Chấm bằng Gemini AI" nếu bạn dùng cách diễn đạt tự nhiên khác nhé!`;
                } else if (bestDiff.misplacedWords.length > 0 && bestDiff.missingWords.length === 0 && bestDiff.wrongCount === 0) {
                    title = "Chưa chính xác — Sai trật tự từ";
                    feedback = `Bạn đã dùng đúng các từ vựng nhưng xếp sai vị trí (${bestDiff.misplacedWords.join(', ')}). Hãy xem lại trật tự ở Câu trả lời chuẩn bên dưới nhé!`;
                } else {
                    title = "Chưa chính xác — Cần sửa lại";
                    const detailParts = [];
                    if (bestDiff.misplacedWords.length > 0) detailParts.push(`sai vị trí từ: ${bestDiff.misplacedWords.join(', ')}`);
                    if (bestDiff.missingWords.length > 0) detailParts.push(`còn thiếu: ${bestDiff.missingWords.slice(0, 5).join(', ')}`);
                    const detailStr = detailParts.length > 0 ? ` (${detailParts.join('; ')})` : '';
                    feedback = `Câu viết của bạn chưa khớp với đáp án chuẩn${detailStr}. Nếu câu của bạn vẫn đúng ngữ pháp theo cách nói khác, hãy bấm "Chấm bằng Gemini AI" ở trên để kiểm tra nhé!`;
                const usedOclockForAmPm = /\bo'?clock\b/i.test(trimmedUser) && bestDiff.missingWords.some(w => /^(am|pm)$/i.test(w));
                    if (usedOclockForAmPm) {
                        feedback += ' Lưu ý: "o\'clock" chỉ dùng cho giờ chẵn và không phân biệt sáng/tối — để nói rõ buổi, bạn nên dùng "AM/PM" (vd: 6 AM) hoặc thêm "in the morning / in the evening".';
                    }   
                }
            }

            return {
                score,
                verdict,
                used_target_structure: usedTargetStructure,
                title,
                feedback,
                casual_native: question.sampleCasual,
                formal_native: question.sampleFormal,
                alternatives: pedagogy.alternatives,
                wordDiff: bestDiff,
                source: 'local'
            };
        }

        // Chấm bài Tầng 1 tức thì (0.01s, Offline 100%, không tốn token API)
        async function evaluateTranslation() {
            const userText = document.getElementById('user-translation').value.trim();
            if (!userText) {
                showToast("Bạn hãy nhập câu dịch tiếng Anh trước khi kiểm tra nhé!", "warning");
                document.getElementById('user-translation').focus();
                return;
            }

            const question = getActiveQuestionObject();
            if (!question) return;

            if (typeof incrementSessionAttemptCount === 'function') {
                incrementSessionAttemptCount(question);
            }

            const loadingPanel = document.getElementById('loading-panel');
            if (loadingPanel) loadingPanel.classList.add('hidden');

            const localResult = localSmartEvaluator(question, userText);
            displayEvaluationResult(localResult, question, userText, false);
        }

        // Render khối "Bạn viết:" (Word-level Diff tinh gọn) + Lối tắt Chấm bằng Gemini AI
        function renderWordDiffPanel(result, question, userText, isAnswerView) {
            const detailsBody = document.getElementById('result-details-body');
            if (!detailsBody) return;

            let diffContainer = document.getElementById('word-diff-comparison-box');
            if (!diffContainer) {
                diffContainer = document.createElement('div');
                diffContainer.id = 'word-diff-comparison-box';
                detailsBody.insertBefore(diffContainer, detailsBody.firstChild);
            }

            if (isAnswerView) {
                diffContainer.className = 'space-y-3';
                diffContainer.innerHTML = `<div id="gemini-reeval-slot"></div>`;
                if (typeof window.renderGeminiActionSlot === 'function') {
                    window.renderGeminiActionSlot(question, '', result);
                }
                return;
            }
            const wordDiff = result.wordDiff;
            const isGeminiApproved = result.source === 'gemini' && (result.verdict === 'excellent' || result.verdict === 'passed');

            const tokensHtml = isGeminiApproved
                ? `<span class="inline-block px-2.5 py-1 rounded-xl font-bold text-emerald-700 bg-emerald-50/90 border border-emerald-200/70">${escapeHtmlSafe(userText)}</span>`
                : ((wordDiff && Array.isArray(wordDiff.userTokens) && wordDiff.userTokens.length > 0)
                    ? wordDiff.userTokens.map(tok => {
                        const safeRaw = escapeHtmlSafe(tok.raw);
                        if (tok.status === 'match') {
                            return `<span class="inline-block px-1.5 py-0.5 rounded-lg font-bold text-emerald-700 bg-emerald-50/90 border border-emerald-200/70">${safeRaw}</span>`;
                        }
                        if (tok.status === 'typo') {
                            return `<span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-lg font-bold text-amber-800 bg-amber-50 border border-amber-300" title="Gõ nhầm chính tả nhẹ — gợi ý: ${escapeHtmlSafe(tok.suggestion)}"><span class="underline decoration-wavy decoration-amber-500">${safeRaw}</span><span class="text-[11px] font-extrabold text-emerald-700 bg-white px-1 rounded">→ ${escapeHtmlSafe(tok.suggestion)}</span></span>`;
                        }
                        if (tok.status === 'misplaced') {
                            return `<span class="inline-block px-1.5 py-0.5 rounded-lg font-bold text-amber-800 bg-amber-100/80 border border-amber-300 underline decoration-wavy decoration-amber-600" title="Từ đúng nhưng xếp sai vị trí trong câu">${safeRaw}</span>`;
                        }
                        return `<span class="inline-block px-1.5 py-0.5 rounded-lg font-bold text-rose-700 bg-rose-100/90 border border-rose-200 line-through decoration-rose-500 decoration-2" title="Từ sai hoặc thừa so với đáp án chuẩn">${safeRaw}</span>`;
                    }).join(' ')
                    : `<span class="text-slate-700 font-semibold">${escapeHtmlSafe(userText)}</span>`);

            const misplacedHtml = (!isGeminiApproved && wordDiff && Array.isArray(wordDiff.misplacedWords) && wordDiff.misplacedWords.length > 0)
                ? `<div class="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-1.5 text-xs">
                        <span class="font-bold text-amber-700"><i class="fa-solid fa-arrows-left-right text-amber-500 mr-1"></i>Sai vị trí từ:</span>
                        ${wordDiff.misplacedWords.slice(0, 6).map(w => `<span class="px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200 font-bold">${escapeHtmlSafe(w)}</span>`).join('')}
                   </div>`
                : '';

            const missingHtml = (!isGeminiApproved && wordDiff && Array.isArray(wordDiff.missingWords) && wordDiff.missingWords.length > 0)
                ? `<div class="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-1.5 text-xs">
                        <span class="font-bold text-slate-500"><i class="fa-solid fa-circle-plus text-indigo-500 mr-1"></i>Từ còn thiếu:</span>
                        ${wordDiff.missingWords.slice(0, 8).map(w => `<span class="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200/70 font-bold">${escapeHtmlSafe(w)}</span>`).join('')}
                   </div>`
                : '';
            

            const isGeminiVerified = result.source === 'gemini';
            const verifiedBadge = isGeminiVerified
                ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-purple-100 text-purple-700 border border-purple-200"><i class="fa-solid fa-sparkles mr-1"></i>Đã chấm bởi Gemini AI</span>`
                : '';

            diffContainer.className = 'p-4 sm:p-5 rounded-3xl border border-slate-200/90 bg-white shadow-2xs space-y-3';
            diffContainer.innerHTML = `
                <div class="flex items-center gap-2">
                     <span class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Bạn viết:</span>
                     ${verifiedBadge}
                </div>

                <div class="flex flex-wrap items-center gap-1.5 text-sm sm:text-base leading-relaxed">
                 ${tokensHtml}
                </div>

                ${misplacedHtml}
                ${missingHtml}

                <!-- Khu vực gắn nút Chấm bằng Gemini AI & Hộp nhận xét AI -->
                <div id="gemini-reeval-slot" class="pt-2 border-t border-slate-100"></div>
            `;

            if (typeof window.renderGeminiActionSlot === 'function') {
                window.renderGeminiActionSlot(question, userText, result);
            }
        }

        
        function renderPreGeneratedAIExplanation() {
            const oldBox = document.getElementById('pregenerated-ai-explanation-box');
             if (oldBox) oldBox.remove();
        }

        // Cầu nối ưu tiên kết quả từ Gemini AI (Đồng bộ cả 2 chiều: nâng lên Đạt/Chuẩn xác HOẶC hạ xuống Chưa đạt)
        window.applyReEvaluationResult = function (aiPayload) {
            if (!aiPayload || !state.lastEvaluationContext) return null;
            const { question, userText, result: prevResult } = state.lastEvaluationContext;
            const aiStructOk = question.isStructureMode ? Boolean(aiPayload.used_target_structure) : true;
            const aiMeaningOk = aiPayload.meaning_ok !== false;

            let finalScore = Math.min(10, Math.max(0, Math.round(Number(aiPayload.score) * 2) / 2));
            if (aiPayload.verdict === 'excellent' && aiStructOk && aiMeaningOk) {
                finalScore = Math.max(finalScore, 9.5);
            } else if (aiPayload.verdict === 'passed' && aiStructOk && aiMeaningOk) {
                finalScore = Math.min(8.5, Math.max(finalScore, 7.5));
            } else if (aiPayload.verdict === 'retry') {
                finalScore = Math.min(finalScore, 5.5);
            }

            if (question.isStructureMode && !aiStructOk) {
                finalScore = Math.min(finalScore, 6.0);
            }
            if (!aiMeaningOk) {
                finalScore = Math.min(finalScore, 5.5);
            }

            const isPassed = finalScore >= 7.0 && (!question.isStructureMode || aiStructOk) && aiMeaningOk;
            const finalVerdict = resolveVerdictTier(finalScore, isPassed);
            const prevVerdict = prevResult.verdict || resolveVerdictTier(prevResult.score, prevResult.score >= 7.0 && (!question.isStructureMode || prevResult.used_target_structure));

            const titleMap = {
                excellent: 'Gemini AI xác nhận: Chuẩn xác!',
                passed: 'Gemini AI xác nhận: Đạt chuẩn (Góp ý nhỏ)',
                retry: 'Gemini AI nhận xét: Chưa chính xác'
            };

            const updatedResult = {
                ...prevResult,
                score: finalScore,
                verdict: finalVerdict,
                used_target_structure: aiStructOk,
                title: titleMap[finalVerdict],
                feedback: aiPayload.feedback || prevResult.feedback,
                source: 'gemini'
            };

            const xpInfo = displayEvaluationResult(updatedResult, question, userText, true);
            const syncedScore = Number.isFinite(Number(updatedResult.score)) ? Number(updatedResult.score) : finalScore;
            const syncedVerdict = updatedResult.verdict || finalVerdict;
            return {
                synced: true,
                changed: syncedVerdict !== prevVerdict,
                upgraded: (prevVerdict === 'retry' && syncedVerdict !== 'retry') || (prevVerdict === 'passed' && syncedVerdict === 'excellent'),
                downgraded: prevVerdict !== 'retry' && syncedVerdict === 'retry',
                verdict: syncedVerdict,
                finalScore: syncedScore,
                xpAdded: xpInfo ? xpInfo.totalXp : 0
            };
        };

        // ==================== CHỐNG TRÍ NHỚ ẢO (PHƯƠNG ÁN 2: XEM ĐÁP ÁN + GỢI Ý PHÂN TẦNG THEO NẤC) & CHỐNG DÁN TRONG PHIÊN ÔN ====================
        const vaReviewAnswerPeekedSet = new Set();
        const vaReviewHintsUsedMap = new Map(); // key -> Set<number> (1 | 2 | 3)
        const VA_REVIEW_DUE_KEYS = ['nextReviewDue', 'nextReview', 'dueDate', 'nextReviewDate', 'nextReviewAt'];

        function getReviewPeekKey(question) {
            if (!question) return '';
            if (question.id) return `id:${String(question.id)}`;
            if (question.vi) return `vi:${String(question.vi).trim().toLowerCase()}`;
            return '';
        }

        function markReviewDirectAnswerPeeked(question) {
            const key = getReviewPeekKey(question);
            if (key) vaReviewAnswerPeekedSet.add(key);
        }

        window.vaMarkReviewHintUsed = function (question, level) {
            const lvl = Number(level);
            if (![1, 2, 3].includes(lvl)) return;
            const key = getReviewPeekKey(question);
            if (!key) return;
            if (!vaReviewHintsUsedMap.has(key)) vaReviewHintsUsedMap.set(key, new Set());
            vaReviewHintsUsedMap.get(key).add(lvl);
        };

        function hasPeekedDirectAnswer(question) {
            const key = getReviewPeekKey(question);
            if (key && vaReviewAnswerPeekedSet.has(key)) return true;
            if (question && typeof getSessionAttemptMeta === 'function') {
                const meta = getSessionAttemptMeta(question.id);
                if (meta && (meta.directAnswerViewed || meta.viewedDirectAnswer)) return true;
            }
            return false;
        }

        function getUsedHintLevelsForQuestion(question) {
            const levels = new Set();
            const key = getReviewPeekKey(question);
            if (key && vaReviewHintsUsedMap.has(key)) {
                vaReviewHintsUsedMap.get(key).forEach(l => levels.add(l));
            }
            if (question && typeof getSessionAttemptMeta === 'function') {
                const meta = getSessionAttemptMeta(question.id);
                if (meta && Array.isArray(meta.usedHints)) {
                    meta.usedHints.forEach(l => levels.add(Number(l)));
                }
            }
            if (typeof state !== 'undefined' && state.activeHints) {
                [1, 2, 3].forEach(l => {
                    if (state.activeHints[l]) levels.add(l);
                });
            }
            return levels;
        }

        function parseReviewBoxDueTs(rawDue) {
            if (!rawDue) return 0;
            if (typeof rawDue === 'number') return rawDue;
            if (typeof rawDue === 'string') {
                const trimmed = rawDue.trim();
                if (!trimmed) return 0;
                if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
                    const p = trimmed.split('-').map(Number);
                    return new Date(p[0], p[1] - 1, p[2], 0, 0, 0, 0).getTime();
                }
                if (/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(trimmed)) {
                    const p = trimmed.split('/').map(Number);
                    return new Date(p[2], p[1] - 1, p[0], 0, 0, 0, 0).getTime();
                }
                const ts = new Date(trimmed).getTime();
                return Number.isNaN(ts) ? 0 : ts;
            }
            return 0;
        }

        function buildTomorrowDueMatchingType(sampleVal) {
            const tomorrowMs = Date.now() + 86400000;
            const d = new Date(tomorrowMs);
            if (typeof sampleVal === 'number') return tomorrowMs;
            if (typeof sampleVal === 'string') {
                const trimmed = sampleVal.trim();
                if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
                    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
                }
                if (/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(trimmed)) {
                    return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
                }
            }
            return d.toISOString();
        }

        function normalizeReviewViSafe(str) {
            if (typeof normalizeReviewMatchVi === 'function') return normalizeReviewMatchVi(str);
            return String(str || '').replace(/^["'“”‘’]+|["'“”‘’]+$/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
        }

        function matchesReviewBoxRecord(item, question) {
            if (!item || !question) return false;
            const qId = question.id !== undefined && question.id !== null ? String(question.id).trim() : '';
            const itemSid = String(item.situationId || item.id || item.sitId || '').trim();
            if (qId && itemSid && itemSid === qId) return true;
            const qVi = normalizeReviewViSafe(question.vi);
            const itemVi = normalizeReviewViSafe(item.vi);
            return Boolean(qVi && itemVi && qVi === itemVi);
        }

        /**
         * Phương án 2 (phân tầng theo Nấc & Mức gợi ý) + Xem đáp án:
         * - Xem đáp án (mọi Nấc) -> Giữ nguyên Nấc, hẹn ngày mai (+0 XP)
         * - Nấc 2/2 (vòng xóa sổ) + mở bất kỳ Gợi ý nào (1, 2, 3) -> Giữ nguyên Nấc 2/2, hẹn ngày mai (+2 XP khích lệ)
         * - Nấc 1/2 + mở Gợi ý Mức 3 (Tạo câu) -> Giữ nguyên Nấc 1/2, hẹn ngày mai (+2 XP khích lệ)
         * - Nấc 1/2 + chỉ mở Gợi ý Mức 1 hoặc Mức 2 -> Vẫn cho lên Nấc 2/2 bình thường!
         */
        function evaluateAndApplyReviewBoxHold(question) {
            const none = { held: false, reason: '', srsStage: 1, wasDue: false, tomorrowStr: '', usedLevels: [] };
            if (!question) return none;

            try {
                const list = JSON.parse(localStorage.getItem('va_review_box') || '[]');
                if (!Array.isArray(list) || list.length === 0) return none;

                const idx = list.findIndex(item => matchesReviewBoxRecord(item, question));
                if (idx === -1) return none;

                const target = list[idx];
                const srsStage = Number(target.srsStage) || 1;
                const peekedAnswer = hasPeekedDirectAnswer(question);
                const usedSet = getUsedHintLevelsForQuestion(question);
                const usedLevels = Array.from(usedSet).sort((a, b) => a - b);

                let holdReason = '';
                if (peekedAnswer) {
                    holdReason = 'direct_answer';
                } else if (srsStage >= 2 && usedLevels.length > 0) {
                    holdReason = 'stage2_hint';
                } else if (srsStage < 2 && usedSet.has(3)) {
                    holdReason = 'stage1_hint3';
                }

                if (!holdReason) return none;

                const nowTs = Date.now();
                const presentKeys = VA_REVIEW_DUE_KEYS.filter(k => k in target);
                const firstRawDue = presentKeys.map(k => target[k]).find(v => v !== null && v !== undefined && v !== 0 && v !== '');
                const curDueTs = parseReviewBoxDueTs(firstRawDue);
                const wasDue = !curDueTs || curDueTs <= nowTs;

                if (wasDue) {
                    if (presentKeys.length > 0) {
                        presentKeys.forEach(k => {
                            let sampleVal = target[k];
                            if (sampleVal === null || sampleVal === undefined || sampleVal === 0 || sampleVal === '') {
                                const peer = list.find(it => it && it[k] !== null && it[k] !== undefined && it[k] !== 0 && it[k] !== '');
                                sampleVal = peer ? peer[k] : '';
                            }
                            target[k] = buildTomorrowDueMatchingType(sampleVal);
                        });
                    } else {
                        target.nextReviewDue = new Date(nowTs + 86400000).toISOString();
                    }
                    target.lastReviewedAt = new Date(nowTs).toISOString();

                    localStorage.setItem('va_review_box', JSON.stringify(list));
                    if (typeof updateReviewBadgeCount === 'function') updateReviewBadgeCount();
                    if (typeof renderReviewPage === 'function' && typeof state !== 'undefined' && state.activeTab === 'review') {
                        renderReviewPage();
                    }
                }

                const tDate = new Date(nowTs + 86400000);
                const tomorrowStr = `${tDate.getDate()}/${tDate.getMonth() + 1}/${tDate.getFullYear()}`;
                return { held: true, reason: holdReason, srsStage, wasDue, tomorrowStr, usedLevels };
            } catch (e) {
                return none;
            }
        }

        function syncReviewBoxCopyGuardUI(isInReviewBox) {
            const ids = ['standard-target-sentence', 'casual-sentence', 'formal-sentence', 'alternative-sentences-list'];
            ids.forEach(id => {
                const el = document.getElementById(id);
                if (el) el.classList.toggle('select-none', Boolean(isInReviewBox));
            });

            const resultPanel = document.getElementById('result-panel');
            if (resultPanel) {
                resultPanel.querySelectorAll('button[onclick*="copySentence"]').forEach(btn => {
                    btn.classList.toggle('hidden', Boolean(isInReviewBox));
                });
            }
        }

        function initReviewBoxPasteGuard() {
            const textarea = document.getElementById('user-translation');
            if (textarea && !textarea._vaReviewPasteGuarded) {
                textarea._vaReviewPasteGuarded = true;
                textarea.addEventListener('paste', (e) => {
                    if (typeof state !== 'undefined' && state.activeCheckpointStageId === 'review_box') {
                        e.preventDefault();
                        if (typeof showToast === 'function') {
                            showToast('Đừng dán nhé — tự gõ lại từng chữ sẽ giúp tay và não nhớ cấu trúc lâu hơn đấy!', 'warning');
                        }
                    }
                });
            }
            const resultPanel = document.getElementById('result-panel');
            if (resultPanel && !resultPanel._vaReviewCopyGuarded) {
                resultPanel._vaReviewCopyGuarded = true;
                resultPanel.addEventListener('copy', (e) => {
                    if (typeof state !== 'undefined' && state.activeCheckpointStageId === 'review_box') {
                        e.preventDefault();
                        if (typeof showToast === 'function') {
                            showToast('Trong Phiên ôn câu sai, hãy đọc hiểu rồi tự gõ lại thay vì sao chép nhé!', 'info');
                        }
                    }
                });
            }
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initReviewBoxPasteGuard);
        } else {
            initReviewBoxPasteGuard();
        }

        // Hiển thị kết quả theo MÔ HÌNH 3 TRẠNG THÁI (Chuẩn xác / Đạt chuẩn / Chưa chính xác)
        function displayEvaluationResult(result, question, userText, isReEvaluation = false) {
            const resultPanel = document.getElementById('result-panel');
            const scoreHeader = document.getElementById('score-header');
            const scoreCircle = document.getElementById('score-circle');
            const scoreBar = document.getElementById('score-bar');
            const scoreTitle = document.getElementById('score-title');
            const xpEarnedBadge = document.getElementById('xp-earned-badge');

            initReviewBoxPasteGuard();
            const isInReviewBox = typeof state !== 'undefined' && state.activeCheckpointStageId === 'review_box';
            const isAnswerView = Boolean(result.isDirectAnswerView);
            const parsedScore = Number(result.score);
            const rawScore = Number.isFinite(parsedScore) ? parsedScore : 0;
            let score = rawScore;
            const isPassed = !isAnswerView && score >= 7.0 && (!question.isStructureMode || Boolean(result.used_target_structure));
            let verdict = isAnswerView ? 'answer' : (result.verdict || resolveVerdictTier(score, isPassed));

            if (isAnswerView && question) {
                markReviewDirectAnswerPeeked(question);
            }

            const prevCtxResult = (isReEvaluation && state.lastEvaluationContext) ? state.lastEvaluationContext.result : null;
            const prevWasAlreadyPassed = Boolean(prevCtxResult && (prevCtxResult.verdict === 'excellent' || prevCtxResult.verdict === 'passed'));

            let peekHoldInfo = { held: false, reason: '', srsStage: 1, wasDue: false, tomorrowStr: '', usedLevels: [] };
            if (!isAnswerView && question) {
                if (isPassed) {
                    if (isReEvaluation && prevWasAlreadyPassed && prevCtxResult._peekHoldInfo) {
                        peekHoldInfo = prevCtxResult._peekHoldInfo;
                    } else {
                        peekHoldInfo = evaluateAndApplyReviewBoxHold(question);
                    }
                }
                result._peekHoldInfo = peekHoldInfo;

                if (!peekHoldInfo.held) {
                    const sId = question.isStructureMode ? question.structureInfo.id : (question.topic || 'topic');
                    checkAndAddToReviewBox(sId, question.id, isPassed ? score : Math.min(score, 6.0), userText, question.vi);
                }

                if (!peekHoldInfo.held && typeof window.recordErrorLogAttempt === 'function') {
                    window.recordErrorLogAttempt(question, userText, result, isReEvaluation);
                }
            }

            // Phòng luyện mới (không ở Phiên ôn câu sai): nếu đã mở Xem đáp án rồi gõ lại đúng -> giới hạn ở mức Đạt chuẩn (8.0)
            const isReviewBoxHoldUI = Boolean(isInReviewBox && peekHoldInfo.held);
            const isPracticePeekCap = Boolean(!isAnswerView && !isInReviewBox && isPassed && hasPeekedDirectAnswer(question));
            if (isPracticePeekCap) {
                score = Math.min(score, 8.0);
                verdict = 'passed';
                result.score = score;
            }

            result.verdict = verdict;
            state.lastEvaluationContext = { question, userText, result };

            let xpAwardInfo = { xp: 0, bonusStructXp: 0, totalXp: 0, badgeText: '', reason: '' };
            let effectiveFeedbackText = result.feedback;

            if (isAnswerView) {
                scoreCircle.innerHTML = `<i class="fa-solid fa-book-open-reader text-xl"></i><span class="text-[10px] font-semibold opacity-90 mt-0.5">Đáp án</span>`;
                scoreTitle.innerText = result.title;
                scoreBar.style.width = `100%`;
                scoreHeader.className = "p-5 sm:p-6 border-b border-slate-100 bg-gradient-to-r from-indigo-50/90 to-blue-50/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4";
                scoreCircle.className = "w-16 h-16 rounded-2xl bg-indigo-600 text-white flex flex-col items-center justify-center shadow-md shrink-0";
                scoreBar.className = "h-full bg-indigo-500 rounded-full transition-all duration-500";
                xpEarnedBadge.innerText = "";
                xpEarnedBadge.className = "hidden";
                if (isInReviewBox) {
                    effectiveFeedbackText = `${result.feedback} Lưu ý: Trong Phiên ôn câu sai, khi bạn mở Xem đáp án rồi gõ lại, hệ thống sẽ giữ nguyên Nấc và hẹn ôn lại vào ngày mai để tránh trí nhớ ảo nhé!`;
                } else {
                    effectiveFeedbackText = `${result.feedback} Lưu ý nhỏ: Sau khi mở Xem đáp án, khi bạn gõ lại đúng câu này sẽ được ghi nhận tối đa ở mức Đạt chuẩn (8.0) để đi tiếp (danh hiệu Chuẩn xác 10/10 dành cho lần tự dịch không nhìn đáp án nhé!).`;
                }
            } else if (isReviewBoxHoldUI) {
                const stageLabel = `Nấc ${peekHoldInfo.srsStage}/2`;
                const isDirectHold = peekHoldInfo.reason === 'direct_answer';
                const isStage2Hint = peekHoldInfo.reason === 'stage2_hint';

                // Khích lệ +2 XP cho trường hợp dùng Gợi ý (không áp dụng cho Xem đáp án; chống cộng đúp trong cùng lượt)
                let bonusHintXp = 0;
                if (!isDirectHold && peekHoldInfo.wasDue && question && question.id) {
                    const meta = (typeof getSessionAttemptMeta === 'function') ? getSessionAttemptMeta(question.id) : null;
                    if (!meta || !meta.xpAwardedThisVisit) {
                        bonusHintXp = 2;
                        if (typeof addXP === 'function') addXP(bonusHintXp);
                        if (typeof recordDailyPracticeActivity === 'function') recordDailyPracticeActivity();
                        if (meta) meta.xpAwardedThisVisit = bonusHintXp;
                    }
                }

                const holdTitle = isDirectHold
                    ? (peekHoldInfo.wasDue
                        ? `Gõ lại chuẩn rồi — Giữ ${stageLabel}, hẹn ôn lại ngày mai`
                        : `Gõ lại chuẩn rồi — Giữ ${stageLabel} & lịch hẹn cũ`)
                    : (peekHoldInfo.wasDue
                        ? `Dịch đúng rồi — Giữ ${stageLabel}, hẹn ôn lại ngày mai`
                        : `Dịch đúng rồi — Giữ ${stageLabel} & lịch hẹn cũ`);

                scoreTitle.innerText = holdTitle;
                scoreCircle.innerHTML = isDirectHold
                    ? `<i class="fa-solid fa-eye text-xl"></i><span class="text-[10px] font-extrabold tracking-tight mt-0.5">Giữ Nấc</span>`
                    : `<i class="fa-solid fa-lightbulb text-xl"></i><span class="text-[10px] font-extrabold tracking-tight mt-0.5">Giữ Nấc</span>`;
                scoreBar.style.width = `82%`;
                scoreHeader.className = "p-5 sm:p-6 border-b border-slate-100 bg-gradient-to-r from-amber-50/90 to-yellow-50/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4";
                scoreCircle.className = "w-16 h-16 rounded-2xl bg-amber-500 text-white flex flex-col items-center justify-center shadow-md shrink-0";
                scoreBar.className = "h-full bg-amber-500 rounded-full transition-all duration-500";

                let badgeLabel = '';
                if (isDirectHold) {
                    badgeLabel = peekHoldInfo.wasDue
                        ? `+0 XP • Đã xem đáp án (Giữ ${stageLabel}, hẹn ngày mai)`
                        : `+0 XP • Đã xem đáp án (Giữ lịch cũ)`;
                } else if (isStage2Hint) {
                    badgeLabel = peekHoldInfo.wasDue
                        ? `+${bonusHintXp} XP • Dùng Gợi ý ở Nấc 2/2 (Giữ Nấc, hẹn ngày mai)`
                        : `+0 XP • Dùng Gợi ý ở Nấc 2/2 (Giữ lịch cũ)`;
                } else {
                    badgeLabel = peekHoldInfo.wasDue
                        ? `+${bonusHintXp} XP • Dùng Gợi ý Mức 3 (Giữ Nấc 1/2, hẹn ngày mai)`
                        : `+0 XP • Dùng Gợi ý Mức 3 (Giữ lịch cũ)`;
                }

                xpAwardInfo = {
                    xp: bonusHintXp,
                    bonusStructXp: 0,
                    totalXp: bonusHintXp,
                    badgeText: badgeLabel,
                    reason: peekHoldInfo.reason
                };
                xpEarnedBadge.className = "px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800";
                xpEarnedBadge.innerText = badgeLabel;

                if (isDirectHold) {
                    effectiveFeedbackText = peekHoldInfo.wasDue
                        ? `Câu bạn gõ lại khớp chuẩn rồi! Tuy nhiên vì mình vừa mở Xem đáp án ở câu này nên hệ thống giữ nguyên ${stageLabel} và hẹn ôn lại vào ngày mai (${peekHoldInfo.tomorrowStr}) để chắc chắn bạn tự nhớ được (tránh trí nhớ ảo) nhé.`
                        : `Câu bạn gõ lại khớp chuẩn rồi! Vì mình vừa mở Xem đáp án ở câu này nên hệ thống vẫn giữ nguyên ${stageLabel} và lịch hẹn cũ để lần tới bạn thử tự dịch không cần nhìn đáp án nhé.`;
                } else if (isStage2Hint) {
                    const lvlText = peekHoldInfo.usedLevels.map(l => `Mức ${l}`).join(', ');
                    effectiveFeedbackText = peekHoldInfo.wasDue
                        ? `Bạn ghép câu đúng rồi! Vì câu này đang ở Nấc 2/2 (vòng xóa sổ) và mình vừa mở Gợi ý (${lvlText}) nên hệ thống giữ nguyên Nấc 2/2 và hẹn ôn lại ngày mai (${peekHoldInfo.tomorrowStr}) — lần tới tự dịch không cần gợi ý là tốt nghiệp ngay nhé!`
                        : `Bạn ghép câu đúng rồi! Vì câu này đang ở Nấc 2/2 và mình vừa mở Gợi ý (${lvlText}) nên hệ thống vẫn giữ nguyên Nấc 2/2 & lịch hẹn cũ nhé.`;
                } else {
                    effectiveFeedbackText = peekHoldInfo.wasDue
                        ? `Bạn ghép câu đúng rồi! Tuy nhiên vì mình vừa mở Gợi ý Mức 3 (Tạo câu) ở Nấc 1/2 nên hệ thống giữ nguyên Nấc 1/2 và hẹn ôn lại vào ngày mai (${peekHoldInfo.tomorrowStr}) để đảm bảo bạn tự nhớ khung câu nhé.`
                        : `Bạn ghép câu đúng rồi! Vì mình vừa mở Gợi ý Mức 3 (Tạo câu) nên hệ thống vẫn giữ nguyên Nấc 1/2 & lịch hẹn cũ nhé.`;
                }

                if (!isReEvaluation && typeof showToast === 'function') {
                    const toastMsg = isDirectHold
                        ? (peekHoldInfo.wasDue
                            ? `💡 Gõ lại chuẩn rồi! Vì bạn vừa xem đáp án nên giữ ${stageLabel} & hẹn ôn lại ngày mai nhé.`
                            : `💡 Gõ lại chuẩn rồi! Giữ nguyên ${stageLabel} & lịch hẹn cũ vì bạn vừa xem đáp án.`)
                        : (isStage2Hint
                            ? (peekHoldInfo.wasDue
                                ? `💡 Dịch đúng rồi! Vòng xóa sổ (Nấc 2/2) có dùng Gợi ý nên giữ Nấc 2/2 & hẹn ôn lại ngày mai nhé.`
                                : `💡 Dịch đúng rồi! Câu giữ nguyên Nấc 2/2 & lịch hẹn cũ vì có dùng Gợi ý.`)
                            : (peekHoldInfo.wasDue
                                ? `💡 Dịch đúng rồi! Có mở Gợi ý Mức 3 nên giữ Nấc 1/2 & hẹn ôn lại ngày mai nhé.`
                                : `💡 Dịch đúng rồi! Câu giữ nguyên Nấc 1/2 & lịch hẹn cũ vì có mở Gợi ý Mức 3.`));
                    showToast(toastMsg, 'info');
                }
            } else {
                if (isPracticePeekCap) {
                    scoreTitle.innerText = result.source === 'gemini'
                        ? 'Gemini AI: Đạt chuẩn (8.0) — Gõ lại sau khi xem đáp án'
                        : 'Đạt chuẩn (8.0) — Gõ lại sau khi xem đáp án';
                    if (rawScore >= 9.0) {
                        effectiveFeedbackText = 'Câu bạn gõ lại khớp chuẩn rồi! Tuy nhiên vì mình vừa mở Xem đáp án ở câu này nên kết quả được giới hạn ở mức Đạt chuẩn (8.0) thay vì Chuẩn xác (10/10) — giữ danh hiệu Chuẩn xác cho những lần bạn tự dịch mà không cần nhìn đáp án nhé. Tình huống này vẫn được tích xanh để bạn học tiếp mạch bài!';
                    } else {
                        effectiveFeedbackText = `${result.feedback} Ngoài ra, vì mình vừa mở Xem đáp án ở câu này nên kết quả được giới hạn tối đa ở mức Đạt chuẩn (8.0) — lần ôn sau bạn thử tự dịch không nhìn đáp án để chạm mức Chuẩn xác (10/10) nhé!`;
                    }
                } else {
                    scoreTitle.innerText = result.title;
                }
                xpEarnedBadge.className = "px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800";

                if (verdict === 'excellent') {
                    scoreCircle.innerHTML = `<i class="fa-solid fa-check-double text-xl"></i><span class="text-[10px] font-extrabold tracking-tight mt-0.5">Chuẩn xác</span>`;
                    scoreBar.style.width = `100%`;
                    scoreHeader.className = "p-5 sm:p-6 border-b border-slate-100 bg-gradient-to-r from-emerald-50/90 to-teal-50/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4";
                    scoreCircle.className = "w-16 h-16 rounded-2xl bg-emerald-600 text-white flex flex-col items-center justify-center shadow-md shrink-0";
                    scoreBar.className = "h-full bg-emerald-500 rounded-full transition-all duration-500";
                } else if (verdict === 'passed') {
                    scoreCircle.innerHTML = `<i class="fa-solid fa-check text-xl"></i><span class="text-[10px] font-extrabold tracking-tight mt-0.5">Đạt chuẩn</span>`;
                    scoreBar.style.width = `82%`;
                    scoreHeader.className = "p-5 sm:p-6 border-b border-slate-100 bg-gradient-to-r from-amber-50/90 to-yellow-50/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4";
                    scoreCircle.className = "w-16 h-16 rounded-2xl bg-amber-500 text-white flex flex-col items-center justify-center shadow-md shrink-0";
                    scoreBar.className = "h-full bg-amber-500 rounded-full transition-all duration-500";
                } else {
                    scoreCircle.innerHTML = `<i class="fa-solid fa-xmark text-xl"></i><span class="text-[10px] font-extrabold tracking-tight mt-0.5">Chưa đúng</span>`;
                    scoreBar.style.width = `30%`;
                    scoreHeader.className = "p-5 sm:p-6 border-b border-slate-100 bg-gradient-to-r from-rose-50/90 to-pink-50/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4";
                    scoreCircle.className = "w-16 h-16 rounded-2xl bg-rose-600 text-white flex flex-col items-center justify-center shadow-md shrink-0";
                    scoreBar.className = "h-full bg-rose-500 rounded-full transition-all duration-500";
                }

                if (typeof calculateAndAwardSentenceXP === 'function') {
                    xpAwardInfo = calculateAndAwardSentenceXP(question, score, isPassed, isReEvaluation);
                    xpEarnedBadge.innerText = xpAwardInfo.badgeText;
                }
            }

            const structBanner = document.getElementById('structure-check-banner');
            if (question.isStructureMode && !isAnswerView) {
                structBanner.classList.remove('hidden');
                const iconBox = document.getElementById('structure-check-icon');
                const bannerTitle = document.getElementById('structure-check-title');
                const bannerSub = document.getElementById('structure-check-sub');

                if (isPassed) {
                    structBanner.className = "flex items-center gap-3 p-3.5 rounded-2xl border bg-emerald-50/70 border-emerald-200 text-emerald-900";
                    iconBox.className = "w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0";
                    iconBox.innerHTML = `<i class="fa-solid fa-check"></i>`;
                    bannerTitle.innerText = `Đã hoàn thành tình huống! Đúng cấu trúc: ${question.structureInfo.shortName}`;
                    bannerSub.innerText = verdict === 'excellent'
                        ? "Tình huống đã đạt mức Chuẩn xác và được tích xanh vào tiến độ học tập."
                        : (isPracticePeekCap
                            ? "Tình huống đã đạt mức Đạt chuẩn (8.0) và được tích xanh để bạn đi tiếp. Lần ôn sau hãy thử tự dịch không cần xem đáp án để lên Chuẩn xác (10/10) nhé!"
                            : "Tình huống đã đạt yêu cầu và được tích xanh. Bạn có thể sửa nhẹ để lên mức Chuẩn xác nếu muốn.");
                } else {
                    structBanner.className = "flex items-center gap-3 p-3.5 rounded-2xl border bg-rose-50/70 border-rose-200 text-rose-900";
                    iconBox.className = "w-8 h-8 rounded-xl bg-rose-500 text-white flex items-center justify-center shrink-0";
                    iconBox.innerHTML = `<i class="fa-solid fa-exclamation"></i>`;
                    bannerTitle.innerText = `Chưa hoàn thành — Cần đúng cấu trúc "${question.structureInfo.shortName}" & trật tự câu`;
                    bannerSub.innerText = "Câu này đã được lưu vào Hộp ôn tập để bạn sửa lại hoặc ôn sau.";
                }

                const prevBest = state.completedSituations[question.id] || 0;
                const sessionMeta = (typeof getSessionAttemptMeta === 'function') ? getSessionAttemptMeta(question.id) : null;

                if (isPassed) {
                    if (state.failedSituations[question.id] !== undefined) {
                        delete state.failedSituations[question.id];
                        localStorage.setItem('va_failed_situations', JSON.stringify(state.failedSituations));
                    }
                    if (score > prevBest) {
                        state.completedSituations[question.id] = score;
                        localStorage.setItem('va_completed_situations', JSON.stringify(state.completedSituations));
                    }
                    renderSituationStepper();

                    const struct = question.structureInfo;
                    const doneNow = struct.situations.filter(s => (state.completedSituations[s.id] || 0) >= 7).length;
                    if (prevBest < 7 && doneNow === struct.situations.length) {
                        if (window.VA_STATION_MILESTONE && typeof window.VA_STATION_MILESTONE.onSkillCompleted === 'function') {
                            window.VA_STATION_MILESTONE.onSkillCompleted({
                                struct,
                                skillKey: 'practice',
                                completedCount: doneNow,
                                totalCount: struct.situations.length,
                                bonusXp: xpAwardInfo.bonusStructXp || 0
                            });
                        } else {
                            const bonusText = xpAwardInfo.bonusStructXp > 0 ? ` (+${xpAwardInfo.bonusStructXp} XP thưởng trọn bộ!)` : '';
                            setTimeout(() => {
                                showToast(`🎉 Chúc mừng! Bạn đã chinh phục trọn bộ ${struct.situations.length}/${struct.situations.length} tình huống của cấu trúc "${struct.shortName}"${bonusText}!`, "success");
                            }, 400);
                        }
                    }

                } else {
                    const wasCompletedBefore = sessionMeta ? sessionMeta.wasCompletedBeforeVisit : (prevBest >= 7);
                    if (!wasCompletedBefore) {
                        state.failedSituations[question.id] = score;
                        localStorage.setItem('va_failed_situations', JSON.stringify(state.failedSituations));
                        delete state.completedSituations[question.id];
                        localStorage.setItem('va_completed_situations', JSON.stringify(state.completedSituations));
                    }
                    renderSituationStepper();
                }
            } else {
                structBanner.classList.add('hidden');
            }

            renderWordDiffPanel(result, question, userText, isAnswerView);

            const standardSentence = question.sampleCasual;
            document.getElementById('standard-target-sentence').innerText = standardSentence;
            document.getElementById('standard-target-ipa').innerText = (question && question.ipa) ? question.ipa : sentenceToIPA(standardSentence);
            if (!isReEvaluation) {
                renderWordByWordIPA(standardSentence);
                resetSpeechEvalPanel();
            }

            const localFeedbackBox = document.getElementById('local-feedback-box');
            if (localFeedbackBox) {
                if (result.source === 'gemini' && !isAnswerView && !isReviewBoxHoldUI && !isPracticePeekCap) {
                    localFeedbackBox.classList.add('hidden');
                } else {
                    localFeedbackBox.classList.remove('hidden');
                }
            }

            document.getElementById('feedback-text').innerText = effectiveFeedbackText;
            document.getElementById('casual-sentence').innerText = result.casual_native;
            document.getElementById('formal-sentence').innerText = result.formal_native;

            const altListEl = document.getElementById('alternative-sentences-list');
            const adminCustomAlts = Array.isArray(question.alternatives) ? question.alternatives : [];
            const autoOrAiAlts = (result.alternatives && result.alternatives.length > 0)
                ? result.alternatives
                : buildRichPedagogyData(question).alternatives;
            const baseAlternatives = [...adminCustomAlts, ...autoOrAiAlts];

            const mergedAlternatives = [];
            const formalText = (question.sampleFormal || result.formal_native || "").trim();
            if (formalText && formalText.toLowerCase() !== standardSentence.trim().toLowerCase()) {
                mergedAlternatives.push({
                    label: "Trang trọng / Công việc (Formal)",
                    en: formalText,
                    speakable: formalText
                });
            }
            baseAlternatives.forEach(item => {
                const cleanEn = (item.en || "").replace(/^You can also say:\s*/i, "").replace(/^["']|["']$/g, "").trim();
                if (
                    cleanEn &&
                    cleanEn.toLowerCase() !== standardSentence.trim().toLowerCase() &&
                    !mergedAlternatives.some(m => m.en.toLowerCase() === cleanEn.toLowerCase())
                ) {
                    mergedAlternatives.push({
                        label: item.label || "Cách diễn đạt tương tự",
                        en: cleanEn,
                        speakable: (item.speakable || cleanEn).replace(/^["']|["']$/g, "").trim()
                    });
                }
            });

            altListEl.innerHTML = mergedAlternatives.map((alt, idx) => {
                const cleanSentenceText = (alt.en || "").replace(/^["']|["']$/g, "").trim();
                const safeSpeak = (alt.speakable || cleanSentenceText).replace(/'/g, "\\'");
                const isFormalTag = (alt.label || "").toLowerCase().includes("formal") || (alt.label || "").toLowerCase().includes("trang trọng");
                const badgeStyle = isFormalTag
                    ? "text-purple-700 bg-purple-100/90 border border-purple-200/60"
                    : "text-emerald-700 bg-emerald-100/80 border border-emerald-200/60";

                return `
                    <div class="p-3.5 sm:p-4 rounded-2xl bg-white border border-emerald-200/70 flex items-center justify-between gap-3 shadow-2xs hover:border-emerald-300 transition-all">
                        <div class="space-y-1 min-w-0 flex-1">
                            <span class="inline-flex items-center gap-1 text-[11px] font-bold ${badgeStyle} px-2.5 py-0.5 rounded-lg">
                                <i class="fa-solid ${isFormalTag ? 'fa-user-tie' : 'fa-wand-magic-sparkles'} text-[10px]"></i>
                                <span>${alt.label}</span>
                            </span>
                            <p id="alt-sent-${idx}" class="text-sm sm:text-base font-bold text-slate-800 pt-0.5 leading-snug">${cleanSentenceText}</p>
                        </div>
                        <div class="flex items-center gap-1.5 shrink-0">
                            <button onclick="copySentence('alt-sent-${idx}')" class="w-8 h-8 rounded-full bg-slate-50 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 border border-slate-200 flex items-center justify-center transition-all" title="Sao chép câu này">
                                <i class="fa-regular fa-copy text-xs"></i>
                            </button>
                            <button onclick="speakText('${safeSpeak}', this)" class="w-9 h-9 rounded-full bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white border border-emerald-200 flex items-center justify-center transition-all" title="Nghe phát âm câu này">
                                <i class="fa-solid fa-volume-high text-xs"></i>
                            </button>
                        </div>
                    </div>
                `;
            }).join('');

            
            renderPreGeneratedAIExplanation(question);

            const tagLabel = question.isStructureMode 
                ? `Cấu trúc: ${question.structureInfo.shortName}` 
                : (TOPIC_LABELS[question.topic] || "Giao tiếp");

            state.lastResult = {
                id: Date.now().toString(),
                topic: tagLabel,
                vi: question.vi,
                casual: result.casual_native,
                formal: result.formal_native,
                isDirectAnswerView: isAnswerView
            };

            const bookmarkBtn = document.getElementById('bookmark-result-btn');
            const bookmarkIcon = document.getElementById('bookmark-icon');
            const bookmarkText = document.getElementById('bookmark-text');
            bookmarkBtn.classList.remove('bg-indigo-50', 'border-indigo-300', 'text-indigo-700');
            bookmarkIcon.className = "fa-regular fa-bookmark text-indigo-500";
            bookmarkText.innerText = "Lưu vào sổ tay";

            toggleResultBodyCollapse(true);
            updateShowAnswerButtonUI(isAnswerView);
            syncReviewBoxCopyGuardUI(isInReviewBox);

            resultPanel.classList.remove('hidden');
            if (!isReEvaluation) {
                scoreHeader.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
            return xpAwardInfo;
        }

        // Bộ sinh biến thể dự phòng cục bộ (chỉ trả về câu biên soạn riêng chưa dùng, KHÔNG nhân bản câu cũ)
        function buildLocalSmartVariation(struct) {
            if (!struct || !struct.id) return null;
            const variationPool = {
                struct_1: [
                    {
                        vi: "Tôi thường mất khoảng 15 phút để chuẩn bị bữa sáng trước khi đi làm.",
                        hints: [{ en: "about 15 minutes", vi: "khoảng 15 phút" }, { en: "prepare breakfast", vi: "chuẩn bị bữa sáng" }],
                        sampleCasual: "It usually takes me about 15 minutes to make breakfast before work.",
                        sampleFormal: "It typically takes me approximately 15 minutes to prepare breakfast prior to leaving for work.",
                        keywords: ["takes", "15", "minutes", "breakfast", "work"]
                    },
                    {
                        vi: "Nhóm của chúng tôi đã mất gần một tháng để hoàn thành bản thiết kế giao diện mới.",
                        hints: [{ en: "nearly a month", vi: "gần một tháng" }, { en: "complete the new UI design", vi: "hoàn thành thiết kế giao diện mới" }],
                        sampleCasual: "It took our team nearly a month to finish the new interface design.",
                        sampleFormal: "It took our team almost a month to complete the new user interface design.",
                        keywords: ["took", "month", "team", "finish", "complete", "design"]
                    }
                ],
                struct_2: [
                    {
                        vi: "Bạn có phiền kiểm tra giúp tôi xem báo cáo này còn lỗi chính tả nào không?",
                        hints: [{ en: "checking this report", vi: "kiểm tra báo cáo này" }, { en: "any typos", vi: "lỗi chính tả nào" }],
                        sampleCasual: "Would you mind checking this report to see if there are any typos?",
                        sampleFormal: "Would you mind reviewing this report for any typographical errors?",
                        keywords: ["mind", "checking", "reviewing", "report"]
                    }
                ]
            };

            const pool = variationPool[struct.id] || [];
            const existingVi = new Set((struct.situations || []).map(s => String(s?.vi || '').trim().toLowerCase()));
            const available = pool.filter(item => !existingVi.has(String(item.vi || '').trim().toLowerCase()));
            return available.length > 0 ? available[0] : null;
        }

        function openGeminiKeySettingsForVariation() {
            document.getElementById('va-ai-variation-key-modal')?.remove();
            if (typeof window.openGeminiSettingsPage === 'function') {
                window.openGeminiSettingsPage();
                return;
            }
            if (typeof window.openAiSettingsPage === 'function') {
                window.openAiSettingsPage();
                return;
            }
            if (typeof window.openAiSettingsModal === 'function') {
                window.openAiSettingsModal();
                return;
            }
            const triggers = Array.from(document.querySelectorAll('button, a, [role="button"]'));
            const geminiBtn = document.querySelector('[onclick*="openGeminiSettingsPage"], [onclick*="ai-settings"], [onclick*="AiSettings"], #nav-ai-btn')
                || triggers.find(el => /gemini ai/i.test((el.textContent || '').trim()));
            if (geminiBtn) {
                geminiBtn.click();
                return;
            }
            if (typeof showToast === 'function') {
                showToast('Bạn hãy bấm mục "Gemini AI" ở thanh trên cùng để gắn khóa API miễn phí nhé!', 'info');
            }
        }

        function showAiVariationKeyPromptModal() {
            document.getElementById('va-ai-variation-key-modal')?.remove();
            const modal = document.createElement('div');
            modal.id = 'va-ai-variation-key-modal';
            modal.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs';
            modal.onclick = (e) => {
                if (e.target === modal) modal.remove();
            };
            modal.innerHTML = `
                <div class="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-slate-200 p-6 sm:p-7 text-center space-y-4 animate-fade-in">
                    <div class="w-14 h-14 mx-auto rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-200/80 flex items-center justify-center text-2xl">
                        <i class="fa-solid fa-wand-magic-sparkles"></i>
                    </div>
                    <div class="space-y-1.5">
                        <h3 class="text-lg font-extrabold text-slate-900">Gắn khóa Gemini AI để tạo câu biến thể mới</h3>
                        <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                            Tính năng <strong>Tạo biến thể (AI)</strong> dùng Gemini AI để sinh thêm tình huống mới đúng trình độ &amp; cấu trúc bạn đang luyện (không lặp lại câu cũ). Bạn chỉ cần gắn khóa Gemini AI miễn phí 1 lần là dùng được ngay nhé!
                        </p>
                    </div>
                    <div class="flex flex-col sm:flex-row gap-2 pt-1">
                        <button type="button" onclick="openGeminiKeySettingsForVariation()"
                            class="flex-1 py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold shadow-xs transition-all cursor-pointer">
                            <i class="fa-solid fa-key mr-1.5"></i>Gắn Gemini AI (Miễn phí)
                        </button>
                        <button type="button" onclick="document.getElementById('va-ai-variation-key-modal')?.remove()"
                            class="py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition-all cursor-pointer">
                            Để sau
                        </button>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
        }

        function resolveTargetCefrForVariation(struct = null) {
            const norm = (lvl) => (typeof normalizeCEFRLevel === 'function') ? normalizeCEFRLevel(lvl) : String(lvl || 'A1').toUpperCase();
            if (struct) {
                if (state.structLevelFilter && state.structLevelFilter !== 'all') return norm(state.structLevelFilter);
                const curSit = (struct.situations || [])[state.currentSituationIndex] || (struct.situations || [])[0];
                if (curSit && curSit.level) return norm(curSit.level);
                if (struct.level) return norm(struct.level);
                if (struct.stageId && typeof getStageInfoById === 'function') {
                    const stInfo = getStageInfoById(struct.stageId);
                    const m = String(stInfo?.levelRange || '').match(/\b(A1|A2|B1|B2|C1|C2)\b/i);
                    if (m) return m[1].toUpperCase();
                }
                return 'A1';
            }
            if (state.currentLevel && state.currentLevel !== 'all') return norm(state.currentLevel);
            const curQ = (Array.isArray(state.filteredList) && state.filteredList[state.currentIndex]) ? state.filteredList[state.currentIndex] : null;
            if (curQ && curQ.level) return norm(curQ.level);
            return 'A2';
        }

        function buildCefrConstraintInstruction(cefr) {
            const guides = {
                A1: 'Trình độ A1 (người mới bắt đầu): chỉ dùng từ vựng cực kỳ cơ bản, câu ngắn gọn khoảng 5–10 từ, ngữ cảnh đời sống hằng ngày quen thuộc; TUYỆT ĐỐI KHÔNG dùng từ vựng học thuật hoặc cấu trúc phức tạp mức B2/C1.',
                A2: 'Trình độ A2 (sơ cấp): dùng từ vựng giao tiếp phổ thông, câu rõ ràng khoảng 7–13 từ, ngữ cảnh sinh hoạt, du lịch hoặc công việc đơn giản; tránh từ vựng hiếm hoặc học thuật.',
                B1: 'Trình độ B1 (trung cấp thực chiến): dùng từ vựng và cụm diễn đạt tự nhiên trong giao tiếp hằng ngày/công sở, câu khoảng 9–16 từ, tránh từ vựng quá hàn lâm C1/C2.',
                B2: 'Trình độ B2 (trung cao cấp): câu tự nhiên, linh hoạt và giàu sắc thái hơn trong công việc/giao tiếp.'
            };
            return guides[cefr] || guides.B1;
        }

    // 5. TÍNH NĂNG TẠO CÂU MỚI BẰNG AI (Đi qua cổng chung window.VA_GEMINI)
        async function generateNewQuestionWithAI() {
            if (typeof state !== 'undefined' && (state.activeCheckpointStageId === 'review_box' || (state.practiceMode !== 'structure' && Boolean(state.activeCheckpointStageId)))) {
                if (typeof showToast === 'function') {
                    showToast('Trong phiên ôn tập đặc biệt, bạn hãy hoàn thành các câu trong danh sách hiện tại nhé!', 'info');
                }
                return;
            }

            const btn = document.getElementById('ai-generate-btn');
            if (!btn) return;
            const originalHTML = btn.innerHTML;

            const gateway = window.VA_GEMINI;
            const aiDisabledByUser = Boolean(gateway && !gateway.isUserEnabled());
            const aiReady = Boolean(gateway && gateway.isReady());

            const variationSchema = {
                type: 'OBJECT',
                properties: {
                    vi: { type: 'STRING' },
                    hints: {
                        type: 'ARRAY',
                        items: {
                            type: 'OBJECT',
                            properties: { en: { type: 'STRING' }, vi: { type: 'STRING' } },
                            required: ['en', 'vi']
                        }
                    },
                    sampleCasual: { type: 'STRING' },
                    sampleFormal: { type: 'STRING' },
                    keywords: { type: 'ARRAY', items: { type: 'STRING' } }
                },
                required: ['vi', 'hints', 'sampleCasual', 'sampleFormal', 'keywords']
            };

            if (state.practiceMode === 'structure') {
                const struct = SENTENCE_STRUCTURES.find(s => s.id === state.selectedStructureId);
                if (!struct) return;

                const targetCefr = resolveTargetCefrForVariation(struct);

                if (!aiReady) {
                    const localGen = buildLocalSmartVariation(struct);
                    if (localGen) {
                        const newSit = {
                            id: `${struct.id}_var_${Date.now()}`,
                            context: `Tình huống ${struct.situations.length + 1} • Biến thể mở rộng (${struct.shortName})`,
                            level: targetCefr,
                            ...localGen
                        };
                        struct.situations.push(newSit);
                        state.currentSituationIndex = struct.situations.length - 1;
                        renderSituationStepper();
                        renderCurrentQuestion();
                        showToast(`✨ Đã tạo Tình huống biến thể mới (#${struct.situations.length}) cho cấu trúc này!`, "success");
                    } else if (aiDisabledByUser) {
                        showToast('Trợ lý Gemini AI đang tạm tắt. Hãy bật lại trong mục Gemini AI ở góc trên nhé!', 'info');
                    } else {
                        showAiVariationKeyPromptModal();
                    }
                    return;
                }

                btn.disabled = true;
                btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin text-indigo-600"></i><span>Đang tạo...</span>`;

                try {
                    const existingSamples = (struct.situations || []).slice(-8).map(s => `- ${s.vi}`).join('\n');
                    const cefrGuide = buildCefrConstraintInstruction(targetCefr);

                    const prompt = `Hãy tạo 1 tình huống luyện dịch MỚI từ tiếng Việt sang tiếng Anh áp dụng chính xác cấu trúc: "${struct.title}" (${struct.formula}).
Yêu cầu trình độ: ${cefrGuide}
Tình huống phải thực tế, tự nhiên cho người Việt và KHÔNG được trùng lặp hay na ná các câu đã có dưới đây:
${existingSamples || '(chưa có)'}

Trả về JSON gồm: câu tiếng Việt (vi), 3 từ khóa/cụm từ gợi ý (hints), 2 câu mẫu tiếng Anh (sampleCasual & sampleFormal) đều áp dụng đúng cấu trúc trên và đúng trình độ ${targetCefr}, cùng danh sách từ khóa chính (keywords).`;

                    const { parsed: generated } = await gateway.generateJSON(prompt, variationSchema);

                    const newSit = {
                        id: `${struct.id}_ai_${Date.now()}`,
                        context: `Tình huống ${struct.situations.length + 1} • Biến thể AI (${struct.shortName})`,
                        level: targetCefr,
                        ...generated
                    };

                    struct.situations.push(newSit);
                    state.currentSituationIndex = struct.situations.length - 1;
                    renderSituationStepper();
                    renderCurrentQuestion();
                    showToast(`✨ Đã tạo tình huống biến thể mới chuẩn ${targetCefr} bằng AI!`, "success");
                } catch (e) {
                    const localGen = buildLocalSmartVariation(struct);
                    if (localGen) {
                        const newSit = {
                            id: `${struct.id}_var_${Date.now()}`,
                            context: `Tình huống ${struct.situations.length + 1} • Biến thể mở rộng (${struct.shortName})`,
                            level: targetCefr,
                            ...localGen
                        };
                        struct.situations.push(newSit);
                        state.currentSituationIndex = struct.situations.length - 1;
                        renderSituationStepper();
                        renderCurrentQuestion();
                        showToast(`✨ Đã tạo Tình huống biến thể mới (#${struct.situations.length}) cho cấu trúc này!`, "success");
                    } else {
                        showToast(gateway.formatError(e), "warning");
                    }
                } finally {
                    btn.disabled = false;
                    btn.innerHTML = originalHTML;
                }
                return;
            }

            // Chế độ Chủ đề tự do
            if (!aiReady) {
                if (aiDisabledByUser) {
                    showToast('Trợ lý Gemini AI đang tạm tắt. Hãy bật lại trong mục Gemini AI ở góc trên nhé!', 'info');
                } else {
                    showAiVariationKeyPromptModal();
                }
                return;
            }

            btn.disabled = true;
            btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin text-indigo-600"></i><span>Đang tạo...</span>`;

            const topicKey = state.currentTopic === 'all'
                ? ['daily', 'food_shop', 'travel', 'office', 'interview'][Math.floor(Math.random() * 5)]
                : state.currentTopic;
            const levelKey = resolveTargetCefrForVariation(null);

            const topicName = TOPIC_LABELS[topicKey] || "Hàng ngày";
            const levelName = (LEVEL_LABELS[levelKey] && LEVEL_LABELS[levelKey].text) ? LEVEL_LABELS[levelKey].text : levelKey;
            const cefrGuide = buildCefrConstraintInstruction(levelKey);
            const recentTopicVi = (state.filteredList || []).slice(0, 6).map(q => `- ${q.vi}`).join('\n');

            try {
                const prompt = `Hãy tạo 1 bài tập luyện dịch câu MỚI từ tiếng Việt sang tiếng Anh thực tế, tự nhiên cho người Việt.
Chủ đề: ${topicName}
Cấp độ mục tiêu: ${levelName}
${cefrGuide}
KHÔNG trùng lặp với các câu gần đây:
${recentTopicVi || '(chưa có)'}

Yêu cầu trả về JSON gồm câu tiếng Việt tự nhiên (không sáo rỗng), 3 từ khóa/cụm từ gợi ý tiếng Anh đắt giá kèm nghĩa tiếng Việt, và 2 câu dịch mẫu (casual & formal) đúng trình độ ${levelKey}.`;

                const { parsed: generated } = await gateway.generateJSON(prompt, variationSchema);

                const newQuestion = {
                    id: 'ai_' + Date.now(),
                    topic: topicKey,
                    level: levelKey,
                    ...generated
                };

                EXERCISE_BANK.unshift(newQuestion);
                state.filteredList.unshift(newQuestion);
                state.currentIndex = 0;
                renderCurrentQuestion();
                showToast(`✨ Đã tạo câu luyện dịch mới chuẩn ${levelKey} bằng AI!`, "success");
            } catch (err) {
                showToast(gateway.formatError(err), "warning");
            } finally {
                btn.disabled = false;
                btn.innerHTML = originalHTML;
            }
        }

        // ==================== HỆ THỐNG LUYỆN NÓI & CHẤM ĐIỂM PHÁT ÂM TỪNG TỪ (1 LUỒNG WHISPER AI) ====================
        let activeSpeechSttSession = null;
        let isRecordingSpeech = false;
        let isAnalyzingSpeech = false;
        let recordedAudioUrl = null;
        let lastRecognizedTranscript = '';
        let activeReplayPlayer = null;

        const SPEAK_BTN_IDLE_CLS = "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white hover:bg-rose-50 text-slate-700 hover:text-rose-600 border border-slate-200/90 hover:border-rose-300 text-xs font-extrabold shadow-2xs transition-all";
        const SPEAK_BTN_REC_CLS = "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-extrabold shadow-md animate-pulse transition-all";
        const SPEAK_BTN_WAIT_CLS = "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-extrabold shadow-sm opacity-90 cursor-wait transition-all";

        function renderWordByWordIPA(sentence) {
            const container = document.getElementById('word-by-word-ipa-box');
            if (!container || !sentence) return;

            const cleanSentence = sentence.replace(/^["']|["']$/g, '').trim();
            const tokens = cleanSentence.split(/\s+/);

            container.innerHTML = tokens.map(token => {
                const puncMatch = token.match(/^([^a-zA-Z0-9']*)([a-zA-Z0-9'-]+)([^a-zA-Z0-9']*)$/);
                const coreWord = puncMatch ? puncMatch[2].toLowerCase() : token.toLowerCase();
                const wordIpa = IPA_DICT[coreWord] || fallbackWordToIPA(coreWord);

                return `
                    <div class="cursor-pointer group bg-white hover:bg-indigo-50 border border-indigo-200/80 hover:border-indigo-400 px-3 py-2 rounded-xl text-center shadow-2xs transition-all select-none" title="Bấm để nghe phát âm & tra nhanh từ '${token}'">
                        <div class="text-sm sm:text-base font-extrabold text-slate-900 group-hover:text-indigo-700">${token}</div>
                        <div class="text-[11px] font-mono text-slate-400 group-hover:text-indigo-500 mt-0.5">/${wordIpa}/</div>
                    </div>
                `;
            }).join('');
        }

        function setSpeakPracticeBtnState(mode, labelText) {
            const btn = document.getElementById('practice-speak-btn');
            const icon = document.getElementById('practice-speak-icon');
            const text = document.getElementById('practice-speak-text');
            if (!btn || !icon || !text) return;

            if (mode === 'recording') {
                btn.disabled = false;
                btn.className = SPEAK_BTN_REC_CLS;
                icon.className = "fa-solid fa-stop";
                text.innerText = labelText || "ĐANG THU... (BẤM ĐỂ CHẤM)";
            } else if (mode === 'analyzing') {
                btn.disabled = true;
                btn.className = SPEAK_BTN_WAIT_CLS;
                icon.className = "fa-solid fa-spinner fa-spin";
                text.innerText = labelText || "AI ĐANG CHẤM...";
            } else {
                btn.disabled = false;
                btn.className = SPEAK_BTN_IDLE_CLS;
                icon.className = "fa-solid fa-microphone text-rose-500";
                text.innerText = labelText || "ĐỌC LẠI";
            }
        }

        function stopReplayVoicePlayer() {
            if (activeReplayPlayer) {
                try {
                    activeReplayPlayer.pause();
                    activeReplayPlayer.currentTime = 0;
                } catch (e) {}
                activeReplayPlayer = null;
            }
        }

        function resetSpeechEvalPanel() {
            stopSpeechPractice();
            stopReplayVoicePlayer();
            if (recordedAudioUrl) {
                try { URL.revokeObjectURL(recordedAudioUrl); } catch (e) {}
                recordedAudioUrl = null;
            }
            lastRecognizedTranscript = '';

            const panel = document.getElementById('speech-eval-panel');
            if (panel) panel.classList.add('hidden');
            const replayBtn = document.getElementById('replay-record-btn');
            if (replayBtn) replayBtn.classList.add('hidden');
            const scoresEl = document.getElementById('speech-word-scores');
            if (scoresEl) scoresEl.innerHTML = '';
            const pctEl = document.getElementById('speech-total-percent');
            if (pctEl) pctEl.innerText = '0%';
            const barEl = document.getElementById('speech-total-bar');
            if (barEl) barEl.style.width = '0%';

            setSpeakPracticeBtnState('idle', 'ĐỌC THỬ');
        }

        function stopSpeechPractice() {
            if (activeSpeechSttSession) {
                const s = activeSpeechSttSession;
                activeSpeechSttSession = null;
                try { s.cancel(); } catch (e) {}
            }
            isRecordingSpeech = false;
            isAnalyzingSpeech = false;
            setSpeakPracticeBtnState('idle', recordedAudioUrl ? 'ĐỌC LẠI' : 'ĐỌC THỬ');
        }

        function toggleSpeechPractice() {
            if (isAnalyzingSpeech) return;

            // Nếu đang thu âm -> bấm dừng để gửi bản thu sang Cloudflare Whisper AI chấm
            if (isRecordingSpeech && activeSpeechSttSession) {
                activeSpeechSttSession.stop();
                return;
            }

            if (!window.VA_STT || typeof window.VA_STT.createSession !== 'function') {
                showToast("Chưa nạp được lõi thu âm (js/stt_engine.js). Hãy tải lại trang rồi thử lại nhé!", "warning");
                return;
            }

            const targetEl = document.getElementById('standard-target-sentence');
            const targetSentence = targetEl ? targetEl.innerText.trim() : '';
            if (!targetSentence) return;

            stopReplayVoicePlayer();
            if (recordedAudioUrl) {
                try { URL.revokeObjectURL(recordedAudioUrl); } catch (e) {}
                recordedAudioUrl = null;
            }
            lastRecognizedTranscript = '';

            const replayBtn = document.getElementById('replay-record-btn');
            if (replayBtn) replayBtn.classList.add('hidden');

            const session = window.VA_STT.createSession({
                maxDurationMs: 18000,
                maxBytes: 1_450_000,
                autoStopSilence: true,
                silenceMs: 2200,
                timeoutMs: 20000,

                onStart() {
                    if (activeSpeechSttSession !== session) return;
                    isRecordingSpeech = true;
                    isAnalyzingSpeech = false;
                    setSpeakPracticeBtnState('recording', 'ĐANG THU... (BẤM ĐỂ CHẤM)');

                    const panel = document.getElementById('speech-eval-panel');
                    if (panel) panel.classList.remove('hidden');
                    const heardEl = document.getElementById('speech-heard-text');
                    if (heardEl) heardEl.innerText = 'Đang thu giọng đọc của bạn... Đọc xong bấm Dừng (hoặc im lặng 2 giây để tự chấm).';
                    const scoresEl = document.getElementById('speech-word-scores');
                    if (scoresEl) scoresEl.innerHTML = '';
                    const pctEl = document.getElementById('speech-total-percent');
                    if (pctEl) pctEl.innerText = '0%';
                    const barEl = document.getElementById('speech-total-bar');
                    if (barEl) barEl.style.width = '0%';
                },

                onTick(sec) {
                    if (activeSpeechSttSession !== session || !isRecordingSpeech) return;
                    const textEl = document.getElementById('practice-speak-text');
                    if (textEl) textEl.innerText = `ĐANG THU ${sec}s... (BẤM ĐỂ CHẤM)`;
                },

                onRecorded(payload) {
                    if (activeSpeechSttSession !== session || !payload?.url) return;
                    if (recordedAudioUrl) {
                        try { URL.revokeObjectURL(recordedAudioUrl); } catch (e) {}
                    }
                    recordedAudioUrl = payload.url;
                    const rb = document.getElementById('replay-record-btn');
                    if (rb) rb.classList.remove('hidden');
                },

                onTranscribing() {
                    if (activeSpeechSttSession !== session) return;
                    isRecordingSpeech = false;
                    isAnalyzingSpeech = true;
                    setSpeakPracticeBtnState('analyzing', 'AI ĐANG CHẤM...');
                    const heardEl = document.getElementById('speech-heard-text');
                    if (heardEl) heardEl.innerText = 'Đang gửi bản thu cho AI Whisper phân tích phát âm...';
                },

                onResult(payload) {
                    if (activeSpeechSttSession !== session) return;
                    const transcript = String(payload?.text || '').trim();
                    if (transcript) {
                        lastRecognizedTranscript = transcript;
                        gradeSpokenSentence(targetSentence, transcript);
                    } else {
                        const heardEl = document.getElementById('speech-heard-text');
                        if (heardEl) heardEl.innerText = 'AI chưa nghe rõ câu tiếng Anh. Bạn hãy bấm NGHE LẠI GIỌNG BẠN để kiểm tra hoặc bấm ĐỌC LẠI nhé!';
                    }
                },

                onError(msg) {
                    if (activeSpeechSttSession !== session) return;
                    const panel = document.getElementById('speech-eval-panel');
                    if (panel) panel.classList.remove('hidden');
                    const heardEl = document.getElementById('speech-heard-text');
                    if (heardEl) heardEl.innerText = msg || 'Không thể thu âm lúc này. Hãy thử bấm ĐỌC LẠI nhé!';
                    if (typeof showToast === 'function') {
                        showToast(msg || 'Không thể thu âm lúc này. Hãy thử lại nhé!', 'warning');
                    }
                },

                onEnd() {
                    if (activeSpeechSttSession !== session) return;
                    activeSpeechSttSession = null;
                    isRecordingSpeech = false;
                    isAnalyzingSpeech = false;
                    setSpeakPracticeBtnState('idle', recordedAudioUrl ? 'ĐỌC LẠI' : 'ĐỌC THỬ');
                }
            });

            activeSpeechSttSession = session;
            session.start();
        }

        function replayUserVoice() {
            const replayBtn = document.getElementById('replay-record-btn');
            if (isRecordingSpeech) return;

            if (activeReplayPlayer && !activeReplayPlayer.paused) {
                stopReplayVoicePlayer();
                return;
            }

            if (recordedAudioUrl) {
                try {
                    if (window.VA_STT && typeof window.VA_STT.stopPageAudio === 'function') {
                        window.VA_STT.stopPageAudio();
                    }
                    stopReplayVoicePlayer();
                    const audio = new Audio(recordedAudioUrl);
                    audio.volume = 1.0;
                    audio.playsInline = true;
                    activeReplayPlayer = audio;
                    audio.onended = () => {
                        if (activeReplayPlayer === audio) activeReplayPlayer = null;
                    };
                    const playPromise = audio.play();
                    if (playPromise !== undefined) {
                        playPromise.catch(() => {
                            if (activeReplayPlayer === audio) activeReplayPlayer = null;
                            showToast("Trình duyệt đang chặn phát âm thanh. Hãy chạm lại nút NGHE LẠI GIỌNG BẠN!", "warning");
                        });
                    }
                    return;
                } catch (e) {}
            }

            const fallbackText = lastRecognizedTranscript || document.getElementById('standard-target-sentence')?.innerText || '';
            if (fallbackText) {
                speakText(fallbackText, replayBtn, 0.9);
            } else {
                showToast("Chưa có dữ liệu ghi âm. Bạn hãy bấm ĐỌC LẠI nhé!", "info");
            }
        }

        function calcWordSimilarity(w1, w2) {
            if (w1 === w2) return 100;
            if (!w1 || !w2) return 0;
            const m = w1.length, n = w2.length;
            const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
            for (let i = 0; i <= m; i++) dp[i][0] = i;
            for (let j = 0; j <= n; j++) dp[0][j] = j;
            for (let i = 1; i <= m; i++) {
                for (let j = 1; j <= n; j++) {
                    const cost = w1[i - 1] === w2[j - 1] ? 0 : 1;
                    dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
                }
            }
            const distance = dp[m][n];
            return Math.max(0, Math.round((1 - distance / Math.max(m, n)) * 100));
        }

        const SPEECH_PROPER_NAME_ALIASES = {
            linh: ['lin', 'lynn', 'ling', 'link', 'leen', 'lee'],
            lan: ['lan', 'land', 'len', 'lon'],
            nam: ['nam', 'num', 'nom'],
            minh: ['min', 'ming', 'minh', 'mean'],
            ha: ['ha', 'hah', 'har', 'her'],
            hue: ['hue', 'hway', 'huay', 'way'],
            viet: ['viet', 'vee', 'vet'],
            vincent: ['vincent', 'vince', 'vinsent']
        };

        function normalizeSpeechCleanWord(raw) {
            return String(raw || '')
                .toLowerCase()
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '')
                .replace(/đ/g, 'd')
                .replace(/[’‘`]/g, "'")
                .replace(/[^a-z0-9']/g, '');
        }

        function gradeSpokenSentence(targetSentence, spokenTranscript) {
            const displayHeard = String(spokenTranscript || '').trim();
            const cleanHeard = displayHeard.toLowerCase().replace(/[.,?!;:"]/g, '').trim();
            document.getElementById('speech-heard-text').innerText = `"${cleanHeard}"`;

            const targetTokens = targetSentence.replace(/^["']|["']$/g, '').trim().split(/\s+/).filter(Boolean);
            const spokenRawWords = cleanHeard.split(/\s+/).filter(Boolean);
            const spokenNormWords = spokenRawWords.map(w => normalizeSpeechCleanWord(w).replace(/'/g, ''));
            const usedIndices = new Set();

            let totalScoreSum = 0;

            const cardsHTML = targetTokens.map((token, tokenIdx) => {
                const rawCore = token.replace(/^[^a-zA-Z0-9'À-ỹ]+|[^a-zA-Z0-9'À-ỹ]+$/g, '');
                const cleanTargetWithApos = normalizeSpeechCleanWord(rawCore);
                const cleanTargetNoApos = cleanTargetWithApos.replace(/'/g, '');
                let bestScore = 0;
                let matchedIndices = [];

                // 1. Kiểm tra từ rút gọn khớp với dạng viết đủ 2 từ (vd: "I'm" <-> "I am", "don't" <-> "do not")
                const expandedParts = CONTRACTION_EXPANSION_MAP[cleanTargetWithApos];
                if (Array.isArray(expandedParts) && expandedParts.length === 2) {
                    for (let i = 0; i < spokenNormWords.length - 1; i++) {
                        if (usedIndices.has(i) || usedIndices.has(i + 1)) continue;
                        if (spokenNormWords[i] === expandedParts[0] && spokenNormWords[i + 1] === expandedParts[1]) {
                            bestScore = 100;
                            matchedIndices = [i, i + 1];
                            break;
                        }
                    }
                }

                // 2. Nếu chưa khớp cụm 2 từ -> so từng từ đơn (đã bỏ dấu nháy để "i'm" khớp 100% với "im")
                if (bestScore < 100) {
                    const nameAliases = SPEECH_PROPER_NAME_ALIASES[cleanTargetNoApos] || [];
                    const isLikelyProperName = tokenIdx > 0 && /^[A-ZÀ-Ỹ][a-zà-ỹ]+/.test(rawCore) && cleanTargetNoApos !== 'i';

                    spokenNormWords.forEach((sw, idx) => {
                        if (usedIndices.has(idx)) return;
                        let sim = calcWordSimilarity(cleanTargetNoApos, sw);

                        // Khớp tên riêng theo bảng biến thể phát âm STT
                        if (nameAliases.includes(sw)) {
                            sim = Math.max(sim, 95);
                        } else if (isLikelyProperName && sw.startsWith(cleanTargetNoApos.slice(0, Math.min(2, cleanTargetNoApos.length))) && Math.abs(sw.length - cleanTargetNoApos.length) <= 2) {
                            sim = Math.max(sim, 85);
                        }

                        if (sim > bestScore) {
                            bestScore = sim;
                            matchedIndices = [idx];
                        }
                    });
                }

                if (bestScore >= 60 && matchedIndices.length > 0) {
                    matchedIndices.forEach(idx => usedIndices.add(idx));
                } else if (bestScore < 50) {
                    bestScore = 0;
                }

                totalScoreSum += bestScore;

                let boxStyle = "bg-emerald-50 border-emerald-200 text-emerald-800";
                let pctColor = "text-emerald-600";
                if (bestScore < 50) {
                    boxStyle = "bg-rose-50 border-rose-200 text-rose-700";
                    pctColor = "text-rose-500";
                } else if (bestScore < 80) {
                    boxStyle = "bg-amber-50 border-amber-200 text-amber-800";
                    pctColor = "text-amber-600";
                }

                return `
                    <div class="text-center">
                        <div class="px-3 py-1.5 rounded-xl border font-extrabold text-xs sm:text-sm ${boxStyle}">
                            ${rawCore || cleanTargetWithApos}
                        </div>
                        <div class="text-[10px] font-extrabold ${pctColor} mt-1">${bestScore}%</div>
                    </div>
                `;
            }).join('');

            document.getElementById('speech-word-scores').innerHTML = cardsHTML;

            const overallPercent = targetTokens.length > 0 ? Math.round(totalScoreSum / targetTokens.length) : 0;
            const totalPctEl = document.getElementById('speech-total-percent');
            const totalBarEl = document.getElementById('speech-total-bar');

            totalPctEl.innerText = `${overallPercent}%`;
            totalBarEl.style.width = `${overallPercent}%`;
            totalPctEl.className = overallPercent >= 80
                ? "text-2xl sm:text-3xl font-extrabold text-emerald-600"
                : overallPercent >= 50
                    ? "text-2xl sm:text-3xl font-extrabold text-amber-500"
                    : "text-2xl sm:text-3xl font-extrabold text-rose-600";

            if (overallPercent >= 80 && typeof awardSpeakingPracticeXP === 'function') {
                const activeQ = (typeof getActiveQuestionObject === 'function') ? getActiveQuestionObject() : null;
                awardSpeakingPracticeXP(activeQ, overallPercent);
            }
        }