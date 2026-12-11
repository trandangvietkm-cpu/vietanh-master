/**
 * DỮ LIỆU NGÔN NGỮ CHUẨN HÓA DẠNG TỪ (js/lemma_data.js)
 * Tách độc lập hoàn toàn (thuần dữ liệu) để tái sử dụng nguyên vẹn khi chuyển sang Next.js.
 * Gồm:
 *  - IRREGULAR_VERBS: ~180 biến thể động từ bất quy tắc phổ biến kèm IPA đổi âm (meant -> mean, bought -> buy...)
 *  - IRREGULAR_NOUNS: Danh từ số nhiều bất quy tắc (children -> child, women -> woman...)
 *  - IRREGULAR_ADJECTIVES: Tính từ so sánh bất quy tắc (better -> good, worse -> bad...)
 *  - PLURAL_ALWAYS: Danh từ luôn ở dạng số nhiều / gốc có -s — TUYỆT ĐỐI không cắt -s (clothes, scissors, news...)
 *  - MEANING_SHIFT_PLURALS: Danh từ số nhiều đổi nghĩa so với số ít (glasses, goods, customs...)
 *  - LEXICALIZED_STANDALONE: Dạng chia đã tách nghĩa độc lập (building, meeting, excited, left...)
 *  - PROPER_NOUNS: Danh từ riêng / viết tắt hợp lệ giữ chữ hoa (Vietnamese, Monday, TV...)
 */
(function (global) {
    if (global.VA_LEMMA_DATA) return;

    global.VA_LEMMA_DATA = {
        IRREGULAR_VERBS: {
    "was": {
        "lemma": "be",
        "v1": "be",
        "v2": "was",
        "v3": "been",
        "formType": "irregular_v2",
        "ipa": "/wʌz/",
        "hasLexicalizedSense": false
    },
    "been": {
        "lemma": "be",
        "v1": "be",
        "v2": "was",
        "v3": "been",
        "formType": "irregular_v3",
        "ipa": "/bɪn/",
        "hasLexicalizedSense": false
    },
    "were": {
        "lemma": "be",
        "v1": "be",
        "v2": "were",
        "v3": "been",
        "formType": "irregular_v2",
        "ipa": "/wɜːr/",
        "hasLexicalizedSense": false
    },
    "am": {
        "lemma": "be",
        "v1": "be",
        "v2": "am",
        "v3": "been",
        "formType": "irregular_present",
        "ipa": "/æm/",
        "hasLexicalizedSense": false
    },
    "is": {
        "lemma": "be",
        "v1": "be",
        "v2": "is",
        "v3": "been",
        "formType": "irregular_present",
        "ipa": "/ɪz/",
        "hasLexicalizedSense": false
    },
    "are": {
        "lemma": "be",
        "v1": "be",
        "v2": "are",
        "v3": "been",
        "formType": "irregular_present",
        "ipa": "/ɑːr/",
        "hasLexicalizedSense": false
    },
    "had": {
        "lemma": "have",
        "v1": "have",
        "v2": "had",
        "v3": "had",
        "formType": "irregular_v2_v3",
        "ipa": "/hæd/",
        "hasLexicalizedSense": false
    },
    "has": {
        "lemma": "have",
        "v1": "have",
        "v2": "has",
        "v3": "had",
        "formType": "irregular_present",
        "ipa": "/hæz/",
        "hasLexicalizedSense": false
    },
    "did": {
        "lemma": "do",
        "v1": "do",
        "v2": "did",
        "v3": "done",
        "formType": "irregular_v2",
        "ipa": "/dɪd/",
        "hasLexicalizedSense": false
    },
    "done": {
        "lemma": "do",
        "v1": "do",
        "v2": "did",
        "v3": "done",
        "formType": "irregular_v3",
        "ipa": "/dʌn/",
        "hasLexicalizedSense": false
    },
    "does": {
        "lemma": "do",
        "v1": "do",
        "v2": "does",
        "v3": "done",
        "formType": "irregular_present",
        "ipa": "/dʌz/",
        "hasLexicalizedSense": false
    },
    "went": {
        "lemma": "go",
        "v1": "go",
        "v2": "went",
        "v3": "gone",
        "formType": "irregular_v2",
        "ipa": "/went/",
        "hasLexicalizedSense": false
    },
    "gone": {
        "lemma": "go",
        "v1": "go",
        "v2": "went",
        "v3": "gone",
        "formType": "irregular_v3",
        "ipa": "/ɡɔːn/",
        "hasLexicalizedSense": false
    },
    "goes": {
        "lemma": "go",
        "v1": "go",
        "v2": "goes",
        "v3": "gone",
        "formType": "irregular_present",
        "ipa": "/ɡoʊz/",
        "hasLexicalizedSense": false
    },
    "meant": {
        "lemma": "mean",
        "v1": "mean",
        "v2": "meant",
        "v3": "meant",
        "formType": "irregular_v2_v3",
        "ipa": "/mɛnt/",
        "hasLexicalizedSense": true
    },
    "said": {
        "lemma": "say",
        "v1": "say",
        "v2": "said",
        "v3": "said",
        "formType": "irregular_v2_v3",
        "ipa": "/sɛd/",
        "hasLexicalizedSense": false
    },
    "made": {
        "lemma": "make",
        "v1": "make",
        "v2": "made",
        "v3": "made",
        "formType": "irregular_v2_v3",
        "ipa": "/meɪd/",
        "hasLexicalizedSense": false
    },
    "took": {
        "lemma": "take",
        "v1": "take",
        "v2": "took",
        "v3": "taken",
        "formType": "irregular_v2",
        "ipa": "/tʊk/",
        "hasLexicalizedSense": false
    },
    "taken": {
        "lemma": "take",
        "v1": "take",
        "v2": "took",
        "v3": "taken",
        "formType": "irregular_v3",
        "ipa": "/ˈteɪkən/",
        "hasLexicalizedSense": false
    },
    "came": {
        "lemma": "come",
        "v1": "come",
        "v2": "came",
        "v3": "come",
        "formType": "irregular_v2",
        "ipa": "/keɪm/",
        "hasLexicalizedSense": false
    },
    "saw": {
        "lemma": "see",
        "v1": "see",
        "v2": "saw",
        "v3": "seen",
        "formType": "irregular_v2",
        "ipa": "/sɔː/",
        "hasLexicalizedSense": false
    },
    "seen": {
        "lemma": "see",
        "v1": "see",
        "v2": "saw",
        "v3": "seen",
        "formType": "irregular_v3",
        "ipa": "/siːn/",
        "hasLexicalizedSense": false
    },
    "knew": {
        "lemma": "know",
        "v1": "know",
        "v2": "knew",
        "v3": "known",
        "formType": "irregular_v2",
        "ipa": "/nuː/",
        "hasLexicalizedSense": false
    },
    "known": {
        "lemma": "know",
        "v1": "know",
        "v2": "knew",
        "v3": "known",
        "formType": "irregular_v3",
        "ipa": "/noʊn/",
        "hasLexicalizedSense": true
    },
    "got": {
        "lemma": "get",
        "v1": "get",
        "v2": "got",
        "v3": "gotten",
        "formType": "irregular_v2",
        "ipa": "/ɡɑːt/",
        "hasLexicalizedSense": false
    },
    "gotten": {
        "lemma": "get",
        "v1": "get",
        "v2": "got",
        "v3": "gotten",
        "formType": "irregular_v3",
        "ipa": "/ˈɡɑːtn/",
        "hasLexicalizedSense": false
    },
    "gave": {
        "lemma": "give",
        "v1": "give",
        "v2": "gave",
        "v3": "given",
        "formType": "irregular_v2",
        "ipa": "/ɡeɪv/",
        "hasLexicalizedSense": false
    },
    "given": {
        "lemma": "give",
        "v1": "give",
        "v2": "gave",
        "v3": "given",
        "formType": "irregular_v3",
        "ipa": "/ˈɡɪvn/",
        "hasLexicalizedSense": true
    },
    "found": {
        "lemma": "find",
        "v1": "find",
        "v2": "found",
        "v3": "found",
        "formType": "irregular_v2_v3",
        "ipa": "/faʊnd/",
        "hasLexicalizedSense": false
    },
    "thought": {
        "lemma": "think",
        "v1": "think",
        "v2": "thought",
        "v3": "thought",
        "formType": "irregular_v2_v3",
        "ipa": "/θɔːt/",
        "hasLexicalizedSense": true
    },
    "told": {
        "lemma": "tell",
        "v1": "tell",
        "v2": "told",
        "v3": "told",
        "formType": "irregular_v2_v3",
        "ipa": "/toʊld/",
        "hasLexicalizedSense": false
    },
    "became": {
        "lemma": "become",
        "v1": "become",
        "v2": "became",
        "v3": "become",
        "formType": "irregular_v2",
        "ipa": "/bɪˈkeɪm/",
        "hasLexicalizedSense": false
    },
    "showed": {
        "lemma": "show",
        "v1": "show",
        "v2": "showed",
        "v3": "shown",
        "formType": "irregular_v2",
        "ipa": "/ʃoʊd/",
        "hasLexicalizedSense": false
    },
    "shown": {
        "lemma": "show",
        "v1": "show",
        "v2": "showed",
        "v3": "shown",
        "formType": "irregular_v3",
        "ipa": "/ʃoʊn/",
        "hasLexicalizedSense": false
    },
    "left": {
        "lemma": "leave",
        "v1": "leave",
        "v2": "left",
        "v3": "left",
        "formType": "irregular_v2_v3",
        "ipa": "/left/",
        "hasLexicalizedSense": true
    },
    "felt": {
        "lemma": "feel",
        "v1": "feel",
        "v2": "felt",
        "v3": "felt",
        "formType": "irregular_v2_v3",
        "ipa": "/felt/",
        "hasLexicalizedSense": false
    },
    "brought": {
        "lemma": "bring",
        "v1": "bring",
        "v2": "brought",
        "v3": "brought",
        "formType": "irregular_v2_v3",
        "ipa": "/brɔːt/",
        "hasLexicalizedSense": false
    },
    "began": {
        "lemma": "begin",
        "v1": "begin",
        "v2": "began",
        "v3": "begun",
        "formType": "irregular_v2",
        "ipa": "/bɪˈɡæn/",
        "hasLexicalizedSense": false
    },
    "begun": {
        "lemma": "begin",
        "v1": "begin",
        "v2": "began",
        "v3": "begun",
        "formType": "irregular_v3",
        "ipa": "/bɪˈɡʌn/",
        "hasLexicalizedSense": false
    },
    "kept": {
        "lemma": "keep",
        "v1": "keep",
        "v2": "kept",
        "v3": "kept",
        "formType": "irregular_v2_v3",
        "ipa": "/kept/",
        "hasLexicalizedSense": false
    },
    "held": {
        "lemma": "hold",
        "v1": "hold",
        "v2": "held",
        "v3": "held",
        "formType": "irregular_v2_v3",
        "ipa": "/held/",
        "hasLexicalizedSense": false
    },
    "wrote": {
        "lemma": "write",
        "v1": "write",
        "v2": "wrote",
        "v3": "written",
        "formType": "irregular_v2",
        "ipa": "/roʊt/",
        "hasLexicalizedSense": false
    },
    "written": {
        "lemma": "write",
        "v1": "write",
        "v2": "wrote",
        "v3": "written",
        "formType": "irregular_v3",
        "ipa": "/ˈrɪtn/",
        "hasLexicalizedSense": true
    },
    "stood": {
        "lemma": "stand",
        "v1": "stand",
        "v2": "stood",
        "v3": "stood",
        "formType": "irregular_v2_v3",
        "ipa": "/stʊd/",
        "hasLexicalizedSense": false
    },
    "heard": {
        "lemma": "hear",
        "v1": "hear",
        "v2": "heard",
        "v3": "heard",
        "formType": "irregular_v2_v3",
        "ipa": "/hɜːrd/",
        "hasLexicalizedSense": false
    },
    "met": {
        "lemma": "meet",
        "v1": "meet",
        "v2": "met",
        "v3": "met",
        "formType": "irregular_v2_v3",
        "ipa": "/met/",
        "hasLexicalizedSense": false
    },
    "ran": {
        "lemma": "run",
        "v1": "run",
        "v2": "ran",
        "v3": "run",
        "formType": "irregular_v2",
        "ipa": "/ræn/",
        "hasLexicalizedSense": false
    },
    "paid": {
        "lemma": "pay",
        "v1": "pay",
        "v2": "paid",
        "v3": "paid",
        "formType": "irregular_v2_v3",
        "ipa": "/peɪd/",
        "hasLexicalizedSense": true
    },
    "sat": {
        "lemma": "sit",
        "v1": "sit",
        "v2": "sat",
        "v3": "sat",
        "formType": "irregular_v2_v3",
        "ipa": "/sæt/",
        "hasLexicalizedSense": false
    },
    "spoke": {
        "lemma": "speak",
        "v1": "speak",
        "v2": "spoke",
        "v3": "spoken",
        "formType": "irregular_v2",
        "ipa": "/spoʊk/",
        "hasLexicalizedSense": false
    },
    "spoken": {
        "lemma": "speak",
        "v1": "speak",
        "v2": "spoke",
        "v3": "spoken",
        "formType": "irregular_v3",
        "ipa": "/ˈspoʊkən/",
        "hasLexicalizedSense": true
    },
    "lay": {
        "lemma": "lie",
        "v1": "lie",
        "v2": "lay",
        "v3": "lain",
        "formType": "irregular_v2",
        "ipa": "/leɪ/",
        "hasLexicalizedSense": true,
        "keepStandaloneEvenAsVerb": true
    }, 
    "lain": {
        "lemma": "lie",
        "v1": "lie",
        "v2": "lay",
        "v3": "lain",
        "formType": "irregular_v3",
        "ipa": "/leɪn/",
        "hasLexicalizedSense": false
    },
    "led": {
        "lemma": "lead",
        "v1": "lead",
        "v2": "led",
        "v3": "led",
        "formType": "irregular_v2_v3",
        "ipa": "/led/",
        "hasLexicalizedSense": false
    },
    "grew": {
        "lemma": "grow",
        "v1": "grow",
        "v2": "grew",
        "v3": "grown",
        "formType": "irregular_v2",
        "ipa": "/ɡruː/",
        "hasLexicalizedSense": false
    },
    "grown": {
        "lemma": "grow",
        "v1": "grow",
        "v2": "grew",
        "v3": "grown",
        "formType": "irregular_v3",
        "ipa": "/ɡroʊn/",
        "hasLexicalizedSense": true
    },
    "lost": {
        "lemma": "lose",
        "v1": "lose",
        "v2": "lost",
        "v3": "lost",
        "formType": "irregular_v2_v3",
        "ipa": "/lɔːst/",
        "hasLexicalizedSense": true
    },
    "fell": {
        "lemma": "fall",
        "v1": "fall",
        "v2": "fell",
        "v3": "fallen",
        "formType": "irregular_v2",
        "ipa": "/fel/",
        "hasLexicalizedSense": false
    },
    "fallen": {
        "lemma": "fall",
        "v1": "fall",
        "v2": "fell",
        "v3": "fallen",
        "formType": "irregular_v3",
        "ipa": "/ˈfɔːlən/",
        "hasLexicalizedSense": true
    },
    "sent": {
        "lemma": "send",
        "v1": "send",
        "v2": "sent",
        "v3": "sent",
        "formType": "irregular_v2_v3",
        "ipa": "/sent/",
        "hasLexicalizedSense": false
    },
    "built": {
        "lemma": "build",
        "v1": "build",
        "v2": "built",
        "v3": "built",
        "formType": "irregular_v2_v3",
        "ipa": "/bɪlt/",
        "hasLexicalizedSense": false
    },
    "understood": {
        "lemma": "understand",
        "v1": "understand",
        "v2": "understood",
        "v3": "understood",
        "formType": "irregular_v2_v3",
        "ipa": "/ˌʌndərˈstʊd/",
        "hasLexicalizedSense": false
    },
    "drew": {
        "lemma": "draw",
        "v1": "draw",
        "v2": "drew",
        "v3": "drawn",
        "formType": "irregular_v2",
        "ipa": "/druː/",
        "hasLexicalizedSense": false
    },
    "drawn": {
        "lemma": "draw",
        "v1": "draw",
        "v2": "drew",
        "v3": "drawn",
        "formType": "irregular_v3",
        "ipa": "/drɔːn/",
        "hasLexicalizedSense": false
    },
    "broke": {
        "lemma": "break",
        "v1": "break",
        "v2": "broke",
        "v3": "broken",
        "formType": "irregular_v2",
        "ipa": "/broʊk/",
        "hasLexicalizedSense": false
    },
    "broken": {
        "lemma": "break",
        "v1": "break",
        "v2": "broke",
        "v3": "broken",
        "formType": "irregular_v3",
        "ipa": "/ˈbroʊkən/",
        "hasLexicalizedSense": true
    },
    "spent": {
        "lemma": "spend",
        "v1": "spend",
        "v2": "spent",
        "v3": "spent",
        "formType": "irregular_v2_v3",
        "ipa": "/spent/",
        "hasLexicalizedSense": false
    },
    "rose": {
        "lemma": "rise",
        "v1": "rise",
        "v2": "rose",
        "v3": "risen",
        "formType": "irregular_v2",
        "ipa": "/roʊz/",
        "hasLexicalizedSense": false
    },
    "risen": {
        "lemma": "rise",
        "v1": "rise",
        "v2": "rose",
        "v3": "risen",
        "formType": "irregular_v3",
        "ipa": "/ˈrɪzn/",
        "hasLexicalizedSense": false
    },
    "drove": {
        "lemma": "drive",
        "v1": "drive",
        "v2": "drove",
        "v3": "driven",
        "formType": "irregular_v2",
        "ipa": "/droʊv/",
        "hasLexicalizedSense": false
    },
    "driven": {
        "lemma": "drive",
        "v1": "drive",
        "v2": "drove",
        "v3": "driven",
        "formType": "irregular_v3",
        "ipa": "/ˈdrɪvn/",
        "hasLexicalizedSense": true
    },
    "bought": {
        "lemma": "buy",
        "v1": "buy",
        "v2": "bought",
        "v3": "bought",
        "formType": "irregular_v2_v3",
        "ipa": "/bɔːt/",
        "hasLexicalizedSense": false
    },
    "wore": {
        "lemma": "wear",
        "v1": "wear",
        "v2": "wore",
        "v3": "worn",
        "formType": "irregular_v2",
        "ipa": "/wɔːr/",
        "hasLexicalizedSense": false
    },
    "worn": {
        "lemma": "wear",
        "v1": "wear",
        "v2": "wore",
        "v3": "worn",
        "formType": "irregular_v3",
        "ipa": "/wɔːrn/",
        "hasLexicalizedSense": true
    },
    "chose": {
        "lemma": "choose",
        "v1": "choose",
        "v2": "chose",
        "v3": "chosen",
        "formType": "irregular_v2",
        "ipa": "/tʃoʊz/",
        "hasLexicalizedSense": false
    },
    "chosen": {
        "lemma": "choose",
        "v1": "choose",
        "v2": "chose",
        "v3": "chosen",
        "formType": "irregular_v3",
        "ipa": "/ˈtʃoʊzn/",
        "hasLexicalizedSense": false
    },
    "ate": {
        "lemma": "eat",
        "v1": "eat",
        "v2": "ate",
        "v3": "eaten",
        "formType": "irregular_v2",
        "ipa": "/eɪt/",
        "hasLexicalizedSense": false
    },
    "eaten": {
        "lemma": "eat",
        "v1": "eat",
        "v2": "ate",
        "v3": "eaten",
        "formType": "irregular_v3",
        "ipa": "/ˈiːtn/",
        "hasLexicalizedSense": false
    },
    "drank": {
        "lemma": "drink",
        "v1": "drink",
        "v2": "drank",
        "v3": "drunk",
        "formType": "irregular_v2",
        "ipa": "/dræŋk/",
        "hasLexicalizedSense": false
    },
    "drunk": {
        "lemma": "drink",
        "v1": "drink",
        "v2": "drank",
        "v3": "drunk",
        "formType": "irregular_v3",
        "ipa": "/drʌŋk/",
        "hasLexicalizedSense": true
    },
    "taught": {
        "lemma": "teach",
        "v1": "teach",
        "v2": "taught",
        "v3": "taught",
        "formType": "irregular_v2_v3",
        "ipa": "/tɔːt/",
        "hasLexicalizedSense": false
    },
    "caught": {
        "lemma": "catch",
        "v1": "catch",
        "v2": "caught",
        "v3": "caught",
        "formType": "irregular_v2_v3",
        "ipa": "/kɔːt/",
        "hasLexicalizedSense": false
    },
    "slept": {
        "lemma": "sleep",
        "v1": "sleep",
        "v2": "slept",
        "v3": "slept",
        "formType": "irregular_v2_v3",
        "ipa": "/slept/",
        "hasLexicalizedSense": false
    },
    "won": {
        "lemma": "win",
        "v1": "win",
        "v2": "won",
        "v3": "won",
        "formType": "irregular_v2_v3",
        "ipa": "/wʌn/",
        "hasLexicalizedSense": false
    },
    "sold": {
        "lemma": "sell",
        "v1": "sell",
        "v2": "sold",
        "v3": "sold",
        "formType": "irregular_v2_v3",
        "ipa": "/soʊld/",
        "hasLexicalizedSense": false
    },
    "fought": {
        "lemma": "fight",
        "v1": "fight",
        "v2": "fought",
        "v3": "fought",
        "formType": "irregular_v2_v3",
        "ipa": "/fɔːt/",
        "hasLexicalizedSense": false
    },
    "threw": {
        "lemma": "throw",
        "v1": "throw",
        "v2": "threw",
        "v3": "thrown",
        "formType": "irregular_v2",
        "ipa": "/θruː/",
        "hasLexicalizedSense": false
    },
    "thrown": {
        "lemma": "throw",
        "v1": "throw",
        "v2": "threw",
        "v3": "thrown",
        "formType": "irregular_v3",
        "ipa": "/θroʊn/",
        "hasLexicalizedSense": false
    },
    "flew": {
        "lemma": "fly",
        "v1": "fly",
        "v2": "flew",
        "v3": "flown",
        "formType": "irregular_v2",
        "ipa": "/fluː/",
        "hasLexicalizedSense": false
    },
    "flown": {
        "lemma": "fly",
        "v1": "fly",
        "v2": "flew",
        "v3": "flown",
        "formType": "irregular_v3",
        "ipa": "/floʊn/",
        "hasLexicalizedSense": false
    },
    "forgot": {
        "lemma": "forget",
        "v1": "forget",
        "v2": "forgot",
        "v3": "forgotten",
        "formType": "irregular_v2",
        "ipa": "/fərˈɡɑːt/",
        "hasLexicalizedSense": false
    },
    "forgotten": {
        "lemma": "forget",
        "v1": "forget",
        "v2": "forgot",
        "v3": "forgotten",
        "formType": "irregular_v3",
        "ipa": "/fərˈɡɑːtn/",
        "hasLexicalizedSense": true
    },
    "forgave": {
        "lemma": "forgive",
        "v1": "forgive",
        "v2": "forgave",
        "v3": "forgiven",
        "formType": "irregular_v2",
        "ipa": "/fərˈɡeɪv/",
        "hasLexicalizedSense": false
    },
    "forgiven": {
        "lemma": "forgive",
        "v1": "forgive",
        "v2": "forgave",
        "v3": "forgiven",
        "formType": "irregular_v3",
        "ipa": "/fərˈɡɪvn/",
        "hasLexicalizedSense": false
    },
    "froze": {
        "lemma": "freeze",
        "v1": "freeze",
        "v2": "froze",
        "v3": "frozen",
        "formType": "irregular_v2",
        "ipa": "/froʊz/",
        "hasLexicalizedSense": false
    },
    "frozen": {
        "lemma": "freeze",
        "v1": "freeze",
        "v2": "froze",
        "v3": "frozen",
        "formType": "irregular_v3",
        "ipa": "/ˈfroʊzn/",
        "hasLexicalizedSense": true
    },
    "hid": {
        "lemma": "hide",
        "v1": "hide",
        "v2": "hid",
        "v3": "hidden",
        "formType": "irregular_v2",
        "ipa": "/hɪd/",
        "hasLexicalizedSense": false
    },
    "hidden": {
        "lemma": "hide",
        "v1": "hide",
        "v2": "hid",
        "v3": "hidden",
        "formType": "irregular_v3",
        "ipa": "/ˈhɪdn/",
        "hasLexicalizedSense": true
    },
    "rode": {
        "lemma": "ride",
        "v1": "ride",
        "v2": "rode",
        "v3": "ridden",
        "formType": "irregular_v2",
        "ipa": "/roʊd/",
        "hasLexicalizedSense": false
    },
    "ridden": {
        "lemma": "ride",
        "v1": "ride",
        "v2": "rode",
        "v3": "ridden",
        "formType": "irregular_v3",
        "ipa": "/ˈrɪdn/",
        "hasLexicalizedSense": false
    },
    "rang": {
        "lemma": "ring",
        "v1": "ring",
        "v2": "rang",
        "v3": "rung",
        "formType": "irregular_v2",
        "ipa": "/ræŋ/",
        "hasLexicalizedSense": false
    },
    "rung": {
        "lemma": "ring",
        "v1": "ring",
        "v2": "rang",
        "v3": "rung",
        "formType": "irregular_v3",
        "ipa": "/rʌŋ/",
        "hasLexicalizedSense": false
    },
    "sang": {
        "lemma": "sing",
        "v1": "sing",
        "v2": "sang",
        "v3": "sung",
        "formType": "irregular_v2",
        "ipa": "/sæŋ/",
        "hasLexicalizedSense": false
    },
    "sung": {
        "lemma": "sing",
        "v1": "sing",
        "v2": "sang",
        "v3": "sung",
        "formType": "irregular_v3",
        "ipa": "/sʌŋ/",
        "hasLexicalizedSense": false
    },
    "sank": {
        "lemma": "sink",
        "v1": "sink",
        "v2": "sank",
        "v3": "sunk",
        "formType": "irregular_v2",
        "ipa": "/sæŋk/",
        "hasLexicalizedSense": false
    },
    "sunk": {
        "lemma": "sink",
        "v1": "sink",
        "v2": "sank",
        "v3": "sunk",
        "formType": "irregular_v3",
        "ipa": "/sʌŋk/",
        "hasLexicalizedSense": false
    },
    "swam": {
        "lemma": "swim",
        "v1": "swim",
        "v2": "swam",
        "v3": "swum",
        "formType": "irregular_v2",
        "ipa": "/swæm/",
        "hasLexicalizedSense": false
    },
    "swum": {
        "lemma": "swim",
        "v1": "swim",
        "v2": "swam",
        "v3": "swum",
        "formType": "irregular_v3",
        "ipa": "/swʌm/",
        "hasLexicalizedSense": false
    },
    "woke": {
        "lemma": "wake",
        "v1": "wake",
        "v2": "woke",
        "v3": "woken",
        "formType": "irregular_v2",
        "ipa": "/woʊk/",
        "hasLexicalizedSense": false
    },
    "woken": {
        "lemma": "wake",
        "v1": "wake",
        "v2": "woke",
        "v3": "woken",
        "formType": "irregular_v3",
        "ipa": "/ˈwoʊkən/",
        "hasLexicalizedSense": false
    },
    "stole": {
        "lemma": "steal",
        "v1": "steal",
        "v2": "stole",
        "v3": "stolen",
        "formType": "irregular_v2",
        "ipa": "/stoʊl/",
        "hasLexicalizedSense": false
    },
    "stolen": {
        "lemma": "steal",
        "v1": "steal",
        "v2": "stole",
        "v3": "stolen",
        "formType": "irregular_v3",
        "ipa": "/ˈstoʊlən/",
        "hasLexicalizedSense": true
    },
    "shook": {
        "lemma": "shake",
        "v1": "shake",
        "v2": "shook",
        "v3": "shaken",
        "formType": "irregular_v2",
        "ipa": "/ʃʊk/",
        "hasLexicalizedSense": false
    },
    "shaken": {
        "lemma": "shake",
        "v1": "shake",
        "v2": "shook",
        "v3": "shaken",
        "formType": "irregular_v3",
        "ipa": "/ˈʃeɪkən/",
        "hasLexicalizedSense": false
    },
    "shone": {
        "lemma": "shine",
        "v1": "shine",
        "v2": "shone",
        "v3": "shone",
        "formType": "irregular_v2_v3",
        "ipa": "/ʃoʊn/",
        "hasLexicalizedSense": false
    },
    "shot": {
        "lemma": "shoot",
        "v1": "shoot",
        "v2": "shot",
        "v3": "shot",
        "formType": "irregular_v2_v3",
        "ipa": "/ʃɑːt/",
        "hasLexicalizedSense": false
    },
    "stuck": {
        "lemma": "stick",
        "v1": "stick",
        "v2": "stuck",
        "v3": "stuck",
        "formType": "irregular_v2_v3",
        "ipa": "/stʌk/",
        "hasLexicalizedSense": true
    },
    "swept": {
        "lemma": "sweep",
        "v1": "sweep",
        "v2": "swept",
        "v3": "swept",
        "formType": "irregular_v2_v3",
        "ipa": "/swept/",
        "hasLexicalizedSense": false
    },
    "tore": {
        "lemma": "tear",
        "v1": "tear",
        "v2": "tore",
        "v3": "torn",
        "formType": "irregular_v2",
        "ipa": "/tɔːr/",
        "hasLexicalizedSense": false
    },
    "torn": {
        "lemma": "tear",
        "v1": "tear",
        "v2": "tore",
        "v3": "torn",
        "formType": "irregular_v3",
        "ipa": "/tɔːrn/",
        "hasLexicalizedSense": true
    },
    "bit": {
        "lemma": "bite",
        "v1": "bite",
        "v2": "bit",
        "v3": "bitten",
        "formType": "irregular_v2",
        "ipa": "/bɪt/",
        "hasLexicalizedSense": false
    },
    "bitten": {
        "lemma": "bite",
        "v1": "bite",
        "v2": "bit",
        "v3": "bitten",
        "formType": "irregular_v3",
        "ipa": "/ˈbɪtn/",
        "hasLexicalizedSense": false
    },
    "blew": {
        "lemma": "blow",
        "v1": "blow",
        "v2": "blew",
        "v3": "blown",
        "formType": "irregular_v2",
        "ipa": "/bluː/",
        "hasLexicalizedSense": false
    },
    "blown": {
        "lemma": "blow",
        "v1": "blow",
        "v2": "blew",
        "v3": "blown",
        "formType": "irregular_v3",
        "ipa": "/bloʊn/",
        "hasLexicalizedSense": false
    },
    "fed": {
        "lemma": "feed",
        "v1": "feed",
        "v2": "fed",
        "v3": "fed",
        "formType": "irregular_v2_v3",
        "ipa": "/fed/",
        "hasLexicalizedSense": false
    },
    "fled": {
        "lemma": "flee",
        "v1": "flee",
        "v2": "fled",
        "v3": "fled",
        "formType": "irregular_v2_v3",
        "ipa": "/fled/",
        "hasLexicalizedSense": false
    },
    "hung": {
        "lemma": "hang",
        "v1": "hang",
        "v2": "hung",
        "v3": "hung",
        "formType": "irregular_v2_v3",
        "ipa": "/hʌŋ/",
        "hasLexicalizedSense": false
    },
    "lent": {
        "lemma": "lend",
        "v1": "lend",
        "v2": "lent",
        "v3": "lent",
        "formType": "irregular_v2_v3",
        "ipa": "/lent/",
        "hasLexicalizedSense": false
    },
    "lit": {
        "lemma": "light",
        "v1": "light",
        "v2": "lit",
        "v3": "lit",
        "formType": "irregular_v2_v3",
        "ipa": "/lɪt/",
        "hasLexicalizedSense": true
    },
    "laid": {
        "lemma": "lay",
        "v1": "lay",
        "v2": "laid",
        "v3": "laid",
        "formType": "irregular_v2_v3",
        "ipa": "/leɪd/",
        "hasLexicalizedSense": false
    },
    "bent": {
        "lemma": "bend",
        "v1": "bend",
        "v2": "bent",
        "v3": "bent",
        "formType": "irregular_v2_v3",
        "ipa": "/bent/",
        "hasLexicalizedSense": true
    },
    "bound": {
        "lemma": "bind",
        "v1": "bind",
        "v2": "bound",
        "v3": "bound",
        "formType": "irregular_v2_v3",
        "ipa": "/baʊnd/",
        "hasLexicalizedSense": true
    },
    "bled": {
        "lemma": "bleed",
        "v1": "bleed",
        "v2": "bled",
        "v3": "bled",
        "formType": "irregular_v2_v3",
        "ipa": "/bled/",
        "hasLexicalizedSense": false
    },
    "bred": {
        "lemma": "breed",
        "v1": "breed",
        "v2": "bred",
        "v3": "bred",
        "formType": "irregular_v2_v3",
        "ipa": "/bred/",
        "hasLexicalizedSense": false
    },
    "burnt": {
        "lemma": "burn",
        "v1": "burn",
        "v2": "burnt",
        "v3": "burnt",
        "formType": "irregular_v2_v3",
        "ipa": "/bɜːrnt/",
        "hasLexicalizedSense": true
    },
    "dealt": {
        "lemma": "deal",
        "v1": "deal",
        "v2": "dealt",
        "v3": "dealt",
        "formType": "irregular_v2_v3",
        "ipa": "/delt/",
        "hasLexicalizedSense": false
    },
    "dug": {
        "lemma": "dig",
        "v1": "dig",
        "v2": "dug",
        "v3": "dug",
        "formType": "irregular_v2_v3",
        "ipa": "/dʌɡ/",
        "hasLexicalizedSense": false
    },
    "dreamt": {
        "lemma": "dream",
        "v1": "dream",
        "v2": "dreamt",
        "v3": "dreamt",
        "formType": "irregular_v2_v3",
        "ipa": "/dremt/",
        "hasLexicalizedSense": false
    },
    "forbade": {
        "lemma": "forbid",
        "v1": "forbid",
        "v2": "forbade",
        "v3": "forbidden",
        "formType": "irregular_v2",
        "ipa": "/fərˈbæd/",
        "hasLexicalizedSense": false
    },
    "forbidden": {
        "lemma": "forbid",
        "v1": "forbid",
        "v2": "forbade",
        "v3": "forbidden",
        "formType": "irregular_v3",
        "ipa": "/fərˈbɪdn/",
        "hasLexicalizedSense": true
    },
    "ground": {
        "lemma": "grind",
        "v1": "grind",
        "v2": "ground",
        "v3": "ground",
        "formType": "irregular_v2_v3",
        "ipa": "/ɡraʊnd/",
        "hasLexicalizedSense": true
    },
    "knelt": {
        "lemma": "kneel",
        "v1": "kneel",
        "v2": "knelt",
        "v3": "knelt",
        "formType": "irregular_v2_v3",
        "ipa": "/nelt/",
        "hasLexicalizedSense": false
    },
    "leapt": {
        "lemma": "leap",
        "v1": "leap",
        "v2": "leapt",
        "v3": "leapt",
        "formType": "irregular_v2_v3",
        "ipa": "/lept/",
        "hasLexicalizedSense": false
    },
    "learnt": {
        "lemma": "learn",
        "v1": "learn",
        "v2": "learnt",
        "v3": "learnt",
        "formType": "irregular_v2_v3",
        "ipa": "/lɜːrnt/",
        "hasLexicalizedSense": false
    },
    "misunderstood": {
        "lemma": "misunderstand",
        "v1": "misunderstand",
        "v2": "misunderstood",
        "v3": "misunderstood",
        "formType": "irregular_v2_v3",
        "ipa": "/ˌmɪsʌndərˈstʊd/",
        "hasLexicalizedSense": false
    },
    "overcame": {
        "lemma": "overcome",
        "v1": "overcome",
        "v2": "overcame",
        "v3": "overcome",
        "formType": "irregular_v2",
        "ipa": "/ˌoʊvərˈkeɪm/",
        "hasLexicalizedSense": false
    },
    "proved": {
        "lemma": "prove",
        "v1": "prove",
        "v2": "proved",
        "v3": "proven",
        "formType": "irregular_v2",
        "ipa": "/pruːvd/",
        "hasLexicalizedSense": false
    },
    "proven": {
        "lemma": "prove",
        "v1": "prove",
        "v2": "proved",
        "v3": "proven",
        "formType": "irregular_v3",
        "ipa": "/ˈpruːvn/",
        "hasLexicalizedSense": true
    },
    "sought": {
        "lemma": "seek",
        "v1": "seek",
        "v2": "sought",
        "v3": "sought",
        "formType": "irregular_v2_v3",
        "ipa": "/sɔːt/",
        "hasLexicalizedSense": false
    },
    "shrank": {
        "lemma": "shrink",
        "v1": "shrink",
        "v2": "shrank",
        "v3": "shrunk",
        "formType": "irregular_v2",
        "ipa": "/ʃræŋk/",
        "hasLexicalizedSense": false
    },
    "shrunk": {
        "lemma": "shrink",
        "v1": "shrink",
        "v2": "shrank",
        "v3": "shrunk",
        "formType": "irregular_v3",
        "ipa": "/ʃrʌŋk/",
        "hasLexicalizedSense": false
    },
    "slid": {
        "lemma": "slide",
        "v1": "slide",
        "v2": "slid",
        "v3": "slid",
        "formType": "irregular_v2_v3",
        "ipa": "/slɪd/",
        "hasLexicalizedSense": false
    },
    "smelt": {
        "lemma": "smell",
        "v1": "smell",
        "v2": "smelt",
        "v3": "smelt",
        "formType": "irregular_v2_v3",
        "ipa": "/smelt/",
        "hasLexicalizedSense": false
    },
    "spelt": {
        "lemma": "spell",
        "v1": "spell",
        "v2": "spelt",
        "v3": "spelt",
        "formType": "irregular_v2_v3",
        "ipa": "/spelt/",
        "hasLexicalizedSense": false
    },
    "spilt": {
        "lemma": "spill",
        "v1": "spill",
        "v2": "spilt",
        "v3": "spilt",
        "formType": "irregular_v2_v3",
        "ipa": "/spɪlt/",
        "hasLexicalizedSense": false
    },
    "spun": {
        "lemma": "spin",
        "v1": "spin",
        "v2": "spun",
        "v3": "spun",
        "formType": "irregular_v2_v3",
        "ipa": "/spʌn/",
        "hasLexicalizedSense": false
    },
    "spoilt": {
        "lemma": "spoil",
        "v1": "spoil",
        "v2": "spoilt",
        "v3": "spoilt",
        "formType": "irregular_v2_v3",
        "ipa": "/spɔɪlt/",
        "hasLexicalizedSense": true
    },
    "sprang": {
        "lemma": "spring",
        "v1": "spring",
        "v2": "sprang",
        "v3": "sprung",
        "formType": "irregular_v2",
        "ipa": "/spræŋ/",
        "hasLexicalizedSense": false
    },
    "sprung": {
        "lemma": "spring",
        "v1": "spring",
        "v2": "sprang",
        "v3": "sprung",
        "formType": "irregular_v3",
        "ipa": "/sprʌŋ/",
        "hasLexicalizedSense": false
    },
    "stung": {
        "lemma": "sting",
        "v1": "sting",
        "v2": "stung",
        "v3": "stung",
        "formType": "irregular_v2_v3",
        "ipa": "/stʌŋ/",
        "hasLexicalizedSense": false
    },
    "stank": {
        "lemma": "stink",
        "v1": "stink",
        "v2": "stank",
        "v3": "stunk",
        "formType": "irregular_v2",
        "ipa": "/stæŋk/",
        "hasLexicalizedSense": false
    },
    "stunk": {
        "lemma": "stink",
        "v1": "stink",
        "v2": "stank",
        "v3": "stunk",
        "formType": "irregular_v3",
        "ipa": "/stʌŋk/",
        "hasLexicalizedSense": false
    },
    "struck": {
        "lemma": "strike",
        "v1": "strike",
        "v2": "struck",
        "v3": "struck",
        "formType": "irregular_v2_v3",
        "ipa": "/strʌk/",
        "hasLexicalizedSense": false
    },
    "swore": {
        "lemma": "swear",
        "v1": "swear",
        "v2": "swore",
        "v3": "sworn",
        "formType": "irregular_v2",
        "ipa": "/swɔːr/",
        "hasLexicalizedSense": false
    },
    "sworn": {
        "lemma": "swear",
        "v1": "swear",
        "v2": "swore",
        "v3": "sworn",
        "formType": "irregular_v3",
        "ipa": "/swɔːrn/",
        "hasLexicalizedSense": false
    },
    "swelled": {
        "lemma": "swell",
        "v1": "swell",
        "v2": "swelled",
        "v3": "swollen",
        "formType": "irregular_v2",
        "ipa": "/sweld/",
        "hasLexicalizedSense": false
    },
    "swollen": {
        "lemma": "swell",
        "v1": "swell",
        "v2": "swelled",
        "v3": "swollen",
        "formType": "irregular_v3",
        "ipa": "/ˈswoʊlən/",
        "hasLexicalizedSense": true
    },
    "swung": {
        "lemma": "swing",
        "v1": "swing",
        "v2": "swung",
        "v3": "swung",
        "formType": "irregular_v2_v3",
        "ipa": "/swʌŋ/",
        "hasLexicalizedSense": false
    },
    "undertook": {
        "lemma": "undertake",
        "v1": "undertake",
        "v2": "undertook",
        "v3": "undertaken",
        "formType": "irregular_v2",
        "ipa": "/ˌʌndərˈtʊk/",
        "hasLexicalizedSense": false
    },
    "undertaken": {
        "lemma": "undertake",
        "v1": "undertake",
        "v2": "undertook",
        "v3": "undertaken",
        "formType": "irregular_v3",
        "ipa": "/ˌʌndərˈteɪkən/",
        "hasLexicalizedSense": false
    },
    "wove": {
        "lemma": "weave",
        "v1": "weave",
        "v2": "wove",
        "v3": "woven",
        "formType": "irregular_v2",
        "ipa": "/woʊv/",
        "hasLexicalizedSense": false
    },
    "woven": {
        "lemma": "weave",
        "v1": "weave",
        "v2": "wove",
        "v3": "woven",
        "formType": "irregular_v3",
        "ipa": "/ˈwoʊvn/",
        "hasLexicalizedSense": true
    },
    "wept": {
        "lemma": "weep",
        "v1": "weep",
        "v2": "wept",
        "v3": "wept",
        "formType": "irregular_v2_v3",
        "ipa": "/wept/",
        "hasLexicalizedSense": false
    },
    "withdrew": {
        "lemma": "withdraw",
        "v1": "withdraw",
        "v2": "withdrew",
        "v3": "withdrawn",
        "formType": "irregular_v2",
        "ipa": "/wɪðˈdruː/",
        "hasLexicalizedSense": false
    },
    "withdrawn": {
        "lemma": "withdraw",
        "v1": "withdraw",
        "v2": "withdrew",
        "v3": "withdrawn",
        "formType": "irregular_v3",
        "ipa": "/wɪðˈdrɔːn/",
        "hasLexicalizedSense": false
    },
    "wound": {
        "lemma": "wind",
        "v1": "wind",
        "v2": "wound",
        "v3": "wound",
        "formType": "irregular_v2_v3",
        "ipa": "/waʊnd/",
        "hasLexicalizedSense": true
    },
    "wrung": {
        "lemma": "wring",
        "v1": "wring",
        "v2": "wrung",
        "v3": "wrung",
        "formType": "irregular_v2_v3",
        "ipa": "/rʌŋ/",
        "hasLexicalizedSense": false
    },
    "beaten": {
        "lemma": "beat",
        "v1": "beat",
        "v2": "beat",
        "v3": "beaten",
        "formType": "irregular_v3",
        "ipa": "/ˈbiːtn/",
        "hasLexicalizedSense": true
    },
    "bore": {
        "lemma": "bear",
        "v1": "bear",
        "v2": "bore",
        "v3": "born",
        "formType": "irregular_v2",
        "ipa": "/bɔːr/",
        "hasLexicalizedSense": true,
        "keepStandaloneEvenAsVerb": true
    },
    "born": {
        "lemma": "bear",
        "v1": "bear",
        "v2": "bore",
        "v3": "born",
        "formType": "irregular_v3",
        "ipa": "/bɔːrn/",
        "hasLexicalizedSense": true,
        "keepStandaloneEvenAsVerb": true
    },
    "borne": {
        "lemma": "bear",
        "v1": "bear",
        "v2": "bore",
        "v3": "borne",
        "formType": "irregular_v3",
        "ipa": "/bɔːrn/",
        "hasLexicalizedSense": false
    }
},
        IRREGULAR_NOUNS: {
    "children": {
        "lemma": "child",
        "ipa": "/ˈtʃɪldrən/",
        "note": "số nhiều bất quy tắc của child"
    },
    "men": {
        "lemma": "man",
        "ipa": "/men/",
        "note": "số nhiều bất quy tắc của man"
    },
    "women": {
        "lemma": "woman",
        "ipa": "/ˈwɪmɪn/",
        "note": "số nhiều bất quy tắc của woman (đổi âm đọc!)"
    },
    "people": {
        "lemma": "person",
        "ipa": "/ˈpiːpl/",
        "note": "số nhiều thông dụng của person",
        "keepStandaloneDefault": true
    },
    "teeth": {
        "lemma": "tooth",
        "ipa": "/tiːθ/",
        "note": "số nhiều bất quy tắc của tooth"
    },
    "feet": {
        "lemma": "foot",
        "ipa": "/fiːt/",
        "note": "số nhiều bất quy tắc của foot"
    },
    "mice": {
        "lemma": "mouse",
        "ipa": "/maɪs/",
        "note": "số nhiều bất quy tắc của mouse"
    },
    "geese": {
        "lemma": "goose",
        "ipa": "/ɡiːs/",
        "note": "số nhiều bất quy tắc của goose"
    },
    "oxen": {
        "lemma": "ox",
        "ipa": "/ˈɑːksn/",
        "note": "số nhiều bất quy tắc của ox"
    },
    "leaves": {
        "lemma": "leaf",
        "ipa": "/liːvz/",
        "note": "số nhiều của leaf (hoặc chia ngôi 3 của leave)"
    },
    "knives": {
        "lemma": "knife",
        "ipa": "/naɪvz/",
        "note": "số nhiều của knife"
    },
    "wives": {
        "lemma": "wife",
        "ipa": "/waɪvz/",
        "note": "số nhiều của wife"
    },
    "lives": {
        "lemma": "life",
        "ipa": "/laɪvz/",
        "note": "số nhiều của life"
    },
    "wolves": {
        "lemma": "wolf",
        "ipa": "/wʊlvz/",
        "note": "số nhiều của wolf"
    },
    "shelves": {
        "lemma": "shelf",
        "ipa": "/ʃelvz/",
        "note": "số nhiều của shelf"
    },
    "thieves": {
        "lemma": "thief",
        "ipa": "/θiːvz/",
        "note": "số nhiều của thief"
    },
    "halves": {
        "lemma": "half",
        "ipa": "/hævz/",
        "note": "số nhiều của half"
    },
    "loaves": {
        "lemma": "loaf",
        "ipa": "/loʊvz/",
        "note": "số nhiều của loaf"
    },
    "scarves": {
        "lemma": "scarf",
        "ipa": "/skɑːrvz/",
        "note": "số nhiều của scarf"
    },
    "calves": {
        "lemma": "calf",
        "ipa": "/kævz/",
        "note": "số nhiều của calf"
    },
    "selves": {
        "lemma": "self",
        "ipa": "/selvz/",
        "note": "số nhiều của self"
    },
    "phenomena": {
        "lemma": "phenomenon",
        "ipa": "/fəˈnɑːmɪnə/",
        "note": "số nhiều của phenomenon"
    },
    "criteria": {
        "lemma": "criterion",
        "ipa": "/kraɪˈtɪriə/",
        "note": "số nhiều của criterion"
    },
    "analyses": {
        "lemma": "analysis",
        "ipa": "/əˈnæləsiːz/",
        "note": "số nhiều của analysis"
    },
    "crises": {
        "lemma": "crisis",
        "ipa": "/ˈkraɪsiːz/",
        "note": "số nhiều của crisis"
    },
    "diagnoses": {
        "lemma": "diagnosis",
        "ipa": "/ˌdaɪəɡˈnoʊsiːz/",
        "note": "số nhiều của diagnosis"
    },
    "theses": {
        "lemma": "thesis",
        "ipa": "/ˈθiːsiːz/",
        "note": "số nhiều của thesis"
    },
    "indices": {
        "lemma": "index",
        "ipa": "/ˈɪndɪsiːz/",
        "note": "số nhiều của index"
    }
},
        IRREGULAR_ADJECTIVES: {
    "better": {
        "lemma": "good",
        "formType": "irregular_comparative",
        "ipa": "/ˈbetər/",
        "keepStandaloneDefault": true
    },
    "best": {
        "lemma": "good",
        "formType": "irregular_superlative",
        "ipa": "/best/",
        "keepStandaloneDefault": true
    },
    "worse": {
        "lemma": "bad",
        "formType": "irregular_comparative",
        "ipa": "/wɜːrs/",
        "keepStandaloneDefault": true
    },
    "worst": {
        "lemma": "bad",
        "formType": "irregular_superlative",
        "ipa": "/wɜːrst/",
        "keepStandaloneDefault": true
    },
    "farther": {
        "lemma": "far",
        "formType": "irregular_comparative",
        "ipa": "/ˈfɑːrðər/"
    },
    "farthest": {
        "lemma": "far",
        "formType": "irregular_superlative",
        "ipa": "/ˈfɑːrðɪst/"
    },
    "further": {
        "lemma": "far",
        "formType": "irregular_comparative",
        "ipa": "/ˈfɜːrðər/",
        "keepStandaloneDefault": true
    },
    "furthest": {
        "lemma": "far",
        "formType": "irregular_superlative",
        "ipa": "/ˈfɜːrðɪst/"
    },
    "elder": {
        "lemma": "old",
        "formType": "irregular_comparative",
        "ipa": "/ˈeldər/",
        "keepStandaloneDefault": true
    },
    "eldest": {
        "lemma": "old",
        "formType": "irregular_superlative",
        "ipa": "/ˈeldɪst/"
    },
    "less": {
        "lemma": "little",
        "formType": "irregular_comparative",
        "ipa": "/les/",
        "keepStandaloneDefault": true
    },
    "least": {
        "lemma": "little",
        "formType": "irregular_superlative",
        "ipa": "/liːst/",
        "keepStandaloneDefault": true
    }
},
        PLURAL_ALWAYS: [
    "aerobics",
    "athletics",
    "belongings",
    "billiards",
    "binoculars",
    "cattle",
    "clothes",
    "congratulations",
    "contents",
    "crossroads",
    "darts",
    "data",
    "diabetes",
    "dominoes",
    "downstairs",
    "earnings",
    "earphones",
    "economics",
    "electronics",
    "ethics",
    "gymnastics",
    "headphones",
    "headquarters",
    "indoors",
    "jeans",
    "linguistics",
    "logistics",
    "mathematics",
    "maths",
    "means",
    "measles",
    "mechanics",
    "media",
    "news",
    "optics",
    "outdoors",
    "outskirts",
    "pajamas",
    "pants",
    "physics",
    "pliers",
    "police",
    "politics",
    "premises",
    "pyjamas",
    "remains",
    "savings",
    "scissors",
    "series",
    "shorts",
    "species",
    "staff",
    "stairs",
    "statistics",
    "sunglasses",
    "surroundings",
    "thanks",
    "troops",
    "trousers",
    "tweezers",
    "upstairs"
],
        MEANING_SHIFT_PLURALS: [
    "arms",
    "authorities",
    "basics",
    "customs",
    "damages",
    "funds",
    "glasses",
    "goods",
    "greens",
    "grounds",
    "looks",
    "manners",
    "minutes",
    "odds",
    "relations",
    "spirits",
    "terms",
    "times",
    "woods",
    "works"
],
        LEXICALIZED_STANDALONE: [
    "abandoned",
    "according",
    "advanced",
    "amazed",
    "amazing",
    "annoyed",
    "annoying",
    "baked",
    "balanced",
    "beginning",
    "bent",
    "bit",
    "boiled",
    "bore",
    "bored",
    "boring",
    "born",
    "bound",
    "broken",
    "building",
    "burnt",
    "ceiling",
    "cleaning",
    "closed",
    "clothing",
    "confused",
    "confusing",
    "connected",
    "cooking",
    "crowded",
    "darling",
    "dead",
    "detailed",
    "disabled",
    "disappointed",
    "disappointing",
    "divorced",
    "drawing",
    "driven",
    "drunk",
    "during",
    "educated",
    "embarrassed",
    "embarrassing",
    "ending",
    "engaged",
    "evening",
    "excited",
    "exciting",
    "experienced",
    "fallen",
    "feeling",
    "finding",
    "fixed",
    "focused",
    "following",
    "forbidden",
    "forgotten",
    "fried",
    "frightened",
    "frightening",
    "frozen",
    "funding",
    "given",
    "grilled",
    "ground",
    "grown",
    "hearing",
    "hidden",
    "housing",
    "iced",
    "including",
    "interested",
    "interesting",
    "known",
    "lay",
    "leading",
    "left",
    "lighting",
    "limited",
    "lit",
    "living",
    "lost",
    "married",
    "meaning",
    "meeting",
    "missing",
    "mixed",
    "morning",
    "opening",
    "organized",
    "outstanding",
    "packed",
    "paid",
    "painting",
    "parking",
    "pending",
    "pleased",
    "qualified",
    "reading",
    "regarding",
    "related",
    "relaxed",
    "relaxing",
    "remaining",
    "retired",
    "right",
    "roasted",
    "satisfied",
    "satisfying",
    "scared",
    "setting",
    "shocked",
    "shocking",
    "shopping",
    "shot",
    "sibling",
    "spoilt",
    "spoken",
    "stolen",
    "stressed",
    "stuck",
    "supposed",
    "surprised",
    "surprising",
    "swollen",
    "talented",
    "thought",
    "timing",
    "tired",
    "tiring",
    "torn",
    "training",
    "used",
    "warning",
    "wedding",
    "willing",
    "worn",
    "worried",
    "worrying",
    "wound",
    "woven",
    "writing",
    "written"
],
        PROPER_NOUNS: {
    "i": "I",
    "i'm": "I'm",
    "i've": "I've",
    "i'll": "I'll",
    "i'd": "I'd",
    "monday": "Monday",
    "tuesday": "Tuesday",
    "wednesday": "Wednesday",
    "thursday": "Thursday",
    "friday": "Friday",
    "saturday": "Saturday",
    "sunday": "Sunday",
    "january": "January",
    "february": "February",
    
    "april": "April",
    
    "june": "June",
    "july": "July",
    "august": "August",
    "september": "September",
    "october": "October",
    "november": "November",
    "december": "December",
    "english": "English",
    "vietnamese": "Vietnamese",
    "vietnam": "Vietnam",
    "japanese": "Japanese",
    "japan": "Japan",
    "chinese": "Chinese",
    "china": "China",
    "korean": "Korean",
    "korea": "Korea",
    "french": "French",
    "france": "France",
    "german": "German",
    "germany": "Germany",
    "spanish": "Spanish",
    "spain": "Spain",
    "italian": "Italian",
    "italy": "Italy",
    "russian": "Russian",
    "russia": "Russia",
    "american": "American",
    "america": "America",
    "british": "British",
    "britain": "Britain",
    "england": "England",
    "australian": "Australian",
    "australia": "Australia",
    "canadian": "Canadian",
    "canada": "Canada",
    "thai": "Thai",
    "thailand": "Thailand",
    "indian": "Indian",
    "india": "India",
    "singapore": "Singapore",
    "singaporean": "Singaporean",
    "hanoi": "Hanoi",
    "saigon": "Saigon",
    "danang": "Da Nang",
    "tokyo": "Tokyo",
    "london": "London",
    "paris": "Paris",
    "internet": "Internet",
    "tv": "TV",
    "atm": "ATM",
    "id": "ID",
    "wi-fi": "Wi-Fi",
    "wifi": "Wi-Fi",
    "ai": "AI",
    "ceo": "CEO",
    "hr": "HR",
    "it": "it",
    "gps": "GPS",
    "pdf": "PDF",
    "vip": "VIP",
    "ok": "OK",
    "usa": "USA",
    "uk": "UK"
},
        CASE_SENSITIVE_PROPER: {
            "March": "March",
            "May": "May",
            "US": "US"
        }
    };
})(window);
   
