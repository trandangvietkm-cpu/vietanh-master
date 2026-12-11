/**
 * DỮ LIỆU CHẶNG 5: KHẢ NĂNG, NGHĨA VỤ & LỜI KHUYÊN (A2)
 * Tích hợp qua VA_DATA_REGISTRY (data/data_registry.js)
 */
(function (global) {
    if (!global.VA_DATA_REGISTRY || typeof global.VA_DATA_REGISTRY.registerStage !== 'function') {
        console.error('[stage_5] Chưa nạp data/data_registry.js');
        return;
    }

    global.VA_DATA_REGISTRY.registerStage('stage_5', {
        title: 'Chặng 5: Khả năng, Nghĩa vụ & Lời khuyên',
        structures: [
            // =========================================================================
            // TRẠM 1: KHẢ NĂNG, XIN PHÉP & QUY ĐỊNH (CAN / CAN'T)
            // =========================================================================
            {
                id: "struct_can_cant_ability_permission",
                number: 25,
                stageId: "stage_5",
                stage: "Chặng 5: Khả năng, Nghĩa vụ & Lời khuyên",
                orderInStage: 1,
                level: "A2",
                topics: ["daily", "office", "food_shop", "travel", "interview"],
                title: "Khả năng, Xin phép & Quy định (Can / Can't)",
                shortName: "Khả năng & Xin phép (Can / Can't)",
                formula: "(+) S + can + V(nguyên mẫu)  |  (-) S + can't + V  |  (?) (Wh-) + Can + S + V?",
                description: "Dùng để nói về kỹ năng, khả năng làm được việc gì, điều được phép hoặc bị cấm, và đặt câu hỏi xin phép hằng ngày.",
                tips: [
                    "Sau 'can / can't' động từ chính LUÔN ở dạng nguyên mẫu không 'to': 'She can cook' (không thêm '-s', không viết 'can to cook').",
                    "Dùng 'can't' vừa để nói không có khả năng ('I can't drive'), vừa để nói quy định không được phép ('You can't park here').",
                    "Trong giao tiếp tự nhiên, 'can' đọc lướt nhẹ là /kən/, còn 'can't' nhấn mạnh rõ nguyên âm là /kænt/."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st5_01_01",
                        context: "Tình huống 1/15 • Giới thiệu kỹ năng ngoại ngữ",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A1",
                        topic: "daily",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'can + V nguyên mẫu' để nói về một kỹ năng của bản thân.",
                        vi: "Mình có thể nói tiếng Anh khá tốt.",
                        sampleCasual: "I can speak English quite well.",
                        sampleFormal: "I can speak English quite well.",
                        ipa: "/aɪ kən spiːk ˈɪŋɡlɪʃ kwaɪt wel/",
                        grammarHint: "Dùng 'can speak' (không có 'to') và trạng từ 'quite well' (không dùng tính từ 'good').",
                        hints: [
                            {
                                "en": "speak English",
                                "vi": "nói tiếng Anh",
                                "hintForm": "speak English",
                                "lemma": "speak English",
                                "hintVi": "nói tiếng Anh",
                                "lemmaVi": "nói tiếng Anh"
                            },
                            {
                                "en": "quite well",
                                "vi": "khá tốt",
                                "hintForm": "quite well",
                                "lemma": "quite well",
                                "hintVi": "khá tốt",
                                "lemmaVi": "khá tốt"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I can speak English pretty well." }
                        ],
                        keywords: ["can", "speak", "english", "quite", "well"],
                        aiExplanation: {
                            "context_summary": "Câu giới thiệu trình độ ngoại ngữ ngắn gọn, khiêm tốn nhưng tự tin.",
                            "grammar_points": [
                                "Động từ khuyết thiếu 'can' đi thẳng với động từ nguyên mẫu 'speak'.",
                                "Để bổ nghĩa cho hành động 'speak', phải dùng trạng từ 'well' (không nói 'speak English good')."
                            ],
                            "native_alternatives": [
                                { "en": "I'm pretty comfortable speaking English.", "note_vi": "Cách nói rất tự nhiên khi mô tả mức độ tự tin giao tiếp." }
                            ],
                            "pro_tip": "Phân biệt rõ 'quite' /kwaɪt/ (khá là) và 'quiet' /ˈkwaɪət/ (yên tĩnh) — hai từ này rất hay bị gõ nhầm."
                        }
                    },
                    {
                        id: "st5_01_02",
                        context: "Tình huống 2/15 • Khen tài nấu ăn của người thân",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A1",
                        topic: "daily",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'can + V nguyên mẫu' với ngôi thứ ba số ít 'She' (không chia '-s').",
                        vi: "Cô ấy có thể nấu nhiều món ăn Việt Nam ngon.",
                        sampleCasual: "She can cook many delicious Vietnamese dishes.",
                        sampleFormal: "She can cook many delicious Vietnamese dishes.",
                        ipa: "/ʃiː kən kʊk ˈmeni dɪˈlɪʃəs ˌvjetnəˈmiːz ˈdɪʃɪz/",
                        grammarHint: "Không thêm '-s' vào 'can' hay 'cook' dù chủ ngữ là 'She'; 'dishes' ở số nhiều sau 'many'.",
                        hints: [
                            {
                                "en": "cook",
                                "vi": "nấu ăn",
                                "hintForm": "cook",
                                "lemma": "cook",
                                "hintVi": "nấu ăn",
                                "lemmaVi": "nấu ăn"
                            },
                            {
                                "en": "delicious",
                                "vi": "ngon miệng",
                                "hintForm": "delicious",
                                "lemma": "delicious",
                                "hintVi": "ngon miệng",
                                "lemmaVi": "ngon miệng"
                            },
                            {
                                "en": "Vietnamese dishes",
                                "vi": "các món ăn Việt Nam",
                                "hintForm": "Vietnamese dishes",
                                "lemma": "Vietnamese dishes",
                                "hintVi": "các món ăn Việt Nam",
                                "lemmaVi": "các món ăn Việt Nam"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "She can make a lot of delicious Vietnamese dishes." }
                        ],
                        keywords: ["can", "cook", "many", "delicious", "vietnamese", "dishes"],
                        aiExplanation: {
                            "context_summary": "Câu khen ngợi tự nhiên khi nói về sở trường nấu nướng của bạn bè hay người nhà.",
                            "grammar_points": [
                                "'can' giữ nguyên hình thức cho mọi chủ ngữ và động từ theo sau luôn nguyên mẫu ('She can cook', không viết 'She can cooks').",
                                "Trật tự tính từ chuẩn: tính từ nhận xét ('delicious') đứng trước tính từ nguồn gốc ('Vietnamese')."
                            ],
                            "native_alternatives": [
                                { "en": "She's a great cook and makes amazing Vietnamese food.", "note_vi": "Cách khen nồng nhiệt hơn trong giao tiếp thân mật." }
                            ],
                            "pro_tip": "Phát âm 'dishes' có thêm 1 âm tiết /ɪz/ ở cuối: /ˈdɪʃɪz/."
                        }
                    },
                    {
                        id: "st5_01_03",
                        context: "Tình huống 3/15 • Thông báo lịch làm việc linh hoạt",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A1",
                        topic: "office",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'can' diễn đạt quyền lợi/sự cho phép làm việc từ xa ('work from home').",
                        vi: "Hôm nay chúng mình có thể làm việc ở nhà.",
                        sampleCasual: "We can work from home today.",
                        sampleFormal: "We can work remotely today.",
                        ipa: "/wiː kən wɜːrk frəm hoʊm təˈdeɪ/",
                        grammarHint: "Dùng cụm chuẩn 'work from home' (không thêm 'at' hay 'the' trước 'home').",
                        hints: [
                            {
                                "en": "work from home",
                                "vi": "làm việc tại nhà",
                                "hintForm": "work from home",
                                "lemma": "work from home",
                                "hintVi": "làm việc tại nhà",
                                "lemmaVi": "làm việc tại nhà"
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
                            { label: "Tự nhiên khác", en: "We're allowed to work from home today." }
                        ],
                        keywords: ["can", "work", "from", "home", "today"],
                        aiExplanation: {
                            "context_summary": "Cụm từ văn phòng cực kỳ phổ biến trong thời đại làm việc linh hoạt.",
                            "grammar_points": [
                                "'can' không chỉ nói về tài năng mà còn nói về việc được phép hoặc có điều kiện làm gì.",
                                "Cụm cố định tiếng Anh công sở: 'work from home' (viết tắt là WFH)."
                            ],
                            "native_alternatives": [
                                { "en": "We get to work from home today.", "note_vi": "'get to' mang sắc thái vui vẻ vì được hưởng quyền lợi đó." }
                            ],
                            "pro_tip": "Tránh dịch sát từng chữ từ tiếng Việt là 'work at home' — người bản xứ luôn nói 'work from home'."
                        }
                    },
                    {
                        id: "st5_01_04",
                        context: "Tình huống 4/15 • Nói về kỹ năng mình chưa biết làm",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A1",
                        topic: "daily",
                        tense: "present",
                        form: "negative",
                        explanation: "Dùng 'can't + V nguyên mẫu' để nói mình không biết làm một kỹ năng cụ thể.",
                        vi: "Mình không biết lái xe ô tô.",
                        sampleCasual: "I can't drive a car.",
                        sampleFormal: "I cannot drive a car.",
                        ipa: "/aɪ kænt draɪv ə kɑːr/",
                        grammarHint: "Trong tiếng Anh, 'không biết làm kỹ năng gì' nói bằng 'can't + V' ('can't drive', tự nhiên hơn 'don't know how to').",
                        hints: [
                            {
                                "en": "drive a car",
                                "vi": "lái xe ô tô",
                                "hintForm": "drive a car",
                                "lemma": "drive a car",
                                "hintVi": "lái xe ô tô",
                                "lemmaVi": "lái xe ô tô"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I don't know how to drive." }
                        ],
                        keywords: ["can't", "drive", "car"],
                        aiExplanation: {
                            "context_summary": "Câu cơ bản nhưng rất hay bị người Việt dịch cứng thành 'I don't know drive'.",
                            "grammar_points": [
                                "Với các kỹ năng thực hành (lái xe, bơi, nấu ăn, chơi nhạc cụ), dùng 'can / can't + V' là gọn và tự nhiên nhất.",
                                "Dạng viết đầy đủ trang trọng là 'cannot' (viết liền một chữ, không tách 'can not')."
                            ],
                            "native_alternatives": [
                                { "en": "I can't drive yet.", "note_vi": "Thêm 'yet' mang nghĩa hiện tại chưa biết lái nhưng có thể sẽ học sau." }
                            ],
                            "pro_tip": "Phân biệt động từ: ô tô/xe tải dùng 'drive', còn xe máy/xe đạp dùng 'ride' ('ride a motorbike')."
                        }
                    },
                    {
                        id: "st5_01_05",
                        context: "Tình huống 5/15 • Giải thích lý do khi đi du lịch biển",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A1",
                        topic: "travel",
                        tense: "present",
                        form: "negative",
                        explanation: "Nối nguyên nhân – kết quả bằng ', so' kết hợp 'can't swim' và 'afraid of'.",
                        vi: "Anh ấy không biết bơi nên hơi sợ biển.",
                        sampleCasual: "He can't swim, so he's a bit afraid of the sea.",
                        sampleFormal: "He cannot swim, so he is a bit afraid of the sea.",
                        ipa: "/hiː kænt swɪm soʊ hiːz ə bɪt əˈfreɪd əv ðə siː/",
                        grammarHint: "Dùng 'He can't swim, so...' + cụm tính từ 'a bit afraid of the sea'.",
                        hints: [
                            {
                                "en": "swim",
                                "vi": "bơi",
                                "hintForm": "swim",
                                "lemma": "swim",
                                "hintVi": "bơi",
                                "lemmaVi": "bơi"
                            },
                            {
                                "en": "afraid of",
                                "vi": "sợ (điều gì)",
                                "hintForm": "afraid of",
                                "lemma": "afraid of",
                                "hintVi": "sợ (điều gì)",
                                "lemmaVi": "sợ (điều gì)"
                            },
                            {
                                "en": "the sea",
                                "vi": "biển",
                                "hintForm": "the sea",
                                "lemma": "sea",
                                "hintVi": "biển",
                                "lemmaVi": "biển"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "He can't swim, so he's a little scared of the ocean." }
                        ],
                        keywords: ["can't", "swim", "bit", "afraid", "sea"],
                        aiExplanation: {
                            "context_summary": "Câu ghép mượt mà nối khả năng cá nhân với cảm xúc khi đi chơi biển.",
                            "grammar_points": [
                                "Cấu trúc cố định: 'be afraid of + danh từ / V-ing' (sợ cái gì).",
                                "Dùng dấu phẩy trước liên từ 'so' khi nối hai mệnh đề hoàn chỉnh."
                            ],
                            "native_alternatives": [
                                { "en": "He doesn't know how to swim, so he's a bit nervous around deep water.", "note_vi": "Cách giải thích chi tiết và tự nhiên hơn." }
                            ],
                            "pro_tip": "Trong tiếng Anh-Mỹ, người ta rất hay dùng 'scared of' thay cho 'afraid of' trong văn nói hằng ngày."
                        }
                    },
                    {
                        id: "st5_01_06",
                        context: "Tình huống 6/15 • Báo lỗi kỹ thuật với đồng nghiệp",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "negative",
                        explanation: "Dùng 'I can't + V' để báo một trục trặc thực tế ngay lúc nói.",
                        vi: "Xin lỗi, mình không thể mở tệp tin này trên máy tính của mình.",
                        sampleCasual: "Sorry, I can't open this file on my computer.",
                        sampleFormal: "I'm sorry, I cannot open this file on my computer.",
                        ipa: "/ˈsɒri aɪ kænt ˈoʊpən ðɪs faɪl ɒn maɪ kəmˈpjuːtər/",
                        grammarHint: "Dùng 'can't open this file' + giới từ 'on' trước thiết bị điện tử ('on my computer').",
                        hints: [
                            {
                                "en": "open",
                                "vi": "mở",
                                "hintForm": "open",
                                "lemma": "open",
                                "hintVi": "mở",
                                "lemmaVi": "mở"
                            },
                            {
                                "en": "file",
                                "vi": "tệp tin",
                                "hintForm": "file",
                                "lemma": "file",
                                "hintVi": "tệp tin",
                                "lemmaVi": "tệp tin"
                            },
                            {
                                "en": "computer",
                                "vi": "máy tính",
                                "hintForm": "computer",
                                "lemma": "computer",
                                "hintVi": "máy tính",
                                "lemmaVi": "máy tính"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Sorry, this file won't open on my computer." }
                        ],
                        keywords: ["sorry", "can't", "open", "file", "computer"],
                        aiExplanation: {
                            "context_summary": "Câu giao tiếp văn phòng dùng gần như hằng ngày khi trao đổi tài liệu qua chat hoặc email.",
                            "grammar_points": [
                                "Với thiết bị màn hình (computer, phone, laptop), luôn dùng giới từ 'on': 'on my computer', 'on my phone'.",
                                "'can't' ở đây diễn tả tình huống không làm được ngay lúc hiện tại."
                            ],
                            "native_alternatives": [
                                { "en": "Sorry, I'm having trouble opening this file on my laptop.", "note_vi": "'have trouble + V-ing' nghe rất chuyên nghiệp và lịch sự." }
                            ],
                            "pro_tip": "Nhấn rõ từ 'can't' /kænt/ khi nói câu này để đồng nghiệp nghe rõ là bạn KHÔNG mở được file."
                        }
                    },
                    {
                        id: "st5_01_07",
                        context: "Tình huống 7/15 • Phản ánh môi trường làm việc ồn ào",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "negative",
                        explanation: "Dùng 'can't focus on...' để nói việc không thể làm do yếu tố bên ngoài cản trở.",
                        vi: "Hôm nay ồn quá, mình không thể tập trung vào công việc được.",
                        sampleCasual: "It's too noisy today, so I can't focus on my work.",
                        sampleFormal: "It is too noisy today, so I cannot focus on my work.",
                        ipa: "/ɪts tuː ˈnɔɪzi təˈdeɪ soʊ aɪ kænt ˈfoʊkəs ɒn maɪ wɜːrk/",
                        grammarHint: "Mở câu mô tả không gian bằng chủ ngữ giả 'It's too noisy' + 'so I can't focus on my work'.",
                        hints: [
                            {
                                "en": "too noisy",
                                "vi": "ồn quá",
                                "hintForm": "too noisy",
                                "lemma": "too noisy",
                                "hintVi": "ồn quá",
                                "lemmaVi": "ồn quá"
                            },
                            {
                                "en": "focus on",
                                "vi": "tập trung vào",
                                "hintForm": "focus on",
                                "lemma": "focus on",
                                "hintVi": "tập trung vào",
                                "lemmaVi": "tập trung vào"
                            },
                            {
                                "en": "work",
                                "vi": "công việc",
                                "hintForm": "work",
                                "lemma": "work",
                                "hintVi": "công việc",
                                "lemmaVi": "công việc"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "It's too noisy today, so I can't concentrate on my work." }
                        ],
                        keywords: ["noisy", "today", "can't", "focus", "work"],
                        aiExplanation: {
                            "context_summary": "Câu than nhẹ rất tự nhiên khi làm việc ở quán cà phê đông đúc hoặc văn phòng ồn ào.",
                            "grammar_points": [
                                "Cụm động từ cố định: 'focus on something' = 'concentrate on something' (tập trung vào việc gì).",
                                "'too + tính từ' ('too noisy') mang nghĩa tiêu cực 'quá mức đến nỗi gây cản trở'."
                            ],
                            "native_alternatives": [
                                { "en": "It's way too loud in here — I can't get any work done.", "note_vi": "Cách nói cực kỳ bản xứ trong giao tiếp đời thường." }
                            ],
                            "pro_tip": "Phân biệt: 'work' (công việc nói chung) là danh từ không đếm được, không thêm '-s' thành 'my works'."
                        }
                    },
                    {
                        id: "st5_01_08",
                        context: "Tình huống 8/15 • Nhắc quy định cấm đỗ xe ngoài đường",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A1",
                        topic: "travel",
                        tense: "present",
                        form: "negative",
                        explanation: "Dùng 'You can't + V' để nhắc về một quy định cấm một cách tự nhiên, nhẹ nhàng.",
                        vi: "Bạn không được đỗ xe ở đây.",
                        sampleCasual: "You can't park your car here.",
                        sampleFormal: "You are not allowed to park your car here.",
                        ipa: "/juː kænt pɑːrk jʊr kɑːr hɪr/",
                        grammarHint: "Dùng 'You can't park' (động từ đỗ xe) + 'your car here' (không thêm 'at' trước 'here').",
                        hints: [
                            {
                                "en": "park your car",
                                "vi": "đỗ xe ô tô",
                                "hintForm": "park your car",
                                "lemma": "park your car",
                                "hintVi": "đỗ xe ô tô",
                                "lemmaVi": "đỗ xe ô tô"
                            },
                            {
                                "en": "here",
                                "vi": "ở đây",
                                "hintForm": "here",
                                "lemma": "here",
                                "hintVi": "ở đây",
                                "lemmaVi": "ở đây"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "You can't park here." }
                        ],
                        keywords: ["can't", "park", "car", "here"],
                        aiExplanation: {
                            "context_summary": "Cách phổ biến nhất ngoài đời để nhắc ai đó về biển cấm hoặc nội quy.",
                            "grammar_points": [
                                "'You can't...' diễn tả điều không được phép theo luật hoặc quy định (nhẹ nhàng hơn 'mustn't' trong văn nói).",
                                "'park' vừa là danh từ (công viên), vừa là động từ (đỗ xe)."
                            ],
                            "native_alternatives": [
                                { "en": "Sorry, parking isn't allowed here.", "note_vi": "Cách nhắc cực kỳ lịch sự nếu bạn là nhân viên bảo vệ hay lễ tân." }
                            ],
                            "pro_tip": "Với 'here' và 'there' không dùng giới từ 'at/in': nói 'park here', không nói 'park at here'."
                        }
                    },
                    {
                        id: "st5_01_09",
                        context: "Tình huống 9/15 • Hỏi phương thức thanh toán tại quầy thu ngân",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A1",
                        topic: "food_shop",
                        tense: "present",
                        form: "question",
                        explanation: "Đặt câu hỏi xin phép/hỏi khả năng phục vụ bằng 'Can I + V nguyên mẫu?'.",
                        vi: "Mình có thể thanh toán bằng thẻ ở đây không?",
                        sampleCasual: "Can I pay by card here?",
                        sampleFormal: "Could I pay by card here?",
                        ipa: "/kæn aɪ peɪ baɪ kɑːrd hɪr/",
                        grammarHint: "Đảo 'Can' lên đầu câu: 'Can I pay by card here?' (không thêm 'a/the' sau 'by').",
                        hints: [
                            {
                                "en": "pay by card",
                                "vi": "thanh toán bằng thẻ",
                                "hintForm": "pay by card",
                                "lemma": "pay by card",
                                "hintVi": "thanh toán bằng thẻ",
                                "lemmaVi": "thanh toán bằng thẻ"
                            },
                            {
                                "en": "here",
                                "vi": "ở đây",
                                "hintForm": "here",
                                "lemma": "here",
                                "hintVi": "ở đây",
                                "lemmaVi": "ở đây"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Do you take cards here?" }
                        ],
                        keywords: ["can", "pay", "by", "card", "here"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi sinh tồn dùng liên tục khi đi mua sắm, ăn uống hoặc du lịch nước ngoài.",
                            "grammar_points": [
                                "Cụm từ cố định: 'pay by card' (trả bằng thẻ) ↔ 'pay in cash' (trả bằng tiền mặt).",
                                "Câu hỏi 'Can I...?' dùng rất tự nhiên khi hỏi xem cửa hàng có hỗ trợ hay không."
                            ],
                            "native_alternatives": [
                                { "en": "Do you accept credit cards?", "note_vi": "Cách hỏi trang trọng khi muốn xác nhận loại thẻ tín dụng." }
                            ],
                            "pro_tip": "Nhớ đúng cặp giới từ thanh toán: 'by card' / 'by bank transfer', nhưng tiền mặt là 'in cash' (hoặc nói gọn 'pay cash')."
                        }
                    },
                    {
                        id: "st5_01_10",
                        context: "Tình huống 10/15 • Hỏi về năng khiếu của bạn bè",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A1",
                        topic: "daily",
                        tense: "present",
                        form: "question",
                        explanation: "Đặt câu hỏi Yes/No về kỹ năng bằng 'Can you + V nguyên mẫu?'.",
                        vi: "Bạn có biết chơi đàn guitar không?",
                        sampleCasual: "Can you play the guitar?",
                        sampleFormal: "Can you play the guitar?",
                        ipa: "/kæn juː pleɪ ðə ɡɪˈtɑːr/",
                        grammarHint: "Đảo 'Can' lên đầu câu và nhớ thêm mạo từ 'the' trước nhạc cụ ('play the guitar').",
                        hints: [
                            {
                                "en": "play the guitar",
                                "vi": "chơi đàn guitar",
                                "hintForm": "play the guitar",
                                "lemma": "play the guitar",
                                "hintVi": "chơi đàn guitar",
                                "lemmaVi": "chơi đàn guitar"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Do you play the guitar?" }
                        ],
                        keywords: ["can", "you", "play", "guitar"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi làm quen thú vị khi trò chuyện về sở thích và tài lẻ.",
                            "grammar_points": [
                                "Với tên các loại nhạc cụ sau 'play', tiếng Anh chuẩn luôn dùng 'the': 'play the guitar', 'play the piano'.",
                                "Trả lời ngắn: 'Yes, I can.' / 'No, I can't.'."
                            ],
                            "native_alternatives": [
                                { "en": "Can you play any musical instruments?", "note_vi": "Câu hỏi mở rộng hơn: Bạn có biết chơi nhạc cụ nào không?" }
                            ],
                            "pro_tip": "Phân biệt: chơi thể thao KHÔNG có 'the' ('play football'), nhưng chơi nhạc cụ CÓ 'the' ('play the guitar')."
                        }
                    },
                    {
                        id: "st5_01_11",
                        context: "Tình huống 11/15 • Hỏi mượn đồ đồng nghiệp ở văn phòng",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'Can I borrow... for a minute?' để hỏi mượn đồ lịch sự, thân thiện.",
                        vi: "Mình có thể mượn bộ sạc của bạn một lát không?",
                        sampleCasual: "Can I borrow your charger for a minute?",
                        sampleFormal: "Could I borrow your charger for a moment?",
                        ipa: "/kæn aɪ ˈbɒroʊ jʊr ˈtʃɑːrdʒər fər ə ˈmɪnɪt/",
                        grammarHint: "Đi mượn đồ từ ai dùng 'borrow' (khác với 'lend' = cho mượn) + 'for a minute' (một lát).",
                        hints: [
                            {
                                "en": "borrow",
                                "vi": "mượn",
                                "hintForm": "borrow",
                                "lemma": "borrow",
                                "hintVi": "mượn",
                                "lemmaVi": "mượn"
                            },
                            {
                                "en": "charger",
                                "vi": "bộ sạc, cục sạc",
                                "hintForm": "charger",
                                "lemma": "charger",
                                "hintVi": "bộ sạc, cục sạc",
                                "lemmaVi": "bộ sạc, cục sạc"
                            },
                            {
                                "en": "for a minute",
                                "vi": "một lát, một chút",
                                "hintForm": "for a minute",
                                "lemma": "for a minute",
                                "hintVi": "một lát, một chút",
                                "lemmaVi": "một lát, một chút"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Can I borrow your charger for a quick second?" }
                        ],
                        keywords: ["can", "borrow", "charger", "minute"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi cực kỳ quen thuộc ở nơi làm việc, quán cà phê hoặc lớp học.",
                            "grammar_points": [
                                "Phân biệt không bao giờ nhầm: 'Can I borrow your charger?' (mình mượn của bạn) ↔ 'Can you lend me your charger?' (bạn cho mình mượn).",
                                "Cụm 'for a minute' trong văn nói mang nghĩa 'một lát ngắn thôi', giúp câu hỏi nghe rất nhẹ nhàng."
                            ],
                            "native_alternatives": [
                                { "en": "Mind if I borrow your charger for a bit?", "note_vi": "Cách hỏi thân mật giữa đồng nghiệp thân thiết." }
                            ],
                            "pro_tip": "Nhớ mẹo: chủ ngữ là người đi xin mượn ('I') luôn đi với 'borrow'; chủ ngữ là chủ món đồ ('You') đi với 'lend'."
                        }
                    },
                    {
                        id: "st5_01_12",
                        context: "Tình huống 12/15 • Hỏi thử quần áo trong cửa hàng thời trang",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "food_shop",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'Can I try on...?' — câu chuẩn khi đi mua sắm quần áo, giày dép.",
                        vi: "Mình có thể thử chiếc áo sơ mi này được không?",
                        sampleCasual: "Can I try on this shirt?",
                        sampleFormal: "May I try on this shirt?",
                        ipa: "/kæn aɪ traɪ ɒn ðɪs ʃɜːrt/",
                        grammarHint: "Thử quần áo/giày dép dùng cụm động từ 'try on' (khác với 'try' thử đồ ăn).",
                        hints: [
                            {
                                "en": "try on",
                                "vi": "mặc thử (quần áo, giày dép)",
                                "hintForm": "try on",
                                "lemma": "try on",
                                "hintVi": "mặc thử (quần áo, giày dép)",
                                "lemmaVi": "mặc thử (quần áo, giày dép)"
                            },
                            {
                                "en": "shirt",
                                "vi": "áo sơ mi",
                                "hintForm": "shirt",
                                "lemma": "shirt",
                                "hintVi": "áo sơ mi",
                                "lemmaVi": "áo sơ mi"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Can I try this shirt on?" }
                        ],
                        keywords: ["can", "try", "on", "shirt"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu bắt buộc phải thuộc lòng khi đi mua sắm quần áo ở nước ngoài.",
                            "grammar_points": [
                                "'try on' là cụm động từ có thể tách được: nói 'try on this shirt' hay 'try this shirt on' đều đúng.",
                                "Lưu ý: nếu thay 'this shirt' bằng đại từ 'it', bắt buộc đặt ở giữa -> 'Can I try it on?' (không nói 'try on it')."
                            ],
                            "native_alternatives": [
                                { "en": "Excuse me, where are the fitting rooms? Can I try this on?", "note_vi": "Hỏi kèm vị trí phòng thử đồ ('fitting room') cực tiện." }
                            ],
                            "pro_tip": "Nhớ nối âm gọn khi nói nhanh: 'try it on' đọc mượt như /traɪ ɪt ɒn/."
                        }
                    },
                    {
                        id: "st5_01_13",
                        context: "Tình huống 13/15 • Hỏi thông tin mua vé tại nhà ga",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "question",
                        explanation: "Đặt câu hỏi Wh- với 'can': 'Where can I + V nguyên mẫu?'.",
                        vi: "Mình có thể mua vé tàu ở đâu vậy?",
                        sampleCasual: "Where can I buy a train ticket?",
                        sampleFormal: "Excuse me, where can I buy a train ticket?",
                        ipa: "/wer kæn aɪ baɪ ə treɪn ˈtɪkɪt/",
                        grammarHint: "Trật tự câu hỏi Wh- với 'can': 'Where + can + I + buy' + 'a train ticket?'.",
                        hints: [
                            {
                                "en": "buy",
                                "vi": "mua",
                                "hintForm": "buy",
                                "lemma": "buy",
                                "hintVi": "mua",
                                "lemmaVi": "mua"
                            },
                            {
                                "en": "train ticket",
                                "vi": "vé tàu hỏa",
                                "hintForm": "train ticket",
                                "lemma": "train ticket",
                                "hintVi": "vé tàu hỏa",
                                "lemmaVi": "vé tàu hỏa"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Where can I get a train ticket?" }
                        ],
                        keywords: ["where", "can", "buy", "train", "ticket"],
                        aiExplanation: {
                            "context_summary": "Khung câu hỏi 'Where can I...?' siêu hữu ích khi đi du lịch cần hỏi chỗ mua đồ hoặc dịch vụ.",
                            "grammar_points": [
                                "Không bao giờ dùng 'do' trong câu hỏi đã có 'can' (không nói 'Where do I can buy...').",
                                "Đưa 'Where' lên đầu, rồi đảo 'can' trước chủ ngữ 'I'."
                            ],
                            "native_alternatives": [
                                { "en": "Could you tell me where to buy a train ticket?", "note_vi": "Cách hỏi lịch sự hơn khi nhờ người lạ chỉ dẫn." }
                            ],
                            "pro_tip": "Lắp nhanh cùng khung này cho trăm tình huống du lịch: 'Where can I find a taxi?', 'Where can I exchange money?'."
                        }
                    },
                    {
                        id: "st5_01_14",
                        context: "Tình huống 14/15 • Chốt lịch họp online với đồng nghiệp",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'Can you join...?' để hỏi khả năng sắp xếp thời gian tham gia cuộc họp.",
                        vi: "Chiều nay bạn có thể tham gia cuộc gọi lúc ba giờ không?",
                        sampleCasual: "Can you join the call at three o'clock this afternoon?",
                        sampleFormal: "Are you able to join the call at three o'clock this afternoon?",
                        ipa: "/kæn juː dʒɔɪn ðə kɔːl æt θriː əˈklɒk ðɪs ˌæftərˈnuːn/",
                        grammarHint: "Dùng 'Can you join the call' + giờ chính xác 'at three o'clock' + 'this afternoon?'.",
                        hints: [
                            {
                                "en": "join the call",
                                "vi": "tham gia cuộc gọi",
                                "hintForm": "join the call",
                                "lemma": "join the call",
                                "hintVi": "tham gia cuộc gọi",
                                "lemmaVi": "tham gia cuộc gọi"
                            },
                            {
                                "en": "three o'clock",
                                "vi": "ba giờ đúng",
                                "hintForm": "three o'clock",
                                "lemma": "three o'clock",
                                "hintVi": "ba giờ đúng",
                                "lemmaVi": "ba giờ đúng"
                            },
                            {
                                "en": "this afternoon",
                                "vi": "chiều nay",
                                "hintForm": "this afternoon",
                                "lemma": "this afternoon",
                                "hintVi": "chiều nay",
                                "lemmaVi": "chiều nay"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Can you make the three o'clock call this afternoon?" }
                        ],
                        keywords: ["can", "join", "call", "three", "o'clock", "afternoon"],
                        aiExplanation: {
                            "context_summary": "Câu giao tiếp công sở chuẩn mực khi hẹn họp qua Zoom, Google Meet hoặc Teams.",
                            "grammar_points": [
                                "Trước giờ cụ thể luôn dùng giới từ 'at' ('at three o'clock').",
                                "'join the call' không cần giới từ 'in' ở giữa."
                            ],
                            "native_alternatives": [
                                { "en": "Can you hop on a quick call at 3 PM today?", "note_vi": "'hop on a call' là cụm công sở rất hiện đại, thân thiện." }
                            ],
                            "pro_tip": "Khi nhắn tin nội bộ, có thể viết gọn '3 PM' thay cho 'three o'clock this afternoon'."
                        }
                    },
                    {
                        id: "st5_01_15",
                        context: "Tình huống 15/15 • Nêu điểm mạnh trong buổi phỏng vấn xin việc",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "interview",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'I can...' nối hai năng lực cốt lõi bằng 'and' để trả lời câu hỏi về điểm mạnh.",
                        vi: "Mình có thể xử lý nhiều đầu việc cùng lúc và làm việc tốt dưới áp lực.",
                        sampleCasual: "I can handle multiple tasks and work well under pressure.",
                        sampleFormal: "I can handle multiple tasks and work effectively under pressure.",
                        ipa: "/aɪ kən ˈhændl ˈmʌltɪpl tæsks ənd wɜːrk wel ˈʌndər ˈpreʃər/",
                        grammarHint: "Sau 'I can' giữ nguyên mẫu cả hai động từ nối bằng 'and': 'handle multiple tasks' và 'work well under pressure'.",
                        hints: [
                            {
                                "en": "handle",
                                "vi": "xử lý, đảm nhận",
                                "hintForm": "handle",
                                "lemma": "handle",
                                "hintVi": "xử lý, đảm nhận",
                                "lemmaVi": "xử lý, đảm nhận"
                            },
                            {
                                "en": "multiple tasks",
                                "vi": "nhiều đầu việc",
                                "hintForm": "multiple tasks",
                                "lemma": "multiple tasks",
                                "hintVi": "nhiều đầu việc",
                                "lemmaVi": "nhiều đầu việc"
                            },
                            {
                                "en": "under pressure",
                                "vi": "dưới áp lực",
                                "hintForm": "under pressure",
                                "lemma": "under pressure",
                                "hintVi": "dưới áp lực",
                                "lemmaVi": "dưới áp lực"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I can manage multiple tasks and stay calm under pressure." }
                        ],
                        keywords: ["can", "handle", "multiple", "tasks", "work", "pressure"],
                        aiExplanation: {
                            "context_summary": "Câu trả lời rất ghi điểm trong phỏng vấn khi giới thiệu năng lực làm việc thực tế.",
                            "grammar_points": [
                                "Khi nối 2 động từ cùng dùng chung 'can', chỉ cần đặt 'can' một lần trước động từ đầu tiên ('can handle ... and work ...').",
                                "Cụm cố định: 'work well under pressure' (làm việc tốt dưới áp lực)."
                            ],
                            "native_alternatives": [
                                { "en": "I'm good at multitasking and working under tight deadlines.", "note_vi": "Cách nói nâng cấp nhấn mạnh khả năng làm việc với hạn chót gấp." }
                            ],
                            "pro_tip": "Chú ý phát âm 'pressure' có âm /ʃ/ (như 'sh'): /ˈpreʃər/."
                        }
                    }
                ]
            },
            // =========================================================================
            // TRẠM 2: NGHĨA VỤ & KHÔNG BẮT BUỘC (HAVE TO / DON'T HAVE TO, MUST / MUSTN'T)
            // =========================================================================
            {
                id: "struct_have_to_must_obligation",
                number: 26,
                stageId: "stage_5",
                stage: "Chặng 5: Khả năng, Nghĩa vụ & Lời khuyên",
                orderInStage: 2,
                level: "A2",
                topics: ["daily", "office", "food_shop", "travel", "interview"],
                title: "Nghĩa vụ & Không bắt buộc (Have to / Don't have to, Must / Mustn't)",
                shortName: "Nghĩa vụ & Quy định (Have to / Must)",
                formula: "(+) S + have/has to / must + V  |  (-) S + don't/doesn't have to / mustn't + V  |  (?) Do/Does + S + have to + V?",
                description: "Dùng để nói về việc bắt buộc phải làm, việc không cần thiết phải làm, và các nội quy cấm kỵ trong đời sống, công sở, du lịch.",
                tips: [
                    "Phân biệt cặp dễ nhầm nhất: 'don't have to' = KHÔNG CẦN / không bắt buộc (làm cũng được, không làm cũng sao); còn 'mustn't' = BỊ CẤM / tuyệt đối không được làm.",
                    "Ngôi 'He / She / It' chia thành 'has to' ở khẳng định, nhưng sang phủ định & câu hỏi quay về nguyên mẫu: 'doesn't have to', 'Does she have to...?'.",
                    "Sau 'must / mustn't' đi thẳng với V nguyên mẫu KHÔNG có 'to' ('You must show...', 'You mustn't smoke...')."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st5_02_01",
                        context: "Tình huống 1/15 • Báo lịch sinh hoạt tối trước khi đi ngủ",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A1",
                        topic: "daily",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'I have to + V nguyên mẫu' để nói việc bản thân phải làm theo lịch trình.",
                        vi: "Sáng mai mình phải dậy sớm.",
                        sampleCasual: "I have to wake up early tomorrow morning.",
                        sampleFormal: "I have to wake up early tomorrow morning.",
                        ipa: "/aɪ hæv tə weɪk ʌp ˈɜːrli təˈmɒroʊ ˈmɔːrnɪŋ/",
                        grammarHint: "Dùng 'have to + wake up early' + mốc thời gian 'tomorrow morning' (không dùng 'in').",
                        hints: [
                            {
                                "en": "wake up early",
                                "vi": "thức dậy sớm",
                                "hintForm": "wake up early",
                                "lemma": "wake up early",
                                "hintVi": "thức dậy sớm",
                                "lemmaVi": "thức dậy sớm"
                            },
                            {
                                "en": "tomorrow morning",
                                "vi": "sáng mai",
                                "hintForm": "tomorrow morning",
                                "lemma": "tomorrow morning",
                                "hintVi": "sáng mai",
                                "lemmaVi": "sáng mai"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I have to get up early tomorrow morning." }
                        ],
                        keywords: ["have", "to", "wake", "early", "tomorrow", "morning"],
                        aiExplanation: {
                            "context_summary": "Câu giao tiếp hằng ngày cực kỳ quen thuộc khi giải thích lý do bạn cần về sớm hoặc đi ngủ sớm.",
                            "grammar_points": [
                                "'have to + V nguyên mẫu' dùng rất phổ biến trong văn nói hằng ngày để chỉ việc phải làm do lịch trình hoặc hoàn cảnh.",
                                "Trong giao tiếp nhanh, 'have to' thường đọc nối nhẹ thành /ˈhæftə/."
                            ],
                            "native_alternatives": [
                                { "en": "I've got an early morning tomorrow, so I have to wake up early.", "note_vi": "Cách nói giàu ngữ điệu tự nhiên của người bản xứ." }
                            ],
                            "pro_tip": "Luyện nghe nối âm 'have to' -> /ˈhæftə/ giúp bạn nghe bắt nhịp giao tiếp bản xứ nhanh hơn hẳn."
                        }
                    },
                    {
                        id: "st5_02_02",
                        context: "Tình huống 2/15 • Nhắc tiến độ công việc trong nhóm",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A1",
                        topic: "office",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'We have to finish...' để nhấn mạnh hạn chót công việc cần hoàn thành.",
                        vi: "Hôm nay chúng mình phải hoàn thành bản báo cáo này trước năm giờ.",
                        sampleCasual: "We have to finish this report before five o'clock today.",
                        sampleFormal: "We have to complete this report before five o'clock today.",
                        ipa: "/wiː hæv tə ˈfɪnɪʃ ðɪs rɪˈpɔːrt bɪˈfɔːr faɪv əˈklɒk təˈdeɪ/",
                        grammarHint: "Dùng 'We have to finish this report' + 'before five o'clock today'.",
                        hints: [
                            {
                                "en": "finish",
                                "vi": "hoàn thành",
                                "hintForm": "finish",
                                "lemma": "finish",
                                "hintVi": "hoàn thành",
                                "lemmaVi": "hoàn thành"
                            },
                            {
                                "en": "report",
                                "vi": "bản báo cáo",
                                "hintForm": "report",
                                "lemma": "report",
                                "hintVi": "bản báo cáo",
                                "lemmaVi": "bản báo cáo"
                            },
                            {
                                "en": "before five o'clock",
                                "vi": "trước năm giờ",
                                "hintForm": "before five o'clock",
                                "lemma": "before five o'clock",
                                "hintVi": "trước năm giờ",
                                "lemmaVi": "trước năm giờ"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "We have to finish this report by five o'clock today." }
                        ],
                        keywords: ["have", "to", "finish", "report", "before", "five"],
                        aiExplanation: {
                            "context_summary": "Câu trao đổi tiến độ hằng ngày trong văn phòng để đồng bộ hạn chót với đồng nghiệp.",
                            "grammar_points": [
                                "Có thể dùng 'before five o'clock' (trước 5 giờ) hoặc 'by five o'clock' (chậm nhất là 5 giờ).",
                                "Động từ 'finish' giữ nguyên mẫu ngay sau 'have to'."
                            ],
                            "native_alternatives": [
                                { "en": "We need to wrap up this report by 5 PM today.", "note_vi": "'wrap up' = hoàn tất gọn gàng, rất phổ biến ở công sở." }
                            ],
                            "pro_tip": "Trong tiếng Anh công sở, 'by + giờ' ('by 5 PM') là cách chốt deadline ngắn gọn và chuẩn nhất."
                        }
                    },
                    {
                        id: "st5_02_03",
                        context: "Tình huống 3/15 • Kể về quy định trang phục ở công ty",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A1",
                        topic: "office",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Chia ngôi thứ ba số ít 'She has to + V' cho quy định bắt buộc ở nơi làm việc.",
                        vi: "Cô ấy phải mặc đồng phục đi làm mỗi ngày.",
                        sampleCasual: "She has to wear a uniform at work every day.",
                        sampleFormal: "She has to wear a uniform at work every day.",
                        ipa: "/ʃiː hæz tə wer ə ˈjuːnɪfɔːrm æt wɜːrk ˈevri deɪ/",
                        grammarHint: "Chủ ngữ 'She' chia 'has to' (không dùng 'have to') và dùng 'a uniform' (không dùng 'an').",
                        hints: [
                            {
                                "en": "wear a uniform",
                                "vi": "mặc đồng phục",
                                "hintForm": "wear a uniform",
                                "lemma": "wear a uniform",
                                "hintVi": "mặc đồng phục",
                                "lemmaVi": "mặc đồng phục"
                            },
                            {
                                "en": "at work",
                                "vi": "ở chỗ làm",
                                "hintForm": "at work",
                                "lemma": "at work",
                                "hintVi": "ở chỗ làm",
                                "lemmaVi": "ở chỗ làm"
                            },
                            {
                                "en": "every day",
                                "vi": "mỗi ngày",
                                "hintForm": "every day",
                                "lemma": "every day",
                                "hintVi": "mỗi ngày",
                                "lemmaVi": "mỗi ngày"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "She has to wear a uniform to work every day." }
                        ],
                        keywords: ["has", "to", "wear", "uniform", "work", "every"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu chuẩn để mô tả quy định công ty hoặc đặc thù nghề nghiệp.",
                            "grammar_points": [
                                "Với chủ ngữ số ít 'He / She / It', 'have to' đổi thành 'has to' (đọc nối nhẹ là /ˈhæstə/).",
                                "'uniform' bắt đầu bằng âm phụ âm /j/ (/ˈjuːnɪfɔːrm/) nên dùng 'a uniform', tuyệt đối không dùng 'an uniform'."
                            ],
                            "native_alternatives": [
                                { "en": "She's required to wear a uniform at work every day.", "note_vi": "Cách diễn đạt trang trọng hơn khi nói về quy định bắt buộc." }
                            ],
                            "pro_tip": "Nhớ quy tắc mạo từ theo ÂM ĐỌC chứ không theo chữ cái: 'a uniform', 'a university', nhưng 'an hour'."
                        }
                    },
                    {
                        id: "st5_02_04",
                        context: "Tình huống 4/15 • Nhắc lịch ra sân bay của đồng nghiệp",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'He has to arrive at...' để nói yêu cầu thời gian khi di chuyển bằng máy bay.",
                        vi: "Anh ấy phải đến sân bay trước giờ bay hai tiếng.",
                        sampleCasual: "He has to arrive at the airport two hours before his flight.",
                        sampleFormal: "He has to arrive at the airport two hours before his flight.",
                        ipa: "/hiː hæz tuː əˈraɪv æt ði ˈerpɔːrt tuː ˈaʊərz bɪˈfɔːr hɪz flaɪt/",
                        grammarHint: "Dùng 'has to arrive at the airport' (giới từ 'at' cho điểm đến cụ thể) + 'two hours before his flight'.",
                        hints: [
                            {
                                "en": "arrive at the airport",
                                "vi": "đến sân bay",
                                "hintForm": "arrive at the airport",
                                "lemma": "arrive at the airport",
                                "hintVi": "đến sân bay",
                                "lemmaVi": "đến sân bay"
                            },
                            {
                                "en": "two hours before",
                                "vi": "trước hai tiếng",
                                "hintForm": "two hours before",
                                "lemma": "two hours before",
                                "hintVi": "trước hai tiếng",
                                "lemmaVi": "trước hai tiếng"
                            },
                            {
                                "en": "flight",
                                "vi": "chuyến bay",
                                "hintForm": "flight",
                                "lemma": "flight",
                                "hintVi": "chuyến bay",
                                "lemmaVi": "chuyến bay"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "He has to be at the airport two hours before his flight." }
                        ],
                        keywords: ["has", "to", "arrive", "airport", "hours", "flight"],
                        aiExplanation: {
                            "context_summary": "Câu giao tiếp du lịch và công tác cực kỳ thực tế khi tính giờ ra sân bay.",
                            "grammar_points": [
                                "'arrive' đi với 'at' cho địa điểm cụ thể ('arrive at the airport / station / hotel') và 'in' cho thành phố/quốc gia ('arrive in Hanoi').",
                                "Chủ ngữ 'He' dùng 'has to' + động từ nguyên mẫu 'arrive'."
                            ],
                            "native_alternatives": [
                                { "en": "He has to get to the airport two hours ahead of his flight.", "note_vi": "'get to' rất thân mật và tự nhiên trong văn nói." }
                            ],
                            "pro_tip": "Tránh lỗi kinh điển: không bao giờ nói 'arrive to the airport' — luôn là 'arrive at' hoặc 'get to'."
                        }
                    },
                    {
                        id: "st5_02_05",
                        context: "Tình huống 5/15 • Trấn an bạn đồng hành khỏi lo trễ giờ",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A1",
                        topic: "daily",
                        tense: "present",
                        form: "negative",
                        explanation: "Dùng 'don't have to + V' với nghĩa KHÔNG CẦN / không phải vội vàng.",
                        vi: "Hôm nay bạn không cần phải vội đâu vì chúng mình còn nhiều thời gian.",
                        sampleCasual: "You don't have to rush today because we have plenty of time.",
                        sampleFormal: "You do not have to rush today because we have plenty of time.",
                        ipa: "/juː doʊnt hæv tə rʌʃ təˈdeɪ bɪˈkɒz wiː hæv ˈplenti əv taɪm/",
                        grammarHint: "Dùng 'don't have to rush' (không cần vội) + cụm 'plenty of time' (rất nhiều thời gian).",
                        hints: [
                            {
                                "en": "rush",
                                "vi": "vội vàng, gấp gáp",
                                "hintForm": "rush",
                                "lemma": "rush",
                                "hintVi": "vội vàng, gấp gáp",
                                "lemmaVi": "vội vàng, gấp gáp"
                            },
                            {
                                "en": "today",
                                "vi": "hôm nay",
                                "hintForm": "today",
                                "lemma": "today",
                                "hintVi": "hôm nay",
                                "lemmaVi": "hôm nay"
                            },
                            {
                                "en": "plenty of time",
                                "vi": "rất nhiều thời gian",
                                "hintForm": "plenty of time",
                                "lemma": "plenty of time",
                                "hintVi": "rất nhiều thời gian",
                                "lemmaVi": "rất nhiều thời gian"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "You don't need to rush today — we have plenty of time." }
                        ],
                        keywords: ["don't", "have", "to", "rush", "plenty", "time"],
                        aiExplanation: {
                            "context_summary": "Câu nói ấm áp, nhẹ nhàng giúp người đi cùng cảm thấy thoải mái hơn.",
                            "grammar_points": [
                                "'don't have to + V' mang nghĩa 'không cần phải làm gì' (không có sắc thái cấm đoán).",
                                "'plenty of' = rất nhiều, dư dả — dùng được cho cả danh từ không đếm được ('plenty of time') và đếm được số nhiều."
                            ],
                            "native_alternatives": [
                                { "en": "Take your time — there's no rush today.", "note_vi": "Cụm 'Take your time' (Cứ thong thả đi) là câu cửa miệng cực hay của người bản xứ." }
                            ],
                            "pro_tip": "Phân biệt: 'You don't have to rush' (không cần vội) khác hẳn 'You mustn't rush' (tuyệt đối không được vội)."
                        }
                    },
                    {
                        id: "st5_02_06",
                        context: "Tình huống 6/15 • Chia sẻ về lịch làm việc của công ty",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "negative",
                        explanation: "Dùng 'We don't have to...' để nói việc không bắt buộc theo chế độ làm việc.",
                        vi: "Vào cuối tuần chúng mình không phải đến văn phòng.",
                        sampleCasual: "We don't have to go to the office on weekends.",
                        sampleFormal: "We do not have to go to the office on weekends.",
                        ipa: "/wiː doʊnt hæv tə ɡoʊ tə ði ˈɒfɪs ɒn ˈwiːkendz/",
                        grammarHint: "Dùng 'We don't have to go to the office' + 'on weekends' (cuối tuần nói chung thêm '-s').",
                        hints: [
                            {
                                "en": "go to the office",
                                "vi": "đến văn phòng",
                                "hintForm": "go to the office",
                                "lemma": "go to the office",
                                "hintVi": "đến văn phòng",
                                "lemmaVi": "đến văn phòng"
                            },
                            {
                                "en": "on weekends",
                                "vi": "vào các ngày cuối tuần",
                                "hintForm": "on weekends",
                                "lemma": "on weekends",
                                "hintVi": "vào các ngày cuối tuần",
                                "lemmaVi": "vào các ngày cuối tuần"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "We don't have to come into the office on weekends." }
                        ],
                        keywords: ["don't", "have", "to", "office", "weekends"],
                        aiExplanation: {
                            "context_summary": "Câu mô tả lịch làm việc hành chính rõ ràng và tự nhiên.",
                            "grammar_points": [
                                "'on weekends' (Anh-Mỹ) hoặc 'at weekends' (Anh-Anh) đều chỉ thói quen vào mọi cuối tuần.",
                                "'the office' đi với giới từ 'to' sau động từ chỉ hướng di chuyển 'go'."
                            ],
                            "native_alternatives": [
                                { "en": "We have weekends off.", "note_vi": "Cách nói cực ngắn gọn của người bản xứ: Chúng mình được nghỉ cuối tuần." }
                            ],
                            "pro_tip": "Nhớ phân biệt phát âm 'the' đứng trước nguyên âm 'office' đọc là /ði/: /ði ˈɒfɪs/."
                        }
                    },
                    {
                        id: "st5_02_07",
                        context: "Tình huống 7/15 • Tư vấn cho bạn bè về quán ăn quen",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "food_shop",
                        tense: "present",
                        form: "negative",
                        explanation: "Dùng 'You don't have to book a table in advance...' để nói điều không bắt buộc khi đi ăn.",
                        vi: "Bạn không cần phải đặt bàn trước vào các ngày trong tuần.",
                        sampleCasual: "You don't have to book a table in advance on weekdays.",
                        sampleFormal: "You do not need to reserve a table in advance on weekdays.",
                        ipa: "/juː doʊnt hæv tə bʊk ə ˈteɪbl ɪn ədˈvæns ɒn ˈwiːkdeɪz/",
                        grammarHint: "Cụm cố định 'book a table in advance' (đặt bàn trước) + 'on weekdays' (các ngày từ thứ Hai đến thứ Sáu).",
                        hints: [
                            {
                                "en": "book a table",
                                "vi": "đặt bàn",
                                "hintForm": "book a table",
                                "lemma": "book a table",
                                "hintVi": "đặt bàn",
                                "lemmaVi": "đặt bàn"
                            },
                            {
                                "en": "in advance",
                                "vi": "trước (về thời gian)",
                                "hintForm": "in advance",
                                "lemma": "in advance",
                                "hintVi": "trước (về thời gian)",
                                "lemmaVi": "trước (về thời gian)"
                            },
                            {
                                "en": "on weekdays",
                                "vi": "vào các ngày trong tuần",
                                "hintForm": "on weekdays",
                                "lemma": "on weekdays",
                                "hintVi": "vào các ngày trong tuần",
                                "lemmaVi": "vào các ngày trong tuần"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "You don't have to make a reservation on weekdays." }
                        ],
                        keywords: ["don't", "have", "book", "table", "advance", "weekdays"],
                        aiExplanation: {
                            "context_summary": "Câu thông tin rất hữu ích khi giới thiệu quán ăn, quán cà phê hoặc dịch vụ cho bạn bè.",
                            "grammar_points": [
                                "Cụm 'in advance' (trước) dùng được với rất nhiều động từ: 'book in advance', 'pay in advance', 'let me know in advance'.",
                                "Phân biệt rõ cặp từ: 'weekdays' (ngày thường thứ 2–6) ↔ 'weekends' (cuối tuần thứ 7–CN)."
                            ],
                            "native_alternatives": [
                                { "en": "No reservation is needed on weekdays — you can just walk in.", "note_vi": "'walk in' = ghé thẳng vào quán không cần đặt trước." }
                            ],
                            "pro_tip": "Phát âm 'advance' nhấn âm 2: /ədˈvæns/."
                        }
                    },
                    {
                        id: "st5_02_08",
                        context: "Tình huống 8/15 • Báo tin vui cho người nhà trước bữa tối",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "negative",
                        explanation: "Luyện phủ định ngôi thứ ba số ít: 'She doesn't have to + V' (trả 'has' về 'have').",
                        vi: "Tối nay cô ấy không phải nấu ăn vì chúng mình đi ăn ngoài.",
                        sampleCasual: "She doesn't have to cook tonight because we're eating out.",
                        sampleFormal: "She does not have to cook tonight because we are eating out.",
                        ipa: "/ʃiː ˈdʌznt hæv tə kʊk təˈnaɪt bɪˈkɒz wɪr ˈiːtɪŋ aʊt/",
                        grammarHint: "Sau 'doesn't' bắt buộc dùng 'have to' (KHÔNG viết 'doesn't has to') + cụm 'eating out' (đi ăn ngoài).",
                        hints: [
                            {
                                "en": "cook",
                                "vi": "nấu ăn",
                                "hintForm": "cook",
                                "lemma": "cook",
                                "hintVi": "nấu ăn",
                                "lemmaVi": "nấu ăn"
                            },
                            {
                                "en": "tonight",
                                "vi": "tối nay",
                                "hintForm": "tonight",
                                "lemma": "tonight",
                                "hintVi": "tối nay",
                                "lemmaVi": "tối nay"
                            },
                            {
                                "en": "eating out",
                                "vi": "đi ăn ngoài",
                                "hintForm": "eating out",
                                "lemma": "eating out",
                                "hintVi": "đi ăn ngoài",
                                "lemmaVi": "đi ăn ngoài"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "She doesn't have to cook dinner tonight because we're going out to eat." }
                        ],
                        keywords: ["doesn't", "have", "cook", "tonight", "eating", "out"],
                        aiExplanation: {
                            "context_summary": "Câu nói đời thường rất tự nhiên trong gia đình, đồng thời rèn phản xạ 'doesn't have to'.",
                            "grammar_points": [
                                "Đã có trợ động từ 'doesn't' thì phải trả 'has to' về nguyên mẫu 'have to'.",
                                "Dùng Hiện tại tiếp diễn 'we're eating out' để nói kế hoạch đã chốt sẵn cho tối nay."
                            ],
                            "native_alternatives": [
                                { "en": "She gets a break from cooking tonight because we're eating out.", "note_vi": "Cách nói vui vẻ, ấm áp kiểu gia đình." }
                            ],
                            "pro_tip": "Cụm động từ 'eat out' nghĩa là đi ăn ở nhà hàng/quán ăn thay vì nấu ở nhà."
                        }
                    },
                    {
                        id: "st5_02_09",
                        context: "Tình huống 9/15 • Nghe hướng dẫn bắt buộc tại sân bay",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'You must + V nguyên mẫu' cho quy định bắt buộc, nghiêm ngặt tại sân bay.",
                        vi: "Bạn phải xuất trình hộ chiếu tại quầy làm thủ tục.",
                        sampleCasual: "You must show your passport at the check-in counter.",
                        sampleFormal: "You must present your passport at the check-in counter.",
                        ipa: "/juː mʌst ʃoʊ jʊr ˈpæspɔːrt æt ðə ˈtʃekɪn ˈkaʊntər/",
                        grammarHint: "Sau 'must' dùng thẳng động từ nguyên mẫu 'show' (KHÔNG thêm 'to') + 'at the check-in counter'.",
                        hints: [
                            {
                                "en": "show",
                                "vi": "xuất trình, đưa ra xem",
                                "hintForm": "show",
                                "lemma": "show",
                                "hintVi": "xuất trình, đưa ra xem",
                                "lemmaVi": "xuất trình, đưa ra xem"
                            },
                            {
                                "en": "passport",
                                "vi": "hộ chiếu",
                                "hintForm": "passport",
                                "lemma": "passport",
                                "hintVi": "hộ chiếu",
                                "lemmaVi": "hộ chiếu"
                            },
                            {
                                "en": "check-in counter",
                                "vi": "quầy làm thủ tục",
                                "hintForm": "check-in counter",
                                "lemma": "check-in counter",
                                "hintVi": "quầy làm thủ tục",
                                "lemmaVi": "quầy làm thủ tục"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "You have to show your passport at the check-in desk." }
                        ],
                        keywords: ["must", "show", "passport", "check-in", "counter"],
                        aiExplanation: {
                            "context_summary": "Câu quy định kinh điển bạn sẽ nghe và thấy biển báo ở mọi sân bay quốc tế.",
                            "grammar_points": [
                                "'must' là động từ khuyết thiếu, đi trực tiếp với V nguyên mẫu ('must show', tuyệt đối không nói 'must to show').",
                                "'must' thường dùng trong thông báo, biển báo và quy định mang tính bắt buộc cao."
                            ],
                            "native_alternatives": [
                                { "en": "Passengers must show their passports at the check-in counter.", "note_vi": "Cách diễn đạt đúng chuẩn thông báo loa sân bay." }
                            ],
                            "pro_tip": "Cả 'check-in counter' (Mỹ) và 'check-in desk' (Anh) đều chỉ quầy làm thủ tục sân bay."
                        }
                    },
                    {
                        id: "st5_02_10",
                        context: "Tình huống 10/15 • Tự nhắc nhở bản thân một việc quan trọng",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'I must remember to + V' để diễn tả sự tự nhắc nhở xuất phát từ chính bản thân.",
                        vi: "Mình phải nhớ gọi cho mẹ tối nay.",
                        sampleCasual: "I must remember to call my mom tonight.",
                        sampleFormal: "I must remember to call my mother tonight.",
                        ipa: "/aɪ mʌst rɪˈmembər tə kɔːl maɪ mɒm təˈnaɪt/",
                        grammarHint: "Dùng 'I must remember' (không có 'to' sau 'must') + 'to call my mom tonight' (không thêm 'to' sau 'call').",
                        hints: [
                            {
                                "en": "remember to call",
                                "vi": "nhớ gọi điện",
                                "hintForm": "remember to call",
                                "lemma": "remember to call",
                                "hintVi": "nhớ gọi điện",
                                "lemmaVi": "nhớ gọi điện"
                            },
                            {
                                "en": "mom",
                                "vi": "mẹ",
                                "hintForm": "mom",
                                "lemma": "mom",
                                "hintVi": "mẹ",
                                "lemmaVi": "mẹ"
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
                            { label: "Tự nhiên khác", en: "I have to remember to call my mom tonight." }
                        ],
                        keywords: ["must", "remember", "call", "mom", "tonight"],
                        aiExplanation: {
                            "context_summary": "Ví dụ rõ nét nhất cho sắc thái tự thúc giục bản thân của 'must'.",
                            "grammar_points": [
                                "Khi nghĩa vụ xuất phát từ cảm giác cá nhân ('tự nhắc mình phải làm'), người bản xứ rất hay dùng 'I must...'.",
                                "Cấu trúc 'remember to + V' = nhớ phải làm một việc sắp tới; 'call someone' đi thẳng với người nghe (không nói 'call to my mom')."
                            ],
                            "native_alternatives": [
                                { "en": "I really need to remember to call my mom tonight.", "note_vi": "Cách nói thân mật thường gặp trong tiếng Anh-Mỹ." }
                            ],
                            "pro_tip": "Đừng dịch sát tiếng Việt 'gọi cho mẹ' thành 'call to my mom' — tiếng Anh nói gọn 'call my mom'."
                        }
                    },
                    {
                        id: "st5_02_11",
                        context: "Tình huống 11/15 • Nhắc quy định cấm ở nơi công cộng",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "negative",
                        explanation: "Dùng 'You mustn't + V' để diễn tả quy định CẤM tuyệt đối (khác hẳn 'don't have to').",
                        vi: "Bạn không được hút thuốc bên trong tòa nhà này.",
                        sampleCasual: "You mustn't smoke inside this building.",
                        sampleFormal: "You must not smoke inside this building.",
                        ipa: "/juː ˈmʌsnt smoʊk ˌɪnˈsaɪd ðɪs ˈbɪldɪŋ/",
                        grammarHint: "Cấm tuyệt đối dùng 'mustn't' (KHÔNG dùng 'don't have to') + động từ nguyên mẫu 'smoke'.",
                        hints: [
                            {
                                "en": "smoke",
                                "vi": "hút thuốc",
                                "hintForm": "smoke",
                                "lemma": "smoke",
                                "hintVi": "hút thuốc",
                                "lemmaVi": "hút thuốc"
                            },
                            {
                                "en": "inside",
                                "vi": "bên trong",
                                "hintForm": "inside",
                                "lemma": "inside",
                                "hintVi": "bên trong",
                                "lemmaVi": "bên trong"
                            },
                            {
                                "en": "building",
                                "vi": "tòa nhà",
                                "hintForm": "building",
                                "lemma": "building",
                                "hintVi": "tòa nhà",
                                "lemmaVi": "tòa nhà"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "You're not allowed to smoke inside this building." }
                        ],
                        keywords: ["mustn't", "smoke", "inside", "building"],
                        aiExplanation: {
                            "context_summary": "Tình huống mẫu chuẩn để chốt chắc sự khác biệt giữa 'mustn't' (bị cấm) và 'don't have to' (không cần).",
                            "grammar_points": [
                                "Nếu nói 'You don't have to smoke inside' thì nghĩa bị lệch thành 'bạn không cần hút, thích thì hút cũng được' — sai hoàn toàn ý cấm!",
                                "Muốn nói 'không được phép / bị cấm' bắt buộc dùng 'mustn't' hoặc 'can't'."
                            ],
                            "native_alternatives": [
                                { "en": "Smoking is strictly prohibited inside this building.", "note_vi": "Dạng câu văn hay thấy trên bảng nội quy khách sạn, sân bay." }
                            ],
                            "pro_tip": "Chú ý phát âm 'mustn't': chữ 't' đầu tiên hoàn toàn CÂM, đọc gọn là /ˈmʌsnt/ (mắt-sừn-t)."
                        }
                    },
                    {
                        id: "st5_02_12",
                        context: "Tình huống 12/15 • Nhắc nguyên tắc bảo mật tại công ty",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "negative",
                        explanation: "Dùng 'You mustn't share...' để nhấn mạnh nguyên tắc bảo mật tài khoản nghiêm ngặt.",
                        vi: "Bạn không được chia sẻ mật khẩu này với bất kỳ ai.",
                        sampleCasual: "You mustn't share this password with anyone.",
                        sampleFormal: "You must not share this password with anyone.",
                        ipa: "/juː ˈmʌsnt ʃer ðɪs ˈpæswɜːrd wɪð ˈeniwʌn/",
                        grammarHint: "Dùng 'mustn't share' + 'this password with anyone' (trong câu phủ định dùng 'anyone', không dùng 'someone').",
                        hints: [
                            {
                                "en": "share",
                                "vi": "chia sẻ",
                                "hintForm": "share",
                                "lemma": "share",
                                "hintVi": "chia sẻ",
                                "lemmaVi": "chia sẻ"
                            },
                            {
                                "en": "password",
                                "vi": "mật khẩu",
                                "hintForm": "password",
                                "lemma": "password",
                                "hintVi": "mật khẩu",
                                "lemmaVi": "mật khẩu"
                            },
                            {
                                "en": "with anyone",
                                "vi": "với bất kỳ ai",
                                "hintForm": "with anyone",
                                "lemma": "with anyone",
                                "hintVi": "với bất kỳ ai",
                                "lemmaVi": "với bất kỳ ai"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Don't share this password with anyone." }
                        ],
                        keywords: ["mustn't", "share", "password", "anyone"],
                        aiExplanation: {
                            "context_summary": "Quy tắc an toàn thông tin cực kỳ phổ biến khi hướng dẫn nhân viên mới hoặc dùng hệ thống nội bộ.",
                            "grammar_points": [
                                "Cấu trúc cố định: 'share [thứ gì] with [ai đó]'.",
                                "Trong câu mang nghĩa phủ định/cấm đoán, dùng 'anyone' (bất kỳ ai) thay cho 'someone'."
                            ],
                            "native_alternatives": [
                                { "en": "Make sure you never share this password with anyone.", "note_vi": "Cách nhắc tự nhiên, thân thiện nhưng vẫn rất rõ ràng." }
                            ],
                            "pro_tip": "Ghi nhớ cụm 'keep it confidential' (giữ bảo mật) để dùng kèm trong các tình huống công sở."
                        }
                    },
                    {
                        id: "st5_02_13",
                        context: "Tình huống 13/15 • Hỏi thăm lịch tăng ca của đồng nghiệp",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "question",
                        explanation: "Đặt câu hỏi Yes/No về nghĩa vụ bằng trợ động từ 'Do': 'Do you have to + V?'.",
                        vi: "Tối nay bạn có phải làm thêm giờ không?",
                        sampleCasual: "Do you have to work overtime tonight?",
                        sampleFormal: "Do you have to work overtime this evening?",
                        ipa: "/duː juː hæv tə wɜːrk ˈoʊvərtaɪm təˈnaɪt/",
                        grammarHint: "Mượn trợ động từ 'Do' ở đầu câu: 'Do you have to work overtime tonight?' (không đảo 'Have you to...').",
                        hints: [
                            {
                                "en": "work overtime",
                                "vi": "làm thêm giờ, tăng ca",
                                "hintForm": "work overtime",
                                "lemma": "work overtime",
                                "hintVi": "làm thêm giờ, tăng ca",
                                "lemmaVi": "làm thêm giờ, tăng ca"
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
                            { label: "Tự nhiên khác", en: "Do you have to stay late at work tonight?" }
                        ],
                        keywords: ["do", "have", "to", "work", "overtime", "tonight"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi thăm cực kỳ quen thuộc vào cuối giờ chiều trước khi rủ bạn đi ăn hoặc về nhà.",
                            "grammar_points": [
                                "Để đặt câu hỏi với 'have to', luôn mượn trợ động từ 'Do / Does': 'Do you have to...?' / 'Does he have to...?'.",
                                "Trả lời ngắn gọn: 'Yes, I do.' / 'No, I don't.'."
                            ],
                            "native_alternatives": [
                                { "en": "Are you working late tonight?", "note_vi": "Cách hỏi nhanh rất tự nhiên giữa đồng nghiệp." }
                            ],
                            "pro_tip": "'overtime' là danh từ/trạng từ dùng thẳng sau 'work': 'work overtime' (không cần giới từ ở giữa)."
                        }
                    },
                    {
                        id: "st5_02_14",
                        context: "Tình huống 14/15 • Hỏi phí vận chuyển khi đặt đồ ăn hoặc mua hàng",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "food_shop",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'Do we have to pay extra for...?' để hỏi về khoản phụ phí khi mua sắm.",
                        vi: "Chúng mình có phải trả thêm phí giao hàng không?",
                        sampleCasual: "Do we have to pay extra for delivery?",
                        sampleFormal: "Do we have to pay an extra fee for delivery?",
                        ipa: "/duː wiː hæv tə peɪ ˈekstrə fər dɪˈlɪvəri/",
                        grammarHint: "Dùng 'Do we have to' + cụm tự nhiên 'pay extra for delivery?' (trả thêm tiền cho việc giao hàng).",
                        hints: [
                            {
                                "en": "pay extra",
                                "vi": "trả thêm tiền",
                                "hintForm": "pay extra",
                                "lemma": "pay extra",
                                "hintVi": "trả thêm tiền",
                                "lemmaVi": "trả thêm tiền"
                            },
                            {
                                "en": "for delivery",
                                "vi": "cho việc giao hàng",
                                "hintForm": "for delivery",
                                "lemma": "for delivery",
                                "hintVi": "cho việc giao hàng",
                                "lemmaVi": "cho việc giao hàng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Is there an extra charge for delivery?" }
                        ],
                        keywords: ["do", "have", "pay", "extra", "delivery"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi thực tế dùng suốt khi đặt đồ ăn online, mua nội thất hoặc gửi hành lý.",
                            "grammar_points": [
                                "Cụm 'pay extra for [thứ gì]' cực kỳ gọn gàng và tự nhiên (không cần dịch dài dòng 'pay more money for').",
                                "Luôn dùng giới từ 'for' sau 'pay / pay extra'."
                            ],
                            "native_alternatives": [
                                { "en": "Does delivery cost extra?", "note_vi": "Cách hỏi siêu ngắn gọn của người bản xứ." }
                            ],
                            "pro_tip": "Bạn có thể lắp cụm 'pay extra for...' cho mọi khoản phụ thu: 'pay extra for luggage', 'pay extra for breakfast'."
                        }
                    },
                    {
                        id: "st5_02_15",
                        context: "Tình huống 15/15 • Đặt câu hỏi ngược thông minh trong buổi phỏng vấn",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "interview",
                        tense: "present",
                        form: "question",
                        explanation: "Đặt câu hỏi Wh- với 'have to': 'What skills do I have to learn for...?' để thể hiện tinh thần cầu tiến.",
                        vi: "Mình cần phải học những kỹ năng nào cho công việc này?",
                        sampleCasual: "What skills do I have to learn for this job?",
                        sampleFormal: "What skills will I need to learn for this position?",
                        ipa: "/wɒt skɪlz duː aɪ hæv tə lɜːrn fər ðɪs dʒɒb/",
                        grammarHint: "Đưa cụm hỏi 'What skills' lên đầu, sau đó đảo 'do I have to learn' + 'for this job?'.",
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
                                "en": "learn",
                                "vi": "học hỏi",
                                "hintForm": "learn",
                                "lemma": "learn",
                                "hintVi": "học hỏi",
                                "lemmaVi": "học hỏi"
                            },
                            {
                                "en": "for this job",
                                "vi": "cho công việc này",
                                "hintForm": "for this job",
                                "lemma": "for this job",
                                "hintVi": "cho công việc này",
                                "lemmaVi": "cho công việc này"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "What skills do I need to develop for this role?" }
                        ],
                        keywords: ["what", "skills", "have", "learn", "job"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi cực kỳ ấn tượng ở cuối buổi phỏng vấn khi nhà tuyển dụng hỏi bạn có câu hỏi nào không.",
                            "grammar_points": [
                                "Trật tự câu hỏi Wh- với 'have to': 'Wh- (+ danh từ) + do/does + S + have to + V nguyên mẫu?'.",
                                "'skills' ở dạng số nhiều để hỏi tổng thể các kỹ năng cần thiết."
                            ],
                            "native_alternatives": [
                                { "en": "What are the key skills I'll need to succeed in this role?", "note_vi": "Phiên bản nâng cấp rất chuyên nghiệp cho buổi phỏng vấn." }
                            ],
                            "pro_tip": "Chủ động hỏi về kỹ năng cần trau dồi giúp nhà tuyển dụng thấy rõ thái độ sẵn sàng học hỏi của bạn."
                        }
                    }
                ]
            },
            // =========================================================================
            // TRẠM 3: ĐƯA RA & XIN LỜI KHUYÊN (SHOULD / SHOULDN'T, WHY DON'T YOU...?)
            // =========================================================================
            {
                id: "struct_should_advice_why_dont_you",
                number: 27,
                stageId: "stage_5",
                stage: "Chặng 5: Khả năng, Nghĩa vụ & Lời khuyên",
                orderInStage: 3,
                level: "A2",
                topics: ["daily", "office", "food_shop", "travel", "interview"],
                title: "Đưa ra & Xin lời khuyên (Should / Shouldn't, Why don't you...?)",
                shortName: "Đưa ra & Xin lời khuyên (Should)",
                formula: "(+) S + should + V  |  (-) S + shouldn't + V  |  (?) (Wh-) + should + S + V? / Why don't you + V?",
                description: "Dùng để đưa ra lời khuyên nhẹ nhàng, góp ý điều nên hay không nên làm, xin ý kiến người khác và gợi ý thân thiện.",
                tips: [
                    "Sau 'should / shouldn't' động từ chính LUÔN ở dạng nguyên mẫu không 'to': 'You should drink...' (không nói 'should to drink').",
                    "Để lời khuyên mềm mại và tự nhiên hơn, thêm 'I think...' ở đầu câu ('I think you should...') hoặc dùng câu hỏi gợi ý 'Why don't you + V nguyên mẫu?'.",
                    "Lưu ý phát âm: chữ 'l' trong 'should' (/ʃʊd/) và 'shouldn't' (/ˈʃʊdnt/) hoàn toàn CÂM."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st5_03_01",
                        context: "Tình huống 1/15 • Khuyên bạn giữ thói quen tốt cho sức khỏe",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A1",
                        topic: "daily",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'You should + V nguyên mẫu' để đưa ra lời khuyên trực tiếp, thân thiện.",
                        vi: "Bạn nên uống nhiều nước hơn mỗi ngày.",
                        sampleCasual: "You should drink more water every day.",
                        sampleFormal: "You should drink more water every day.",
                        ipa: "/juː ʃʊd drɪŋk mɔːr ˈwɔːtər ˈevri deɪ/",
                        grammarHint: "Sau 'should' dùng thẳng động từ nguyên mẫu 'drink' (không thêm 'to') + 'more water every day'.",
                        hints: [
                            {
                                "en": "drink more water",
                                "vi": "uống nhiều nước hơn",
                                "hintForm": "drink more water",
                                "lemma": "drink more water",
                                "hintVi": "uống nhiều nước hơn",
                                "lemmaVi": "uống nhiều nước hơn"
                            },
                            {
                                "en": "every day",
                                "vi": "mỗi ngày",
                                "hintForm": "every day",
                                "lemma": "every day",
                                "hintVi": "mỗi ngày",
                                "lemmaVi": "mỗi ngày"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "You should drink more water each day." }
                        ],
                        keywords: ["should", "drink", "more", "water", "every", "day"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu cơ bản và chuẩn xác nhất để bắt đầu làm quen với cấu trúc đưa lời khuyên 'should'.",
                            "grammar_points": [
                                "'should' là động từ khuyết thiếu nên giữ nguyên cho mọi chủ ngữ và đi trực tiếp với V nguyên mẫu.",
                                "'water' là danh từ không đếm được, đi trực tiếp sau 'more' ('more water')."
                            ],
                            "native_alternatives": [
                                { "en": "Try to drink more water every day.", "note_vi": "Dùng 'Try to...' khiến lời khuyên nghe cực kỳ nhẹ nhàng." }
                            ],
                            "pro_tip": "Nhớ chữ 'l' trong 'should' hoàn toàn câm — đọc gọn /ʃʊd/ (như 'sút' nhẹ, không đọc 'sâu-đờ')."
                        }
                    },
                    {
                        id: "st5_03_02",
                        context: "Tình huống 2/15 • Quan tâm khi thấy bạn bè hoặc đồng nghiệp thấm mệt",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A1",
                        topic: "daily",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Ghép nhận xét tình huống hiện tại ('You look tired') với lời khuyên bằng ', so you should...'.",
                        vi: "Bạn trông mệt lắm, nên tối nay bạn nên đi ngủ sớm đi.",
                        sampleCasual: "You look tired, so you should go to bed early tonight.",
                        sampleFormal: "You look tired, so you should go to bed early tonight.",
                        ipa: "/juː lʊk ˈtaɪərd soʊ juː ʃʊd ɡoʊ tə bed ˈɜːrli təˈnaɪt/",
                        grammarHint: "Dùng 'You look tired' (không thêm 'to be' trước 'look') + ', so you should go to bed early tonight'.",
                        hints: [
                            {
                                "en": "look tired",
                                "vi": "trông mệt mỏi",
                                "hintForm": "look tired",
                                "lemma": "look tired",
                                "hintVi": "trông mệt mỏi",
                                "lemmaVi": "trông mệt mỏi"
                            },
                            {
                                "en": "go to bed early",
                                "vi": "đi ngủ sớm",
                                "hintForm": "go to bed early",
                                "lemma": "go to bed early",
                                "hintVi": "đi ngủ sớm",
                                "lemmaVi": "đi ngủ sớm"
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
                            { label: "Tự nhiên khác", en: "You look tired, so you should get some sleep early tonight." }
                        ],
                        keywords: ["look", "tired", "should", "bed", "early", "tonight"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi han ấm áp và rất tự nhiên khi thấy người thân hoặc đồng nghiệp làm việc quá sức.",
                            "grammar_points": [
                                "Động từ tri giác 'look' đi trực tiếp với tính từ ('look tired', 'look happy').",
                                "Cụm cố định: 'go to bed' (đi ngủ) không dùng mạo từ 'the' trước 'bed'."
                            ],
                            "native_alternatives": [
                                { "en": "You look exhausted — you should get an early night.", "note_vi": "'get an early night' là cách nói bản xứ rất hay cho 'đi ngủ sớm'." }
                            ],
                            "pro_tip": "Tránh nhầm giữa 'go to bed' (lên giường đi ngủ) và 'go to the bed' (đi tới chỗ cái giường)."
                        }
                    },
                    {
                        id: "st5_03_03",
                        context: "Tình huống 3/15 • Nhắc người đi cùng chuẩn bị đồ trước khi ra ngoài",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Nêu lời khuyên kèm lý do dự đoán thời tiết bằng 'because it might rain'.",
                        vi: "Bạn nên mang theo một chiếc ô vì hôm nay trời có thể mưa.",
                        sampleCasual: "You should bring an umbrella because it might rain today.",
                        sampleFormal: "You should bring an umbrella because it might rain today.",
                        ipa: "/juː ʃʊd brɪŋ ən ʌmˈbrelə bɪˈkɒz ɪt maɪt reɪn təˈdeɪ/",
                        grammarHint: "Dùng 'an umbrella' (vì bắt đầu bằng nguyên âm /ʌ/) và 'it might rain today' (dùng chủ ngữ giả 'it' cho thời tiết).",
                        hints: [
                            {
                                "en": "bring an umbrella",
                                "vi": "mang theo một chiếc ô",
                                "hintForm": "bring an umbrella",
                                "lemma": "bring an umbrella",
                                "hintVi": "mang theo một chiếc ô",
                                "lemmaVi": "mang theo một chiếc ô"
                            },
                            {
                                "en": "might rain",
                                "vi": "có thể mưa",
                                "hintForm": "might rain",
                                "lemma": "might rain",
                                "hintVi": "có thể mưa",
                                "lemmaVi": "có thể mưa"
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
                            { label: "Tự nhiên khác", en: "You should take an umbrella because it might rain today." }
                        ],
                        keywords: ["should", "bring", "umbrella", "might", "rain", "today"],
                        aiExplanation: {
                            "context_summary": "Câu dặn dò hằng ngày cực kỳ hữu ích trước khi ra đường hoặc đi tham quan du lịch.",
                            "grammar_points": [
                                "'umbrella' bắt đầu bằng âm nguyên âm /ʌ/ (/ʌmˈbrelə/) nên bắt buộc dùng 'an umbrella'.",
                                "'might + V nguyên mẫu' diễn tả khả năng có thể xảy ra nhưng chưa chắc chắn 100%."
                            ],
                            "native_alternatives": [
                                { "en": "You'd better take an umbrella just in case it rains.", "note_vi": "'just in case' = phòng trường hợp, nghe rất tự nhiên." }
                            ],
                            "pro_tip": "Phân biệt: 'an umbrella' (/ʌmˈbrelə/, âm nguyên âm) nhưng 'a uniform' (/ˈjuːnɪfɔːrm/, âm phụ âm /j/)."
                        }
                    },
                    {
                        id: "st5_03_04",
                        context: "Tình huống 4/15 • Nhắc đồng nghiệp rà soát kỹ số liệu công việc",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'We should double-check...' kèm 'before + V-ing' trong bối cảnh văn phòng.",
                        vi: "Chúng mình nên kiểm tra lại các con số trước khi gửi email.",
                        sampleCasual: "We should double-check the numbers before sending the email.",
                        sampleFormal: "We should double-check the figures before sending the email.",
                        ipa: "/wiː ʃʊd ˌdʌbl ˈtʃek ðə ˈnʌmbərz bɪˈfɔːr ˈsendɪŋ ði ˈiːmeɪl/",
                        grammarHint: "Dùng động từ 'double-check' (kiểm tra kỹ lại) và nhớ sau giới từ 'before' dùng V-ing ('before sending the email').",
                        hints: [
                            {
                                "en": "double-check",
                                "vi": "kiểm tra lại lần nữa",
                                "hintForm": "double-check",
                                "lemma": "double-check",
                                "hintVi": "kiểm tra lại lần nữa",
                                "lemmaVi": "kiểm tra lại lần nữa"
                            },
                            {
                                "en": "numbers",
                                "vi": "các con số",
                                "hintForm": "numbers",
                                "lemma": "number",
                                "hintVi": "các con số",
                                "lemmaVi": "số, con số"
                            },
                            {
                                "en": "sending the email",
                                "vi": "gửi email",
                                "hintForm": "sending the email",
                                "lemma": "sending the email",
                                "hintVi": "gửi email",
                                "lemmaVi": "gửi email"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "We should check the numbers again before sending the email." }
                        ],
                        keywords: ["should", "double-check", "numbers", "before", "sending", "email"],
                        aiExplanation: {
                            "context_summary": "Câu giao tiếp công sở chuyên nghiệp, thể hiện sự cẩn thận mà không mang sắc thái ra lệnh.",
                            "grammar_points": [
                                "Sau giới từ chỉ thời gian 'before / after' nếu không có chủ ngữ mới thì dùng V-ing: 'before sending'.",
                                "Dùng chủ ngữ 'We should...' thay vì 'You should...' giúp câu góp ý ở nơi làm việc mềm mỏng và mang tính đồng đội hơn."
                            ],
                            "native_alternatives": [
                                { "en": "Let's double-check the numbers before we hit send.", "note_vi": "'hit send' = bấm nút gửi, cụm công sở hiện đại cực hay." }
                            ],
                            "pro_tip": "'double-check' có nghĩa gọn và sắc hơn 'check again' — nên dùng thường xuyên khi làm việc với số liệu hay file khách hàng."
                        }
                    },
                    {
                        id: "st5_03_05",
                        context: "Tình huống 5/15 • Gợi ý món ngon khi đi ăn cùng bạn bè",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A1",
                        topic: "food_shop",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'You should try...' để giới thiệu món ăn hoặc trải nghiệm đáng thử.",
                        vi: "Bạn nên thử món cá nướng ở nhà hàng này.",
                        sampleCasual: "You should try the grilled fish at this restaurant.",
                        sampleFormal: "You should try the grilled fish at this restaurant.",
                        ipa: "/juː ʃʊd traɪ ðə ɡrɪld fɪʃ æt ðɪs ˈrestrɒnt/",
                        grammarHint: "Dùng 'You should try' + món cụ thể của quán 'the grilled fish' + 'at this restaurant'.",
                        hints: [
                            {
                                "en": "try",
                                "vi": "thử (món ăn)",
                                "hintForm": "try",
                                "lemma": "try",
                                "hintVi": "thử (món ăn)",
                                "lemmaVi": "thử (món ăn)"
                            },
                            {
                                "en": "grilled fish",
                                "vi": "món cá nướng",
                                "hintForm": "grilled fish",
                                "lemma": "grilled fish",
                                "hintVi": "món cá nướng",
                                "lemmaVi": "món cá nướng"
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
                            { label: "Tự nhiên khác", en: "You should try the grilled fish here." }
                        ],
                        keywords: ["should", "try", "grilled", "fish", "restaurant"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu cửa miệng khi gợi ý món tủ của một quán ăn ngon cho bạn bè hoặc khách nước ngoài.",
                            "grammar_points": [
                                "Khi nói về một món cụ thể trong thực đơn của quán, dùng mạo từ 'the': 'the grilled fish'.",
                                "Phân biệt: thử đồ ăn dùng 'try' (không có 'on'); mặc thử quần áo mới dùng 'try on'."
                            ],
                            "native_alternatives": [
                                { "en": "You've got to try the grilled fish at this place — it's amazing.", "note_vi": "Cách gợi ý hào hứng khi món đó thực sự rất ngon." }
                            ],
                            "pro_tip": "Phát âm 'grilled' chỉ có 1 âm tiết /ɡrɪld/ (không đọc 'gờ-rin-đờ')."
                        }
                    },
                    {
                        id: "st5_03_06",
                        context: "Tình huống 6/15 • Khuyên bạn tránh thói quen gây mất ngủ",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A1",
                        topic: "daily",
                        tense: "present",
                        form: "negative",
                        explanation: "Dùng 'You shouldn't + V nguyên mẫu' để khuyên ai đó không nên làm điều có hại.",
                        vi: "Bạn không nên uống cà phê quá muộn vào buổi tối.",
                        sampleCasual: "You shouldn't drink coffee too late in the evening.",
                        sampleFormal: "You should not drink coffee too late in the evening.",
                        ipa: "/juː ˈʃʊdnt drɪŋk ˈkɒfi tuː leɪt ɪn ði ˈiːvnɪŋ/",
                        grammarHint: "Dùng 'shouldn't drink coffee' + 'too late in the evening' (buổi tối dùng giới từ 'in the').",
                        hints: [
                            {
                                "en": "drink coffee",
                                "vi": "uống cà phê",
                                "hintForm": "drink coffee",
                                "lemma": "drink coffee",
                                "hintVi": "uống cà phê",
                                "lemmaVi": "uống cà phê"
                            },
                            {
                                "en": "too late",
                                "vi": "quá muộn",
                                "hintForm": "too late",
                                "lemma": "too late",
                                "hintVi": "quá muộn",
                                "lemmaVi": "quá muộn"
                            },
                            {
                                "en": "in the evening",
                                "vi": "vào buổi tối",
                                "hintForm": "in the evening",
                                "lemma": "in the evening",
                                "hintVi": "vào buổi tối",
                                "lemmaVi": "vào buổi tối"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "You shouldn't have coffee too late in the evening." }
                        ],
                        keywords: ["shouldn't", "drink", "coffee", "late", "evening"],
                        aiExplanation: {
                            "context_summary": "Câu khuyên quen thuộc trong đời sống hằng ngày khi nhắc về giấc ngủ và sức khỏe.",
                            "grammar_points": [
                                "'shouldn't' là viết tắt của 'should not', theo sau luôn là V nguyên mẫu ('shouldn't drink').",
                                "Cụm cố định chỉ buổi trong ngày: 'in the morning / afternoon / evening', riêng đêm là 'at night'."
                            ],
                            "native_alternatives": [
                                { "en": "It's best not to drink coffee late in the evening.", "note_vi": "Cách khuyên nhẹ nhàng, khách quan hơn." }
                            ],
                            "pro_tip": "Đừng nhầm 'late' (muộn) với 'lately' (gần đây) — 'quá muộn' phải là 'too late'."
                        }
                    },
                    {
                        id: "st5_03_07",
                        context: "Tình huống 7/15 • Nhắc người thân giữ sức khỏe dù lịch trình dày",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "negative",
                        explanation: "Dùng 'shouldn't skip breakfast' kết hợp mệnh đề 'even when you're busy'.",
                        vi: "Bạn không nên bỏ bữa sáng ngay cả khi đang bận.",
                        sampleCasual: "You shouldn't skip breakfast even when you're busy.",
                        sampleFormal: "You should not skip breakfast even when you are busy.",
                        ipa: "/juː ˈʃʊdnt skɪp ˈbrekfəst ˈiːvn wen jʊr ˈbɪzi/",
                        grammarHint: "Bỏ bữa dùng cụm chuẩn 'skip breakfast' (không dùng 'the') + 'even when you're busy' (ngay cả khi bạn bận).",
                        hints: [
                            {
                                "en": "skip breakfast",
                                "vi": "bỏ bữa sáng",
                                "hintForm": "skip breakfast",
                                "lemma": "skip breakfast",
                                "hintVi": "bỏ bữa sáng",
                                "lemmaVi": "bỏ bữa sáng"
                            },
                            {
                                "en": "busy",
                                "vi": "bận rộn",
                                "hintForm": "busy",
                                "lemma": "busy",
                                "hintVi": "bận rộn",
                                "lemmaVi": "bận rộn"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "You shouldn't skip breakfast even if you're busy." }
                        ],
                        keywords: ["shouldn't", "skip", "breakfast", "even", "busy"],
                        aiExplanation: {
                            "context_summary": "Câu quan tâm rất đời thực dành cho dân văn phòng hoặc học sinh hay vội đi làm, đi học sớm.",
                            "grammar_points": [
                                "Động từ 'skip' rất tự nhiên cho các nghĩa bỏ bữa ('skip breakfast/lunch') hoặc bỏ qua bài/bước ('skip a step').",
                                "Không dùng mạo từ trước tên các bữa ăn hằng ngày ('have breakfast', 'skip breakfast')."
                            ],
                            "native_alternatives": [
                                { "en": "Try not to skip breakfast, no matter how busy you are.", "note_vi": "Cách nói giàu cảm xúc và tự nhiên hơn." }
                            ],
                            "pro_tip": "Chú ý phát âm 'breakfast': /ˈbrekfəst/ (đọc 'bréc-phợt', không đọc 'brếch-phát')."
                        }
                    },
                    {
                        id: "st5_03_08",
                        context: "Tình huống 8/15 • Tự nhắc bản thân kiểm soát chi tiêu khi mua sắm",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "food_shop",
                        tense: "present",
                        form: "negative",
                        explanation: "Dùng 'I shouldn't spend too much money on...' để tự nhắc nhở về thói quen chi tiêu.",
                        vi: "Mình không nên tiêu quá nhiều tiền vào những thứ không cần thiết.",
                        sampleCasual: "I shouldn't spend too much money on unnecessary things.",
                        sampleFormal: "I should not spend too much money on unnecessary items.",
                        ipa: "/aɪ ˈʃʊdnt spend tuː mʌtʃ ˈmʌni ɒn ʌnˈnesəseri θɪŋz/",
                        grammarHint: "Dùng cấu trúc 'spend money on [thứ gì]' và 'too much money' (vì 'money' không đếm được).",
                        hints: [
                            {
                                "en": "spend",
                                "vi": "chi tiêu, tiêu tiền",
                                "hintForm": "spend",
                                "lemma": "spend",
                                "hintVi": "chi tiêu, tiêu tiền",
                                "lemmaVi": "chi tiêu, tiêu tiền"
                            },
                            {
                                "en": "too much money",
                                "vi": "quá nhiều tiền",
                                "hintForm": "too much money",
                                "lemma": "too much money",
                                "hintVi": "quá nhiều tiền",
                                "lemmaVi": "quá nhiều tiền"
                            },
                            {
                                "en": "unnecessary things",
                                "vi": "những thứ không cần thiết",
                                "hintForm": "unnecessary things",
                                "lemma": "unnecessary things",
                                "hintVi": "những thứ không cần thiết",
                                "lemmaVi": "những thứ không cần thiết"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I shouldn't waste too much money on things I don't need." }
                        ],
                        keywords: ["shouldn't", "spend", "much", "money", "unnecessary", "things"],
                        aiExplanation: {
                            "context_summary": "Câu chia sẻ cực kỳ quen thuộc sau những đợt săn sale hoặc cuối tháng tổng kết chi tiêu.",
                            "grammar_points": [
                                "Cấu trúc cố định: 'spend [tiền/thời gian] on [danh từ]' ('spend money on clothes').",
                                "'money' là danh từ không đếm được -> dùng 'too much money', tuyệt đối không dùng 'too many money'."
                            ],
                            "native_alternatives": [
                                { "en": "I really need to stop spending money on stuff I don't need.", "note_vi": "'stuff' là từ cực kỳ phổ biến trong văn nói thay cho 'things'." }
                            ],
                            "pro_tip": "Phát âm 'unnecessary' nhấn âm 2: /ʌnˈnesəseri/."
                        }
                    },
                    {
                        id: "st5_03_09",
                        context: "Tình huống 9/15 • Góp ý tinh thần cầu thị trong cuộc họp nhóm",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "negative",
                        explanation: "Dùng 'We shouldn't ignore...' kết hợp mệnh đề lý do 'because it helps us improve'.",
                        vi: "Chúng mình không nên phớt lờ phản hồi của khách hàng vì nó giúp ta cải thiện.",
                        sampleCasual: "We shouldn't ignore customer feedback because it helps us improve.",
                        sampleFormal: "We should not ignore customer feedback because it helps us improve.",
                        ipa: "/wiː ˈʃʊdnt ɪɡˈnɔːr ˈkʌstəmər ˈfiːdbæk bɪˈkɒz ɪt helps ʌs ɪmˈpruːv/",
                        grammarHint: "'feedback' là danh từ không đếm được (không thêm '-s') và sau 'helps us' dùng V nguyên mẫu 'improve'.",
                        hints: [
                            {
                                "en": "ignore",
                                "vi": "phớt lờ, làm ngơ",
                                "hintForm": "ignore",
                                "lemma": "ignore",
                                "hintVi": "phớt lờ, làm ngơ",
                                "lemmaVi": "phớt lờ, làm ngơ"
                            },
                            {
                                "en": "customer feedback",
                                "vi": "phản hồi của khách hàng",
                                "hintForm": "customer feedback",
                                "lemma": "customer feedback",
                                "hintVi": "phản hồi của khách hàng",
                                "lemmaVi": "phản hồi của khách hàng"
                            },
                            {
                                "en": "improve",
                                "vi": "cải thiện",
                                "hintForm": "improve",
                                "lemma": "improve",
                                "hintVi": "cải thiện",
                                "lemmaVi": "cải thiện"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "We shouldn't ignore feedback from customers because it helps us improve." }
                        ],
                        keywords: ["shouldn't", "ignore", "customer", "feedback", "helps", "improve"],
                        aiExplanation: {
                            "context_summary": "Câu góp ý mang tính xây dựng cao trong các buổi họp sản phẩm hoặc chăm sóc khách hàng.",
                            "grammar_points": [
                                "'feedback' là danh từ không đếm được trong tiếng Anh -> không bao giờ viết 'feedbacks' hay 'a feedback'.",
                                "Cấu trúc 'help + tân ngữ + V nguyên mẫu': 'helps us improve'."
                            ],
                            "native_alternatives": [
                                { "en": "We should always take customer feedback seriously to keep improving.", "note_vi": "Cách diễn đạt tích cực hơn theo chiều khẳng định." }
                            ],
                            "pro_tip": "Muốn đếm từng góp ý cụ thể, hãy nói 'a piece of feedback' hoặc 'some feedback'."
                        }
                    },
                    {
                        id: "st5_03_10",
                        context: "Tình huống 10/15 • Hỏi ý kiến bạn đồng hành trước khi chốt vé du lịch",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "question",
                        explanation: "Đặt câu hỏi Yes/No xin lời khuyên bằng cách đảo 'Should' lên đầu câu: 'Should I + V?'.",
                        vi: "Mình có nên đặt vé máy bay ngay bây giờ không?",
                        sampleCasual: "Should I book the flight tickets right now?",
                        sampleFormal: "Should I book the flight tickets right now?",
                        ipa: "/ʃʊd aɪ bʊk ðə flaɪt ˈtɪkɪts raɪt naʊ/",
                        grammarHint: "Đảo 'Should' lên trước chủ ngữ 'I' (không mượn 'Do') + 'book the flight tickets right now?'.",
                        hints: [
                            {
                                "en": "book",
                                "vi": "đặt trước (vé, phòng)",
                                "hintForm": "book",
                                "lemma": "book",
                                "hintVi": "đặt trước (vé, phòng)",
                                "lemmaVi": "đặt trước (vé, phòng)"
                            },
                            {
                                "en": "flight tickets",
                                "vi": "vé máy bay",
                                "hintForm": "flight tickets",
                                "lemma": "flight tickets",
                                "hintVi": "vé máy bay",
                                "lemmaVi": "vé máy bay"
                            },
                            {
                                "en": "right now",
                                "vi": "ngay bây giờ",
                                "hintForm": "right now",
                                "lemma": "right now",
                                "hintVi": "ngay bây giờ",
                                "lemmaVi": "ngay bây giờ"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Should I book the plane tickets now?" }
                        ],
                        keywords: ["should", "book", "flight", "tickets", "right", "now"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu hỏi xin ý kiến cực kỳ phổ biến khi bạn đang phân vân quyết định trong chuyến đi.",
                            "grammar_points": [
                                "Câu hỏi với 'should' chỉ cần đảo 'Should' lên đầu câu ('Should I...?', 'Should we...?'), tuyệt đối không dùng 'Do I should...?'.",
                                "Trả lời ngắn: 'Yes, you should.' / 'No, you shouldn't.'."
                            ],
                            "native_alternatives": [
                                { "en": "Do you think I should book the flights now?", "note_vi": "Thêm 'Do you think...' làm câu hỏi nghe tự nhiên và thân mật hơn." }
                            ],
                            "pro_tip": "Trong tiếng Anh du lịch, người ta hay nói ngắn gọn 'book the flights' thay cho 'book the flight tickets'."
                        }
                    },
                    {
                        id: "st5_03_11",
                        context: "Tình huống 11/15 • Hỏi lời khuyên chọn trang phục đi tiệc",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "question",
                        explanation: "Đặt câu hỏi Wh- xin lời khuyên theo khung 'What should I + V nguyên mẫu?'.",
                        vi: "Mình nên mặc gì đến bữa tiệc sinh nhật của cô ấy?",
                        sampleCasual: "What should I wear to her birthday party?",
                        sampleFormal: "What should I wear to her birthday party?",
                        ipa: "/wɒt ʃʊd aɪ wer tə hɜːr ˈbɜːrθdeɪ ˈpɑːrti/",
                        grammarHint: "Khung chuẩn: 'What should I wear' + giới từ 'to' trước sự kiện ('to her birthday party?').",
                        hints: [
                            {
                                "en": "wear",
                                "vi": "mặc (quần áo)",
                                "hintForm": "wear",
                                "lemma": "wear",
                                "hintVi": "mặc (quần áo)",
                                "lemmaVi": "mặc (quần áo)"
                            },
                            {
                                "en": "birthday party",
                                "vi": "bữa tiệc sinh nhật",
                                "hintForm": "birthday party",
                                "lemma": "birthday party",
                                "hintVi": "bữa tiệc sinh nhật",
                                "lemmaVi": "bữa tiệc sinh nhật"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "What should I wear for her birthday party?" }
                        ],
                        keywords: ["what", "should", "wear", "birthday", "party"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi cửa miệng siêu thực tế mỗi khi chuẩn bị đi tiệc, đi đám cưới hoặc gặp gỡ quan trọng.",
                            "grammar_points": [
                                "Cấu trúc cố định: 'wear something to [một sự kiện]' ('wear to the party', 'wear to the wedding').",
                                "Đưa từ để hỏi 'What' lên đầu, sau đó đảo 'should' trước chủ ngữ 'I'."
                            ],
                            "native_alternatives": [
                                { "en": "Any idea what I should wear to her birthday party?", "note_vi": "Cách hỏi cực kỳ thân mật giữa bạn bè." }
                            ],
                            "pro_tip": "Bạn có thể lắp nhanh khung 'What should I...?' cho trăm tình huống: 'What should I do?', 'What should I bring?', 'What should I buy?'."
                        }
                    },
                    {
                        id: "st5_03_12",
                        context: "Tình huống 12/15 • Xin kinh nghiệm từ anh chị đi trước khi tìm việc",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "interview",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'What should I prepare before...?' để hỏi lời khuyên chuẩn bị cho buổi phỏng vấn.",
                        vi: "Mình nên chuẩn bị gì trước một buổi phỏng vấn xin việc?",
                        sampleCasual: "What should I prepare before a job interview?",
                        sampleFormal: "What should I prepare before a job interview?",
                        ipa: "/wɒt ʃʊd aɪ prɪˈper bɪˈfɔːr ə dʒɒb ˈɪntərvjuː/",
                        grammarHint: "Dùng 'What should I prepare' + 'before a job interview?' (nhớ mạo từ 'a' trước 'job interview').",
                        hints: [
                            {
                                "en": "prepare",
                                "vi": "chuẩn bị",
                                "hintForm": "prepare",
                                "lemma": "prepare",
                                "hintVi": "chuẩn bị",
                                "lemmaVi": "chuẩn bị"
                            },
                            {
                                "en": "job interview",
                                "vi": "buổi phỏng vấn xin việc",
                                "hintForm": "job interview",
                                "lemma": "job interview",
                                "hintVi": "buổi phỏng vấn xin việc",
                                "lemmaVi": "buổi phỏng vấn xin việc"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "What should I prepare for a job interview?" }
                        ],
                        keywords: ["what", "should", "prepare", "before", "job", "interview"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi xin lời khuyên thiết thực khi bạn chuẩn bị ứng tuyển công việc mới.",
                            "grammar_points": [
                                "'job interview' là danh từ đếm được số ít -> cần có mạo từ 'a' ('a job interview') hoặc từ sở hữu ('my job interview').",
                                "'prepare' dùng trực tiếp với tân ngữ ('prepare what') và nối thời gian bằng 'before'."
                            ],
                            "native_alternatives": [
                                { "en": "How should I prepare for my upcoming job interview?", "note_vi": "Đổi sang 'How should I...' để hỏi về cách thức chuẩn bị." }
                            ],
                            "pro_tip": "Phát âm 'prepare' nhấn âm 2: /prɪˈper/ (không đọc 'pri-pe')."
                        }
                    },
                    {
                        id: "st5_03_13",
                        context: "Tình huống 13/15 • Gợi ý bạn nghỉ ngơi khi ngồi máy tính quá lâu",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng cấu trúc gợi ý thân thiện 'Why don't you + V nguyên mẫu?' thay cho 'You should...'.",
                        vi: "Sao bạn không nghỉ giải lao một lát và cho mắt nghỉ ngơi nhỉ?",
                        sampleCasual: "Why don't you take a short break and rest your eyes?",
                        sampleFormal: "Why don't you take a short break and rest your eyes?",
                        ipa: "/waɪ doʊnt juː teɪk ə ʃɔːrt breɪk ənd rest jʊr aɪz/",
                        grammarHint: "Mở câu bằng 'Why don't you' + hai động từ nguyên mẫu nối bằng 'and': 'take a short break' và 'rest your eyes?'.",
                        hints: [
                            {
                                "en": "take a short break",
                                "vi": "nghỉ giải lao một lát",
                                "hintForm": "take a short break",
                                "lemma": "take a short break",
                                "hintVi": "nghỉ giải lao một lát",
                                "lemmaVi": "nghỉ giải lao một lát"
                            },
                            {
                                "en": "rest your eyes",
                                "vi": "cho mắt nghỉ ngơi",
                                "hintForm": "rest your eyes",
                                "lemma": "rest your eyes",
                                "hintVi": "cho mắt nghỉ ngơi",
                                "lemmaVi": "cho mắt nghỉ ngơi"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Why don't you take a quick break and rest your eyes?" }
                        ],
                        keywords: ["why", "don't", "take", "short", "break", "rest", "eyes"],
                        aiExplanation: {
                            "context_summary": "Cách đưa lời khuyên cực kỳ thân thiện và tự nhiên của người bản xứ — nghe không hề giống đang chỉ dạy.",
                            "grammar_points": [
                                "'Why don't you + V nguyên mẫu?' có hình thức câu hỏi nhưng mang chức năng GỢI Ý / KHUYÊN NHỦ ('Sao bạn không thử... nhỉ?').",
                                "Cụm cố định: 'take a break' / 'take a short break' (nghỉ giải lao)."
                            ],
                            "native_alternatives": [
                                { "en": "How about taking a quick break to rest your eyes?", "note_vi": "Biến thể tương đương dùng 'How about + V-ing?' sẽ học sâu ở Trạm 5.4." }
                            ],
                            "pro_tip": "Khi nói 'Why don't you...' nhớ giữ ngữ điệu ấm áp, thoải mái để người nghe cảm nhận rõ thiện ý gợi ý."
                        }
                    },
                    {
                        id: "st5_03_14",
                        context: "Tình huống 14/15 • Gợi ý đồng nghiệp trao đổi trực tiếp khi thiếu thông tin",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'Why don't you ask [ai] for [thứ gì]?' để gợi ý hướng giải quyết nhanh trong công việc.",
                        vi: "Sao bạn không hỏi quản lý của bạn để biết thêm chi tiết nhỉ?",
                        sampleCasual: "Why don't you ask your manager for more details?",
                        sampleFormal: "Why don't you ask your manager for more details?",
                        ipa: "/waɪ doʊnt juː æsk jʊr ˈmænɪdʒər fər mɔːr ˈdiːteɪlz/",
                        grammarHint: "Dùng cấu trúc 'ask [ai đó] for [cái gì]': 'Why don't you ask your manager for more details?'.",
                        hints: [
                            {
                                "en": "ask your manager",
                                "vi": "hỏi quản lý của bạn",
                                "hintForm": "ask your manager",
                                "lemma": "ask your manager",
                                "hintVi": "hỏi quản lý của bạn",
                                "lemmaVi": "hỏi quản lý của bạn"
                            },
                            {
                                "en": "more details",
                                "vi": "thêm chi tiết",
                                "hintForm": "more details",
                                "lemma": "more details",
                                "hintVi": "thêm chi tiết",
                                "lemmaVi": "thêm chi tiết"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Why don't you ask your manager for more information?" }
                        ],
                        keywords: ["why", "don't", "ask", "manager", "more", "details"],
                        aiExplanation: {
                            "context_summary": "Câu gợi ý chuyên nghiệp, khéo léo giúp đồng nghiệp gỡ vướng công việc rất nhanh.",
                            "grammar_points": [
                                "Hỏi xin thứ gì từ ai luôn dùng 'ask [someone] for [something]' ('ask your manager for more details').",
                                "'details' ở dạng số nhiều khi nói 'thêm các chi tiết'."
                            ],
                            "native_alternatives": [
                                { "en": "Why don't you check in with your manager for more details?", "note_vi": "'check in with' là cụm văn phòng cực tự nhiên: hỏi lại, xác nhận lại với ai." }
                            ],
                            "pro_tip": "Chú ý 'details' đếm được (dùng 'more details'), còn 'information' không đếm được (dùng 'more information', không thêm '-s')."
                        }
                    },
                    {
                        id: "st5_03_15",
                        context: "Tình huống 15/15 • Chia sẻ bí quyết chuẩn bị trước ngày phỏng vấn",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "interview",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Làm mềm lời khuyên bằng 'I think you should + V' kèm cụm 'out loud' (nói thành tiếng).",
                        vi: "Mình nghĩ bạn nên luyện các câu hỏi phỏng vấn phổ biến thành tiếng.",
                        sampleCasual: "I think you should practice common interview questions out loud.",
                        sampleFormal: "I think you should practice common interview questions out loud.",
                        ipa: "/aɪ θɪŋk juː ʃʊd ˈpræktɪs ˈkɒmən ˈɪntərvjuː ˈkwestʃənz aʊt laʊd/",
                        grammarHint: "Mở đầu bằng 'I think you should' + 'practice common interview questions out loud' (không thêm 'to' sau 'should').",
                        hints: [
                            {
                                "en": "practice",
                                "vi": "luyện tập",
                                "hintForm": "practice",
                                "lemma": "practice",
                                "hintVi": "luyện tập",
                                "lemmaVi": "luyện tập"
                            },
                            {
                                "en": "common interview questions",
                                "vi": "các câu hỏi phỏng vấn phổ biến",
                                "hintForm": "common interview questions",
                                "lemma": "common interview questions",
                                "hintVi": "các câu hỏi phỏng vấn phổ biến",
                                "lemmaVi": "các câu hỏi phỏng vấn phổ biến"
                            },
                            {
                                "en": "out loud",
                                "vi": "thành tiếng, nói to ra",
                                "hintForm": "out loud",
                                "lemma": "out loud",
                                "hintVi": "thành tiếng, nói to ra",
                                "lemmaVi": "thành tiếng, nói to ra"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I think you should practice answering common interview questions out loud." }
                        ],
                        keywords: ["think", "should", "practice", "common", "interview", "questions", "loud"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu 'I think you should...' là cách đưa lời khuyên lịch sự và tinh tế nhất trong giao tiếp thực tế.",
                            "grammar_points": [
                                "Khi muốn khuyên phủ định với 'I think...', người bản xứ thường chuyển phủ định lên đầu: 'I don't think you should...' (tự nhiên hơn 'I think you shouldn't...').",
                                "Cụm trạng từ 'out loud' = nói thành tiếng (rất hay đi với 'read out loud', 'practice out loud')."
                            ],
                            "native_alternatives": [
                                { "en": "If I were you, I'd practice common interview questions out loud.", "note_vi": "Cấu trúc 'If I were you, I'd...' là mức nâng cấp B1 sẽ gặp ở Chặng 8." }
                            ],
                            "pro_tip": "Chú ý chính tả: tiếng Anh-Mỹ viết động từ là 'practice', còn Anh-Anh viết động từ là 'practise' (ứng dụng đang ưu tiên chuẩn Mỹ)."
                        }
                    }
                ]
            },
            // =========================================================================
            // TRẠM 4: ĐƯA RA GỢI Ý & LẬP KẾ HOẠCH (LET'S, HOW ABOUT / WHAT ABOUT, SHALL WE...?)
            // =========================================================================
            {
                id: "struct_suggestions_plans_lets_how_about_shall",
                number: 28,
                stageId: "stage_5",
                stage: "Chặng 5: Khả năng, Nghĩa vụ & Lời khuyên",
                orderInStage: 4,
                level: "A2",
                topics: ["daily", "office", "food_shop", "travel"],
                title: "Đưa ra gợi ý & Lập kế hoạch (Let's, How about / What about, Shall we...?)",
                shortName: "Gợi ý & Lập kế hoạch (Let's / How about)",
                formula: "Let's (not) + V  |  How/What about + V-ing / N?  |  Shall we + V?",
                description: "Dùng để rủ rê bạn bè, đề xuất ý tưởng, bàn kế hoạch đi chơi hoặc chốt lịch làm việc một cách tự nhiên và lịch sự.",
                tips: [
                    "Sau 'Let's' và 'Shall we' dùng động từ nguyên mẫu không 'to'; dạng phủ định rủ đừng làm gì là 'Let's not + V' (không nói 'Don't let's').",
                    "Sau giới từ 'about' trong 'How about / What about' bắt buộc chia động từ ở dạng V-ing ('How about going...', không nói 'How about go...').",
                    "'Shall we...?' mang sắc thái lịch sự, nhẹ nhàng như 'Chúng mình cùng... nhé?', rất hợp khi đi ăn, đi dạo hoặc kết thúc cuộc họp."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st5_04_01",
                        context: "Tình huống 1/15 • Rủ đồng nghiệp đi uống cà phê nghỉ trưa",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A1",
                        topic: "daily",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'Let's + V nguyên mẫu' để đưa ra lời rủ trực tiếp, thân thiện.",
                        vi: "Chúng mình cùng ra ngoài uống cà phê sau bữa trưa nhé.",
                        sampleCasual: "Let's go out for coffee after lunch.",
                        sampleFormal: "Let's go out for coffee after lunch.",
                        ipa: "/lets ɡoʊ aʊt fər ˈkɒfi ˈæftər lʌntʃ/",
                        grammarHint: "Sau 'Let's' dùng V nguyên mẫu 'go out for coffee' + 'after lunch' (không thêm 'the' trước 'lunch').",
                        hints: [
                            {
                                "en": "go out for coffee",
                                "vi": "ra ngoài uống cà phê",
                                "hintForm": "go out for coffee",
                                "lemma": "go out for coffee",
                                "hintVi": "ra ngoài uống cà phê",
                                "lemmaVi": "ra ngoài uống cà phê"
                            },
                            {
                                "en": "after lunch",
                                "vi": "sau bữa trưa",
                                "hintForm": "after lunch",
                                "lemma": "after lunch",
                                "hintVi": "sau bữa trưa",
                                "lemmaVi": "sau bữa trưa"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Let's grab a coffee after lunch." }
                        ],
                        keywords: ["let's", "go", "out", "coffee", "after", "lunch"],
                        aiExplanation: {
                            "context_summary": "Câu rủ cực kỳ quen thuộc giữa bạn bè và đồng nghiệp vào giờ nghỉ trưa.",
                            "grammar_points": [
                                "'Let's' là viết tắt của 'Let us', theo sau luôn là động từ nguyên mẫu không 'to'.",
                                "Cụm tự nhiên: 'go out for coffee' hoặc 'go out for dinner' (không cần mạo từ 'a' trước 'coffee' khi nói chung)."
                            ],
                            "native_alternatives": [
                                { "en": "Let's grab a quick coffee after lunch.", "note_vi": "'grab a coffee' là cách rủ đi uống cà phê rất phổ biến của người bản xứ." }
                            ],
                            "pro_tip": "Cuối câu 'Let's...' dùng dấu chấm (.) chứ không dùng dấu hỏi chấm (?)."
                        }
                    },
                    {
                        id: "st5_04_02",
                        context: "Tình huống 2/15 • Mở màn cuộc họp nhóm ở văn phòng",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A1",
                        topic: "office",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'Let's start...' kết hợp cụm 'on time' (đúng giờ) trong giao tiếp công sở.",
                        vi: "Chúng mình bắt đầu cuộc họp đúng giờ nhé.",
                        sampleCasual: "Let's start the meeting on time.",
                        sampleFormal: "Let's begin the meeting on time.",
                        ipa: "/lets stɑːrt ðə ˈmiːtɪŋ ɒn taɪm/",
                        grammarHint: "Dùng 'Let's start the meeting' + cụm cố định 'on time' (đúng giờ theo lịch hẹn).",
                        hints: [
                            {
                                "en": "start the meeting",
                                "vi": "bắt đầu cuộc họp",
                                "hintForm": "start the meeting",
                                "lemma": "start the meeting",
                                "hintVi": "bắt đầu cuộc họp",
                                "lemmaVi": "bắt đầu cuộc họp"
                            },
                            {
                                "en": "on time",
                                "vi": "đúng giờ",
                                "hintForm": "on time",
                                "lemma": "on time",
                                "hintVi": "đúng giờ",
                                "lemmaVi": "đúng giờ"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Let's begin the meeting on time." }
                        ],
                        keywords: ["let's", "start", "meeting", "on", "time"],
                        aiExplanation: {
                            "context_summary": "Câu mở đầu gọn gàng, chuyên nghiệp khi bạn chủ trì hoặc nhắc cả nhóm vào họp.",
                            "grammar_points": [
                                "Phân biệt chuẩn: 'on time' = đúng giờ hẹn (không trễ); còn 'in time' = kịp lúc trước khi quá muộn.",
                                "Cuộc họp cả nhóm đều biết rõ nên dùng mạo từ xác định 'the meeting'."
                            ],
                            "native_alternatives": [
                                { "en": "Let's get the meeting started on time.", "note_vi": "Cách nói linh hoạt và giàu năng lượng hơn khi mở cuộc họp." }
                            ],
                            "pro_tip": "Nhớ cặp giới từ: 'on time' (đúng lịch) ↔ 'in time' (kịp lúc, suýt muộn)."
                        }
                    },
                    {
                        id: "st5_04_03",
                        context: "Tình huống 3/15 • Chọn phương tiện di chuyển khi đi du lịch",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'Let's take a taxi to...' kèm mục đích 'to save time'.",
                        vi: "Chúng mình bắt taxi ra nhà ga để tiết kiệm thời gian nhé.",
                        sampleCasual: "Let's take a taxi to the station to save time.",
                        sampleFormal: "Let's take a taxi to the station in order to save time.",
                        ipa: "/lets teɪk ə ˈtæksi tə ðə ˈsteɪʃn tə seɪv taɪm/",
                        grammarHint: "Đi taxi dùng 'take a taxi to the station' + cụm chỉ mục đích 'to save time' (để tiết kiệm thời gian).",
                        hints: [
                            {
                                "en": "take a taxi",
                                "vi": "bắt taxi, đi taxi",
                                "hintForm": "take a taxi",
                                "lemma": "take a taxi",
                                "hintVi": "bắt taxi, đi taxi",
                                "lemmaVi": "bắt taxi, đi taxi"
                            },
                            {
                                "en": "station",
                                "vi": "nhà ga",
                                "hintForm": "station",
                                "lemma": "station",
                                "hintVi": "nhà ga",
                                "lemmaVi": "nhà ga"
                            },
                            {
                                "en": "save time",
                                "vi": "tiết kiệm thời gian",
                                "hintForm": "save time",
                                "lemma": "save time",
                                "hintVi": "tiết kiệm thời gian",
                                "lemmaVi": "tiết kiệm thời gian"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Let's catch a taxi to the station to save time." }
                        ],
                        keywords: ["let's", "take", "taxi", "station", "save", "time"],
                        aiExplanation: {
                            "context_summary": "Câu gợi ý thực tế khi lịch trình di chuyển hơi gấp lúc đi du lịch hay công tác.",
                            "grammar_points": [
                                "Cụm động từ chuẩn cho phương tiện công cộng: 'take a taxi / bus / train'.",
                                "Dùng 'to + V nguyên mẫu' ('to save time') để diễn tả mục đích ('để làm gì')."
                            ],
                            "native_alternatives": [
                                { "en": "Let's grab a cab to the station to save some time.", "note_vi": "Trong tiếng Anh-Mỹ, 'grab a cab' cực kỳ tự nhiên trong văn nói." }
                            ],
                            "pro_tip": "Tránh lỗi dịch từng chữ từ tiếng Việt là 'for save time' — chỉ mục đích trước động từ luôn dùng 'to + V'."
                        }
                    },
                    {
                        id: "st5_04_04",
                        context: "Tình huống 4/15 • Bàn nhau gọi món tại nhà hàng",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "food_shop",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Nối hai động từ nguyên mẫu sau 'Let's' bằng 'and' khi bàn chọn món ăn.",
                        vi: "Chúng mình ăn chung một cái pizza và gọi thêm một đĩa salad tươi nhé.",
                        sampleCasual: "Let's share a pizza and order a fresh salad.",
                        sampleFormal: "Let's share a pizza and order a fresh salad.",
                        ipa: "/lets ʃer ə ˈpiːtsə ənd ˈɔːrdər ə freʃ ˈsæləd/",
                        grammarHint: "Nối hai hành động sau 'Let's' bằng 'and': 'share a pizza' và 'order a fresh salad'.",
                        hints: [
                            {
                                "en": "share a pizza",
                                "vi": "ăn chung một cái pizza",
                                "hintForm": "share a pizza",
                                "lemma": "share a pizza",
                                "hintVi": "ăn chung một cái pizza",
                                "lemmaVi": "ăn chung một cái pizza"
                            },
                            {
                                "en": "order",
                                "vi": "gọi món",
                                "hintForm": "order",
                                "lemma": "order",
                                "hintVi": "gọi món",
                                "lemmaVi": "gọi món"
                            },
                            {
                                "en": "fresh salad",
                                "vi": "đĩa salad tươi",
                                "hintForm": "fresh salad",
                                "lemma": "fresh salad",
                                "hintVi": "đĩa salad tươi",
                                "lemmaVi": "đĩa salad tươi"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Let's split a pizza and order a fresh salad." }
                        ],
                        keywords: ["let's", "share", "pizza", "order", "fresh", "salad"],
                        aiExplanation: {
                            "context_summary": "Câu trao đổi tự nhiên khi đi ăn nhóm và muốn gọi nhiều món ăn chung.",
                            "grammar_points": [
                                "Chỉ cần đặt 'Let's' một lần ở đầu câu cho cả hai động từ 'share' và 'order'.",
                                "Khi gọi theo suất/đĩa/cái tại quán ăn, dùng mạo từ 'a': 'a pizza', 'a fresh salad'."
                            ],
                            "native_alternatives": [
                                { "en": "Let's split a pizza and get a salad on the side.", "note_vi": "'split a pizza' = chia đôi cái pizza; 'on the side' = gọi ăn kèm." }
                            ],
                            "pro_tip": "Phát âm 'pizza' chuẩn Mỹ có âm /ts/: /ˈpiːtsə/ (không đọc 'pi-da')."
                        }
                    },
                    {
                        id: "st5_04_05",
                        context: "Tình huống 5/15 • Bàn tránh kẹt xe khi lên lịch đi chơi",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "negative",
                        explanation: "Dùng dạng phủ định 'Let's not + V nguyên mẫu' để đề xuất không nên làm điều gì.",
                        vi: "Chúng mình đừng lái xe vào khu trung tâm trong giờ cao điểm nhé.",
                        sampleCasual: "Let's not drive downtown during rush hour.",
                        sampleFormal: "Let's not drive downtown during rush hour.",
                        ipa: "/lets nɒt draɪv ˌdaʊnˈtaʊn ˈdʊrɪŋ rʌʃ ˈaʊər/",
                        grammarHint: "Phủ định của 'Let's' là 'Let's not + V nguyên mẫu' (không dùng 'don't'); không thêm 'to' trước 'downtown'.",
                        hints: [
                            {
                                "en": "drive downtown",
                                "vi": "lái xe vào trung tâm",
                                "hintForm": "drive downtown",
                                "lemma": "drive downtown",
                                "hintVi": "lái xe vào trung tâm",
                                "lemmaVi": "lái xe vào trung tâm"
                            },
                            {
                                "en": "during rush hour",
                                "vi": "trong giờ cao điểm",
                                "hintForm": "during rush hour",
                                "lemma": "during rush hour",
                                "hintVi": "trong giờ cao điểm",
                                "lemmaVi": "trong giờ cao điểm"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Let's not drive into the city center during rush hour." }
                        ],
                        keywords: ["let's", "not", "drive", "downtown", "during", "rush", "hour"],
                        aiExplanation: {
                            "context_summary": "Tình huống đời sống cực kỳ thực tế giúp bạn làm chủ dạng phủ định 'Let's not + V'.",
                            "grammar_points": [
                                "Phủ định chuẩn của 'Let's' luôn đặt 'not' ngay sau 'Let's': 'Let's not drive...' (không nói 'Let's don't' trong văn chuẩn).",
                                "'downtown' đóng vai trò trạng từ chỉ hướng nên đi thẳng sau 'drive / go' không cần 'to' ('go downtown', giống 'go home')."
                            ],
                            "native_alternatives": [
                                { "en": "Let's avoid driving downtown during rush hour.", "note_vi": "Dùng 'avoid + V-ing' cũng rất gọn và tự nhiên." }
                            ],
                            "pro_tip": "Nhớ cụm 'during rush hour' không dùng 'a' hay 'the' phía trước."
                        }
                    },
                    {
                        id: "st5_04_06",
                        context: "Tình huống 6/15 • Giữ tập trung khi thảo luận công việc",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "negative",
                        explanation: "Dùng 'Let's not waste time on...' để kéo cuộc thảo luận quay về trọng tâm.",
                        vi: "Chúng mình đừng lãng phí thời gian vào những chi tiết nhỏ nữa.",
                        sampleCasual: "Let's not waste time on small details.",
                        sampleFormal: "Let's not waste time on minor details.",
                        ipa: "/lets nɒt weɪst taɪm ɒn smɔːl ˈdiːteɪlz/",
                        grammarHint: "Dùng 'Let's not waste time' + giới từ 'on' trước đối tượng ('on small details').",
                        hints: [
                            {
                                "en": "waste time",
                                "vi": "lãng phí thời gian",
                                "hintForm": "waste time",
                                "lemma": "waste time",
                                "hintVi": "lãng phí thời gian",
                                "lemmaVi": "lãng phí thời gian"
                            },
                            {
                                "en": "small details",
                                "vi": "những chi tiết nhỏ",
                                "hintForm": "small details",
                                "lemma": "small details",
                                "hintVi": "những chi tiết nhỏ",
                                "lemmaVi": "những chi tiết nhỏ"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Let's not waste time on minor details." }
                        ],
                        keywords: ["let's", "not", "waste", "time", "small", "details"],
                        aiExplanation: {
                            "context_summary": "Câu điều phối cuộc họp ngắn gọn, lịch sự nhưng dứt khoát khi nhóm đang sa đà vào tiểu tiết.",
                            "grammar_points": [
                                "Cấu trúc cố định: 'waste time/money on [danh từ]' (hoặc 'waste time + V-ing').",
                                "Dùng 'Let's not...' giúp câu nhắc nghe mang tính tập thể ('chúng mình cùng tránh'), không gây căng thẳng."
                            ],
                            "native_alternatives": [
                                { "en": "Let's not get stuck on the small details right now.", "note_vi": "'get stuck on' = bị sa lầy vào, rất hay dùng ở văn phòng." }
                            ],
                            "pro_tip": "Phát âm 'waste' có nguyên âm đôi /eɪ/ và âm cuối /st/: /weɪst/."
                        }
                    },
                    {
                        id: "st5_04_07",
                        context: "Tình huống 7/15 • Gợi ý chọn quán ăn tối cùng bạn bè",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A1",
                        topic: "food_shop",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'How about + V-ing?' để đề xuất một lựa chọn mở cho người nghe cân nhắc.",
                        vi: "Tối nay ăn đồ Nhật thì sao nhỉ?",
                        sampleCasual: "How about having Japanese food tonight?",
                        sampleFormal: "How about having Japanese food tonight?",
                        ipa: "/haʊ əˈbaʊt ˈhævɪŋ ˌdʒæpəˈniːz fuːd təˈnaɪt/",
                        grammarHint: "Sau giới từ 'about' phải dùng V-ing ('having Japanese food'), không dùng động từ nguyên mẫu 'have'.",
                        hints: [
                            {
                                "en": "having Japanese food",
                                "vi": "ăn đồ Nhật",
                                "hintForm": "having Japanese food",
                                "lemma": "having Japanese food",
                                "hintVi": "ăn đồ Nhật",
                                "lemmaVi": "ăn đồ Nhật"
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
                            { label: "Tự nhiên khác", en: "What about having Japanese food tonight?" }
                        ],
                        keywords: ["how", "about", "having", "japanese", "food", "tonight"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu gợi ý ăn uống phổ biến nhất trong giao tiếp hằng ngày.",
                            "grammar_points": [
                                "'about' là giới từ nên động từ đứng ngay sau 'How about / What about' LUÔN thêm '-ing' ('having', 'going', 'meeting').",
                                "Cũng có thể bỏ động từ và dùng thẳng danh từ: 'How about Japanese food tonight?'."
                            ],
                            "native_alternatives": [
                                { "en": "Are you in the mood for Japanese food tonight?", "note_vi": "Cách hỏi cực kỳ bản xứ: Tối nay bạn có hứng ăn đồ Nhật không?" }
                            ],
                            "pro_tip": "Người bản xứ rất hay dùng 'have + tên món ăn' ('have Japanese food', 'have noodles') thay cho 'eat' nghe mềm mại hơn."
                        }
                    },
                    {
                        id: "st5_04_08",
                        context: "Tình huống 8/15 • Lên kèo dã ngoại cuối tuần cùng nhóm bạn",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'How about going hiking...?' kết hợp hoạt động ngoài trời 'go + V-ing'.",
                        vi: "Cuối tuần này đi bộ đường dài ở vùng núi thì sao?",
                        sampleCasual: "How about going hiking in the mountains this weekend?",
                        sampleFormal: "How about going hiking in the mountains this weekend?",
                        ipa: "/haʊ əˈbaʊt ˈɡoʊɪŋ ˈhaɪkɪŋ ɪn ðə ˈmaʊntənz ðɪs ˈwiːkend/",
                        grammarHint: "Dùng 'How about going hiking' (chia '-ing' cho 'go') + 'in the mountains this weekend?'.",
                        hints: [
                            {
                                "en": "going hiking",
                                "vi": "đi bộ đường dài, đi leo núi",
                                "hintForm": "going hiking",
                                "lemma": "going hiking",
                                "hintVi": "đi bộ đường dài, đi leo núi",
                                "lemmaVi": "đi bộ đường dài, đi leo núi"
                            },
                            {
                                "en": "mountains",
                                "vi": "vùng núi",
                                "hintForm": "mountains",
                                "lemma": "mountain",
                                "hintVi": "vùng núi",
                                "lemmaVi": "núi"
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
                            { label: "Tự nhiên khác", en: "What about going hiking in the mountains this weekend?" }
                        ],
                        keywords: ["how", "about", "going", "hiking", "mountains", "weekend"],
                        aiExplanation: {
                            "context_summary": "Câu gợi ý kế hoạch cuối tuần tự nhiên, hào hứng cho các hoạt động ngoài trời.",
                            "grammar_points": [
                                "Cụm hoạt động giải trí dùng 'go + V-ing' ('go hiking', 'go camping', 'go swimming'); khi đặt sau 'How about' đổi thành 'going hiking'.",
                                "Trước 'this weekend' KHÔNG dùng giới từ 'on' hay 'at'."
                            ],
                            "native_alternatives": [
                                { "en": "How about a hiking trip in the mountains this weekend?", "note_vi": "Dùng thẳng cụm danh từ sau 'How about' cũng rất gọn." }
                            ],
                            "pro_tip": "Trong tiếng Anh, 'in the mountains' (số nhiều) mang nghĩa 'ở vùng núi / trên miền núi'."
                        }
                    },
                    {
                        id: "st5_04_09",
                        context: "Tình huống 9/15 • Đề xuất khung giờ hẹn gặp đối tác hoặc đồng nghiệp",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'How about meeting on [thứ + buổi] at [giờ]?' để chốt lịch hẹn.",
                        vi: "Gặp nhau vào chiều thứ Năm lúc hai giờ thì sao nhỉ?",
                        sampleCasual: "How about meeting on Thursday afternoon at two o'clock?",
                        sampleFormal: "How about meeting on Thursday afternoon at two o'clock?",
                        ipa: "/haʊ əˈbaʊt ˈmiːtɪŋ ɒn ˈθɜːrzdeɪ ˌæftərˈnuːn æt tuː əˈklɒk/",
                        grammarHint: "Dùng 'How about meeting' + 'on Thursday afternoon' (có thứ dùng 'on') + 'at two o'clock?'.",
                        hints: [
                            {
                                "en": "meeting",
                                "vi": "gặp nhau, họp",
                                "hintForm": "meeting",
                                "lemma": "meeting",
                                "hintVi": "gặp nhau, họp",
                                "lemmaVi": "gặp nhau, họp"
                            },
                            {
                                "en": "Thursday afternoon",
                                "vi": "chiều thứ Năm",
                                "hintForm": "Thursday afternoon",
                                "lemma": "Thursday afternoon",
                                "hintVi": "chiều thứ Năm",
                                "lemmaVi": "chiều thứ Năm"
                            },
                            {
                                "en": "two o'clock",
                                "vi": "hai giờ đúng",
                                "hintForm": "two o'clock",
                                "lemma": "two o'clock",
                                "hintVi": "hai giờ đúng",
                                "lemmaVi": "hai giờ đúng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "What about meeting on Thursday afternoon at two o'clock?" }
                        ],
                        keywords: ["how", "about", "meeting", "thursday", "afternoon", "two", "o'clock"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu sắp lịch cực kỳ hữu dụng khi nhắn tin hoặc gọi điện hẹn khách hàng, đồng nghiệp.",
                            "grammar_points": [
                                "Khi buổi trong ngày đi kèm một ngày cụ thể ('Thursday afternoon', 'Monday morning'), luôn dùng giới từ 'on' (không dùng 'in').",
                                "Trước giờ cụ thể luôn dùng 'at' ('at two o'clock')."
                            ],
                            "native_alternatives": [
                                { "en": "Does Thursday afternoon at 2 PM work for you?", "note_vi": "Câu chốt lịch công sở cực kỳ chuẩn bản xứ." }
                            ],
                            "pro_tip": "Chú ý phân biệt 'Tuesday' (thứ Ba) và 'Thursday' /ˈθɜːrzdeɪ/ (thứ Năm — đưa nhẹ đầu lưỡi ra cho âm /θ/)."
                        }
                    },
                    {
                        id: "st5_04_10",
                        context: "Tình huống 10/15 • Bàn chọn chỗ ở trước chuyến du lịch biển",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'What about + V-ing?' — tương đương 'How about + V-ing?' khi đưa ra phương án thay thế.",
                        vi: "Đặt một khách sạn gần bãi biển thì sao nhỉ?",
                        sampleCasual: "What about booking a hotel near the beach?",
                        sampleFormal: "What about booking a hotel near the beach?",
                        ipa: "/wɒt əˈbaʊt ˈbʊkɪŋ ə hoʊˈtel nɪr ðə biːtʃ/",
                        grammarHint: "Sau 'What about' chia V-ing ('booking a hotel') + 'near the beach?' (không dùng 'near to').",
                        hints: [
                            {
                                "en": "booking a hotel",
                                "vi": "đặt một khách sạn",
                                "hintForm": "booking a hotel",
                                "lemma": "booking a hotel",
                                "hintVi": "đặt một khách sạn",
                                "lemmaVi": "đặt một khách sạn"
                            },
                            {
                                "en": "near the beach",
                                "vi": "gần bãi biển",
                                "hintForm": "near the beach",
                                "lemma": "near the beach",
                                "hintVi": "gần bãi biển",
                                "lemmaVi": "gần bãi biển"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "How about booking a hotel near the beach?" }
                        ],
                        keywords: ["what", "about", "booking", "hotel", "near", "beach"],
                        aiExplanation: {
                            "context_summary": "Câu gợi ý quen thuộc khi hai người đang lướt web chọn khách sạn cho kỳ nghỉ.",
                            "grammar_points": [
                                "'What about + V-ing?' và 'How about + V-ing?' dùng thay thế nhau tự nhiên khi bàn kế hoạch.",
                                "'near' đi thẳng với địa điểm ('near the beach'), còn 'close' mới cần 'to' ('close to the beach')."
                            ],
                            "native_alternatives": [
                                { "en": "What about staying at a hotel close to the beach?", "note_vi": "Thay 'booking' bằng 'staying at' nhấn mạnh trải nghiệm lưu trú." }
                            ],
                            "pro_tip": "Chú ý phát âm 'hotel' nhấn âm 2: /hoʊˈtel/ (không nhấn âm 1)."
                        }
                    },
                    {
                        id: "st5_04_11",
                        context: "Tình huống 11/15 • Gợi ý hoạt động giải trí buổi tối ở nhà",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'What about watching... to relax?' để gợi ý cách xả hơi sau ngày dài.",
                        vi: "Tối nay xem một bộ phim hài để thư giãn thì sao?",
                        sampleCasual: "What about watching a comedy tonight to relax?",
                        sampleFormal: "What about watching a comedy tonight to relax?",
                        ipa: "/wɒt əˈbaʊt ˈwɒtʃɪŋ ə ˈkɒmədi təˈnaɪt tə rɪˈlæks/",
                        grammarHint: "Dùng 'What about watching a comedy' (V-ing sau 'about') + 'tonight to relax?'.",
                        hints: [
                            {
                                "en": "watching a comedy",
                                "vi": "xem một bộ phim hài",
                                "hintForm": "watching a comedy",
                                "lemma": "watching a comedy",
                                "hintVi": "xem một bộ phim hài",
                                "lemmaVi": "xem một bộ phim hài"
                            },
                            {
                                "en": "tonight",
                                "vi": "tối nay",
                                "hintForm": "tonight",
                                "lemma": "tonight",
                                "hintVi": "tối nay",
                                "lemmaVi": "tối nay"
                            },
                            {
                                "en": "relax",
                                "vi": "thư giãn",
                                "hintForm": "relax",
                                "lemma": "relax",
                                "hintVi": "thư giãn",
                                "lemmaVi": "thư giãn"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "How about watching a comedy tonight to relax?" }
                        ],
                        keywords: ["what", "about", "watching", "comedy", "tonight", "relax"],
                        aiExplanation: {
                            "context_summary": "Câu gợi ý nhẹ nhàng khi muốn cùng người thân hoặc bạn bè thư giãn buổi tối.",
                            "grammar_points": [
                                "'a comedy' đã đủ mang nghĩa 'một bộ phim hài' (hoặc nói đầy đủ 'a comedy movie').",
                                "'to relax' ở cuối câu nêu mục đích ('để thư giãn')."
                            ],
                            "native_alternatives": [
                                { "en": "What about putting on a comedy tonight to unwind?", "note_vi": "'unwind' = xả hơi, thư giãn đầu óc — từ bản xứ rất hay." }
                            ],
                            "pro_tip": "Phát âm 'comedy' nhấn âm 1: /ˈkɒmədi/."
                        }
                    },
                    {
                        id: "st5_04_12",
                        context: "Tình huống 12/15 • Hỏi ý kiến bạn đi ăn cùng sau khi xem xong thực đơn",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A1",
                        topic: "food_shop",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'Shall we + V nguyên mẫu?' để hỏi ý kiến lịch sự khi cả hai sắp cùng làm gì.",
                        vi: "Chúng mình gọi đồ ăn bây giờ luôn nhé?",
                        sampleCasual: "Shall we order our food now?",
                        sampleFormal: "Shall we order our food now?",
                        ipa: "/ʃæl wiː ˈɔːrdər ˈaʊər fuːd naʊ/",
                        grammarHint: "Dùng khung hỏi gợi ý lịch sự 'Shall we' + V nguyên mẫu 'order' + 'our food now?'.",
                        hints: [
                            {
                                "en": "order",
                                "vi": "gọi món",
                                "hintForm": "order",
                                "lemma": "order",
                                "hintVi": "gọi món",
                                "lemmaVi": "gọi món"
                            },
                            {
                                "en": "food",
                                "vi": "đồ ăn",
                                "hintForm": "food",
                                "lemma": "food",
                                "hintVi": "đồ ăn",
                                "lemmaVi": "đồ ăn"
                            },
                            {
                                "en": "now",
                                "vi": "bây giờ",
                                "hintForm": "now",
                                "lemma": "now",
                                "hintVi": "bây giờ",
                                "lemmaVi": "bây giờ"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Should we order our food now?" }
                        ],
                        keywords: ["shall", "we", "order", "food", "now"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi lịch sự, tinh tế rất hay dùng trên bàn ăn trước khi vẫy nhân viên phục vụ.",
                            "grammar_points": [
                                "'Shall' trong tiếng Anh hiện đại chủ yếu dùng trong câu hỏi với 'I' hoặc 'we' ('Shall we...?', 'Shall I...?') để đề nghị hoặc gợi ý.",
                                "Trong tiếng Anh-Mỹ thân mật, người ta cũng hay thay 'Shall we' bằng 'Should we'."
                            ],
                            "native_alternatives": [
                                { "en": "Are you ready to order now?", "note_vi": "Câu hỏi tương đương cực kỳ phổ biến khi đi ăn cùng bạn bè." }
                            ],
                            "pro_tip": "Nhớ cấu trúc 'Shall we + V nguyên mẫu?' luôn kết thúc bằng dấu hỏi chấm (?)."
                        }
                    },
                    {
                        id: "st5_04_13",
                        context: "Tình huống 13/15 • Rủ người thân đi dạo mát buổi tối",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'Shall we take a walk...?' để đưa lời rủ nhẹ nhàng, ấm áp.",
                        vi: "Chúng mình đi dạo quanh công viên sau bữa tối nhé?",
                        sampleCasual: "Shall we take a walk around the park after dinner?",
                        sampleFormal: "Shall we take a walk around the park after dinner?",
                        ipa: "/ʃæl wiː teɪk ə wɔːk əˈraʊnd ðə pɑːrk ˈæftər ˈdɪnər/",
                        grammarHint: "Dùng cụm chuẩn 'take a walk' (đi dạo) + 'around the park after dinner?'.",
                        hints: [
                            {
                                "en": "take a walk",
                                "vi": "đi dạo",
                                "hintForm": "take a walk",
                                "lemma": "take a walk",
                                "hintVi": "đi dạo",
                                "lemmaVi": "đi dạo"
                            },
                            {
                                "en": "around the park",
                                "vi": "quanh công viên",
                                "hintForm": "around the park",
                                "lemma": "around the park",
                                "hintVi": "quanh công viên",
                                "lemmaVi": "quanh công viên"
                            },
                            {
                                "en": "after dinner",
                                "vi": "sau bữa tối",
                                "hintForm": "after dinner",
                                "lemma": "after dinner",
                                "hintVi": "sau bữa tối",
                                "lemmaVi": "sau bữa tối"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Shall we go for a walk around the park after dinner?" }
                        ],
                        keywords: ["shall", "take", "walk", "around", "park", "dinner"],
                        aiExplanation: {
                            "context_summary": "Câu rủ nhẹ nhàng, thân mật rất hợp cho buổi tối thong thả cùng gia đình hoặc bạn bè.",
                            "grammar_points": [
                                "Cả 'take a walk' và 'go for a walk' đều là cụm bản xứ chuẩn cho nghĩa 'đi dạo'.",
                                "Không dùng mạo từ trước tên bữa ăn: 'after dinner'."
                            ],
                            "native_alternatives": [
                                { "en": "Do you feel like going for a walk in the park after dinner?", "note_vi": "'feel like + V-ing' = có hứng làm gì, nghe rất tự nhiên." }
                            ],
                            "pro_tip": "Chữ 'l' trong 'walk' hoàn toàn CÂM — đọc là /wɔːk/."
                        }
                    },
                    {
                        id: "st5_04_14",
                        context: "Tình huống 14/15 • Đề xuất rà soát lại mốc tiến độ trước khi kết thúc cuộc họp",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'Shall we review... before + V-ing?' trong môi trường họp nhóm chuyên nghiệp.",
                        vi: "Chúng mình rà soát lại lịch trình dự án trước khi kết thúc cuộc họp nhé?",
                        sampleCasual: "Shall we review the project schedule before ending the meeting?",
                        sampleFormal: "Shall we review the project schedule before concluding the meeting?",
                        ipa: "/ʃæl wiː rɪˈvjuː ðə ˈprɒdʒekt ˈskedʒuːl bɪˈfɔːr ˈendɪŋ ðə ˈmiːtɪŋ/",
                        grammarHint: "Dùng 'Shall we review the project schedule' + 'before ending the meeting?' (nhớ V-ing sau 'before').",
                        hints: [
                            {
                                "en": "review",
                                "vi": "rà soát, xem lại",
                                "hintForm": "review",
                                "lemma": "review",
                                "hintVi": "rà soát, xem lại",
                                "lemmaVi": "rà soát, xem lại"
                            },
                            {
                                "en": "project schedule",
                                "vi": "lịch trình dự án",
                                "hintForm": "project schedule",
                                "lemma": "project schedule",
                                "hintVi": "lịch trình dự án",
                                "lemmaVi": "lịch trình dự án"
                            },
                            {
                                "en": "ending the meeting",
                                "vi": "kết thúc cuộc họp",
                                "hintForm": "ending the meeting",
                                "lemma": "ending the meeting",
                                "hintVi": "kết thúc cuộc họp",
                                "lemmaVi": "kết thúc cuộc họp"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Should we review the project schedule before ending the meeting?" }
                        ],
                        keywords: ["shall", "review", "project", "schedule", "before", "ending", "meeting"],
                        aiExplanation: {
                            "context_summary": "Câu nói rất ghi điểm tác phong chuyên nghiệp khi bạn muốn chốt lại việc cần làm trước lúc tan họp.",
                            "grammar_points": [
                                "'Shall we...?' đặc biệt hợp với ngữ cảnh công việc vì vừa chủ động dẫn dắt, vừa tôn trọng ý kiến mọi người.",
                                "Sau giới từ 'before' dùng V-ing: 'before ending the meeting'."
                            ],
                            "native_alternatives": [
                                { "en": "Shall we quickly go over the project timeline before we wrap up?", "note_vi": "'go over' = xem lướt lại; 'wrap up' = khép lại cuộc họp." }
                            ],
                            "pro_tip": "Phát âm 'schedule' theo Anh-Mỹ là /ˈskedʒuːl/ (có âm 'sk'), còn Anh-Anh là /ˈʃedjuːl/."
                        }
                    },
                    {
                        id: "st5_04_15",
                        context: "Tình huống 15/15 • Chốt lịch hẹn cho bước tiếp theo trong công việc",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'Shall we meet again on... to finalize...?' để khép lại buổi trao đổi bằng lịch hẹn cụ thể.",
                        vi: "Chúng mình gặp lại nhau vào sáng thứ Hai để chốt kế hoạch nhé?",
                        sampleCasual: "Shall we meet again on Monday morning to finalize the plan?",
                        sampleFormal: "Shall we meet again on Monday morning to finalize the plan?",
                        ipa: "/ʃæl wiː miːt əˈɡen ɒn ˈmʌndeɪ ˈmɔːrnɪŋ tə ˈfaɪnəlaɪz ðə plæn/",
                        grammarHint: "Dùng 'Shall we meet again' + 'on Monday morning' (có thứ dùng 'on') + 'to finalize the plan?'.",
                        hints: [
                            {
                                "en": "meet again",
                                "vi": "gặp lại nhau",
                                "hintForm": "meet again",
                                "lemma": "meet again",
                                "hintVi": "gặp lại nhau",
                                "lemmaVi": "gặp lại nhau"
                            },
                            {
                                "en": "Monday morning",
                                "vi": "sáng thứ Hai",
                                "hintForm": "Monday morning",
                                "lemma": "Monday morning",
                                "hintVi": "sáng thứ Hai",
                                "lemmaVi": "sáng thứ Hai"
                            },
                            {
                                "en": "finalize the plan",
                                "vi": "chốt kế hoạch",
                                "hintForm": "finalize the plan",
                                "lemma": "finalize the plan",
                                "hintVi": "chốt kế hoạch",
                                "lemmaVi": "chốt kế hoạch"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Should we meet again on Monday morning to finalize the plan?" }
                        ],
                        keywords: ["shall", "meet", "again", "monday", "morning", "finalize", "plan"],
                        aiExplanation: {
                            "context_summary": "Câu chốt lịch hẹn tiếp theo cực kỳ mạch lạc sau khi kết thúc buổi bàn việc hoặc gặp đối tác.",
                            "grammar_points": [
                                "'Monday morning' có kèm thứ cụ thể nên dùng giới từ 'on' ('on Monday morning').",
                                "Động từ 'finalize' mang nghĩa hoàn tất và chốt phương án cuối cùng, rất chuyên nghiệp trong công sở."
                            ],
                            "native_alternatives": [
                                { "en": "Let's reconnect on Monday morning to finalize the plan.", "note_vi": "'reconnect' = kết nối / gặp trao đổi lại, rất hay dùng trong email công việc." }
                            ],
                            "pro_tip": "Phát âm 'finalize' nhấn âm 1: /ˈfaɪnəlaɪz/."
                        }
                    }
                ]
            },
            // =========================================================================
            // TRẠM 5: ĐỀ NGHỊ GIÚP ĐỠ & NHỜ VẢ LỊCH SỰ (CAN I HELP, WOULD YOU LIKE ME TO, COULD YOU)
            // =========================================================================
            {
                id: "struct_offers_polite_requests",
                number: 29,
                stageId: "stage_5",
                stage: "Chặng 5: Khả năng, Nghĩa vụ & Lời khuyên",
                orderInStage: 5,
                level: "A2",
                topics: ["daily", "office", "food_shop", "travel", "interview"],
                title: "Đề nghị giúp đỡ & Nhờ vả lịch sự (Can I help, Would you like me to, Could you)",
                shortName: "Đề nghị giúp đỡ & Nhờ vả (Could you)",
                formula: "Can I help (you) + V?  |  Would you like me to + V?  |  Could you + V (, please)?",
                description: "Dùng để chủ động ngỏ ý giúp đỡ người khác một cách tinh tế và đưa ra lời nhờ vả lịch sự trong đời sống, nhà hàng, du lịch, công sở.",
                tips: [
                    "Cấu trúc 'Would you like me to + V nguyên mẫu?' cực kỳ lịch sự khi bạn muốn hỏi xem người kia có muốn mình làm giúp việc gì không (nhớ có 'me to').",
                    "Nhờ ai đó làm gì dùng 'Could you + V nguyên mẫu?' sẽ mềm mại và lịch sự hơn nhiều so với 'Can you...?', đặc biệt khi thêm ', please?' ở cuối.",
                    "Sau 'help + người' có thể dùng thẳng V nguyên mẫu ('help you carry', 'help me check') — gọn và tự nhiên hơn 'help you to carry'."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st5_05_01",
                        context: "Tình huống 1/15 • Nhân viên cửa hàng ngỏ ý hỗ trợ khách mua đồ",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A1",
                        topic: "food_shop",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'Can I help you + V nguyên mẫu?' để chủ động đề nghị giúp đỡ thân thiện.",
                        vi: "Mình có thể giúp bạn tìm đúng cỡ không?",
                        sampleCasual: "Can I help you find the right size?",
                        sampleFormal: "May I help you find the right size?",
                        ipa: "/kæn aɪ help juː faɪnd ðə raɪt saɪz/",
                        grammarHint: "Sau 'help you' dùng thẳng động từ nguyên mẫu 'find' + 'the right size?' (đúng kích cỡ).",
                        hints: [
                            {
                                "en": "find",
                                "vi": "tìm",
                                "hintForm": "find",
                                "lemma": "find",
                                "hintVi": "tìm",
                                "lemmaVi": "tìm"
                            },
                            {
                                "en": "the right size",
                                "vi": "đúng cỡ, đúng kích thước",
                                "hintForm": "the right size",
                                "lemma": "the right size",
                                "hintVi": "đúng cỡ, đúng kích thước",
                                "lemmaVi": "đúng cỡ, đúng kích thước"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Can I help you find your size?" }
                        ],
                        keywords: ["can", "help", "find", "right", "size"],
                        aiExplanation: {
                            "context_summary": "Câu mở lời cực kỳ quen thuộc của nhân viên bán hàng tại shop quần áo, giày dép.",
                            "grammar_points": [
                                "Cấu trúc 'help + tân ngữ + V nguyên mẫu' ('help you find') rất phổ biến và tự nhiên trong giao tiếp hằng ngày.",
                                "'the right size' = đúng cỡ vừa vặn với người mặc."
                            ],
                            "native_alternatives": [
                                { "en": "Let me know if you need help finding another size.", "note_vi": "Cách nói tinh tế để khách thoải mái tự xem đồ trước." }
                            ],
                            "pro_tip": "Trong tình huống phục vụ trang trọng, có thể đổi 'Can I' thành 'May I' ('May I help you...?')."
                        }
                    },
                    {
                        id: "st5_05_02",
                        context: "Tình huống 2/15 • Chủ động xách đồ phụ bạn bè hoặc người lớn tuổi",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A1",
                        topic: "daily",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'Can I help you carry...?' để ngỏ ý giúp đỡ ngay lúc thấy ai đó mang vác nặng.",
                        vi: "Mình có thể giúp bạn xách những chiếc túi nặng kia không?",
                        sampleCasual: "Can I help you carry those heavy bags?",
                        sampleFormal: "May I help you carry those heavy bags?",
                        ipa: "/kæn aɪ help juː ˈkæri ðoʊz ˈhevi bæɡz/",
                        grammarHint: "Dùng 'help you carry' (không cần 'to') + 'those heavy bags?' (số nhiều với 'those').",
                        hints: [
                            {
                                "en": "carry",
                                "vi": "xách, mang vác",
                                "hintForm": "carry",
                                "lemma": "carry",
                                "hintVi": "xách, mang vác",
                                "lemmaVi": "xách, mang vác"
                            },
                            {
                                "en": "heavy bags",
                                "vi": "những chiếc túi nặng",
                                "hintForm": "heavy bags",
                                "lemma": "heavy bags",
                                "hintVi": "những chiếc túi nặng",
                                "lemmaVi": "những chiếc túi nặng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Let me help you carry those heavy bags." }
                        ],
                        keywords: ["can", "help", "carry", "those", "heavy", "bags"],
                        aiExplanation: {
                            "context_summary": "Câu giao tiếp tử tế, ấm áp dùng rất nhiều trong đời sống hằng ngày.",
                            "grammar_points": [
                                "'those' đi với danh từ đếm được số nhiều ('those heavy bags').",
                                "Động từ 'carry' diễn tả hành động cầm, xách, khuân vác vật nặng trên tay hoặc vai."
                            ],
                            "native_alternatives": [
                                { "en": "Can I give you a hand with those bags?", "note_vi": "'give someone a hand' = giúp một tay — thành ngữ cực kỳ bản xứ." }
                            ],
                            "pro_tip": "Phân biệt: 'bring' (mang tới gần người nghe), 'take' (mang đi chỗ khác), còn 'carry' nhấn mạnh việc xách/vác vật đó trên tay."
                        }
                    },
                    {
                        id: "st5_05_03",
                        context: "Tình huống 3/15 • Mời nước khi có khách đến thăm nhà hoặc văn phòng",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A1",
                        topic: "food_shop",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'Can I bring you...?' để chu đáo hỏi mời đồ uống cho khách.",
                        vi: "Mình có thể lấy cho bạn một tách trà nóng không?",
                        sampleCasual: "Can I bring you a cup of hot tea?",
                        sampleFormal: "May I bring you a cup of hot tea?",
                        ipa: "/kæn aɪ brɪŋ juː ə kʌp əv hɒt tiː/",
                        grammarHint: "Dùng 'bring you' (không thêm 'for' ở giữa) + 'a cup of hot tea?'.",
                        hints: [
                            {
                                "en": "bring",
                                "vi": "mang lại, lấy cho",
                                "hintForm": "bring",
                                "lemma": "bring",
                                "hintVi": "mang lại, lấy cho",
                                "lemmaVi": "mang lại, lấy cho"
                            },
                            {
                                "en": "cup of hot tea",
                                "vi": "tách trà nóng",
                                "hintForm": "cup of hot tea",
                                "lemma": "cup of hot tea",
                                "hintVi": "tách trà nóng",
                                "lemmaVi": "tách trà nóng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Can I get you a cup of hot tea?" }
                        ],
                        keywords: ["can", "bring", "cup", "hot", "tea"],
                        aiExplanation: {
                            "context_summary": "Câu tiếp khách lịch sự và thân thiện khi đón khách tại nhà riêng hoặc phòng họp.",
                            "grammar_points": [
                                "Cấu trúc 'bring / get + [người] + [đồ vật]': 'bring you a cup of tea' hoặc 'get you a cup of tea'.",
                                "Đơn vị định lượng cho đồ uống nóng (trà, cà phê) là 'a cup of'; cho nước lọc/nước ép lạnh là 'a glass of'."
                            ],
                            "native_alternatives": [
                                { "en": "Can I get you anything to drink — maybe some hot tea?", "note_vi": "Cách hỏi mở rất chu đáo khi đón khách." }
                            ],
                            "pro_tip": "Trong văn nói thân mật, 'Can I get you...?' được người bản xứ dùng nhiều nhất khi mời đồ ăn, thức uống."
                        }
                    },
                    {
                        id: "st5_05_04",
                        context: "Tình huống 4/15 • Ngỏ ý hỗ trợ đồng nghiệp chuẩn bị thuyết trình",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'Can I help you prepare...?' để thể hiện tinh thần chủ động hỗ trợ trong nhóm.",
                        vi: "Mình có thể giúp bạn chuẩn bị bản trình chiếu cho ngày mai không?",
                        sampleCasual: "Can I help you prepare the slides for tomorrow?",
                        sampleFormal: "Can I assist you in preparing the slides for tomorrow?",
                        ipa: "/kæn aɪ help juː prɪˈper ðə slaɪdz fər təˈmɒroʊ/",
                        grammarHint: "Dùng 'help you prepare' + 'the slides for tomorrow?' (số nhiều 'slides' cho cả bộ trình chiếu).",
                        hints: [
                            {
                                "en": "prepare",
                                "vi": "chuẩn bị",
                                "hintForm": "prepare",
                                "lemma": "prepare",
                                "hintVi": "chuẩn bị",
                                "lemmaVi": "chuẩn bị"
                            },
                            {
                                "en": "slides",
                                "vi": "bản trình chiếu, các trang chiếu",
                                "hintForm": "slides",
                                "lemma": "slide",
                                "hintVi": "bản trình chiếu, các trang chiếu",
                                "lemmaVi": "trượt, lướt"
                            },
                            {
                                "en": "tomorrow",
                                "vi": "ngày mai",
                                "hintForm": "tomorrow",
                                "lemma": "tomorrow",
                                "hintVi": "ngày mai",
                                "lemmaVi": "ngày mai"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Can I help you work on the slides for tomorrow?" }
                        ],
                        keywords: ["can", "help", "prepare", "slides", "tomorrow"],
                        aiExplanation: {
                            "context_summary": "Câu nói tạo thiện cảm lớn ở môi trường công sở khi thấy đồng nghiệp đang bận làm bài thuyết trình.",
                            "grammar_points": [
                                "Một bài thuyết trình gồm nhiều trang nên trong công sở người ta thường dùng số nhiều 'the slides' (hoặc 'the slide deck').",
                                "Động từ 'prepare' giữ nguyên mẫu ngay sau 'help you'."
                            ],
                            "native_alternatives": [
                                { "en": "Need any help putting together the slides for tomorrow?", "note_vi": "'put together' = tổng hợp, dựng bài — rất tự nhiên trong nhóm làm việc." }
                            ],
                            "pro_tip": "Phát âm rõ âm cuối /dz/ của 'slides': /slaɪdz/."
                        }
                    },
                    {
                        id: "st5_05_05",
                        context: "Tình huống 5/15 • Hỏi ý kiến người trong phòng khi thấy hơi bí",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng cấu trúc lịch sự 'Would you like me to + V nguyên mẫu?' để hỏi ý người nghe trước khi làm giúp.",
                        vi: "Bạn có muốn mình mở cửa sổ giúp không?",
                        sampleCasual: "Would you like me to open the window?",
                        sampleFormal: "Would you like me to open the window?",
                        ipa: "/wʊd juː laɪk miː tuː ˈoʊpən ðə ˈwɪndoʊ/",
                        grammarHint: "Nhớ đủ thành phần 'Would you like me to' + V nguyên mẫu 'open the window?' (không thiếu 'me' hay 'to').",
                        hints: [
                            {
                                "en": "open",
                                "vi": "mở",
                                "hintForm": "open",
                                "lemma": "open",
                                "hintVi": "mở",
                                "lemmaVi": "mở"
                            },
                            {
                                "en": "window",
                                "vi": "cửa sổ",
                                "hintForm": "window",
                                "lemma": "window",
                                "hintVi": "cửa sổ",
                                "lemmaVi": "cửa sổ"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Do you want me to open the window?" }
                        ],
                        keywords: ["would", "like", "me", "open", "window"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu chuẩn mực để ngỏ ý làm một việc nhỏ giúp người đối diện mà vẫn tôn trọng ý muốn của họ.",
                            "grammar_points": [
                                "Cấu trúc 'Would you like me to + V?' = 'Bạn có muốn mình làm gì đó giúp không?' — lịch sự hơn 'Do you want me to + V?'.",
                                "Trả lời nhận lời lịch sự: 'Yes, please, that would be great!' / Từ chối nhẹ: 'No, thanks, I'm fine.'."
                            ],
                            "native_alternatives": [
                                { "en": "Shall I open the window for you?", "note_vi": "Cách nói ngắn gọn, rất lịch sự (hay gặp trong Anh-Anh)." }
                            ],
                            "pro_tip": "Lỗi hay gặp nhất là quên chữ 'me' (viết thành 'Would you like to open' sẽ đổi nghĩa thành hỏi bạn kia có muốn tự mở không!)."
                        }
                    },
                    {
                        id: "st5_05_06",
                        context: "Tình huống 6/15 • Ngỏ ý hỗ trợ sếp hoặc đồng nghiệp trước cuộc họp",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'Would you like me to print... for you?' trong giao tiếp công sở lịch sự.",
                        vi: "Bạn có muốn mình in những tài liệu này giúp bạn không?",
                        sampleCasual: "Would you like me to print these documents for you?",
                        sampleFormal: "Would you like me to print these documents for you?",
                        ipa: "/wʊd juː laɪk miː tə prɪnt ðiːz ˈdɒkjumənts fər juː/",
                        grammarHint: "Dùng 'Would you like me to print' + 'these documents for you?' (số nhiều 'documents' sau 'these').",
                        hints: [
                            {
                                "en": "print",
                                "vi": "in ấn",
                                "hintForm": "print",
                                "lemma": "print",
                                "hintVi": "in ấn",
                                "lemmaVi": "in ấn"
                            },
                            {
                                "en": "documents",
                                "vi": "các tài liệu",
                                "hintForm": "documents",
                                "lemma": "document",
                                "hintVi": "các tài liệu",
                                "lemmaVi": "tài liệu"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Would you like me to print out these documents for you?" }
                        ],
                        keywords: ["would", "like", "me", "print", "these", "documents"],
                        aiExplanation: {
                            "context_summary": "Câu đề nghị hỗ trợ chuẩn công sở, rất hay dùng với đồng nghiệp hoặc cấp trên trước giờ họp.",
                            "grammar_points": [
                                "Cả 'print' và 'print out' đều mang nghĩa in ra giấy từ máy tính.",
                                "Thêm 'for you' ở cuối câu nhấn mạnh sự chu đáo khi làm giúp."
                            ],
                            "native_alternatives": [
                                { "en": "Do you need me to print out copies of these documents?", "note_vi": "Hỏi cụ thể về việc in bản sao giấy cho cuộc họp." }
                            ],
                            "pro_tip": "Phát âm 'documents' nhấn âm 1: /ˈdɒkjumənts/."
                        }
                    },
                    {
                        id: "st5_05_07",
                        context: "Tình huống 7/15 • Lễ tân khách sạn hỏi hỗ trợ khách sắp trả phòng",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'Would you like me to call a taxi to...?' — câu chuẩn ngành khách sạn và tiếp đón khách.",
                        vi: "Bạn có muốn mình gọi taxi ra sân bay giúp không?",
                        sampleCasual: "Would you like me to call a taxi to the airport?",
                        sampleFormal: "Would you like me to call a taxi to the airport for you?",
                        ipa: "/wʊd juː laɪk miː tə kɔːl ə ˈtæksi tə ði ˈerpɔːrt/",
                        grammarHint: "Dùng cụm 'call a taxi' (gọi taxi) + hướng đến 'to the airport?'.",
                        hints: [
                            {
                                "en": "call a taxi",
                                "vi": "gọi taxi",
                                "hintForm": "call a taxi",
                                "lemma": "call a taxi",
                                "hintVi": "gọi taxi",
                                "lemmaVi": "gọi taxi"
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
                            { label: "Tự nhiên khác", en: "Would you like me to book a taxi to the airport?" }
                        ],
                        keywords: ["would", "like", "me", "call", "taxi", "airport"],
                        aiExplanation: {
                            "context_summary": "Câu giao tiếp khách sạn và du lịch kinh điển bạn sẽ thường xuyên nghe ở quầy lễ tân.",
                            "grammar_points": [
                                "'call a taxi' (gọi xe taxi ngay) hoặc 'book a taxi' (đặt trước xe taxi) đều dùng rất tự nhiên.",
                                "Đi tới một địa điểm dùng giới từ 'to': 'to the airport'."
                            ],
                            "native_alternatives": [
                                { "en": "Would you like me to arrange an airport taxi for you?", "note_vi": "'arrange' = thu xếp, rất hay dùng trong dịch vụ khách sạn chuyên nghiệp." }
                            ],
                            "pro_tip": "Trước 'airport' nhớ đọc 'the' là /ði/: /ði ˈerpɔːrt/."
                        }
                    },
                    {
                        id: "st5_05_08",
                        context: "Tình huống 8/15 • Ngỏ ý ra đón bạn hoặc người thân mới đi xa về",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'Would you like me to pick you up from...?' kết hợp cụm động từ 'pick someone up'.",
                        vi: "Bạn có muốn mình đón bạn ở nhà ga không?",
                        sampleCasual: "Would you like me to pick you up from the station?",
                        sampleFormal: "Would you like me to pick you up from the station?",
                        ipa: "/wʊd juː laɪk miː tə pɪk juː ʌp frəm ðə ˈsteɪʃn/",
                        grammarHint: "Đón ai bằng xe dùng cụm 'pick you up' (đại từ 'you' đặt giữa 'pick' và 'up') + 'from the station?'.",
                        hints: [
                            {
                                "en": "pick you up",
                                "vi": "đón bạn (bằng xe)",
                                "hintForm": "pick you up",
                                "lemma": "pick you up",
                                "hintVi": "đón bạn (bằng xe)",
                                "lemmaVi": "đón bạn (bằng xe)"
                            },
                            {
                                "en": "station",
                                "vi": "nhà ga",
                                "hintForm": "station",
                                "lemma": "station",
                                "hintVi": "nhà ga",
                                "lemmaVi": "nhà ga"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Would you like me to pick you up at the station?" }
                        ],
                        keywords: ["would", "like", "me", "pick", "up", "station"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi thăm đầy thiện chí khi bạn bè, người thân hoặc đối tác sắp tới ga tàu hay sân bay.",
                            "grammar_points": [
                                "'pick up' là cụm động từ tách được: khi tân ngữ là đại từ ('you', 'her', 'him'), BẮT BUỘC đặt ở giữa -> 'pick you up' (không nói 'pick up you').",
                                "Dùng 'from the station' hoặc 'at the station' đều tự nhiên."
                            ],
                            "native_alternatives": [
                                { "en": "Do you want me to come pick you up at the station?", "note_vi": "Cách nói cực kỳ thân mật giữa người nhà và bạn thân." }
                            ],
                            "pro_tip": "Cặp cụm động từ đi đôi cực hay: 'pick someone up' (đón ai) ↔ 'drop someone off' (thả/đưa ai xuống điểm đến)."
                        }
                    },
                    {
                        id: "st5_05_09",
                        context: "Tình huống 9/15 • Nhờ người nước ngoài nói chậm lại để dễ nghe hơn",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A1",
                        topic: "daily",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'Could you + V nguyên mẫu, please?' — câu nhờ vả sinh tồn cho người học tiếng Anh.",
                        vi: "Bạn có thể nói chậm hơn một chút được không?",
                        sampleCasual: "Could you speak a little more slowly, please?",
                        sampleFormal: "Could you please speak a little more slowly?",
                        ipa: "/kʊd juː spiːk ə ˈlɪtl mɔːr ˈsloʊli pliːz/",
                        grammarHint: "Dùng 'Could you speak' + trạng từ so sánh hơn 'a little more slowly, please?' (không dùng 'slower' trong văn chuẩn).",
                        hints: [
                            {
                                "en": "speak",
                                "vi": "nói",
                                "hintForm": "speak",
                                "lemma": "speak",
                                "hintVi": "nói",
                                "lemmaVi": "nói"
                            },
                            {
                                "en": "more slowly",
                                "vi": "chậm hơn",
                                "hintForm": "more slowly",
                                "lemma": "more slowly",
                                "hintVi": "chậm hơn",
                                "lemmaVi": "chậm hơn"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Could you speak a bit more slowly, please?" }
                        ],
                        keywords: ["could", "speak", "little", "more", "slowly", "please"],
                        aiExplanation: {
                            "context_summary": "Một trong những câu giao tiếp hữu ích nhất khi trò chuyện trực tiếp với người bản xứ.",
                            "grammar_points": [
                                "Trong câu nhờ vả, 'Could you...?' KHÔNG mang nghĩa quá khứ — nó là cách nói lịch sự hơn của 'Can you...?'.",
                                "Bổ nghĩa cho động từ 'speak' cần trạng từ 'slowly', so sánh hơn là 'more slowly'."
                            ],
                            "native_alternatives": [
                                { "en": "Sorry, could you slow down a little bit?", "note_vi": "Cách nói ngắn gọn, tự nhiên khi đang hội thoại nhanh." }
                            ],
                            "pro_tip": "Chữ 'l' trong 'could' hoàn toàn CÂM — đọc gọn /kʊd/ (khi nối với 'you' nghe mượt như /kʊdʒuː/)."
                        }
                    },
                    {
                        id: "st5_05_10",
                        context: "Tình huống 10/15 • Nhờ nhân viên nhà hàng mang hóa đơn tính tiền",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A1",
                        topic: "food_shop",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'Could you bring us the bill, please?' để gọi tính tiền lịch sự tại quán ăn.",
                        vi: "Bạn có thể mang hóa đơn ra cho chúng mình được không?",
                        sampleCasual: "Could you bring us the bill, please?",
                        sampleFormal: "Could you please bring us the bill?",
                        ipa: "/kʊd juː brɪŋ ʌs ðə bɪl pliːz/",
                        grammarHint: "Dùng 'Could you bring us' + 'the bill, please?' (tân ngữ đại từ 'us' đứng ngay sau 'bring').",
                        hints: [
                            {
                                "en": "bring",
                                "vi": "mang ra",
                                "hintForm": "bring",
                                "lemma": "bring",
                                "hintVi": "mang ra",
                                "lemmaVi": "mang ra"
                            },
                            {
                                "en": "bill",
                                "vi": "hóa đơn",
                                "hintForm": "bill",
                                "lemma": "bill",
                                "hintVi": "hóa đơn",
                                "lemmaVi": "hóa đơn"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Could you bring us the check, please?" }
                        ],
                        keywords: ["could", "bring", "us", "bill", "please"],
                        aiExplanation: {
                            "context_summary": "Câu nói dùng mọi lúc khi kết thúc bữa ăn ở quán cà phê hay nhà hàng nước ngoài.",
                            "grammar_points": [
                                "'the bill' phổ biến toàn cầu (đặc biệt ở Anh/Úc), còn ở Mỹ người ta cũng rất hay nói 'the check' ('Could we have the check, please?').",
                                "Đặt ', please?' ở cuối giúp câu nhờ vả luôn lịch sự và dễ mến."
                            ],
                            "native_alternatives": [
                                { "en": "Excuse me, could we get the check when you have a moment?", "note_vi": "Cách gọi tính tiền cực kỳ lịch thiệp ở nhà hàng Mỹ." }
                            ],
                            "pro_tip": "Đừng chỉ gọi trống không 'Bill, please!' khi có thể nói đủ một câu ngắn 'Could you bring us the bill, please?'."
                        }
                    },
                    {
                        id: "st5_05_11",
                        context: "Tình huống 11/15 • Nhờ người đi đường chụp ảnh kỷ niệm khi đi du lịch",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'Could you take a photo of us...?' khi muốn nhờ người lạ giúp lúc đi tham quan.",
                        vi: "Bạn có thể chụp giúp chúng mình một bức ảnh ở đây không?",
                        sampleCasual: "Could you take a photo of us here?",
                        sampleFormal: "Excuse me, could you take a photo of us here?",
                        ipa: "/kʊd juː teɪk ə ˈfoʊtoʊ əv ʌs hɪr/",
                        grammarHint: "Chụp ảnh ai dùng cụm chuẩn 'take a photo of [ai đó]' (giới từ 'of', không dùng 'for') + 'here?'.",
                        hints: [
                            {
                                "en": "take a photo",
                                "vi": "chụp một bức ảnh",
                                "hintForm": "take a photo",
                                "lemma": "take a photo",
                                "hintVi": "chụp một bức ảnh",
                                "lemmaVi": "chụp một bức ảnh"
                            },
                            {
                                "en": "here",
                                "vi": "ở đây",
                                "hintForm": "here",
                                "lemma": "here",
                                "hintVi": "ở đây",
                                "lemmaVi": "ở đây"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Could you take a picture of us here?" }
                        ],
                        keywords: ["could", "take", "photo", "us", "here"],
                        aiExplanation: {
                            "context_summary": "Câu giao tiếp du lịch siêu thực tế khi đi chơi cùng gia đình hoặc nhóm bạn.",
                            "grammar_points": [
                                "Cụm động từ cố định: 'take a photo / take a picture' (không dùng 'make a photo' hay 'capture a photo' trong văn nói).",
                                "Chụp ảnh ai đó luôn dùng giới từ 'of': 'take a photo of us'."
                            ],
                            "native_alternatives": [
                                { "en": "Excuse me, would you mind taking a quick photo of us?", "note_vi": "Cách nhờ cực kỳ lịch sự với người lạ." }
                            ],
                            "pro_tip": "Nhớ nói kèm 'Excuse me' ở đầu và 'Thank you so much!' sau khi họ chụp xong để tạo ấn tượng tốt."
                        }
                    },
                    {
                        id: "st5_05_12",
                        context: "Tình huống 12/15 • Nhờ đồng nghiệp gửi bản tài liệu mới nhất",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'Could you send me... by email?' để nhờ chuyển tài liệu lịch sự trong công việc.",
                        vi: "Bạn có thể gửi cho mình tệp tin đã cập nhật qua email không?",
                        sampleCasual: "Could you send me the updated file by email?",
                        sampleFormal: "Could you please send me the updated file by email?",
                        ipa: "/kʊd juː send miː ði ˌʌpˈdeɪtɪd faɪl baɪ ˈiːmeɪl/",
                        grammarHint: "Dùng 'send me' (không cần 'to') + 'the updated file' + 'by email?' (qua email dùng 'by').",
                        hints: [
                            {
                                "en": "send",
                                "vi": "gửi",
                                "hintForm": "send",
                                "lemma": "send",
                                "hintVi": "gửi",
                                "lemmaVi": "gửi"
                            },
                            {
                                "en": "updated file",
                                "vi": "tệp tin đã cập nhật",
                                "hintForm": "updated file",
                                "lemma": "updated file",
                                "hintVi": "tệp tin đã cập nhật",
                                "lemmaVi": "tệp tin đã cập nhật"
                            },
                            {
                                "en": "by email",
                                "vi": "qua email",
                                "hintForm": "by email",
                                "lemma": "by email",
                                "hintVi": "qua email",
                                "lemmaVi": "qua email"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Could you email me the updated file?" }
                        ],
                        keywords: ["could", "send", "updated", "file", "email"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu giao tiếp văn phòng dùng hằng ngày khi phối hợp chỉnh sửa tài liệu.",
                            "grammar_points": [
                                "'updated' là quá khứ phân từ dùng như tính từ mang nghĩa 'đã được cập nhật' ('the updated file', 'the updated schedule').",
                                "Cụm chỉ phương thức gửi: 'by email', 'by phone', 'by message' (không có 'an/the' sau 'by')."
                            ],
                            "native_alternatives": [
                                { "en": "Could you shoot me the latest version of the file via email?", "note_vi": "'shoot me...' là cách nói thân mật rất phổ biến giữa đồng nghiệp trẻ." }
                            ],
                            "pro_tip": "Bạn cũng có thể dùng 'email' như động từ cho siêu gọn: 'Could you email me the updated file?'."
                        }
                    },
                    {
                        id: "st5_05_13",
                        context: "Tình huống 13/15 • Nhờ đồng nghiệp xem qua hợp đồng trước khi gửi khách",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'Could you help me + V nguyên mẫu?' để nhờ cộng sự hỗ trợ kiểm tra nhanh công việc.",
                        vi: "Bạn có thể giúp mình kiểm tra nhanh bản hợp đồng này không?",
                        sampleCasual: "Could you help me check this contract quickly?",
                        sampleFormal: "Could you help me review this contract briefly?",
                        ipa: "/kʊd juː help miː tʃek ðɪs ˈkɒntrækt ˈkwɪkli/",
                        grammarHint: "Dùng 'Could you help me check' (không thêm 'to') + 'this contract quickly?'.",
                        hints: [
                            {
                                "en": "check",
                                "vi": "kiểm tra",
                                "hintForm": "check",
                                "lemma": "check",
                                "hintVi": "kiểm tra",
                                "lemmaVi": "kiểm tra"
                            },
                            {
                                "en": "contract",
                                "vi": "bản hợp đồng",
                                "hintForm": "contract",
                                "lemma": "contract",
                                "hintVi": "bản hợp đồng",
                                "lemmaVi": "bản hợp đồng"
                            },
                            {
                                "en": "quickly",
                                "vi": "nhanh chóng",
                                "hintForm": "quickly",
                                "lemma": "quickly",
                                "hintVi": "nhanh chóng",
                                "lemmaVi": "nhanh chóng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Could you help me review this contract quickly?" }
                        ],
                        keywords: ["could", "help", "check", "contract", "quickly"],
                        aiExplanation: {
                            "context_summary": "Câu nhờ kiểm tra chéo gọn gàng, lịch sự trong môi trường làm việc chuyên nghiệp.",
                            "grammar_points": [
                                "Cấu trúc 'Could you help me + V nguyên mẫu?' giúp lời nhờ vả rõ ràng và tôn trọng thời gian của đồng nghiệp.",
                                "Trạng từ 'quickly' bổ nghĩa cho động từ 'check', đặt gọn ở cuối câu."
                            ],
                            "native_alternatives": [
                                { "en": "Could you take a quick look at this contract for me?", "note_vi": "'take a quick look at' nghe cực kỳ nhẹ nhàng và tự nhiên." }
                            ],
                            "pro_tip": "Danh từ 'contract' (bản hợp đồng) nhấn âm 1: /ˈkɒntrækt/."
                        }
                    },
                    {
                        id: "st5_05_14",
                        context: "Tình huống 14/15 • Hỏi đường đến hiệu thuốc khi đang đi du lịch",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'Could you tell me the way to...?' để hỏi đường lịch sự ở nơi xa lạ.",
                        vi: "Bạn có thể chỉ giúp mình đường đến hiệu thuốc gần nhất không?",
                        sampleCasual: "Could you tell me the way to the nearest pharmacy?",
                        sampleFormal: "Excuse me, could you tell me the way to the nearest pharmacy?",
                        ipa: "/kʊd juː tel miː ðə weɪ tə ðə ˈnɪrɪst ˈfɑːrməsi/",
                        grammarHint: "Dùng cụm cố định 'the way to' (đường đến) + so sánh nhất 'the nearest pharmacy?' (hiệu thuốc gần nhất).",
                        hints: [
                            {
                                "en": "the way to",
                                "vi": "đường đến",
                                "hintForm": "the way to",
                                "lemma": "the way to",
                                "hintVi": "đường đến",
                                "lemmaVi": "đường đến"
                            },
                            {
                                "en": "nearest",
                                "vi": "gần nhất",
                                "hintForm": "nearest",
                                "lemma": "nearest",
                                "hintVi": "gần nhất",
                                "lemmaVi": "gần nhất"
                            },
                            {
                                "en": "pharmacy",
                                "vi": "hiệu thuốc",
                                "hintForm": "pharmacy",
                                "lemma": "pharmacy",
                                "hintVi": "hiệu thuốc",
                                "lemmaVi": "hiệu thuốc"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Could you tell me how to get to the nearest pharmacy?" }
                        ],
                        keywords: ["could", "tell", "way", "nearest", "pharmacy"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi đường lịch sự và cực kỳ quan trọng khi cần tìm địa điểm thiết yếu ở nước ngoài.",
                            "grammar_points": [
                                "Cụm chuẩn hỏi đường: 'tell me the way to [địa điểm]' hoặc 'tell me how to get to [địa điểm]'.",
                                "Luôn có mạo từ 'the' trước so sánh nhất: 'the nearest pharmacy'."
                            ],
                            "native_alternatives": [
                                { "en": "Excuse me, could you point me toward the nearest pharmacy?", "note_vi": "Cách hỏi tự nhiên của người bản xứ khi cần chỉ hướng nhanh." }
                            ],
                            "pro_tip": "Nhớ ghép chữ 'ph' trong 'pharmacy' đọc thành âm /f/: /ˈfɑːrməsi/."
                        }
                    },
                    {
                        id: "st5_05_15",
                        context: "Tình huống 15/15 • Nhờ người phỏng vấn nhắc lại câu hỏi khi chưa nghe rõ",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "interview",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'Could you repeat..., please?' để xử lý bình tĩnh, lịch sự khi nghe sót ý trong phỏng vấn.",
                        vi: "Bạn có thể nhắc lại câu hỏi vừa rồi giúp mình được không?",
                        sampleCasual: "Could you repeat the last question, please?",
                        sampleFormal: "Could you please repeat the last question?",
                        ipa: "/kʊd juː rɪˈpiːt ðə læst ˈkwestʃən pliːz/",
                        grammarHint: "Động từ 'repeat' đã mang nghĩa 'nhắc lại' nên KHÔNG thêm 'again' ở sau ('repeat the last question, please?').",
                        hints: [
                            {
                                "en": "repeat",
                                "vi": "nhắc lại, lặp lại",
                                "hintForm": "repeat",
                                "lemma": "repeat",
                                "hintVi": "nhắc lại, lặp lại",
                                "lemmaVi": "nhắc lại, lặp lại"
                            },
                            {
                                "en": "last question",
                                "vi": "câu hỏi vừa rồi",
                                "hintForm": "last question",
                                "lemma": "last question",
                                "hintVi": "câu hỏi vừa rồi",
                                "lemmaVi": "câu hỏi vừa rồi"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Could you say that last question again, please?" }
                        ],
                        keywords: ["could", "repeat", "last", "question", "please"],
                        aiExplanation: {
                            "context_summary": "Câu chữa cháy cực kỳ chuyên nghiệp khi họp online bị giật mạng hoặc nghe chưa rõ trong phỏng vấn.",
                            "grammar_points": [
                                "Tránh lỗi lặp nghĩa phổ biến: nói 'repeat the question' hoặc 'say the question again' — KHÔNG nói 'repeat again'.",
                                "'the last question' trong hội thoại mang nghĩa 'câu hỏi gần nhất / câu vừa mới hỏi'."
                            ],
                            "native_alternatives": [
                                { "en": "Sorry, I didn't quite catch that — could you repeat the question, please?", "note_vi": "'I didn't quite catch that' là cách nói cực kỳ tự nhiên và lịch thiệp." }
                            ],
                            "pro_tip": "Trong phỏng vấn, nhờ nhắc lại câu hỏi bằng giọng bình tĩnh sẽ ghi điểm tốt hơn nhiều so với đoán mò và trả lời lạc đề."
                        }
                    }
                ]
            },
            // =========================================================================
            // TRẠM 6: LỜI MỜI LỊCH SỰ, NHẬN LỜI & TỪ CHỐI KHÉO (WOULD YOU LIKE TO, I'D LOVE TO, I'M AFRAID I CAN'T)
            // =========================================================================
            {
                id: "struct_polite_invitations_accept_decline",
                number: 30,
                stageId: "stage_5",
                stage: "Chặng 5: Khả năng, Nghĩa vụ & Lời khuyên",
                orderInStage: 6,
                level: "A2",
                topics: ["daily", "office", "food_shop", "travel"],
                title: "Lời mời lịch sự, Nhận lời & Từ chối khéo (Would you like to, I'd love to, I'm afraid I can't)",
                shortName: "Lời mời, Nhận lời & Từ chối khéo",
                formula: "Would you like (to + V / N)?  |  I'd love to (+ V)  |  I'm afraid I can't + V",
                description: "Dùng để mời ai đó đi ăn, tham gia sự kiện hoặc chuyến đi một cách lịch sự, đồng thời biết cách nhận lời hào hứng hoặc từ chối khéo léo không gây mất lòng.",
                tips: [
                    "Phân biệt hai dạng lời mời: mời làm hoạt động dùng 'Would you like to + V nguyên mẫu?', còn mời đồ ăn/thức uống dùng thẳng 'Would you like + danh từ?' ('Would you like a piece of cake?').",
                    "Khi nhận lời, 'I'd love to' ('I would love to') ấm áp và tự nhiên hơn nhiều so với 'Yes, I want'.",
                    "Khi từ chối, mở đầu bằng 'I'm afraid I can't...' hoặc 'I'd love to, but I can't...' kèm một lý do ngắn sẽ cực kỳ tinh tế và lịch sự."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st5_06_01",
                        context: "Tình huống 1/15 • Mời bạn bè đi uống cà phê cuối tuần",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A1",
                        topic: "daily",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'Would you like to + V nguyên mẫu?' để đưa ra lời mời nhẹ nhàng, lịch sự.",
                        vi: "Cuối tuần này bạn có muốn đi uống cà phê cùng mình không?",
                        sampleCasual: "Would you like to have coffee with me this weekend?",
                        sampleFormal: "Would you like to have coffee with me this weekend?",
                        ipa: "/wʊd juː laɪk tə hæv ˈkɒfi wɪð miː ðɪs ˈwiːkend/",
                        grammarHint: "Sau 'Would you like' phải có 'to' trước động từ 'have coffee', và không dùng 'on' trước 'this weekend'.",
                        hints: [
                            {
                                "en": "have coffee",
                                "vi": "uống cà phê",
                                "hintForm": "have coffee",
                                "lemma": "have coffee",
                                "hintVi": "uống cà phê",
                                "lemmaVi": "uống cà phê"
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
                            { label: "Tự nhiên khác", en: "Would you like to grab coffee with me this weekend?" }
                        ],
                        keywords: ["would", "like", "have", "coffee", "weekend"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu mời gặp mặt thân thiện, lịch sự, dùng được cho cả bạn mới quen lẫn đồng nghiệp.",
                            "grammar_points": [
                                "'Would you like to + V?' lịch sự và tinh tế hơn hẳn 'Do you want to + V?' khi mời người khác.",
                                "Không đặt giới từ 'on/at' trước các cụm có 'this / next / last' ('this weekend', 'next Friday')."
                            ],
                            "native_alternatives": [
                                { "en": "Would you like to catch up over coffee this weekend?", "note_vi": "'catch up over coffee' = gặp uống cà phê hỏi thăm chuyện dạo này." }
                            ],
                            "pro_tip": "Phân biệt rõ: 'Do you like coffee?' (hỏi sở thích chung) khác hoàn toàn 'Would you like coffee?' (lời mời ngay lúc này/dịp cụ thể)."
                        }
                    },
                    {
                        id: "st5_06_02",
                        context: "Tình huống 2/15 • Mời bạn bè qua nhà dùng bữa tối cuối tuần",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A1",
                        topic: "food_shop",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'Would you like to come over for dinner...?' — cụm bản xứ chuẩn khi mời khách tới nhà chơi.",
                        vi: "Thứ Bảy này bạn có muốn qua nhà mình ăn tối không?",
                        sampleCasual: "Would you like to come over for dinner this Saturday?",
                        sampleFormal: "Would you like to come over for dinner this Saturday?",
                        ipa: "/wʊd juː laɪk tə kʌm ˈoʊvər fər ˈdɪnər ðɪs ˈsætərdeɪ/",
                        grammarHint: "Dùng cụm động từ 'come over' (ghé qua nhà chơi) + 'for dinner this Saturday?'.",
                        hints: [
                            {
                                "en": "come over",
                                "vi": "ghé qua nhà chơi",
                                "hintForm": "come over",
                                "lemma": "come over",
                                "hintVi": "ghé qua nhà chơi",
                                "lemmaVi": "ghé qua nhà chơi"
                            },
                            {
                                "en": "for dinner",
                                "vi": "ăn tối",
                                "hintForm": "for dinner",
                                "lemma": "for dinner",
                                "hintVi": "ăn tối",
                                "lemmaVi": "ăn tối"
                            },
                            {
                                "en": "this Saturday",
                                "vi": "thứ Bảy này",
                                "hintForm": "this Saturday",
                                "lemma": "this Saturday",
                                "hintVi": "thứ Bảy này",
                                "lemmaVi": "thứ Bảy này"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Would you like to come to my house for dinner this Saturday?" }
                        ],
                        keywords: ["would", "like", "come", "over", "dinner", "saturday"],
                        aiExplanation: {
                            "context_summary": "Cách mời bạn đến nhà ăn cơm cực kỳ tự nhiên, ấm cúng kiểu người bản xứ.",
                            "grammar_points": [
                                "'come over' đã bao hàm nghĩa 'đến nhà tôi chơi' nên không cần thêm 'to my house' cho dài dòng.",
                                "Cụm cố định: 'come over for dinner / lunch / coffee'."
                            ],
                            "native_alternatives": [
                                { "en": "We'd love to have you over for dinner this Saturday.", "note_vi": "'have someone over' là cách mời khách đến nhà rất nồng hậu." }
                            ],
                            "pro_tip": "Trước 'this Saturday' không dùng 'on', nhưng nếu bỏ 'this' thì dùng 'on Saturday'."
                        }
                    },
                    {
                        id: "st5_06_03",
                        context: "Tình huống 3/15 • Mời khách dùng thêm bánh ngọt tại buổi trà chiều",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A1",
                        topic: "food_shop",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'Would you like + danh từ?' (không có 'to') khi mời đồ ăn hoặc thức uống.",
                        vi: "Bạn có muốn dùng một miếng bánh ngọt cùng trà không?",
                        sampleCasual: "Would you like a piece of cake with your tea?",
                        sampleFormal: "Would you like a piece of cake with your tea?",
                        ipa: "/wʊd juː laɪk ə piːs əv keɪk wɪð jʊr tiː/",
                        grammarHint: "Sau 'Would you like' đi thẳng cụm danh từ 'a piece of cake' (không có 'to') + 'with your tea?'.",
                        hints: [
                            {
                                "en": "piece of cake",
                                "vi": "miếng bánh ngọt",
                                "hintForm": "piece of cake",
                                "lemma": "piece of cake",
                                "hintVi": "miếng bánh ngọt",
                                "lemmaVi": "miếng bánh ngọt"
                            },
                            {
                                "en": "tea",
                                "vi": "trà",
                                "hintForm": "tea",
                                "lemma": "tea",
                                "hintVi": "trà",
                                "lemmaVi": "trà"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Would you like a slice of cake with your tea?" }
                        ],
                        keywords: ["would", "like", "piece", "cake", "tea"],
                        aiExplanation: {
                            "context_summary": "Câu tiếp khách lịch sự khi mời đồ ăn nhẹ đi kèm trà hoặc cà phê.",
                            "grammar_points": [
                                "Khi mời vật/đồ ăn, không cần động từ 'eat/have': nói gọn 'Would you like a piece of cake?'.",
                                "Đơn vị đếm cho bánh ngọt cắt miếng là 'a piece of cake' hoặc 'a slice of cake'."
                            ],
                            "native_alternatives": [
                                { "en": "Can I get you a slice of cake to go with your tea?", "note_vi": "Cách mời thân thiện của nhân viên quán cà phê hoặc chủ nhà." }
                            ],
                            "pro_tip": "Phát âm 'piece' giống hệt 'peace': /piːs/ (âm /iː/ dài)."
                        }
                    },
                    {
                        id: "st5_06_04",
                        context: "Tình huống 4/15 • Rủ bạn đi xem buổi hòa nhạc tối cuối tuần",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'Would you like to go to... with us on [thứ]?' để mời tham gia sự kiện giải trí.",
                        vi: "Thứ Sáu này bạn có muốn đi xem một buổi hòa nhạc với chúng mình không?",
                        sampleCasual: "Would you like to go to a concert with us on Friday?",
                        sampleFormal: "Would you like to attend a concert with us on Friday?",
                        ipa: "/wʊd juː laɪk tə ɡoʊ tuː ə ˈkɒnsərt wɪð ʌs ɒn ˈfraɪdeɪ/",
                        grammarHint: "Dùng 'go to a concert' (nhớ giới từ 'to' và mạo từ 'a') + 'with us on Friday?'.",
                        hints: [
                            {
                                "en": "concert",
                                "vi": "buổi hòa nhạc",
                                "hintForm": "concert",
                                "lemma": "concert",
                                "hintVi": "buổi hòa nhạc",
                                "lemmaVi": "buổi hòa nhạc"
                            },
                            {
                                "en": "Friday",
                                "vi": "thứ Sáu",
                                "hintForm": "Friday",
                                "lemma": "Friday",
                                "hintVi": "thứ Sáu",
                                "lemmaVi": "thứ Sáu"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Would you like to come to a concert with us on Friday?" }
                        ],
                        keywords: ["would", "like", "go", "concert", "friday"],
                        aiExplanation: {
                            "context_summary": "Câu mời đi chơi cuối tuần hào hứng khi bạn có sẵn vé hoặc rủ bạn lập nhóm đi xem nhạc.",
                            "grammar_points": [
                                "Trước thứ trong tuần luôn dùng giới từ 'on' ('on Friday').",
                                "Đại từ tân ngữ sau giới từ 'with' là 'us' ('with us', không dùng 'with we')."
                            ],
                            "native_alternatives": [
                                { "en": "We're going to a concert on Friday — would you like to come along?", "note_vi": "'come along' = đi cùng cho vui, rất tự nhiên trong văn nói." }
                            ],
                            "pro_tip": "Phát âm 'concert' nhấn âm 1: /ˈkɒnsərt/."
                        }
                    },
                    {
                        id: "st5_06_05",
                        context: "Tình huống 5/15 • Mời đồng nghiệp mới đi ăn trưa làm quen",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'Would you like to join [ai] for [bữa ăn]?' để mời đồng nghiệp một cách cởi mở.",
                        vi: "Trưa nay bạn có muốn đi ăn trưa cùng nhóm của chúng mình không?",
                        sampleCasual: "Would you like to join our team for lunch today?",
                        sampleFormal: "Would you like to join our team for lunch today?",
                        ipa: "/wʊd juː laɪk tə dʒɔɪn ˈaʊər tiːm fər lʌntʃ təˈdeɪ/",
                        grammarHint: "Dùng cụm chuẩn 'join our team for lunch' (không dùng 'with' sau 'join') + 'today?'.",
                        hints: [
                            {
                                "en": "join our team",
                                "vi": "tham gia cùng nhóm mình",
                                "hintForm": "join our team",
                                "lemma": "join our team",
                                "hintVi": "tham gia cùng nhóm mình",
                                "lemmaVi": "tham gia cùng nhóm mình"
                            },
                            {
                                "en": "for lunch",
                                "vi": "ăn trưa",
                                "hintForm": "for lunch",
                                "lemma": "for lunch",
                                "hintVi": "ăn trưa",
                                "lemmaVi": "ăn trưa"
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
                            { label: "Tự nhiên khác", en: "Would you like to have lunch with our team today?" }
                        ],
                        keywords: ["would", "like", "join", "team", "lunch", "today"],
                        aiExplanation: {
                            "context_summary": "Câu mời tạo thiện cảm cực tốt trong môi trường công sở, nhất là khi chào đón nhân sự mới.",
                            "grammar_points": [
                                "Động từ 'join' đi trực tiếp với tân ngữ ('join our team', 'join us') — tuyệt đối không nói 'join with our team'.",
                                "Cụm 'join [ai đó] for lunch / dinner / coffee' ngắn gọn và cực kỳ tự nhiên."
                            ],
                            "native_alternatives": [
                                { "en": "Our team is heading out for lunch — want to join us?", "note_vi": "Cách rủ thân mật giữa đồng nghiệp cùng phòng." }
                            ],
                            "pro_tip": "Nhớ nguyên tắc vàng: 'join someone' (không có 'with'), còn 'go / have lunch with someone' mới có 'with'."
                        }
                    },
                    {
                        id: "st5_06_06",
                        context: "Tình huống 6/15 • Mời bạn tham gia chuyến đi biển trong ngày",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'Would you like to go on a day trip to...?' để mời bạn đi du lịch ngắn ngày.",
                        vi: "Bạn có muốn đi một chuyến dã ngoại trong ngày ra biển không?",
                        sampleCasual: "Would you like to go on a day trip to the beach?",
                        sampleFormal: "Would you like to go on a day trip to the beach?",
                        ipa: "/wʊd juː laɪk tə ɡoʊ ɒn ə deɪ trɪp tə ðə biːtʃ/",
                        grammarHint: "Đi du lịch/chuyến đi dùng cụm 'go on a day trip' (giới từ 'on') + 'to the beach?'.",
                        hints: [
                            {
                                "en": "day trip",
                                "vi": "chuyến đi trong ngày",
                                "hintForm": "day trip",
                                "lemma": "day trip",
                                "hintVi": "chuyến đi trong ngày",
                                "lemmaVi": "chuyến đi trong ngày"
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
                            { label: "Tự nhiên khác", en: "Would you like to take a day trip to the beach?" }
                        ],
                        keywords: ["would", "like", "go", "day", "trip", "beach"],
                        aiExplanation: {
                            "context_summary": "Câu rủ đi chơi cuối tuần cực kỳ phổ biến khi lên kế hoạch đi xa trong ngày.",
                            "grammar_points": [
                                "Cụm cố định đi với 'trip': 'go on a trip' hoặc 'take a trip' (không dùng 'go a trip').",
                                "'a day trip' là chuyến đi chơi sáng đi tối về trong cùng một ngày."
                            ],
                            "native_alternatives": [
                                { "en": "Would you be up for a quick day trip to the beach?", "note_vi": "'be up for' = có hứng thú tham gia — cụm bản xứ rất tự nhiên." }
                            ],
                            "pro_tip": "Chú ý phát âm 'beach' có âm /iː/ kéo dài rõ (/biːtʃ/) để tránh nhầm với từ nhạy cảm có âm /ɪ/ ngắn."
                        }
                    },
                    {
                        id: "st5_06_07",
                        context: "Tình huống 7/15 • Vui vẻ nhận lời mời đi chơi của bạn",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A1",
                        topic: "daily",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'I'd love to + V' kết hợp lời cảm ơn 'thank you for + V-ing' để đáp lại lời mời nồng nhiệt.",
                        vi: "Mình rất muốn đi, cảm ơn bạn đã mời mình nhé.",
                        sampleCasual: "I'd love to go, thank you for inviting me.",
                        sampleFormal: "I would love to go, thank you for inviting me.",
                        ipa: "/aɪd lʌv tə ɡoʊ θæŋk juː fər ɪnˈvaɪtɪŋ miː/",
                        grammarHint: "Dùng 'I'd love to go' + 'thank you for inviting me' (sau giới từ 'for' phải chia V-ing: 'inviting').",
                        hints: [
                            {
                                "en": "love to go",
                                "vi": "rất muốn đi",
                                "hintForm": "love to go",
                                "lemma": "love to go",
                                "hintVi": "rất muốn đi",
                                "lemmaVi": "rất muốn đi"
                            },
                            {
                                "en": "inviting",
                                "vi": "mời",
                                "hintForm": "inviting",
                                "lemma": "invite",
                                "hintVi": "mời",
                                "lemmaVi": "mời"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I'd love to go, thanks for inviting me." }
                        ],
                        keywords: ["i'd", "love", "go", "thank", "inviting"],
                        aiExplanation: {
                            "context_summary": "Câu nhận lời vừa ấm áp vừa lịch thiệp, áp dụng được cho gần như mọi lời mời trong cuộc sống.",
                            "grammar_points": [
                                "'I'd love to' là viết tắt của 'I would love to' — cách nhận lời tự nhiên nhất trong tiếng Anh.",
                                "Sau 'thank you for / thanks for' động từ luôn thêm '-ing': 'thank you for inviting me'."
                            ],
                            "native_alternatives": [
                                { "en": "I'd love to — thanks so much for asking me!", "note_vi": "Cách đáp lại cực kỳ thân thiện giữa bạn bè." }
                            ],
                            "pro_tip": "Khi nói nhanh, có thể dừng ngắn gọn ở 'I'd love to!' (nhớ giữ chữ 'to', không bỏ thành 'I'd love')."
                        }
                    },
                    {
                        id: "st5_06_08",
                        context: "Tình huống 8/15 • Nhận lời mời ăn tối cùng gia đình bạn",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "food_shop",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'I'd love to join... for dinner' để nhận lời mời ăn tối một cách chân thành.",
                        vi: "Mình rất muốn ăn tối cùng gia đình bạn vào thứ Bảy này.",
                        sampleCasual: "I'd love to join your family for dinner this Saturday.",
                        sampleFormal: "I would love to join your family for dinner this Saturday.",
                        ipa: "/aɪd lʌv tə dʒɔɪn jʊr ˈfæməli fər ˈdɪnər ðɪs ˈsætərdeɪ/",
                        grammarHint: "Dùng 'I'd love to join your family' (không có 'with') + 'for dinner this Saturday'.",
                        hints: [
                            {
                                "en": "join your family",
                                "vi": "tham gia cùng gia đình bạn",
                                "hintForm": "join your family",
                                "lemma": "join your family",
                                "hintVi": "tham gia cùng gia đình bạn",
                                "lemmaVi": "tham gia cùng gia đình bạn"
                            },
                            {
                                "en": "for dinner",
                                "vi": "ăn tối",
                                "hintForm": "for dinner",
                                "lemma": "for dinner",
                                "hintVi": "ăn tối",
                                "lemmaVi": "ăn tối"
                            },
                            {
                                "en": "this Saturday",
                                "vi": "thứ Bảy này",
                                "hintForm": "this Saturday",
                                "lemma": "this Saturday",
                                "hintVi": "thứ Bảy này",
                                "lemmaVi": "thứ Bảy này"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I'd love to have dinner with your family this Saturday." }
                        ],
                        keywords: ["i'd", "love", "join", "family", "dinner", "saturday"],
                        aiExplanation: {
                            "context_summary": "Câu đáp lại rất lịch sự và gần gũi khi được mời đến dùng bữa cùng gia đình bạn bè hoặc đối tác.",
                            "grammar_points": [
                                "Cấu trúc 'I'd love to + V nguyên mẫu' giữ nguyên động từ 'join'.",
                                "Nhắc lại mốc thời gian ('this Saturday') giúp hai bên xác nhận lại lịch hẹn rõ ràng."
                            ],
                            "native_alternatives": [
                                { "en": "I'd be delighted to join your family for dinner this Saturday.", "note_vi": "'I'd be delighted to' rất lịch sự khi nhận lời mời từ người lớn tuổi hoặc đối tác." }
                            ],
                            "pro_tip": "Sau khi nhận lời mời ăn tối tại nhà, bạn có thể hỏi thêm một câu tinh tế: 'Can I bring anything?' (Mình có thể mang theo gì không?)."
                        }
                    },
                    {
                        id: "st5_06_09",
                        context: "Tình huống 9/15 • Hào hứng đồng ý lời rủ ăn trưa ở công ty",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Kết hợp 'That sounds great' với 'I'd love to...' để bày tỏ sự hào hứng khi nhận lời.",
                        vi: "Nghe tuyệt đấy, và mình rất muốn ăn trưa cùng mọi người.",
                        sampleCasual: "That sounds great, and I'd love to join everyone for lunch.",
                        sampleFormal: "That sounds great, and I would love to join everyone for lunch.",
                        ipa: "/ðæt saʊndz ɡreɪt ənd aɪd lʌv tə dʒɔɪn ˈevriwʌn fər lʌntʃ/",
                        grammarHint: "Chủ ngữ số ít 'That' chia động từ 'sounds' thêm '-s' ('That sounds great') + 'I'd love to join everyone for lunch'.",
                        hints: [
                            {
                                "en": "sounds great",
                                "vi": "nghe tuyệt đấy",
                                "hintForm": "sounds great",
                                "lemma": "sounds great",
                                "hintVi": "nghe tuyệt đấy",
                                "lemmaVi": "nghe tuyệt đấy"
                            },
                            {
                                "en": "join everyone",
                                "vi": "tham gia cùng mọi người",
                                "hintForm": "join everyone",
                                "lemma": "join everyone",
                                "hintVi": "tham gia cùng mọi người",
                                "lemmaVi": "tham gia cùng mọi người"
                            },
                            {
                                "en": "for lunch",
                                "vi": "ăn trưa",
                                "hintForm": "for lunch",
                                "lemma": "for lunch",
                                "hintVi": "ăn trưa",
                                "lemmaVi": "ăn trưa"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "That sounds great, and I'd love to have lunch with everyone." }
                        ],
                        keywords: ["sounds", "great", "i'd", "love", "join", "everyone", "lunch"],
                        aiExplanation: {
                            "context_summary": "Câu phản hồi cực kỳ tích cực, năng động khi đồng nghiệp rủ đi ăn trưa hoặc hoạt động nhóm.",
                            "grammar_points": [
                                "'That sounds + tính từ' ('That sounds great / wonderful / fun') là cụm cửa miệng không thể thiếu để hưởng ứng ý tưởng hay lời mời.",
                                "Nhớ chia '-s' ở 'sounds' vì chủ ngữ là 'That' (số ít)."
                            ],
                            "native_alternatives": [
                                { "en": "Sounds awesome — count me in for lunch!", "note_vi": "'count me in' = tính mình một suất nhé — cực kỳ bản xứ." }
                            ],
                            "pro_tip": "Phát âm rõ âm cuối /dz/ của 'sounds': /saʊndz/."
                        }
                    },
                    {
                        id: "st5_06_10",
                        context: "Tình huống 10/15 • Xác nhận tham dự tiệc chia tay đồng nghiệp",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'I'd love to come to...' kèm tên sự kiện và mốc thời gian cụ thể.",
                        vi: "Mình rất muốn đến bữa tiệc chia tay của cô ấy vào tối mai.",
                        sampleCasual: "I'd love to come to her farewell party tomorrow evening.",
                        sampleFormal: "I would love to attend her farewell party tomorrow evening.",
                        ipa: "/aɪd lʌv tə kʌm tə hɜːr ˌferˈwel ˈpɑːrti təˈmɒroʊ ˈiːvnɪŋ/",
                        grammarHint: "Dùng 'come to her farewell party' + 'tomorrow evening' (không dùng 'in' trước 'tomorrow evening').",
                        hints: [
                            {
                                "en": "farewell party",
                                "vi": "bữa tiệc chia tay",
                                "hintForm": "farewell party",
                                "lemma": "farewell party",
                                "hintVi": "bữa tiệc chia tay",
                                "lemmaVi": "bữa tiệc chia tay"
                            },
                            {
                                "en": "tomorrow evening",
                                "vi": "tối mai",
                                "hintForm": "tomorrow evening",
                                "lemma": "tomorrow evening",
                                "hintVi": "tối mai",
                                "lemmaVi": "tối mai"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I'd love to go to her farewell party tomorrow evening." }
                        ],
                        keywords: ["i'd", "love", "come", "farewell", "party", "tomorrow", "evening"],
                        aiExplanation: {
                            "context_summary": "Câu xác nhận tham dự sự kiện công ty hoặc tiệc riêng gọn gàng, lịch sự.",
                            "grammar_points": [
                                "'farewell party' (hoặc 'goodbye party') dùng cho tiệc chia tay đồng nghiệp chuyển công tác hoặc bạn đi xa.",
                                "Trong câu nhận lời mời, dùng 'come to' khi hướng về nơi người mời tổ chức."
                            ],
                            "native_alternatives": [
                                { "en": "I wouldn't miss her farewell party tomorrow evening.", "note_vi": "'I wouldn't miss it' = Chắc chắn mình sẽ không bỏ lỡ đâu (rất tình cảm)." }
                            ],
                            "pro_tip": "Phát âm 'farewell' nhấn âm 2: /ˌferˈwel/."
                        }
                    },
                    {
                        id: "st5_06_11",
                        context: "Tình huống 11/15 • Từ chối khéo lời rủ đi chơi tối nay vì đã có hẹn",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A1",
                        topic: "daily",
                        tense: "present",
                        form: "negative",
                        explanation: "Dùng 'I'm afraid I can't + V' kèm lý do 'because I have other plans' để từ chối mềm mỏng.",
                        vi: "Mình e là tối nay mình không thể đến vì đã có kế hoạch khác rồi.",
                        sampleCasual: "I'm afraid I can't come tonight because I have other plans.",
                        sampleFormal: "I am afraid I cannot come tonight because I have other plans.",
                        ipa: "/aɪm əˈfreɪd aɪ kænt kʌm təˈnaɪt bɪˈkɒz aɪ hæv ˈʌðər plænz/",
                        grammarHint: "Mở đầu lịch sự bằng 'I'm afraid I can't come tonight' + 'because I have other plans' (số nhiều 'plans').",
                        hints: [
                            {
                                "en": "afraid",
                                "vi": "e rằng, rất tiếc",
                                "hintForm": "afraid",
                                "lemma": "afraid",
                                "hintVi": "e rằng, rất tiếc",
                                "lemmaVi": "e rằng, rất tiếc"
                            },
                            {
                                "en": "tonight",
                                "vi": "tối nay",
                                "hintForm": "tonight",
                                "lemma": "tonight",
                                "hintVi": "tối nay",
                                "lemmaVi": "tối nay"
                            },
                            {
                                "en": "other plans",
                                "vi": "kế hoạch khác",
                                "hintForm": "other plans",
                                "lemma": "other plans",
                                "hintVi": "kế hoạch khác",
                                "lemmaVi": "kế hoạch khác"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I'm sorry, I can't come tonight because I already have plans." }
                        ],
                        keywords: ["afraid", "can't", "come", "tonight", "other", "plans"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu từ chối khéo kinh điển trong tiếng Anh — lịch sự hơn nhiều so với nói thẳng 'No, I can't'.",
                            "grammar_points": [
                                "Ở đây 'I'm afraid...' KHÔNG mang nghĩa 'tôi sợ', mà là cách mở lời lịch sự mang nghĩa 'Mình e rằng / Mình rất tiếc phải báo rằng...'.",
                                "Cụm cố định: 'have other plans' / 'already have plans' luôn để 'plans' ở dạng số nhiều."
                            ],
                            "native_alternatives": [
                                { "en": "I'm afraid I'm already booked tonight, maybe next time!", "note_vi": "'booked' = đã kín lịch; thêm 'maybe next time' giữ thiện chí rất hay." }
                            ],
                            "pro_tip": "Phân biệt 2 nghĩa của 'afraid': 'afraid of + N' (sợ cái gì), còn 'I'm afraid + mệnh đề' (mình e rằng / rất tiếc)."
                        }
                    },
                    {
                        id: "st5_06_12",
                        context: "Tình huống 12/15 • Từ chối khéo lời mời cuối tuần nhưng vẫn thể hiện thiện chí",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "negative",
                        explanation: "Dùng công thức 'I'd love to..., but I can't make it...' để từ chối mềm mại, không gây hụt hẫng.",
                        vi: "Mình rất muốn đến, nhưng cuối tuần này mình không thể thu xếp đi được.",
                        sampleCasual: "I'd love to come, but I can't make it this weekend.",
                        sampleFormal: "I would love to come, but I cannot make it this weekend.",
                        ipa: "/aɪd lʌv tə kʌm bʌt aɪ kænt meɪk ɪt ðɪs ˈwiːkend/",
                        grammarHint: "Dùng cụm bản xứ cực hay 'can't make it' (không thể đến/tham gia được) + 'this weekend'.",
                        hints: [
                            {
                                "en": "love to come",
                                "vi": "rất muốn đến",
                                "hintForm": "love to come",
                                "lemma": "love to come",
                                "hintVi": "rất muốn đến",
                                "lemmaVi": "rất muốn đến"
                            },
                            {
                                "en": "make it",
                                "vi": "đến được, tham gia được",
                                "hintForm": "make it",
                                "lemma": "make it",
                                "hintVi": "đến được, tham gia được",
                                "lemmaVi": "đến được, tham gia được"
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
                            { label: "Tự nhiên khác", en: "I'd love to come, but I won't be able to make it this weekend." }
                        ],
                        keywords: ["i'd", "love", "come", "can't", "make", "weekend"],
                        aiExplanation: {
                            "context_summary": "Câu từ chối 'mềm như lụa' được người bản xứ dùng nhiều nhất khi bận không thể tham dự tiệc hay buổi hẹn.",
                            "grammar_points": [
                                "Mở bằng 'I'd love to..., but...' cho người mời thấy bạn rất trân trọng lời mời chứ không phải không muốn đi.",
                                "Thành ngữ 'make it' trong ngữ cảnh lịch hẹn mang nghĩa 'có mặt được / thu xếp đến được' ('Sorry, I can't make it')."
                            ],
                            "native_alternatives": [
                                { "en": "I'd love to, but I unfortunately can't make it this weekend.", "note_vi": "Thêm 'unfortunately' tăng độ lịch sự cho email hoặc tin nhắn." }
                            ],
                            "pro_tip": "Ghi nhớ cụm 'I can't make it' — ngắn gọn, tự nhiên và dùng được cho mọi cuộc hẹn từ tiệc sinh nhật đến cuộc họp."
                        }
                    },
                    {
                        id: "st5_06_13",
                        context: "Tình huống 13/15 • Từ chối khéo lời rủ đi ăn trưa ở văn phòng vì đang gấp việc",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "negative",
                        explanation: "Dùng 'I'm afraid I can't join you...' kèm lý do công việc 'have a tight deadline'.",
                        vi: "Mình e là hôm nay mình không thể đi cùng bạn vì mình có hạn chót gấp.",
                        sampleCasual: "I'm afraid I can't join you today because I have a tight deadline.",
                        sampleFormal: "I am afraid I cannot join you today because I have a tight deadline.",
                        ipa: "/aɪm əˈfreɪd aɪ kænt dʒɔɪn juː təˈdeɪ bɪˈkɒz aɪ hæv ə taɪt ˈdedlaɪn/",
                        grammarHint: "Dùng 'join you today' (không thêm 'with') + cụm công sở chuẩn 'a tight deadline' (một hạn chót gấp).",
                        hints: [
                            {
                                "en": "afraid",
                                "vi": "e rằng, rất tiếc",
                                "hintForm": "afraid",
                                "lemma": "afraid",
                                "hintVi": "e rằng, rất tiếc",
                                "lemmaVi": "e rằng, rất tiếc"
                            },
                            {
                                "en": "join you",
                                "vi": "tham gia cùng bạn",
                                "hintForm": "join you",
                                "lemma": "join you",
                                "hintVi": "tham gia cùng bạn",
                                "lemmaVi": "tham gia cùng bạn"
                            },
                            {
                                "en": "tight deadline",
                                "vi": "hạn chót gấp",
                                "hintForm": "tight deadline",
                                "lemma": "tight deadline",
                                "hintVi": "hạn chót gấp",
                                "lemmaVi": "hạn chót gấp"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I'm sorry, I can't join you today because I have a tight deadline." }
                        ],
                        keywords: ["afraid", "can't", "join", "today", "tight", "deadline"],
                        aiExplanation: {
                            "context_summary": "Câu giao tiếp công sở chuyên nghiệp, giải thích lý do bận rõ ràng mà vẫn giữ thái độ thân thiện.",
                            "grammar_points": [
                                "Kết hợp từ chuẩn công sở (collocation): 'a tight deadline' (hạn chót sát nút/gấp gáp) — tự nhiên hơn 'a fast deadline'.",
                                "'deadline' đếm được số ít nên cần mạo từ 'a' ('a tight deadline')."
                            ],
                            "native_alternatives": [
                                { "en": "I'm afraid I have to sit this one out — I'm up against a tight deadline.", "note_vi": "'sit this one out' = xin khất lượt này, nghe rất bản xứ." }
                            ],
                            "pro_tip": "Phát âm 'tight' có chữ 'gh' câm: /taɪt/."
                        }
                    },
                    {
                        id: "st5_06_14",
                        context: "Tình huống 14/15 • Khéo léo từ chối khi chủ nhà mời ăn thêm",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "food_shop",
                        tense: "present",
                        form: "negative",
                        explanation: "Cảm ơn trước rồi từ chối khéo bằng 'I'm afraid I can't eat any more because I'm full'.",
                        vi: "Cảm ơn bạn, nhưng mình e là mình không thể ăn thêm nữa vì mình no rồi.",
                        sampleCasual: "Thanks, but I'm afraid I can't eat any more because I'm full.",
                        sampleFormal: "Thank you, but I am afraid I cannot eat any more because I am full.",
                        ipa: "/θæŋks bʌt aɪm əˈfreɪd aɪ kænt iːt ˈeni mɔːr bɪˈkɒz aɪm fʊl/",
                        grammarHint: "Trong câu phủ định dùng 'any more' ('can't eat any more') + 'because I'm full' (no bụng).",
                        hints: [
                            {
                                "en": "afraid",
                                "vi": "e rằng, rất tiếc",
                                "hintForm": "afraid",
                                "lemma": "afraid",
                                "hintVi": "e rằng, rất tiếc",
                                "lemmaVi": "e rằng, rất tiếc"
                            },
                            {
                                "en": "eat any more",
                                "vi": "ăn thêm nữa",
                                "hintForm": "eat any more",
                                "lemma": "eat any more",
                                "hintVi": "ăn thêm nữa",
                                "lemmaVi": "ăn thêm nữa"
                            },
                            {
                                "en": "full",
                                "vi": "no bụng",
                                "hintForm": "full",
                                "lemma": "full",
                                "hintVi": "no bụng",
                                "lemmaVi": "no bụng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Thank you, but I'm afraid I can't eat any more because I'm full." }
                        ],
                        keywords: ["thanks", "afraid", "can't", "eat", "more", "full"],
                        aiExplanation: {
                            "context_summary": "Câu ứng xử tinh tế trên bàn tiệc khi đồ ăn ngon nhưng bạn thực sự đã no và muốn từ chối lịch sự.",
                            "grammar_points": [
                                "Cảm ơn trước ('Thanks, but...') trước khi từ chối là phép lịch sự cơ bản trong văn hóa giao tiếp phương Tây.",
                                "'full' dùng với 'be' ('I'm full') để nói đã ăn no."
                            ],
                            "native_alternatives": [
                                { "en": "Everything was delicious, but I'm completely full — I couldn't eat another bite!", "note_vi": "Khen đồ ăn ngon kèm lời từ chối khiến chủ nhà cực kỳ vui lòng." }
                            ],
                            "pro_tip": "Phân biệt phát âm: 'full' /fʊl/ (no, đầy — âm /ʊ/ ngắn) và 'fool' /fuːl/ (ngốc nghếch — âm /uː/ dài)."
                        }
                    },
                    {
                        id: "st5_06_15",
                        context: "Tình huống 15/15 • Khất lịch hẹn với đối tác hoặc đồng nghiệp và đề xuất đổi lịch",
                        stageTag: "Chặng 5: Khả năng & Lời khuyên",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "negative",
                        explanation: "Từ chối khéo bằng 'I'm afraid I can't meet you today' và chủ động đưa giải pháp 'so let's reschedule'.",
                        vi: "Mình e là hôm nay mình không thể gặp bạn được, nên chúng mình đổi lịch hẹn nhé.",
                        sampleCasual: "I'm afraid I can't meet you today, so let's reschedule.",
                        sampleFormal: "I am afraid I cannot meet you today, so let us reschedule.",
                        ipa: "/aɪm əˈfreɪd aɪ kænt miːt juː təˈdeɪ soʊ lets ˌriːˈskedʒuːl/",
                        grammarHint: "Dùng 'I'm afraid I can't meet you today' + ', so let's reschedule' (đổi sang lịch hẹn khác).",
                        hints: [
                            {
                                "en": "afraid",
                                "vi": "e rằng, rất tiếc",
                                "hintForm": "afraid",
                                "lemma": "afraid",
                                "hintVi": "e rằng, rất tiếc",
                                "lemmaVi": "e rằng, rất tiếc"
                            },
                            {
                                "en": "meet",
                                "vi": "gặp gỡ",
                                "hintForm": "meet",
                                "lemma": "meet",
                                "hintVi": "gặp gỡ",
                                "lemmaVi": "gặp gỡ"
                            },
                            {
                                "en": "reschedule",
                                "vi": "đổi lịch hẹn",
                                "hintForm": "reschedule",
                                "lemma": "reschedule",
                                "hintVi": "đổi lịch hẹn",
                                "lemmaVi": "đổi lịch hẹn"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I'm sorry, I can't meet you today, so let's reschedule." }
                        ],
                        keywords: ["afraid", "can't", "meet", "today", "let's", "reschedule"],
                        aiExplanation: {
                            "context_summary": "Câu xử lý tình huống đột xuất cực kỳ chuyên nghiệp: báo bận lịch sự và chốt ngay hướng đổi lịch.",
                            "grammar_points": [
                                "Động từ 'reschedule' mang nghĩa sắp xếp lại sang một khung giờ/ngày khác, dùng trực tiếp sau 'let's'.",
                                "Kết hợp trọn vẹn mẫu câu Trạm 5.4 ('let's') và Trạm 5.6 ('I'm afraid I can't')."
                            ],
                            "native_alternatives": [
                                { "en": "I'm afraid I need to reschedule our meeting today — would tomorrow work for you?", "note_vi": "Đề xuất sẵn một khung giờ thay thế luôn ghi điểm rất cao trong công việc." }
                            ],
                            "pro_tip": "Phát âm 'reschedule' theo Anh-Mỹ là /ˌriːˈskedʒuːl/ (tiền tố 're-' = làm lại + 'schedule')."
                        }
                    }
                ]
            }
        ],
        vocab: [
            // --- TỪ VỰNG TRẠM 1: KHẢ NĂNG & XIN PHÉP (CAN / CAN'T) ---
            {
                "id": "v_s5_t1_01",
                "stageId": "stage_5",
                "structId": "struct_can_cant_ability_permission",
                "topic": "daily",
                "level": "A1",
                "term": "quite well",
                "pos": "phr",
                "ipa": "/kwaɪt wel/",
                "vi": "khá tốt, khá giỏi",
                "exampleEn": "I can speak English quite well.",
                "exampleVi": "Mình có thể nói tiếng Anh khá tốt."
            },
            {
                "id": "v_s5_t1_02",
                "stageId": "stage_5",
                "structId": "struct_can_cant_ability_permission",
                "topic": "office",
                "level": "A1",
                "term": "work from home",
                "pos": "phr",
                "ipa": "/wɜːrk frəm hoʊm/",
                "vi": "làm việc tại nhà",
                "exampleEn": "We can work from home today.",
                "exampleVi": "Hôm nay chúng mình có thể làm việc ở nhà."
            },
            {
                "id": "v_s5_t1_03",
                "stageId": "stage_5",
                "structId": "struct_can_cant_ability_permission",
                "topic": "travel",
                "level": "A1",
                "term": "afraid of",
                "pos": "phr",
                "ipa": "/əˈfreɪd əv/",
                "vi": "sợ (điều gì / cái gì)",
                "exampleEn": "He can't swim, so he's a bit afraid of the sea.",
                "exampleVi": "Anh ấy không biết bơi nên hơi sợ biển."
            },
            {
                "id": "v_s5_t1_04",
                "stageId": "stage_5",
                "structId": "struct_can_cant_ability_permission",
                "topic": "daily",
                "level": "A2",
                "term": "focus on",
                "pos": "phr",
                "ipa": "/ˈfoʊkəs ɒn/",
                "vi": "tập trung vào",
                "exampleEn": "It's too noisy today, so I can't focus on my work.",
                "exampleVi": "Hôm nay ồn quá, mình không thể tập trung vào công việc được."
            },
            {
                "id": "v_s5_t1_05",
                "stageId": "stage_5",
                "structId": "struct_can_cant_ability_permission",
                "topic": "travel",
                "level": "A1",
                "term": "park",
                "pos": "v",
                "ipa": "/pɑːrk/",
                "vi": "đỗ xe, đậu xe",
                "exampleEn": "You can't park your car here.",
                "exampleVi": "Bạn không được đỗ xe ở đây."
            },
            {
                "id": "v_s5_t1_06",
                "stageId": "stage_5",
                "structId": "struct_can_cant_ability_permission",
                "topic": "food_shop",
                "level": "A1",
                "term": "pay by card",
                "pos": "phr",
                "ipa": "/peɪ baɪ kɑːrd/",
                "vi": "thanh toán bằng thẻ",
                "exampleEn": "Can I pay by card here?",
                "exampleVi": "Mình có thể thanh toán bằng thẻ ở đây không?"
            },
            {
                "id": "v_s5_t1_07",
                "stageId": "stage_5",
                "structId": "struct_can_cant_ability_permission",
                "topic": "office",
                "level": "A2",
                "term": "borrow",
                "pos": "v",
                "ipa": "/ˈbɒroʊ/",
                "vi": "mượn (đồ của ai đó)",
                "exampleEn": "Can I borrow your charger for a minute?",
                "exampleVi": "Mình có thể mượn bộ sạc của bạn một lát không?"
            },
            {
                "id": "v_s5_t1_08",
                "stageId": "stage_5",
                "structId": "struct_can_cant_ability_permission",
                "topic": "office",
                "level": "A2",
                "term": "charger",
                "pos": "n",
                "ipa": "/ˈtʃɑːrdʒər/",
                "vi": "bộ sạc, cục sạc",
                "exampleEn": "Can I borrow your charger for a minute?",
                "exampleVi": "Mình có thể mượn bộ sạc của bạn một lát không?"
            },
            {
                "id": "v_s5_t1_09",
                "stageId": "stage_5",
                "structId": "struct_can_cant_ability_permission",
                "topic": "food_shop",
                "level": "A2",
                "term": "try on",
                "pos": "phr",
                "ipa": "/traɪ ɒn/",
                "vi": "mặc thử (quần áo, giày dép)",
                "exampleEn": "Can I try on this shirt?",
                "exampleVi": "Mình có thể thử chiếc áo sơ mi này được không?"
            },
            {
                "id": "v_s5_t1_10",
                "stageId": "stage_5",
                "structId": "struct_can_cant_ability_permission",
                "topic": "interview",
                "level": "A2",
                "term": "under pressure",
                "pos": "phr",
                "ipa": "/ˈʌndər ˈpreʃər/",
                "vi": "dưới áp lực",
                "exampleEn": "I can handle multiple tasks and work well under pressure.",
                "exampleVi": "Mình có thể xử lý nhiều đầu việc cùng lúc và làm việc tốt dưới áp lực."
            },
            // --- TỪ VỰNG TRẠM 2: NGHĨA VỤ & QUY ĐỊNH (HAVE TO / MUST) ---
            {
                "id": "v_s5_t2_01",
                "stageId": "stage_5",
                "structId": "struct_have_to_must_obligation",
                "topic": "daily",
                "level": "A1",
                "term": "wake up early",
                "pos": "phr",
                "ipa": "/weɪk ʌp ˈɜːrli/",
                "vi": "thức dậy sớm",
                "exampleEn": "I have to wake up early tomorrow morning.",
                "exampleVi": "Sáng mai mình phải dậy sớm."
            },
            {
                "id": "v_s5_t2_02",
                "stageId": "stage_5",
                "structId": "struct_have_to_must_obligation",
                "topic": "office",
                "level": "A1",
                "term": "uniform",
                "pos": "n",
                "ipa": "/ˈjuːnɪfɔːrm/",
                "vi": "đồng phục",
                "exampleEn": "She has to wear a uniform at work every day.",
                "exampleVi": "Cô ấy phải mặc đồng phục đi làm mỗi ngày."
            },
            {
                "id": "v_s5_t2_03",
                "stageId": "stage_5",
                "structId": "struct_have_to_must_obligation",
                "topic": "daily",
                "level": "A2",
                "term": "rush",
                "pos": "v",
                "ipa": "/rʌʃ/",
                "vi": "vội vàng, gấp gáp",
                "exampleEn": "You don't have to rush today because we have plenty of time.",
                "exampleVi": "Hôm nay bạn không cần phải vội đâu vì chúng mình còn nhiều thời gian."
            },
            {
                "id": "v_s5_t2_04",
                "stageId": "stage_5",
                "structId": "struct_have_to_must_obligation",
                "topic": "daily",
                "level": "A2",
                "term": "plenty of",
                "pos": "phr",
                "ipa": "/ˈplenti əv/",
                "vi": "rất nhiều, dư dả",
                "exampleEn": "You don't have to rush today because we have plenty of time.",
                "exampleVi": "Hôm nay bạn không cần phải vội đâu vì chúng mình còn nhiều thời gian."
            },
            {
                "id": "v_s5_t2_05",
                "stageId": "stage_5",
                "structId": "struct_have_to_must_obligation",
                "topic": "food_shop",
                "level": "A2",
                "term": "in advance",
                "pos": "phr",
                "ipa": "/ɪn ədˈvæns/",
                "vi": "trước (về thời gian, đặt trước)",
                "exampleEn": "You don't have to book a table in advance on weekdays.",
                "exampleVi": "Bạn không cần phải đặt bàn trước vào các ngày trong tuần."
            },
            {
                "id": "v_s5_t2_06",
                "stageId": "stage_5",
                "structId": "struct_have_to_must_obligation",
                "topic": "daily",
                "level": "A2",
                "term": "eat out",
                "pos": "phr",
                "ipa": "/iːt aʊt/",
                "vi": "đi ăn ngoài (ở quán/nhà hàng)",
                "exampleEn": "She doesn't have to cook tonight because we're eating out.",
                "exampleVi": "Tối nay cô ấy không phải nấu ăn vì chúng mình đi ăn ngoài."
            },
            {
                "id": "v_s5_t2_07",
                "stageId": "stage_5",
                "structId": "struct_have_to_must_obligation",
                "topic": "travel",
                "level": "A2",
                "term": "check-in counter",
                "pos": "n.phr",
                "ipa": "/ˈtʃekɪn ˈkaʊntər/",
                "vi": "quầy làm thủ tục (sân bay/khách sạn)",
                "exampleEn": "You must show your passport at the check-in counter.",
                "exampleVi": "Bạn phải xuất trình hộ chiếu tại quầy làm thủ tục."
            },
            {
                "id": "v_s5_t2_08",
                "stageId": "stage_5",
                "structId": "struct_have_to_must_obligation",
                "topic": "office",
                "level": "A2",
                "term": "password",
                "pos": "n",
                "ipa": "/ˈpæswɜːrd/",
                "vi": "mật khẩu",
                "exampleEn": "You mustn't share this password with anyone.",
                "exampleVi": "Bạn không được chia sẻ mật khẩu này với bất kỳ ai."
            },
            {
                "id": "v_s5_t2_09",
                "stageId": "stage_5",
                "structId": "struct_have_to_must_obligation",
                "topic": "office",
                "level": "A2",
                "term": "work overtime",
                "pos": "phr",
                "ipa": "/wɜːrk ˈoʊvərtaɪm/",
                "vi": "làm thêm giờ, tăng ca",
                "exampleEn": "Do you have to work overtime tonight?",
                "exampleVi": "Tối nay bạn có phải làm thêm giờ không?"
            },
            {
                "id": "v_s5_t2_10",
                "stageId": "stage_5",
                "structId": "struct_have_to_must_obligation",
                "topic": "food_shop",
                "level": "A2",
                "term": "delivery",
                "pos": "n",
                "ipa": "/dɪˈlɪvəri/",
                "vi": "sự giao hàng, vận chuyển",
                "exampleEn": "Do we have to pay extra for delivery?",
                "exampleVi": "Chúng mình có phải trả thêm phí giao hàng không?"
            },
            // --- TỪ VỰNG TRẠM 3: ĐƯA RA & XIN LỜI KHUYÊN (SHOULD / WHY DON'T YOU) ---
            {
                "id": "v_s5_t3_01",
                "stageId": "stage_5",
                "structId": "struct_should_advice_why_dont_you",
                "topic": "travel",
                "level": "A1",
                "term": "umbrella",
                "pos": "n",
                "ipa": "/ʌmˈbrelə/",
                "vi": "chiếc ô, cái dù",
                "exampleEn": "You should bring an umbrella because it might rain today.",
                "exampleVi": "Bạn nên mang theo một chiếc ô vì hôm nay trời có thể mưa."
            },
            {
                "id": "v_s5_t3_02",
                "stageId": "stage_5",
                "structId": "struct_should_advice_why_dont_you",
                "topic": "office",
                "level": "A2",
                "term": "double-check",
                "pos": "v",
                "ipa": "/ˌdʌbl ˈtʃek/",
                "vi": "kiểm tra kỹ lại lần nữa",
                "exampleEn": "We should double-check the numbers before sending the email.",
                "exampleVi": "Chúng mình nên kiểm tra lại các con số trước khi gửi email."
            },
            {
                "id": "v_s5_t3_03",
                "stageId": "stage_5",
                "structId": "struct_should_advice_why_dont_you",
                "topic": "food_shop",
                "level": "A1",
                "term": "grilled",
                "pos": "adj",
                "ipa": "/ɡrɪld/",
                "vi": "nướng (đồ ăn)",
                "exampleEn": "You should try the grilled fish at this restaurant.",
                "exampleVi": "Bạn nên thử món cá nướng ở nhà hàng này."
            },
            {
                "id": "v_s5_t3_04",
                "stageId": "stage_5",
                "structId": "struct_should_advice_why_dont_you",
                "topic": "daily",
                "level": "A2",
                "term": "skip",
                "pos": "v",
                "ipa": "/skɪp/",
                "vi": "bỏ qua, bỏ bữa",
                "exampleEn": "You shouldn't skip breakfast even when you're busy.",
                "exampleVi": "Bạn không nên bỏ bữa sáng ngay cả khi đang bận."
            },
            {
                "id": "v_s5_t3_05",
                "stageId": "stage_5",
                "structId": "struct_should_advice_why_dont_you",
                "topic": "food_shop",
                "level": "A2",
                "term": "unnecessary",
                "pos": "adj",
                "ipa": "/ʌnˈnesəseri/",
                "vi": "không cần thiết",
                "exampleEn": "I shouldn't spend too much money on unnecessary things.",
                "exampleVi": "Mình không nên tiêu quá nhiều tiền vào những thứ không cần thiết."
            },
            {
                "id": "v_s5_t3_06",
                "stageId": "stage_5",
                "structId": "struct_should_advice_why_dont_you",
                "topic": "office",
                "level": "A2",
                "term": "ignore",
                "pos": "v",
                "ipa": "/ɪɡˈnɔːr/",
                "vi": "phớt lờ, làm ngơ",
                "exampleEn": "We shouldn't ignore customer feedback because it helps us improve.",
                "exampleVi": "Chúng mình không nên phớt lờ phản hồi của khách hàng vì nó giúp ta cải thiện."
            },
            {
                "id": "v_s5_t3_07",
                "stageId": "stage_5",
                "structId": "struct_should_advice_why_dont_you",
                "topic": "office",
                "level": "A2",
                "term": "feedback",
                "pos": "n",
                "ipa": "/ˈfiːdbæk/",
                "vi": "phản hồi, ý kiến đóng góp",
                "exampleEn": "We shouldn't ignore customer feedback because it helps us improve.",
                "exampleVi": "Chúng mình không nên phớt lờ phản hồi của khách hàng vì nó giúp ta cải thiện."
            },
            {
                "id": "v_s5_t3_08",
                "stageId": "stage_5",
                "structId": "struct_should_advice_why_dont_you",
                "topic": "interview",
                "level": "A2",
                "term": "prepare",
                "pos": "v",
                "ipa": "/prɪˈper/",
                "vi": "chuẩn bị",
                "exampleEn": "What should I prepare before a job interview?",
                "exampleVi": "Mình nên chuẩn bị gì trước một buổi phỏng vấn xin việc?"
            },
            {
                "id": "v_s5_t3_09",
                "stageId": "stage_5",
                "structId": "struct_should_advice_why_dont_you",
                "topic": "daily",
                "level": "A2",
                "term": "take a break",
                "pos": "phr",
                "ipa": "/teɪk ə breɪk/",
                "vi": "nghỉ giải lao",
                "exampleEn": "Why don't you take a short break and rest your eyes?",
                "exampleVi": "Sao bạn không nghỉ giải lao một lát và cho mắt nghỉ ngơi nhỉ?"
            },
            {
                "id": "v_s5_t3_10",
                "stageId": "stage_5",
                "structId": "struct_should_advice_why_dont_you",
                "topic": "interview",
                "level": "A2",
                "term": "out loud",
                "pos": "phr",
                "ipa": "/aʊt laʊd/",
                "vi": "thành tiếng, nói to ra",
                "exampleEn": "I think you should practice common interview questions out loud.",
                "exampleVi": "Mình nghĩ bạn nên luyện các câu hỏi phỏng vấn phổ biến thành tiếng."
            },
            // --- TỪ VỰNG TRẠM 4: GỢI Ý & LẬP KẾ HOẠCH (LET'S / HOW ABOUT / SHALL WE) ---
            {
                "id": "v_s5_t4_01",
                "stageId": "stage_5",
                "structId": "struct_suggestions_plans_lets_how_about_shall",
                "topic": "office",
                "level": "A1",
                "term": "on time",
                "pos": "phr",
                "ipa": "/ɒn taɪm/",
                "vi": "đúng giờ (theo lịch hẹn)",
                "exampleEn": "Let's start the meeting on time.",
                "exampleVi": "Chúng mình bắt đầu cuộc họp đúng giờ nhé."
            },
            {
                "id": "v_s5_t4_02",
                "stageId": "stage_5",
                "structId": "struct_suggestions_plans_lets_how_about_shall",
                "topic": "travel",
                "level": "A2",
                "term": "save time",
                "pos": "phr",
                "ipa": "/seɪv taɪm/",
                "vi": "tiết kiệm thời gian",
                "exampleEn": "Let's take a taxi to the station to save time.",
                "exampleVi": "Chúng mình bắt taxi ra nhà ga để tiết kiệm thời gian nhé."
            },
            {
                "id": "v_s5_t4_03",
                "stageId": "stage_5",
                "structId": "struct_suggestions_plans_lets_how_about_shall",
                "topic": "daily",
                "level": "A2",
                "term": "downtown",
                "pos": "adv",
                "ipa": "/ˌdaʊnˈtaʊn/",
                "vi": "khu trung tâm thành phố",
                "exampleEn": "Let's not drive downtown during rush hour.",
                "exampleVi": "Chúng mình đừng lái xe vào khu trung tâm trong giờ cao điểm nhé."
            },
            {
                "id": "v_s5_t4_04",
                "stageId": "stage_5",
                "structId": "struct_suggestions_plans_lets_how_about_shall",
                "topic": "daily",
                "level": "A2",
                "term": "rush hour",
                "pos": "n.phr",
                "ipa": "/rʌʃ ˈaʊər/",
                "vi": "giờ cao điểm",
                "exampleEn": "Let's not drive downtown during rush hour.",
                "exampleVi": "Chúng mình đừng lái xe vào khu trung tâm trong giờ cao điểm nhé."
            },
            {
                "id": "v_s5_t4_05",
                "stageId": "stage_5",
                "structId": "struct_suggestions_plans_lets_how_about_shall",
                "topic": "office",
                "level": "A2",
                "term": "waste time",
                "pos": "phr",
                "ipa": "/weɪst taɪm/",
                "vi": "lãng phí thời gian",
                "exampleEn": "Let's not waste time on small details.",
                "exampleVi": "Chúng mình đừng lãng phí thời gian vào những chi tiết nhỏ nữa."
            },
            {
                "id": "v_s5_t4_06",
                "stageId": "stage_5",
                "structId": "struct_suggestions_plans_lets_how_about_shall",
                "topic": "daily",
                "level": "A2",
                "term": "go hiking",
                "pos": "phr",
                "ipa": "/ɡoʊ ˈhaɪkɪŋ/",
                "vi": "đi bộ đường dài, đi leo núi",
                "exampleEn": "How about going hiking in the mountains this weekend?",
                "exampleVi": "Cuối tuần này đi bộ đường dài ở vùng núi thì sao?"
            },
            {
                "id": "v_s5_t4_07",
                "stageId": "stage_5",
                "structId": "struct_suggestions_plans_lets_how_about_shall",
                "topic": "daily",
                "level": "A2",
                "term": "comedy",
                "pos": "n",
                "ipa": "/ˈkɒmədi/",
                "vi": "phim hài, hài kịch",
                "exampleEn": "What about watching a comedy tonight to relax?",
                "exampleVi": "Tối nay xem một bộ phim hài để thư giãn thì sao?"
            },
            {
                "id": "v_s5_t4_08",
                "stageId": "stage_5",
                "structId": "struct_suggestions_plans_lets_how_about_shall",
                "topic": "daily",
                "level": "A1",
                "term": "take a walk",
                "pos": "phr",
                "ipa": "/teɪk ə wɔːk/",
                "vi": "đi dạo",
                "exampleEn": "Shall we take a walk around the park after dinner?",
                "exampleVi": "Chúng mình đi dạo quanh công viên sau bữa tối nhé?"
            },
            {
                "id": "v_s5_t4_09",
                "stageId": "stage_5",
                "structId": "struct_suggestions_plans_lets_how_about_shall",
                "topic": "office",
                "level": "A2",
                "term": "project schedule",
                "pos": "n.phr",
                "ipa": "/ˈprɒdʒekt ˈskedʒuːl/",
                "vi": "lịch trình dự án",
                "exampleEn": "Shall we review the project schedule before ending the meeting?",
                "exampleVi": "Chúng mình rà soát lại lịch trình dự án trước khi kết thúc cuộc họp nhé?"
            },
            {
                "id": "v_s5_t4_10",
                "stageId": "stage_5",
                "structId": "struct_suggestions_plans_lets_how_about_shall",
                "topic": "office",
                "level": "A2",
                "term": "finalize",
                "pos": "v",
                "ipa": "/ˈfaɪnəlaɪz/",
                "vi": "hoàn tất, chốt lại phương án cuối",
                "exampleEn": "Shall we meet again on Monday morning to finalize the plan?",
                "exampleVi": "Chúng mình gặp lại nhau vào sáng thứ Hai để chốt kế hoạch nhé?"
            },
            // --- TỪ VỰNG TRẠM 5: ĐỀ NGHỊ GIÚP ĐỠ & NHỜ VẢ LỊCH SỰ ---
            {
                "id": "v_s5_t5_01",
                "stageId": "stage_5",
                "structId": "struct_offers_polite_requests",
                "topic": "daily",
                "level": "A1",
                "term": "carry",
                "pos": "v",
                "ipa": "/ˈkæri/",
                "vi": "xách, mang vác",
                "exampleEn": "Can I help you carry those heavy bags?",
                "exampleVi": "Mình có thể giúp bạn xách những chiếc túi nặng kia không?"
            },
            {
                "id": "v_s5_t5_02",
                "stageId": "stage_5",
                "structId": "struct_offers_polite_requests",
                "topic": "office",
                "level": "A2",
                "term": "slides",
                "pos": "n",
                "ipa": "/slaɪdz/",
                "vi": "bản trình chiếu, các trang chiếu",
                "exampleEn": "Can I help you prepare the slides for tomorrow?",
                "exampleVi": "Mình có thể giúp bạn chuẩn bị bản trình chiếu cho ngày mai không?"
            },
            {
                "id": "v_s5_t5_03",
                "stageId": "stage_5",
                "structId": "struct_offers_polite_requests",
                "topic": "office",
                "level": "A1",
                "term": "print",
                "pos": "v",
                "ipa": "/prɪnt/",
                "vi": "in ấn",
                "exampleEn": "Would you like me to print these documents for you?",
                "exampleVi": "Bạn có muốn mình in những tài liệu này giúp bạn không?"
            },
            {
                "id": "v_s5_t5_04",
                "stageId": "stage_5",
                "structId": "struct_offers_polite_requests",
                "topic": "office",
                "level": "A2",
                "term": "document",
                "pos": "n",
                "ipa": "/ˈdɒkjumənt/",
                "vi": "tài liệu, hồ sơ",
                "exampleEn": "Would you like me to print these documents for you?",
                "exampleVi": "Bạn có muốn mình in những tài liệu này giúp bạn không?"
            },
            {
                "id": "v_s5_t5_05",
                "stageId": "stage_5",
                "structId": "struct_offers_polite_requests",
                "topic": "daily",
                "level": "A2",
                "term": "pick up",
                "pos": "phr",
                "ipa": "/pɪk ʌp/",
                "vi": "đón (ai đó bằng xe)",
                "exampleEn": "Would you like me to pick you up from the station?",
                "exampleVi": "Bạn có muốn mình đón bạn ở nhà ga không?"
            },
            {
                "id": "v_s5_t5_06",
                "stageId": "stage_5",
                "structId": "struct_offers_polite_requests",
                "topic": "food_shop",
                "level": "A1",
                "term": "bill",
                "pos": "n",
                "ipa": "/bɪl/",
                "vi": "hóa đơn tính tiền",
                "exampleEn": "Could you bring us the bill, please?",
                "exampleVi": "Bạn có thể mang hóa đơn ra cho chúng mình được không?"
            },
            {
                "id": "v_s5_t5_07",
                "stageId": "stage_5",
                "structId": "struct_offers_polite_requests",
                "topic": "office",
                "level": "A2",
                "term": "updated",
                "pos": "adj",
                "ipa": "/ˌʌpˈdeɪtɪd/",
                "vi": "đã được cập nhật",
                "exampleEn": "Could you send me the updated file by email?",
                "exampleVi": "Bạn có thể gửi cho mình tệp tin đã cập nhật qua email không?"
            },
            {
                "id": "v_s5_t5_08",
                "stageId": "stage_5",
                "structId": "struct_offers_polite_requests",
                "topic": "office",
                "level": "A2",
                "term": "contract",
                "pos": "n",
                "ipa": "/ˈkɒntrækt/",
                "vi": "bản hợp đồng",
                "exampleEn": "Could you help me check this contract quickly?",
                "exampleVi": "Bạn có thể giúp mình kiểm tra nhanh bản hợp đồng này không?"
            },
            {
                "id": "v_s5_t5_09",
                "stageId": "stage_5",
                "structId": "struct_offers_polite_requests",
                "topic": "travel",
                "level": "A2",
                "term": "pharmacy",
                "pos": "n",
                "ipa": "/ˈfɑːrməsi/",
                "vi": "hiệu thuốc, nhà thuốc",
                "exampleEn": "Could you tell me the way to the nearest pharmacy?",
                "exampleVi": "Bạn có thể chỉ giúp mình đường đến hiệu thuốc gần nhất không?"
            },
            {
                "id": "v_s5_t5_10",
                "stageId": "stage_5",
                "structId": "struct_offers_polite_requests",
                "topic": "interview",
                "level": "A2",
                "term": "repeat",
                "pos": "v",
                "ipa": "/rɪˈpiːt/",
                "vi": "nhắc lại, lặp lại",
                "exampleEn": "Could you repeat the last question, please?",
                "exampleVi": "Bạn có thể nhắc lại câu hỏi vừa rồi giúp mình được không?"
            },
            // --- TỪ VỰNG TRẠM 6: LỜI MỜI LỊCH SỰ, NHẬN LỜI & TỪ CHỐI KHÉO ---
            {
                "id": "v_s5_t6_01",
                "stageId": "stage_5",
                "structId": "struct_polite_invitations_accept_decline",
                "topic": "food_shop",
                "level": "A2",
                "term": "come over",
                "pos": "phr",
                "ipa": "/kʌm ˈoʊvər/",
                "vi": "ghé qua nhà chơi",
                "exampleEn": "Would you like to come over for dinner this Saturday?",
                "exampleVi": "Thứ Bảy này bạn có muốn qua nhà mình ăn tối không?"
            },
            {
                "id": "v_s5_t6_02",
                "stageId": "stage_5",
                "structId": "struct_polite_invitations_accept_decline",
                "topic": "food_shop",
                "level": "A1",
                "term": "piece of cake",
                "pos": "n.phr",
                "ipa": "/piːs əv keɪk/",
                "vi": "miếng bánh ngọt",
                "exampleEn": "Would you like a piece of cake with your tea?",
                "exampleVi": "Bạn có muốn dùng một miếng bánh ngọt cùng trà không?"
            },
            {
                "id": "v_s5_t6_03",
                "stageId": "stage_5",
                "structId": "struct_polite_invitations_accept_decline",
                "topic": "daily",
                "level": "A1",
                "term": "concert",
                "pos": "n",
                "ipa": "/ˈkɒnsərt/",
                "vi": "buổi hòa nhạc",
                "exampleEn": "Would you like to go to a concert with us on Friday?",
                "exampleVi": "Thứ Sáu này bạn có muốn đi xem một buổi hòa nhạc với chúng mình không?"
            },
            {
                "id": "v_s5_t6_04",
                "stageId": "stage_5",
                "structId": "struct_polite_invitations_accept_decline",
                "topic": "travel",
                "level": "A2",
                "term": "day trip",
                "pos": "n.phr",
                "ipa": "/deɪ trɪp/",
                "vi": "chuyến đi chơi trong ngày",
                "exampleEn": "Would you like to go on a day trip to the beach?",
                "exampleVi": "Bạn có muốn đi một chuyến dã ngoại trong ngày ra biển không?"
            },
            {
                "id": "v_s5_t6_05",
                "stageId": "stage_5",
                "structId": "struct_polite_invitations_accept_decline",
                "topic": "daily",
                "level": "A1",
                "term": "invite",
                "pos": "v",
                "ipa": "/ɪnˈvaɪt/",
                "vi": "mời",
                "exampleEn": "I'd love to go, thank you for inviting me.",
                "exampleVi": "Mình rất muốn đi, cảm ơn bạn đã mời mình nhé."
            },
            {
                "id": "v_s5_t6_06",
                "stageId": "stage_5",
                "structId": "struct_polite_invitations_accept_decline",
                "topic": "office",
                "level": "A1",
                "term": "sound great",
                "pos": "phr",
                "ipa": "/saʊnd ɡreɪt/",
                "vi": "nghe thật tuyệt",
                "exampleEn": "That sounds great, and I'd love to join everyone for lunch.",
                "exampleVi": "Nghe tuyệt đấy, và mình rất muốn ăn trưa cùng mọi người."
            },
            {
                "id": "v_s5_t6_07",
                "stageId": "stage_5",
                "structId": "struct_polite_invitations_accept_decline",
                "topic": "office",
                "level": "A2",
                "term": "farewell party",
                "pos": "n.phr",
                "ipa": "/ˌferˈwel ˈpɑːrti/",
                "vi": "bữa tiệc chia tay",
                "exampleEn": "I'd love to come to her farewell party tomorrow evening.",
                "exampleVi": "Mình rất muốn đến bữa tiệc chia tay của cô ấy vào tối mai."
            },
            {
                "id": "v_s5_t6_08",
                "stageId": "stage_5",
                "structId": "struct_polite_invitations_accept_decline",
                "topic": "daily",
                "level": "A2",
                "term": "make it",
                "pos": "phr",
                "ipa": "/meɪk ɪt/",
                "vi": "đến được, thu xếp tham gia được",
                "exampleEn": "I'd love to come, but I can't make it this weekend.",
                "exampleVi": "Mình rất muốn đến, nhưng cuối tuần này mình không thể thu xếp đi được."
            },
            {
                "id": "v_s5_t6_09",
                "stageId": "stage_5",
                "structId": "struct_polite_invitations_accept_decline",
                "topic": "office",
                "level": "A2",
                "term": "tight deadline",
                "pos": "n.phr",
                "ipa": "/taɪt ˈdedlaɪn/",
                "vi": "hạn chót gấp",
                "exampleEn": "I'm afraid I can't join you today because I have a tight deadline.",
                "exampleVi": "Mình e là hôm nay mình không thể đi cùng bạn vì mình có hạn chót gấp."
            },
            {
                "id": "v_s5_t6_10",
                "stageId": "stage_5",
                "structId": "struct_polite_invitations_accept_decline",
                "topic": "office",
                "level": "A2",
                "term": "reschedule",
                "pos": "v",
                "ipa": "/ˌriːˈskedʒuːl/",
                "vi": "đổi lịch hẹn, sắp xếp lại lịch",
                "exampleEn": "I'm afraid I can't meet you today, so let's reschedule.",
                "exampleVi": "Mình e là hôm nay mình không thể gặp bạn được, nên chúng mình đổi lịch hẹn nhé."
            }
        ]
    });
})(window);