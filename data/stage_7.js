/**
 * DỮ LIỆU CHẶNG 7: TRẢI NGHIỆM, THÀNH TỰU & HIỆN TẠI HOÀN THÀNH (B1)
 * Tích hợp qua VA_DATA_REGISTRY (data/data_registry.js)
 */
(function (global) {
    if (!global.VA_DATA_REGISTRY || typeof global.VA_DATA_REGISTRY.registerStage !== 'function') {
        console.error('[stage_7] Chưa nạp data/data_registry.js');
        return;
    }

    global.VA_DATA_REGISTRY.registerStage('stage_7', {
        title: 'Chặng 7: Trải nghiệm, Thành tựu & Hiện tại hoàn thành',
        structures: [
            // =========================================================================
            // TRẠM 1: TRẢI NGHIỆM SỐNG & HỎI ĐÃ TỪNG LÀM GÌ (HAVE YOU EVER...? / NEVER)
            // =========================================================================
            {
                id: "struct_present_perfect_ever_never",
                number: 37,
                stageId: "stage_7",
                stage: "Chặng 7: Trải nghiệm, Thành tựu & Hiện tại hoàn thành",
                orderInStage: 1,
                level: "B1",
                topics: ["daily", "office", "food_shop", "travel", "interview"],
                title: "Trải nghiệm sống & Hỏi đã từng làm gì (Have you ever...? / Never)",
                shortName: "Trải nghiệm sống (Have you ever / Never)",
                formula: "(+) S + have/has + V3/ed  |  (-) S + have/has + never + V3/ed  |  (?) Have/Has + S + ever + V3/ed?",
                description: "Dùng thì Hiện tại hoàn thành với 'ever' và 'never' để hỏi và kể về các trải nghiệm sống, du lịch, ẩm thực và kinh nghiệm làm việc tính từ trước tới nay (không nêu mốc thời gian quá khứ cụ thể).",
                tips: [
                    "Vị trí cố định: 'ever' (trong câu hỏi) và 'never' (trong câu phủ định) luôn đứng NGAY TRƯỚC động từ phân từ 2 (V3/ed): 'Have you ever tried...?', 'I've never seen...'.",
                    "Vì 'never' đã mang nghĩa phủ định nên KHÔNG dùng kèm 'not' ('I've never seen...', tuyệt đối không viết 'I haven't never seen...').",
                    "Phân biệt 'been to' và 'gone to': nói trải nghiệm đã từng đi tới đâu rồi quay về luôn dùng 'been to' ('We've been to Ha Long Bay'), không dùng 'gone to'."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st7_01_01",
                        context: "Tình huống 1/15 • Bắt chuyện về trải nghiệm du lịch tự túc",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "travel",
                        tense: "present_perfect",
                        form: "question",
                        explanation: "Dùng 'Have you ever + V3/ed?' để hỏi ai đó đã từng có trải nghiệm du lịch này chưa.",
                        vi: "Bạn đã từng đi du lịch nước ngoài một mình bao giờ chưa?",
                        sampleCasual: "Have you ever traveled abroad by yourself?",
                        sampleFormal: "Have you ever traveled abroad by yourself?",
                        ipa: "/hæv juː ˈevər ˈtrævld əˈbrɔːd baɪ jʊrˈself/",
                        grammarHint: "Đảo 'Have' lên đầu câu: 'Have you ever traveled abroad' (không dùng 'to' trước 'abroad') + 'by yourself?'.",
                        hints: [
                            {
                                "en": "traveled abroad",
                                "vi": "đi du lịch nước ngoài",
                                "hintForm": "traveled abroad",
                                "lemma": "traveled abroad",
                                "hintVi": "đi du lịch nước ngoài",
                                "lemmaVi": "đi du lịch nước ngoài"
                            },
                            {
                                "en": "by yourself",
                                "vi": "một mình, tự mình",
                                "hintForm": "by yourself",
                                "lemma": "by yourself",
                                "hintVi": "một mình, tự mình",
                                "lemmaVi": "một mình, tự mình"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Have you ever traveled abroad alone?" }
                        ],
                        keywords: ["have", "ever", "traveled", "abroad", "yourself"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi mở câu chuyện du lịch cực kỳ phổ biến khi làm quen bạn mới.",
                            "grammar_points": [
                                "'abroad' là trạng từ nên đi thẳng sau động từ ('travel abroad', 'study abroad') — KHÔNG thêm 'to' ở giữa.",
                                "'by yourself' mang nghĩa 'một mình / tự thân', nghe tự nhiên và tích cực hơn 'alone'."
                            ],
                            "native_alternatives": [
                                { "en": "Have you ever done a solo trip abroad?", "note_vi": "'solo trip' = chuyến du lịch một mình, rất phổ biến trong giới xê dịch." }
                            ],
                            "pro_tip": "Trả lời ngắn chuẩn cho câu hỏi này: 'Yes, I have.' / 'No, I haven't.' (hoặc 'No, never.')."
                        }
                    },
                    {
                        id: "st7_01_02",
                        context: "Tình huống 2/15 • Hỏi trải nghiệm ẩm thực trước khi chọn quán ăn",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "food_shop",
                        tense: "present_perfect",
                        form: "question",
                        explanation: "Dùng 'Have you ever tried + món ăn?' để hỏi người đi cùng đã ăn thử món này chưa.",
                        vi: "Bạn đã bao giờ thử món ăn cay của Thái Lan chưa?",
                        sampleCasual: "Have you ever tried spicy Thai food?",
                        sampleFormal: "Have you ever tried spicy Thai food?",
                        ipa: "/hæv juː ˈevər traɪd ˈspaɪsi taɪ fuːd/",
                        grammarHint: "Động từ 'try' đổi '-y' thành '-ied' ('tried') + cụm danh từ 'spicy Thai food?'.",
                        hints: [
                            {
                                "en": "tried",
                                "vi": "đã thử",
                                "hintForm": "tried",
                                "lemma": "try",
                                "hintVi": "đã thử",
                                "lemmaVi": "thử, cố gắng"
                            },
                            {
                                "en": "spicy Thai food",
                                "vi": "món ăn Thái cay",
                                "hintForm": "spicy Thai food",
                                "lemma": "spicy Thai food",
                                "hintVi": "món ăn Thái cay",
                                "lemmaVi": "món ăn Thái cay"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Have you ever eaten spicy Thai food?" }
                        ],
                        keywords: ["have", "ever", "tried", "spicy", "thai", "food"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi cửa miệng khi giới thiệu quán ăn ngon cho bạn bè hoặc đồng nghiệp.",
                            "grammar_points": [
                                "Trật tự tính từ trước danh từ: tính chất/mùi vị ('spicy') đứng trước nguồn gốc/quốc tịch ('Thai').",
                                "Động từ 'try' khi thêm '-ed' đổi 'y' thành 'i': 'tried' (/traɪd/, 1 âm tiết)."
                            ],
                            "native_alternatives": [
                                { "en": "Have you ever had authentic spicy Thai food?", "note_vi": "'authentic' = chuẩn vị gốc, rất hay dùng khi khen món ăn." }
                            ],
                            "pro_tip": "Phát âm 'Thai' đọc là /taɪ/ (chữ 'h' câm, không đọc 'thái' nặng âm /θ/)."
                        }
                    },
                    {
                        id: "st7_01_03",
                        context: "Tình huống 3/15 • Hỏi bạn đã từng tới một điểm du lịch chưa",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "travel",
                        tense: "present_perfect",
                        form: "question",
                        explanation: "Dùng 'Have you ever been to + địa điểm?' — cấu trúc chuẩn để hỏi trải nghiệm đặt chân tới một nơi.",
                        vi: "Bạn đã từng đến Đà Lạt vào mùa đông bao giờ chưa?",
                        sampleCasual: "Have you ever been to Da Lat in winter?",
                        sampleFormal: "Have you ever been to Da Lat in winter?",
                        ipa: "/hæv juː ˈevər bɪn tə dɑː lɑːt ɪn ˈwɪntər/",
                        grammarHint: "Hỏi đã từng đi tới đâu dùng 'Have you ever been to' (KHÔNG dùng 'gone to') + 'Da Lat in winter?'.",
                        hints: [
                            {
                                "en": "been to",
                                "vi": "đã từng đến",
                                "hintForm": "been to",
                                "lemma": "been to",
                                "hintVi": "đã từng đến",
                                "lemmaVi": "đã từng đến"
                            },
                            {
                                "en": "winter",
                                "vi": "mùa đông",
                                "hintForm": "winter",
                                "lemma": "winter",
                                "hintVi": "mùa đông",
                                "lemmaVi": "mùa đông"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Have you ever visited Da Lat in winter?" }
                        ],
                        keywords: ["have", "ever", "been", "da", "lat", "winter"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu chuẩn nhất để hỏi xem ai đó từng ghé thăm một thành phố hay vùng đất nào chưa.",
                            "grammar_points": [
                                "'been to' = đã đến đó rồi quay về (trải nghiệm sống); còn 'gone to' = hiện đang trên đường đi hoặc đang ở đó chưa về.",
                                "Trước tên mùa dùng giới từ 'in': 'in winter', 'in summer'."
                            ],
                            "native_alternatives": [
                                { "en": "Have you ever made it up to Da Lat in the winter?", "note_vi": "Cách nói thân mật khi nói về thành phố vùng cao." }
                            ],
                            "pro_tip": "Trong tiếng Anh-Mỹ, 'been' trong câu nói tự nhiên đọc ngắn là /bɪn/ (như 'bin')."
                        }
                    },
                    {
                        id: "st7_01_04",
                        context: "Tình huống 4/15 • Hỏi kinh nghiệm môi trường làm việc trong buổi phỏng vấn",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "office",
                        tense: "present_perfect",
                        form: "question",
                        explanation: "Dùng 'Have you ever worked for + tổ chức?' để hỏi về quá trình công tác trước đây.",
                        vi: "Bạn đã bao giờ làm việc cho một công ty quốc tế chưa?",
                        sampleCasual: "Have you ever worked for an international company?",
                        sampleFormal: "Have you ever worked for an international company?",
                        ipa: "/hæv juː ˈevər wɜːrkt fər ən ˌɪntərˈnæʃnəl ˈkʌmpəni/",
                        grammarHint: "Dùng 'worked for' (làm việc cho tổ chức nào) + mạo từ 'an' trước 'international company'.",
                        hints: [
                            {
                                "en": "worked for",
                                "vi": "làm việc cho",
                                "hintForm": "worked for",
                                "lemma": "worked for",
                                "hintVi": "làm việc cho",
                                "lemmaVi": "làm việc cho"
                            },
                            {
                                "en": "international company",
                                "vi": "công ty quốc tế",
                                "hintForm": "international company",
                                "lemma": "international company",
                                "hintVi": "công ty quốc tế",
                                "lemmaVi": "công ty quốc tế"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Have you ever worked at an international company?" }
                        ],
                        keywords: ["have", "ever", "worked", "international", "company"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi quen thuộc trong phỏng vấn xin việc hoặc khi giao lưu kết nối công việc.",
                            "grammar_points": [
                                "'work for [công ty]' nhấn mạnh bạn là nhân viên thuộc công ty đó; 'work at [công ty]' cũng được dùng phổ biến.",
                                "'international' bắt đầu bằng nguyên âm /ɪ/ nên dùng mạo từ 'an'."
                            ],
                            "native_alternatives": [
                                { "en": "Have you ever worked in a multinational environment?", "note_vi": "Cách hỏi nâng cao hơn khi phỏng vấn vị trí yêu cầu làm việc đa quốc gia." }
                            ],
                            "pro_tip": "Phát âm đuôi '-ed' của 'worked' đọc thành âm /t/ gọn: /wɜːrkt/ (không đọc 'wơ-kịt')."
                        }
                    },
                    {
                        id: "st7_01_05",
                        context: "Tình huống 5/15 • Nhà tuyển dụng hỏi kinh nghiệm điều phối nhóm",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "interview",
                        tense: "present_perfect",
                        form: "question",
                        explanation: "Luyện động từ bất quy tắc 'lead → led' trong câu hỏi phỏng vấn về năng lực dẫn dắt.",
                        vi: "Bạn đã từng dẫn dắt một nhóm nhỏ trong công việc bao giờ chưa?",
                        sampleCasual: "Have you ever led a small team at work?",
                        sampleFormal: "Have you ever led a small team at work?",
                        ipa: "/hæv juː ˈevər led ə smɔːl tiːm æt wɜːrk/",
                        grammarHint: "Phân từ 2 (V3) của 'lead' là 'led' (KHÔNG viết 'leaded') + 'a small team at work?'.",
                        hints: [
                            {
                                "en": "led",
                                "vi": "đã dẫn dắt",
                                "hintForm": "led",
                                "lemma": "lead",
                                "hintVi": "đã dẫn dắt",
                                "lemmaVi": "dẫn dắt, lãnh đạo"
                            },
                            {
                                "en": "small team",
                                "vi": "một nhóm nhỏ",
                                "hintForm": "small team",
                                "lemma": "small team",
                                "hintVi": "một nhóm nhỏ",
                                "lemmaVi": "một nhóm nhỏ"
                            },
                            {
                                "en": "at work",
                                "vi": "trong công việc, ở chỗ làm",
                                "hintForm": "at work",
                                "lemma": "at work",
                                "hintVi": "trong công việc, ở chỗ làm",
                                "lemmaVi": "trong công việc, ở chỗ làm"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Have you ever managed a small team at work?" }
                        ],
                        keywords: ["have", "ever", "led", "small", "team", "work"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi trọng tâm khi phỏng vấn cho các vị trí trưởng nhóm hoặc chuyên viên giàu kinh nghiệm.",
                            "grammar_points": [
                                "Động từ bất quy tắc: 'lead' (/liːd/) → 'led' (/led/) → 'led' (/led/).",
                                "Cụm 'at work' không dùng mạo từ 'the'."
                            ],
                            "native_alternatives": [
                                { "en": "Have you ever had experience leading a small team?", "note_vi": "Cách hỏi mở rất hay gặp trong phỏng vấn B1–B2." }
                            ],
                            "pro_tip": "Phát âm 'led' đọc giống màu đỏ 'red' nhưng âm đầu /l/: /led/."
                        }
                    },
                    {
                        id: "st7_01_06",
                        context: "Tình huống 6/15 • Hỏi về thành tích thể thao của một người bạn",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "daily",
                        tense: "present_perfect",
                        form: "question",
                        explanation: "Chia ngôi thứ ba số ít 'Has she ever + V3?' và luyện động từ bất quy tắc 'run → ran → run'.",
                        vi: "Cô ấy đã từng chạy một giải marathon trọn vẹn bao giờ chưa?",
                        sampleCasual: "Has she ever run a full marathon before?",
                        sampleFormal: "Has she ever run a full marathon before?",
                        ipa: "/hæz ʃiː ˈevər rʌn ə fʊl ˈmærəθɒn bɪˈfɔːr/",
                        grammarHint: "Chủ ngữ 'she' dùng 'Has' ('Has she ever') và phân từ 2 (V3) của 'run' quay về 'run' (KHÔNG dùng 'ran').",
                        hints: [
                            {
                                "en": "run",
                                "vi": "chạy",
                                "hintForm": "run",
                                "lemma": "run",
                                "hintVi": "chạy",
                                "lemmaVi": "chạy"
                            },
                            {
                                "en": "full marathon",
                                "vi": "giải chạy marathon trọn vẹn",
                                "hintForm": "full marathon",
                                "lemma": "full marathon",
                                "hintVi": "giải chạy marathon trọn vẹn",
                                "lemmaVi": "giải chạy marathon trọn vẹn"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Has she ever completed a full marathon before?" }
                        ],
                        keywords: ["has", "ever", "run", "full", "marathon", "before"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi hay giúp luyện phản xạ chia 'Has' cho ngôi thứ ba và ghi nhớ dạng V3 đặc biệt của 'run'.",
                            "grammar_points": [
                                "Ba cột động từ bất quy tắc 'run' rất dễ nhầm: 'run' (V1) → 'ran' (V2 quá khứ đơn) → 'run' (V3 hiện tại hoàn thành).",
                                "Có thể thêm 'before' ở cuối câu hỏi 'Have/Has ... ever ... before?' để nhấn mạnh 'từ trước tới giờ'."
                            ],
                            "native_alternatives": [
                                { "en": "Has she ever finished a full marathon?", "note_vi": "Nhấn mạnh việc chạy hoàn thành trọn quãng đường 42 km." }
                            ],
                            "pro_tip": "Phát âm 'marathon' nhấn âm 1 với âm /θ/: /ˈmærəθɒn/."
                        }
                    },
                    {
                        id: "st7_01_07",
                        context: "Tình huống 7/15 • Kể một kỷ niệm tình cờ thú vị với bạn bè",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "daily",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng Hiện tại hoàn thành kể số lần trải nghiệm ('twice') tính đến hiện tại.",
                        vi: "Mình từng gặp diễn viên nổi tiếng đó hai lần tại sân bay.",
                        sampleCasual: "I've met that famous actor twice at the airport.",
                        sampleFormal: "I have met that famous actor twice at the airport.",
                        ipa: "/aɪv met ðæt ˈfeɪməs ˈæktər twaɪs æt ði ˈerpɔːrt/",
                        grammarHint: "Dùng 'I've met' (V3 của 'meet') + 'twice' (hai lần — gọn hơn 'two times') + 'at the airport'.",
                        hints: [
                            {
                                "en": "famous actor",
                                "vi": "diễn viên nổi tiếng",
                                "hintForm": "famous actor",
                                "lemma": "famous actor",
                                "hintVi": "diễn viên nổi tiếng",
                                "lemmaVi": "diễn viên nổi tiếng"
                            },
                            {
                                "en": "twice",
                                "vi": "hai lần",
                                "hintForm": "twice",
                                "lemma": "twice",
                                "hintVi": "hai lần",
                                "lemmaVi": "hai lần"
                            },
                            {
                                "en": "airport",
                                "vi": "sân bay",
                                "hintForm": "airport",
                                "lemma": "airport",
                                "hintVi": "sân bay",
                                "lemmaVi": "sân bay"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I've met that famous actor two times at the airport." }
                        ],
                        keywords: ["i've", "met", "famous", "actor", "twice", "airport"],
                        aiExplanation: {
                            "context_summary": "Câu kể trải nghiệm sinh động khi nhắc đến số lần bạn từng gặp ai đó hoặc làm việc gì đó.",
                            "grammar_points": [
                                "Khi nói số lần làm gì trong đời ('once', 'twice', 'three times') mà không nêu rõ ngày tháng cụ thể, dùng Hiện tại hoàn thành.",
                                "Rút gọn 'I have' → 'I've' (/aɪv/) giúp câu nói tự nhiên và gọn nhịp."
                            ],
                            "native_alternatives": [
                                { "en": "I've actually run into that famous actor twice at the airport.", "note_vi": "'run into someone' = tình cờ chạm mặt ai đó." }
                            ],
                            "pro_tip": "Ghi nhớ bộ đếm số lần tự nhiên: 'once' (1 lần), 'twice' (2 lần), 'three times' (3 lần)."
                        }
                    },
                    {
                        id: "st7_01_08",
                        context: "Tình huống 8/15 • Chia sẻ địa điểm du lịch yêu thích đã đi nhiều lần",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "travel",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng 'We've been to + địa điểm + số lần' để nói số lần từng ghé thăm một nơi.",
                        vi: "Chúng mình đã đến thăm Vịnh Hạ Long ba lần rồi.",
                        sampleCasual: "We've been to Ha Long Bay three times.",
                        sampleFormal: "We have been to Ha Long Bay three times.",
                        ipa: "/wiːv bɪn tə hɑː lɒŋ beɪ θriː taɪmz/",
                        grammarHint: "Dùng 'We've been to' (KHÔNG dùng 'gone to') + 'Ha Long Bay' + 'three times' (số nhiều 'times').",
                        hints: [
                            {
                                "en": "been to",
                                "vi": "đã từng đến",
                                "hintForm": "been to",
                                "lemma": "been to",
                                "hintVi": "đã từng đến",
                                "lemmaVi": "đã từng đến"
                            },
                            {
                                "en": "three times",
                                "vi": "ba lần",
                                "hintForm": "three times",
                                "lemma": "three times",
                                "hintVi": "ba lần",
                                "lemmaVi": "ba lần"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "We've visited Ha Long Bay three times." }
                        ],
                        keywords: ["we've", "been", "ha", "long", "bay", "three", "times"],
                        aiExplanation: {
                            "context_summary": "Câu giới thiệu địa danh du lịch quen thuộc khi trò chuyện với bạn bè hoặc du khách quốc tế.",
                            "grammar_points": [
                                "'times' ở dạng số nhiều mang nghĩa 'số lần' ('three times', 'many times'), khác với 'time' không đếm được nghĩa là 'thời gian'.",
                                "Rút gọn tự nhiên: 'We have' → 'We've' (/wiːv/)."
                            ],
                            "native_alternatives": [
                                { "en": "We've been to Ha Long Bay three times and it never gets old.", "note_vi": "'it never gets old' = đi mãi vẫn không thấy chán." }
                            ],
                            "pro_tip": "Chú ý nối mượt 'We've been' khi nói để câu nghe tự nhiên như người bản xứ."
                        }
                    },
                    {
                        id: "st7_01_09",
                        context: "Tình huống 9/15 • Giới thiệu năng lực và kinh nghiệm của đồng nghiệp",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "office",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Chia ngôi thứ ba số ít 'He's + V3/ed' ('He has managed') để tóm tắt kinh nghiệm làm việc nổi bật.",
                        vi: "Anh ấy từng quản lý nhiều dự án lớn cho các khách hàng nước ngoài.",
                        sampleCasual: "He's managed several large projects for overseas clients.",
                        sampleFormal: "He has managed several large projects for overseas clients.",
                        ipa: "/hiːz ˈmænɪdʒd ˈsevrəl lɑːrdʒ ˈprɒdʒekts fər ˌoʊvərˈsiːz ˈklaɪənts/",
                        grammarHint: "Ở đây 'He's' là viết tắt của 'He has' (vì theo sau là V3/ed 'managed') + 'several large projects for overseas clients'.",
                        hints: [
                            {
                                "en": "managed",
                                "vi": "đã quản lý",
                                "hintForm": "managed",
                                "lemma": "manage",
                                "hintVi": "đã quản lý",
                                "lemmaVi": "quản lý, xoay sở"
                            },
                            {
                                "en": "large projects",
                                "vi": "các dự án lớn",
                                "hintForm": "large projects",
                                "lemma": "large projects",
                                "hintVi": "các dự án lớn",
                                "lemmaVi": "các dự án lớn"
                            },
                            {
                                "en": "overseas clients",
                                "vi": "khách hàng nước ngoài",
                                "hintForm": "overseas clients",
                                "lemma": "overseas clients",
                                "hintVi": "khách hàng nước ngoài",
                                "lemmaVi": "khách hàng nước ngoài"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "He's managed several big projects for international clients." }
                        ],
                        keywords: ["he's", "managed", "several", "large", "projects", "overseas", "clients"],
                        aiExplanation: {
                            "context_summary": "Câu giới thiệu đồng nghiệp cực kỳ chuyên nghiệp khi trình bày năng lực nhóm với đối tác.",
                            "grammar_points": [
                                "Nhận diện nhanh: 'He's / She's + V3/ed' là viết tắt của 'He/She has' (Hiện tại hoàn thành), khác với 'He's + V-ing / tính từ' là 'He is'.",
                                "'overseas' là tính từ/trạng từ chuẩn thương mại mang nghĩa 'ở nước ngoài / hải ngoại'."
                            ],
                            "native_alternatives": [
                                { "en": "He's successfully handled several major projects for overseas clients.", "note_vi": "'major projects' = các dự án trọng điểm." }
                            ],
                            "pro_tip": "Phát âm 'several' thường gọn thành 2 âm tiết: /ˈsevrəl/."
                        }
                    },
                    {
                        id: "st7_01_10",
                        context: "Tình huống 10/15 • Nêu điểm mạnh thuyết trình trong buổi phỏng vấn",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "interview",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng 'I've given presentations...' (V3 của 'give' là 'given') để nêu kinh nghiệm thực tế khi phỏng vấn.",
                        vi: "Mình từng thuyết trình bằng tiếng Anh trước hơn năm mươi người.",
                        sampleCasual: "I've given presentations in English to over fifty people.",
                        sampleFormal: "I have given presentations in English to over fifty people.",
                        ipa: "/aɪv ˈɡɪvn ˌprezənˈteɪʃnz ɪn ˈɪŋɡlɪʃ tuː ˈoʊvər ˈfɪfti ˈpiːpl/",
                        grammarHint: "Thuyết trình dùng cụm chuẩn 'give presentations' (V3: 'given presentations') + 'in English' + 'to over fifty people'.",
                        hints: [
                            {
                                "en": "given presentations",
                                "vi": "đã thuyết trình",
                                "hintForm": "given presentations",
                                "lemma": "given presentations",
                                "hintVi": "đã thuyết trình",
                                "lemmaVi": "đã thuyết trình"
                            },
                            {
                                "en": "over fifty people",
                                "vi": "hơn năm mươi người",
                                "hintForm": "over fifty people",
                                "lemma": "over fifty people",
                                "hintVi": "hơn năm mươi người",
                                "lemmaVi": "hơn năm mươi người"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I've given presentations in English to more than fifty people." }
                        ],
                        keywords: ["i've", "given", "presentations", "english", "over", "fifty", "people"],
                        aiExplanation: {
                            "context_summary": "Câu trả lời rất ấn tượng trong phỏng vấn khi chứng minh khả năng giao tiếp tự tin trước đám đông.",
                            "grammar_points": [
                                "Cụm kết hợp chuẩn (collocation): 'give a presentation / give presentations' (KHÔNG nói 'do a presentation' trong văn chuẩn).",
                                "Nói bằng ngôn ngữ nào dùng giới từ 'in': 'in English', 'in Vietnamese'."
                            ],
                            "native_alternatives": [
                                { "en": "I've presented in English in front of audiences of over fifty people.", "note_vi": "Cách diễn đạt súc tích khi nói về kỹ năng nói trước công chúng." }
                            ],
                            "pro_tip": "Ba cột bất quy tắc: 'give' → 'gave' → 'given' (/ˈɡɪvn/)."
                        }
                    },
                    {
                        id: "st7_01_11",
                        context: "Tình huống 11/15 • Chia sẻ một trải nghiệm bạn chưa từng có trong đời",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "daily",
                        tense: "present_perfect",
                        form: "negative",
                        explanation: "Dùng 'I've never + V3' ('seen') kết hợp 'in my life' để nhấn mạnh trải nghiệm chưa bao giờ có.",
                        vi: "Mình chưa bao giờ nhìn thấy tuyết thật trong đời cả.",
                        sampleCasual: "I've never seen real snow in my life.",
                        sampleFormal: "I have never seen real snow in my life.",
                        ipa: "/aɪv ˈnevər siːn riːl snoʊ ɪn maɪ laɪf/",
                        grammarHint: "Dùng 'I've never seen' (KHÔNG thêm 'not' cùng 'never', V3 của 'see' là 'seen') + 'real snow in my life'.",
                        hints: [
                            {
                                "en": "seen",
                                "vi": "đã nhìn thấy",
                                "hintForm": "seen",
                                "lemma": "see",
                                "hintVi": "đã nhìn thấy",
                                "lemmaVi": "nhìn thấy, hiểu"
                            },
                            {
                                "en": "real snow",
                                "vi": "tuyết thật",
                                "hintForm": "real snow",
                                "lemma": "real snow",
                                "hintVi": "tuyết thật",
                                "lemmaVi": "tuyết thật"
                            },
                            {
                                "en": "in my life",
                                "vi": "trong đời mình",
                                "hintForm": "in my life",
                                "lemma": "in my life",
                                "hintVi": "trong đời mình",
                                "lemmaVi": "trong đời mình"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I've never seen real snow before." }
                        ],
                        keywords: ["i've", "never", "seen", "real", "snow", "life"],
                        aiExplanation: {
                            "context_summary": "Câu trò chuyện thân mật, tự nhiên rất hay dùng khi nói về những điều bạn mong muốn trải nghiệm lần đầu.",
                            "grammar_points": [
                                "Ba cột bất quy tắc: 'see' → 'saw' → 'seen' (/siːn/).",
                                "'snow' là danh từ không đếm được nên không dùng mạo từ 'a' ('real snow')."
                            ],
                            "native_alternatives": [
                                { "en": "I've never seen snow in person before.", "note_vi": "'in person' = tận mắt ngoài đời thực." }
                            ],
                            "pro_tip": "Nhớ quy tắc tối kỵ: tuyệt đối không ghép 'haven't' với 'never' trong cùng một mệnh đề."
                        }
                    },
                    {
                        id: "st7_01_12",
                        context: "Tình huống 12/15 • Kể về thói quen ăn uống của bạn đi cùng",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "food_shop",
                        tense: "present_perfect",
                        form: "negative",
                        explanation: "Dùng 'She's never + V3/ed' ('She has never tried') để kể món ăn cô ấy chưa từng thử.",
                        vi: "Cô ấy chưa bao giờ thử hải sản sống tại nhà hàng trước đây.",
                        sampleCasual: "She's never tried raw seafood at a restaurant before.",
                        sampleFormal: "She has never tried raw seafood at a restaurant before.",
                        ipa: "/ʃiːz ˈnevər traɪd rɔː ˈsiːfuːd æt ə ˈrestrɒnt bɪˈfɔːr/",
                        grammarHint: "Dùng 'She's never tried' ('She has never tried') + 'raw seafood' (hải sản sống) + 'at a restaurant before'.",
                        hints: [
                            {
                                "en": "tried",
                                "vi": "đã thử",
                                "hintForm": "tried",
                                "lemma": "try",
                                "hintVi": "đã thử",
                                "lemmaVi": "thử, cố gắng"
                            },
                            {
                                "en": "raw seafood",
                                "vi": "hải sản sống",
                                "hintForm": "raw seafood",
                                "lemma": "raw seafood",
                                "hintVi": "hải sản sống",
                                "lemmaVi": "hải sản sống"
                            },
                            {
                                "en": "restaurant",
                                "vi": "nhà hàng",
                                "hintForm": "restaurant",
                                "lemma": "restaurant",
                                "hintVi": "nhà hàng",
                                "lemmaVi": "nhà hàng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "She's never eaten raw seafood at a restaurant before." }
                        ],
                        keywords: ["she's", "never", "tried", "raw", "seafood", "restaurant", "before"],
                        aiExplanation: {
                            "context_summary": "Câu giao tiếp thực tế khi đi ăn đồ Nhật (sushi, sashimi) hoặc chọn món cùng bạn bè.",
                            "grammar_points": [
                                "Tính từ 'raw' mang nghĩa 'tươi sống, chưa nấu chín' ('raw fish', 'raw seafood', 'raw vegetables').",
                                "'seafood' là danh từ không đếm được nên không thêm '-s'."
                            ],
                            "native_alternatives": [
                                { "en": "This is her first time trying raw seafood at a restaurant.", "note_vi": "Diễn đạt tương đương cực kỳ tự nhiên: Đây là lần đầu cô ấy thử..." }
                            ],
                            "pro_tip": "Phát âm 'raw' tròn môi với âm /ɔː/ dài: /rɔː/."
                        }
                    },
                    {
                        id: "st7_01_13",
                        context: "Tình huống 13/15 • Chia sẻ điểm đến chưa từng đi nhưng rất ao ước",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "travel",
                        tense: "present_perfect",
                        form: "negative",
                        explanation: "Ghép mượt 'We've never been to...' (trải nghiệm hiện tại) với ', but we'd love to go' (mong muốn tương lai).",
                        vi: "Chúng mình chưa bao giờ đến châu Âu, nhưng chúng mình rất muốn đi.",
                        sampleCasual: "We've never been to Europe, but we'd love to go.",
                        sampleFormal: "We have never been to Europe, but we would love to go.",
                        ipa: "/wiːv ˈnevər bɪn tə ˈjʊrəp bʌt wiːd lʌv tə ɡoʊ/",
                        grammarHint: "Dùng 'We've never been to Europe' (không có 'the' trước 'Europe') + ', but we'd love to go'.",
                        hints: [
                            {
                                "en": "been to",
                                "vi": "đã từng đến",
                                "hintForm": "been to",
                                "lemma": "been to",
                                "hintVi": "đã từng đến",
                                "lemmaVi": "đã từng đến"
                            },
                            {
                                "en": "Europe",
                                "vi": "châu Âu",
                                "hintForm": "Europe",
                                "lemma": "europe",
                                "hintVi": "châu Âu",
                                "lemmaVi": "châu Âu"
                            },
                            {
                                "en": "love to go",
                                "vi": "rất muốn đi",
                                "hintForm": "love to go",
                                "lemma": "love to go",
                                "hintVi": "rất muốn đi",
                                "lemmaVi": "rất muốn đi"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "We've never visited Europe, but we'd love to go." }
                        ],
                        keywords: ["we've", "never", "been", "europe", "we'd", "love", "go"],
                        aiExplanation: {
                            "context_summary": "Câu nối ý cực kỳ tự nhiên giúp cuộc trò chuyện về du lịch trở nên hào hứng thay vì chỉ trả lời cụt 'No'.",
                            "grammar_points": [
                                "Tên các châu lục ('Europe', 'Asia', 'Africa') KHÔNG dùng mạo từ 'the' phía trước.",
                                "Rất hay dùng để mở rộng câu trả lời 'No' cho câu hỏi 'Have you ever...?': 'No, I've never been there, but I'd love to go!'."
                            ],
                            "native_alternatives": [
                                { "en": "We've never been to Europe, though it's high on our bucket list.", "note_vi": "'bucket list' = danh sách những điều muốn làm trong đời." }
                            ],
                            "pro_tip": "Phát âm 'Europe' bắt đầu bằng âm /j/ (giống 'you'): /ˈjʊrəp/ (không đọc 'ơ-rốp')."
                        }
                    },
                    {
                        id: "st7_01_14",
                        context: "Tình huống 14/15 • Thông báo thực tế sử dụng công cụ của nhóm mới",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "office",
                        tense: "present_perfect",
                        form: "negative",
                        explanation: "Dùng 'They've never used...' để báo trước rằng nhóm cần được hướng dẫn công cụ mới.",
                        vi: "Họ chưa bao giờ sử dụng phần mềm thiết kế này ở chỗ làm trước đây.",
                        sampleCasual: "They've never used this design software at work before.",
                        sampleFormal: "They have never used this design software at work before.",
                        ipa: "/ðeɪv ˈnevər juːzd ðɪs dɪˈzaɪn ˈsɒftwer æt wɜːrk bɪˈfɔːr/",
                        grammarHint: "Dùng 'They've never used' + 'this design software' ('software' không đếm được nên không thêm '-s') + 'at work before'.",
                        hints: [
                            {
                                "en": "used",
                                "vi": "đã sử dụng",
                                "hintForm": "used",
                                "lemma": "used",
                                "hintVi": "đã sử dụng",
                                "lemmaVi": "đã sử dụng"
                            },
                            {
                                "en": "design software",
                                "vi": "phần mềm thiết kế",
                                "hintForm": "design software",
                                "lemma": "design software",
                                "hintVi": "phần mềm thiết kế",
                                "lemmaVi": "phần mềm thiết kế"
                            },
                            {
                                "en": "at work",
                                "vi": "ở chỗ làm",
                                "hintForm": "at work",
                                "lemma": "at work",
                                "hintVi": "ở chỗ làm",
                                "lemmaVi": "ở chỗ làm"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "They haven't used this design software at work before." }
                        ],
                        keywords: ["they've", "never", "used", "design", "software", "work", "before"],
                        aiExplanation: {
                            "context_summary": "Câu thông tin rõ ràng ở văn phòng khi triển khai phần mềm mới hoặc chuẩn bị buổi đào tạo.",
                            "grammar_points": [
                                "'software' là danh từ KHÔNG đếm được — tuyệt đối không viết 'softwares' hay 'a software'.",
                                "Động từ 'use' (/juːz/) ở dạng quá khứ/V3 là 'used' đọc gọn 1 âm tiết với âm cuối /zd/: /juːzd/."
                            ],
                            "native_alternatives": [
                                { "en": "They're completely new to this design software at work.", "note_vi": "'be new to [cái gì]' = mới tinh, chưa từng dùng bao giờ." }
                            ],
                            "pro_tip": "Muốn đếm từng phần mềm riêng lẻ, dùng 'a piece of software' hoặc 'a design tool / app'."
                        }
                    },
                    {
                        id: "st7_01_15",
                        context: "Tình huống 15/15 • Khen ngợi hết lời một cuốn sách tâm đắc",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "daily",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng mẫu câu B1 cực hay: 'This is the + so sánh nhất + N + I've ever + V3' để khen trải nghiệm đỉnh nhất.",
                        vi: "Đây là cuốn sách truyền cảm hứng nhất mà mình từng đọc.",
                        sampleCasual: "This is the most inspiring book I've ever read.",
                        sampleFormal: "This is the most inspiring book that I have ever read.",
                        ipa: "/ðɪs ɪz ðə moʊst ɪnˈspaɪərɪŋ bʊk aɪv ˈevər red/",
                        grammarHint: "Kết hợp so sánh nhất 'the most inspiring book' với Hiện tại hoàn thành 'I've ever read' (chú ý 'read' V3 đọc là /red/).",
                        hints: [
                            {
                                "en": "most inspiring",
                                "vi": "truyền cảm hứng nhất",
                                "hintForm": "most inspiring",
                                "lemma": "most inspiring",
                                "hintVi": "truyền cảm hứng nhất",
                                "lemmaVi": "truyền cảm hứng nhất"
                            },
                            {
                                "en": "book",
                                "vi": "cuốn sách",
                                "hintForm": "book",
                                "lemma": "book",
                                "hintVi": "cuốn sách",
                                "lemmaVi": "cuốn sách"
                            },
                            {
                                "en": "read",
                                "vi": "đã đọc",
                                "hintForm": "read",
                                "lemma": "read",
                                "hintVi": "đã đọc",
                                "lemmaVi": "đã đọc"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "This is the most inspiring book that I've ever read." }
                        ],
                        keywords: ["most", "inspiring", "book", "i've", "ever", "read"],
                        aiExplanation: {
                            "context_summary": "Cấu trúc khen ngợi kinh điển ở trình độ B1 — áp dụng được cho sách, phim, món ăn, chuyến đi hay đồng nghiệp.",
                            "grammar_points": [
                                "Bình thường 'ever' đứng trong câu hỏi, nhưng sau SO SÁNH NHẤT ('the best / the most inspiring...'), ta dùng 'ever' trong câu khẳng định: 'the most inspiring book I've ever read'.",
                                "Động từ 'read' viết giống nhau cả 3 cột, nhưng ở cột 2 và 3 (V2/V3) phát âm là /red/ (giống màu đỏ 'red')."
                            ],
                            "native_alternatives": [
                                { "en": "That's hands down the most inspiring book I've ever read.", "note_vi": "'hands down' = chắc chắn không cần bàn cãi, rất hay trong văn nói." }
                            ],
                            "pro_tip": "Nhớ đọc đúng 'read' ở đây là /red/ (không đọc /riːd/) vì nó đang là V3 sau 'I've ever'!"
                        }
                    }
                ]
            },
            // =========================================================================
            // TRẠM 2: VIỆC VỪA XONG, ĐÃ HOÀN TẤT & CHƯA LÀM (JUST / ALREADY / YET)
            // =========================================================================
            {
                id: "struct_present_perfect_just_already_yet",
                number: 38,
                stageId: "stage_7",
                stage: "Chặng 7: Trải nghiệm, Thành tựu & Hiện tại hoàn thành",
                orderInStage: 2,
                level: "B1",
                topics: ["daily", "office", "food_shop", "travel", "interview"],
                title: "Việc vừa xong, Đã hoàn tất & Chưa làm (Just / Already / Yet)",
                shortName: "Vừa xong, Đã xong & Chưa làm (Just / Already / Yet)",
                formula: "(+) S + have/has + just/already + V3/ed  |  (-) S + haven't/hasn't + V3/ed + yet  |  (?) Have/Has + S + V3/ed + yet?",
                description: "Dùng thì Hiện tại hoàn thành kết hợp 'just', 'already' và 'yet' để cập nhật tiến độ công việc, báo việc vừa hoàn tất tức thì hoặc hỏi xem một việc đã làm xong hay chưa.",
                tips: [
                    "Vị trí chuẩn của bộ ba trạng từ: 'just' và 'already' đứng GIỮA 'have/has' và V3/ed ('I've just made...', 'We've already prepared...'); còn 'yet' luôn đứng CUỐI câu phủ định và câu hỏi.",
                    "Chức năng riêng biệt: 'just' = vừa mới xong tức thì; 'already' = đã xong rồi (thường sớm hơn người nghe nghĩ); 'yet' = vẫn chưa (trong câu phủ định) hoặc đã ... chưa (trong câu hỏi).",
                    "Không bao giờ dùng 'yet' trong câu khẳng định thông thường và không dùng 'already' trong câu phủ định ('I haven't received it yet', không nói 'I haven't already received it')."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st7_02_01",
                        context: "Tình huống 1/15 • Mời khách hoặc người nhà uống trà vừa pha",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "daily",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng 'I've just + V3' để thông báo hành động vừa hoàn tất ngay trước lúc nói.",
                        vi: "Mình vừa mới pha xong một ấm trà tươi.",
                        sampleCasual: "I've just made a pot of fresh tea.",
                        sampleFormal: "I have just made a pot of fresh tea.",
                        ipa: "/aɪv dʒʌst meɪd ə pɒt əv freʃ tiː/",
                        grammarHint: "Đặt 'just' giữa 'I've' và V3 'made' + cụm định lượng 'a pot of fresh tea'.",
                        hints: [
                            {
                                "en": "pot",
                                "vi": "ấm, bình",
                                "hintForm": "pot",
                                "lemma": "pot",
                                "hintVi": "ấm, bình",
                                "lemmaVi": "ấm, bình"
                            },
                            {
                                "en": "fresh tea",
                                "vi": "trà tươi, trà mới pha",
                                "hintForm": "fresh tea",
                                "lemma": "fresh tea",
                                "hintVi": "trà tươi, trà mới pha",
                                "lemmaVi": "trà tươi, trà mới pha"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I've just brewed a pot of fresh tea." }
                        ],
                        keywords: ["i've", "just", "made", "pot", "fresh", "tea"],
                        aiExplanation: {
                            "context_summary": "Câu mở lời ấm cúng khi mời người thân hoặc khách đến nhà dùng trà nóng.",
                            "grammar_points": [
                                "'just' đặt ngay sau 'have/has' và trước V3 ('made') để nhấn mạnh sự việc mới xảy ra vài giây hoặc vài phút trước.",
                                "Pha trà/cà phê trong giao tiếp hằng ngày dùng 'make tea / coffee' hoặc tinh tế hơn là 'brew tea'."
                            ],
                            "native_alternatives": [
                                { "en": "I just brewed a fresh pot of tea — would you like a cup?", "note_vi": "Cách nói thân mật thường gặp trong tiếng Anh-Mỹ." }
                            ],
                            "pro_tip": "Phân biệt: 'make' ở hiện tại (/meɪk/) chuyển sang V3 là 'made' (/meɪd/)."
                        }
                    },
                    {
                        id: "st7_02_02",
                        context: "Tình huống 2/15 • Nhắn tin báo bình an cho người nhà khi máy bay vừa đáp",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "travel",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Chia ngôi thứ ba số ít 'has just + V-ed' cho sự kiện vừa xảy ra trong chuyến đi.",
                        vi: "Chuyến bay của chúng mình vừa mới hạ cánh xuống sân bay.",
                        sampleCasual: "Our flight has just landed at the airport.",
                        sampleFormal: "Our flight has just landed at the airport.",
                        ipa: "/ˈaʊər flaɪt hæz dʒʌst ˈlændɪd æt ði ˈerpɔːrt/",
                        grammarHint: "Chủ ngữ số ít 'Our flight' dùng 'has just landed' + giới từ 'at' trước địa điểm cụ thể ('at the airport').",
                        hints: [
                            {
                                "en": "flight",
                                "vi": "chuyến bay",
                                "hintForm": "flight",
                                "lemma": "flight",
                                "hintVi": "chuyến bay",
                                "lemmaVi": "chuyến bay"
                            },
                            {
                                "en": "landed",
                                "vi": "đã hạ cánh",
                                "hintForm": "landed",
                                "lemma": "land",
                                "hintVi": "đã hạ cánh",
                                "lemmaVi": "đất đai, hạ cánh"
                            },
                            {
                                "en": "airport",
                                "vi": "sân bay",
                                "hintForm": "airport",
                                "lemma": "airport",
                                "hintVi": "sân bay",
                                "lemmaVi": "sân bay"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Our plane has just landed at the airport." }
                        ],
                        keywords: ["flight", "has", "just", "landed", "airport"],
                        aiExplanation: {
                            "context_summary": "Tin nhắn quen thuộc nhất ngay khi bạn tắt chế độ máy bay để báo người thân ra đón.",
                            "grammar_points": [
                                "Động từ 'land' kết thúc bằng âm /d/ nên khi thêm '-ed' ('landed') đọc thêm một âm tiết /ɪd/: /ˈlændɪd/.",
                                "Hạ cánh tại sân bay dùng giới từ 'at': 'land at the airport'."
                            ],
                            "native_alternatives": [
                                { "en": "We've just touched down at the airport!", "note_vi": "'touch down' = máy bay vừa chạm đường băng hạ cánh, rất sinh động." }
                            ],
                            "pro_tip": "Cặp động từ hàng không đi đôi: 'take off' (cất cánh) ↔ 'land' (hạ cánh)."
                        }
                    },
                    {
                        id: "st7_02_03",
                        context: "Tình huống 3/15 • Cập nhật tiến độ công việc ngay sau khi gửi file",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "office",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng 'She's just + V3' ('She has just sent') để báo nhanh đầu việc vừa hoàn thành.",
                        vi: "Cô ấy vừa mới gửi bản đề xuất đã cập nhật cho khách hàng.",
                        sampleCasual: "She's just sent the updated proposal to the client.",
                        sampleFormal: "She has just sent the updated proposal to the client.",
                        ipa: "/ʃiːz dʒʌst sent ði ˌʌpˈdeɪtɪd prəˈpoʊzl tə ðə ˈklaɪənt/",
                        grammarHint: "'She's' ở đây là 'She has' + 'just sent' (V3 của 'send') + 'the updated proposal to the client'.",
                        hints: [
                            {
                                "en": "updated proposal",
                                "vi": "bản đề xuất đã cập nhật",
                                "hintForm": "updated proposal",
                                "lemma": "updated proposal",
                                "hintVi": "bản đề xuất đã cập nhật",
                                "lemmaVi": "bản đề xuất đã cập nhật"
                            },
                            {
                                "en": "client",
                                "vi": "khách hàng",
                                "hintForm": "client",
                                "lemma": "client",
                                "hintVi": "khách hàng",
                                "lemmaVi": "khách hàng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "She's just emailed the updated proposal to the client." }
                        ],
                        keywords: ["she's", "just", "sent", "updated", "proposal", "client"],
                        aiExplanation: {
                            "context_summary": "Câu báo cáo ngắn gọn, rõ ràng trong nhóm làm việc khi một tài liệu quan trọng vừa được chuyển đi.",
                            "grammar_points": [
                                "Động từ bất quy tắc: 'send' → 'sent' → 'sent'.",
                                "Cấu trúc 'send [tài liệu] to [người nhận]': 'sent the updated proposal to the client'."
                            ],
                            "native_alternatives": [
                                { "en": "She just sent over the revised proposal to the client.", "note_vi": "'revised proposal' = bản đề xuất đã chỉnh sửa hoàn thiện." }
                            ],
                            "pro_tip": "Phát âm 'proposal' nhấn âm 2: /prəˈpoʊzl/."
                        }
                    },
                    {
                        id: "st7_02_04",
                        context: "Tình huống 4/15 • Kể cho bạn nghe về quán mới gần nhà",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "food_shop",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng 'They've just opened...' kết hợp cụm chỉ vị trí 'around the corner'.",
                        vi: "Họ vừa mới mở một tiệm bánh ấm cúng ngay góc phố.",
                        sampleCasual: "They've just opened a cozy bakery around the corner.",
                        sampleFormal: "They have just opened a cozy bakery around the corner.",
                        ipa: "/ðeɪv dʒʌst ˈoʊpənd ə ˈkoʊzi ˈbeɪkəri əˈraʊnd ðə ˈkɔːrnər/",
                        grammarHint: "Dùng 'They've just opened' + 'a cozy bakery' + cụm cố định 'around the corner' (ngay góc phố/ngay gần đây).",
                        hints: [
                            {
                                "en": "cozy bakery",
                                "vi": "tiệm bánh ấm cúng",
                                "hintForm": "cozy bakery",
                                "lemma": "cozy bakery",
                                "hintVi": "tiệm bánh ấm cúng",
                                "lemmaVi": "tiệm bánh ấm cúng"
                            },
                            {
                                "en": "around the corner",
                                "vi": "ngay góc phố, ngay gần đây",
                                "hintForm": "around the corner",
                                "lemma": "around the corner",
                                "hintVi": "ngay góc phố, ngay gần đây",
                                "lemmaVi": "ngay góc phố, ngay gần đây"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "They've just opened a cozy bakery just around the corner." }
                        ],
                        keywords: ["they've", "just", "opened", "cozy", "bakery", "corner"],
                        aiExplanation: {
                            "context_summary": "Câu rủ rê, giới thiệu địa điểm mới cực kỳ tự nhiên khi trò chuyện với bạn bè hay hàng xóm.",
                            "grammar_points": [
                                "Cụm 'around the corner' vừa dùng cho vị trí (ngay góc phố gần đây), vừa dùng cho thời gian (sắp đến rất gần).",
                                "Đuôi '-ed' của 'opened' đọc nhẹ thành /d/: /ˈoʊpənd/ (2 âm tiết, không đọc 'ô-pần-nịt')."
                            ],
                            "native_alternatives": [
                                { "en": "A really cozy bakery has just opened around the corner.", "note_vi": "Đưa 'A cozy bakery' lên làm chủ ngữ cũng rất tự nhiên." }
                            ],
                            "pro_tip": "Phát âm 'cozy' theo Anh-Mỹ là /ˈkoʊzi/ (Anh-Anh viết 'cosy')."
                        }
                    },
                    {
                        id: "st7_02_05",
                        context: "Tình huống 5/15 • Cập nhật khóa học mới nhất trong buổi phỏng vấn",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "interview",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng 'I've just finished...' để khoe khéo tinh thần chủ động cập nhật kiến thức mới gần đây.",
                        vi: "Mình vừa mới hoàn thành khóa học trực tuyến về phân tích dữ liệu.",
                        sampleCasual: "I've just finished an online course in data analysis.",
                        sampleFormal: "I have just completed an online course in data analysis.",
                        ipa: "/aɪv dʒʌst ˈfɪnɪʃt ən ˈɒnlaɪn kɔːrs ɪn ˈdeɪtə əˈnæləsɪs/",
                        grammarHint: "Dùng 'I've just finished' + 'an online course' (dùng 'an' trước 'online') + 'in data analysis'.",
                        hints: [
                            {
                                "en": "online course",
                                "vi": "khóa học trực tuyến",
                                "hintForm": "online course",
                                "lemma": "online course",
                                "hintVi": "khóa học trực tuyến",
                                "lemmaVi": "khóa học trực tuyến"
                            },
                            {
                                "en": "data analysis",
                                "vi": "phân tích dữ liệu",
                                "hintForm": "data analysis",
                                "lemma": "data analysis",
                                "hintVi": "phân tích dữ liệu",
                                "lemmaVi": "phân tích dữ liệu"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I've just completed an online course in data analysis." }
                        ],
                        keywords: ["i've", "just", "finished", "online", "course", "data", "analysis"],
                        aiExplanation: {
                            "context_summary": "Câu trả lời rất ghi điểm trong phỏng vấn vì cho thấy bạn liên tục tự nâng cấp kỹ năng mới nhất.",
                            "grammar_points": [
                                "Khóa học về lĩnh vực nào thường dùng giới từ 'in' (hoặc 'on'): 'a course in data analysis'.",
                                "Đuôi '-ed' của 'finished' đọc gọn thành âm /t/: /ˈfɪnɪʃt/."
                            ],
                            "native_alternatives": [
                                { "en": "I've recently completed an online course in data analysis.", "note_vi": "Dùng 'recently' nếu bạn đã học xong cách đây vài tuần." }
                            ],
                            "pro_tip": "Phát âm 'analysis' nhấn âm 2: /əˈnæləsɪs/."
                        }
                    },
                    {
                        id: "st7_02_06",
                        context: "Tình huống 6/15 • Báo tin cho bạn đi xem phim khỏi lo hết chỗ",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "daily",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng 'I've already + V-ed' để nhấn mạnh việc đã chuẩn bị xong xuôi từ trước.",
                        vi: "Mình đã đặt vé xem phim cho tối nay rồi.",
                        sampleCasual: "I've already booked the movie tickets for tonight.",
                        sampleFormal: "I have already booked the movie tickets for tonight.",
                        ipa: "/aɪv ɔːlˈredi bʊkt ðə ˈmuːvi ˈtɪkɪts fər təˈnaɪt/",
                        grammarHint: "Đặt 'already' giữa 'I've' và 'booked' + 'the movie tickets for tonight'.",
                        hints: [
                            {
                                "en": "booked",
                                "vi": "đã đặt trước",
                                "hintForm": "booked",
                                "lemma": "book",
                                "hintVi": "đã đặt trước",
                                "lemmaVi": "sách, đặt chỗ"
                            },
                            {
                                "en": "movie tickets",
                                "vi": "vé xem phim",
                                "hintForm": "movie tickets",
                                "lemma": "movie tickets",
                                "hintVi": "vé xem phim",
                                "lemmaVi": "vé xem phim"
                            },
                            {
                                "en": "tonight",
                                "vi": "tối nay",
                                "hintForm": "tonight",
                                "lemma": "tonight",
                                "hintVi": "tối nay",
                                "lemmaVi": "tối nay"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I've already bought the movie tickets for tonight." }
                        ],
                        keywords: ["i've", "already", "booked", "movie", "tickets", "tonight"],
                        aiExplanation: {
                            "context_summary": "Câu trấn an bạn bè rất đời thường khi hai người chốt lịch đi xem phim tối nay.",
                            "grammar_points": [
                                "'already' nhấn mạnh rằng hành động đã xong rồi — người kia không cần phải lo làm nữa.",
                                "Đuôi '-ed' của 'booked' đọc thành âm /t/: /bʊkt/."
                            ],
                            "native_alternatives": [
                                { "en": "No need to worry — I've already grabbed our movie tickets for tonight.", "note_vi": "Cách nói thân mật, thoải mái với bạn thân." }
                            ],
                            "pro_tip": "Phát âm 'already' nhấn âm 2: /ɔːlˈredi/."
                        }
                    },
                    {
                        id: "st7_02_07",
                        context: "Tình huống 7/15 • Báo tiến độ sẵn sàng trước cuộc họp quan trọng",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "office",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng 'We've already + V-ed' để báo cáo công việc đã hoàn tất trước thời hạn.",
                        vi: "Chúng mình đã chuẩn bị xong bài thuyết trình cho cuộc họp ngày mai rồi.",
                        sampleCasual: "We've already prepared the presentation for tomorrow's meeting.",
                        sampleFormal: "We have already prepared the presentation for tomorrow's meeting.",
                        ipa: "/wiːv ɔːlˈredi prɪˈperd ðə ˌprezənˈteɪʃn fər təˈmɒroʊz ˈmiːtɪŋ/",
                        grammarHint: "Dùng 'We've already prepared' + 'the presentation' + sở hữu cách thời gian 'for tomorrow's meeting'.",
                        hints: [
                            {
                                "en": "prepared",
                                "vi": "đã chuẩn bị",
                                "hintForm": "prepared",
                                "lemma": "prepare",
                                "hintVi": "đã chuẩn bị",
                                "lemmaVi": "chuẩn bị"
                            },
                            {
                                "en": "presentation",
                                "vi": "bài thuyết trình",
                                "hintForm": "presentation",
                                "lemma": "presentation",
                                "hintVi": "bài thuyết trình",
                                "lemmaVi": "bài thuyết trình"
                            },
                            {
                                "en": "tomorrow's meeting",
                                "vi": "cuộc họp ngày mai",
                                "hintForm": "tomorrow's meeting",
                                "lemma": "tomorrow's meeting",
                                "hintVi": "cuộc họp ngày mai",
                                "lemmaVi": "cuộc họp ngày mai"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "We've already finished preparing the presentation for tomorrow's meeting." }
                        ],
                        keywords: ["we've", "already", "prepared", "presentation", "tomorrow's", "meeting"],
                        aiExplanation: {
                            "context_summary": "Câu cập nhật đầy chủ động và tin cậy giúp quản lý yên tâm trước buổi họp ngày mai.",
                            "grammar_points": [
                                "Sở hữu cách với danh từ thời gian rất gọn và tự nhiên: 'tomorrow's meeting' (cuộc họp ngày mai), 'today's schedule' (lịch hôm nay).",
                                "'prepared' đọc gọn 2 âm tiết với âm cuối /d/: /prɪˈperd/."
                            ],
                            "native_alternatives": [
                                { "en": "The presentation for tomorrow's meeting is already good to go.", "note_vi": "'good to go' = đã sẵn sàng 100%, rất phổ biến ở văn phòng Mỹ." }
                            ],
                            "pro_tip": "Dùng 'tomorrow's meeting' gọn và tự nhiên hơn nhiều so với 'the meeting of tomorrow'."
                        }
                    },
                    {
                        id: "st7_02_08",
                        context: "Tình huống 8/15 • Từ chối nhẹ lời rủ đi ăn trưa vì đã ăn trước rồi",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "food_shop",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Luyện cấu trúc 'have already had' (trợ động từ 'have' đi cùng V3 'had' mang nghĩa đã ăn).",
                        vi: "Cảm ơn bạn nhé, nhưng mình đã ăn trưa cùng đồng nghiệp rồi.",
                        sampleCasual: "Thanks, but I've already had lunch with my coworkers.",
                        sampleFormal: "Thank you, but I have already had lunch with my colleagues.",
                        ipa: "/θæŋks bʌt aɪv ɔːlˈredi hæd lʌntʃ wɪð maɪ ˈkoʊwɜːrkərz/",
                        grammarHint: "Dùng 'I've already had lunch' (không có 'the' trước 'lunch') + 'with my coworkers'.",
                        hints: [
                            {
                                "en": "had lunch",
                                "vi": "đã ăn trưa",
                                "hintForm": "had lunch",
                                "lemma": "had lunch",
                                "hintVi": "đã ăn trưa",
                                "lemmaVi": "đã ăn trưa"
                            },
                            {
                                "en": "coworkers",
                                "vi": "các đồng nghiệp",
                                "hintForm": "coworkers",
                                "lemma": "coworkers",
                                "hintVi": "các đồng nghiệp",
                                "lemmaVi": "các đồng nghiệp"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Thanks, but I've already eaten lunch with my coworkers." }
                        ],
                        keywords: ["thanks", "i've", "already", "had", "lunch", "coworkers"],
                        aiExplanation: {
                            "context_summary": "Câu đáp lại lịch sự, tự nhiên khi có bạn rủ đi ăn đúng lúc bạn vừa dùng bữa xong.",
                            "grammar_points": [
                                "Đừng ngại cụm 'I've already had...': chữ ''ve' (have) là trợ động từ của Hiện tại hoàn thành, còn 'had' là V3 của động từ chính 'have lunch' (ăn trưa).",
                                "Trước tên bữa ăn ('lunch', 'breakfast', 'dinner') không dùng mạo từ."
                            ],
                            "native_alternatives": [
                                { "en": "Thanks for asking, but I've already grabbed lunch with my coworkers.", "note_vi": "'Thanks for asking' làm lời từ chối càng thêm thân thiện." }
                            ],
                            "pro_tip": "Cả 'coworkers' (Mỹ) và 'colleagues' (phổ biến toàn cầu) đều mang nghĩa đồng nghiệp."
                        }
                    },
                    {
                        id: "st7_02_09",
                        context: "Tình huống 9/15 • Cập nhật tình hình bạn đồng hành đã tới khách sạn trước",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "travel",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Nối hai phân từ V-ed sau 'He's already' bằng 'and' ('checked into ... and unpacked ...').",
                        vi: "Anh ấy đã nhận phòng khách sạn và dỡ hành lý xong rồi.",
                        sampleCasual: "He's already checked into the hotel and unpacked his bags.",
                        sampleFormal: "He has already checked into the hotel and unpacked his bags.",
                        ipa: "/hiːz ɔːlˈredi tʃekt ˈɪntuː ðə hoʊˈtel ənd ʌnˈpækt hɪz bæɡz/",
                        grammarHint: "Dùng cụm 'checked into the hotel' (nhận phòng khách sạn) nối bằng 'and' với V-ed 'unpacked his bags'.",
                        hints: [
                            {
                                "en": "checked into",
                                "vi": "đã nhận phòng",
                                "hintForm": "checked into",
                                "lemma": "checked into",
                                "hintVi": "đã nhận phòng",
                                "lemmaVi": "đã nhận phòng"
                            },
                            {
                                "en": "hotel",
                                "vi": "khách sạn",
                                "hintForm": "hotel",
                                "lemma": "hotel",
                                "hintVi": "khách sạn",
                                "lemmaVi": "khách sạn"
                            },
                            {
                                "en": "unpacked",
                                "vi": "đã dỡ hành lý",
                                "hintForm": "unpacked",
                                "lemma": "unpacked",
                                "hintVi": "đã dỡ hành lý",
                                "lemmaVi": "đã dỡ hành lý"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "He's already checked in at the hotel and unpacked his bags." }
                        ],
                        keywords: ["he's", "already", "checked", "into", "hotel", "unpacked", "bags"],
                        aiExplanation: {
                            "context_summary": "Câu giao tiếp du lịch rất thực tế khi hai nhóm đến khách sạn lệch giờ nhau.",
                            "grammar_points": [
                                "Cặp cụm động từ khách sạn chuẩn: 'check into a hotel' (nhận phòng) ↔ 'check out of a hotel' (trả phòng).",
                                "Chỉ cần đặt 'He's already' một lần cho cả hai động từ V-ed song song: 'checked into' và 'unpacked'."
                            ],
                            "native_alternatives": [
                                { "en": "He's already settled into his hotel room and unpacked.", "note_vi": "'settle into' = ổn định chỗ nghỉ ngơi thoải mái." }
                            ],
                            "pro_tip": "Tiền tố 'un-' đảo ngược nghĩa động từ: 'pack' (xếp đồ vào vali) ↔ 'unpack' (dỡ đồ ra khỏi vali)."
                        }
                    },
                    {
                        id: "st7_02_10",
                        context: "Tình huống 10/15 • Thông báo chưa nhận được hồi âm từ đối tác",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "office",
                        tense: "present_perfect",
                        form: "negative",
                        explanation: "Dùng câu phủ định 'I haven't + V-ed ... yet' để nói việc mong chờ đến giờ vẫn chưa xảy ra.",
                        vi: "Mình vẫn chưa nhận được phản hồi nào cho email của mình.",
                        sampleCasual: "I haven't received a reply to my email yet.",
                        sampleFormal: "I have not received a reply to my email yet.",
                        ipa: "/aɪ ˈhævnt rɪˈsiːvd ə rɪˈplaɪ tə maɪ ˈiːmeɪl jet/",
                        grammarHint: "Đặt 'yet' ở CUỐI câu phủ định; danh từ 'reply' đi với giới từ 'to' ('a reply to my email').",
                        hints: [
                            {
                                "en": "received",
                                "vi": "đã nhận được",
                                "hintForm": "received",
                                "lemma": "receive",
                                "hintVi": "đã nhận được",
                                "lemmaVi": "nhận được"
                            },
                            {
                                "en": "reply",
                                "vi": "thư phản hồi, câu trả lời",
                                "hintForm": "reply",
                                "lemma": "reply",
                                "hintVi": "thư phản hồi, câu trả lời",
                                "lemmaVi": "thư phản hồi, câu trả lời"
                            },
                            {
                                "en": "email",
                                "vi": "thư điện tử, email",
                                "hintForm": "email",
                                "lemma": "email",
                                "hintVi": "thư điện tử, email",
                                "lemmaVi": "thư điện tử, email"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I haven't gotten a reply to my email yet." }
                        ],
                        keywords: ["haven't", "received", "reply", "email", "yet"],
                        aiExplanation: {
                            "context_summary": "Câu nói văn phòng dùng thường xuyên khi theo dõi tiến độ trao đổi với khách hàng hoặc bộ phận khác.",
                            "grammar_points": [
                                "Cụm giới từ cố định: 'a reply to [email / message]' (phản hồi cho thư/tin nhắn nào) — KHÔNG dùng 'reply for'.",
                                "'yet' đứng ở cuối câu phủ định mang nghĩa 'tính đến lúc này vẫn chưa (nhưng vẫn đang chờ)'."
                            ],
                            "native_alternatives": [
                                { "en": "I haven't heard back on my email yet.", "note_vi": "'hear back' = nhận được hồi âm, cực kỳ phổ biến ở công sở." }
                            ],
                            "pro_tip": "Phát âm 'received' nhấn âm 2, đọc gọn 2 âm tiết với âm cuối /vd/: /rɪˈsiːvd/."
                        }
                    },
                    {
                        id: "st7_02_11",
                        context: "Tình huống 11/15 • Trả lời khi bạn hỏi kế hoạch đi chơi cuối tuần",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "daily",
                        tense: "present_perfect",
                        form: "negative",
                        explanation: "Kết hợp 'haven't decided + where to go' với 'yet' ở cuối câu để nói vẫn đang cân nhắc.",
                        vi: "Chúng mình vẫn chưa quyết định đi đâu vào cuối tuần này.",
                        sampleCasual: "We haven't decided where to go this weekend yet.",
                        sampleFormal: "We have not decided where to go this weekend yet.",
                        ipa: "/wiː ˈhævnt dɪˈsaɪdɪd wer tə ɡoʊ ðɪs ˈwiːkend jet/",
                        grammarHint: "Dùng cụm gọn 'decided where to go' + 'this weekend' + đặt 'yet' ở cuối câu.",
                        hints: [
                            {
                                "en": "decided",
                                "vi": "đã quyết định",
                                "hintForm": "decided",
                                "lemma": "decide",
                                "hintVi": "đã quyết định",
                                "lemmaVi": "quyết định"
                            },
                            {
                                "en": "this weekend",
                                "vi": "cuối tuần này",
                                "hintForm": "this weekend",
                                "lemma": "this weekend",
                                "hintVi": "cuối tuần này",
                                "lemmaVi": "cuối tuần này"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "We haven't decided where we're going this weekend yet." }
                        ],
                        keywords: ["haven't", "decided", "where", "go", "weekend", "yet"],
                        aiExplanation: {
                            "context_summary": "Câu giao tiếp hằng ngày cực kỳ tự nhiên khi gia đình hoặc nhóm bạn vẫn đang bàn điểm đi chơi.",
                            "grammar_points": [
                                "Cấu trúc 'decide + Wh- + to V' ('decide where to go', 'decide what to eat') rất gọn và thông dụng ở trình độ A2–B1.",
                                "Động từ 'decide' kết thúc bằng âm /d/ nên 'decided' đọc đuôi /ɪd/: /dɪˈsaɪdɪd/."
                            ],
                            "native_alternatives": [
                                { "en": "We haven't made up our minds about this weekend yet.", "note_vi": "'make up one's mind' = đưa ra quyết định cuối cùng." }
                            ],
                            "pro_tip": "Không thêm giới từ 'on' trước 'this weekend'."
                        }
                    },
                    {
                        id: "st7_02_12",
                        context: "Tình huống 12/15 • Trao đổi nhỏ ở bàn ăn khi chờ đồ ăn hơi lâu",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "food_shop",
                        tense: "present_perfect",
                        form: "negative",
                        explanation: "Luyện động từ bất quy tắc 'bring → brought' trong câu phủ định với 'yet'.",
                        vi: "Họ vẫn chưa mang món chính ra cho chúng mình.",
                        sampleCasual: "They haven't brought our main dishes yet.",
                        sampleFormal: "They have not brought our main courses yet.",
                        ipa: "/ðeɪ ˈhævnt brɔːt ˈaʊər meɪn ˈdɪʃɪz jet/",
                        grammarHint: "Phân từ 2 (V3) của 'bring' là 'brought' (KHÔNG viết 'bringed') + 'our main dishes yet'.",
                        hints: [
                            {
                                "en": "brought",
                                "vi": "đã mang ra",
                                "hintForm": "brought",
                                "lemma": "bring",
                                "hintVi": "đã mang ra",
                                "lemmaVi": "mang lại, đem theo"
                            },
                            {
                                "en": "main dishes",
                                "vi": "các món chính",
                                "hintForm": "main dishes",
                                "lemma": "main dishes",
                                "hintVi": "các món chính",
                                "lemmaVi": "các món chính"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "They haven't brought our main courses yet." }
                        ],
                        keywords: ["haven't", "brought", "main", "dishes", "yet"],
                        aiExplanation: {
                            "context_summary": "Câu giao tiếp thực tế tại nhà hàng khi đã ăn xong món khai vị nhưng món chính chưa lên.",
                            "grammar_points": [
                                "Ba cột động từ bất quy tắc hay bị nhầm với 'buy': 'bring' → 'brought' (/brɔːt/, có chữ 'r'); còn 'buy' → 'bought' (/bɔːt/, không có chữ 'r').",
                                "Món chính trong thực đơn gọi là 'main dish' (phổ biến) hoặc 'main course' (trang trọng hơn)."
                            ],
                            "native_alternatives": [
                                { "en": "Our main dishes haven't come out yet.", "note_vi": "'come out' = được bưng từ bếp ra bàn, cách nói rất bản xứ." }
                            ],
                            "pro_tip": "Phát âm 'dishes' có 2 âm tiết rõ đuôi /ɪz/: /ˈdɪʃɪz/."
                        }
                    },
                    {
                        id: "st7_02_13",
                        context: "Tình huống 13/15 • Hỏi người nhà về các hóa đơn sinh hoạt trong tháng",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "daily",
                        tense: "present_perfect",
                        form: "question",
                        explanation: "Đặt câu hỏi 'Have you + V3 ... yet?' để kiểm tra một đầu việc định kỳ đã làm xong chưa.",
                        vi: "Bạn đã thanh toán hóa đơn tiền điện tháng này chưa?",
                        sampleCasual: "Have you paid the electricity bill this month yet?",
                        sampleFormal: "Have you paid the electricity bill for this month yet?",
                        ipa: "/hæv juː peɪd ði ɪˌlekˈtrɪsəti bɪl ðɪs mʌnθ jet/",
                        grammarHint: "V3 của 'pay' là 'paid' (KHÔNG viết 'payed') + 'the electricity bill this month' + 'yet?' ở cuối câu.",
                        hints: [
                            {
                                "en": "paid",
                                "vi": "đã thanh toán, đã trả",
                                "hintForm": "paid",
                                "lemma": "pay",
                                "hintVi": "đã thanh toán, đã trả",
                                "lemmaVi": "trả tiền, thanh toán"
                            },
                            {
                                "en": "electricity bill",
                                "vi": "hóa đơn tiền điện",
                                "hintForm": "electricity bill",
                                "lemma": "electricity bill",
                                "hintVi": "hóa đơn tiền điện",
                                "lemmaVi": "hóa đơn tiền điện"
                            },
                            {
                                "en": "this month",
                                "vi": "tháng này",
                                "hintForm": "this month",
                                "lemma": "this month",
                                "hintVi": "tháng này",
                                "lemmaVi": "tháng này"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Have you paid the electric bill this month yet?" }
                        ],
                        keywords: ["have", "paid", "electricity", "bill", "month", "yet"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi sinh hoạt gia đình siêu thiết thực vào dịp cuối tháng đóng các khoản chi phí cố định.",
                            "grammar_points": [
                                "Ba cột bất quy tắc: 'pay' → 'paid' → 'paid' (/peɪd/).",
                                "Hóa đơn tiền điện gọi là 'electricity bill' (phổ biến toàn cầu) hoặc 'electric bill' (thông dụng ở Mỹ)."
                            ],
                            "native_alternatives": [
                                { "en": "Did you pay this month's electricity bill yet?", "note_vi": "Trong văn nói tiếng Anh-Mỹ, người ta cũng hay dùng Quá khứ đơn với 'yet'." }
                            ],
                            "pro_tip": "Chú ý đọc 'the' trước 'electricity' là /ði/: /ði ɪˌlekˈtrɪsəti bɪl/."
                        }
                    },
                    {
                        id: "st7_02_14",
                        context: "Tình huống 14/15 • Hỏi nhắc bạn đồng hành tối trước ngày bay sớm",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "travel",
                        tense: "present_perfect",
                        form: "question",
                        explanation: "Dùng 'Have you packed ... yet?' để hỏi thăm việc chuẩn bị trước chuyến đi.",
                        vi: "Bạn đã thu xếp xong hành lý cho chuyến bay sáng mai chưa?",
                        sampleCasual: "Have you packed your suitcase for tomorrow's flight yet?",
                        sampleFormal: "Have you packed your suitcase for tomorrow's flight yet?",
                        ipa: "/hæv juː pækt jʊr ˈsuːtkeɪs fər təˈmɒroʊz flaɪt jet/",
                        grammarHint: "Dùng 'Have you packed your suitcase' + 'for tomorrow's flight' + đặt 'yet?' ở cuối câu.",
                        hints: [
                            {
                                "en": "packed",
                                "vi": "đã đóng gói, xếp đồ",
                                "hintForm": "packed",
                                "lemma": "packed",
                                "hintVi": "đã đóng gói, xếp đồ",
                                "lemmaVi": "đã đóng gói, xếp đồ"
                            },
                            {
                                "en": "suitcase",
                                "vi": "chiếc vali",
                                "hintForm": "suitcase",
                                "lemma": "suitcase",
                                "hintVi": "chiếc vali",
                                "lemmaVi": "chiếc vali"
                            },
                            {
                                "en": "tomorrow's flight",
                                "vi": "chuyến bay ngày mai",
                                "hintForm": "tomorrow's flight",
                                "lemma": "tomorrow's flight",
                                "hintVi": "chuyến bay ngày mai",
                                "lemmaVi": "chuyến bay ngày mai"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Have you packed your bags for tomorrow's flight yet?" }
                        ],
                        keywords: ["have", "packed", "suitcase", "tomorrow's", "flight", "yet"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi nhắc nhẹ rất quen thuộc vào buổi tối trước mỗi chuyến du lịch hay công tác.",
                            "grammar_points": [
                                "Đuôi '-ed' sau âm /k/ của 'packed' đọc gọn thành âm /t/: /pækt/ (1 âm tiết).",
                                "Trả lời ngắn gọn: 'Yes, I already have!' (Rồi, mình xếp xong rồi!) hoặc 'No, not yet.' (Chưa đâu.)."
                            ],
                            "native_alternatives": [
                                { "en": "Are you all packed for tomorrow's flight yet?", "note_vi": "'be all packed' = xếp xong hết hành lý sẵn sàng lên đường." }
                            ],
                            "pro_tip": "Nhớ phản xạ trả lời cực gọn cho câu hỏi có 'yet': 'Not yet!' (Vẫn chưa!)."
                        }
                    },
                    {
                        id: "st7_02_15",
                        context: "Tình huống 15/15 • Hỏi thăm bạn đang chờ kết quả sau vòng phỏng vấn cuối",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "interview",
                        tense: "present_perfect",
                        form: "question",
                        explanation: "Dùng 'Have they sent you ... yet?' để hỏi thăm tin tức thư mời làm việc.",
                        vi: "Họ đã gửi cho bạn thư mời làm việc chính thức chưa?",
                        sampleCasual: "Have they sent you the official job offer yet?",
                        sampleFormal: "Have they sent you the official job offer yet?",
                        ipa: "/hæv ðeɪ sent juː ði əˈfɪʃl dʒɒb ˈɒfər jet/",
                        grammarHint: "Đảo 'Have' lên đầu câu: 'Have they sent you' (V3 'sent') + 'the official job offer yet?'.",
                        hints: [
                            {
                                "en": "sent",
                                "vi": "đã gửi",
                                "hintForm": "sent",
                                "lemma": "send",
                                "hintVi": "đã gửi",
                                "lemmaVi": "gửi"
                            },
                            {
                                "en": "official job offer",
                                "vi": "thư mời làm việc chính thức",
                                "hintForm": "official job offer",
                                "lemma": "official job offer",
                                "hintVi": "thư mời làm việc chính thức",
                                "lemmaVi": "thư mời làm việc chính thức"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Have they sent you the formal job offer yet?" }
                        ],
                        keywords: ["have", "sent", "official", "job", "offer", "yet"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi thăm rất thực tế dành cho bạn bè vừa vượt qua vòng phỏng vấn cuối cùng.",
                            "grammar_points": [
                                "Cụm từ chuyên ngành tuyển dụng: 'official job offer' (hoặc 'offer letter') = thư mời nhận việc chính thức kèm lương thưởng.",
                                "Đặt 'yet' ở cuối câu hỏi để hỏi xem sự việc mong đợi đã diễn ra tính tới thời điểm này chưa."
                            ],
                            "native_alternatives": [
                                { "en": "Have you received the official offer letter from them yet?", "note_vi": "Đổi sang chủ ngữ 'you' với động từ 'receive' cũng rất tự nhiên." }
                            ],
                            "pro_tip": "Phát âm 'official' nhấn âm 2: /əˈfɪʃl/."
                        }
                    }
                ]
            },
            // =========================================================================
            // TRẠM 3: THỜI GIAN KÉO DÀI ĐẾN HIỆN TẠI (FOR / SINCE / HOW LONG HAVE YOU...?)
            // =========================================================================
            {
                id: "struct_present_perfect_for_since_how_long",
                number: 39,
                stageId: "stage_7",
                stage: "Chặng 7: Trải nghiệm, Thành tựu & Hiện tại hoàn thành",
                orderInStage: 3,
                level: "B1",
                topics: ["daily", "office", "food_shop", "travel", "interview"],
                title: "Thời gian kéo dài đến hiện tại (For / Since / How long have you...?)",
                shortName: "Khoảng thời gian đến nay (For / Since / How long)",
                formula: "(+) S + have/has + V3/ed + for [khoảng] / since [mốc]  |  (-) S + haven't/hasn't + V3/ed + for/since...  |  (?) How long + have/has + S + V3/ed?",
                description: "Dùng thì Hiện tại hoàn thành với 'for', 'since' và câu hỏi 'How long...?' để nói về những việc, trạng thái hoặc mối quan hệ bắt đầu trong quá khứ và vẫn tiếp diễn đến hiện tại.",
                tips: [
                    "Phân biệt cực dễ giữa 'for' và 'since': 'for' đi với KHOẢNG thời gian đếm được ('for five years', 'for two months', 'for years'), còn 'since' đi với MỐC bắt đầu ('since 2019', 'since last summer', 'since I graduated').",
                    "Khi nói một việc bắt đầu từ quá khứ và VẪN còn đúng ở hiện tại (sống ở đâu, quen ai, làm nghề gì...), tiếng Anh dùng Hiện tại hoàn thành ('I've lived here for five years') chứ KHÔNG dùng Hiện tại đơn ('I live here for five years').",
                    "Sau 'since' nếu là một mệnh đề đầy đủ thì động từ chia ở QUÁ KHỨ ĐƠN: 'since I graduated', 'since we met'."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st7_03_01",
                        context: "Tình huống 1/15 • Giới thiệu nơi ở hiện tại khi trò chuyện làm quen",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "daily",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng 'I've lived ... for + khoảng thời gian' để nói bạn đã và vẫn đang sống ở đó bao lâu.",
                        vi: "Mình đã sống ở khu dân cư yên tĩnh này được năm năm rồi.",
                        sampleCasual: "I've lived in this quiet neighborhood for five years.",
                        sampleFormal: "I have lived in this quiet neighborhood for five years.",
                        ipa: "/aɪv lɪvd ɪn ðɪs ˈkwaɪət ˈneɪbərhʊd fər faɪv jɪrz/",
                        grammarHint: "Dùng Hiện tại hoàn thành 'I've lived in' (không dùng 'I live') + 'for five years' (khoảng thời gian dùng 'for').",
                        hints: [
                            {
                                "en": "lived",
                                "vi": "đã sống",
                                "hintForm": "lived",
                                "lemma": "live",
                                "hintVi": "đã sống",
                                "lemmaVi": "sống, ở"
                            },
                            {
                                "en": "quiet neighborhood",
                                "vi": "khu dân cư yên tĩnh",
                                "hintForm": "quiet neighborhood",
                                "lemma": "quiet neighborhood",
                                "hintVi": "khu dân cư yên tĩnh",
                                "lemmaVi": "khu dân cư yên tĩnh"
                            },
                            {
                                "en": "five years",
                                "vi": "năm năm",
                                "hintForm": "five years",
                                "lemma": "five years",
                                "hintVi": "năm năm",
                                "lemmaVi": "năm năm"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I've lived in this quiet area for five years." }
                        ],
                        keywords: ["i've", "lived", "quiet", "neighborhood", "for", "five", "years"],
                        aiExplanation: {
                            "context_summary": "Câu giới thiệu chỗ ở tự nhiên, chuẩn xác nhất khi trò chuyện với bạn mới hoặc đồng nghiệp.",
                            "grammar_points": [
                                "'five years' là khoảng thời gian (đếm được bao lâu) nên bắt buộc dùng giới từ 'for'.",
                                "Phát âm 'lived' gọn 1 âm tiết với âm cuối /vd/: /lɪvd/."
                            ],
                            "native_alternatives": [
                                { "en": "I've been living in this quiet neighborhood for five years.", "note_vi": "Dùng Hiện tại hoàn thành tiếp diễn (sẽ luyện sâu ở Trạm 7.5) cũng hoàn toàn tự nhiên với 'live'." }
                            ],
                            "pro_tip": "Phân biệt rõ: 'quiet' /ˈkwaɪət/ (yên tĩnh) và 'quite' /kwaɪt/ (khá là)."
                        }
                    },
                    {
                        id: "st7_03_02",
                        context: "Tình huống 2/15 • Giới thiệu thâm niên nghề nghiệp của đồng nghiệp",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "office",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng 'She's worked as + nghề nghiệp + for...' để nói kinh nghiệm làm nghề tính đến nay.",
                        vi: "Cô ấy đã làm nhà thiết kế đồ họa được hơn sáu năm rồi.",
                        sampleCasual: "She's worked as a graphic designer for over six years.",
                        sampleFormal: "She has worked as a graphic designer for over six years.",
                        ipa: "/ʃiːz wɜːrkt æz ə ˈɡræfɪk dɪˈzaɪnər fər ˈoʊvər sɪks jɪrz/",
                        grammarHint: "Làm nghề gì dùng 'worked as a + nghề nghiệp' ('worked as a graphic designer') + 'for over six years'.",
                        hints: [
                            {
                                "en": "worked as",
                                "vi": "làm việc với vai trò",
                                "hintForm": "worked as",
                                "lemma": "worked as",
                                "hintVi": "làm việc với vai trò",
                                "lemmaVi": "làm việc với vai trò"
                            },
                            {
                                "en": "graphic designer",
                                "vi": "nhà thiết kế đồ họa",
                                "hintForm": "graphic designer",
                                "lemma": "graphic designer",
                                "hintVi": "nhà thiết kế đồ họa",
                                "lemmaVi": "nhà thiết kế đồ họa"
                            },
                            {
                                "en": "over six years",
                                "vi": "hơn sáu năm",
                                "hintForm": "over six years",
                                "lemma": "over six years",
                                "hintVi": "hơn sáu năm",
                                "lemmaVi": "hơn sáu năm"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "She's worked as a graphic designer for more than six years." }
                        ],
                        keywords: ["she's", "worked", "graphic", "designer", "for", "over", "six", "years"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu chuẩn để giới thiệu kinh nghiệm chuyên môn của bản thân hoặc đồng nghiệp trong công việc.",
                            "grammar_points": [
                                "Cụm cố định chỉ chức danh/nghề nghiệp: 'work as a/an + nghề nghiệp' (nhớ luôn có mạo từ 'a/an' trước danh từ nghề số ít).",
                                "'for over six years' = 'for more than six years' (được hơn 6 năm)."
                            ],
                            "native_alternatives": [
                                { "en": "She's been a graphic designer for over six years.", "note_vi": "Cách nói ngắn gọn dùng 'has been + nghề nghiệp'." }
                            ],
                            "pro_tip": "Trong câu này 'She's' là viết tắt của 'She has' (vì theo sau là động từ V-ed 'worked')."
                        }
                    },
                    {
                        id: "st7_03_03",
                        context: "Tình huống 3/15 • Kể về tình bạn gắn bó lâu năm",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "daily",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Luyện động từ trạng thái 'know → known' với 'for' (động từ 'know' KHÔNG chia dạng tiếp diễn '-ing').",
                        vi: "Chúng mình đã quen biết nhau được hơn mười năm rồi.",
                        sampleCasual: "We've known each other for more than ten years.",
                        sampleFormal: "We have known each other for more than ten years.",
                        ipa: "/wiːv noʊn iːtʃ ˈʌðər fər mɔːr ðæn ten jɪrz/",
                        grammarHint: "V3 của 'know' là 'known' (không dùng 'knowing') + 'each other' (lẫn nhau) + 'for more than ten years'.",
                        hints: [
                            {
                                "en": "known",
                                "vi": "đã quen biết",
                                "hintForm": "known",
                                "lemma": "know",
                                "hintVi": "đã quen biết",
                                "lemmaVi": "biết, quen biết"
                            },
                            {
                                "en": "each other",
                                "vi": "nhau, lẫn nhau",
                                "hintForm": "each other",
                                "lemma": "each other",
                                "hintVi": "nhau, lẫn nhau",
                                "lemmaVi": "nhau, lẫn nhau"
                            },
                            {
                                "en": "ten years",
                                "vi": "mười năm",
                                "hintForm": "ten years",
                                "lemma": "ten years",
                                "hintVi": "mười năm",
                                "lemmaVi": "mười năm"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "We've known each other for over ten years." }
                        ],
                        keywords: ["we've", "known", "each", "other", "for", "ten", "years"],
                        aiExplanation: {
                            "context_summary": "Câu nói ấm áp rất hay dùng khi giới thiệu bạn thân hoặc đồng nghiệp gắn bó lâu năm.",
                            "grammar_points": [
                                "'know' là động từ trạng thái (stative verb) nên TUYỆT ĐỐI không chia tiếp diễn ('We have been knowing' là SAI — luôn dùng 'We've known').",
                                "Ba cột bất quy tắc: 'know' (/noʊ/) → 'knew' (/nuː/) → 'known' (/noʊn/, chữ 'k' câm)."
                            ],
                            "native_alternatives": [
                                { "en": "We've been friends for over a decade.", "note_vi": "'a decade' = một thập kỷ (10 năm), nghe rất tự nhiên." }
                            ],
                            "pro_tip": "Chữ 'k' ở đầu 'known' hoàn toàn CÂM — đọc là /noʊn/."
                        }
                    },
                    {
                        id: "st7_03_04",
                        context: "Tình huống 4/15 • Giới thiệu một quán ăn lâu đời cho bạn bè",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "food_shop",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng 'has been open for...' để nói một cửa hàng hay nhà hàng đã hoạt động bền bỉ bao lâu.",
                        vi: "Nhà hàng gia đình này đã mở cửa được gần ba mươi năm rồi.",
                        sampleCasual: "This family restaurant has been open for nearly thirty years.",
                        sampleFormal: "This family restaurant has been open for nearly thirty years.",
                        ipa: "/ðɪs ˈfæməli ˈrestrɒnt hæz bɪn ˈoʊpən fər ˈnɪrli ˈθɜːrti jɪrz/",
                        grammarHint: "Dùng 'has been open' (trạng thái mở cửa hoạt động liên tục đến nay) + 'for nearly thirty years'.",
                        hints: [
                            {
                                "en": "family restaurant",
                                "vi": "nhà hàng gia đình",
                                "hintForm": "family restaurant",
                                "lemma": "family restaurant",
                                "hintVi": "nhà hàng gia đình",
                                "lemmaVi": "nhà hàng gia đình"
                            },
                            {
                                "en": "open",
                                "vi": "mở cửa, hoạt động",
                                "hintForm": "open",
                                "lemma": "open",
                                "hintVi": "mở cửa, hoạt động",
                                "lemmaVi": "mở cửa, hoạt động"
                            },
                            {
                                "en": "nearly thirty years",
                                "vi": "gần ba mươi năm",
                                "hintForm": "nearly thirty years",
                                "lemma": "nearly thirty years",
                                "hintVi": "gần ba mươi năm",
                                "lemmaVi": "gần ba mươi năm"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "This family restaurant has been open for almost thirty years." }
                        ],
                        keywords: ["family", "restaurant", "has", "been", "open", "for", "nearly", "thirty"],
                        aiExplanation: {
                            "context_summary": "Câu giới thiệu đầy sức thuyết phục khi dẫn bạn bè hoặc khách du lịch đi ăn quán ngon lâu năm.",
                            "grammar_points": [
                                "'has been open' nhấn mạnh trạng thái kinh doanh duy trì xuyên suốt gần 30 năm đến tận hôm nay (khác 'opened 30 years ago' chỉ nêu khoảnh khắc khai trương).",
                                "'nearly' và 'almost' đều mang nghĩa 'gần như / suýt soát'."
                            ],
                            "native_alternatives": [
                                { "en": "This family-run restaurant has been around for nearly thirty years.", "note_vi": "'be around for...' = tồn tại, hoạt động lâu đời — cực kỳ bản xứ." }
                            ],
                            "pro_tip": "Phát âm 'thirty' có âm /θ/ ở đầu và âm dài /ɜːr/: /ˈθɜːrti/."
                        }
                    },
                    {
                        id: "st7_03_05",
                        context: "Tình huống 5/15 • Kể về chiếc máy tính bền bỉ gắn bó nhiều năm",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "daily",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng 'I've had ... since + mốc thời gian' để nói bạn đã sở hữu một món đồ từ lúc nào đến nay.",
                        vi: "Mình đã dùng chiếc máy tính xách tay bền bỉ này từ hồi đại học rồi.",
                        sampleCasual: "I've had this reliable laptop since college.",
                        sampleFormal: "I have had this reliable laptop since college.",
                        ipa: "/aɪv hæd ðɪs rɪˈlaɪəbl ˈlæptɒp sɪns ˈkɒlɪdʒ/",
                        grammarHint: "Dùng 'I've had' (sở hữu từ trước đến nay, không chia 'having') + 'since college' (mốc thời điểm dùng 'since').",
                        hints: [
                            {
                                "en": "reliable laptop",
                                "vi": "chiếc laptop bền bỉ, đáng tin cậy",
                                "hintForm": "reliable laptop",
                                "lemma": "reliable laptop",
                                "hintVi": "chiếc laptop bền bỉ, đáng tin cậy",
                                "lemmaVi": "chiếc laptop bền bỉ, đáng tin cậy"
                            },
                            {
                                "en": "college",
                                "vi": "thời đại học",
                                "hintForm": "college",
                                "lemma": "college",
                                "hintVi": "thời đại học",
                                "lemmaVi": "thời đại học"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I've had this reliable laptop since university." }
                        ],
                        keywords: ["i've", "had", "reliable", "laptop", "since", "college"],
                        aiExplanation: {
                            "context_summary": "Câu trò chuyện đời thường giúp bạn thành thạo cụm 'I've had ... since ...' khi nói về đồ đạc gắn bó lâu năm.",
                            "grammar_points": [
                                "'have' mang nghĩa sở hữu là động từ trạng thái nên luôn chia Hiện tại hoàn thành ('I've had'), không chia tiếp diễn.",
                                "'college' là mốc bắt đầu ('từ hồi đại học') nên dùng giới từ 'since'."
                            ],
                            "native_alternatives": [
                                { "en": "This trusty laptop has been with me since college.", "note_vi": "Cách nói giàu cảm xúc về một món đồ gắn bó lâu năm." }
                            ],
                            "pro_tip": "Phát âm 'reliable' nhấn âm 2: /rɪˈlaɪəbl/."
                        }
                    },
                    {
                        id: "st7_03_06",
                        context: "Tình huống 6/15 • Giới thiệu trưởng nhóm với nhân sự mới",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "office",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng 'He's been + chức danh + since + mốc tháng' để giới thiệu vai trò công việc hiện tại.",
                        vi: "Anh ấy đã là trưởng nhóm của chúng mình kể từ tháng Chín năm ngoái.",
                        sampleCasual: "He's been our team leader since last September.",
                        sampleFormal: "He has been our team leader since last September.",
                        ipa: "/hiːz bɪn ˈaʊər tiːm ˈliːdər sɪns læst sepˈtembər/",
                        grammarHint: "Dùng 'He's been' ('He has been') + 'our team leader' + 'since last September' (mốc tháng cụ thể dùng 'since').",
                        hints: [
                            {
                                "en": "team leader",
                                "vi": "trưởng nhóm",
                                "hintForm": "team leader",
                                "lemma": "team leader",
                                "hintVi": "trưởng nhóm",
                                "lemmaVi": "trưởng nhóm"
                            },
                            {
                                "en": "last September",
                                "vi": "tháng Chín năm ngoái",
                                "hintForm": "last September",
                                "lemma": "last September",
                                "hintVi": "tháng Chín năm ngoái",
                                "lemmaVi": "tháng Chín năm ngoái"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "He's been our team lead since last September." }
                        ],
                        keywords: ["he's", "been", "team", "leader", "since", "last", "september"],
                        aiExplanation: {
                            "context_summary": "Câu giới thiệu ngắn gọn, mạch lạc ở môi trường văn phòng khi nói về vị trí phụ trách của đồng nghiệp.",
                            "grammar_points": [
                                "'last September' là một mốc thời gian bắt đầu cụ thể nên dùng 'since' (KHÔNG dùng 'for').",
                                "Không dùng giới từ 'in' sau 'since' ('since last September', không viết 'since in last September')."
                            ],
                            "native_alternatives": [
                                { "en": "He's been leading our team since last September.", "note_vi": "Nhấn mạnh quá trình dẫn dắt liên tục từ đó đến nay." }
                            ],
                            "pro_tip": "Trong các công ty công nghệ hiện đại, 'team lead' được dùng song song với 'team leader'."
                        }
                    },
                    {
                        id: "st7_03_07",
                        context: "Tình huống 7/15 • Kể về cơ ngơi kinh doanh du lịch của bạn bè",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "travel",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng động từ sở hữu 'own → owned' kết hợp 'since + năm' ('since 2019').",
                        vi: "Họ đã sở hữu một căn homestay nhỏ gần bãi biển từ năm 2019.",
                        sampleCasual: "They've owned a small homestay near the beach since 2019.",
                        sampleFormal: "They have owned a small homestay near the beach since 2019.",
                        ipa: "/ðeɪv oʊnd ə smɔːl ˈhoʊmsteɪ nɪr ðə biːtʃ sɪns ˈtwenti naɪnˈtiːn/",
                        grammarHint: "Động từ 'own' (sở hữu) chia V-ed 'owned' + 'a small homestay near the beach' + 'since 2019' (mốc năm dùng 'since').",
                        hints: [
                            {
                                "en": "owned",
                                "vi": "đã sở hữu, làm chủ",
                                "hintForm": "owned",
                                "lemma": "own",
                                "hintVi": "đã sở hữu, làm chủ",
                                "lemmaVi": "của chính mình, sở hữu"
                            },
                            {
                                "en": "small homestay",
                                "vi": "căn homestay nhỏ",
                                "hintForm": "small homestay",
                                "lemma": "small homestay",
                                "hintVi": "căn homestay nhỏ",
                                "lemmaVi": "căn homestay nhỏ"
                            },
                            {
                                "en": "beach",
                                "vi": "bãi biển",
                                "hintForm": "beach",
                                "lemma": "beach",
                                "hintVi": "bãi biển",
                                "lemmaVi": "bãi biển"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "They've run a small homestay near the beach since 2019." }
                        ],
                        keywords: ["they've", "owned", "small", "homestay", "near", "beach", "since", "2019"],
                        aiExplanation: {
                            "context_summary": "Câu chuyện du lịch thực tế khi giới thiệu chỗ nghỉ của người quen cho bạn bè đi biển.",
                            "grammar_points": [
                                "'own' là động từ trạng thái chỉ quyền sở hữu nên luôn dùng Hiện tại hoàn thành ('They've owned'), không dùng dạng '-ing'.",
                                "Mốc năm ('2019') luôn đi với 'since' (không dùng 'since in 2019')."
                            ],
                            "native_alternatives": [
                                { "en": "They've owned and run a cozy homestay near the beach since 2019.", "note_vi": "Gộp cả 'vừa sở hữu vừa trực tiếp vận hành'." }
                            ],
                            "pro_tip": "Phát âm 'owned' chỉ có 1 âm tiết với âm cuối /nd/: /oʊnd/."
                        }
                    },
                    {
                        id: "st7_03_08",
                        context: "Tình huống 8/15 • Kể niềm đam mê nghề nghiệp trong buổi phỏng vấn",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "interview",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng 'since + mệnh đề Quá khứ đơn' ('since I graduated') để nêu cột mốc khởi đầu sự nghiệp.",
                        vi: "Mình đã hứng thú với tiếp thị số kể từ khi mình tốt nghiệp.",
                        sampleCasual: "I've been interested in digital marketing since I graduated.",
                        sampleFormal: "I have been interested in digital marketing since I graduated.",
                        ipa: "/aɪv bɪn ˈɪntrəstɪd ɪn ˈdɪdʒɪtl ˈmɑːrkɪtɪŋ sɪns aɪ ˈɡrædʒueɪtɪd/",
                        grammarHint: "Vế đầu dùng Hiện tại hoàn thành 'I've been interested in' + sau 'since' chia QUÁ KHỨ ĐƠN 'I graduated'.",
                        hints: [
                            {
                                "en": "interested in",
                                "vi": "hứng thú, quan tâm đến",
                                "hintForm": "interested in",
                                "lemma": "interested in",
                                "hintVi": "hứng thú, quan tâm đến",
                                "lemmaVi": "hứng thú, quan tâm đến"
                            },
                            {
                                "en": "digital marketing",
                                "vi": "tiếp thị số",
                                "hintForm": "digital marketing",
                                "lemma": "digital marketing",
                                "hintVi": "tiếp thị số",
                                "lemmaVi": "tiếp thị số"
                            },
                            {
                                "en": "graduated",
                                "vi": "đã tốt nghiệp",
                                "hintForm": "graduated",
                                "lemma": "graduated",
                                "hintVi": "đã tốt nghiệp",
                                "lemmaVi": "đã tốt nghiệp"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I've been interested in digital marketing ever since I graduated." }
                        ],
                        keywords: ["i've", "been", "interested", "digital", "marketing", "since", "graduated"],
                        aiExplanation: {
                            "context_summary": "Câu trả lời rất mạch lạc và thuyết phục khi nhà tuyển dụng hỏi cơ duyên bạn đến với ngành nghề này.",
                            "grammar_points": [
                                "Cấu trúc chuẩn B1 cực hay: [Hiện tại hoàn thành] + since + [Quá khứ đơn] ('I've been interested ... since I graduated').",
                                "Luôn dùng 'interested in' (đuôi '-ed' cho cảm xúc của người, đi kèm giới từ 'in')."
                            ],
                            "native_alternatives": [
                                { "en": "I've been passionate about digital marketing ever since I graduated.", "note_vi": "'passionate about' = đam mê mãnh liệt, rất ghi điểm khi phỏng vấn." }
                            ],
                            "pro_tip": "Phát âm 'graduated' rõ âm cuối /ɪd/: /ˈɡrædʒueɪtɪd/."
                        }
                    },
                    {
                        id: "st7_03_09",
                        context: "Tình huống 9/15 • Than nhẹ với bạn vì bận rộn lâu chưa gặp nhau",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "daily",
                        tense: "present_perfect",
                        form: "negative",
                        explanation: "Dùng câu phủ định 'I haven't + V3 + for...' để nói một việc đã gián đoạn bao lâu tính đến nay.",
                        vi: "Mình đã không gặp bạn thân của mình gần hai tháng rồi.",
                        sampleCasual: "I haven't seen my best friend for almost two months.",
                        sampleFormal: "I have not seen my best friend for almost two months.",
                        ipa: "/aɪ ˈhævnt siːn maɪ best frend fər ˈɔːlmoʊst tuː mʌnθs/",
                        grammarHint: "Dùng phủ định 'I haven't seen' (V3 'seen') + 'my best friend' + 'for almost two months'.",
                        hints: [
                            {
                                "en": "seen",
                                "vi": "đã gặp",
                                "hintForm": "seen",
                                "lemma": "see",
                                "hintVi": "đã gặp",
                                "lemmaVi": "nhìn thấy, hiểu"
                            },
                            {
                                "en": "best friend",
                                "vi": "bạn thân",
                                "hintForm": "best friend",
                                "lemma": "best friend",
                                "hintVi": "bạn thân",
                                "lemmaVi": "bạn thân"
                            },
                            {
                                "en": "almost two months",
                                "vi": "gần hai tháng",
                                "hintForm": "almost two months",
                                "lemma": "almost two months",
                                "hintVi": "gần hai tháng",
                                "lemmaVi": "gần hai tháng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I haven't seen my best friend for nearly two months." }
                        ],
                        keywords: ["haven't", "seen", "best", "friend", "for", "almost", "two", "months"],
                        aiExplanation: {
                            "context_summary": "Câu nói rất gần gũi, dễ mở lời hẹn gặp lại bạn bè lâu ngày chưa trò chuyện.",
                            "grammar_points": [
                                "Trong giao tiếp, 'see someone' rất hay mang nghĩa 'gặp mặt ai đó' ('I haven't seen him for months').",
                                "'almost two months' là khoảng thời gian nên đi với 'for'."
                            ],
                            "native_alternatives": [
                                { "en": "It's been almost two months since I last saw my best friend.", "note_vi": "Cấu trúc 'It's been [khoảng] since [Quá khứ đơn]' rất hay ở mức B1." }
                            ],
                            "pro_tip": "Phát âm 'months' gọn thành 1 âm tiết: /mʌnθs/."
                        }
                    },
                    {
                        id: "st7_03_10",
                        context: "Tình huống 10/15 • Chia sẻ mong muốn nghỉ ngơi sau thời gian làm việc căng thẳng",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "travel",
                        tense: "present_perfect",
                        form: "negative",
                        explanation: "Dùng phủ định 'We haven't had ... since + mốc mùa' để nói lần gần nhất đã cách đây khá lâu.",
                        vi: "Chúng mình đã không có một kỳ nghỉ đúng nghĩa nào kể từ mùa hè năm ngoái.",
                        sampleCasual: "We haven't had a proper vacation since last summer.",
                        sampleFormal: "We have not had a proper vacation since last summer.",
                        ipa: "/wiː ˈhævnt hæd ə ˈprɒpər veɪˈkeɪʃn sɪns læst ˈsʌmər/",
                        grammarHint: "Dùng 'We haven't had' + 'a proper vacation' (một kỳ nghỉ đúng nghĩa) + 'since last summer'.",
                        hints: [
                            {
                                "en": "proper vacation",
                                "vi": "kỳ nghỉ đúng nghĩa, trọn vẹn",
                                "hintForm": "proper vacation",
                                "lemma": "proper vacation",
                                "hintVi": "kỳ nghỉ đúng nghĩa, trọn vẹn",
                                "lemmaVi": "kỳ nghỉ đúng nghĩa, trọn vẹn"
                            },
                            {
                                "en": "last summer",
                                "vi": "mùa hè năm ngoái",
                                "hintForm": "last summer",
                                "lemma": "last summer",
                                "hintVi": "mùa hè năm ngoái",
                                "lemmaVi": "mùa hè năm ngoái"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "We haven't had a proper holiday since last summer." }
                        ],
                        keywords: ["haven't", "had", "proper", "vacation", "since", "last", "summer"],
                        aiExplanation: {
                            "context_summary": "Câu chia sẻ đồng cảm cao giữa đồng nghiệp khi cả nhóm đều mong có chuyến đi xả hơi.",
                            "grammar_points": [
                                "Tính từ 'proper' rất tự nhiên để diễn đạt ý 'đúng nghĩa, ra trò, tử tế' ('a proper vacation', 'a proper meal', 'a proper break').",
                                "'last summer' là mốc bắt đầu tính quãng thời gian không đi nghỉ → dùng 'since'."
                            ],
                            "native_alternatives": [
                                { "en": "We haven't taken a real vacation since last summer.", "note_vi": "Dùng 'take a real vacation' cũng cực kỳ tự nhiên." }
                            ],
                            "pro_tip": "Nhớ cụm 'haven't had' kết hợp trợ động từ 'haven't' + V3 'had'."
                        }
                    },
                    {
                        id: "st7_03_11",
                        context: "Tình huống 11/15 • Khen một quán ăn bình dân giữ giá ổn định nhiều năm",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "food_shop",
                        tense: "present_perfect",
                        form: "negative",
                        explanation: "Dùng phủ định ngôi thứ ba số ít 'hasn't + V-ed + for years' để nhấn mạnh khoảng thời gian nhiều năm.",
                        vi: "Quán ăn vỉa hè đó đã nhiều năm rồi không tăng giá.",
                        sampleCasual: "That street stall hasn't raised its prices for years.",
                        sampleFormal: "That street stall has not raised its prices for years.",
                        ipa: "/ðæt striːt stɔːl ˈhæznt reɪzd ɪts ˈpraɪsɪz fər jɪrz/",
                        grammarHint: "Chủ ngữ số ít 'That street stall' dùng 'hasn't raised' + 'its prices' + cụm 'for years' (nhiều năm liền).",
                        hints: [
                            {
                                "en": "street stall",
                                "vi": "quán ăn vỉa hè, gian hàng ngoài phố",
                                "hintForm": "street stall",
                                "lemma": "street stall",
                                "hintVi": "quán ăn vỉa hè, gian hàng ngoài phố",
                                "lemmaVi": "quán ăn vỉa hè, gian hàng ngoài phố"
                            },
                            {
                                "en": "raised",
                                "vi": "đã tăng (giá)",
                                "hintForm": "raised",
                                "lemma": "raise",
                                "hintVi": "đã tăng (giá)",
                                "lemmaVi": "nâng lên, nuôi dưỡng"
                            },
                            {
                                "en": "prices",
                                "vi": "giá cả",
                                "hintForm": "prices",
                                "lemma": "price",
                                "hintVi": "giá cả",
                                "lemmaVi": "giá cả"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "That street stall hasn't increased its prices for years." }
                        ],
                        keywords: ["street", "stall", "hasn't", "raised", "prices", "for", "years"],
                        aiExplanation: {
                            "context_summary": "Câu trò chuyện ẩm thực đường phố rất đời thường và tự nhiên khi khen một quán quen.",
                            "grammar_points": [
                                "Phân biệt chuẩn: 'raise + tân ngữ' ('raise its prices' = chủ động tăng giá lên), còn 'rise' là tự động từ (giá tự tăng: 'prices have risen').",
                                "Cụm 'for years' (không cần số đếm) mang nghĩa 'trong suốt nhiều năm liền'."
                            ],
                            "native_alternatives": [
                                { "en": "That street food stall has kept the same prices for years.", "note_vi": "Diễn đạt theo chiều khẳng định: giữ nguyên mức giá suốt nhiều năm." }
                            ],
                            "pro_tip": "Phát âm 'raised' gọn 1 âm tiết với âm cuối /zd/: /reɪzd/."
                        }
                    },
                    {
                        id: "st7_03_12",
                        context: "Tình huống 12/15 • Hỏi thăm hàng xóm hoặc bạn mới về thời gian chuyển đến",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "daily",
                        tense: "present_perfect",
                        form: "question",
                        explanation: "Đặt câu hỏi chuẩn 'How long have you + V3/ed...?' để hỏi thời gian kéo dài đến hiện tại.",
                        vi: "Bạn đã sống ở căn hộ này được bao lâu rồi?",
                        sampleCasual: "How long have you lived in this apartment?",
                        sampleFormal: "How long have you lived in this apartment?",
                        ipa: "/haʊ lɒŋ hæv juː lɪvd ɪn ðɪs əˈpɑːrtmənt/",
                        grammarHint: "Khung hỏi thời gian kéo dài đến nay: 'How long have you lived' (KHÔNG hỏi 'How long do you live') + 'in this apartment?'.",
                        hints: [
                            {
                                "en": "lived",
                                "vi": "đã sống",
                                "hintForm": "lived",
                                "lemma": "live",
                                "hintVi": "đã sống",
                                "lemmaVi": "sống, ở"
                            },
                            {
                                "en": "apartment",
                                "vi": "căn hộ",
                                "hintForm": "apartment",
                                "lemma": "apartment",
                                "hintVi": "căn hộ",
                                "lemmaVi": "căn hộ"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "How long have you lived in this flat?" }
                        ],
                        keywords: ["how", "long", "have", "lived", "apartment"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi mở đầu giao tiếp cực kỳ phổ biến khi bạn sang thăm nhà bạn bè hoặc làm quen hàng xóm mới.",
                            "grammar_points": [
                                "Lỗi rất phổ biến của người học: dùng 'How long do you live here?' là SAI — hỏi một trạng thái kéo dài đến nay luôn dùng 'How long have you + V3/ed?'.",
                                "Trả lời nhanh: 'For three years.' hoặc 'Since 2023.'."
                            ],
                            "native_alternatives": [
                                { "en": "How long have you been living in this apartment?", "note_vi": "Phiên bản Hiện tại hoàn thành tiếp diễn cũng rất tự nhiên." }
                            ],
                            "pro_tip": "Phát âm 'apartment' nhấn âm 2: /əˈpɑːrtmənt/."
                        }
                    },
                    {
                        id: "st7_03_13",
                        context: "Tình huống 13/15 • Hỏi về thâm niên của một đồng nghiệp trong công ty",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "office",
                        tense: "present_perfect",
                        form: "question",
                        explanation: "Chia ngôi thứ ba số ít 'How long has he + V-ed...?' để hỏi thâm niên công tác của người khác.",
                        vi: "Anh ấy đã làm việc cho công ty này được bao lâu rồi?",
                        sampleCasual: "How long has he worked for this company?",
                        sampleFormal: "How long has he worked for this company?",
                        ipa: "/haʊ lɒŋ hæz hiː wɜːrkt fər ðɪs ˈkʌmpəni/",
                        grammarHint: "Chủ ngữ 'he' đảo 'has' lên trước: 'How long has he worked for' + 'this company?'.",
                        hints: [
                            {
                                "en": "worked for",
                                "vi": "làm việc cho",
                                "hintForm": "worked for",
                                "lemma": "worked for",
                                "hintVi": "làm việc cho",
                                "lemmaVi": "làm việc cho"
                            },
                            {
                                "en": "company",
                                "vi": "công ty",
                                "hintForm": "company",
                                "lemma": "company",
                                "hintVi": "công ty",
                                "lemmaVi": "công ty"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "How long has he worked at this company?" }
                        ],
                        keywords: ["how", "long", "has", "worked", "for", "company"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi rất hay dùng khi bạn mới vào công ty và tìm hiểu thêm về các anh chị đồng nghiệp.",
                            "grammar_points": [
                                "Với chủ ngữ 'he / she / it', nhớ đảo trợ động từ 'has' ('How long has he worked...?').",
                                "Cả 'worked for this company' và 'worked at this company' đều tự nhiên."
                            ],
                            "native_alternatives": [
                                { "en": "How long has he been with this company?", "note_vi": "'be with [công ty]' = gắn bó làm việc tại công ty, cực kỳ tự nhiên." }
                            ],
                            "pro_tip": "Phát âm nhanh cụm 'has he' thường nối mượt và đọc nhẹ chữ 'h' của 'he': /hæz iː/."
                        }
                    },
                    {
                        id: "st7_03_14",
                        context: "Tình huống 14/15 • Hỏi thăm về tình bạn thân thiết của hai người bạn",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "daily",
                        tense: "present_perfect",
                        form: "question",
                        explanation: "Dùng 'How long have you two known each other?' — câu hỏi cực kỳ tự nhiên trong giao tiếp xã giao.",
                        vi: "Hai bạn đã quen biết nhau được bao lâu rồi?",
                        sampleCasual: "How long have you two known each other?",
                        sampleFormal: "How long have you two known each other?",
                        ipa: "/haʊ lɒŋ hæv juː tuː noʊn iːtʃ ˈʌðər/",
                        grammarHint: "Dùng chủ ngữ thân mật 'you two' (hai bạn) + V3 'known each other?'.",
                        hints: [
                            {
                                "en": "known",
                                "vi": "đã quen biết",
                                "hintForm": "known",
                                "lemma": "know",
                                "hintVi": "đã quen biết",
                                "lemmaVi": "biết, quen biết"
                            },
                            {
                                "en": "each other",
                                "vi": "nhau, lẫn nhau",
                                "hintForm": "each other",
                                "lemma": "each other",
                                "hintVi": "nhau, lẫn nhau",
                                "lemmaVi": "nhau, lẫn nhau"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "How long have both of you known each other?" }
                        ],
                        keywords: ["how", "long", "have", "two", "known", "each", "other"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi tạo không khí thân mật khi bạn gặp một cặp đôi hoặc đôi bạn thân rất ăn ý.",
                            "grammar_points": [
                                "'you two' = hai bạn (cách gọi cực kỳ phổ biến và tự nhiên của người bản xứ thay cho 'you' chung chung).",
                                "Nhắc lại quy tắc quan trọng: 'know' chỉ dùng dạng đơn 'known', không dùng 'been knowing'."
                            ],
                            "native_alternatives": [
                                { "en": "How long have you guys known each other?", "note_vi": "'you guys' rất phổ biến trong văn nói Mỹ khi nói với nhóm 2 người trở lên." }
                            ],
                            "pro_tip": "Áp dụng nhanh 'you two' cho nhiều câu khác: 'Where did you two meet?' (Hai bạn gặp nhau ở đâu thế?)."
                        }
                    },
                    {
                        id: "st7_03_15",
                        context: "Tình huống 15/15 • Nhà tuyển dụng hỏi tổng số năm kinh nghiệm trong ngành",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "interview",
                        tense: "present_perfect",
                        form: "question",
                        explanation: "Dùng 'How long have you worked in + lĩnh vực/ngành nghề?' — câu hỏi nền tảng trong mọi buổi phỏng vấn.",
                        vi: "Bạn đã làm việc trong lĩnh vực này được bao lâu rồi?",
                        sampleCasual: "How long have you worked in this industry?",
                        sampleFormal: "How long have you worked in this industry?",
                        ipa: "/haʊ lɒŋ hæv juː wɜːrkt ɪn ðɪs ˈɪndəstri/",
                        grammarHint: "Làm việc trong một ngành/lĩnh vực luôn dùng giới từ 'in': 'worked in this industry?'.",
                        hints: [
                            {
                                "en": "worked",
                                "vi": "đã làm việc",
                                "hintForm": "worked",
                                "lemma": "work",
                                "hintVi": "đã làm việc",
                                "lemmaVi": "làm việc, hoạt động"
                            },
                            {
                                "en": "industry",
                                "vi": "ngành, lĩnh vực",
                                "hintForm": "industry",
                                "lemma": "industry",
                                "hintVi": "ngành, lĩnh vực",
                                "lemmaVi": "ngành, lĩnh vực"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "How long have you worked in this field?" }
                        ],
                        keywords: ["how", "long", "have", "worked", "in", "industry"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi mở đầu phổ biến nhất của nhà tuyển dụng để đánh giá bề dày kinh nghiệm của ứng viên.",
                            "grammar_points": [
                                "Phân biệt giới từ sau 'work': 'work for [công ty]', 'work as a [nghề]', và 'work in [ngành/lĩnh vực]'.",
                                "'industry' (ngành công nghiệp/lĩnh vực kinh doanh) và 'field' (lĩnh vực chuyên môn) thường dùng thay thế nhau rất tốt."
                            ],
                            "native_alternatives": [
                                { "en": "How many years of experience do you have in this industry?", "note_vi": "Cách hỏi trực tiếp về số năm kinh nghiệm." }
                            ],
                            "pro_tip": "Phát âm 'industry' nhấn âm 1: /ˈɪndəstri/ (không nhấn âm 2)."
                        }
                    }
                ]
            },
            // =========================================================================
            // TRẠM 4: ĐỐI CHIẾU HIỆN TẠI HOÀN THÀNH & QUÁ KHỨ ĐƠN (PRESENT PERFECT VS. PAST SIMPLE)
            // =========================================================================
            {
                id: "struct_present_perfect_vs_past_simple",
                number: 40,
                stageId: "stage_7",
                stage: "Chặng 7: Trải nghiệm, Thành tựu & Hiện tại hoàn thành",
                orderInStage: 4,
                level: "B1",
                topics: ["daily", "office", "food_shop", "travel", "interview"],
                title: "Đối chiếu Hiện tại hoàn thành & Quá khứ đơn (Present Perfect vs. Past Simple)",
                shortName: "Hiện tại hoàn thành vs. Quá khứ đơn",
                formula: "Have/Has + V3/ed (kết quả hiện tại / thời gian chưa hết: today, this week, so far)  ↔  V2/ed (mốc quá khứ đã xong: yesterday, last week, in 2021, When did...?)",
                description: "Giúp bạn chọn chính xác thì Hiện tại hoàn thành hay Quá khứ đơn khi kể trải nghiệm, cập nhật công việc, hỏi mốc thời gian cụ thể và trình bày quá trình sự nghiệp.",
                tips: [
                    "Cứ thấy mốc thời gian quá khứ ĐÃ KHÉP KÍN ('yesterday', 'last week', 'last year', 'in 2021', '... ago') hoặc câu hỏi 'When did...?' → BẮT BUỘC dùng Quá khứ đơn (V2/ed).",
                    "Khi không nêu thời điểm cụ thể, muốn nhấn mạnh kết quả ngay lúc này ('I've lost my keys'), hoặc khoảng thời gian CHƯA KẾT THÚC ('today', 'this week', 'this month', 'so far') → dùng Hiện tại hoàn thành (have/has + V3/ed).",
                    "Mạch nói tự nhiên của người bản xứ: mở đầu bằng Hiện tại hoàn thành để giới thiệu trải nghiệm/tổng quan, rồi chuyển sang Quá khứ đơn khi đi vào chi tiết năm/tháng cụ thể."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st7_04_01",
                        context: "Tình huống 1/15 • Báo sự cố có ảnh hưởng ngay ở hiện tại",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "daily",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng Hiện tại hoàn thành 'I've lost...' vì không nêu lúc mất mà nhấn mạnh hậu quả hiện tại (đang không vào nhà được).",
                        vi: "Mình làm mất chìa khóa nhà rồi nên không vào trong được.",
                        sampleCasual: "I've lost my house keys, so I can't get inside.",
                        sampleFormal: "I have lost my house keys, so I cannot get inside.",
                        ipa: "/aɪv lɒst maɪ haʊs kiːz soʊ aɪ kænt ɡet ɪnˈsaɪd/",
                        grammarHint: "Hành động gây hậu quả ngay lúc nói (vẫn đang bị kẹt ngoài cửa) dùng 'I've lost my house keys' + ', so I can't get inside'.",
                        hints: [
                            {
                                "en": "lost",
                                "vi": "làm mất",
                                "hintForm": "lost",
                                "lemma": "lost",
                                "hintVi": "làm mất",
                                "lemmaVi": "làm mất"
                            },
                            {
                                "en": "house keys",
                                "vi": "chìa khóa nhà",
                                "hintForm": "house keys",
                                "lemma": "house keys",
                                "hintVi": "chìa khóa nhà",
                                "lemmaVi": "chìa khóa nhà"
                            },
                            {
                                "en": "get inside",
                                "vi": "vào bên trong",
                                "hintForm": "get inside",
                                "lemma": "get inside",
                                "hintVi": "vào bên trong",
                                "lemmaVi": "vào bên trong"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I've lost my house keys, so I can't go inside." }
                        ],
                        keywords: ["i've", "lost", "house", "keys", "can't", "inside"],
                        aiExplanation: {
                            "context_summary": "Ví dụ kinh điển nhất về Hiện tại hoàn thành nhấn mạnh kết quả hiện tại: chìa khóa bây giờ vẫn đang mất.",
                            "grammar_points": [
                                "Ba cột động từ bất quy tắc: 'lose' (/luːz/) → 'lost' (/lɒst/) → 'lost' (/lɒst/).",
                                "Động từ 'get inside' mang sắc thái cố xoay xở để vào bên trong, rất tự nhiên khi bị khóa ngoài."
                            ],
                            "native_alternatives": [
                                { "en": "I've locked myself out because I lost my keys.", "note_vi": "'lock oneself out' = tự khóa mình ở ngoài cửa." }
                            ],
                            "pro_tip": "Phân biệt nhanh: 'I've lost my keys' (giờ vẫn chưa tìm thấy) ↔ 'I lost my keys yesterday' (chuyện đã xảy ra hôm qua, có thể đã tìm lại rồi)."
                        }
                    },
                    {
                        id: "st7_04_02",
                        context: "Tình huống 2/15 • Kể lại sự cố đã khép lại vào hôm qua",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "daily",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Đối chiếu trực tiếp với câu 1: có mốc thời gian đã chấm dứt 'yesterday' nên BẮT BUỘC dùng Quá khứ đơn 'lost' và 'found'.",
                        vi: "Hôm qua mình làm mất chìa khóa, nhưng sau đó mình đã tìm thấy.",
                        sampleCasual: "I lost my keys yesterday, but I found them later.",
                        sampleFormal: "I lost my keys yesterday, but I found them later.",
                        ipa: "/aɪ lɒst maɪ kiːz ˈjestərdeɪ bʌt aɪ faʊnd ðem ˈleɪtər/",
                        grammarHint: "Có mốc 'yesterday' → dùng Quá khứ đơn 'I lost' (KHÔNG viết 'I've lost ... yesterday') và 'I found them later'.",
                        hints: [
                            {
                                "en": "yesterday",
                                "vi": "hôm qua",
                                "hintForm": "yesterday",
                                "lemma": "yesterday",
                                "hintVi": "hôm qua",
                                "lemmaVi": "hôm qua"
                            },
                            {
                                "en": "found",
                                "vi": "đã tìm thấy",
                                "hintForm": "found",
                                "lemma": "find",
                                "hintVi": "đã tìm thấy",
                                "lemmaVi": "tìm thấy, tìm"
                            },
                            {
                                "en": "later",
                                "vi": "sau đó",
                                "hintForm": "later",
                                "lemma": "later",
                                "hintVi": "sau đó",
                                "lemmaVi": "sau đó"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Yesterday I lost my keys, but I found them later." }
                        ],
                        keywords: ["lost", "keys", "yesterday", "found", "later"],
                        aiExplanation: {
                            "context_summary": "Cặp đối chiếu rõ nét với câu 1: hễ có 'yesterday' là chuyển ngay sang Quá khứ đơn.",
                            "grammar_points": [
                                "Không bao giờ dùng Hiện tại hoàn thành kèm 'yesterday' ('I have lost my keys yesterday' là lỗi ngữ pháp kinh điển).",
                                "Ba cột bất quy tắc: 'find' → 'found' → 'found' (/faʊnd/)."
                            ],
                            "native_alternatives": [
                                { "en": "I misplaced my keys yesterday, but luckily I found them later.", "note_vi": "'misplace' = để quên đâu đó không nhớ, nhẹ hơn 'lose'." }
                            ],
                            "pro_tip": "'keys' là số nhiều nên vế sau thay bằng đại từ tân ngữ số nhiều 'them'."
                        }
                    },
                    {
                        id: "st7_04_03",
                        context: "Tình huống 3/15 • Kể trải nghiệm đi nước ngoài không nêu năm cụ thể",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "travel",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng Hiện tại hoàn thành 'She's visited ... twice' để kể số lần trải nghiệm tính đến nay.",
                        vi: "Cô ấy từng đến Singapore hai lần để công tác và du lịch.",
                        sampleCasual: "She's visited Singapore twice for work and leisure.",
                        sampleFormal: "She has visited Singapore twice for work and leisure.",
                        ipa: "/ʃiːz ˈvɪzɪtɪd ˈsɪŋəpɔːr twaɪs fər wɜːrk ənd ˈliːʒər/",
                        grammarHint: "Kể số lần trải nghiệm ('twice') không nêu năm cụ thể dùng Hiện tại hoàn thành 'She's visited' + 'for work and leisure'.",
                        hints: [
                            {
                                "en": "visited",
                                "vi": "đã đến thăm",
                                "hintForm": "visited",
                                "lemma": "visit",
                                "hintVi": "đã đến thăm",
                                "lemmaVi": "ghé thăm, thăm"
                            },
                            {
                                "en": "twice",
                                "vi": "hai lần",
                                "hintForm": "twice",
                                "lemma": "twice",
                                "hintVi": "hai lần",
                                "lemmaVi": "hai lần"
                            },
                            {
                                "en": "leisure",
                                "vi": "nghỉ dưỡng, giải trí",
                                "hintForm": "leisure",
                                "lemma": "leisure",
                                "hintVi": "nghỉ dưỡng, giải trí",
                                "lemmaVi": "nghỉ dưỡng, giải trí"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "She's been to Singapore twice for work and leisure." }
                        ],
                        keywords: ["she's", "visited", "singapore", "twice", "work", "leisure"],
                        aiExplanation: {
                            "context_summary": "Câu giới thiệu trải nghiệm đi lại rất tự nhiên, đồng thời học cụm đôi chuẩn 'for work and leisure'.",
                            "grammar_points": [
                                "Cụm cố định trong du lịch và nhập cảnh: 'for work / business and leisure' (vừa công tác vừa nghỉ dưỡng).",
                                "Động từ 'visit' kết thúc bằng âm /t/ nên 'visited' đọc đuôi /ɪd/: /ˈvɪzɪtɪd/."
                            ],
                            "native_alternatives": [
                                { "en": "She's traveled to Singapore twice for both business and pleasure.", "note_vi": "'business and pleasure' cũng là cặp từ ghép rất quen thuộc." }
                            ],
                            "pro_tip": "Phát âm 'leisure' theo Anh-Mỹ là /ˈliːʒər/ (còn Anh-Anh là /ˈleʒər/)."
                        }
                    },
                    {
                        id: "st7_04_04",
                        context: "Tình huống 4/15 • Kể chi tiết một chuyến đi có mốc thời gian cụ thể",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "travel",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Đối chiếu với câu 3: ngay khi nhắc đến mốc 'last spring', phải chuyển sang Quá khứ đơn 'visited' và 'loved'.",
                        vi: "Mùa xuân năm ngoái cô ấy đã đến Singapore và rất thích đồ ăn ở đó.",
                        sampleCasual: "She visited Singapore last spring and loved the food.",
                        sampleFormal: "She visited Singapore last spring and loved the food.",
                        ipa: "/ʃiː ˈvɪzɪtɪd ˈsɪŋəpɔːr læst sprɪŋ ənd lʌvd ðə fuːd/",
                        grammarHint: "Có mốc đã qua 'last spring' → dùng Quá khứ đơn 'She visited' và 'loved the food' (không dùng 'has visited').",
                        hints: [
                            {
                                "en": "visited",
                                "vi": "đã đến thăm",
                                "hintForm": "visited",
                                "lemma": "visit",
                                "hintVi": "đã đến thăm",
                                "lemmaVi": "ghé thăm, thăm"
                            },
                            {
                                "en": "last spring",
                                "vi": "mùa xuân năm ngoái",
                                "hintForm": "last spring",
                                "lemma": "last spring",
                                "hintVi": "mùa xuân năm ngoái",
                                "lemmaVi": "mùa xuân năm ngoái"
                            },
                            {
                                "en": "loved",
                                "vi": "rất thích",
                                "hintForm": "loved",
                                "lemma": "love",
                                "hintVi": "rất thích",
                                "lemmaVi": "tình yêu, yêu"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Last spring she visited Singapore and loved the food." }
                        ],
                        keywords: ["visited", "singapore", "last", "spring", "loved", "food"],
                        aiExplanation: {
                            "context_summary": "Thấy rõ mạch tự nhiên: câu 3 nêu trải nghiệm chung (Hiện tại hoàn thành), câu 4 kể chi tiết chuyến đi mùa xuân năm ngoái (Quá khứ đơn).",
                            "grammar_points": [
                                "Trước 'last spring' (cũng như 'last week / last year') KHÔNG dùng giới từ 'in'.",
                                "Hai hành động xảy ra cùng trong chuyến đi đó đều chia Quá khứ đơn song song: 'visited ... and loved ...'."
                            ],
                            "native_alternatives": [
                                { "en": "She went to Singapore last spring and really enjoyed the local food.", "note_vi": "Thay 'visited' bằng 'went to' cũng rất đời thường." }
                            ],
                            "pro_tip": "Phát âm 'loved' gọn 1 âm tiết với âm cuối /vd/: /lʌvd/."
                        }
                    },
                    {
                        id: "st7_04_05",
                        context: "Tình huống 5/15 • Báo cáo tiến độ trong tuần đang diễn ra",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "office",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng Hiện tại hoàn thành với 'so far this week' vì tuần này vẫn chưa kết thúc.",
                        vi: "Tuần này tính đến giờ chúng mình đã hoàn thành ba báo cáo cho khách hàng.",
                        sampleCasual: "We've finished three client reports so far this week.",
                        sampleFormal: "We have completed three client reports so far this week.",
                        ipa: "/wiːv ˈfɪnɪʃt θriː ˈklaɪənt rɪˈpɔːrts soʊ fɑːr ðɪs wiːk/",
                        grammarHint: "Khoảng thời gian CHƯA hết ('so far this week') luôn đi với Hiện tại hoàn thành 'We've finished'.",
                        hints: [
                            {
                                "en": "client reports",
                                "vi": "báo cáo cho khách hàng",
                                "hintForm": "client reports",
                                "lemma": "client reports",
                                "hintVi": "báo cáo cho khách hàng",
                                "lemmaVi": "báo cáo cho khách hàng"
                            },
                            {
                                "en": "so far",
                                "vi": "tính đến nay, cho đến giờ",
                                "hintForm": "so far",
                                "lemma": "so far",
                                "hintVi": "tính đến nay, cho đến giờ",
                                "lemmaVi": "tính đến nay, cho đến giờ"
                            },
                            {
                                "en": "this week",
                                "vi": "tuần này",
                                "hintForm": "this week",
                                "lemma": "this week",
                                "hintVi": "tuần này",
                                "lemmaVi": "tuần này"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "We've completed three client reports so far this week." }
                        ],
                        keywords: ["we've", "finished", "three", "client", "reports", "far", "week"],
                        aiExplanation: {
                            "context_summary": "Câu báo cáo tiến độ giữa tuần cực chuẩn ở văn phòng — thể hiện công việc vẫn đang tiếp tục tăng thêm.",
                            "grammar_points": [
                                "Cụm 'so far' (tính đến lúc này) là dấu hiệu vàng của thì Hiện tại hoàn thành.",
                                "Vì 'this week' vẫn chưa hết (vẫn có thể làm thêm báo cáo thứ tư), tiếng Anh dùng 'We've finished'."
                            ],
                            "native_alternatives": [
                                { "en": "So far this week, we've wrapped up three client reports.", "note_vi": "Đưa 'So far this week,' lên đầu câu tạo nhịp báo cáo rất chuyên nghiệp." }
                            ],
                            "pro_tip": "Ghi nhớ cụm 'so far' để dùng trong mọi báo cáo tiến độ: 'so far today', 'so far this month', 'so far this year'."
                        }
                    },
                    {
                        id: "st7_04_06",
                        context: "Tình huống 6/15 • Tổng kết kết quả công việc của tuần trước",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "office",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Đối chiếu trực tiếp với câu 5: 'last week' đã khép lại hoàn toàn nên dùng Quá khứ đơn 'We finished'.",
                        vi: "Tuần trước chúng mình đã hoàn thành ba báo cáo cho khách hàng trước hạn chót.",
                        sampleCasual: "We finished three client reports before the deadline last week.",
                        sampleFormal: "We completed three client reports before the deadline last week.",
                        ipa: "/wiː ˈfɪnɪʃt θriː ˈklaɪənt rɪˈpɔːrts bɪˈfɔːr ðə ˈdedlaɪn læst wiːk/",
                        grammarHint: "Mốc 'last week' đã chấm dứt hoàn toàn → bỏ 'have', dùng Quá khứ đơn 'We finished ... before the deadline last week'.",
                        hints: [
                            {
                                "en": "client reports",
                                "vi": "báo cáo cho khách hàng",
                                "hintForm": "client reports",
                                "lemma": "client reports",
                                "hintVi": "báo cáo cho khách hàng",
                                "lemmaVi": "báo cáo cho khách hàng"
                            },
                            {
                                "en": "deadline",
                                "vi": "hạn chót",
                                "hintForm": "deadline",
                                "lemma": "deadline",
                                "hintVi": "hạn chót",
                                "lemmaVi": "hạn chót"
                            },
                            {
                                "en": "last week",
                                "vi": "tuần trước",
                                "hintForm": "last week",
                                "lemma": "last week",
                                "hintVi": "tuần trước",
                                "lemmaVi": "tuần trước"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "We completed three client reports before the deadline last week." }
                        ],
                        keywords: ["finished", "three", "client", "reports", "before", "deadline", "last", "week"],
                        aiExplanation: {
                            "context_summary": "So sát với câu 5 để thấy ngay khác biệt giữa 'this week' (chưa hết → Hiện tại hoàn thành) và 'last week' (đã hết → Quá khứ đơn).",
                            "grammar_points": [
                                "Hễ có 'last week / last month / last year', hành động đã đóng sổ ở quá khứ nên dùng Quá khứ đơn 'We finished'.",
                                "'before the deadline' đặt gọn trước mốc thời gian 'last week'."
                            ],
                            "native_alternatives": [
                                { "en": "Last week we delivered three client reports ahead of the deadline.", "note_vi": "'deliver' = bàn giao sản phẩm/báo cáo cho khách hàng." }
                            ],
                            "pro_tip": "Mẹo nhớ 2 giây: 'this + thời gian' (còn dang dở) → Hiện tại hoàn thành; 'last + thời gian' (đã xong) → Quá khứ đơn."
                        }
                    },
                    {
                        id: "st7_04_07",
                        context: "Tình huống 7/15 • Chia sẻ chuyện uống cà phê trong ngày hôm nay",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "food_shop",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng Hiện tại hoàn thành 'I've already drunk ... today' vì ngày hôm nay vẫn đang tiếp diễn.",
                        vi: "Hôm nay mình đã uống tận ba tách cà phê rồi.",
                        sampleCasual: "I've already drunk three cups of coffee today.",
                        sampleFormal: "I have already drunk three cups of coffee today.",
                        ipa: "/aɪv ɔːlˈredi drʌŋk θriː kʌps əv ˈkɒfi təˈdeɪ/",
                        grammarHint: "V3 của 'drink' là 'drunk' (KHÔNG dùng 'drank' sau 'have') + 'three cups of coffee today'.",
                        hints: [
                            {
                                "en": "drunk",
                                "vi": "đã uống",
                                "hintForm": "drunk",
                                "lemma": "drunk",
                                "hintVi": "đã uống",
                                "lemmaVi": "đã uống"
                            },
                            {
                                "en": "cups of coffee",
                                "vi": "tách cà phê",
                                "hintForm": "cups of coffee",
                                "lemma": "cups of coffee",
                                "hintVi": "tách cà phê",
                                "lemmaVi": "tách cà phê"
                            },
                            {
                                "en": "today",
                                "vi": "hôm nay",
                                "hintForm": "today",
                                "lemma": "today",
                                "hintVi": "hôm nay",
                                "lemmaVi": "hôm nay"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I've already had three cups of coffee today." }
                        ],
                        keywords: ["i've", "already", "drunk", "three", "cups", "coffee", "today"],
                        aiExplanation: {
                            "context_summary": "Câu chuyện cửa miệng nơi văn phòng khi cả nhóm rủ đi mua thêm cà phê buổi chiều.",
                            "grammar_points": [
                                "Ba cột động từ bất quy tắc: 'drink' → 'drank' (V2 quá khứ đơn) → 'drunk' (V3 hiện tại hoàn thành).",
                                "Trong văn nói, nhiều người thích dùng 'I've already had three cups of coffee' cho mượt và tránh nhầm với tính từ 'drunk' (say rượu)."
                            ],
                            "native_alternatives": [
                                { "en": "I've already had three cups of coffee today — I should switch to water!", "note_vi": "Câu nối tự nhiên, rất đời thường." }
                            ],
                            "pro_tip": "Phân biệt: 'drank' chỉ đứng một mình ở Quá khứ đơn ('I drank coffee yesterday'), còn sau 'have/has' phải là 'drunk'."
                        }
                    },
                    {
                        id: "st7_04_08",
                        context: "Tình huống 8/15 • Kể trải nghiệm đi ăn quán mới tối hôm qua",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "food_shop",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng Quá khứ đơn 'We tried...' vì mốc thời gian 'yesterday evening' đã qua hoàn toàn.",
                        vi: "Tối hôm qua chúng mình đã thử một quán mì mới gần chợ.",
                        sampleCasual: "We tried a new noodle shop near the market yesterday evening.",
                        sampleFormal: "We tried a new noodle shop near the market yesterday evening.",
                        ipa: "/wiː traɪd ə nuː ˈnuːdl ʃɒp nɪr ðə ˈmɑːrkɪt ˈjestərdeɪ ˈiːvnɪŋ/",
                        grammarHint: "Có mốc 'yesterday evening' → chia Quá khứ đơn 'We tried' (không dùng 'We've tried') + 'near the market'.",
                        hints: [
                            {
                                "en": "noodle shop",
                                "vi": "quán mì, quán phở",
                                "hintForm": "noodle shop",
                                "lemma": "noodle shop",
                                "hintVi": "quán mì, quán phở",
                                "lemmaVi": "quán mì, quán phở"
                            },
                            {
                                "en": "market",
                                "vi": "chợ",
                                "hintForm": "market",
                                "lemma": "market",
                                "hintVi": "chợ",
                                "lemmaVi": "chợ"
                            },
                            {
                                "en": "yesterday evening",
                                "vi": "tối hôm qua",
                                "hintForm": "yesterday evening",
                                "lemma": "yesterday evening",
                                "hintVi": "tối hôm qua",
                                "lemmaVi": "tối hôm qua"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "We tried out a new noodle shop near the market yesterday evening." }
                        ],
                        keywords: ["tried", "new", "noodle", "shop", "market", "yesterday", "evening"],
                        aiExplanation: {
                            "context_summary": "Câu kể chuyện ăn uống tự nhiên khi chia sẻ quán ngon mới khám phá tối hôm trước.",
                            "grammar_points": [
                                "Không đặt giới từ 'in' hay 'on' trước 'yesterday evening'.",
                                "Danh từ phụ đứng trước danh từ chính luôn để số ít: 'noodle shop' (không viết 'noodles shop')."
                            ],
                            "native_alternatives": [
                                { "en": "We checked out a new noodle place near the market last night.", "note_vi": "'check out a new place' = đi ăn thử / khám phá quán mới." }
                            ],
                            "pro_tip": "Đặt nơi chốn ('near the market') trước thời gian ('yesterday evening') ở cuối câu."
                        }
                    },
                    {
                        id: "st7_04_09",
                        context: "Tình huống 9/15 • Báo tin công việc mới cập nhật cần hành động ngay",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "office",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng Hiện tại hoàn thành 'has updated' để báo một thay đổi mới tác động trực tiếp đến hiện tại.",
                        vi: "Quản lý của chúng mình vừa cập nhật lịch trình rồi, nên bạn kiểm tra hộp thư đến nhé.",
                        sampleCasual: "Our manager has updated the schedule, so check your inbox.",
                        sampleFormal: "Our manager has updated the schedule, so please check your inbox.",
                        ipa: "/ˈaʊər ˈmænɪdʒər hæz ˌʌpˈdeɪtɪd ðə ˈskedʒuːl soʊ tʃek jʊr ˈɪnbɒks/",
                        grammarHint: "Thông báo tin mới có liên hệ trực tiếp lúc nói dùng 'Our manager has updated the schedule' + ', so check your inbox'.",
                        hints: [
                            {
                                "en": "updated",
                                "vi": "đã cập nhật",
                                "hintForm": "updated",
                                "lemma": "updated",
                                "hintVi": "đã cập nhật",
                                "lemmaVi": "đã cập nhật"
                            },
                            {
                                "en": "schedule",
                                "vi": "lịch trình",
                                "hintForm": "schedule",
                                "lemma": "schedule",
                                "hintVi": "lịch trình",
                                "lemmaVi": "lịch trình"
                            },
                            {
                                "en": "inbox",
                                "vi": "hộp thư đến",
                                "hintForm": "inbox",
                                "lemma": "inbox",
                                "hintVi": "hộp thư đến",
                                "lemmaVi": "hộp thư đến"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Our manager has updated the schedule, so check your email." }
                        ],
                        keywords: ["manager", "has", "updated", "schedule", "check", "inbox"],
                        aiExplanation: {
                            "context_summary": "Câu nhắc việc văn phòng cực kỳ gọn gàng khi vừa có thông báo hoặc lịch mới gửi về email.",
                            "grammar_points": [
                                "Khi thông báo tin tức mới ('breaking news' hoặc thay đổi vừa xảy ra có hệ quả ngay), tiếng Anh dùng Hiện tại hoàn thành ('has updated').",
                                "Vế sau dùng câu mệnh lệnh nhẹ nhàng với 'so check your inbox'."
                            ],
                            "native_alternatives": [
                                { "en": "Our manager has just updated the schedule — take a look at your inbox.", "note_vi": "Thêm 'just' nhấn mạnh thông báo mới tinh vừa tới." }
                            ],
                            "pro_tip": "Phát âm 'updated' đọc rõ đuôi /ɪd/: /ˌʌpˈdeɪtɪd/."
                        }
                    },
                    {
                        id: "st7_04_10",
                        context: "Tình huống 10/15 • Trình bày cột mốc học vấn và công việc đầu tiên khi phỏng vấn",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "interview",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng Quá khứ đơn 'graduated' và 'joined' vì có mốc năm quá khứ cụ thể 'in 2021'.",
                        vi: "Mình tốt nghiệp đại học năm 2021 và gia nhập một xưởng thiết kế.",
                        sampleCasual: "I graduated from university in 2021 and joined a design studio.",
                        sampleFormal: "I graduated from university in 2021 and joined a design studio.",
                        ipa: "/aɪ ˈɡrædʒueɪtɪd frəm ˌjuːnɪˈvɜːrsəti ɪn ˈtwenti ˈtwenti wʌn ənd dʒɔɪnd ə dɪˈzaɪn ˈstuːdioʊ/",
                        grammarHint: "Có mốc năm cụ thể 'in 2021' → dùng Quá khứ đơn cho cả hai động từ: 'graduated from university' và 'joined a design studio'.",
                        hints: [
                            {
                                "en": "graduated",
                                "vi": "đã tốt nghiệp",
                                "hintForm": "graduated",
                                "lemma": "graduated",
                                "hintVi": "đã tốt nghiệp",
                                "lemmaVi": "đã tốt nghiệp"
                            },
                            {
                                "en": "university",
                                "vi": "đại học",
                                "hintForm": "university",
                                "lemma": "university",
                                "hintVi": "đại học",
                                "lemmaVi": "đại học"
                            },
                            {
                                "en": "design studio",
                                "vi": "xưởng thiết kế",
                                "hintForm": "design studio",
                                "lemma": "design studio",
                                "hintVi": "xưởng thiết kế",
                                "lemmaVi": "xưởng thiết kế"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I graduated from college in 2021 and joined a design studio." }
                        ],
                        keywords: ["graduated", "university", "2021", "joined", "design", "studio"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu chuẩn khi tóm tắt tiểu sử nghề nghiệp theo trình tự thời gian trong buổi phỏng vấn.",
                            "grammar_points": [
                                "Hễ nhắc đích danh một năm trong quá khứ ('in 2021'), BẮT BUỘC chia Quá khứ đơn (KHÔNG viết 'I have graduated in 2021').",
                                "Tốt nghiệp trường nào dùng giới từ 'from': 'graduate from university'."
                            ],
                            "native_alternatives": [
                                { "en": "After graduating from university in 2021, I joined a design studio.", "note_vi": "Mở đầu bằng 'After graduating...' tạo câu phức mượt hơn cho phỏng vấn." }
                            ],
                            "pro_tip": "Đọc năm từ 2020 trở đi rất gọn kiểu Mỹ: '2021' = 'twenty twenty-one'."
                        }
                    },
                    {
                        id: "st7_04_11",
                        context: "Tình huống 11/15 • Khoe thành quả ăn uống lành mạnh trong tháng này",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "daily",
                        tense: "present_perfect",
                        form: "negative",
                        explanation: "Dùng phủ định Hiện tại hoàn thành 'hasn't eaten ... this month' vì tháng này vẫn chưa kết thúc.",
                        vi: "Tháng này anh ấy chưa ăn đồ ăn nhanh một lần nào cả.",
                        sampleCasual: "He hasn't eaten fast food once this month.",
                        sampleFormal: "He has not eaten fast food once this month.",
                        ipa: "/hiː ˈhæznt ˈiːtn fæst fuːd wʌns ðɪs mʌnθ/",
                        grammarHint: "V3 của 'eat' là 'eaten' (KHÔNG dùng 'ate') + 'once' (dù chỉ một lần) + 'this month' (tháng này chưa hết).",
                        hints: [
                            {
                                "en": "eaten",
                                "vi": "đã ăn",
                                "hintForm": "eaten",
                                "lemma": "eat",
                                "hintVi": "đã ăn",
                                "lemmaVi": "ăn"
                            },
                            {
                                "en": "fast food",
                                "vi": "đồ ăn nhanh",
                                "hintForm": "fast food",
                                "lemma": "fast food",
                                "hintVi": "đồ ăn nhanh",
                                "lemmaVi": "đồ ăn nhanh"
                            },
                            {
                                "en": "this month",
                                "vi": "tháng này",
                                "hintForm": "this month",
                                "lemma": "this month",
                                "hintVi": "tháng này",
                                "lemmaVi": "tháng này"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "He hasn't had fast food once this month." }
                        ],
                        keywords: ["hasn't", "eaten", "fast", "food", "once", "month"],
                        aiExplanation: {
                            "context_summary": "Câu chuyện lối sống lành mạnh rất hay gặp khi chia sẻ tiến độ giữ kỷ luật ăn uống trong tháng.",
                            "grammar_points": [
                                "Ba cột bất quy tắc: 'eat' → 'ate' (V2) → 'eaten' (V3, /ˈiːtn/).",
                                "Đặt 'once' trong câu phủ định ('hasn't eaten ... once') nhấn mạnh cực mạnh: 'chưa hề ăn dù chỉ một lần'."
                            ],
                            "native_alternatives": [
                                { "en": "He hasn't touched fast food all month.", "note_vi": "'hasn't touched...' = không đụng tới miếng nào cả tháng nay." }
                            ],
                            "pro_tip": "Phát âm 'once' đọc bắt đầu bằng âm /w/: /wʌns/."
                        }
                    },
                    {
                        id: "st7_04_12",
                        context: "Tình huống 12/15 • Giải thích kế hoạch chi tiêu của năm ngoái",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "travel",
                        tense: "past",
                        form: "negative",
                        explanation: "Dùng phủ định Quá khứ đơn 'didn't travel ... last year' vì năm ngoái đã kết thúc hoàn toàn.",
                        vi: "Năm ngoái chúng mình đã không đi du lịch nước ngoài vì tiết kiệm tiền mua nhà.",
                        sampleCasual: "We didn't travel abroad last year because we saved for our home.",
                        sampleFormal: "We did not travel abroad last year because we saved for our home.",
                        ipa: "/wiː ˈdɪdnt ˈtrævl əˈbrɔːd læst jɪr bɪˈkɒz wiː seɪvd fər ˈaʊər hoʊm/",
                        grammarHint: "Mốc 'last year' đã khép lại → dùng Quá khứ đơn phủ định 'We didn't travel abroad' (sau 'didn't' động từ nguyên mẫu) + 'saved for our home'.",
                        hints: [
                            {
                                "en": "travel abroad",
                                "vi": "đi du lịch nước ngoài",
                                "hintForm": "travel abroad",
                                "lemma": "travel abroad",
                                "hintVi": "đi du lịch nước ngoài",
                                "lemmaVi": "đi du lịch nước ngoài"
                            },
                            {
                                "en": "last year",
                                "vi": "năm ngoái",
                                "hintForm": "last year",
                                "lemma": "last year",
                                "hintVi": "năm ngoái",
                                "lemmaVi": "năm ngoái"
                            },
                            {
                                "en": "saved",
                                "vi": "đã tiết kiệm",
                                "hintForm": "saved",
                                "lemma": "save",
                                "hintVi": "đã tiết kiệm",
                                "lemmaVi": "cứu, tiết kiệm"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "We didn't travel abroad last year because we were saving for our home." }
                        ],
                        keywords: ["didn't", "travel", "abroad", "last", "year", "saved", "home"],
                        aiExplanation: {
                            "context_summary": "Câu chia sẻ đời thực về ưu tiên tài chính gia đình trong năm đã qua.",
                            "grammar_points": [
                                "Sau trợ động từ 'didn't', động từ chính 'travel' giữ nguyên mẫu (KHÔNG thêm '-ed').",
                                "Cụm 'save for [mục tiêu]' = tiết kiệm tiền cho việc gì ('save for our home')."
                            ],
                            "native_alternatives": [
                                { "en": "We skipped traveling abroad last year to save up for a house.", "note_vi": "'save up for' = tích cóp dành dụm tiền cho một khoản lớn." }
                            ],
                            "pro_tip": "Phát âm 'saved' gọn 1 âm tiết với âm cuối /vd/: /seɪvd/."
                        }
                    },
                    {
                        id: "st7_04_13",
                        context: "Tình huống 13/15 • Hỏi mốc thời gian chuyển đến thành phố khi trò chuyện",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "daily",
                        tense: "past",
                        form: "question",
                        explanation: "Quy tắc vàng: câu hỏi mốc thời gian bắt đầu bằng 'When' LUÔN dùng Quá khứ đơn ('When did you...?'), không bao giờ dùng Hiện tại hoàn thành.",
                        vi: "Bạn đã chuyển đến thành phố này từ khi nào vậy?",
                        sampleCasual: "When did you move to this city?",
                        sampleFormal: "When did you move to this city?",
                        ipa: "/wen dɪd juː muːv tə ðɪs ˈsɪti/",
                        grammarHint: "Hỏi mốc thời gian cụ thể với 'When' LUÔN dùng 'When did you + V nguyên mẫu?' (KHÔNG hỏi 'When have you moved?').",
                        hints: [
                            {
                                "en": "move",
                                "vi": "chuyển đến",
                                "hintForm": "move",
                                "lemma": "move",
                                "hintVi": "chuyển đến",
                                "lemmaVi": "chuyển đến"
                            },
                            {
                                "en": "city",
                                "vi": "thành phố",
                                "hintForm": "city",
                                "lemma": "city",
                                "hintVi": "thành phố",
                                "lemmaVi": "thành phố"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "When did you move here?" }
                        ],
                        keywords: ["when", "did", "move", "this", "city"],
                        aiExplanation: {
                            "context_summary": "Điểm bẫy ngữ pháp quan trọng nhất của bài đối chiếu: thấy 'When' hỏi mốc quá khứ là chọn ngay 'did'.",
                            "grammar_points": [
                                "Phân biệt 2 câu hỏi cực hay nhầm: 'How long have you lived in this city?' (sống được bao lâu rồi → Hiện tại hoàn thành) ↔ 'When did you move to this city?' (chuyển tới từ lúc nào → Quá khứ đơn).",
                                "Sau 'did you', động từ 'move' ở dạng nguyên mẫu."
                            ],
                            "native_alternatives": [
                                { "en": "What year did you move to this city?", "note_vi": "Hỏi thẳng mốc năm cụ thể." }
                            ],
                            "pro_tip": "Ghi nhớ quy tắc thép: 'How long have you...?' (Hiện tại hoàn thành) ↔ 'When did you...?' (Quá khứ đơn)."
                        }
                    },
                    {
                        id: "st7_04_14",
                        context: "Tình huống 14/15 • Hỏi kiểm tra tiến độ xử lý sự cố trong ngày hôm nay",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "office",
                        tense: "present_perfect",
                        form: "question",
                        explanation: "Dùng câu hỏi Hiện tại hoàn thành 'Have you spoken ... today?' để kiểm tra việc cần làm trong ngày đang diễn ra.",
                        vi: "Hôm nay bạn đã nói chuyện với nhà cung cấp về sự chậm trễ chưa?",
                        sampleCasual: "Have you spoken to the supplier about the delay today?",
                        sampleFormal: "Have you spoken with the supplier about the delay today?",
                        ipa: "/hæv juː ˈspoʊkən tə ðə səˈplaɪər əˈbaʊt ðə dɪˈleɪ təˈdeɪ/",
                        grammarHint: "V3 của 'speak' là 'spoken' (KHÔNG dùng 'spoke') + 'to the supplier about the delay today?'.",
                        hints: [
                            {
                                "en": "spoken",
                                "vi": "đã nói chuyện",
                                "hintForm": "spoken",
                                "lemma": "spoken",
                                "hintVi": "đã nói chuyện",
                                "lemmaVi": "đã nói chuyện"
                            },
                            {
                                "en": "supplier",
                                "vi": "nhà cung cấp",
                                "hintForm": "supplier",
                                "lemma": "supplier",
                                "hintVi": "nhà cung cấp",
                                "lemmaVi": "nhà cung cấp"
                            },
                            {
                                "en": "delay",
                                "vi": "sự chậm trễ",
                                "hintForm": "delay",
                                "lemma": "delay",
                                "hintVi": "sự chậm trễ",
                                "lemmaVi": "sự chậm trễ"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Have you talked to the supplier about the delay today?" }
                        ],
                        keywords: ["have", "spoken", "supplier", "about", "delay", "today"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi công sở sát thực tế khi cả nhóm đang theo sát đơn hàng hay lịch giao của đối tác trong ngày.",
                            "grammar_points": [
                                "Ba cột bất quy tắc: 'speak' → 'spoke' (V2) → 'spoken' (V3, /ˈspoʊkən/).",
                                "Vì 'today' vẫn chưa hết (bạn vẫn còn thời gian gọi trong hôm nay), câu hỏi dùng Hiện tại hoàn thành 'Have you spoken...?'"
                            ],
                            "native_alternatives": [
                                { "en": "Have you followed up with the supplier about the delay today?", "note_vi": "'follow up with' = liên hệ thúc giục, kiểm tra lại tiến độ." }
                            ],
                            "pro_tip": "Phát âm 'supplier' nhấn âm 2: /səˈplaɪər/."
                        }
                    },
                    {
                        id: "st7_04_15",
                        context: "Tình huống 15/15 • Kết hợp cả 2 thì để giới thiệu bề dày kinh nghiệm và cột mốc thăng tiến",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "interview",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Vế 1 dùng Hiện tại hoàn thành cho thâm niên kéo dài đến nay ('I've worked ... for four years'); vế 2 chuyển sang Quá khứ đơn cho cột mốc năm ngoái ('I became ... last year').",
                        vi: "Mình đã làm trong ngành bán lẻ được bốn năm, và năm ngoái mình đã trở thành giám sát viên.",
                        sampleCasual: "I've worked in retail for four years, and I became a supervisor last year.",
                        sampleFormal: "I have worked in retail for four years, and I became a supervisor last year.",
                        ipa: "/aɪv wɜːrkt ɪn ˈriːteɪl fər fɔːr jɪrz ənd aɪ bɪˈkeɪm ə ˈsuːpərvaɪzər læst jɪr/",
                        grammarHint: "Ghép 2 thì chuẩn: vế còn tiếp diễn dùng 'I've worked in retail for four years'; vế có 'last year' dùng Quá khứ đơn 'I became a supervisor last year'.",
                        hints: [
                            {
                                "en": "retail",
                                "vi": "ngành bán lẻ",
                                "hintForm": "retail",
                                "lemma": "retail",
                                "hintVi": "ngành bán lẻ",
                                "lemmaVi": "ngành bán lẻ"
                            },
                            {
                                "en": "supervisor",
                                "vi": "giám sát viên",
                                "hintForm": "supervisor",
                                "lemma": "supervisor",
                                "hintVi": "giám sát viên",
                                "lemmaVi": "giám sát viên"
                            },
                            {
                                "en": "last year",
                                "vi": "năm ngoái",
                                "hintForm": "last year",
                                "lemma": "last year",
                                "hintVi": "năm ngoái",
                                "lemmaVi": "năm ngoái"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I've been in retail for four years, and I became a supervisor last year." }
                        ],
                        keywords: ["i've", "worked", "retail", "four", "years", "became", "supervisor", "last"],
                        aiExplanation: {
                            "context_summary": "Câu chốt Trạm 7.4 cực kỳ đắt giá cho buổi phỏng vấn: chuyển nhịp mượt mà giữa Hiện tại hoàn thành và Quá khứ đơn trong cùng một câu.",
                            "grammar_points": [
                                "Vế 1 ('I've worked in retail for four years') cho biết hiện tại bạn VẪN đang làm trong ngành bán lẻ.",
                                "Vế 2 ('I became a supervisor last year') nêu rõ cột mốc thăng chức xảy ra năm ngoái → chia Quá khứ đơn 'became' (V2 của 'become')."
                            ],
                            "native_alternatives": [
                                { "en": "I've worked in retail for four years and was promoted to supervisor last year.", "note_vi": "'be promoted to...' = được thăng chức lên vị trí..., rất ấn tượng khi phỏng vấn." }
                            ],
                            "pro_tip": "Phát âm 'retail' nhấn âm 1: /ˈriːteɪl/; 'supervisor' nhấn âm 1: /ˈsuːpərvaɪzər/."
                        }
                    }
                ]
            },
            // =========================================================================
            // TRẠM 5: QUÁ TRÌNH NỖ LỰC LIÊN TỤC ĐẾN NAY (HAVE/HAS BEEN + V-ING)
            // =========================================================================
            {
                id: "struct_present_perfect_continuous",
                number: 41,
                stageId: "stage_7",
                stage: "Chặng 7: Trải nghiệm, Thành tựu & Hiện tại hoàn thành",
                orderInStage: 5,
                level: "B1",
                topics: ["daily", "office", "food_shop", "travel", "interview"],
                title: "Quá trình nỗ lực liên tục đến nay (Have/Has been + V-ing)",
                shortName: "Quá trình liên tục đến nay (Have been + V-ing)",
                formula: "(+) S + have/has + been + V-ing  |  (-) S + haven't/hasn't + been + V-ing  |  (?) (Wh-) + Have/Has + S + been + V-ing?",
                description: "Dùng thì Hiện tại hoàn thành tiếp diễn để nhấn mạnh quá trình làm việc, học tập hay chờ đợi kéo dài liên tục từ quá khứ đến hiện tại, các thói quen gần đây ('lately / recently') hoặc hành động vừa dừng nhưng vẫn còn dấu hiệu trước mắt.",
                tips: [
                    "Khác với Hiện tại hoàn thành đơn (nhấn mạnh KẾT QUẢ hoặc SỐ LƯỢNG: 'We've finished three reports'), 'have/has been + V-ing' nhấn mạnh QUÁ TRÌNH kéo dài liên tục ('She's been working on it since Monday').",
                    "Hay đi kèm các dấu hiệu chỉ quá trình gần đây và liên tục: 'for...', 'since...', 'all morning / all afternoon', 'lately', 'recently'.",
                    "Không dùng dạng '-ing' với các động từ trạng thái như 'know', 'own', 'believe', 'want' — các động từ đó luôn giữ nguyên Hiện tại hoàn thành đơn ('We've known each other', không dùng 'We've been knowing')."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st7_05_01",
                        context: "Tình huống 1/15 • Chia sẻ quá trình kiên trì tự học tiếng Anh",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "daily",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng 'I've been + V-ing + for...' để nhấn mạnh nỗ lực học tập đều đặn kéo dài đến hiện tại.",
                        vi: "Mình đã kiên trì học tiếng Anh mỗi tối suốt tám tháng nay rồi.",
                        sampleCasual: "I've been learning English every evening for eight months.",
                        sampleFormal: "I have been learning English every evening for eight months.",
                        ipa: "/aɪv bɪn ˈlɜːrnɪŋ ˈɪŋɡlɪʃ ˈevri ˈiːvnɪŋ fər eɪt mʌnθs/",
                        grammarHint: "Dùng 'I've been learning English' (nhấn mạnh quá trình học liên tục) + 'every evening for eight months'.",
                        hints: [
                            {
                                "en": "learning English",
                                "vi": "học tiếng Anh",
                                "hintForm": "learning English",
                                "lemma": "learning English",
                                "hintVi": "học tiếng Anh",
                                "lemmaVi": "học tiếng Anh"
                            },
                            {
                                "en": "every evening",
                                "vi": "mỗi tối",
                                "hintForm": "every evening",
                                "lemma": "every evening",
                                "hintVi": "mỗi tối",
                                "lemmaVi": "mỗi tối"
                            },
                            {
                                "en": "eight months",
                                "vi": "tám tháng",
                                "hintForm": "eight months",
                                "lemma": "eight months",
                                "hintVi": "tám tháng",
                                "lemmaVi": "tám tháng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I've been studying English every evening for eight months." }
                        ],
                        keywords: ["i've", "been", "learning", "english", "every", "evening", "eight", "months"],
                        aiExplanation: {
                            "context_summary": "Câu chia sẻ cực kỳ tự nhiên và truyền cảm hứng khi kể về thói quen học ngoại ngữ đều đặn của bạn.",
                            "grammar_points": [
                                "'I've been learning...' nhấn mạnh sự duy trì liên tục từ 8 tháng trước đến tận bây giờ (và vẫn đang tiếp tục).",
                                "Trong giao tiếp nhanh, 'been' đọc nhẹ là /bɪn/ để câu giữ nhịp mượt mà."
                            ],
                            "native_alternatives": [
                                { "en": "I've been practicing English every night for the past eight months.", "note_vi": "'for the past eight months' = trong suốt tám tháng qua." }
                            ],
                            "pro_tip": "Nhớ luôn giữ đủ 3 mảnh ghép: 'have/has' + 'been' + 'V-ing' (đừng bỏ quên 'been')."
                        }
                    },
                    {
                        id: "st7_05_02",
                        context: "Tình huống 2/15 • Cập nhật đầu việc đang dồn sức làm trong tuần",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "office",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Chia ngôi thứ ba số ít 'She's been working on... since...' để nhấn mạnh công việc đang theo sát liên tục.",
                        vi: "Cô ấy đã làm chiến dịch tiếp thị này liên tục từ sáng thứ Hai.",
                        sampleCasual: "She's been working on this marketing campaign since Monday morning.",
                        sampleFormal: "She has been working on this marketing campaign since Monday morning.",
                        ipa: "/ʃiːz bɪn ˈwɜːrkɪŋ ɒn ðɪs ˈmɑːrkɪtɪŋ kæmˈpeɪn sɪns ˈmʌndeɪ ˈmɔːrnɪŋ/",
                        grammarHint: "Dùng 'She's been' ('She has been') + 'working on' (làm dự án/nhiệm vụ nào) + 'since Monday morning'.",
                        hints: [
                            {
                                "en": "working on",
                                "vi": "đang làm, thực hiện (dự án)",
                                "hintForm": "working on",
                                "lemma": "working on",
                                "hintVi": "đang làm, thực hiện (dự án)",
                                "lemmaVi": "đang làm, thực hiện (dự án)"
                            },
                            {
                                "en": "marketing campaign",
                                "vi": "chiến dịch tiếp thị",
                                "hintForm": "marketing campaign",
                                "lemma": "marketing campaign",
                                "hintVi": "chiến dịch tiếp thị",
                                "lemmaVi": "chiến dịch tiếp thị"
                            },
                            {
                                "en": "Monday morning",
                                "vi": "sáng thứ Hai",
                                "hintForm": "Monday morning",
                                "lemma": "Monday morning",
                                "hintVi": "sáng thứ Hai",
                                "lemmaVi": "sáng thứ Hai"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "She has been working on this marketing campaign since Monday morning." }
                        ],
                        keywords: ["she's", "been", "working", "marketing", "campaign", "since", "monday", "morning"],
                        aiExplanation: {
                            "context_summary": "Câu cập nhật tình hình đồng nghiệp rất chuẩn công sở khi giải thích cô ấy đang tập trung vào đầu việc nào.",
                            "grammar_points": [
                                "Cụm động từ công sở quan trọng: 'work on [dự án / báo cáo / chiến dịch]' = dồn sức thực hiện hạng mục đó.",
                                "Không đặt giới từ 'on' sau 'since' ('since Monday morning', không viết 'since on Monday morning')."
                            ],
                            "native_alternatives": [
                                { "en": "She's been focused on this marketing campaign since Monday morning.", "note_vi": "Nhấn mạnh mức độ tập trung cao độ cho chiến dịch." }
                            ],
                            "pro_tip": "Chữ 'g' trong 'campaign' hoàn toàn CÂM — đọc nhấn âm 2 là /kæmˈpeɪn/."
                        }
                    },
                    {
                        id: "st7_05_03",
                        context: "Tình huống 3/15 • Than nhẹ khi chờ chuyến bay bị trễ ở sân bay",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "travel",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng 'We've been waiting... for...' để nhấn mạnh cảm giác chờ đợi kéo dài đến tận lúc nói.",
                        vi: "Chúng mình đã ngồi đợi ở cổng lên máy bay gần một tiếng đồng hồ rồi.",
                        sampleCasual: "We've been waiting at the boarding gate for nearly an hour.",
                        sampleFormal: "We have been waiting at the boarding gate for nearly an hour.",
                        ipa: "/wiːv bɪn ˈweɪtɪŋ æt ðə ˈbɔːrdɪŋ ɡeɪt fər ˈnɪrli ən ˈaʊər/",
                        grammarHint: "Dùng 'We've been waiting at the boarding gate' + 'for nearly an hour' (dùng 'an' trước 'hour' vì chữ 'h' câm).",
                        hints: [
                            {
                                "en": "waiting",
                                "vi": "chờ đợi",
                                "hintForm": "waiting",
                                "lemma": "wait",
                                "hintVi": "chờ đợi",
                                "lemmaVi": "chờ, đợi"
                            },
                            {
                                "en": "boarding gate",
                                "vi": "cổng lên máy bay",
                                "hintForm": "boarding gate",
                                "lemma": "boarding gate",
                                "hintVi": "cổng lên máy bay",
                                "lemmaVi": "cổng lên máy bay"
                            },
                            {
                                "en": "nearly an hour",
                                "vi": "gần một tiếng đồng hồ",
                                "hintForm": "nearly an hour",
                                "lemma": "nearly an hour",
                                "hintVi": "gần một tiếng đồng hồ",
                                "lemmaVi": "gần một tiếng đồng hồ"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "We've been waiting at the boarding gate for almost an hour." }
                        ],
                        keywords: ["we've", "been", "waiting", "boarding", "gate", "nearly", "hour"],
                        aiExplanation: {
                            "context_summary": "Câu giao tiếp sân bay cực kỳ thực tế khi bạn nhắn tin cập nhật cho người nhà hoặc nói chuyện với hành khách bên cạnh.",
                            "grammar_points": [
                                "Động từ 'wait' khi nhấn mạnh quãng thời gian chờ lâu gần như luôn chia Hiện tại hoàn thành tiếp diễn ('We've been waiting...').",
                                "Chữ 'h' trong 'hour' câm (/ˈaʊər/) nên bắt buộc dùng mạo từ 'an hour'."
                            ],
                            "native_alternatives": [
                                { "en": "We've been sitting at the boarding gate for almost an hour now.", "note_vi": "Thêm 'now' ở cuối nhấn mạnh sự sốt ruột khi chờ lâu." }
                            ],
                            "pro_tip": "Cụm từ sân bay cần thuộc lòng: 'boarding pass' (thẻ lên máy bay) và 'boarding gate' (cổng lên máy bay)."
                        }
                    },
                    {
                        id: "st7_05_04",
                        context: "Tình huống 4/15 • Kể chuyện người nhà tất bật chuẩn bị bữa cơm sum họp",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "food_shop",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng 'He's been cooking... all afternoon' để diễn tả hoạt động kéo dài xuyên suốt cả buổi chiều.",
                        vi: "Anh ấy đã nấu nướng trong bếp suốt cả buổi chiều cho bữa tối gia đình.",
                        sampleCasual: "He's been cooking in the kitchen all afternoon for our family dinner.",
                        sampleFormal: "He has been cooking in the kitchen all afternoon for our family dinner.",
                        ipa: "/hiːz bɪn ˈkʊkɪŋ ɪn ðə ˈkɪtʃɪn ɔːl ˌæftərˈnuːn fər ˈaʊər ˈfæməli ˈdɪnər/",
                        grammarHint: "Dùng 'He's been cooking in the kitchen' + 'all afternoon' (KHÔNG thêm 'for' trước 'all afternoon') + 'for our family dinner'.",
                        hints: [
                            {
                                "en": "cooking",
                                "vi": "nấu nướng",
                                "hintForm": "cooking",
                                "lemma": "cooking",
                                "hintVi": "nấu nướng",
                                "lemmaVi": "nấu nướng"
                            },
                            {
                                "en": "all afternoon",
                                "vi": "suốt cả buổi chiều",
                                "hintForm": "all afternoon",
                                "lemma": "all afternoon",
                                "hintVi": "suốt cả buổi chiều",
                                "lemmaVi": "suốt cả buổi chiều"
                            },
                            {
                                "en": "family dinner",
                                "vi": "bữa tối gia đình",
                                "hintForm": "family dinner",
                                "lemma": "family dinner",
                                "hintVi": "bữa tối gia đình",
                                "lemmaVi": "bữa tối gia đình"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "He's been cooking all afternoon for our family dinner." }
                        ],
                        keywords: ["he's", "been", "cooking", "kitchen", "all", "afternoon", "family", "dinner"],
                        aiExplanation: {
                            "context_summary": "Câu kể chuyện gia đình ấm áp, đồng thời lưu ý cách dùng chuẩn cụm 'all morning / all afternoon / all day'.",
                            "grammar_points": [
                                "Quy tắc quan trọng: KHÔNG đặt giới từ 'for' trước 'all morning / all afternoon / all day' (nói 'all afternoon', không nói 'for all afternoon').",
                                "'for our family dinner' nêu mục đích cho bữa tiệc sum họp."
                            ],
                            "native_alternatives": [
                                { "en": "He's been busy in the kitchen all afternoon preparing our family dinner.", "note_vi": "Cách diễn đạt sinh động, giàu hình ảnh." }
                            ],
                            "pro_tip": "Phân biệt: 'for three hours' (có 'for') ↔ 'all afternoon' (không có 'for')."
                        }
                    },
                    {
                        id: "st7_05_05",
                        context: "Tình huống 5/15 • Báo cáo tiến độ kiểm thử sản phẩm trong cuộc họp",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "office",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng 'Our team has been testing... since...' cho quá trình kiểm thử vẫn đang chạy từ đầu tuần.",
                        vi: "Nhóm mình đã chạy thử tính năng mới liên tục từ đầu tuần này.",
                        sampleCasual: "Our team has been testing the new feature since early this week.",
                        sampleFormal: "Our team has been testing the new feature since early this week.",
                        ipa: "/ˈaʊər tiːm hæz bɪn ˈtestɪŋ ðə nuː ˈfiːtʃər sɪns ˈɜːrli ðɪs wiːk/",
                        grammarHint: "Chủ ngữ tập thể 'Our team' chia số ít 'has been testing' + 'the new feature since early this week'.",
                        hints: [
                            {
                                "en": "testing",
                                "vi": "kiểm thử, chạy thử",
                                "hintForm": "testing",
                                "lemma": "test",
                                "hintVi": "kiểm thử, chạy thử",
                                "lemmaVi": "bài kiểm tra, thử nghiệm"
                            },
                            {
                                "en": "new feature",
                                "vi": "tính năng mới",
                                "hintForm": "new feature",
                                "lemma": "new feature",
                                "hintVi": "tính năng mới",
                                "lemmaVi": "tính năng mới"
                            },
                            {
                                "en": "early this week",
                                "vi": "đầu tuần này",
                                "hintForm": "early this week",
                                "lemma": "early this week",
                                "hintVi": "đầu tuần này",
                                "lemmaVi": "đầu tuần này"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Our team has been testing the new feature since the start of this week." }
                        ],
                        keywords: ["team", "has", "been", "testing", "new", "feature", "since", "early"],
                        aiExplanation: {
                            "context_summary": "Câu cập nhật kỹ thuật rất gọn và chuyên nghiệp khi báo cáo tiến độ dự án phần mềm hoặc sản phẩm.",
                            "grammar_points": [
                                "'early this week' là mốc bắt đầu ('từ đầu tuần này') nên đi trực tiếp sau 'since'.",
                                "'feature' là từ chuẩn trong công nghệ và sản phẩm để chỉ một tính năng cụ thể."
                            ],
                            "native_alternatives": [
                                { "en": "Our team has been running tests on the new feature since earlier this week.", "note_vi": "'run tests on...' rất hay dùng trong đội ngũ kỹ thuật và kiểm thử." }
                            ],
                            "pro_tip": "Phát âm 'feature' nhấn âm 1 với âm dài /iː/: /ˈfiːtʃər/ (khác với 'future' /ˈfjuːtʃər/)."
                        }
                    },
                    {
                        id: "st7_05_06",
                        context: "Tình huống 6/15 • Chia sẻ phương pháp luyện phát âm gần đây",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "daily",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng 'I've been practicing + V-ing ... lately' để nói về một thói quen rèn luyện mới duy trì gần đây.",
                        vi: "Gần đây mình đang luyện nói thành tiếng để cải thiện phát âm của mình.",
                        sampleCasual: "I've been practicing speaking out loud to improve my pronunciation lately.",
                        sampleFormal: "I have been practicing speaking out loud to improve my pronunciation lately.",
                        ipa: "/aɪv bɪn ˈpræktɪsɪŋ ˈspiːkɪŋ aʊt laʊd tuː ɪmˈpruːv maɪ prəˌnʌnsiˈeɪʃn ˈleɪtli/",
                        grammarHint: "Sau 'practice' luôn là V-ing ('practicing speaking out loud') + mục đích 'to improve my pronunciation' + 'lately'.",
                        hints: [
                            {
                                "en": "practicing",
                                "vi": "luyện tập",
                                "hintForm": "practicing",
                                "lemma": "practice",
                                "hintVi": "luyện tập",
                                "lemmaVi": "thực hành, luyện tập"
                            },
                            {
                                "en": "improve",
                                "vi": "cải thiện",
                                "hintForm": "improve",
                                "lemma": "improve",
                                "hintVi": "cải thiện",
                                "lemmaVi": "cải thiện"
                            },
                            {
                                "en": "pronunciation",
                                "vi": "phát âm",
                                "hintForm": "pronunciation",
                                "lemma": "pronunciation",
                                "hintVi": "phát âm",
                                "lemmaVi": "phát âm"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Lately, I've been practicing speaking out loud to improve my pronunciation." }
                        ],
                        keywords: ["i've", "been", "practicing", "speaking", "loud", "improve", "pronunciation", "lately"],
                        aiExplanation: {
                            "context_summary": "Câu chia sẻ đúng thực tế người học tiếng Anh khi muốn kể với giáo viên hoặc bạn cùng lớp về cách luyện gần đây.",
                            "grammar_points": [
                                "Động từ 'practice' luôn đi với V-ing ('practice speaking'), không đi với 'to V'.",
                                "'lately' (gần đây) cực kỳ ăn khớp với Hiện tại hoàn thành tiếp diễn để nói về thói quen mới hình thành."
                            ],
                            "native_alternatives": [
                                { "en": "I've been working on my pronunciation lately by speaking out loud.", "note_vi": "'work on my pronunciation' = rèn giũa phát âm." }
                            ],
                            "pro_tip": "Chú ý chính tả và phát âm 'pronunciation': viết là '-nun-' (KHÔNG có chữ 'o' như 'pronounce') và đọc /prəˌnʌnsiˈeɪʃn/."
                        }
                    },
                    {
                        id: "st7_05_07",
                        context: "Tình huống 7/15 • Nhận xét mặt đường sau cơn mưa kéo dài cả sáng",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "daily",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng 'It's been + V-ing' giải thích nguyên nhân của một dấu hiệu hiện hữu ngay trước mắt ('the streets are still wet').",
                        vi: "Trời mưa suốt cả buổi sáng nay nên đường phố vẫn còn ướt.",
                        sampleCasual: "It's been raining all morning, so the streets are still wet.",
                        sampleFormal: "It has been raining all morning, so the streets are still wet.",
                        ipa: "/ɪts bɪn ˈreɪnɪŋ ɔːl ˈmɔːrnɪŋ soʊ ðə striːts ɑːr stɪl wet/",
                        grammarHint: "Ở đây 'It's been' là 'It has been' + 'raining all morning' + kết quả hiện tại ', so the streets are still wet'.",
                        hints: [
                            {
                                "en": "raining",
                                "vi": "mưa",
                                "hintForm": "raining",
                                "lemma": "rain",
                                "hintVi": "mưa",
                                "lemmaVi": "mưa"
                            },
                            {
                                "en": "all morning",
                                "vi": "suốt cả buổi sáng",
                                "hintForm": "all morning",
                                "lemma": "all morning",
                                "hintVi": "suốt cả buổi sáng",
                                "lemmaVi": "suốt cả buổi sáng"
                            },
                            {
                                "en": "wet",
                                "vi": "ẩm ướt",
                                "hintForm": "wet",
                                "lemma": "wet",
                                "hintVi": "ẩm ướt",
                                "lemmaVi": "ẩm ướt"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "It's been raining all morning, so the roads are still wet." }
                        ],
                        keywords: ["it's", "been", "raining", "all", "morning", "streets", "still", "wet"],
                        aiExplanation: {
                            "context_summary": "Ví dụ mẫu mực cho cách dùng thứ hai của Hiện tại hoàn thành tiếp diễn: giải thích bằng chứng nhìn thấy ngay ở hiện tại.",
                            "grammar_points": [
                                "Khi thấy đường ướt, tay dính sơn, hoặc ai đó thở hổn hển — ta dùng 'have/has been + V-ing' để giải thích hành động vừa diễn ra liên tục trước đó.",
                                "Không dùng 'for' trước 'all morning'."
                            ],
                            "native_alternatives": [
                                { "en": "It's been pouring all morning, so the streets are still soaked.", "note_vi": "'soaked' = ướt sũng." }
                            ],
                            "pro_tip": "Nhận diện nhanh: 'It's been...' LUÔN là viết tắt của 'It has been...' (không bao giờ là 'It is been')."
                        }
                    },
                    {
                        id: "st7_05_08",
                        context: "Tình huống 8/15 • Nêu đóng góp hỗ trợ nhân sự mới trong buổi phỏng vấn",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "interview",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng 'I've been helping [ai] + V nguyên mẫu' để mô tả trách nhiệm thực tế bạn đang đảm nhận gần đây.",
                        vi: "Mình đang hỗ trợ các nhân viên mới thích nghi với quy trình làm việc hằng ngày của nhóm.",
                        sampleCasual: "I've been helping new staff members adapt to our daily workflow.",
                        sampleFormal: "I have been helping new staff members adapt to our daily workflow.",
                        ipa: "/aɪv bɪn ˈhelpɪŋ nuː stæf ˈmembərz əˈdæpt tuː ˈaʊər ˈdeɪli ˈwɜːrkfloʊ/",
                        grammarHint: "Dùng 'helping new staff members adapt to' (thích nghi với dùng 'adapt to') + 'our daily workflow'.",
                        hints: [
                            {
                                "en": "helping",
                                "vi": "hỗ trợ, giúp đỡ",
                                "hintForm": "helping",
                                "lemma": "help",
                                "hintVi": "hỗ trợ, giúp đỡ",
                                "lemmaVi": "giúp đỡ"
                            },
                            {
                                "en": "staff members",
                                "vi": "các nhân viên",
                                "hintForm": "staff members",
                                "lemma": "staff members",
                                "hintVi": "các nhân viên",
                                "lemmaVi": "các nhân viên"
                            },
                            {
                                "en": "daily workflow",
                                "vi": "quy trình làm việc hằng ngày",
                                "hintForm": "daily workflow",
                                "lemma": "daily workflow",
                                "hintVi": "quy trình làm việc hằng ngày",
                                "lemmaVi": "quy trình làm việc hằng ngày"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I've been helping new team members adapt to our daily workflow." }
                        ],
                        keywords: ["i've", "been", "helping", "staff", "members", "adapt", "workflow"],
                        aiExplanation: {
                            "context_summary": "Câu trả lời rất ghi điểm trong phỏng vấn vì thể hiện tinh thần đồng đội và khả năng hướng dẫn người mới.",
                            "grammar_points": [
                                "Cụm động từ chuẩn: 'adapt to [môi trường / quy trình]' = thích nghi, bắt nhịp với điều mới.",
                                "'staff' đứng một mình không thêm '-s'; muốn đếm từng người dùng 'staff members'."
                            ],
                            "native_alternatives": [
                                { "en": "I've been onboarding new team members into our daily workflow.", "note_vi": "'onboard' = hướng dẫn hội nhập cho nhân sự mới, thuật ngữ công sở hiện đại." }
                            ],
                            "pro_tip": "Phân biệt: 'adapt' (/əˈdæpt/ = thích nghi) và 'adopt' (/əˈdɒpt/ = áp dụng / nhận nuôi)."
                        }
                    },
                    {
                        id: "st7_05_09",
                        context: "Tình huống 9/15 • Tâm sự với bạn về giấc ngủ dạo gần đây",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "daily",
                        tense: "present_perfect",
                        form: "negative",
                        explanation: "Dùng phủ định 'I haven't been + V-ing + lately' để nói một tình trạng kéo dài gần đây.",
                        vi: "Dạo gần đây mình ngủ không ngon giấc vì áp lực công việc.",
                        sampleCasual: "I haven't been sleeping well lately because of work stress.",
                        sampleFormal: "I have not been sleeping well lately because of work stress.",
                        ipa: "/aɪ ˈhævnt bɪn ˈsliːpɪŋ wel ˈleɪtli bɪˈkɒz əv wɜːrk stres/",
                        grammarHint: "Dùng phủ định 'I haven't been sleeping well lately' (trạng từ 'well' bổ nghĩa cho 'sleeping') + 'because of work stress'.",
                        hints: [
                            {
                                "en": "sleeping well",
                                "vi": "ngủ ngon giấc",
                                "hintForm": "sleeping well",
                                "lemma": "sleeping well",
                                "hintVi": "ngủ ngon giấc",
                                "lemmaVi": "ngủ ngon giấc"
                            },
                            {
                                "en": "lately",
                                "vi": "dạo gần đây",
                                "hintForm": "lately",
                                "lemma": "lately",
                                "hintVi": "dạo gần đây",
                                "lemmaVi": "dạo gần đây"
                            },
                            {
                                "en": "work stress",
                                "vi": "áp lực công việc",
                                "hintForm": "work stress",
                                "lemma": "work stress",
                                "hintVi": "áp lực công việc",
                                "lemmaVi": "áp lực công việc"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I haven't been sleeping well recently because of work stress." }
                        ],
                        keywords: ["haven't", "been", "sleeping", "well", "lately", "work", "stress"],
                        aiExplanation: {
                            "context_summary": "Câu chia sẻ rất gần gũi, dễ đồng cảm khi trò chuyện hỏi thăm sức khỏe giữa bạn bè hoặc đồng nghiệp.",
                            "grammar_points": [
                                "Bổ nghĩa cho động từ 'sleep' phải dùng trạng từ 'well' ('sleep well', không dùng 'sleep good').",
                                "Trước cụm danh từ 'work stress' dùng 'because of'."
                            ],
                            "native_alternatives": [
                                { "en": "Work stress has been keeping me from sleeping well lately.", "note_vi": "Đảo 'Work stress' lên làm chủ ngữ nghe rất tự nhiên." }
                            ],
                            "pro_tip": "Đừng nhầm 'late' (muộn) với 'lately' (dạo gần đây — đồng nghĩa với 'recently')."
                        }
                    },
                    {
                        id: "st7_05_10",
                        context: "Tình huống 10/15 • Chia sẻ thói quen chi tiêu tiết kiệm gần đây",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "food_shop",
                        tense: "present_perfect",
                        form: "negative",
                        explanation: "Dùng phủ định 'They haven't been + V-ing + much recently' kèm mục đích 'to save money'.",
                        vi: "Gần đây họ không đi ăn ngoài nhiều để tiết kiệm tiền.",
                        sampleCasual: "They haven't been eating out much recently to save money.",
                        sampleFormal: "They have not been eating out much recently in order to save money.",
                        ipa: "/ðeɪ ˈhævnt bɪn ˈiːtɪŋ aʊt mʌtʃ ˈriːsntli tə seɪv ˈmʌni/",
                        grammarHint: "Dùng 'They haven't been eating out much' + 'recently' + mục đích 'to save money'.",
                        hints: [
                            {
                                "en": "eating out",
                                "vi": "đi ăn ngoài",
                                "hintForm": "eating out",
                                "lemma": "eating out",
                                "hintVi": "đi ăn ngoài",
                                "lemmaVi": "đi ăn ngoài"
                            },
                            {
                                "en": "recently",
                                "vi": "gần đây",
                                "hintForm": "recently",
                                "lemma": "recently",
                                "hintVi": "gần đây",
                                "lemmaVi": "gần đây"
                            },
                            {
                                "en": "save money",
                                "vi": "tiết kiệm tiền",
                                "hintForm": "save money",
                                "lemma": "save money",
                                "hintVi": "tiết kiệm tiền",
                                "lemmaVi": "tiết kiệm tiền"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "They haven't been dining out much recently to save money." }
                        ],
                        keywords: ["haven't", "been", "eating", "out", "much", "recently", "save", "money"],
                        aiExplanation: {
                            "context_summary": "Câu chuyện sinh hoạt đời thực về việc tự nấu ăn ở nhà để quản lý chi tiêu.",
                            "grammar_points": [
                                "Trong câu phủ định, đặt 'much' sau cụm động từ ('haven't been eating out much') mang nghĩa 'không ... nhiều lắm'.",
                                "Chỉ mục đích sau động từ dùng 'to + V nguyên mẫu' ('to save money')."
                            ],
                            "native_alternatives": [
                                { "en": "They've been cutting back on eating out recently to save money.", "note_vi": "'cut back on' = cắt giảm bớt chi tiêu hay thói quen nào đó." }
                            ],
                            "pro_tip": "Phát âm 'recently' nhấn âm 1: /ˈriːsntli/."
                        }
                    },
                    {
                        id: "st7_05_11",
                        context: "Tình huống 11/15 • Giải thích lý do đồng nghiệp xin nghỉ ở nhà hôm nay",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "office",
                        tense: "present_perfect",
                        form: "negative",
                        explanation: "Chia phủ định ngôi số ít 'He hasn't been feeling well' để giải thích nguyên nhân đang nghỉ ngơi ở hiện tại.",
                        vi: "Anh ấy mấy hôm nay cảm thấy không được khỏe, nên hôm nay anh ấy đang nghỉ ở nhà.",
                        sampleCasual: "He hasn't been feeling well, so he's resting at home today.",
                        sampleFormal: "He has not been feeling well, so he is resting at home today.",
                        ipa: "/hiː ˈhæznt bɪn ˈfiːlɪŋ wel soʊ hiːz ˈrestɪŋ æt hoʊm təˈdeɪ/",
                        grammarHint: "Vế 1 dùng 'He hasn't been feeling well' (không khỏe mấy hôm nay); vế 2 dùng Hiện tại tiếp diễn 'so he's resting at home today'.",
                        hints: [
                            {
                                "en": "feeling well",
                                "vi": "cảm thấy khỏe",
                                "hintForm": "feeling well",
                                "lemma": "feeling well",
                                "hintVi": "cảm thấy khỏe",
                                "lemmaVi": "cảm thấy khỏe"
                            },
                            {
                                "en": "resting",
                                "vi": "đang nghỉ ngơi",
                                "hintForm": "resting",
                                "lemma": "rest",
                                "hintVi": "đang nghỉ ngơi",
                                "lemmaVi": "sự nghỉ ngơi"
                            },
                            {
                                "en": "at home",
                                "vi": "ở nhà",
                                "hintForm": "at home",
                                "lemma": "at home",
                                "hintVi": "ở nhà",
                                "lemmaVi": "ở nhà"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "He hasn't been feeling well lately, so he's resting at home today." }
                        ],
                        keywords: ["hasn't", "been", "feeling", "well", "resting", "home", "today"],
                        aiExplanation: {
                            "context_summary": "Câu thông báo nhẹ nhàng, lịch sự khi báo tin đồng nghiệp nghỉ ốm ở văn phòng.",
                            "grammar_points": [
                                "Với sức khỏe, 'well' là tính từ mang nghĩa 'khỏe mạnh' ('feel well', 'not feeling well').",
                                "Lưu ý hai dạng viết tắt của 'He's / hasn't': vế đầu là 'hasn't been feeling' (Hiện tại hoàn thành tiếp diễn), vế sau 'he's resting' là 'he is resting' (Hiện tại tiếp diễn ngay hôm nay)."
                            ],
                            "native_alternatives": [
                                { "en": "He's been feeling under the weather, so he's taking the day to rest at home.", "note_vi": "'under the weather' = hơi mệt, khó ở trong người — thành ngữ cực hay." }
                            ],
                            "pro_tip": "Phát âm gọn 'hasn't' là /ˈhæznt/."
                        }
                    },
                    {
                        id: "st7_05_12",
                        context: "Tình huống 12/15 • Hỏi thăm hành khách đang đứng chờ xe buýt sân bay",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "travel",
                        tense: "present_perfect",
                        form: "question",
                        explanation: "Dùng khung câu hỏi 'How long have you been + V-ing?' để hỏi thời gian chờ đợi kéo dài bao lâu rồi.",
                        vi: "Bạn đã đợi xe buýt ra sân bay được bao lâu rồi?",
                        sampleCasual: "How long have you been waiting for the airport bus?",
                        sampleFormal: "How long have you been waiting for the airport bus?",
                        ipa: "/haʊ lɒŋ hæv juː bɪn ˈweɪtɪŋ fər ði ˈerpɔːrt bʌs/",
                        grammarHint: "Đảo 'have' trước 'you': 'How long have you been waiting for' (chờ cái gì phải có 'for') + 'the airport bus?'.",
                        hints: [
                            {
                                "en": "waiting",
                                "vi": "đang chờ đợi",
                                "hintForm": "waiting",
                                "lemma": "wait",
                                "hintVi": "đang chờ đợi",
                                "lemmaVi": "chờ, đợi"
                            },
                            {
                                "en": "airport bus",
                                "vi": "xe buýt sân bay",
                                "hintForm": "airport bus",
                                "lemma": "airport bus",
                                "hintVi": "xe buýt sân bay",
                                "lemmaVi": "xe buýt sân bay"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "How long have you been waiting for the airport shuttle?" }
                        ],
                        keywords: ["how", "long", "have", "been", "waiting", "airport", "bus"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi bắt chuyện rất tự nhiên khi bạn mới bước ra trạm xe buýt và muốn biết liệu xe sắp tới chưa.",
                            "grammar_points": [
                                "Động từ 'wait' khi có đối tượng phía sau BẮT BUỘC đi với giới từ 'for': 'waiting for the airport bus'.",
                                "Trả lời nhanh: 'For about twenty minutes.' (Khoảng hai mươi phút rồi.)."
                            ],
                            "native_alternatives": [
                                { "en": "Have you been waiting long for the airport bus?", "note_vi": "Cách hỏi gọn khi muốn biết người kia có phải đợi lâu chưa." }
                            ],
                            "pro_tip": "Nhớ đọc 'the' trước 'airport' là /ði/: /ði ˈerpɔːrt bʌs/."
                        }
                    },
                    {
                        id: "st7_05_13",
                        context: "Tình huống 13/15 • Hỏi thăm bạn bè lâu ngày gặp lại dạo này bận dự án gì",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "daily",
                        tense: "present_perfect",
                        form: "question",
                        explanation: "Dùng câu hỏi Wh- 'What have you been + V-ing ... lately?' để hỏi thăm hoạt động gần đây của bạn bè.",
                        vi: "Dạo gần đây vào thời gian rảnh bạn đang làm dự án gì thế?",
                        sampleCasual: "What have you been working on in your free time lately?",
                        sampleFormal: "What have you been working on in your free time lately?",
                        ipa: "/wɒt hæv juː bɪn ˈwɜːrkɪŋ ɒn ɪn jʊr friː taɪm ˈleɪtli/",
                        grammarHint: "Đặt 'What' ở đầu câu và nhớ giữ giới từ 'on' sau 'working': 'What have you been working on in your free time lately?'.",
                        hints: [
                            {
                                "en": "working on",
                                "vi": "làm, thực hiện (dự án)",
                                "hintForm": "working on",
                                "lemma": "working on",
                                "hintVi": "làm, thực hiện (dự án)",
                                "lemmaVi": "làm, thực hiện (dự án)"
                            },
                            {
                                "en": "free time",
                                "vi": "thời gian rảnh",
                                "hintForm": "free time",
                                "lemma": "free time",
                                "hintVi": "thời gian rảnh",
                                "lemmaVi": "thời gian rảnh"
                            },
                            {
                                "en": "lately",
                                "vi": "dạo gần đây",
                                "hintForm": "lately",
                                "lemma": "lately",
                                "hintVi": "dạo gần đây",
                                "lemmaVi": "dạo gần đây"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "What have you been working on in your spare time lately?" }
                        ],
                        keywords: ["what", "have", "been", "working", "free", "time", "lately"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi thăm cực kỳ hay và sâu sắc khi trò chuyện với bạn bè thích tự học hoặc làm dự án cá nhân.",
                            "grammar_points": [
                                "Không bỏ rơi giới từ 'on' khi chuyển 'work on something' sang câu hỏi với 'What': 'What have you been working on?'.",
                                "'in your free time' và 'in your spare time' đều có nghĩa là 'vào thời gian rảnh'."
                            ],
                            "native_alternatives": [
                                { "en": "What have you been up to in your free time lately?", "note_vi": "'What have you been up to?' = Dạo này bạn bận rộn chuyện gì thế? — câu chào hỏi cực kỳ bản xứ." }
                            ],
                            "pro_tip": "Bỏ túi ngay câu hỏi thăm kinh điển khi gặp bạn cũ: 'What have you been up to lately?'."
                        }
                    },
                    {
                        id: "st7_05_14",
                        context: "Tình huống 14/15 • Hỏi về sự phối hợp liên phòng ban trong công việc",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "office",
                        tense: "present_perfect",
                        form: "question",
                        explanation: "Đặt câu hỏi Yes/No 'Have you been + V-ing...?' để hỏi về quá trình phối hợp làm việc trong tháng này.",
                        vi: "Tháng này bạn có đang phối hợp chặt chẽ với nhóm thiết kế không?",
                        sampleCasual: "Have you been working closely with the design team this month?",
                        sampleFormal: "Have you been working closely with the design team this month?",
                        ipa: "/hæv juː bɪn ˈwɜːrkɪŋ ˈkloʊsli wɪð ðə dɪˈzaɪn tiːm ðɪs mʌnθ/",
                        grammarHint: "Dùng cụm công sở chuẩn 'working closely with' (phối hợp chặt chẽ với) + 'the design team this month?'.",
                        hints: [
                            {
                                "en": "working closely",
                                "vi": "phối hợp chặt chẽ",
                                "hintForm": "working closely",
                                "lemma": "working closely",
                                "hintVi": "phối hợp chặt chẽ",
                                "lemmaVi": "phối hợp chặt chẽ"
                            },
                            {
                                "en": "design team",
                                "vi": "nhóm thiết kế",
                                "hintForm": "design team",
                                "lemma": "design team",
                                "hintVi": "nhóm thiết kế",
                                "lemmaVi": "nhóm thiết kế"
                            },
                            {
                                "en": "this month",
                                "vi": "tháng này",
                                "hintForm": "this month",
                                "lemma": "this month",
                                "hintVi": "tháng này",
                                "lemmaVi": "tháng này"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Have you been collaborating closely with the design team this month?" }
                        ],
                        keywords: ["have", "been", "working", "closely", "design", "team", "month"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi tự nhiên trong các buổi trao đổi công việc 1-1 với quản lý hoặc giữa các phòng ban.",
                            "grammar_points": [
                                "Kết hợp từ chuẩn công sở (collocation): 'work closely with [ai/nhóm nào]' = phối hợp ăn ý, sát sao cùng ai.",
                                "Trả lời ngắn gọn: 'Yes, I have.' / 'No, I haven't.'."
                            ],
                            "native_alternatives": [
                                { "en": "Have you been teaming up closely with the design team this month?", "note_vi": "'team up with' = bắt tay phối hợp cùng nhau." }
                            ],
                            "pro_tip": "Phát âm 'closely' có âm /s/ (KHÔNG phải /z/): /ˈkloʊsli/."
                        }
                    },
                    {
                        id: "st7_05_15",
                        context: "Tình huống 15/15 • Nhà tuyển dụng hỏi thời gian đảm nhận công việc hiện tại",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "interview",
                        tense: "present_perfect",
                        form: "question",
                        explanation: "Dùng 'How long have you been + V-ing... in your current role?' để hỏi sâu về trách nhiệm công việc hiện hành.",
                        vi: "Ở vị trí hiện tại bạn đã phụ trách quản lý tài khoản khách hàng được bao lâu rồi?",
                        sampleCasual: "How long have you been managing client accounts in your current role?",
                        sampleFormal: "How long have you been managing client accounts in your current role?",
                        ipa: "/haʊ lɒŋ hæv juː bɪn ˈmænɪdʒɪŋ ˈklaɪənt əˈkaʊnts ɪn jʊr ˈkɜːrənt roʊl/",
                        grammarHint: "Dùng 'How long have you been managing' + 'client accounts' + 'in your current role?' (vai trò hiện tại).",
                        hints: [
                            {
                                "en": "managing",
                                "vi": "quản lý, phụ trách",
                                "hintForm": "managing",
                                "lemma": "manage",
                                "hintVi": "quản lý, phụ trách",
                                "lemmaVi": "quản lý, xoay sở"
                            },
                            {
                                "en": "client accounts",
                                "vi": "tài khoản khách hàng",
                                "hintForm": "client accounts",
                                "lemma": "client accounts",
                                "hintVi": "tài khoản khách hàng",
                                "lemmaVi": "tài khoản khách hàng"
                            },
                            {
                                "en": "current role",
                                "vi": "vị trí hiện tại",
                                "hintForm": "current role",
                                "lemma": "current role",
                                "hintVi": "vị trí hiện tại",
                                "lemmaVi": "vị trí hiện tại"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "How long have you been handling client accounts in your current role?" }
                        ],
                        keywords: ["how", "long", "have", "been", "managing", "client", "accounts", "current", "role"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi phỏng vấn chuẩn B1 giúp nhà tuyển dụng nắm rõ thời gian bạn thực chiến ở đầu việc cốt lõi hiện nay.",
                            "grammar_points": [
                                "'current role' (hoặc 'current position') là cụm từ chuẩn mực để nói về công việc/chức danh bạn đang đảm nhận.",
                                "Trong kinh doanh dịch vụ, 'client accounts' dùng để chỉ danh sách khách hàng và hợp đồng bạn trực tiếp chăm sóc."
                            ],
                            "native_alternatives": [
                                { "en": "How long have you been looking after client accounts in your current position?", "note_vi": "'look after' = chăm sóc, phụ trách sát sao." }
                            ],
                            "pro_tip": "Phát âm 'current' nhấn âm 1 với âm dài /ɜːr/: /ˈkɜːrənt/."
                        }
                    }
                ]
            },
            // =========================================================================
            // TRẠM 6: TỔNG KẾT THÀNH TỰU, SỰ THAY ĐỔI & PHỎNG VẤN KINH NGHIỆM (ACHIEVEMENTS & EXPERIENCE)
            // =========================================================================
            {
                id: "struct_achievements_changes_experience",
                number: 42,
                stageId: "stage_7",
                stage: "Chặng 7: Trải nghiệm, Thành tựu & Hiện tại hoàn thành",
                orderInStage: 6,
                level: "B1",
                topics: ["daily", "office", "food_shop", "travel", "interview"],
                title: "Tổng kết thành tựu, Sự thay đổi & Phỏng vấn kinh nghiệm (Achievements & Experience)",
                shortName: "Thành tựu, Sự thay đổi & Phỏng vấn",
                formula: "Over the past [thời gian], S + have/has + V3/ed  |  S + have/has + increased / reduced / improved / gained...  |  What has been your biggest achievement...?",
                description: "Tổng hợp toàn bộ sức mạnh của thì Hiện tại hoàn thành để nói về những thay đổi tích cực theo thời gian, báo cáo thành quả bằng con số cụ thể và trình bày thành tựu ấn tượng khi đi phỏng vấn.",
                tips: [
                    "Cụm mở câu cực kỳ chuyên nghiệp khi tổng kết thay đổi hay tiến bộ kéo dài đến nay: 'Over the past year / Over the last ten years / Over the past few years, S + have/has + V3/ed'.",
                    "Trong công việc và phỏng vấn, hãy gắn Hiện tại hoàn thành với các động từ hành động tạo kết quả rõ ràng: 'increased' (tăng), 'reduced' (giảm), 'improved' (cải thiện), 'gained' (tích lũy được), 'developed' (phát triển).",
                    "Khi khen hoặc tổng kết thành tựu lớn nhất, cấu trúc 'My proudest achievement has been + V-ing' và câu hỏi 'What has been your biggest achievement so far?' giúp bạn ghi điểm chuẩn trình độ B1."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st7_06_01",
                        context: "Tình huống 1/15 • Tổng kết thói quen tích cực rèn luyện được trong năm qua",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "daily",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng 'Over the past year, I've built...' để tổng kết một thói quen tốt hình thành suốt một năm qua đến nay.",
                        vi: "Trong một năm qua, mình đã xây dựng được một thói quen buổi sáng đều đặn.",
                        sampleCasual: "Over the past year, I've built a consistent morning routine.",
                        sampleFormal: "Over the past year, I have built a consistent morning routine.",
                        ipa: "/ˈoʊvər ðə pæst jɪr aɪv bɪlt ə kənˈsɪstənt ˈmɔːrnɪŋ ruːˈtiːn/",
                        grammarHint: "Mở câu bằng 'Over the past year,' + Hiện tại hoàn thành 'I've built' (V3 của 'build') + 'a consistent morning routine'.",
                        hints: [
                            {
                                "en": "past year",
                                "vi": "một năm qua",
                                "hintForm": "past year",
                                "lemma": "past year",
                                "hintVi": "một năm qua",
                                "lemmaVi": "một năm qua"
                            },
                            {
                                "en": "consistent",
                                "vi": "đều đặn, nhất quán",
                                "hintForm": "consistent",
                                "lemma": "consistent",
                                "hintVi": "đều đặn, nhất quán",
                                "lemmaVi": "đều đặn, nhất quán"
                            },
                            {
                                "en": "morning routine",
                                "vi": "thói quen buổi sáng",
                                "hintForm": "morning routine",
                                "lemma": "morning routine",
                                "hintVi": "thói quen buổi sáng",
                                "lemmaVi": "thói quen buổi sáng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Over the past year, I've developed a consistent morning routine." }
                        ],
                        keywords: ["over", "past", "year", "i've", "built", "consistent", "morning", "routine"],
                        aiExplanation: {
                            "context_summary": "Câu tổng kết bản thân cực kỳ tích cực, dùng rất hay khi chia sẻ hành trình phát triển cá nhân.",
                            "grammar_points": [
                                "'Over the past year' = xuyên suốt một năm vừa qua cho tới tận hôm nay → luôn đi với Hiện tại hoàn thành.",
                                "Ba cột bất quy tắc: 'build' → 'built' → 'built' (/bɪlt/)."
                            ],
                            "native_alternatives": [
                                { "en": "Over the past year, I've stuck to a solid morning routine.", "note_vi": "'stick to a routine' = duy trì đều đặn một lịch sinh hoạt." }
                            ],
                            "pro_tip": "Phát âm 'routine' nhấn âm 2 với âm /iː/ dài: /ruːˈtiːn/."
                        }
                    },
                    {
                        id: "st7_06_02",
                        context: "Tình huống 2/15 • Nhận xét diện mạo thay đổi của quê hương",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "A2",
                        topic: "daily",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng 'has changed a lot over the last...' để mô tả sự đổi thay rõ rệt kéo dài đến hiện tại.",
                        vi: "Quê hương mình đã thay đổi rất nhiều trong mười năm qua.",
                        sampleCasual: "My hometown has changed a lot over the last ten years.",
                        sampleFormal: "My hometown has changed a lot over the last ten years.",
                        ipa: "/maɪ ˈhoʊmtaʊn hæz tʃeɪndʒd ə lɒt ˈoʊvər ðə læst ten jɪrz/",
                        grammarHint: "Chủ ngữ số ít 'My hometown' chia 'has changed a lot' + cụm 'over the last ten years' (trong suốt 10 năm qua).",
                        hints: [
                            {
                                "en": "hometown",
                                "vi": "quê hương",
                                "hintForm": "hometown",
                                "lemma": "hometown",
                                "hintVi": "quê hương",
                                "lemmaVi": "quê hương"
                            },
                            {
                                "en": "changed a lot",
                                "vi": "thay đổi rất nhiều",
                                "hintForm": "changed a lot",
                                "lemma": "changed a lot",
                                "hintVi": "thay đổi rất nhiều",
                                "lemmaVi": "thay đổi rất nhiều"
                            },
                            {
                                "en": "ten years",
                                "vi": "mười năm",
                                "hintForm": "ten years",
                                "lemma": "ten years",
                                "hintVi": "mười năm",
                                "lemmaVi": "mười năm"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "My hometown has changed a lot over the past ten years." }
                        ],
                        keywords: ["hometown", "has", "changed", "lot", "over", "last", "ten", "years"],
                        aiExplanation: {
                            "context_summary": "Câu mở đầu quen thuộc khi kể chuyện về quê nhà hoặc trả lời chủ đề quê hương trong giao tiếp B1.",
                            "grammar_points": [
                                "Phân biệt rất quan trọng: 'last year' (mốc đã khép lại → Quá khứ đơn), nhưng 'over the last ten years' (quãng thời gian tính tới tận hôm nay → Hiện tại hoàn thành).",
                                "'a lot' đặt ngay sau động từ 'changed' đóng vai trò trạng từ chỉ mức độ."
                            ],
                            "native_alternatives": [
                                { "en": "My hometown has transformed dramatically over the past decade.", "note_vi": "'transformed dramatically' = lột xác mạnh mẽ, từ vựng rất sáng ở mức B1–B2." }
                            ],
                            "pro_tip": "Cả 'over the last ten years' và 'over the past ten years' đều chuẩn và dùng thay thế nhau được."
                        }
                    },
                    {
                        id: "st7_06_03",
                        context: "Tình huống 3/15 • Khen hạ tầng giao thông thành phố khi trò chuyện cùng du khách",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "travel",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng 'has become + much more + tính từ' (V3 của 'become' quay về 'become') để nói về sự tiến bộ rõ rệt.",
                        vi: "Giao thông công cộng ở thành phố này đã trở nên thuận tiện hơn nhiều.",
                        sampleCasual: "Public transport in this city has become much more convenient.",
                        sampleFormal: "Public transportation in this city has become much more convenient.",
                        ipa: "/ˈpʌblɪk ˈtrænspɔːrt ɪn ðɪs ˈsɪti hæz bɪˈkʌm mʌtʃ mɔːr kənˈviːniənt/",
                        grammarHint: "V3 của 'become' là 'become' (KHÔNG dùng 'became' sau 'has') + nhấn mạnh so sánh hơn bằng 'much more convenient'.",
                        hints: [
                            {
                                "en": "public transport",
                                "vi": "giao thông công cộng",
                                "hintForm": "public transport",
                                "lemma": "public transport",
                                "hintVi": "giao thông công cộng",
                                "lemmaVi": "giao thông công cộng"
                            },
                            {
                                "en": "more convenient",
                                "vi": "thuận tiện hơn",
                                "hintForm": "more convenient",
                                "lemma": "more convenient",
                                "hintVi": "thuận tiện hơn",
                                "lemmaVi": "thuận tiện hơn"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Public transportation in this city has become much more convenient." }
                        ],
                        keywords: ["public", "transport", "city", "has", "become", "much", "convenient"],
                        aiExplanation: {
                            "context_summary": "Câu nhận xét tự nhiên về sự phát triển đô thị và trải nghiệm di chuyển trong thành phố.",
                            "grammar_points": [
                                "Ba cột bất quy tắc dễ nhầm: 'become' (V1) → 'became' (V2 quá khứ đơn) → 'become' (V3 hiện tại hoàn thành).",
                                "Trước so sánh hơn ('more convenient'), dùng 'much' (KHÔNG dùng 'very') để nhấn mạnh ý 'hơn rất nhiều'."
                            ],
                            "native_alternatives": [
                                { "en": "Getting around this city by public transit has become so much easier.", "note_vi": "'get around' = di chuyển đi lại trong thành phố." }
                            ],
                            "pro_tip": "Phát âm 'convenient' nhấn âm 2: /kənˈviːniənt/."
                        }
                    },
                    {
                        id: "st7_06_04",
                        context: "Tình huống 4/15 • Nhận xét xu hướng mua sắm thực phẩm thời hiện đại",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "food_shop",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng 'has completely changed how...' để nêu một thay đổi sâu rộng trong đời sống hiện đại.",
                        vi: "Mua sắm trực tuyến đã thay đổi hoàn toàn cách mọi người mua thực phẩm thiết yếu.",
                        sampleCasual: "Online shopping has completely changed how people buy groceries.",
                        sampleFormal: "Online shopping has completely changed the way people buy groceries.",
                        ipa: "/ˈɒnlaɪn ˈʃɒpɪŋ hæz kəmˈpliːtli tʃeɪndʒd haʊ ˈpiːpl baɪ ˈɡroʊsəriz/",
                        grammarHint: "Đặt trạng từ 'completely' giữa 'has' và 'changed' + 'how people buy groceries' ('groceries' luôn ở số nhiều).",
                        hints: [
                            {
                                "en": "online shopping",
                                "vi": "mua sắm trực tuyến",
                                "hintForm": "online shopping",
                                "lemma": "online shopping",
                                "hintVi": "mua sắm trực tuyến",
                                "lemmaVi": "mua sắm trực tuyến"
                            },
                            {
                                "en": "completely changed",
                                "vi": "thay đổi hoàn toàn",
                                "hintForm": "completely changed",
                                "lemma": "completely changed",
                                "hintVi": "thay đổi hoàn toàn",
                                "lemmaVi": "thay đổi hoàn toàn"
                            },
                            {
                                "en": "groceries",
                                "vi": "thực phẩm, đồ tạp hóa",
                                "hintForm": "groceries",
                                "lemma": "groceries",
                                "hintVi": "thực phẩm, đồ tạp hóa",
                                "lemmaVi": "thực phẩm, đồ tạp hóa"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Online shopping has completely changed the way people buy groceries." }
                        ],
                        keywords: ["online", "shopping", "has", "completely", "changed", "buy", "groceries"],
                        aiExplanation: {
                            "context_summary": "Câu thảo luận xã hội hiện đại rất hay dùng trong giao tiếp hằng ngày hoặc bài nói trình độ B1.",
                            "grammar_points": [
                                "Chủ ngữ dạng V-ing ('Online shopping') luôn chia động từ số ít ('has completely changed').",
                                "'groceries' (thực phẩm, đồ ăn uống thiết yếu đi chợ/siêu thị hằng tuần) luôn dùng ở dạng số nhiều."
                            ],
                            "native_alternatives": [
                                { "en": "Online shopping has totally reshaped how people do their grocery shopping.", "note_vi": "'do grocery shopping' = đi chợ, đi siêu thị mua thực phẩm." }
                            ],
                            "pro_tip": "Phát âm 'groceries' gọn thành 3 âm tiết nhấn âm 1: /ˈɡroʊsəriz/."
                        }
                    },
                    {
                        id: "st7_06_05",
                        context: "Tình huống 5/15 • Báo cáo thành tích nổi bật của nhóm bằng số liệu cụ thể",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "office",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng 'has increased [chỉ số] by [phần trăm]' — mẫu câu vàng để báo cáo kết quả công việc định lượng.",
                        vi: "Năm nay nhóm mình đã tăng mức độ hài lòng của khách hàng lên hai mươi phần trăm.",
                        sampleCasual: "Our team has increased customer satisfaction by twenty percent this year.",
                        sampleFormal: "Our team has increased customer satisfaction by twenty percent this year.",
                        ipa: "/ˈaʊər tiːm hæz ɪnˈkriːst ˈkʌstəmər ˌsætɪsˈfækʃn baɪ ˈtwenti pərˈsent ðɪs jɪr/",
                        grammarHint: "Tăng thêm bao nhiêu phần trăm dùng giới từ 'by' ('increased ... by twenty percent') + 'this year'.",
                        hints: [
                            {
                                "en": "increased",
                                "vi": "đã tăng lên",
                                "hintForm": "increased",
                                "lemma": "increase",
                                "hintVi": "đã tăng lên",
                                "lemmaVi": "tăng lên"
                            },
                            {
                                "en": "customer satisfaction",
                                "vi": "sự hài lòng của khách hàng",
                                "hintForm": "customer satisfaction",
                                "lemma": "customer satisfaction",
                                "hintVi": "sự hài lòng của khách hàng",
                                "lemmaVi": "sự hài lòng của khách hàng"
                            },
                            {
                                "en": "twenty percent",
                                "vi": "hai mươi phần trăm",
                                "hintForm": "twenty percent",
                                "lemma": "twenty percent",
                                "hintVi": "hai mươi phần trăm",
                                "lemmaVi": "hai mươi phần trăm"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Our team has boosted customer satisfaction by twenty percent this year." }
                        ],
                        keywords: ["team", "has", "increased", "customer", "satisfaction", "twenty", "percent"],
                        aiExplanation: {
                            "context_summary": "Câu báo cáo thành tích chuẩn mực nhất ở công sở và CV: có hành động rõ ràng kèm con số đo lường.",
                            "grammar_points": [
                                "Phân biệt giới từ số liệu: 'increase by 20%' = tăng THÊM 20%; còn 'increase to 90%' = tăng LÊN MỨC 90%.",
                                "'percent' không bao giờ thêm '-s' dù số phía trước lớn hơn 1 ('twenty percent')."
                            ],
                            "native_alternatives": [
                                { "en": "We've managed to raise customer satisfaction by 20% this year.", "note_vi": "Dùng 'manage to' nhấn mạnh nỗ lực vượt khó đạt kết quả." }
                            ],
                            "pro_tip": "Khi báo cáo thành tích trong phỏng vấn, luôn ưu tiên nêu con số cụ thể bằng cấu trúc '... by [số]%!'."
                        }
                    },
                    {
                        id: "st7_06_06",
                        context: "Tình huống 6/15 • Trình bày hiệu quả cải tiến quy trình làm việc",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "office",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng 'We've reduced ... since + V-ing' để chứng minh kết quả rõ rệt sau khi áp dụng cải tiến mới.",
                        vi: "Chúng mình đã giảm thiểu các lỗi xử lý kể từ khi áp dụng bảng kiểm mới.",
                        sampleCasual: "We've reduced processing errors since introducing the new checklist.",
                        sampleFormal: "We have reduced processing errors since introducing the new checklist.",
                        ipa: "/wiːv rɪˈduːst ˈprɒsesɪŋ ˈerərz sɪns ˌɪntrəˈduːsɪŋ ðə nuː ˈtʃeklɪst/",
                        grammarHint: "Dùng 'We've reduced processing errors' + sau giới từ 'since' (khi cùng chủ ngữ 'We') có thể dùng gọn V-ing: 'since introducing the new checklist'.",
                        hints: [
                            {
                                "en": "reduced",
                                "vi": "đã giảm bớt",
                                "hintForm": "reduced",
                                "lemma": "reduce",
                                "hintVi": "đã giảm bớt",
                                "lemmaVi": "giảm, làm giảm"
                            },
                            {
                                "en": "processing errors",
                                "vi": "các lỗi xử lý",
                                "hintForm": "processing errors",
                                "lemma": "processing errors",
                                "hintVi": "các lỗi xử lý",
                                "lemmaVi": "các lỗi xử lý"
                            },
                            {
                                "en": "checklist",
                                "vi": "bảng kiểm, danh sách kiểm tra",
                                "hintForm": "checklist",
                                "lemma": "checklist",
                                "hintVi": "bảng kiểm, danh sách kiểm tra",
                                "lemmaVi": "bảng kiểm, danh sách kiểm tra"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "We've reduced processing errors since we introduced the new checklist." }
                        ],
                        keywords: ["we've", "reduced", "processing", "errors", "since", "introducing", "checklist"],
                        aiExplanation: {
                            "context_summary": "Câu nói cực kỳ thuyết phục khi báo cáo sáng kiến cải tiến chất lượng công việc hoặc trả lời phỏng vấn.",
                            "grammar_points": [
                                "Khi hai vế có cùng chủ ngữ, có thể rút gọn 'since we introduced' thành 'since introducing' cho câu gọn và chuyên nghiệp hơn.",
                                "Đuôi '-ed' của 'reduced' đọc thành âm /t/: /rɪˈduːst/."
                            ],
                            "native_alternatives": [
                                { "en": "We've cut down on processing errors since rolling out the new checklist.", "note_vi": "'cut down on' = cắt giảm; 'roll out' = đưa vào áp dụng rộng rãi." }
                            ],
                            "pro_tip": "Cặp động từ báo cáo công sở đi đôi: 'increase' (tăng hiệu suất/doanh thu) ↔ 'reduce' (giảm lỗi/chi phí/thời gian)."
                        }
                    },
                    {
                        id: "st7_06_07",
                        context: "Tình huống 7/15 • Tóm tắt kỹ năng tích lũy được khi trả lời phỏng vấn",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "interview",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng 'I've gained strong + kỹ năng + from...' để giới thiệu điểm mạnh rút ra từ kinh nghiệm thực tế.",
                        vi: "Mình đã tích lũy được kỹ năng giải quyết vấn đề vững vàng từ các vị trí trước đây.",
                        sampleCasual: "I've gained strong problem-solving skills from my previous roles.",
                        sampleFormal: "I have gained strong problem-solving skills from my previous roles.",
                        ipa: "/aɪv ɡeɪnd strɒŋ ˈprɒbləm ˌsɒlvɪŋ skɪlz frəm maɪ ˈpriːviəs roʊlz/",
                        grammarHint: "Dùng cụm chuẩn phỏng vấn 'gained strong problem-solving skills' + 'from my previous roles'.",
                        hints: [
                            {
                                "en": "gained",
                                "vi": "đã tích lũy, thu nhận được",
                                "hintForm": "gained",
                                "lemma": "gain",
                                "hintVi": "đã tích lũy, thu nhận được",
                                "lemmaVi": "đạt được, thu được"
                            },
                            {
                                "en": "problem-solving skills",
                                "vi": "kỹ năng giải quyết vấn đề",
                                "hintForm": "problem-solving skills",
                                "lemma": "problem-solving skills",
                                "hintVi": "kỹ năng giải quyết vấn đề",
                                "lemmaVi": "kỹ năng giải quyết vấn đề"
                            },
                            {
                                "en": "previous roles",
                                "vi": "các vị trí trước đây",
                                "hintForm": "previous roles",
                                "lemma": "previous roles",
                                "hintVi": "các vị trí trước đây",
                                "lemmaVi": "các vị trí trước đây"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I've developed strong problem-solving skills from my previous jobs." }
                        ],
                        keywords: ["i've", "gained", "strong", "problem-solving", "skills", "previous", "roles"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu chuẩn mực để khoe kỹ năng cốt lõi trong phần giới thiệu bản thân hoặc trả lời câu hỏi về điểm mạnh.",
                            "grammar_points": [
                                "Kết hợp từ chuẩn: 'gain skills / gain experience' (tích lũy kỹ năng / kinh nghiệm).",
                                "Tính từ ghép 'problem-solving' dùng dấu gạch nối khi đứng trước danh từ 'skills'."
                            ],
                            "native_alternatives": [
                                { "en": "My previous roles have equipped me with strong problem-solving skills.", "note_vi": "'equip someone with...' = trang bị cho ai kỹ năng gì, rất sang trong phỏng vấn." }
                            ],
                            "pro_tip": "Phát âm 'previous' nhấn âm 1: /ˈpriːviəs/."
                        }
                    },
                    {
                        id: "st7_06_08",
                        context: "Tình huống 8/15 • Trả lời câu hỏi phỏng vấn về thành tựu đáng tự hào nhất",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "interview",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng mẫu câu B1 sáng giá 'My proudest achievement has been + V-ing' để trả lời câu hỏi phỏng vấn trọng tâm.",
                        vi: "Thành tựu đáng tự hào nhất của mình là dẫn dắt một dự án lớn hoàn thành đúng tiến độ.",
                        sampleCasual: "My proudest achievement has been leading a major project on schedule.",
                        sampleFormal: "My proudest achievement has been leading a major project on schedule.",
                        ipa: "/maɪ ˈpraʊdɪst əˈtʃiːvmənt hæz bɪn ˈliːdɪŋ ə ˈmeɪdʒər ˈprɒdʒekt ɒn ˈskedʒuːl/",
                        grammarHint: "Dùng so sánh nhất 'My proudest achievement' + 'has been leading' (V-ing đóng vai trò danh động từ) + 'a major project on schedule'.",
                        hints: [
                            {
                                "en": "proudest achievement",
                                "vi": "thành tựu đáng tự hào nhất",
                                "hintForm": "proudest achievement",
                                "lemma": "proudest achievement",
                                "hintVi": "thành tựu đáng tự hào nhất",
                                "lemmaVi": "thành tựu đáng tự hào nhất"
                            },
                            {
                                "en": "major project",
                                "vi": "dự án lớn, trọng điểm",
                                "hintForm": "major project",
                                "lemma": "major project",
                                "hintVi": "dự án lớn, trọng điểm",
                                "lemmaVi": "dự án lớn, trọng điểm"
                            },
                            {
                                "en": "on schedule",
                                "vi": "đúng tiến độ",
                                "hintForm": "on schedule",
                                "lemma": "on schedule",
                                "hintVi": "đúng tiến độ",
                                "lemmaVi": "đúng tiến độ"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "My proudest achievement has been leading a major project on time." }
                        ],
                        keywords: ["proudest", "achievement", "has", "been", "leading", "major", "project", "schedule"],
                        aiExplanation: {
                            "context_summary": "Câu trả lời mẫu cực kỳ ấn tượng cho câu hỏi quen thuộc của mọi nhà tuyển dụng: 'Thành tựu bạn tự hào nhất là gì?'.",
                            "grammar_points": [
                                "Ở đây 'leading...' là danh động từ (gerund) giải thích thành tựu đó là việc gì, đứng sau động từ nối 'has been'.",
                                "Tính từ ngắn 'proud' (1 âm tiết) đổi sang so sánh nhất là 'proudest' (không nói 'most proud')."
                            ],
                            "native_alternatives": [
                                { "en": "The achievement I'm proudest of is delivering a major project right on schedule.", "note_vi": "Cách nói linh hoạt, rất tự nhiên khi phỏng vấn trực tiếp." }
                            ],
                            "pro_tip": "Phát âm 'achievement' nhấn âm 2 với âm dài /iː/: /əˈtʃiːvmənt/."
                        }
                    },
                    {
                        id: "st7_06_09",
                        context: "Tình huống 9/15 • Chia sẻ bí quyết mở rộng vốn từ tiếng Anh",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "daily",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng chủ ngữ V-ing 'Reading every day' chia số ít 'has helped me + V nguyên mẫu' để nói về hiệu quả của thói quen học tập.",
                        vi: "Việc đọc sách mỗi ngày đã giúp mình mở rộng vốn từ vựng đáng kể.",
                        sampleCasual: "Reading every day has helped me expand my vocabulary significantly.",
                        sampleFormal: "Reading every day has helped me expand my vocabulary significantly.",
                        ipa: "/ˈriːdɪŋ ˈevri deɪ hæz helpt miː ɪkˈspænd maɪ voʊˈkæbjəleri sɪɡˈnɪfɪkəntli/",
                        grammarHint: "Chủ ngữ V-ing 'Reading every day' chia số ít 'has helped me expand' + 'my vocabulary significantly'.",
                        hints: [
                            {
                                "en": "expand",
                                "vi": "mở rộng",
                                "hintForm": "expand",
                                "lemma": "expand",
                                "hintVi": "mở rộng",
                                "lemmaVi": "mở rộng"
                            },
                            {
                                "en": "vocabulary",
                                "vi": "vốn từ vựng",
                                "hintForm": "vocabulary",
                                "lemma": "vocabulary",
                                "hintVi": "vốn từ vựng",
                                "lemmaVi": "vốn từ vựng"
                            },
                            {
                                "en": "significantly",
                                "vi": "một cách đáng kể",
                                "hintForm": "significantly",
                                "lemma": "significantly",
                                "hintVi": "một cách đáng kể",
                                "lemmaVi": "một cách đáng kể"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Reading every day has helped me grow my vocabulary significantly." }
                        ],
                        keywords: ["reading", "every", "day", "has", "helped", "expand", "vocabulary", "significantly"],
                        aiExplanation: {
                            "context_summary": "Câu chia sẻ kinh nghiệm tự học rất thuyết phục khi trao đổi với bạn cùng lớp hoặc giáo viên tiếng Anh.",
                            "grammar_points": [
                                "Cụm kết hợp từ chuẩn học thuật & giao tiếp: 'expand one's vocabulary' (mở rộng vốn từ vựng).",
                                "Trạng từ 'significantly' (một cách đáng kể) nâng cấp câu nói rõ rệt hơn so với 'a lot'."
                            ],
                            "native_alternatives": [
                                { "en": "Daily reading has done wonders for expanding my vocabulary.", "note_vi": "'do wonders for' = mang lại hiệu quả tuyệt vời cho..." }
                            ],
                            "pro_tip": "Phát âm 'vocabulary' nhấn âm 2: /voʊˈkæbjəleri/."
                        }
                    },
                    {
                        id: "st7_06_10",
                        context: "Tình huống 10/15 • Đánh giá tác động tích cực của công cụ làm việc trực tuyến",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "office",
                        tense: "present_perfect",
                        form: "affirmative",
                        explanation: "Dùng cấu trúc 'have made [thứ gì] + so sánh hơn' để nêu kết quả cải thiện rõ rệt trong công việc.",
                        vi: "Các công cụ làm việc từ xa đã giúp sự phối hợp giữa các phòng ban nhanh hơn nhiều.",
                        sampleCasual: "Remote tools have made teamwork much faster across different departments.",
                        sampleFormal: "Remote tools have made teamwork much faster across different departments.",
                        ipa: "/rɪˈmoʊt tuːlz hæv meɪd ˈtiːmwɜːrk mʌtʃ ˈfæstər əˈkrɒs ˈdɪfrənt dɪˈpɑːrtmənts/",
                        grammarHint: "Dùng 'have made teamwork much faster' (làm cho điều gì trở nên thế nào dùng 'make + N + tính từ') + 'across different departments'.",
                        hints: [
                            {
                                "en": "remote tools",
                                "vi": "các công cụ làm việc từ xa",
                                "hintForm": "remote tools",
                                "lemma": "remote tools",
                                "hintVi": "các công cụ làm việc từ xa",
                                "lemmaVi": "các công cụ làm việc từ xa"
                            },
                            {
                                "en": "teamwork",
                                "vi": "sự phối hợp nhóm",
                                "hintForm": "teamwork",
                                "lemma": "teamwork",
                                "hintVi": "sự phối hợp nhóm",
                                "lemmaVi": "sự phối hợp nhóm"
                            },
                            {
                                "en": "departments",
                                "vi": "các phòng ban",
                                "hintForm": "departments",
                                "lemma": "department",
                                "hintVi": "các phòng ban",
                                "lemmaVi": "phòng ban, cục, sở"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Remote tools have made collaboration much faster across different departments." }
                        ],
                        keywords: ["remote", "tools", "have", "made", "teamwork", "faster", "departments"],
                        aiExplanation: {
                            "context_summary": "Câu nhận xét chuyên nghiệp khi thảo luận về cách làm việc hiện đại trong doanh nghiệp.",
                            "grammar_points": [
                                "Cấu trúc 'make + tân ngữ + tính từ' ('make teamwork much faster') rất ngắn gọn và mạnh mẽ khi đánh giá tác động.",
                                "Giới từ 'across' mang nghĩa xuyên suốt, kết nối qua nhiều bộ phận ('across different departments')."
                            ],
                            "native_alternatives": [
                                { "en": "Remote tools have really sped up cross-department teamwork.", "note_vi": "'speed up' (V3: 'sped up') = đẩy nhanh tốc độ." }
                            ],
                            "pro_tip": "Phát âm 'remote' nhấn âm 2: /rɪˈmoʊt/; 'departments' nhấn âm 2: /dɪˈpɑːrtmənts/."
                        }
                    },
                    {
                        id: "st7_06_11",
                        context: "Tình huống 11/15 • Nêu góc nhìn cân bằng hai mặt về công nghệ",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "daily",
                        tense: "present_perfect",
                        form: "negative",
                        explanation: "Ghép khẳng định 'has improved' và phủ định 'hasn't solved' bằng liên từ 'though' để trình bày quan điểm sắc sảo.",
                        vi: "Công nghệ đã cải thiện việc giao tiếp, dù nó vẫn chưa giải quyết được mọi vấn đề.",
                        sampleCasual: "Technology has improved communication, though it hasn't solved every problem.",
                        sampleFormal: "Technology has improved communication, although it has not solved every problem.",
                        ipa: "/tekˈnɒlədʒi hæz ɪmˈpruːvd kəˌmjuːnɪˈkeɪʃn ðoʊ ɪt ˈhæznt sɒlvd ˈevri ˈprɒbləm/",
                        grammarHint: "Dùng 'Technology has improved communication' + ', though it hasn't solved every problem' (sau 'every' là danh từ số ít 'problem').",
                        hints: [
                            {
                                "en": "improved",
                                "vi": "đã cải thiện",
                                "hintForm": "improved",
                                "lemma": "improve",
                                "hintVi": "đã cải thiện",
                                "lemmaVi": "cải thiện, nâng cao"
                            },
                            {
                                "en": "communication",
                                "vi": "sự giao tiếp",
                                "hintForm": "communication",
                                "lemma": "communication",
                                "hintVi": "sự giao tiếp",
                                "lemmaVi": "sự giao tiếp"
                            },
                            {
                                "en": "solved",
                                "vi": "đã giải quyết",
                                "hintForm": "solved",
                                "lemma": "solved",
                                "hintVi": "đã giải quyết",
                                "lemmaVi": "đã giải quyết"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Technology has improved communication, although it hasn't solved every problem." }
                        ],
                        keywords: ["technology", "has", "improved", "communication", "though", "hasn't", "solved", "problem"],
                        aiExplanation: {
                            "context_summary": "Câu lập luận cân bằng hai chiều cực kỳ ăn điểm khi thảo luận chủ đề đời sống hiện đại ở trình độ B1.",
                            "grammar_points": [
                                "Cả 'technology' và 'communication' khi nói chung đều là danh từ không đếm được → không dùng mạo từ 'the' và chia động từ số ít ('has improved').",
                                "Sau 'every' luôn là danh từ đếm được số ít: 'every problem' (KHÔNG viết 'every problems')."
                            ],
                            "native_alternatives": [
                                { "en": "While technology has improved communication, it hasn't fixed every issue.", "note_vi": "Mở đầu bằng 'While...' tạo câu tương phản rất mượt." }
                            ],
                            "pro_tip": "Phát âm 'though' đọc giống /ðoʊ/ (chữ 'gh' hoàn toàn câm, khác với 'through' /θruː/)."
                        }
                    },
                    {
                        id: "st7_06_12",
                        context: "Tình huống 12/15 • Cập nhật doanh số trung thực và lạc quan trong cuộc họp quý",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "office",
                        tense: "present_perfect",
                        form: "negative",
                        explanation: "Kết hợp phủ định Hiện tại hoàn thành ('haven't reached ... yet') với xu hướng hiện tại ('but they're growing').",
                        vi: "Doanh số của chúng mình chưa đạt mục tiêu năm, nhưng vẫn đang tăng trưởng.",
                        sampleCasual: "Our sales haven't reached the annual target yet, but they're growing.",
                        sampleFormal: "Our sales have not reached the annual target yet, but they are growing.",
                        ipa: "/ˈaʊər seɪlz ˈhævnt riːtʃt ði ˈænjuəl ˈtɑːrɡɪt jet bʌt ðer ˈɡroʊɪŋ/",
                        grammarHint: "'sales' (doanh số) chia số nhiều 'haven't reached' + 'the annual target yet' + ', but they're growing'.",
                        hints: [
                            {
                                "en": "reached",
                                "vi": "đã đạt tới",
                                "hintForm": "reached",
                                "lemma": "reach",
                                "hintVi": "đã đạt tới",
                                "lemmaVi": "vươn tới, chạm tới, đến nơi"
                            },
                            {
                                "en": "annual target",
                                "vi": "mục tiêu hằng năm",
                                "hintForm": "annual target",
                                "lemma": "annual target",
                                "hintVi": "mục tiêu hằng năm",
                                "lemmaVi": "mục tiêu hằng năm"
                            },
                            {
                                "en": "growing",
                                "vi": "đang tăng trưởng",
                                "hintForm": "growing",
                                "lemma": "grow",
                                "hintVi": "đang tăng trưởng",
                                "lemmaVi": "lớn lên, phát triển, trồng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Our sales haven't hit the annual target yet, but they're growing." }
                        ],
                        keywords: ["sales", "haven't", "reached", "annual", "target", "yet", "growing"],
                        aiExplanation: {
                            "context_summary": "Câu báo cáo kinh doanh rất thực tế và chuyên nghiệp: thẳng thắn nêu khoảng cách mục tiêu nhưng vẫn giữ góc nhìn tích cực.",
                            "grammar_points": [
                                "'sales' mang nghĩa doanh số bán hàng luôn ở dạng số nhiều → chia 'haven't reached' và thay bằng đại từ 'they'.",
                                "Cụm kết hợp chuẩn kinh doanh: 'reach / hit the annual target' (đạt mục tiêu doanh thu năm)."
                            ],
                            "native_alternatives": [
                                { "en": "Our sales haven't hit our yearly goal yet, but they're steadily growing.", "note_vi": "'steadily growing' = đang tăng trưởng ổn định." }
                            ],
                            "pro_tip": "Phát âm 'annual' nhấn âm 1: /ˈænjuəl/ (hằng năm)."
                        }
                    },
                    {
                        id: "st7_06_13",
                        context: "Tình huống 13/15 • Đặt câu hỏi sâu để trò chuyện với bạn lâu ngày gặp lại",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "daily",
                        tense: "present_perfect",
                        form: "question",
                        explanation: "Dùng câu hỏi Wh- 'How has [chủ ngữ] changed over...?' để gợi mở câu chuyện về sự thay đổi cuộc sống.",
                        vi: "Cuộc sống hằng ngày của bạn đã thay đổi như thế nào trong vài năm qua?",
                        sampleCasual: "How has your daily life changed over the past few years?",
                        sampleFormal: "How has your daily life changed over the past few years?",
                        ipa: "/haʊ hæz jʊr ˈdeɪli laɪf tʃeɪndʒd ˈoʊvər ðə pæst fjuː jɪrz/",
                        grammarHint: "Chủ ngữ số ít 'your daily life' đảo 'has' lên sau 'How': 'How has your daily life changed' + 'over the past few years?'.",
                        hints: [
                            {
                                "en": "daily life",
                                "vi": "cuộc sống hằng ngày",
                                "hintForm": "daily life",
                                "lemma": "daily life",
                                "hintVi": "cuộc sống hằng ngày",
                                "lemmaVi": "cuộc sống hằng ngày"
                            },
                            {
                                "en": "changed",
                                "vi": "đã thay đổi",
                                "hintForm": "changed",
                                "lemma": "change",
                                "hintVi": "đã thay đổi",
                                "lemmaVi": "thay đổi, đổi"
                            },
                            {
                                "en": "past few years",
                                "vi": "vài năm qua",
                                "hintForm": "past few years",
                                "lemma": "past few years",
                                "hintVi": "vài năm qua",
                                "lemmaVi": "vài năm qua"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "How has your daily life changed over the last few years?" }
                        ],
                        keywords: ["how", "has", "daily", "life", "changed", "past", "few", "years"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi mở giàu chiều sâu giúp cuộc trò chuyện tiếng Anh vượt khỏi mức xã giao cơ bản sang trao đổi tự nhiên trình độ B1.",
                            "grammar_points": [
                                "Trật tự câu hỏi Wh- Hiện tại hoàn thành: Wh- + have/has + S + V3/ed?",
                                "Cụm 'over the past few years' là dấu hiệu chuẩn của Hiện tại hoàn thành (tính từ vài năm trước kéo dài tới tận bây giờ)."
                            ],
                            "native_alternatives": [
                                { "en": "What has changed the most in your daily life over the past few years?", "note_vi": "Hỏi thẳng điều thay đổi lớn nhất để người nghe dễ trả lời." }
                            ],
                            "pro_tip": "Phát âm 'changed' gọn 1 âm tiết với âm cuối /dʒd/: /tʃeɪndʒd/."
                        }
                    },
                    {
                        id: "st7_06_14",
                        context: "Tình huống 14/15 • Câu hỏi kinh điển của nhà tuyển dụng về thành tích nổi bật nhất",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "interview",
                        tense: "present_perfect",
                        form: "question",
                        explanation: "Dùng khung câu hỏi 'What has been your biggest achievement ... so far?' — câu hỏi chuẩn ở các vòng phỏng vấn B1.",
                        vi: "Thành tựu lớn nhất trong sự nghiệp của bạn tính đến nay là gì?",
                        sampleCasual: "What has been your biggest achievement in your career so far?",
                        sampleFormal: "What has been your biggest achievement in your career so far?",
                        ipa: "/wɒt hæz bɪn jʊr ˈbɪɡɪst əˈtʃiːvmənt ɪn jʊr kəˈrɪr soʊ fɑːr/",
                        grammarHint: "Dùng 'What has been' + 'your biggest achievement' + 'in your career so far?' (tính đến nay).",
                        hints: [
                            {
                                "en": "biggest achievement",
                                "vi": "thành tựu lớn nhất",
                                "hintForm": "biggest achievement",
                                "lemma": "biggest achievement",
                                "hintVi": "thành tựu lớn nhất",
                                "lemmaVi": "thành tựu lớn nhất"
                            },
                            {
                                "en": "career",
                                "vi": "sự nghiệp",
                                "hintForm": "career",
                                "lemma": "career",
                                "hintVi": "sự nghiệp",
                                "lemmaVi": "sự nghiệp"
                            },
                            {
                                "en": "so far",
                                "vi": "tính đến nay",
                                "hintForm": "so far",
                                "lemma": "so far",
                                "hintVi": "tính đến nay",
                                "lemmaVi": "tính đến nay"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "What has been your greatest achievement in your career so far?" }
                        ],
                        keywords: ["what", "has", "been", "biggest", "achievement", "career", "far"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi gần như chắc chắn bạn sẽ nghe khi phỏng vấn xin việc hoặc xét tăng lương — chuẩn bị sẵn câu trả lời cho nó luôn rất đáng giá.",
                            "grammar_points": [
                                "'What has been...' hỏi tổng kết xuyên suốt chặng đường sự nghiệp cho đến hiện tại ('so far').",
                                "Trong sự nghiệp dùng giới từ 'in': 'in your career'."
                            ],
                            "native_alternatives": [
                                { "en": "What's been the biggest highlight of your career so far?", "note_vi": "'highlight' = điểm sáng, dấu ấn nổi bật nhất." }
                            ],
                            "pro_tip": "Phát âm 'career' nhấn âm 2: /kəˈrɪr/ (không đọc lẫn với 'Korea' /kəˈriːə/)."
                        }
                    },
                    {
                        id: "st7_06_15",
                        context: "Tình huống 15/15 • Nhà tuyển dụng hỏi về sự trưởng thành kỹ năng qua các công việc gần đây",
                        stageTag: "Chặng 7: Trải nghiệm & Hiện tại hoàn thành",
                        level: "B1",
                        topic: "interview",
                        tense: "present_perfect",
                        form: "question",
                        explanation: "Dùng 'Which skills have you developed most in...?' để khép lại trọn vẹn mạch Hiện tại hoàn thành Chặng 7.",
                        vi: "Những kỹ năng nào bạn đã phát triển nhiều nhất trong các công việc gần đây?",
                        sampleCasual: "Which skills have you developed most in your recent jobs?",
                        sampleFormal: "Which skills have you developed the most in your recent roles?",
                        ipa: "/wɪtʃ skɪlz hæv juː dɪˈveləpt moʊst ɪn jʊr ˈriːsnt dʒɒbz/",
                        grammarHint: "Đưa cụm 'Which skills' lên đầu câu rồi đảo 'have you developed most' + 'in your recent jobs?'.",
                        hints: [
                            {
                                "en": "skills",
                                "vi": "các kỹ năng",
                                "hintForm": "skills",
                                "lemma": "skill",
                                "hintVi": "các kỹ năng",
                                "lemmaVi": "kỹ năng, kỹ xảo"
                            },
                            {
                                "en": "developed",
                                "vi": "đã phát triển",
                                "hintForm": "developed",
                                "lemma": "develop",
                                "hintVi": "đã phát triển",
                                "lemmaVi": "phát triển, xây dựng"
                            },
                            {
                                "en": "recent jobs",
                                "vi": "các công việc gần đây",
                                "hintForm": "recent jobs",
                                "lemma": "recent jobs",
                                "hintVi": "các công việc gần đây",
                                "lemmaVi": "các công việc gần đây"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Which skills have you developed the most in your recent roles?" }
                        ],
                        keywords: ["which", "skills", "have", "developed", "most", "recent", "jobs"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi chốt Chặng 7 cực kỳ thiết thực cho phỏng vấn — mở đường cho bạn tổng hợp toàn bộ kỹ năng và trải nghiệm bằng thì Hiện tại hoàn thành.",
                            "grammar_points": [
                                "Cụm từ để hỏi 'Which + danh từ' ('Which skills') đi liền nhau ở đầu câu, theo sau mới đảo 'have you developed'.",
                                "Đuôi '-ed' của 'developed' sau âm /p/ đọc gọn thành /t/: /dɪˈveləpt/."
                            ],
                            "native_alternatives": [
                                { "en": "Which skills have you strengthened the most in your recent positions?", "note_vi": "'strengthen a skill' = trau dồi cho kỹ năng vững mạnh hơn." }
                            ],
                            "pro_tip": "Cả 'developed most' và 'developed the most' đều hoàn toàn đúng và tự nhiên trong văn nói."
                        }
                    }
                ]
            }
        ],
        vocab: [
            // --- TỪ VỰNG TRẠM 1: TRẢI NGHIỆM SỐNG (HAVE YOU EVER / NEVER) ---
            {
                "id": "v_s7_t1_01",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_ever_never",
                "topic": "travel",
                "level": "A2",
                "term": "abroad",
                "pos": "adv",
                "ipa": "/əˈbrɔːd/",
                "vi": "ở nước ngoài, ra nước ngoài",
                "exampleEn": "Have you ever traveled abroad by yourself?",
                "exampleVi": "Bạn đã từng đi du lịch nước ngoài một mình bao giờ chưa?"
            },
            {
                "id": "v_s7_t1_02",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_ever_never",
                "topic": "food_shop",
                "level": "A2",
                "term": "spicy",
                "pos": "adj",
                "ipa": "/ˈspaɪsi/",
                "vi": "cay (vị đồ ăn)",
                "exampleEn": "Have you ever tried spicy Thai food?",
                "exampleVi": "Bạn đã bao giờ thử món ăn cay của Thái Lan chưa?"
            },
            {
                "id": "v_s7_t1_03",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_ever_never",
                "topic": "office",
                "level": "A2",
                "term": "international",
                "pos": "adj",
                "ipa": "/ˌɪntərˈnæʃnəl/",
                "vi": "quốc tế",
                "exampleEn": "Have you ever worked for an international company?",
                "exampleVi": "Bạn đã bao giờ làm việc cho một công ty quốc tế chưa?"
            },
            {
                "id": "v_s7_t1_04",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_ever_never",
                "topic": "interview",
                "level": "B1",
                "term": "lead (led)",
                "pos": "v",
                "ipa": "/liːd/ (/led/)",
                "vi": "dẫn dắt, lãnh đạo",
                "exampleEn": "Have you ever led a small team at work?",
                "exampleVi": "Bạn đã từng dẫn dắt một nhóm nhỏ trong công việc bao giờ chưa?"
            },
            {
                "id": "v_s7_t1_05",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_ever_never",
                "topic": "daily",
                "level": "A2",
                "term": "marathon",
                "pos": "n",
                "ipa": "/ˈmærəθɒn/",
                "vi": "cuộc chạy đua đường dài marathon",
                "exampleEn": "Has she ever run a full marathon before?",
                "exampleVi": "Cô ấy đã từng chạy một giải marathon trọn vẹn bao giờ chưa?"
            },
            {
                "id": "v_s7_t1_06",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_ever_never",
                "topic": "daily",
                "level": "A1",
                "term": "twice",
                "pos": "adv",
                "ipa": "/twaɪs/",
                "vi": "hai lần",
                "exampleEn": "I've met that famous actor twice at the airport.",
                "exampleVi": "Mình từng gặp diễn viên nổi tiếng đó hai lần tại sân bay."
            },
            {
                "id": "v_s7_t1_07",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_ever_never",
                "topic": "office",
                "level": "B1",
                "term": "overseas",
                "pos": "adj",
                "ipa": "/ˌoʊvərˈsiːz/",
                "vi": "nước ngoài, hải ngoại",
                "exampleEn": "He's managed several large projects for overseas clients.",
                "exampleVi": "Anh ấy từng quản lý nhiều dự án lớn cho các khách hàng nước ngoài."
            },
            {
                "id": "v_s7_t1_08",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_ever_never",
                "topic": "food_shop",
                "level": "A2",
                "term": "raw",
                "pos": "adj",
                "ipa": "/rɔː/",
                "vi": "sống, tươi chưa nấu chín",
                "exampleEn": "She's never tried raw seafood at a restaurant before.",
                "exampleVi": "Cô ấy chưa bao giờ thử hải sản sống tại nhà hàng trước đây."
            },
            {
                "id": "v_s7_t1_09",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_ever_never",
                "topic": "office",
                "level": "A2",
                "term": "software",
                "pos": "n",
                "ipa": "/ˈsɒftwer/",
                "vi": "phần mềm",
                "exampleEn": "They've never used this design software at work before.",
                "exampleVi": "Họ chưa bao giờ sử dụng phần mềm thiết kế này ở chỗ làm trước đây."
            },
            {
                "id": "v_s7_t1_10",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_ever_never",
                "topic": "daily",
                "level": "B1",
                "term": "inspiring",
                "pos": "adj",
                "ipa": "/ɪnˈspaɪərɪŋ/",
                "vi": "truyền cảm hứng",
                "exampleEn": "This is the most inspiring book I've ever read.",
                "exampleVi": "Đây là cuốn sách truyền cảm hứng nhất mà mình từng đọc."
            },
            // --- TỪ VỰNG TRẠM 2: VỪA XONG, ĐÃ XONG & CHƯA LÀM (JUST / ALREADY / YET) ---
            {
                "id": "v_s7_t2_01",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_just_already_yet",
                "topic": "travel",
                "level": "A2",
                "term": "land",
                "pos": "v",
                "ipa": "/lænd/",
                "vi": "hạ cánh (máy bay)",
                "exampleEn": "Our flight has just landed at the airport.",
                "exampleVi": "Chuyến bay của chúng mình vừa mới hạ cánh xuống sân bay."
            },
            {
                "id": "v_s7_t2_02",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_just_already_yet",
                "topic": "office",
                "level": "B1",
                "term": "proposal",
                "pos": "n",
                "ipa": "/prəˈpoʊzl/",
                "vi": "bản đề xuất, phương án đề nghị",
                "exampleEn": "She's just sent the updated proposal to the client.",
                "exampleVi": "Cô ấy vừa mới gửi bản đề xuất đã cập nhật cho khách hàng."
            },
            {
                "id": "v_s7_t2_03",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_just_already_yet",
                "topic": "food_shop",
                "level": "A2",
                "term": "cozy",
                "pos": "adj",
                "ipa": "/ˈkoʊzi/",
                "vi": "ấm cúng, dễ chịu",
                "exampleEn": "They've just opened a cozy bakery around the corner.",
                "exampleVi": "Họ vừa mới mở một tiệm bánh ấm cúng ngay góc phố."
            },
            {
                "id": "v_s7_t2_04",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_just_already_yet",
                "topic": "food_shop",
                "level": "A2",
                "term": "around the corner",
                "pos": "phr",
                "ipa": "/əˈraʊnd ðə ˈkɔːrnər/",
                "vi": "ngay góc phố, ngay gần đây",
                "exampleEn": "They've just opened a cozy bakery around the corner.",
                "exampleVi": "Họ vừa mới mở một tiệm bánh ấm cúng ngay góc phố."
            },
            {
                "id": "v_s7_t2_05",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_just_already_yet",
                "topic": "interview",
                "level": "B1",
                "term": "data analysis",
                "pos": "n.phr",
                "ipa": "/ˈdeɪtə əˈnæləsɪs/",
                "vi": "phân tích dữ liệu",
                "exampleEn": "I've just finished an online course in data analysis.",
                "exampleVi": "Mình vừa mới hoàn thành khóa học trực tuyến về phân tích dữ liệu."
            },
            {
                "id": "v_s7_t2_06",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_just_already_yet",
                "topic": "travel",
                "level": "A2",
                "term": "check into",
                "pos": "phr",
                "ipa": "/tʃek ˈɪntuː/",
                "vi": "làm thủ tục nhận phòng (khách sạn)",
                "exampleEn": "He's already checked into the hotel and unpacked his bags.",
                "exampleVi": "Anh ấy đã nhận phòng khách sạn và dỡ hành lý xong rồi."
            },
            {
                "id": "v_s7_t2_07",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_just_already_yet",
                "topic": "travel",
                "level": "A2",
                "term": "unpack",
                "pos": "v",
                "ipa": "/ʌnˈpæk/",
                "vi": "dỡ hành lý, lấy đồ ra khỏi vali",
                "exampleEn": "He's already checked into the hotel and unpacked his bags.",
                "exampleVi": "Anh ấy đã nhận phòng khách sạn và dỡ hành lý xong rồi."
            },
            {
                "id": "v_s7_t2_08",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_just_already_yet",
                "topic": "office",
                "level": "A2",
                "term": "reply",
                "pos": "n",
                "ipa": "/rɪˈplaɪ/",
                "vi": "thư phản hồi, câu trả lời",
                "exampleEn": "I haven't received a reply to my email yet.",
                "exampleVi": "Mình vẫn chưa nhận được phản hồi nào cho email của mình."
            },
            {
                "id": "v_s7_t2_09",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_just_already_yet",
                "topic": "daily",
                "level": "A2",
                "term": "electricity bill",
                "pos": "n.phr",
                "ipa": "/ɪˌlekˈtrɪsəti bɪl/",
                "vi": "hóa đơn tiền điện",
                "exampleEn": "Have you paid the electricity bill this month yet?",
                "exampleVi": "Bạn đã thanh toán hóa đơn tiền điện tháng này chưa?"
            },
            {
                "id": "v_s7_t2_10",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_just_already_yet",
                "topic": "interview",
                "level": "B1",
                "term": "job offer",
                "pos": "n.phr",
                "ipa": "/dʒɒb ˈɒfər/",
                "vi": "thư mời làm việc, đề nghị tuyển dụng",
                "exampleEn": "Have they sent you the official job offer yet?",
                "exampleVi": "Họ đã gửi cho bạn thư mời làm việc chính thức chưa?"
            },
            // --- TỪ VỰNG TRẠM 3: THỜI GIAN KÉO DÀI ĐẾN HIỆN TẠI (FOR / SINCE / HOW LONG) ---
            {
                "id": "v_s7_t3_01",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_for_since_how_long",
                "topic": "daily",
                "level": "A2",
                "term": "neighborhood",
                "pos": "n",
                "ipa": "/ˈneɪbərhʊd/",
                "vi": "khu dân cư, khu phố lân cận",
                "exampleEn": "I've lived in this quiet neighborhood for five years.",
                "exampleVi": "Mình đã sống ở khu dân cư yên tĩnh này được năm năm rồi."
            },
            {
                "id": "v_s7_t3_02",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_for_since_how_long",
                "topic": "office",
                "level": "A2",
                "term": "graphic designer",
                "pos": "n.phr",
                "ipa": "/ˈɡræfɪk dɪˈzaɪnər/",
                "vi": "nhà thiết kế đồ họa",
                "exampleEn": "She's worked as a graphic designer for over six years.",
                "exampleVi": "Cô ấy đã làm nhà thiết kế đồ họa được hơn sáu năm rồi."
            },
            {
                "id": "v_s7_t3_03",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_for_since_how_long",
                "topic": "daily",
                "level": "A2",
                "term": "each other",
                "pos": "pron",
                "ipa": "/iːtʃ ˈʌðər/",
                "vi": "nhau, lẫn nhau",
                "exampleEn": "We've known each other for more than ten years.",
                "exampleVi": "Chúng mình đã quen biết nhau được hơn mười năm rồi."
            },
            {
                "id": "v_s7_t3_04",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_for_since_how_long",
                "topic": "daily",
                "level": "B1",
                "term": "reliable",
                "pos": "adj",
                "ipa": "/rɪˈlaɪəbl/",
                "vi": "đáng tin cậy, bền bỉ",
                "exampleEn": "I've had this reliable laptop since college.",
                "exampleVi": "Mình đã dùng chiếc máy tính xách tay bền bỉ này từ hồi đại học rồi."
            },
            {
                "id": "v_s7_t3_05",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_for_since_how_long",
                "topic": "office",
                "level": "A2",
                "term": "team leader",
                "pos": "n.phr",
                "ipa": "/tiːm ˈliːdər/",
                "vi": "trưởng nhóm",
                "exampleEn": "He's been our team leader since last September.",
                "exampleVi": "Anh ấy đã là trưởng nhóm của chúng mình kể từ tháng Chín năm ngoái."
            },
            {
                "id": "v_s7_t3_06",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_for_since_how_long",
                "topic": "travel",
                "level": "A2",
                "term": "own",
                "pos": "v",
                "ipa": "/oʊn/",
                "vi": "sở hữu, làm chủ",
                "exampleEn": "They've owned a small homestay near the beach since 2019.",
                "exampleVi": "Họ đã sở hữu một căn homestay nhỏ gần bãi biển từ năm 2019."
            },
            {
                "id": "v_s7_t3_07",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_for_since_how_long",
                "topic": "interview",
                "level": "B1",
                "term": "graduate",
                "pos": "v",
                "ipa": "/ˈɡrædʒueɪt/",
                "vi": "tốt nghiệp",
                "exampleEn": "I've been interested in digital marketing since I graduated.",
                "exampleVi": "Mình đã hứng thú với tiếp thị số kể từ khi mình tốt nghiệp."
            },
            {
                "id": "v_s7_t3_08",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_for_since_how_long",
                "topic": "travel",
                "level": "B1",
                "term": "proper",
                "pos": "adj",
                "ipa": "/ˈprɒpər/",
                "vi": "đúng nghĩa, trọn vẹn, phù hợp",
                "exampleEn": "We haven't had a proper vacation since last summer.",
                "exampleVi": "Chúng mình đã không có một kỳ nghỉ đúng nghĩa nào kể từ mùa hè năm ngoái."
            },
            {
                "id": "v_s7_t3_09",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_for_since_how_long",
                "topic": "food_shop",
                "level": "B1",
                "term": "raise",
                "pos": "v",
                "ipa": "/reɪz/",
                "vi": "tăng lên, nâng lên (giá cả, mức lương)",
                "exampleEn": "That street stall hasn't raised its prices for years.",
                "exampleVi": "Quán ăn vỉa hè đó đã nhiều năm rồi không tăng giá."
            },
            {
                "id": "v_s7_t3_10",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_for_since_how_long",
                "topic": "interview",
                "level": "B1",
                "term": "industry",
                "pos": "n",
                "ipa": "/ˈɪndəstri/",
                "vi": "ngành, lĩnh vực kinh doanh",
                "exampleEn": "How long have you worked in this industry?",
                "exampleVi": "Bạn đã làm việc trong lĩnh vực này được bao lâu rồi?"
            },
            // --- TỪ VỰNG TRẠM 4: HIỆN TẠI HOÀN THÀNH VS. QUÁ KHỨ ĐƠN ---
            {
                "id": "v_s7_t4_01",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_vs_past_simple",
                "topic": "daily",
                "level": "A2",
                "term": "get inside",
                "pos": "phr",
                "ipa": "/ɡet ɪnˈsaɪd/",
                "vi": "vào bên trong",
                "exampleEn": "I've lost my house keys, so I can't get inside.",
                "exampleVi": "Mình làm mất chìa khóa nhà rồi nên không vào trong được."
            },
            {
                "id": "v_s7_t4_02",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_vs_past_simple",
                "topic": "travel",
                "level": "B1",
                "term": "leisure",
                "pos": "n",
                "ipa": "/ˈliːʒər/",
                "vi": "thời gian rảnh, nghỉ dưỡng giải trí",
                "exampleEn": "She's visited Singapore twice for work and leisure.",
                "exampleVi": "Cô ấy từng đến Singapore hai lần để công tác và du lịch."
            },
            {
                "id": "v_s7_t4_03",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_vs_past_simple",
                "topic": "office",
                "level": "B1",
                "term": "so far",
                "pos": "phr",
                "ipa": "/soʊ fɑːr/",
                "vi": "tính đến nay, cho đến giờ",
                "exampleEn": "We've finished three client reports so far this week.",
                "exampleVi": "Tuần này tính đến giờ chúng mình đã hoàn thành ba báo cáo cho khách hàng."
            },
            {
                "id": "v_s7_t4_04",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_vs_past_simple",
                "topic": "food_shop",
                "level": "A2",
                "term": "drink (drunk)",
                "pos": "v",
                "ipa": "/drɪŋk/ (/drʌŋk/)",
                "vi": "uống (phân từ 2: đã uống)",
                "exampleEn": "I've already drunk three cups of coffee today.",
                "exampleVi": "Hôm nay mình đã uống tận ba tách cà phê rồi."
            },
            {
                "id": "v_s7_t4_05",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_vs_past_simple",
                "topic": "office",
                "level": "A2",
                "term": "inbox",
                "pos": "n",
                "ipa": "/ˈɪnbɒks/",
                "vi": "hộp thư đến",
                "exampleEn": "Our manager has updated the schedule, so check your inbox.",
                "exampleVi": "Quản lý của chúng mình vừa cập nhật lịch trình rồi, nên bạn kiểm tra hộp thư đến nhé."
            },
            {
                "id": "v_s7_t4_06",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_vs_past_simple",
                "topic": "interview",
                "level": "B1",
                "term": "design studio",
                "pos": "n.phr",
                "ipa": "/dɪˈzaɪn ˈstuːdioʊ/",
                "vi": "xưởng thiết kế, studio thiết kế",
                "exampleEn": "I graduated from university in 2021 and joined a design studio.",
                "exampleVi": "Mình tốt nghiệp đại học năm 2021 và gia nhập một xưởng thiết kế."
            },
            {
                "id": "v_s7_t4_07",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_vs_past_simple",
                "topic": "daily",
                "level": "A1",
                "term": "fast food",
                "pos": "n.phr",
                "ipa": "/fæst fuːd/",
                "vi": "đồ ăn nhanh",
                "exampleEn": "He hasn't eaten fast food once this month.",
                "exampleVi": "Tháng này anh ấy chưa ăn đồ ăn nhanh một lần nào cả."
            },
            {
                "id": "v_s7_t4_08",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_vs_past_simple",
                "topic": "office",
                "level": "B1",
                "term": "supplier",
                "pos": "n",
                "ipa": "/səˈplaɪər/",
                "vi": "nhà cung cấp",
                "exampleEn": "Have you spoken to the supplier about the delay today?",
                "exampleVi": "Hôm nay bạn đã nói chuyện với nhà cung cấp về sự chậm trễ chưa?"
            },
            {
                "id": "v_s7_t4_09",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_vs_past_simple",
                "topic": "office",
                "level": "B1",
                "term": "delay",
                "pos": "n",
                "ipa": "/dɪˈleɪ/",
                "vi": "sự chậm trễ, sự trì hoãn",
                "exampleEn": "Have you spoken to the supplier about the delay today?",
                "exampleVi": "Hôm nay bạn đã nói chuyện với nhà cung cấp về sự chậm trễ chưa?"
            },
            {
                "id": "v_s7_t4_10",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_vs_past_simple",
                "topic": "interview",
                "level": "B1",
                "term": "supervisor",
                "pos": "n",
                "ipa": "/ˈsuːpərvaɪzər/",
                "vi": "giám sát viên, người quản lý trực tiếp",
                "exampleEn": "I've worked in retail for four years, and I became a supervisor last year.",
                "exampleVi": "Mình đã làm trong ngành bán lẻ được bốn năm, và năm ngoái mình đã trở thành giám sát viên."
            },
            // --- TỪ VỰNG TRẠM 5: QUÁ TRÌNH NỖ LỰC LIÊN TỤC ĐẾN NAY (HAVE/HAS BEEN + V-ING) ---
            {
                "id": "v_s7_t5_01",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_continuous",
                "topic": "office",
                "level": "B1",
                "term": "marketing campaign",
                "pos": "n.phr",
                "ipa": "/ˈmɑːrkɪtɪŋ kæmˈpeɪn/",
                "vi": "chiến dịch tiếp thị, marketing",
                "exampleEn": "She's been working on this marketing campaign since Monday morning.",
                "exampleVi": "Cô ấy đã làm chiến dịch tiếp thị này liên tục từ sáng thứ Hai."
            },
            {
                "id": "v_s7_t5_02",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_continuous",
                "topic": "travel",
                "level": "A2",
                "term": "boarding gate",
                "pos": "n.phr",
                "ipa": "/ˈbɔːrdɪŋ ɡeɪt/",
                "vi": "cổng lên máy bay",
                "exampleEn": "We've been waiting at the boarding gate for nearly an hour.",
                "exampleVi": "Chúng mình đã ngồi đợi ở cổng lên máy bay gần một tiếng đồng hồ rồi."
            },
            {
                "id": "v_s7_t5_03",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_continuous",
                "topic": "office",
                "level": "B1",
                "term": "feature",
                "pos": "n",
                "ipa": "/ˈfiːtʃər/",
                "vi": "tính năng, đặc điểm nổi bật",
                "exampleEn": "Our team has been testing the new feature since early this week.",
                "exampleVi": "Nhóm mình đã chạy thử tính năng mới liên tục từ đầu tuần này."
            },
            {
                "id": "v_s7_t5_04",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_continuous",
                "topic": "daily",
                "level": "A2",
                "term": "pronunciation",
                "pos": "n",
                "ipa": "/prəˌnʌnsiˈeɪʃn/",
                "vi": "cách phát âm",
                "exampleEn": "I've been practicing speaking out loud to improve my pronunciation lately.",
                "exampleVi": "Gần đây mình đang luyện nói thành tiếng để cải thiện phát âm của mình."
            },
            {
                "id": "v_s7_t5_05",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_continuous",
                "topic": "interview",
                "level": "B1",
                "term": "adapt to",
                "pos": "phr",
                "ipa": "/əˈdæpt tuː/",
                "vi": "thích nghi với",
                "exampleEn": "I've been helping new staff members adapt to our daily workflow.",
                "exampleVi": "Mình đang hỗ trợ các nhân viên mới thích nghi với quy trình làm việc hằng ngày của nhóm."
            },
            {
                "id": "v_s7_t5_06",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_continuous",
                "topic": "interview",
                "level": "B1",
                "term": "workflow",
                "pos": "n",
                "ipa": "/ˈwɜːrkfloʊ/",
                "vi": "quy trình làm việc",
                "exampleEn": "I've been helping new staff members adapt to our daily workflow.",
                "exampleVi": "Mình đang hỗ trợ các nhân viên mới thích nghi với quy trình làm việc hằng ngày của nhóm."
            },
            {
                "id": "v_s7_t5_07",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_continuous",
                "topic": "daily",
                "level": "A2",
                "term": "lately",
                "pos": "adv",
                "ipa": "/ˈleɪtli/",
                "vi": "dạo gần đây",
                "exampleEn": "I haven't been sleeping well lately because of work stress.",
                "exampleVi": "Dạo gần đây mình ngủ không ngon giấc vì áp lực công việc."
            },
            {
                "id": "v_s7_t5_08",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_continuous",
                "topic": "daily",
                "level": "B1",
                "term": "work stress",
                "pos": "n.phr",
                "ipa": "/wɜːrk stres/",
                "vi": "áp lực công việc, căng thẳng công việc",
                "exampleEn": "I haven't been sleeping well lately because of work stress.",
                "exampleVi": "Dạo gần đây mình ngủ không ngon giấc vì áp lực công việc."
            },
            {
                "id": "v_s7_t5_09",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_continuous",
                "topic": "office",
                "level": "B1",
                "term": "work closely",
                "pos": "phr",
                "ipa": "/wɜːrk ˈkloʊsli/",
                "vi": "phối hợp chặt chẽ, làm việc sát sao",
                "exampleEn": "Have you been working closely with the design team this month?",
                "exampleVi": "Tháng này bạn có đang phối hợp chặt chẽ với nhóm thiết kế không?"
            },
            {
                "id": "v_s7_t5_10",
                "stageId": "stage_7",
                "structId": "struct_present_perfect_continuous",
                "topic": "interview",
                "level": "B1",
                "term": "current role",
                "pos": "n.phr",
                "ipa": "/ˈkɜːrənt roʊl/",
                "vi": "vị trí công việc hiện tại",
                "exampleEn": "How long have you been managing client accounts in your current role?",
                "exampleVi": "Ở vị trí hiện tại bạn đã phụ trách quản lý tài khoản khách hàng được bao lâu rồi?"
            },
            // --- TỪ VỰNG TRẠM 6: TỔNG KẾT THÀNH TỰU, SỰ THAY ĐỔI & PHỎNG VẤN KINH NGHIỆM ---
            {
                "id": "v_s7_t6_01",
                "stageId": "stage_7",
                "structId": "struct_achievements_changes_experience",
                "topic": "daily",
                "level": "B1",
                "term": "consistent",
                "pos": "adj",
                "ipa": "/kənˈsɪstənt/",
                "vi": "đều đặn, nhất quán, kiên trì",
                "exampleEn": "Over the past year, I've built a consistent morning routine.",
                "exampleVi": "Trong một năm qua, mình đã xây dựng được một thói quen buổi sáng đều đặn."
            },
            {
                "id": "v_s7_t6_02",
                "stageId": "stage_7",
                "structId": "struct_achievements_changes_experience",
                "topic": "travel",
                "level": "A2",
                "term": "public transport",
                "pos": "n.phr",
                "ipa": "/ˈpʌblɪk ˈtrænspɔːrt/",
                "vi": "giao thông công cộng",
                "exampleEn": "Public transport in this city has become much more convenient.",
                "exampleVi": "Giao thông công cộng ở thành phố này đã trở nên thuận tiện hơn nhiều."
            },
            {
                "id": "v_s7_t6_03",
                "stageId": "stage_7",
                "structId": "struct_achievements_changes_experience",
                "topic": "food_shop",
                "level": "A2",
                "term": "groceries",
                "pos": "n",
                "ipa": "/ˈɡroʊsəriz/",
                "vi": "thực phẩm thiết yếu, hàng tạp hóa",
                "exampleEn": "Online shopping has completely changed how people buy groceries.",
                "exampleVi": "Mua sắm trực tuyến đã thay đổi hoàn toàn cách mọi người mua thực phẩm thiết yếu."
            },
            {
                "id": "v_s7_t6_04",
                "stageId": "stage_7",
                "structId": "struct_achievements_changes_experience",
                "topic": "office",
                "level": "B1",
                "term": "customer satisfaction",
                "pos": "n.phr",
                "ipa": "/ˈkʌstəmər ˌsætɪsˈfækʃn/",
                "vi": "sự hài lòng của khách hàng",
                "exampleEn": "Our team has increased customer satisfaction by twenty percent this year.",
                "exampleVi": "Năm nay nhóm mình đã tăng mức độ hài lòng của khách hàng lên hai mươi phần trăm."
            },
            {
                "id": "v_s7_t6_05",
                "stageId": "stage_7",
                "structId": "struct_achievements_changes_experience",
                "topic": "office",
                "level": "B1",
                "term": "reduce",
                "pos": "v",
                "ipa": "/rɪˈduːs/",
                "vi": "giảm bớt, cắt giảm",
                "exampleEn": "We've reduced processing errors since introducing the new checklist.",
                "exampleVi": "Chúng mình đã giảm thiểu các lỗi xử lý kể từ khi áp dụng bảng kiểm mới."
            },
            {
                "id": "v_s7_t6_06",
                "stageId": "stage_7",
                "structId": "struct_achievements_changes_experience",
                "topic": "interview",
                "level": "B1",
                "term": "problem-solving",
                "pos": "adj",
                "ipa": "/ˈprɒbləm ˌsɒlvɪŋ/",
                "vi": "giải quyết vấn đề",
                "exampleEn": "I've gained strong problem-solving skills from my previous roles.",
                "exampleVi": "Mình đã tích lũy được kỹ năng giải quyết vấn đề vững vàng từ các vị trí trước đây."
            },
            {
                "id": "v_s7_t6_07",
                "stageId": "stage_7",
                "structId": "struct_achievements_changes_experience",
                "topic": "interview",
                "level": "B1",
                "term": "achievement",
                "pos": "n",
                "ipa": "/əˈtʃiːvmənt/",
                "vi": "thành tựu, thành tích",
                "exampleEn": "My proudest achievement has been leading a major project on schedule.",
                "exampleVi": "Thành tựu đáng tự hào nhất của mình là dẫn dắt một dự án lớn hoàn thành đúng tiến độ."
            },
            {
                "id": "v_s7_t6_08",
                "stageId": "stage_7",
                "structId": "struct_achievements_changes_experience",
                "topic": "daily",
                "level": "B1",
                "term": "expand",
                "pos": "v",
                "ipa": "/ɪkˈspænd/",
                "vi": "mở rộng, phát triển thêm",
                "exampleEn": "Reading every day has helped me expand my vocabulary significantly.",
                "exampleVi": "Việc đọc sách mỗi ngày đã giúp mình mở rộng vốn từ vựng đáng kể."
            },
            {
                "id": "v_s7_t6_09",
                "stageId": "stage_7",
                "structId": "struct_achievements_changes_experience",
                "topic": "office",
                "level": "A2",
                "term": "department",
                "pos": "n",
                "ipa": "/dɪˈpɑːrtmənt/",
                "vi": "phòng ban, bộ phận",
                "exampleEn": "Remote tools have made teamwork much faster across different departments.",
                "exampleVi": "Các công cụ làm việc từ xa đã giúp sự phối hợp giữa các phòng ban nhanh hơn nhiều."
            },
            {
                "id": "v_s7_t6_10",
                "stageId": "stage_7",
                "structId": "struct_achievements_changes_experience",
                "topic": "office",
                "level": "B1",
                "term": "annual target",
                "pos": "n.phr",
                "ipa": "/ˈænjuəl ˈtɑːrɡɪt/",
                "vi": "mục tiêu hằng năm",
                "exampleEn": "Our sales haven't reached the annual target yet, but they're growing.",
                "exampleVi": "Doanh số của chúng mình chưa đạt mục tiêu năm, nhưng vẫn đang tăng trưởng."
            }
        ]
    });
})(window);