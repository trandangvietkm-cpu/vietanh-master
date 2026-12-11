/**
 * DỮ LIỆU CHẶNG 4: KỂ CHUYỆN QUÁ KHỨ & CHUYẾN ĐI (data/stage_4.js)
 * Đăng ký tự động qua window.VA_DATA_REGISTRY (data/data_registry.js)
 */
(function (global) {
    'use strict';

    if (!global.VA_DATA_REGISTRY || typeof global.VA_DATA_REGISTRY.registerStage !== 'function') return;

    global.VA_DATA_REGISTRY.registerStage('stage_4', {
        title: 'Chặng 4: Kể chuyện Quá khứ & Chuyến đi',
        structures: [
            // =========================================================================
            // TRẠM 1: QUÁ KHỨ ĐƠN VỚI TO BE (WAS / WERE)
            // =========================================================================
            {
                id: "struct_past_simple_tobe",
                number: 19,
                stageId: "stage_4",
                stage: "Chặng 4: Kể chuyện Quá khứ & Chuyến đi",
                orderInStage: 1,
                level: "A2",
                topics: ["daily", "office", "food_shop", "travel", "interview"],
                title: "Quá khứ đơn với To be (Was / Were) — Trạng thái & Vị trí đã qua",
                shortName: "Quá khứ của To be (Was / Were)",
                formula: "(+) S + was/were + Adj/N/Place  |  (-) S + wasn't/weren't  |  (?) Was/Were + S + ...?",
                description: "Dùng để kể lại cảm xúc, thời tiết, nghề nghiệp, địa điểm hoặc đánh giá sự việc đã xảy ra trong quá khứ.",
                tips: [
                    "I, He, She, It + was (wasn't) | You, We, They + were (weren't).",
                    "Không dùng 'did / didn't' đi cùng với 'was / were' — chỉ cần thêm 'not' hoặc đảo 'Was / Were' lên đầu câu.",
                    "Các dấu hiệu thời gian hay đi kèm: yesterday, last night, last weekend, this morning, ago."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st4_01_01",
                        context: "Tình huống 1/15 • Kể lại cảm giác mệt sau ngày làm việc",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A1",
                        topic: "daily",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Diễn tả trạng thái cơ thể trong quá khứ với chủ ngữ 'I' + 'was'.",
                        vi: "Hôm qua mình rất mệt sau giờ làm.",
                        sampleCasual: "I was really tired after work yesterday.",
                        sampleFormal: "I was very tired after work yesterday.",
                        ipa: "/aɪ wəz ˈrɪəli ˈtaɪərd ˈæftər wɜːrk ˈjestərdeɪ/",
                        grammarHint: "Dùng 'I was + tính từ (tired)' và đặt mốc thời gian 'yesterday' ở cuối câu.",
                        hints: [
                            {
                                "en": "really tired",
                                "vi": "rất mệt",
                                "hintForm": "really tired",
                                "lemma": "really tired",
                                "hintVi": "rất mệt",
                                "lemmaVi": "rất mệt"
                            },
                            {
                                "en": "after work",
                                "vi": "sau giờ làm",
                                "hintForm": "after work",
                                "lemma": "after work",
                                "hintVi": "sau giờ làm",
                                "lemmaVi": "sau giờ làm"
                            },
                            {
                                "en": "yesterday",
                                "vi": "hôm qua",
                                "hintForm": "yesterday",
                                "lemma": "yesterday",
                                "hintVi": "hôm qua",
                                "lemmaVi": "hôm qua"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I was exhausted after work yesterday." }
                        ],
                        keywords: ["was", "tired", "after", "work", "yesterday"],
                        aiExplanation: {
                            "context_summary": "Câu mở đầu quen thuộc khi kể về một ngày làm việc vất vả vừa qua.",
                            "grammar_points": [
                                "Chủ ngữ 'I' ở quá khứ luôn đi với 'was' (không dùng 'were' trong câu trần thuật thường).",
                                "Trước tính từ 'tired' bắt buộc có động từ to be 'was'."
                            ],
                            "native_alternatives": [
                                { "en": "I was totally exhausted after work yesterday.", "note_vi": "'exhausted' diễn tả mức độ mệt rã rời." }
                            ],
                            "pro_tip": "Trong câu nói tự nhiên, 'was' ở giữa câu thường đọc nhẹ là /wəz/ chứ không nhấn mạnh /wɒz/."
                        }
                    },
                    {
                        id: "st4_01_02",
                        context: "Tình huống 2/15 • Nhắc lại giờ đến công ty của đồng nghiệp",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A1",
                        topic: "office",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Nói ai đó đã có mặt ở một địa điểm trong quá khứ với 'She was at...'.",
                        vi: "Sáng nay cô ấy ở văn phòng từ rất sớm.",
                        sampleCasual: "She was at the office early this morning.",
                        sampleFormal: "She was at the office early this morning.",
                        ipa: "/ʃiː wəz æt ði ˈɒfɪs ˈɜːrli ðɪs ˈmɔːrnɪŋ/",
                        grammarHint: "Dùng 'She was at the office' + 'early this morning' (sáng nay khi buổi sáng đã qua).",
                        hints: [
                            {
                                "en": "at the office",
                                "vi": "ở văn phòng",
                                "hintForm": "at the office",
                                "lemma": "at the office",
                                "hintVi": "ở văn phòng",
                                "lemmaVi": "ở văn phòng"
                            },
                            {
                                "en": "early",
                                "vi": "sớm",
                                "hintForm": "early",
                                "lemma": "early",
                                "hintVi": "sớm",
                                "lemmaVi": "sớm"
                            },
                            {
                                "en": "this morning",
                                "vi": "sáng nay",
                                "hintForm": "this morning",
                                "lemma": "this morning",
                                "hintVi": "sáng nay",
                                "lemmaVi": "sáng nay"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "She was in the office really early this morning." }
                        ],
                        keywords: ["was", "office", "early", "morning"],
                        aiExplanation: {
                            "context_summary": "Dùng trong môi trường công sở khi kể lại việc xảy ra hồi sáng.",
                            "grammar_points": [
                                "Chủ ngữ số ít 'She' đi với 'was'.",
                                "'this morning' dùng thì Quá khứ đơn khi thời điểm nói đã sang buổi chiều hoặc tối."
                            ],
                            "native_alternatives": [
                                { "en": "She got to the office super early this morning.", "note_vi": "Nhấn mạnh hành động đến nơi sớm." }
                            ],
                            "pro_tip": "Trước 'office' (nguyên âm), mạo từ 'the' đọc nối là /ðiː/."
                        }
                    },
                    {
                        id: "st4_01_03",
                        context: "Tình huống 3/15 • Kể về chuyến đi cuối tuần vừa rồi",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A1",
                        topic: "travel",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng chủ ngữ số nhiều 'We' với 'were + in + tên thành phố'.",
                        vi: "Cuối tuần trước chúng mình ở Đà Nẵng.",
                        sampleCasual: "We were in Da Nang last weekend.",
                        sampleFormal: "We were in Da Nang last weekend.",
                        ipa: "/wiː wɜːr ɪn dɑː næŋ læst ˈwiːkend/",
                        grammarHint: "Chủ ngữ 'We' đi với 'were' + giới từ 'in' trước tên thành phố.",
                        hints: [
                            {
                                "en": "in Da Nang",
                                "vi": "ở Đà Nẵng",
                                "hintForm": "in Da Nang",
                                "lemma": "in Da Nang",
                                "hintVi": "ở Đà Nẵng",
                                "lemmaVi": "ở Đà Nẵng"
                            },
                            {
                                "en": "last weekend",
                                "vi": "cuối tuần trước",
                                "hintForm": "last weekend",
                                "lemma": "last weekend",
                                "hintVi": "cuối tuần trước",
                                "lemmaVi": "cuối tuần trước"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "We were down in Da Nang last weekend." }
                        ],
                        keywords: ["were", "da nang", "last", "weekend"],
                        aiExplanation: {
                            "context_summary": "Cách tự nhiên nhất để bắt đầu câu chuyện về một chuyến du lịch ngắn.",
                            "grammar_points": [
                                "Chủ ngữ số nhiều 'We' luôn đi với 'were'.",
                                "Không thêm giới từ 'on' trước 'last weekend' (chỉ nói 'last weekend')."
                            ],
                            "native_alternatives": [
                                { "en": "We spent last weekend in Da Nang.", "note_vi": "Cách diễn đạt nâng cấp hơn với động từ 'spend'." }
                            ],
                            "pro_tip": "Nhớ quy tắc vàng: không dùng 'in/on/at' trước các cụm bắt đầu bằng 'last / next / this' (last week, last weekend, last night)."
                        }
                    },
                    {
                        id: "st4_01_04",
                        context: "Tình huống 4/15 • Khen đồ ăn ở quán vừa đi ăn",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A1",
                        topic: "food_shop",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Đánh giá chất lượng đồ ăn đã thưởng thức bằng 'The food ... was + Adj'.",
                        vi: "Đồ ăn ở nhà hàng đó ngon tuyệt vời.",
                        sampleCasual: "The food at that restaurant was amazing.",
                        sampleFormal: "The food at that restaurant was excellent.",
                        ipa: "/ðə fuːd æt ðæt ˈrestrɒnt wəz əˈmeɪzɪŋ/",
                        grammarHint: "'The food' là danh từ không đếm được (số ít) nên chia với 'was'.",
                        hints: [
                            {
                                "en": "The food",
                                "vi": "đồ ăn",
                                "hintForm": "The food",
                                "lemma": "food",
                                "hintVi": "đồ ăn",
                                "lemmaVi": "đồ ăn, thực phẩm"
                            },
                            {
                                "en": "at that restaurant",
                                "vi": "ở nhà hàng đó",
                                "hintForm": "at that restaurant",
                                "lemma": "at that restaurant",
                                "hintVi": "ở nhà hàng đó",
                                "lemmaVi": "ở nhà hàng đó"
                            },
                            {
                                "en": "amazing",
                                "vi": "tuyệt vời",
                                "hintForm": "amazing",
                                "lemma": "amazing",
                                "hintVi": "tuyệt vời",
                                "lemmaVi": "tuyệt vời"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "The food at that place was so good." }
                        ],
                        keywords: ["food", "restaurant", "was", "amazing"],
                        aiExplanation: {
                            "context_summary": "Câu khen cực kỳ tự nhiên khi giới thiệu quán ăn ngon cho bạn bè.",
                            "grammar_points": [
                                "Chủ ngữ chính là 'The food' (không đếm được) -> chia số ít 'was'.",
                                "Đánh giá trải nghiệm đã qua dùng quá khứ 'was amazing'."
                            ],
                            "native_alternatives": [
                                { "en": "The food there was delicious!", "note_vi": "Ngắn gọn hơn khi cả hai đã biết nhà hàng đang nói tới." }
                            ],
                            "pro_tip": "Chú ý phát âm 'restaurant' chỉ có 2 âm tiết gọn trong tiếng Anh-Mỹ: /ˈrestrɒnt/ (không đọc 'rét-stau-rần')."
                        }
                    },
                    {
                        id: "st4_01_05",
                        context: "Tình huống 5/15 • Kể lại thời tiết hôm qua",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A1",
                        topic: "daily",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Miêu tả thời tiết trong quá khứ bằng chủ ngữ giả 'It was + tính từ'.",
                        vi: "Hôm qua trời nắng và rất ấm áp.",
                        sampleCasual: "It was sunny and warm yesterday.",
                        sampleFormal: "The weather was sunny and warm yesterday.",
                        ipa: "/ɪt wəz ˈsʌni ənd wɔːrm ˈjestərdeɪ/",
                        grammarHint: "Thời tiết quá khứ dùng 'It was' + hai tính từ 'sunny and warm'.",
                        hints: [
                            {
                                "en": "sunny and warm",
                                "vi": "nắng và ấm áp",
                                "hintForm": "sunny and warm",
                                "lemma": "sunny and warm",
                                "hintVi": "nắng và ấm áp",
                                "lemmaVi": "nắng và ấm áp"
                            },
                            {
                                "en": "yesterday",
                                "vi": "hôm qua",
                                "hintForm": "yesterday",
                                "lemma": "yesterday",
                                "hintVi": "hôm qua",
                                "lemmaVi": "hôm qua"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "It was really sunny and warm yesterday." }
                        ],
                        keywords: ["was", "sunny", "warm", "yesterday"],
                        aiExplanation: {
                            "context_summary": "Dùng khi kể về thời tiết trong ngày đi chơi hoặc cuối tuần vừa rồi.",
                            "grammar_points": [
                                "Chủ ngữ giả 'It' kết hợp với 'was' + tính từ thời tiết ('sunny', 'warm', 'rainy', 'cold')."
                            ],
                            "native_alternatives": [
                                { "en": "The weather was so nice yesterday.", "note_vi": "Cách nói tổng quát khi thời tiết đẹp." }
                            ],
                            "pro_tip": "Đừng quên tính từ 'sunny' có đuôi '-y' (không nói 'It was sun')."
                        }
                    },
                    {
                        id: "st4_01_06",
                        context: "Tình huống 6/15 • Giải thích lý do không nghe điện thoại tối qua",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A1",
                        topic: "daily",
                        tense: "past",
                        form: "negative",
                        explanation: "Dùng dạng phủ định 'I wasn't' để nói mình không ở một nơi nào đó.",
                        vi: "Tối qua lúc 8 giờ mình không có ở nhà.",
                        sampleCasual: "I wasn't at home at eight last night.",
                        sampleFormal: "I was not at home at 8 p.m. last night.",
                        ipa: "/aɪ ˈwʌznt æt hoʊm æt eɪt læst naɪt/",
                        grammarHint: "Phủ định của 'I was' là 'I wasn't' + 'at home' + 'at eight last night'.",
                        hints: [
                            {
                                "en": "at home",
                                "vi": "ở nhà",
                                "hintForm": "at home",
                                "lemma": "at home",
                                "hintVi": "ở nhà",
                                "lemmaVi": "ở nhà"
                            },
                            {
                                "en": "at eight",
                                "vi": "lúc 8 giờ",
                                "hintForm": "at eight",
                                "lemma": "at eight",
                                "hintVi": "lúc 8 giờ",
                                "lemmaVi": "lúc 8 giờ"
                            },
                            {
                                "en": "last night",
                                "vi": "tối qua",
                                "hintForm": "last night",
                                "lemma": "last night",
                                "hintVi": "tối qua",
                                "lemmaVi": "tối qua"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I wasn't home at eight last night." }
                        ],
                        keywords: ["wasn't", "home", "eight", "last", "night"],
                        aiExplanation: {
                            "context_summary": "Rất hay dùng khi giải thích với bạn bè hoặc shipper vì sao không nhận được đồ tối qua.",
                            "grammar_points": [
                                "'was not' rút gọn thành 'wasn't' (không dùng 'didn't be').",
                                "Trong giao tiếp Mỹ, có thể nói gọn 'I wasn't home' (bỏ 'at')."
                            ],
                            "native_alternatives": [
                                { "en": "I was out at eight last night.", "note_vi": "Cách nói tích cực hơn: lúc đó mình đang ở ngoài." }
                            ],
                            "pro_tip": "Lưu ý: 'tối qua' là 'last night', không dịch sát từng chữ thành 'yesterday night'."
                        }
                    },
                    {
                        id: "st4_01_07",
                        context: "Tình huống 7/15 • Kể nhanh về buổi họp sáng nay",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "office",
                        tense: "past",
                        form: "negative",
                        explanation: "Phủ định đặc điểm của một sự kiện số ít bằng 'wasn't'.",
                        vi: "Cuộc họp sáng nay không dài lắm.",
                        sampleCasual: "The meeting this morning wasn't very long.",
                        sampleFormal: "This morning's meeting was not very long.",
                        ipa: "/ðə ˈmiːtɪŋ ðɪs ˈmɔːrnɪŋ ˈwʌznt ˈveri lɔːŋ/",
                        grammarHint: "Chủ ngữ 'The meeting this morning' (số ít) + 'wasn't very long'.",
                        hints: [
                            {
                                "en": "The meeting",
                                "vi": "cuộc họp",
                                "hintForm": "The meeting",
                                "lemma": "meeting",
                                "hintVi": "cuộc họp",
                                "lemmaVi": "cuộc họp"
                            },
                            {
                                "en": "this morning",
                                "vi": "sáng nay",
                                "hintForm": "this morning",
                                "lemma": "this morning",
                                "hintVi": "sáng nay",
                                "lemmaVi": "sáng nay"
                            },
                            {
                                "en": "very long",
                                "vi": "rất dài",
                                "hintForm": "very long",
                                "lemma": "very long",
                                "hintVi": "rất dài",
                                "lemmaVi": "rất dài"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Our meeting this morning was pretty short." }
                        ],
                        keywords: ["meeting", "morning", "wasn't", "long"],
                        aiExplanation: {
                            "context_summary": "Câu trao đổi ngắn gọn giữa các đồng nghiệp sau khi tan họp.",
                            "grammar_points": [
                                "Cụm danh từ 'The meeting this morning' đóng vai trò chủ ngữ số ít -> dùng 'wasn't'.",
                                "'wasn't very long' mang sắc thái nhẹ nhàng, tự nhiên (không dài lắm)."
                            ],
                            "native_alternatives": [
                                { "en": "The morning meeting was quick.", "note_vi": "Cách nói ngắn gọn trong môi trường công sở." }
                            ],
                            "pro_tip": "Trong tiếng Anh, dùng 'not very + tính từ' (not very long / not very expensive) nghe tự nhiên và lịch sự hơn nói thẳng."
                        }
                    },
                    {
                        id: "st4_01_08",
                        context: "Tình huống 8/15 • Nhận xét giá vé sau khi mua",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "food_shop",
                        tense: "past",
                        form: "negative",
                        explanation: "Phủ định với chủ ngữ số nhiều 'The tickets weren't...' kết hợp so sánh ngang bằng.",
                        vi: "Những chiếc vé đó không đắt như mình nghĩ.",
                        sampleCasual: "The tickets weren't as expensive as I thought.",
                        sampleFormal: "The tickets were not as expensive as I expected.",
                        ipa: "/ðə ˈtɪkɪts wɜːrnt æz ɪkˈspensɪv æz aɪ θɔːt/",
                        grammarHint: "Danh từ số nhiều 'The tickets' đi với 'weren't' + cấu trúc 'as expensive as I thought'.",
                        hints: [
                            {
                                "en": "The tickets",
                                "vi": "những chiếc vé",
                                "hintForm": "The tickets",
                                "lemma": "ticket",
                                "hintVi": "những chiếc vé",
                                "lemmaVi": "vé"
                            },
                            {
                                "en": "as expensive as",
                                "vi": "đắt như",
                                "hintForm": "as expensive as",
                                "lemma": "as expensive as",
                                "hintVi": "đắt như",
                                "lemmaVi": "đắt như"
                            },
                            {
                                "en": "thought",
                                "vi": "đã nghĩ",
                                "hintForm": "thought",
                                "lemma": "thought",
                                "hintVi": "đã nghĩ",
                                "lemmaVi": "đã nghĩ"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "The tickets weren't that expensive." }
                        ],
                        keywords: ["tickets", "weren't", "expensive", "thought"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu cực hay khi mua vé máy bay, vé xem phim hoặc đi du lịch về kể lại.",
                            "grammar_points": [
                                "'The tickets' là số nhiều -> dùng 'weren't' (rút gọn của 'were not').",
                                "Cụm cố định 'not as [Adj] as I thought' = không ... như mình nghĩ."
                            ],
                            "native_alternatives": [
                                { "en": "The tickets were actually pretty cheap.", "note_vi": "Dùng 'actually' để nhấn mạnh sự bất ngờ dễ chịu." }
                            ],
                            "pro_tip": "Cụm '... as I thought' dùng được với rất nhiều tính từ: 'It wasn't as hard as I thought' (không khó như mình nghĩ)."
                        }
                    },
                    {
                        id: "st4_01_09",
                        context: "Tình huống 9/15 • Phản hồi về chất lượng khách sạn",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "travel",
                        tense: "past",
                        form: "negative",
                        explanation: "Nói sự không hài lòng của nhiều người bằng 'They weren't happy with...'.",
                        vi: "Tối qua họ không hài lòng với phòng khách sạn.",
                        sampleCasual: "They weren't happy with the hotel room last night.",
                        sampleFormal: "They were not satisfied with the hotel room last night.",
                        ipa: "/ðeɪ wɜːrnt ˈhæpi wɪð ðə hoʊˈtel ruːm læst naɪt/",
                        grammarHint: "Dùng 'They weren't happy with...' (không hài lòng với cái gì).",
                        hints: [
                            {
                                "en": "happy with",
                                "vi": "hài lòng với",
                                "hintForm": "happy with",
                                "lemma": "happy with",
                                "hintVi": "hài lòng với",
                                "lemmaVi": "hài lòng với"
                            },
                            {
                                "en": "the hotel room",
                                "vi": "phòng khách sạn",
                                "hintForm": "the hotel room",
                                "lemma": "the hotel room",
                                "hintVi": "phòng khách sạn",
                                "lemmaVi": "phòng khách sạn"
                            },
                            {
                                "en": "last night",
                                "vi": "tối qua",
                                "hintForm": "last night",
                                "lemma": "last night",
                                "hintVi": "tối qua",
                                "lemmaVi": "tối qua"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "They weren't satisfied with the hotel room." }
                        ],
                        keywords: ["weren't", "happy", "with", "hotel", "room"],
                        aiExplanation: {
                            "context_summary": "Dùng khi kể lại trải nghiệm dịch vụ chưa ưng ý trong chuyến đi.",
                            "grammar_points": [
                                "Chủ ngữ 'They' đi với 'weren't'.",
                                "Cấu trúc 'be happy with something' = hài lòng với điều gì đó (rất thông dụng trong giao tiếp)."
                            ],
                            "native_alternatives": [
                                { "en": "They weren't thrilled with the hotel room.", "note_vi": "Cách nói tinh tế, giảm nhẹ nhưng vẫn rõ ý không ưng." }
                            ],
                            "pro_tip": "Phát âm 'weren't' là 1 âm tiết gọn /wɜːrnt/, không tách thành 'uơ-rần'."
                        }
                    },
                    {
                        id: "st4_01_10",
                        context: "Tình huống 10/15 • Hỏi thăm ngày hôm qua của bạn bè",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A1",
                        topic: "daily",
                        tense: "past",
                        form: "question",
                        explanation: "Đặt câu hỏi Yes/No trong quá khứ bằng cách đảo 'Were' lên đầu câu.",
                        vi: "Hôm qua bạn có bận lắm không?",
                        sampleCasual: "Were you very busy yesterday?",
                        sampleFormal: "Were you very busy yesterday?",
                        ipa: "/wɜːr juː ˈveri ˈbɪzi ˈjestərdeɪ/",
                        grammarHint: "Đảo 'Were' lên trước 'you' + 'very busy yesterday?'.",
                        hints: [
                            {
                                "en": "very busy",
                                "vi": "rất bận",
                                "hintForm": "very busy",
                                "lemma": "very busy",
                                "hintVi": "rất bận",
                                "lemmaVi": "rất bận"
                            },
                            {
                                "en": "yesterday",
                                "vi": "hôm qua",
                                "hintForm": "yesterday",
                                "lemma": "yesterday",
                                "hintVi": "hôm qua",
                                "lemmaVi": "hôm qua"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Were you super busy yesterday?" }
                        ],
                        keywords: ["were", "you", "busy", "yesterday"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi thăm đơn giản, thân thiện khi gặp lại bạn bè hoặc đồng nghiệp.",
                            "grammar_points": [
                                "Vì 'busy' là tính từ nên hỏi bằng 'Were you busy?' (tuyệt đối không hỏi 'Did you busy?').",
                                "Trả lời ngắn: 'Yes, I was.' / 'No, I wasn't.'"
                            ],
                            "native_alternatives": [
                                { "en": "Did you have a busy day yesterday?", "note_vi": "Cách hỏi tương đương dùng động từ 'have'." }
                            ],
                            "pro_tip": "Nhớ kiểm tra nhanh: phía sau là tính từ/danh từ/nơi chốn -> dùng Was/Were; phía sau là động từ hành động -> dùng Did."
                        }
                    },
                    {
                        id: "st4_01_11",
                        context: "Tình huống 11/15 • Hỏi thăm bạn mới đi du lịch về",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "travel",
                        tense: "past",
                        form: "question",
                        explanation: "Hỏi cảm nhận về một trải nghiệm đã qua bằng 'How was...?'",
                        vi: "Chuyến đi Nhật Bản của bạn thế nào?",
                        sampleCasual: "How was your trip to Japan?",
                        sampleFormal: "How was your trip to Japan?",
                        ipa: "/haʊ wəz jʊr trɪp tə dʒəˈpæn/",
                        grammarHint: "Mẫu câu hỏi cảm nhận kinh điển: 'How was + sự kiện/chuyến đi?'.",
                        hints: [
                            {
                                "en": "How was",
                                "vi": "... thế nào?",
                                "hintForm": "How was",
                                "lemma": "how was",
                                "hintVi": "... thế nào?",
                                "lemmaVi": "... thế nào?"
                            },
                            {
                                "en": "trip to Japan",
                                "vi": "chuyến đi Nhật Bản",
                                "hintForm": "trip to Japan",
                                "lemma": "trip to Japan",
                                "hintVi": "chuyến đi Nhật Bản",
                                "lemmaVi": "chuyến đi Nhật Bản"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "How was your vacation in Japan?" }
                        ],
                        keywords: ["how", "was", "trip", "japan"],
                        aiExplanation: {
                            "context_summary": "Một trong những câu mở đầu cuộc trò chuyện phổ biến nhất trong tiếng Anh.",
                            "grammar_points": [
                                "'your trip' là danh từ số ít -> dùng 'How was...?'.",
                                "Chuyến đi đến đâu dùng giới từ 'to': 'a trip to Japan'."
                            ],
                            "native_alternatives": [
                                { "en": "How did your trip to Japan go?", "note_vi": "Cách hỏi rất tự nhiên khác để hỏi chuyến đi diễn ra suôn sẻ không." }
                            ],
                            "pro_tip": "Bạn có thể áp dụng mẫu 'How was...?' cho mọi thứ: 'How was your weekend?', 'How was the movie?', 'How was your day?'."
                        }
                    },
                    {
                        id: "st4_01_12",
                        context: "Tình huống 12/15 • Hỏi vị trí của bạn bè tối hôm qua",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "daily",
                        tense: "past",
                        form: "question",
                        explanation: "Đặt câu hỏi Wh- với 'Where were you...?' để hỏi ai đó đã ở đâu.",
                        vi: "Tối qua lúc 9 giờ bạn ở đâu thế?",
                        sampleCasual: "Where were you at nine last night?",
                        sampleFormal: "Where were you at 9 p.m. last night?",
                        ipa: "/wer wɜːr juː æt naɪn læst naɪt/",
                        grammarHint: "Cấu trúc: 'Where + were + you' + thời gian 'at nine last night?'.",
                        hints: [
                            {
                                "en": "Where were you",
                                "vi": "bạn đã ở đâu",
                                "hintForm": "Where were you",
                                "lemma": "where were you",
                                "hintVi": "bạn đã ở đâu",
                                "lemmaVi": "bạn đã ở đâu"
                            },
                            {
                                "en": "at nine",
                                "vi": "lúc 9 giờ",
                                "hintForm": "at nine",
                                "lemma": "at nine",
                                "hintVi": "lúc 9 giờ",
                                "lemmaVi": "lúc 9 giờ"
                            },
                            {
                                "en": "last night",
                                "vi": "tối qua",
                                "hintForm": "last night",
                                "lemma": "last night",
                                "hintVi": "tối qua",
                                "lemmaVi": "tối qua"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Where were you around nine last night?" }
                        ],
                        keywords: ["where", "were", "you", "nine", "last", "night"],
                        aiExplanation: {
                            "context_summary": "Dùng khi gọi điện không thấy bạn nghe máy hoặc hỏi thăm lịch trình tối qua.",
                            "grammar_points": [
                                "Câu hỏi Wh- với to be: 'Where + was/were + S?' (không mượn trợ động từ 'did').",
                                "Dùng giới từ 'at' trước giờ cụ thể ('at nine')."
                            ],
                            "native_alternatives": [
                                { "en": "Where did you go last night?", "note_vi": "Chuyển sang hỏi hành động 'đã đi đâu'." }
                            ],
                            "pro_tip": "Phân biệt rõ phát âm hai từ liền nhau: 'Where' /wer/ (âm e) và 'were' /wɜːr/ (âm ơ dài cong lưỡi)."
                        }
                    },
                    {
                        id: "st4_01_13",
                        context: "Tình huống 13/15 • Hỏi về đồng nghiệp ở văn phòng",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "office",
                        tense: "past",
                        form: "question",
                        explanation: "Hỏi Yes/No với chủ ngữ số ít 'Was he late for...?'",
                        vi: "Sáng nay anh ấy có đi họp muộn không?",
                        sampleCasual: "Was he late for the meeting this morning?",
                        sampleFormal: "Was he late for the meeting this morning?",
                        ipa: "/wəz hiː leɪt fər ðə ˈmiːtɪŋ ðɪs ˈmɔːrnɪŋ/",
                        grammarHint: "Đảo 'Was' lên đầu + cụm 'late for the meeting' (muộn buổi họp).",
                        hints: [
                            {
                                "en": "late for",
                                "vi": "muộn (việc gì)",
                                "hintForm": "late for",
                                "lemma": "late for",
                                "hintVi": "muộn (việc gì)",
                                "lemmaVi": "muộn (việc gì)"
                            },
                            {
                                "en": "the meeting",
                                "vi": "buổi họp",
                                "hintForm": "the meeting",
                                "lemma": "meeting",
                                "hintVi": "buổi họp",
                                "lemmaVi": "cuộc họp"
                            },
                            {
                                "en": "this morning",
                                "vi": "sáng nay",
                                "hintForm": "this morning",
                                "lemma": "this morning",
                                "hintVi": "sáng nay",
                                "lemmaVi": "sáng nay"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Was he late to the meeting this morning?" }
                        ],
                        keywords: ["was", "late", "for", "meeting", "morning"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi thực tế ở môi trường làm việc khi hỏi lại tình hình buổi họp.",
                            "grammar_points": [
                                "Chủ ngữ 'he' -> đảo 'Was' lên đầu câu.",
                                "Cụm tính từ chuẩn: 'be late for something' (đi trễ giờ họp / giờ làm / giờ học)."
                            ],
                            "native_alternatives": [
                                { "en": "Did he make it to the meeting on time?", "note_vi": "Cách hỏi mềm mại hơn: anh ấy có kịp đến họp đúng giờ không?" }
                            ],
                            "pro_tip": "Nhớ giới từ 'for' sau 'late': 'late for work', 'late for class', 'late for the meeting'."
                        }
                    },
                    {
                        id: "st4_01_14",
                        context: "Tình huống 14/15 • Mô tả không khí đông đúc khi đi chơi",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "travel",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng cấu trúc 'There were + danh từ số nhiều' để kể có rất nhiều gì đó trong quá khứ.",
                        vi: "Cuối tuần trước ở phố cổ đông nghịt người.",
                        sampleCasual: "There were so many people in the Old Quarter last weekend.",
                        sampleFormal: "There were a lot of people in the Old Quarter last weekend.",
                        ipa: "/ðer wɜːr soʊ ˈmeni ˈpiːpl ɪn ði oʊld ˈkwɔːrtər læst ˈwiːkend/",
                        grammarHint: "Quá khứ của 'There are' là 'There were' + 'so many people' (rất nhiều người).",
                        hints: [
                            {
                                "en": "There were",
                                "vi": "đã có (số nhiều)",
                                "hintForm": "There were",
                                "lemma": "there were",
                                "hintVi": "đã có (số nhiều)",
                                "lemmaVi": "đã có (số nhiều)"
                            },
                            {
                                "en": "so many people",
                                "vi": "rất nhiều người",
                                "hintForm": "so many people",
                                "lemma": "so many people",
                                "hintVi": "rất nhiều người",
                                "lemmaVi": "rất nhiều người"
                            },
                            {
                                "en": "in the Old Quarter",
                                "vi": "ở phố cổ",
                                "hintForm": "in the Old Quarter",
                                "lemma": "in the old quarter",
                                "hintVi": "ở phố cổ",
                                "lemmaVi": "ở phố cổ"
                            },
                            {
                                "en": "last weekend",
                                "vi": "cuối tuần trước",
                                "hintForm": "last weekend",
                                "lemma": "last weekend",
                                "hintVi": "cuối tuần trước",
                                "lemmaVi": "cuối tuần trước"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "The Old Quarter was super crowded last weekend." }
                        ],
                        keywords: ["there", "were", "many", "people", "old", "quarter"],
                        aiExplanation: {
                            "context_summary": "Cấu trúc 'There was / There were' cực kỳ quan trọng khi miêu tả khung cảnh trong chuyến đi.",
                            "grammar_points": [
                                "'people' luôn là danh từ số nhiều -> dùng 'There were' (còn số ít/không đếm được dùng 'There was').",
                                "Dùng 'so many' để nhấn mạnh mức độ rất đông."
                            ],
                            "native_alternatives": [
                                { "en": "It was packed in the Old Quarter last weekend.", "note_vi": "'packed' là từ bản xứ cực hay để diễn tả đông nghẹt người." }
                            ],
                            "pro_tip": "Tránh dịch theo kiểu tiếng Việt là 'The Old Quarter had many people' — hãy dùng 'There were...' hoặc '... was crowded'."
                        }
                    },
                    {
                        id: "st4_01_15",
                        context: "Tình huống 15/15 • Giới thiệu vị trí công việc cũ trong phỏng vấn",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "interview",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Kể về vai trò nghề nghiệp trước đây bằng 'I was a + chức danh + at...'.",
                        vi: "Trước đây mình là trưởng nhóm ở công ty cũ.",
                        sampleCasual: "I was a team leader at my previous company.",
                        sampleFormal: "I was a team leader at my previous company.",
                        ipa: "/aɪ wəz ə tiːm ˈliːdər æt maɪ ˈpriːviəs ˈkʌmpəni/",
                        grammarHint: "Nhớ mạo từ 'a' trước nghề nghiệp/chức danh ('a team leader') và dùng 'previous company'.",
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
                                "en": "previous company",
                                "vi": "công ty cũ / trước đây",
                                "hintForm": "previous company",
                                "lemma": "previous company",
                                "hintVi": "công ty cũ / trước đây",
                                "lemmaVi": "công ty cũ / trước đây"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I used to be a team leader at my last company." }
                        ],
                        keywords: ["was", "team", "leader", "previous", "company"],
                        aiExplanation: {
                            "context_summary": "Câu giới thiệu kinh nghiệm ngắn gọn, chuyên nghiệp cho buổi phỏng vấn tiếng Anh.",
                            "grammar_points": [
                                "Trước danh từ nghề nghiệp/chức danh số ít luôn cần mạo từ 'a/an': 'I was a team leader'.",
                                "'previous company' trang trọng và chuyên nghiệp hơn 'old company'."
                            ],
                            "native_alternatives": [
                                { "en": "I worked as a team lead at my last company.", "note_vi": "Cách nói rất tự nhiên và hiện đại trong phỏng vấn." }
                            ],
                            "pro_tip": "Trong CV và phỏng vấn, dùng 'my previous company' hoặc 'my last company' thay vì 'my old company' để tránh gây hiểu nhầm là công ty đã lâu đời/cũ kỹ."
                        }
                      }   
                   ]
             },
                    // =========================================================================
            // TRẠM 2: QUÁ KHỨ ĐƠN — KHẲNG ĐỊNH (V-ED & BẤT QUY TẮC V2)
            // =========================================================================
            {
                id: "struct_past_simple_pos",
                number: 20,
                stageId: "stage_4",
                stage: "Chặng 4: Kể chuyện Quá khứ & Chuyến đi",
                orderInStage: 2,
                level: "A2",
                topics: ["daily", "office", "food_shop", "travel", "interview"],
                title: "Quá khứ đơn khẳng định (V-ed & V2) — Kể hành động đã làm",
                shortName: "Quá khứ đơn khẳng định (V-ed / V2)",
                formula: "(+) S + V-ed / V2 + (O) + mốc thời gian quá khứ",
                description: "Kể lại các hoạt động, lịch trình công việc, mua sắm và trải nghiệm đã hoàn tất trong quá khứ.",
                tips: [
                    "Động từ có quy tắc thêm -ed: watch -> watched, finish -> finished, try -> tried (đổi y -> ied).",
                    "Động từ bất quy tắc đổi sang cột 2 (V2): go -> went, buy -> bought, eat -> ate, meet -> met, take -> took, send -> sent.",
                    "Động từ quá khứ giữ nguyên cho mọi chủ ngữ (I / You / He / She / We / They đều chia giống nhau, không thêm -s)."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st4_02_01",
                        context: "Tình huống 1/15 • Kể chuyện giải trí tối qua",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A1",
                        topic: "daily",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Chia động từ có quy tắc 'watch' sang quá khứ 'watched'.",
                        vi: "Tối qua mình đã xem một bộ phim hay với gia đình.",
                        sampleCasual: "I watched a great movie with my family last night.",
                        sampleFormal: "I watched a great movie with my family last night.",
                        ipa: "/aɪ wɒtʃt ə ɡreɪt ˈmuːvi wɪð maɪ ˈfæməli læst naɪt/",
                        grammarHint: "Thêm '-ed' vào 'watch' thành 'watched' và đặt 'last night' ở cuối câu.",
                        hints: [
                            {
                                "en": "watched",
                                "vi": "đã xem",
                                "hintForm": "watched",
                                "lemma": "watch",
                                "hintVi": "đã xem",
                                "lemmaVi": "xem, theo dõi"
                            },
                            {
                                "en": "a great movie",
                                "vi": "một bộ phim hay",
                                "hintForm": "a great movie",
                                "lemma": "a great movie",
                                "hintVi": "một bộ phim hay",
                                "lemmaVi": "một bộ phim hay"
                            },
                            {
                                "en": "with my family",
                                "vi": "với gia đình mình",
                                "hintForm": "with my family",
                                "lemma": "with my family",
                                "hintVi": "với gia đình mình",
                                "lemmaVi": "với gia đình mình"
                            },
                            {
                                "en": "last night",
                                "vi": "tối qua",
                                "hintForm": "last night",
                                "lemma": "last night",
                                "hintVi": "tối qua",
                                "lemmaVi": "tối qua"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I watched a really good movie with my family last night." }
                        ],
                        keywords: ["watched", "great", "movie", "family", "last", "night"],
                        aiExplanation: {
                            "context_summary": "Câu mở đầu đời thường cực kỳ phổ biến khi kể lại buổi tối của bạn.",
                            "grammar_points": [
                                "'watch' là động từ có quy tắc -> thêm '-ed' thành 'watched'.",
                                "Âm cuối của 'watch' là /tʃ/ (âm vô thanh) nên đuôi '-ed' đọc bật nhẹ thành /t/: /wɒtʃt/."
                            ],
                            "native_alternatives": [
                                { "en": "My family and I watched a great movie last night.", "note_vi": "Đưa cả gia đình lên làm chủ ngữ cũng rất tự nhiên." }
                            ],
                            "pro_tip": "Đừng đọc 'watched' thành 2 âm tiết 'oát-chựt' — nó chỉ có đúng 1 âm tiết gọn /wɒtʃt/."
                        }
                    },
                    {
                        id: "st4_02_02",
                        context: "Tình huống 2/15 • Báo cáo tiến độ công việc",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A1",
                        topic: "office",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng động từ có quy tắc 'finished' để báo việc đã hoàn thành xong.",
                        vi: "Mình đã hoàn thành báo cáo trước bữa trưa.",
                        sampleCasual: "I finished the report before lunch.",
                        sampleFormal: "I finished the report before lunch.",
                        ipa: "/aɪ ˈfɪnɪʃt ðə rɪˈpɔːrt bɪˈfɔːr lʌntʃ/",
                        grammarHint: "Dùng 'finished' (đuôi -ed đọc là /t/) + 'the report before lunch'.",
                        hints: [
                            {
                                "en": "finished",
                                "vi": "đã hoàn thành",
                                "hintForm": "finished",
                                "lemma": "finished",
                                "hintVi": "đã hoàn thành",
                                "lemmaVi": "đã hoàn thành"
                            },
                            {
                                "en": "the report",
                                "vi": "bản báo cáo",
                                "hintForm": "the report",
                                "lemma": "report",
                                "hintVi": "bản báo cáo",
                                "lemmaVi": "báo cáo, tường thuật"
                            },
                            {
                                "en": "before lunch",
                                "vi": "trước bữa trưa",
                                "hintForm": "before lunch",
                                "lemma": "before lunch",
                                "hintVi": "trước bữa trưa",
                                "lemmaVi": "trước bữa trưa"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I completed the report before lunch." }
                        ],
                        keywords: ["finished", "report", "before", "lunch"],
                        aiExplanation: {
                            "context_summary": "Câu ngắn gọn, rõ ràng để cập nhật tiến độ với sếp hoặc đồng nghiệp.",
                            "grammar_points": [
                                "'finish' kết thúc bằng âm /ʃ/ nên '-ed' phát âm là /t/: /ˈfɪnɪʃt/.",
                                "Trước các bữa ăn nói chung ('breakfast', 'lunch', 'dinner') không dùng mạo từ 'the'."
                            ],
                            "native_alternatives": [
                                { "en": "I wrapped up the report before lunch.", "note_vi": "'wrap up' là cụm từ công sở rất hay để nói đã chốt gọn việc." }
                            ],
                            "pro_tip": "Nhớ không thêm 'the' trước bữa ăn: nói 'before lunch', không nói 'before the lunch'."
                        }
                    },
                    {
                        id: "st4_02_03",
                        context: "Tình huống 3/15 • Kể chuyện đi chợ sáng nay",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A1",
                        topic: "food_shop",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng động từ bất quy tắc 'bought' (quá khứ của 'buy').",
                        vi: "Sáng nay cô ấy đã mua ít trái cây tươi ở chợ.",
                        sampleCasual: "She bought some fresh fruit at the market this morning.",
                        sampleFormal: "She bought some fresh fruit at the market this morning.",
                        ipa: "/ʃiː bɔːt sʌm freʃ fruːt æt ðə ˈmɑːrkɪt ðɪs ˈmɔːrnɪŋ/",
                        grammarHint: "Quá khứ của 'buy' là 'bought' (không chia 'buyed'); 'fruit' dùng số ít không đếm được.",
                        hints: [
                            {
                                "en": "bought",
                                "vi": "đã mua",
                                "hintForm": "bought",
                                "lemma": "buy",
                                "hintVi": "đã mua",
                                "lemmaVi": "mua"
                            },
                            {
                                "en": "fresh fruit",
                                "vi": "trái cây tươi",
                                "hintForm": "fresh fruit",
                                "lemma": "fresh fruit",
                                "hintVi": "trái cây tươi",
                                "lemmaVi": "trái cây tươi"
                            },
                            {
                                "en": "at the market",
                                "vi": "ở chợ",
                                "hintForm": "at the market",
                                "lemma": "at the market",
                                "hintVi": "ở chợ",
                                "lemmaVi": "ở chợ"
                            },
                            {
                                "en": "this morning",
                                "vi": "sáng nay",
                                "hintForm": "this morning",
                                "lemma": "this morning",
                                "hintVi": "sáng nay",
                                "lemmaVi": "sáng nay"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "She picked up some fresh fruit at the market this morning." }
                        ],
                        keywords: ["bought", "fresh", "fruit", "market", "morning"],
                        aiExplanation: {
                            "context_summary": "Dùng khi kể về việc mua sắm thực phẩm hằng ngày.",
                            "grammar_points": [
                                "'buy' -> 'bought' /bɔːt/ (chữ 'gh' hoàn toàn câm).",
                                "'fruit' khi nói chung về hoa quả là danh từ không đếm được, không thêm '-s'."
                            ],
                            "native_alternatives": [
                                { "en": "She grabbed some fresh fruit from the market this morning.", "note_vi": "'grab' mang sắc thái ghé mua nhanh rất tự nhiên." }
                            ],
                            "pro_tip": "Chú ý tránh nhầm chính tả giữa 'bought' (quá khứ của buy — mua) và 'brought' (quá khứ của bring — mang đến)."
                        }
                    },
                    {
                        id: "st4_02_04",
                        context: "Tình huống 4/15 • Kể về kế hoạch đi chơi cuối tuần",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A1",
                        topic: "travel",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng động từ bất quy tắc 'went' (quá khứ của 'go') kèm 'to + địa điểm'.",
                        vi: "Cuối tuần trước chúng mình đã đi bãi biển.",
                        sampleCasual: "We went to the beach last weekend.",
                        sampleFormal: "We went to the beach last weekend.",
                        ipa: "/wiː went tə ðə biːtʃ læst ˈwiːkend/",
                        grammarHint: "Quá khứ của 'go' là 'went' + giới từ 'to' ('went to the beach').",
                        hints: [
                            {
                                "en": "went to",
                                "vi": "đã đi đến",
                                "hintForm": "went to",
                                "lemma": "went to",
                                "hintVi": "đã đi đến",
                                "lemmaVi": "đã đi đến"
                            },
                            {
                                "en": "the beach",
                                "vi": "bãi biển",
                                "hintForm": "the beach",
                                "lemma": "beach",
                                "hintVi": "bãi biển",
                                "lemmaVi": "bãi biển"
                            },
                            {
                                "en": "last weekend",
                                "vi": "cuối tuần trước",
                                "hintForm": "last weekend",
                                "lemma": "last weekend",
                                "hintVi": "cuối tuần trước",
                                "lemmaVi": "cuối tuần trước"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "We headed to the beach last weekend." }
                        ],
                        keywords: ["went", "beach", "last", "weekend"],
                        aiExplanation: {
                            "context_summary": "Một trong những mẫu câu quá khứ được dùng nhiều nhất khi nói chuyện đầu tuần.",
                            "grammar_points": [
                                "'go' đổi sang bất quy tắc thành 'went' cho mọi chủ ngữ.",
                                "Luôn đi kèm mạo từ 'the' trong cụm 'go to the beach' (đi biển)."
                            ],
                            "native_alternatives": [
                                { "en": "We took a trip to the beach last weekend.", "note_vi": "Nhấn mạnh đây là một chuyến đi chơi cuối tuần." }
                            ],
                            "pro_tip": "Phát âm 'beach' /biːtʃ/ cần kéo dài âm /iː/ rõ ràng để không bị nhầm nghĩa."
                        }
                    },
                    {
                        id: "st4_02_05",
                        context: "Tình huống 5/15 • Kể về bữa ăn hôm qua",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A1",
                        topic: "food_shop",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng động từ bất quy tắc 'ate' (quá khứ của 'eat').",
                        vi: "Hôm qua họ đã ăn phở ở một quán nhỏ gần đây.",
                        sampleCasual: "They ate pho at a small restaurant nearby yesterday.",
                        sampleFormal: "They ate pho at a small restaurant nearby yesterday.",
                        ipa: "/ðeɪ eɪt fʌ æt ə smɔːl ˈrestrɒnt ˈnɪrbaɪ ˈjestərdeɪ/",
                        grammarHint: "Quá khứ của 'eat' là 'ate' (/eɪt/) + trạng từ 'nearby' (gần đây).",
                        hints: [
                            {
                                "en": "ate",
                                "vi": "đã ăn",
                                "hintForm": "ate",
                                "lemma": "eat",
                                "hintVi": "đã ăn",
                                "lemmaVi": "ăn"
                            },
                            {
                                "en": "small restaurant",
                                "vi": "quán ăn nhỏ",
                                "hintForm": "small restaurant",
                                "lemma": "small restaurant",
                                "hintVi": "quán ăn nhỏ",
                                "lemmaVi": "quán ăn nhỏ"
                            },
                            {
                                "en": "nearby",
                                "vi": "gần đây",
                                "hintForm": "nearby",
                                "lemma": "nearby",
                                "hintVi": "gần đây",
                                "lemmaVi": "gần đây"
                            },
                            {
                                "en": "yesterday",
                                "vi": "hôm qua",
                                "hintForm": "yesterday",
                                "lemma": "yesterday",
                                "hintVi": "hôm qua",
                                "lemmaVi": "hôm qua"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "They had pho at a little restaurant nearby yesterday." }
                        ],
                        keywords: ["ate", "pho", "small", "restaurant", "nearby"],
                        aiExplanation: {
                            "context_summary": "Dùng khi kể về trải nghiệm ăn uống hằng ngày hoặc giới thiệu món ăn Việt Nam.",
                            "grammar_points": [
                                "'eat' -> 'ate' (đọc giống hệt số 8 'eight' /eɪt/ trong tiếng Anh-Mỹ).",
                                "Trạng từ 'nearby' đứng ngay sau danh từ 'a small restaurant'."
                            ],
                            "native_alternatives": [
                                { "en": "They had pho at a small local spot yesterday.", "note_vi": "Người bản xứ rất hay dùng 'had' thay cho 'ate' khi kể chuyện ăn uống." }
                            ],
                            "pro_tip": "Trong tiếng Anh, 'had' (quá khứ của have) dùng được cho cả ăn lẫn uống: 'I had coffee', 'They had pho'."
                        }
                    },
                    {
                        id: "st4_02_06",
                        context: "Tình huống 6/15 • Cập nhật liên hệ với khách hàng",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "office",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng động từ có quy tắc 'called' kết hợp mục đích 'to confirm...'.",
                        vi: "Chiều hôm qua anh ấy đã gọi cho khách hàng để xác nhận lịch.",
                        sampleCasual: "He called the client to confirm the schedule yesterday afternoon.",
                        sampleFormal: "He called the client to confirm the schedule yesterday afternoon.",
                        ipa: "/hiː kɔːld ðə ˈklaɪənt tə kənˈfɜːrm ðə ˈskedʒuːl ˈjestərdeɪ ˌæftərˈnuːn/",
                        grammarHint: "Không dùng giới từ 'for/to' sau 'called' — nói thẳng 'called the client to confirm...'.",
                        hints: [
                            {
                                "en": "called",
                                "vi": "đã gọi điện",
                                "hintForm": "called",
                                "lemma": "called",
                                "hintVi": "đã gọi điện",
                                "lemmaVi": "đã gọi điện"
                            },
                            {
                                "en": "the client",
                                "vi": "khách hàng",
                                "hintForm": "the client",
                                "lemma": "client",
                                "hintVi": "khách hàng",
                                "lemmaVi": "khách hàng"
                            },
                            {
                                "en": "confirm the schedule",
                                "vi": "xác nhận lịch trình",
                                "hintForm": "confirm the schedule",
                                "lemma": "confirm the schedule",
                                "hintVi": "xác nhận lịch trình",
                                "lemmaVi": "xác nhận lịch trình"
                            },
                            {
                                "en": "yesterday afternoon",
                                "vi": "chiều hôm qua",
                                "hintForm": "yesterday afternoon",
                                "lemma": "yesterday afternoon",
                                "hintVi": "chiều hôm qua",
                                "lemmaVi": "chiều hôm qua"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "He gave the client a call yesterday afternoon to confirm the schedule." }
                        ],
                        keywords: ["called", "client", "confirm", "schedule", "afternoon"],
                        aiExplanation: {
                            "context_summary": "Câu báo cáo công việc chuẩn mực tại văn phòng.",
                            "grammar_points": [
                                "'call someone' không cần giới từ 'to' hay 'for' ở giữa (không nói 'called to the client').",
                                "Dùng 'to + V nguyên mẫu' ('to confirm') để diễn đạt mục đích 'để làm gì'."
                            ],
                            "native_alternatives": [
                                { "en": "He phoned the client yesterday afternoon to double-check the schedule.", "note_vi": "'double-check' = kiểm tra xác nhận lại cho chắc." }
                            ],
                            "pro_tip": "'call' kết thúc bằng âm hữu thanh /l/ nên '-ed' đọc êm là /d/: /kɔːld/."
                        }
                    },
                    {
                        id: "st4_02_07",
                        context: "Tình huống 7/15 • Kể chuyện gặp gỡ bạn bè",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "daily",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng động từ bất quy tắc 'met' (quá khứ của 'meet').",
                        vi: "Tối qua mình đã gặp một người bạn cũ ở quán cà phê.",
                        sampleCasual: "I met an old friend at a coffee shop last night.",
                        sampleFormal: "I met an old friend at a cafe last night.",
                        ipa: "/aɪ met ən oʊld frend æt ə ˈkɒfi ʃɒp læst naɪt/",
                        grammarHint: "Quá khứ của 'meet' là 'met' (bỏ bớt 1 chữ 'e', đọc là /met/).",
                        hints: [
                            {
                                "en": "met",
                                "vi": "đã gặp",
                                "hintForm": "met",
                                "lemma": "meet",
                                "hintVi": "đã gặp",
                                "lemmaVi": "gặp gỡ, đáp ứng"
                            },
                            {
                                "en": "an old friend",
                                "vi": "một người bạn cũ",
                                "hintForm": "an old friend",
                                "lemma": "an old friend",
                                "hintVi": "một người bạn cũ",
                                "lemmaVi": "một người bạn cũ"
                            },
                            {
                                "en": "coffee shop",
                                "vi": "quán cà phê",
                                "hintForm": "coffee shop",
                                "lemma": "coffee shop",
                                "hintVi": "quán cà phê",
                                "lemmaVi": "quán cà phê"
                            },
                            {
                                "en": "last night",
                                "vi": "tối qua",
                                "hintForm": "last night",
                                "lemma": "last night",
                                "hintVi": "tối qua",
                                "lemmaVi": "tối qua"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I caught up with an old friend at a cafe last night." }
                        ],
                        keywords: ["met", "old", "friend", "coffee", "shop"],
                        aiExplanation: {
                            "context_summary": "Câu chuyện giao tiếp hằng ngày quen thuộc khi gặp lại người quen.",
                            "grammar_points": [
                                "'meet' /miːt/ -> quá khứ là 'met' /met/ (không dùng 'met with' trừ khi họp công việc).",
                                "Trước 'old' (nguyên âm /oʊ/) dùng mạo từ 'an'."
                            ],
                            "native_alternatives": [
                                { "en": "I met up with an old friend at a coffee shop last night.", "note_vi": "'meet up with' nhấn mạnh có hẹn gặp nhau đi chơi." }
                            ],
                            "pro_tip": "Phân biệt: 'met an old friend' (hẹn gặp hoặc tình cờ gặp) và 'ran into an old friend' (tình cờ đụng mặt)."
                        }
                    },
                    {
                        id: "st4_02_08",
                        context: "Tình huống 8/15 • Chuẩn bị cho chuyến du lịch",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "travel",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng động từ có quy tắc 'booked' (đã đặt chỗ/đặt phòng).",
                        vi: "Tuần trước chúng mình đã đặt phòng khách sạn trên mạng.",
                        sampleCasual: "We booked our hotel room online last week.",
                        sampleFormal: "We booked our hotel room online last week.",
                        ipa: "/wiː bʊkt ˈaʊər hoʊˈtel ruːm ˌɒnˈlaɪn læst wiːk/",
                        grammarHint: "'book' (đặt phòng/vé) thêm '-ed' thành 'booked' (/bʊkt/) + trạng từ 'online' (không cần 'on').",
                        hints: [
                            {
                                "en": "booked",
                                "vi": "đã đặt chỗ",
                                "hintForm": "booked",
                                "lemma": "book",
                                "hintVi": "đã đặt chỗ",
                                "lemmaVi": "sách, đặt chỗ"
                            },
                            {
                                "en": "hotel room",
                                "vi": "phòng khách sạn",
                                "hintForm": "hotel room",
                                "lemma": "hotel room",
                                "hintVi": "phòng khách sạn",
                                "lemmaVi": "phòng khách sạn"
                            },
                            {
                                "en": "online",
                                "vi": "trực tuyến, trên mạng",
                                "hintForm": "online",
                                "lemma": "online",
                                "hintVi": "trực tuyến, trên mạng",
                                "lemmaVi": "trực tuyến, trên mạng"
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
                            { label: "Tự nhiên khác", en: "We reserved our hotel room online last week." }
                        ],
                        keywords: ["booked", "hotel", "room", "online", "last", "week"],
                        aiExplanation: {
                            "context_summary": "Từ vựng cốt lõi khi nói về kế hoạch du lịch, đặt vé máy bay và khách sạn.",
                            "grammar_points": [
                                "'book' kết thúc bằng âm /k/ (vô thanh) nên 'booked' phát âm là /bʊkt/.",
                                "'online' đã là trạng từ sẵn nên không thêm giới từ 'on' (nói 'booked online', không nói 'booked on online')."
                            ],
                            "native_alternatives": [
                                { "en": "We booked our hotel online last week.", "note_vi": "Gọn hơn vẫn giữ nguyên nghĩa." }
                            ],
                            "pro_tip": "Bạn có thể dùng 'booked' cho mọi thứ cần đặt trước: 'booked a flight' (đặt vé máy bay), 'booked a table' (đặt bàn ăn)."
                        }
                    },
                    {
                        id: "st4_02_09",
                        context: "Tình huống 9/15 • Kể chuyện ra sân bay",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "travel",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng 'arrived at + địa điểm cụ thể' để kể thời điểm đến nơi.",
                        vi: "Chúng mình đã đến sân bay sớm hơn một tiếng.",
                        sampleCasual: "We arrived at the airport an hour early.",
                        sampleFormal: "We arrived at the airport one hour early.",
                        ipa: "/wiː əˈraɪvd æt ði ˈerpɔːrt ən ˈaʊər ˈɜːrli/",
                        grammarHint: "Dùng 'arrived at' (không dùng 'arrived to') + 'an hour early' (sớm một tiếng).",
                        hints: [
                            {
                                "en": "arrived at",
                                "vi": "đã đến (địa điểm)",
                                "hintForm": "arrived at",
                                "lemma": "arrived at",
                                "hintVi": "đã đến (địa điểm)",
                                "lemmaVi": "đã đến (địa điểm)"
                            },
                            {
                                "en": "the airport",
                                "vi": "sân bay",
                                "hintForm": "the airport",
                                "lemma": "airport",
                                "hintVi": "sân bay",
                                "lemmaVi": "sân bay"
                            },
                            {
                                "en": "an hour early",
                                "vi": "sớm một tiếng",
                                "hintForm": "an hour early",
                                "lemma": "an hour early",
                                "hintVi": "sớm một tiếng",
                                "lemmaVi": "sớm một tiếng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "We got to the airport an hour early." }
                        ],
                        keywords: ["arrived", "airport", "hour", "early"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu chuẩn xác cho chủ đề du lịch và sân bay.",
                            "grammar_points": [
                                "'arrive' đi với giới từ 'at' (địa điểm cụ thể: airport, hotel, station) hoặc 'in' (thành phố/quốc gia) — tuyệt đối không dùng 'arrive to'.",
                                "'hour' có chữ 'h' câm, bắt đầu bằng nguyên âm /aʊ/ -> dùng 'an hour'."
                            ],
                            "native_alternatives": [
                                { "en": "We got to the airport an hour ahead of time.", "note_vi": "'get to' là cách nói thân mật hơn 'arrive at'." }
                            ],
                            "pro_tip": "Cấu trúc '[khoảng thời gian] + early/late' cực kỳ hữu ích: 'ten minutes late' (muộn 10 phút), 'an hour early' (sớm 1 tiếng)."
                        }
                    },
                    {
                        id: "st4_02_10",
                        context: "Tình huống 10/15 • Bàn giao tài liệu trong nhóm",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "office",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng động từ bất quy tắc 'sent' (quá khứ của 'send').",
                        vi: "Sáng nay cô ấy đã gửi toàn bộ tệp tin cho cả nhóm.",
                        sampleCasual: "She sent all the files to the team this morning.",
                        sampleFormal: "She sent all the files to the team this morning.",
                        ipa: "/ʃiː sent ɔːl ðə faɪlz tə ðə tiːm ðɪs ˈmɔːrnɪŋ/",
                        grammarHint: "Quá khứ của 'send' đổi chữ 'd' thành 't' -> 'sent', kết hợp cấu trúc 'sent sth to sb'.",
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
                                "en": "all the files",
                                "vi": "toàn bộ tệp tin",
                                "hintForm": "all the files",
                                "lemma": "all the files",
                                "hintVi": "toàn bộ tệp tin",
                                "lemmaVi": "toàn bộ tệp tin"
                            },
                            {
                                "en": "to the team",
                                "vi": "cho cả nhóm",
                                "hintForm": "to the team",
                                "lemma": "to the team",
                                "hintVi": "cho cả nhóm",
                                "lemmaVi": "cho cả nhóm"
                            },
                            {
                                "en": "this morning",
                                "vi": "sáng nay",
                                "hintForm": "this morning",
                                "lemma": "this morning",
                                "hintVi": "sáng nay",
                                "lemmaVi": "sáng nay"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "She sent the team all the files this morning." }
                        ],
                        keywords: ["sent", "all", "files", "team", "morning"],
                        aiExplanation: {
                            "context_summary": "Câu giao tiếp quen thuộc hằng ngày khi phối hợp công việc nhóm.",
                            "grammar_points": [
                                "Nhóm động từ đổi '-d' thành '-t' ở quá khứ: send -> sent, spend -> spent, lend -> lent, build -> built.",
                                "Cấu trúc 'all the + danh từ số nhiều': 'all the files'."
                            ],
                            "native_alternatives": [
                                { "en": "She shared all the files with the team this morning.", "note_vi": "Dùng khi chia sẻ qua Google Drive hoặc thư mục chung." }
                            ],
                            "pro_tip": "Phát âm rõ âm cuối /t/ ở 'sent' để phân biệt với hiện tại 'send' (/d/)."
                        }
                    },
                    {
                        id: "st4_02_11",
                        context: "Tình huống 11/15 • Kể kỷ niệm chụp ảnh khi đi chơi",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "travel",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng cụm cố định 'took photos' (quá khứ của 'take photos').",
                        vi: "Chúng mình đã chụp rất nhiều ảnh đẹp trong chuyến đi.",
                        sampleCasual: "We took a lot of great photos during the trip.",
                        sampleFormal: "We took many great photos during the trip.",
                        ipa: "/wiː tʊk ə lɒt əv ɡreɪt ˈfoʊtoʊz ˈdjʊrɪŋ ðə trɪp/",
                        grammarHint: "Quá khứ của 'take' là 'took'; chụp ảnh luôn dùng 'take/took photos' (không dùng 'shoot/make').",
                        hints: [
                            {
                                "en": "took",
                                "vi": "đã chụp (ảnh)",
                                "hintForm": "took",
                                "lemma": "take",
                                "hintVi": "đã chụp (ảnh)",
                                "lemmaVi": "lấy, cầm, đưa"
                            },
                            {
                                "en": "a lot of",
                                "vi": "rất nhiều",
                                "hintForm": "a lot of",
                                "lemma": "a lot of",
                                "hintVi": "rất nhiều",
                                "lemmaVi": "rất nhiều"
                            },
                            {
                                "en": "great photos",
                                "vi": "những bức ảnh đẹp",
                                "hintForm": "great photos",
                                "lemma": "great photos",
                                "hintVi": "những bức ảnh đẹp",
                                "lemmaVi": "những bức ảnh đẹp"
                            },
                            {
                                "en": "during the trip",
                                "vi": "trong suốt chuyến đi",
                                "hintForm": "during the trip",
                                "lemma": "during the trip",
                                "hintVi": "trong suốt chuyến đi",
                                "lemmaVi": "trong suốt chuyến đi"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "We took tons of great pictures on the trip." }
                        ],
                        keywords: ["took", "lot", "great", "photos", "during", "trip"],
                        aiExplanation: {
                            "context_summary": "Câu không thể thiếu khi khoe ảnh và kể lại chuyến du lịch với bạn bè.",
                            "grammar_points": [
                                "Cụm động từ cố định (collocation): 'take photos / take pictures' -> quá khứ là 'took photos'.",
                                "'during + danh từ' ('during the trip') = trong suốt khoảng thời gian đó."
                            ],
                            "native_alternatives": [
                                { "en": "We took so many nice pictures on our trip.", "note_vi": "Cách nói thân mật, hào hứng khi chia sẻ trải nghiệm." }
                            ],
                            "pro_tip": "Danh từ số nhiều của 'photo' chỉ thêm '-s' thành 'photos' (không thêm '-es')."
                        }
                    },
                    {
                        id: "st4_02_12",
                        context: "Tình huống 12/15 • Kể lịch sinh hoạt buổi sáng",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "daily",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Nối hai hành động quá khứ liên tiếp bằng 'and' ('woke up ... and went ...').",
                        vi: "Sáng nay mình dậy sớm và đi chạy bộ.",
                        sampleCasual: "I woke up early and went for a run this morning.",
                        sampleFormal: "I woke up early and went for a run this morning.",
                        ipa: "/aɪ woʊk ʌp ˈɜːrli ənd went fər ə rʌn ðɪs ˈmɔːrnɪŋ/",
                        grammarHint: "Cả hai động từ đều chia quá khứ bất quy tắc: 'wake up -> woke up' và 'go -> went for a run'.",
                        hints: [
                            {
                                "en": "woke up",
                                "vi": "đã thức dậy",
                                "hintForm": "woke up",
                                "lemma": "woke up",
                                "hintVi": "đã thức dậy",
                                "lemmaVi": "đã thức dậy"
                            },
                            {
                                "en": "early",
                                "vi": "sớm",
                                "hintForm": "early",
                                "lemma": "early",
                                "hintVi": "sớm",
                                "lemmaVi": "sớm"
                            },
                            {
                                "en": "went for a run",
                                "vi": "đã đi chạy bộ",
                                "hintForm": "went for a run",
                                "lemma": "went for a run",
                                "hintVi": "đã đi chạy bộ",
                                "lemmaVi": "đã đi chạy bộ"
                            },
                            {
                                "en": "this morning",
                                "vi": "sáng nay",
                                "hintForm": "this morning",
                                "lemma": "this morning",
                                "hintVi": "sáng nay",
                                "lemmaVi": "sáng nay"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I got up early and went jogging this morning." }
                        ],
                        keywords: ["woke", "early", "went", "run", "morning"],
                        aiExplanation: {
                            "context_summary": "Cách nối 2 hành động liên tiếp cực kỳ tự nhiên để câu chuyện không bị cụt ngủn.",
                            "grammar_points": [
                                "Khi cùng một chủ ngữ 'I' làm 2 việc nối tiếp bằng 'and', cả 2 động từ đều phải chia quá khứ ('woke up' và 'went').",
                                "Cụm rất bản xứ: 'go for a run' (đi chạy bộ), 'go for a walk' (đi dạo)."
                            ],
                            "native_alternatives": [
                                { "en": "I got up early to go for a quick run this morning.", "note_vi": "Nhấn mạnh dậy sớm với mục đích đi chạy." }
                            ],
                            "pro_tip": "Phân biệt nhẹ: 'wake up' là mở mắt tỉnh giấc, còn 'get up' là bước ra khỏi giường."
                        }
                    },
                    {
                        id: "st4_02_13",
                        context: "Tình huống 13/15 • Trải nghiệm ẩm thực khi đi chơi",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "food_shop",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Chia động từ tận cùng là phụ âm + 'y' ('try' -> 'tried').",
                        vi: "Tối qua chúng mình đã thử một món ăn địa phương mới.",
                        sampleCasual: "We tried a new local dish last night.",
                        sampleFormal: "We tried a new local dish last night.",
                        ipa: "/wiː traɪd ə njuː ˈloʊkl dɪʃ læst naɪt/",
                        grammarHint: "'try' kết thúc bằng phụ âm 'r' + 'y' -> đổi 'y' thành 'i' rồi thêm '-ed' thành 'tried'.",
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
                                "en": "a new local dish",
                                "vi": "một món ăn địa phương mới",
                                "hintForm": "a new local dish",
                                "lemma": "a new local dish",
                                "hintVi": "một món ăn địa phương mới",
                                "lemmaVi": "một món ăn địa phương mới"
                            },
                            {
                                "en": "last night",
                                "vi": "tối qua",
                                "hintForm": "last night",
                                "lemma": "last night",
                                "hintVi": "tối qua",
                                "lemmaVi": "tối qua"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "We tried a new local specialty last night." }
                        ],
                        keywords: ["tried", "new", "local", "dish", "last", "night"],
                        aiExplanation: {
                            "context_summary": "Câu chuyện ẩm thực rất hay dùng khi kể về chuyến đi hoặc khám phá quán mới.",
                            "grammar_points": [
                                "Quy tắc chính tả '-y': phụ âm + y -> '-ied' (try -> tried, study -> studied); nguyên âm + y -> giữ nguyên 'y' (play -> played, stay -> stayed).",
                                "'local dish' = món ăn địa phương."
                            ],
                            "native_alternatives": [
                                { "en": "We tried out a new local dish last night.", "note_vi": "'try out' mang sắc thái thử nghiệm điều mới mẻ." }
                            ],
                            "pro_tip": "Phân biệt 'food' (đồ ăn nói chung, không đếm được) và 'dish' (một món ăn cụ thể, đếm được: 'a local dish')."
                        }
                    },
                    {
                        id: "st4_02_14",
                        context: "Tình huống 14/15 • Kể lại lịch họp hôm qua ở công ty",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "office",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng động từ bất quy tắc 'had' (quá khứ của 'have') trong cụm 'had a quick meeting'.",
                        vi: "Hôm qua cả nhóm đã có một cuộc họp nhanh về dự án.",
                        sampleCasual: "Our team had a quick meeting about the project yesterday.",
                        sampleFormal: "Our team had a brief meeting about the project yesterday.",
                        ipa: "/ˈaʊər tiːm hæd ə kwɪk ˈmiːtɪŋ əˈbaʊt ðə ˈprɒdʒekt ˈjestərdeɪ/",
                        grammarHint: "Quá khứ của 'have a meeting' là 'had a quick meeting' + 'about the project'.",
                        hints: [
                            {
                                "en": "had a quick meeting",
                                "vi": "đã có một cuộc họp nhanh",
                                "hintForm": "had a quick meeting",
                                "lemma": "had a quick meeting",
                                "hintVi": "đã có một cuộc họp nhanh",
                                "lemmaVi": "đã có một cuộc họp nhanh"
                            },
                            {
                                "en": "about the project",
                                "vi": "về dự án",
                                "hintForm": "about the project",
                                "lemma": "about the project",
                                "hintVi": "về dự án",
                                "lemmaVi": "về dự án"
                            },
                            {
                                "en": "yesterday",
                                "vi": "hôm qua",
                                "hintForm": "yesterday",
                                "lemma": "yesterday",
                                "hintVi": "hôm qua",
                                "lemmaVi": "hôm qua"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "We had a short team meeting about the project yesterday." }
                        ],
                        keywords: ["team", "had", "quick", "meeting", "project", "yesterday"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu công sở thực tế dùng hằng ngày khi tóm tắt hoạt động nhóm.",
                            "grammar_points": [
                                "'have' và 'has' ở hiện tại đều đổi sang quá khứ là 'had'.",
                                "'a quick meeting' tự nhiên hơn 'a fast meeting' (không dùng 'fast' cho cuộc họp)."
                            ],
                            "native_alternatives": [
                                { "en": "Our team held a quick catch-up on the project yesterday.", "note_vi": "'catch-up' là từ công sở chỉ buổi họp ngắn cập nhật tiến độ." }
                            ],
                            "pro_tip": "Nhớ cặp từ chuẩn: 'quick meeting / quick call / quick break' (nhanh gọn), không dùng 'fast'."
                        }
                    },
                    {
                        id: "st4_02_15",
                        context: "Tình huống 15/15 • Kể kinh nghiệm làm việc khi phỏng vấn",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "interview",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng 'worked for + công ty + for + khoảng thời gian' cho công việc đã kết thúc.",
                        vi: "Trước đây mình đã làm việc cho một công ty thiết kế trong ba năm.",
                        sampleCasual: "I worked for a design company for three years.",
                        sampleFormal: "I worked for a design company for three years.",
                        ipa: "/aɪ wɜːrkt fər ə dɪˈzaɪn ˈkʌmpəni fər θriː jɪrz/",
                        grammarHint: "Công việc đã kết thúc dùng Quá khứ đơn 'worked for...' (không dùng Hiện tại hoàn thành).",
                        hints: [
                            {
                                "en": "worked for",
                                "vi": "đã làm việc cho",
                                "hintForm": "worked for",
                                "lemma": "worked for",
                                "hintVi": "đã làm việc cho",
                                "lemmaVi": "đã làm việc cho"
                            },
                            {
                                "en": "design company",
                                "vi": "công ty thiết kế",
                                "hintForm": "design company",
                                "lemma": "design company",
                                "hintVi": "công ty thiết kế",
                                "lemmaVi": "công ty thiết kế"
                            },
                            {
                                "en": "for three years",
                                "vi": "trong ba năm",
                                "hintForm": "for three years",
                                "lemma": "for three years",
                                "hintVi": "trong ba năm",
                                "lemmaVi": "trong ba năm"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I worked at a design company for three years." }
                        ],
                        keywords: ["worked", "design", "company", "three", "years"],
                        aiExplanation: {
                            "context_summary": "Câu tiêu chuẩn để tóm tắt quá trình công tác cũ trong buổi phỏng vấn.",
                            "grammar_points": [
                                "Khi công việc đó đã chấm dứt trong quá khứ (không còn làm ở đó nữa), dùng Quá khứ đơn 'I worked... for three years'.",
                                "'work' kết thúc bằng /k/ (vô thanh) nên 'worked' phát âm gọn 1 âm tiết là /wɜːrkt/."
                            ],
                            "native_alternatives": [
                                { "en": "I spent three years working at a design studio.", "note_vi": "Cách diễn đạt mượt mà và ấn tượng hơn khi phỏng vấn." }
                            ],
                            "pro_tip": "Phân biệt nhanh: đã nghỉ việc ở đó -> 'I worked there for 3 years'; hiện vẫn đang làm -> 'I've worked here for 3 years'."
                        }
                }
            ]
        },
                    // =========================================================================
            // TRẠM 3: QUÁ KHỨ ĐƠN — PHỦ ĐỊNH & CÂU HỎI (DIDN'T / DID)
            // =========================================================================
            {
                id: "struct_past_simple_neg_q",
                number: 21,
                stageId: "stage_4",
                stage: "Chặng 4: Kể chuyện Quá khứ & Chuyến đi",
                orderInStage: 3,
                level: "A2",
                topics: ["daily", "office", "food_shop", "travel", "interview"],
                title: "Quá khứ đơn phủ định & Câu hỏi (didn't / Did) — Hỏi & Phủ nhận việc đã qua",
                shortName: "Quá khứ đơn (didn't / Did)",
                formula: "(-) S + didn't + V(nguyên mẫu)  |  (?) (Wh-) + Did + S + V(nguyên mẫu)?",
                description: "Dùng để nói điều đã không xảy ra và đặt câu hỏi về các hoạt động, lịch trình, chi phí hay quyết định trong quá khứ.",
                tips: [
                    "Quy tắc vàng: hễ đã có 'didn't' hoặc 'Did' thì động từ chính LUÔN quay về dạng nguyên mẫu (không thêm -ed, không chia V2): 'didn't go', 'Did you buy?'.",
                    "Trợ động từ 'didn't / Did' dùng chung cho tất cả các chủ ngữ (I / You / He / She / We / They).",
                    "Trả lời ngắn cho câu hỏi Yes/No: 'Yes, I did.' / 'No, I didn't.'."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st4_03_01",
                        context: "Tình huống 1/15 • Kể chuyện giấc ngủ tối qua",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A1",
                        topic: "daily",
                        tense: "past",
                        form: "negative",
                        explanation: "Phủ định hành động trong quá khứ bằng 'didn't + V nguyên mẫu (sleep)'.",
                        vi: "Tối qua mình không ngủ ngon lắm.",
                        sampleCasual: "I didn't sleep very well last night.",
                        sampleFormal: "I did not sleep very well last night.",
                        ipa: "/aɪ ˈdɪdnt sliːp ˈveri wel læst naɪt/",
                        grammarHint: "Sau 'didn't' giữ nguyên mẫu 'sleep' (không dùng 'slept') + trạng từ 'very well'.",
                        hints: [
                            {
                                "en": "sleep",
                                "vi": "ngủ",
                                "hintForm": "sleep",
                                "lemma": "sleep",
                                "hintVi": "ngủ",
                                "lemmaVi": "ngủ"
                            },
                            {
                                "en": "very well",
                                "vi": "ngon, tốt lắm",
                                "hintForm": "very well",
                                "lemma": "very well",
                                "hintVi": "ngon, tốt lắm",
                                "lemmaVi": "ngon, tốt lắm"
                            },
                            {
                                "en": "last night",
                                "vi": "tối qua",
                                "hintForm": "last night",
                                "lemma": "last night",
                                "hintVi": "tối qua",
                                "lemmaVi": "tối qua"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I didn't get much sleep last night." }
                        ],
                        keywords: ["didn't", "sleep", "well", "last", "night"],
                        aiExplanation: {
                            "context_summary": "Câu mở đầu cực kỳ quen thuộc khi giải thích vì sao sáng hôm nay bạn hơi mệt.",
                            "grammar_points": [
                                "Đã có trợ động từ 'didn't' thì động từ 'sleep' phải ở dạng nguyên mẫu (tuyệt đối không nói 'didn't slept').",
                                "Bổ nghĩa cho động từ 'sleep' dùng trạng từ 'well' (không dùng tính từ 'good')."
                            ],
                            "native_alternatives": [
                                { "en": "I barely slept last night.", "note_vi": "Nhấn mạnh tối qua mình hầu như không chợp mắt được." }
                            ],
                            "pro_tip": "Cụm 'sleep well' = ngủ ngon. Khi nói chúc ngủ ngon kiểu thân mật, người bản xứ cũng hay nói 'Sleep well!'."
                        }
                    },
                    {
                        id: "st4_03_02",
                        context: "Tình huống 2/15 • Phản hồi đồng nghiệp ở văn phòng",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A1",
                        topic: "office",
                        tense: "past",
                        form: "negative",
                        explanation: "Dùng 'I didn't see...' để báo mình chưa kịp nhìn thấy tin nhắn hoặc email.",
                        vi: "Sáng nay mình không thấy email của bạn.",
                        sampleCasual: "I didn't see your email this morning.",
                        sampleFormal: "I did not see your email this morning.",
                        ipa: "/aɪ ˈdɪdnt siː jʊr ˈiːmeɪl ðɪs ˈmɔːrnɪŋ/",
                        grammarHint: "Sau 'didn't' dùng nguyên mẫu 'see' (không chia 'saw').",
                        hints: [
                            {
                                "en": "see",
                                "vi": "nhìn thấy",
                                "hintForm": "see",
                                "lemma": "see",
                                "hintVi": "nhìn thấy",
                                "lemmaVi": "nhìn thấy"
                            },
                            {
                                "en": "email",
                                "vi": "thư điện tử, email",
                                "hintForm": "email",
                                "lemma": "email",
                                "hintVi": "thư điện tử, email",
                                "lemmaVi": "thư điện tử, email"
                            },
                            {
                                "en": "this morning",
                                "vi": "sáng nay",
                                "hintForm": "this morning",
                                "lemma": "this morning",
                                "hintVi": "sáng nay",
                                "lemmaVi": "sáng nay"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I missed your email this morning." }
                        ],
                        keywords: ["didn't", "see", "email", "morning"],
                        aiExplanation: {
                            "context_summary": "Câu giải thích lịch sự, rất hay dùng trong công việc khi trả lời email chậm.",
                            "grammar_points": [
                                "'didn't' + động từ nguyên mẫu 'see' (không nói 'didn't saw').",
                                "'this morning' dùng Quá khứ đơn khi thời điểm nói đã qua buổi sáng."
                            ],
                            "native_alternatives": [
                                { "en": "Sorry, I missed your email earlier today.", "note_vi": "'miss an email' là cách nói công sở rất tự nhiên khi lỡ bỏ sót thư." }
                            ],
                            "pro_tip": "Phát âm 'didn't' trong giao tiếp tự nhiên rất gọn: /ˈdɪdnt/ (âm /t/ cuối thường nuốt nhẹ trước phụ âm 's')."
                        }
                    },
                    {
                        id: "st4_03_03",
                        context: "Tình huống 3/15 • Kể chuyện đi mua sắm",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A1",
                        topic: "food_shop",
                        tense: "past",
                        form: "negative",
                        explanation: "Phủ định hành động mua sắm với chủ ngữ 'She' + 'didn't buy'.",
                        vi: "Hôm qua cô ấy không mua chiếc áo khoác đó.",
                        sampleCasual: "She didn't buy that jacket yesterday.",
                        sampleFormal: "She did not buy that jacket yesterday.",
                        ipa: "/ʃiː ˈdɪdnt baɪ ðæt ˈdʒækɪt ˈjestərdeɪ/",
                        grammarHint: "Dùng 'didn't buy' cho cả ngôi 'She' (không chia 'doesn't' hay 'didn't bought').",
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
                                "en": "jacket",
                                "vi": "áo khoác",
                                "hintForm": "jacket",
                                "lemma": "jacket",
                                "hintVi": "áo khoác",
                                "lemmaVi": "áo khoác"
                            },
                            {
                                "en": "yesterday",
                                "vi": "hôm qua",
                                "hintForm": "yesterday",
                                "lemma": "yesterday",
                                "hintVi": "hôm qua",
                                "lemmaVi": "hôm qua"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "She didn't end up buying that jacket yesterday." }
                        ],
                        keywords: ["didn't", "buy", "jacket", "yesterday"],
                        aiExplanation: {
                            "context_summary": "Dùng khi kể về việc cân nhắc nhưng cuối cùng không mua một món đồ.",
                            "grammar_points": [
                                "Ở Quá khứ đơn, mọi chủ ngữ kể cả 'He / She / It' đều dùng chung 'didn't' + V nguyên mẫu ('buy')."
                            ],
                            "native_alternatives": [
                                { "en": "She decided not to buy that jacket yesterday.", "note_vi": "Nhấn mạnh cô ấy đã chủ động quyết định không mua." }
                            ],
                            "pro_tip": "Cẩn thận lỗi phản xạ quen tay từ Trạm 4.2: khẳng định là 'bought', nhưng có 'didn't' phải trả về 'buy'."
                        }
                    },
                    {
                        id: "st4_03_04",
                        context: "Tình huống 4/15 • Than thở vì một ngày làm việc bận rộn",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "daily",
                        tense: "past",
                        form: "negative",
                        explanation: "Phủ định động từ 'have' ở quá khứ: 'didn't have enough time for...'.",
                        vi: "Hôm nay chúng mình không có đủ thời gian ăn trưa.",
                        sampleCasual: "We didn't have enough time for lunch today.",
                        sampleFormal: "We did not have enough time for lunch today.",
                        ipa: "/wiː ˈdɪdnt hæv ɪˈnʌf taɪm fər lʌntʃ təˈdeɪ/",
                        grammarHint: "Phủ định của 'had' là 'didn't have' (không nói 'hadn't') + 'enough time for lunch'.",
                        hints: [
                            {
                                "en": "enough time",
                                "vi": "đủ thời gian",
                                "hintForm": "enough time",
                                "lemma": "enough time",
                                "hintVi": "đủ thời gian",
                                "lemmaVi": "đủ thời gian"
                            },
                            {
                                "en": "for lunch",
                                "vi": "cho bữa trưa",
                                "hintForm": "for lunch",
                                "lemma": "for lunch",
                                "hintVi": "cho bữa trưa",
                                "lemmaVi": "cho bữa trưa"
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
                            { label: "Tự nhiên khác", en: "We didn't have enough time to grab lunch today." }
                        ],
                        keywords: ["didn't", "have", "enough", "time", "lunch"],
                        aiExplanation: {
                            "context_summary": "Câu giao tiếp siêu thực tế trong những ngày chạy deadline ở công ty.",
                            "grammar_points": [
                                "Với động từ thường 'have' (có), phủ định quá khứ là 'didn't have' + danh từ.",
                                "Từ 'enough' luôn đứng TRƯỚC danh từ: 'enough time', 'enough money'."
                            ],
                            "native_alternatives": [
                                { "en": "We were too busy to have lunch today.", "note_vi": "Cách diễn đạt tự nhiên khác nhấn mạnh sự bận rộn." }
                            ],
                            "pro_tip": "Phát âm 'enough' là /ɪˈnʌf/ — đuôi '-gh' đọc thành âm /f/ rõ ràng."
                        }
                    },
                    {
                        id: "st4_03_05",
                        context: "Tình huống 5/15 • Điểm danh cuộc họp nhóm hôm qua",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "office",
                        tense: "past",
                        form: "negative",
                        explanation: "Phủ định động từ có quy tắc: 'didn't join' (không thêm '-ed').",
                        vi: "Hôm qua anh ấy không tham gia cuộc họp nhóm.",
                        sampleCasual: "He didn't join the team meeting yesterday.",
                        sampleFormal: "He did not attend the team meeting yesterday.",
                        ipa: "/hiː ˈdɪdnt dʒɔɪn ðə tiːm ˈmiːtɪŋ ˈjestərdeɪ/",
                        grammarHint: "Dùng 'didn't join' (bỏ '-ed') và không thêm giới từ 'in' trước 'the team meeting'.",
                        hints: [
                            {
                                "en": "join",
                                "vi": "tham gia",
                                "hintForm": "join",
                                "lemma": "join",
                                "hintVi": "tham gia",
                                "lemmaVi": "tham gia"
                            },
                            {
                                "en": "team meeting",
                                "vi": "cuộc họp nhóm",
                                "hintForm": "team meeting",
                                "lemma": "team meeting",
                                "hintVi": "cuộc họp nhóm",
                                "lemmaVi": "cuộc họp nhóm"
                            },
                            {
                                "en": "yesterday",
                                "vi": "hôm qua",
                                "hintForm": "yesterday",
                                "lemma": "yesterday",
                                "hintVi": "hôm qua",
                                "lemmaVi": "hôm qua"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "He didn't attend the team meeting yesterday." }
                        ],
                        keywords: ["didn't", "join", "team", "meeting", "yesterday"],
                        aiExplanation: {
                            "context_summary": "Câu thông báo ngắn gọn khi nhắc lại ai đã có mặt hay vắng mặt trong buổi họp.",
                            "grammar_points": [
                                "Sau 'didn't', động từ 'join' không thêm '-ed' (không nói 'didn't joined').",
                                "Cả 'join' và 'attend' đều đi trực tiếp với tân ngữ ('join the meeting', không thêm 'in' hay 'to')."
                            ],
                            "native_alternatives": [
                                { "en": "He missed the team meeting yesterday.", "note_vi": "Dùng khi anh ấy bị lỡ cuộc họp." }
                            ],
                            "pro_tip": "Lỗi người Việt hay gặp: nói 'join in the meeting' — chỉ cần nói gọn 'join the meeting'."
                        }
                    },
                    {
                        id: "st4_03_06",
                        context: "Tình huống 6/15 • Kể chuyện hủy kèo đi chơi vì thời tiết",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "travel",
                        tense: "past",
                        form: "negative",
                        explanation: "Kết hợp 'didn't go out' với cụm chỉ nguyên nhân 'because of + danh từ'.",
                        vi: "Tối qua họ không ra ngoài vì trời mưa to.",
                        sampleCasual: "They didn't go out last night because of the heavy rain.",
                        sampleFormal: "They did not go out last night because of the heavy rain.",
                        ipa: "/ðeɪ ˈdɪdnt ɡoʊ aʊt læst naɪt bɪˈkɒz əv ðə ˈhevi reɪn/",
                        grammarHint: "Dùng 'didn't go out' (không dùng 'went') và 'because of + cụm danh từ (the heavy rain)'.",
                        hints: [
                            {
                                "en": "go out",
                                "vi": "ra ngoài đi chơi",
                                "hintForm": "go out",
                                "lemma": "go out",
                                "hintVi": "ra ngoài đi chơi",
                                "lemmaVi": "ra ngoài đi chơi"
                            },
                            {
                                "en": "last night",
                                "vi": "tối qua",
                                "hintForm": "last night",
                                "lemma": "last night",
                                "hintVi": "tối qua",
                                "lemmaVi": "tối qua"
                            },
                            {
                                "en": "because of",
                                "vi": "vì, bởi vì (+ danh từ)",
                                "hintForm": "because of",
                                "lemma": "because of",
                                "hintVi": "vì, bởi vì (+ danh từ)",
                                "lemmaVi": "vì, bởi vì (+ danh từ)"
                            },
                            {
                                "en": "heavy rain",
                                "vi": "mưa to",
                                "hintForm": "heavy rain",
                                "lemma": "heavy rain",
                                "hintVi": "mưa to",
                                "lemmaVi": "mưa to"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "They stayed in last night because it rained heavily." }
                        ],
                        keywords: ["didn't", "go", "out", "because", "heavy", "rain"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu cực hay để giải thích lý do phải hủy kế hoạch đi chơi hoặc du lịch.",
                            "grammar_points": [
                                "Phân biệt: 'because of + danh từ' ('because of the heavy rain') vs. 'because + mệnh đề S + V' ('because it was raining').",
                                "Mưa to trong tiếng Anh dùng cụm cố định 'heavy rain' (không dùng 'big rain')."
                            ],
                            "native_alternatives": [
                                { "en": "They didn't go out last night since it was pouring.", "note_vi": "Cách nói rất bản xứ khi trời mưa như trút nước." }
                            ],
                            "pro_tip": "Học theo cặp trái nghĩa cực tiện: 'go out' (ra ngoài chơi) ↔ 'stay in' (ở nhà)."
                        }
                    },
                    {
                        id: "st4_03_07",
                        context: "Tình huống 7/15 • Hỏi thăm kế hoạch cuối tuần của bạn bè",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A1",
                        topic: "daily",
                        tense: "past",
                        form: "question",
                        explanation: "Đặt câu hỏi Yes/No quá khứ với 'Did you + V nguyên mẫu' kết hợp 'anywhere'.",
                        vi: "Cuối tuần trước bạn có đi đâu chơi không?",
                        sampleCasual: "Did you go anywhere last weekend?",
                        sampleFormal: "Did you go anywhere over the weekend?",
                        ipa: "/dɪd juː ɡoʊ ˈeniwer læst ˈwiːkend/",
                        grammarHint: "Đưa 'Did' lên đầu câu, giữ nguyên mẫu 'go' và dùng 'anywhere' trong câu hỏi.",
                        hints: [
                            {
                                "en": "go anywhere",
                                "vi": "đi đâu đó (trong câu hỏi)",
                                "hintForm": "go anywhere",
                                "lemma": "go anywhere",
                                "hintVi": "đi đâu đó (trong câu hỏi)",
                                "lemmaVi": "đi đâu đó (trong câu hỏi)"
                            },
                            {
                                "en": "last weekend",
                                "vi": "cuối tuần trước",
                                "hintForm": "last weekend",
                                "lemma": "last weekend",
                                "hintVi": "cuối tuần trước",
                                "lemmaVi": "cuối tuần trước"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Did you go anywhere fun last weekend?" }
                        ],
                        keywords: ["did", "go", "anywhere", "last", "weekend"],
                        aiExplanation: {
                            "context_summary": "Câu bắt chuyện sáng thứ Hai phổ biến nhất ở văn phòng hoặc giữa bạn bè.",
                            "grammar_points": [
                                "Câu hỏi Yes/No Quá khứ đơn: 'Did + S + V nguyên mẫu?' ('Did you go...?', không hỏi 'Did you went...?').",
                                "Trong câu hỏi và phủ định, dùng 'anywhere' thay cho 'somewhere'."
                            ],
                            "native_alternatives": [
                                { "en": "Did you do anything fun over the weekend?", "note_vi": "Câu hỏi mở rộng cực kỳ tự nhiên để bắt chuyện đầu tuần." }
                            ],
                            "pro_tip": "Khi nói nhanh, người Mỹ hay nối 'Did you' nghe gần giống /ˈdɪdʒuː/ — nghe quen nối âm này sẽ giúp bạn bắt sóng câu hỏi cực nhanh."
                        }
                    },
                    {
                        id: "st4_03_08",
                        context: "Tình huống 8/15 • Hỏi cảm nhận sau bữa ăn",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A1",
                        topic: "food_shop",
                        tense: "past",
                        form: "question",
                        explanation: "Hỏi ý kiến về đồ ăn bằng 'Did you like...?' (giữ nguyên mẫu 'like').",
                        vi: "Bạn có thích đồ ăn ở nhà hàng đó không?",
                        sampleCasual: "Did you like the food at that restaurant?",
                        sampleFormal: "Did you enjoy the food at that restaurant?",
                        ipa: "/dɪd juː laɪk ðə fuːd æt ðæt ˈrestrɒnt/",
                        grammarHint: "Dùng 'Did you like...' + 'the food at that restaurant?'.",
                        hints: [
                            {
                                "en": "like",
                                "vi": "thích",
                                "hintForm": "like",
                                "lemma": "like",
                                "hintVi": "thích",
                                "lemmaVi": "thích"
                            },
                            {
                                "en": "the food",
                                "vi": "đồ ăn",
                                "hintForm": "the food",
                                "lemma": "food",
                                "hintVi": "đồ ăn",
                                "lemmaVi": "đồ ăn, thực phẩm"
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
                            { label: "Tự nhiên khác", en: "Did you enjoy the food at that place?" }
                        ],
                        keywords: ["did", "like", "food", "restaurant"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi thăm đơn giản, thân thiện sau khi bạn bè đi thử một quán ăn mới.",
                            "grammar_points": [
                                "'Did you like...?' là cách hỏi cảm nhận đã qua; tránh nhầm với 'Do you like...?' (sở thích chung chung).",
                                "Đã có 'Did' nên giữ nguyên 'like' (không thêm '-d')."
                            ],
                            "native_alternatives": [
                                { "en": "How was the food at that restaurant?", "note_vi": "Cách hỏi mở để đối phương miêu tả chi tiết hơn." }
                            ],
                            "pro_tip": "Nếu muốn hỏi lịch sự và ấm áp hơn khi mời khách ăn, hãy thay 'like' bằng 'enjoy': 'Did you enjoy your meal?'."
                        }
                    },
                    {
                        id: "st4_03_09",
                        context: "Tình huống 9/15 • Xác nhận đầu việc với đồng nghiệp",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "office",
                        tense: "past",
                        form: "question",
                        explanation: "Hỏi xác nhận công việc đã làm hôm qua bằng 'Did you send...?'.",
                        vi: "Hôm qua bạn có gửi báo cáo cho quản lý của chúng ta không?",
                        sampleCasual: "Did you send the report to our manager yesterday?",
                        sampleFormal: "Did you send the report to our manager yesterday?",
                        ipa: "/dɪd juː send ðə rɪˈpɔːrt tuː ˈaʊər ˈmænɪdʒər ˈjestərdeɪ/",
                        grammarHint: "Sau 'Did you' dùng nguyên mẫu 'send' (không chia 'sent') + 'to our manager'.",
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
                                "en": "report",
                                "vi": "bản báo cáo",
                                "hintForm": "report",
                                "lemma": "report",
                                "hintVi": "bản báo cáo",
                                "lemmaVi": "bản báo cáo"
                            },
                            {
                                "en": "manager",
                                "vi": "người quản lý",
                                "hintForm": "manager",
                                "lemma": "manager",
                                "hintVi": "người quản lý",
                                "lemmaVi": "người quản lý"
                            },
                            {
                                "en": "yesterday",
                                "vi": "hôm qua",
                                "hintForm": "yesterday",
                                "lemma": "yesterday",
                                "hintVi": "hôm qua",
                                "lemmaVi": "hôm qua"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Did you email our manager the report yesterday?" }
                        ],
                        keywords: ["did", "send", "report", "manager", "yesterday"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi rà soát tiến độ hằng ngày trong nhóm làm việc.",
                            "grammar_points": [
                                "Đã mượn 'Did' thì 'sent' quay về nguyên mẫu 'send'.",
                                "Cấu trúc: 'send [vật] to [người]' hoặc 'send [người] [vật]'."
                            ],
                            "native_alternatives": [
                                { "en": "Did you get a chance to send the report to our manager yesterday?", "note_vi": "Thêm 'get a chance to' giúp câu hỏi nghe rất mềm mại, không mang cảm giác thúc ép." }
                            ],
                            "pro_tip": "Trong môi trường công sở, thêm cụm 'Did you get a chance to...?' (Bạn đã có dịp... chưa?) là bí kíp giao tiếp cực khéo."
                        }
                    },
                    {
                        id: "st4_03_10",
                        context: "Tình huống 10/15 • Hỏi thăm người thân vừa ra sân bay",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "travel",
                        tense: "past",
                        form: "question",
                        explanation: "Dùng cụm 'catch a flight' (bắt kịp chuyến bay) trong câu hỏi Yes/No.",
                        vi: "Sáng nay họ có kịp bắt chuyến bay của họ không?",
                        sampleCasual: "Did they catch their flight this morning?",
                        sampleFormal: "Did they catch their flight this morning?",
                        ipa: "/dɪd ðeɪ kætʃ ðer flaɪt ðɪs ˈmɔːrnɪŋ/",
                        grammarHint: "Sau 'Did they' giữ nguyên mẫu 'catch' (không dùng 'caught') + 'their flight'.",
                        hints: [
                            {
                                "en": "catch",
                                "vi": "bắt kịp (chuyến bay/xe)",
                                "hintForm": "catch",
                                "lemma": "catch",
                                "hintVi": "bắt kịp (chuyến bay/xe)",
                                "lemmaVi": "bắt kịp (chuyến bay/xe)"
                            },
                            {
                                "en": "flight",
                                "vi": "chuyến bay",
                                "hintForm": "flight",
                                "lemma": "flight",
                                "hintVi": "chuyến bay",
                                "lemmaVi": "chuyến bay"
                            },
                            {
                                "en": "this morning",
                                "vi": "sáng nay",
                                "hintForm": "this morning",
                                "lemma": "this morning",
                                "hintVi": "sáng nay",
                                "lemmaVi": "sáng nay"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Did they make their flight this morning?" }
                        ],
                        keywords: ["did", "catch", "flight", "morning"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi rất thực tế khi lo lắng bạn bè hoặc đồng nghiệp đi sân bay sát giờ.",
                            "grammar_points": [
                                "Cụm từ cố định (collocation): 'catch a flight / train / bus' (bắt kịp chuyến) ↔ 'miss a flight' (lỡ chuyến).",
                                "Đã có 'Did' -> dùng nguyên mẫu 'catch'."
                            ],
                            "native_alternatives": [
                                { "en": "Did they make it onto their flight this morning?", "note_vi": "'make a flight' cũng là cách nói cực phổ biến của người bản xứ." }
                            ],
                            "pro_tip": "Phát âm 'flight' /flaɪt/ có âm cuối /t/ nhẹ và chữ 'gh' hoàn toàn câm."
                        }
                    },
                    {
                        id: "st4_03_11",
                        context: "Tình huống 11/15 • Trò chuyện hằng ngày về bữa ăn",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A1",
                        topic: "food_shop",
                        tense: "past",
                        form: "question",
                        explanation: "Đặt câu hỏi Wh- quá khứ với 'What did you + V nguyên mẫu...?'.",
                        vi: "Tối qua bạn đã ăn gì cho bữa tối thế?",
                        sampleCasual: "What did you eat for dinner last night?",
                        sampleFormal: "What did you have for dinner last night?",
                        ipa: "/wɒt dɪd juː iːt fər ˈdɪnər læst naɪt/",
                        grammarHint: "Trật tự chuẩn: 'What + did + you + eat' (nguyên mẫu, không dùng 'ate') + 'for dinner last night?'.",
                        hints: [
                            {
                                "en": "eat",
                                "vi": "ăn",
                                "hintForm": "eat",
                                "lemma": "eat",
                                "hintVi": "ăn",
                                "lemmaVi": "ăn"
                            },
                            {
                                "en": "for dinner",
                                "vi": "cho bữa tối",
                                "hintForm": "for dinner",
                                "lemma": "for dinner",
                                "hintVi": "cho bữa tối",
                                "lemmaVi": "cho bữa tối"
                            },
                            {
                                "en": "last night",
                                "vi": "tối qua",
                                "hintForm": "last night",
                                "lemma": "last night",
                                "hintVi": "tối qua",
                                "lemmaVi": "tối qua"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "What did you have for dinner last night?" }
                        ],
                        keywords: ["what", "did", "eat", "dinner", "last", "night"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu hỏi thông tin cực kỳ thân thuộc trong giao tiếp gia đình và bạn bè.",
                            "grammar_points": [
                                "Công thức câu hỏi Wh- ở Quá khứ đơn: 'Từ để hỏi + did + S + V nguyên mẫu?'.",
                                "Luôn dùng giới từ 'for' trước bữa ăn: 'for breakfast / for lunch / for dinner'."
                            ],
                            "native_alternatives": [
                                { "en": "What did you end up having for dinner last night?", "note_vi": "Dùng khi trước đó bạn kia còn đang phân vân chưa biết ăn gì." }
                            ],
                            "pro_tip": "Nói 'What did you have for dinner?' nghe tự nhiên chẳng kém 'eat' và dùng được cho mọi bữa ăn."
                        }
                    },
                    {
                        id: "st4_03_12",
                        context: "Tình huống 12/15 • Hỏi kinh nghiệm du lịch của bạn bè",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "travel",
                        tense: "past",
                        form: "question",
                        explanation: "Hỏi địa điểm lưu trú đã qua bằng 'Where did you stay...?'.",
                        vi: "Trong chuyến đi đó bạn đã ở đâu thế?",
                        sampleCasual: "Where did you stay during that trip?",
                        sampleFormal: "Where did you stay during that trip?",
                        ipa: "/wer dɪd juː steɪ ˈdjʊrɪŋ ðæt trɪp/",
                        grammarHint: "Dùng 'Where + did + you + stay' (nguyên mẫu, không thêm '-ed') + 'during that trip?'.",
                        hints: [
                            {
                                "en": "stay",
                                "vi": "ở lại, lưu trú",
                                "hintForm": "stay",
                                "lemma": "stay",
                                "hintVi": "ở lại, lưu trú",
                                "lemmaVi": "ở lại, lưu trú"
                            },
                            {
                                "en": "during",
                                "vi": "trong suốt",
                                "hintForm": "during",
                                "lemma": "during",
                                "hintVi": "trong suốt",
                                "lemmaVi": "trong suốt"
                            },
                            {
                                "en": "that trip",
                                "vi": "chuyến đi đó",
                                "hintForm": "that trip",
                                "lemma": "that trip",
                                "hintVi": "chuyến đi đó",
                                "lemmaVi": "chuyến đi đó"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Where did you stay on that trip?" }
                        ],
                        keywords: ["where", "did", "stay", "during", "trip"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi nối tiếp rất tự nhiên sau khi bạn nghe ai đó kể vừa đi du lịch về.",
                            "grammar_points": [
                                "'Where' đứng đầu câu, theo sau là trợ động từ 'did' + chủ ngữ 'you' + động từ nguyên mẫu 'stay'.",
                                "Với chuyến đi có thể dùng 'during that trip' hoặc 'on that trip'."
                            ],
                            "native_alternatives": [
                                { "en": "Which hotel did you stay at on that trip?", "note_vi": "Hỏi cụ thể tên khách sạn để tham khảo đặt phòng." }
                            ],
                            "pro_tip": "Phân biệt: hỏi vị trí đơn thuần dùng 'Where were you?' (Trạm 4.1), hỏi hành động lưu trú dùng 'Where did you stay?'."
                        }
                    },
                    {
                        id: "st4_03_13",
                        context: "Tình huống 13/15 • Hỏi giá một món đồ bạn bè mới mua",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "food_shop",
                        tense: "past",
                        form: "question",
                        explanation: "Hỏi số tiền đã trả trong quá khứ bằng 'How much did you pay for...?'.",
                        vi: "Bạn đã trả bao nhiêu tiền cho chiếc máy tính xách tay đó?",
                        sampleCasual: "How much did you pay for that laptop?",
                        sampleFormal: "How much did you pay for that laptop?",
                        ipa: "/haʊ mʌtʃ dɪd juː peɪ fər ðæt ˈlæptɑːp/",
                        grammarHint: "Cụm hỏi giá quá khứ: 'How much + did you + pay for + món đồ?' (giữ nguyên 'pay', không dùng 'paid').",
                        hints: [
                            {
                                "en": "How much",
                                "vi": "bao nhiêu tiền",
                                "hintForm": "How much",
                                "lemma": "how much",
                                "hintVi": "bao nhiêu tiền",
                                "lemmaVi": "bao nhiêu tiền"
                            },
                            {
                                "en": "pay for",
                                "vi": "trả tiền cho",
                                "hintForm": "pay for",
                                "lemma": "pay for",
                                "hintVi": "trả tiền cho",
                                "lemmaVi": "trả tiền cho"
                            },
                            {
                                "en": "laptop",
                                "vi": "máy tính xách tay",
                                "hintForm": "laptop",
                                "lemma": "laptop",
                                "hintVi": "máy tính xách tay",
                                "lemmaVi": "máy tính xách tay"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "How much did that laptop cost?" }
                        ],
                        keywords: ["how", "much", "did", "pay", "laptop"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi thực tế khi tham khảo giá mua sắm đồ công nghệ, vé máy bay hoặc đồ gia dụng.",
                            "grammar_points": [
                                "Động từ 'pay' luôn đi kèm giới từ 'for' trước món đồ được trả tiền ('pay for that laptop').",
                                "Đã có 'did' nên giữ nguyên mẫu 'pay' (câu trả lời mới chia 'I paid...')."
                            ],
                            "native_alternatives": [
                                { "en": "How much did you end up paying for that laptop?", "note_vi": "Hỏi giá chốt cuối cùng sau khi giảm giá hoặc cộng thêm phí." }
                            ],
                            "pro_tip": "Ghi nhớ cặp câu tương đương: 'How much did you pay for X?' = 'How much did X cost?' (X tốn bao nhiêu tiền?)."
                        }
                    },
                    {
                        id: "st4_03_14",
                        context: "Tình huống 14/15 • Hỏi lý do ở văn phòng",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "office",
                        tense: "past",
                        form: "question",
                        explanation: "Đặt câu hỏi lý do quá khứ với 'Why did he leave...?'.",
                        vi: "Tại sao hôm qua anh ấy lại rời văn phòng sớm thế?",
                        sampleCasual: "Why did he leave the office so early yesterday?",
                        sampleFormal: "Why did he leave the office so early yesterday?",
                        ipa: "/waɪ dɪd hiː liːv ði ˈɒfɪs soʊ ˈɜːrli ˈjestərdeɪ/",
                        grammarHint: "Sau 'Why did he' giữ nguyên mẫu 'leave' (không chia 'left') + 'so early yesterday?'.",
                        hints: [
                            {
                                "en": "leave",
                                "vi": "rời khỏi",
                                "hintForm": "leave",
                                "lemma": "leave",
                                "hintVi": "rời khỏi",
                                "lemmaVi": "rời khỏi"
                            },
                            {
                                "en": "the office",
                                "vi": "văn phòng",
                                "hintForm": "the office",
                                "lemma": "office",
                                "hintVi": "văn phòng",
                                "lemmaVi": "văn phòng, cơ quan"
                            },
                            {
                                "en": "so early",
                                "vi": "sớm thế",
                                "hintForm": "so early",
                                "lemma": "so early",
                                "hintVi": "sớm thế",
                                "lemmaVi": "sớm thế"
                            },
                            {
                                "en": "yesterday",
                                "vi": "hôm qua",
                                "hintForm": "yesterday",
                                "lemma": "yesterday",
                                "hintVi": "hôm qua",
                                "lemmaVi": "hôm qua"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Why did he leave work so early yesterday?" }
                        ],
                        keywords: ["why", "did", "leave", "office", "early", "yesterday"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi thăm thường gặp khi thấy đồng nghiệp về sớm bất thường.",
                            "grammar_points": [
                                "'leave' là ngoại động từ, đi thẳng với địa điểm ('leave the office', không thêm 'from').",
                                "Đã có 'did' -> giữ nguyên 'leave', câu trả lời mới đổi sang 'He left early because...'."
                            ],
                            "native_alternatives": [
                                { "en": "Why did he head out so early yesterday?", "note_vi": "'head out' là cụm từ thân mật rất hay dùng ở văn phòng khi ra về." }
                            ],
                            "pro_tip": "Phân biệt phát âm: 'leave' /liːv/ (âm i dài — rời đi) vs. 'live' /lɪv/ (âm i ngắn — sinh sống)."
                        }
                    },
                    {
                        id: "st4_03_15",
                        context: "Tình huống 15/15 • Câu hỏi kinh điển trong buổi phỏng vấn xin việc",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "interview",
                        tense: "past",
                        form: "question",
                        explanation: "Kết hợp 'Why did you decide to + V' — mẫu câu nhà tuyển dụng cực hay hỏi.",
                        vi: "Tại sao bạn lại quyết định nghỉ công việc trước đây?",
                        sampleCasual: "Why did you decide to leave your previous job?",
                        sampleFormal: "Why did you decide to leave your previous position?",
                        ipa: "/waɪ dɪd juː dɪˈsaɪd tə liːv jʊr ˈpriːviəs dʒɒb/",
                        grammarHint: "Sau 'Why did you' giữ nguyên 'decide' (không thêm '-d') + 'to leave your previous job?'.",
                        hints: [
                            {
                                "en": "decide to",
                                "vi": "quyết định làm gì",
                                "hintForm": "decide to",
                                "lemma": "decide to",
                                "hintVi": "quyết định làm gì",
                                "lemmaVi": "quyết định làm gì"
                            },
                            {
                                "en": "leave",
                                "vi": "rời bỏ, nghỉ việc",
                                "hintForm": "leave",
                                "lemma": "leave",
                                "hintVi": "rời bỏ, nghỉ việc",
                                "lemmaVi": "rời bỏ, nghỉ việc"
                            },
                            {
                                "en": "previous job",
                                "vi": "công việc trước đây",
                                "hintForm": "previous job",
                                "lemma": "previous job",
                                "hintVi": "công việc trước đây",
                                "lemmaVi": "công việc trước đây"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Why did you decide to leave your last job?" }
                        ],
                        keywords: ["why", "did", "decide", "leave", "previous", "job"],
                        aiExplanation: {
                            "context_summary": "Một trong những câu hỏi phỏng vấn tiếng Anh phổ biến nhất — nghe quen câu này giúp bạn không bị bất ngờ.",
                            "grammar_points": [
                                "Cấu trúc 'decide to + V nguyên mẫu' = quyết định làm việc gì.",
                                "Đã có trợ động từ 'did' nên 'decide' ở dạng nguyên mẫu (không chia 'decided')."
                            ],
                            "native_alternatives": [
                                { "en": "What made you decide to leave your previous role?", "note_vi": "Cách hỏi chuyên nghiệp, mềm mại hơn của nhà tuyển dụng." }
                            ],
                            "pro_tip": "Khi trả lời câu này trong phỏng vấn, luôn giữ thái độ tích cực (VD: 'I wanted a new challenge to grow my skills') thay vì chê công ty cũ."
                       }
                }
            ]
        },
        // =========================================================================
            // TRẠM 4: MỐC THỜI GIAN, LẦN ĐẦU & LẦN CUỐI (AGO, LAST, FIRST / LAST TIME)
            // =========================================================================
            {
                id: "struct_past_time_first_last",
                number: 22,
                stageId: "stage_4",
                stage: "Chặng 4: Kể chuyện Quá khứ & Chuyến đi",
                orderInStage: 4,
                level: "A2",
                topics: ["daily", "office", "food_shop", "travel", "interview"],
                title: "Mốc thời gian, Lần đầu & Lần cuối (ago, last, the first/last time)",
                shortName: "Mốc thời gian, Lần đầu & Lần cuối",
                formula: "S + V-ed/V2 + ... + [khoảng thời gian] ago / last ...  |  The first/last time + S + V-ed/V2 + was ...",
                description: "Dùng để định vị chính xác thời điểm một sự việc xảy ra trong quá khứ và kể về những cột mốc lần đầu, lần gần nhất.",
                tips: [
                    "'ago' luôn đứng SAU khoảng thời gian: 'two hours ago', 'a few days ago', 'five years ago' (không nói 'ago two hours').",
                    "Không dùng 'in / on / at' trước 'last': nói thẳng 'last week', 'last month', 'last summer', 'last year'.",
                    "Kể lần đầu/lần cuối dùng: 'for the first time' (lần đầu tiên), 'The first/last time I [V2] was...' và câu hỏi 'When was the last time you [V2]?'."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st4_04_01",
                        context: "Tình huống 1/15 • Trả lời đồng nghiệp rủ đi ăn",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A1",
                        topic: "daily",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng '[khoảng thời gian] + ago' để nói việc vừa xảy ra cách đây bao lâu.",
                        vi: "Mình đã ăn trưa cách đây hai tiếng.",
                        sampleCasual: "I had lunch two hours ago.",
                        sampleFormal: "I had lunch two hours ago.",
                        ipa: "/aɪ hæd lʌntʃ tuː ˈaʊərz əˈɡoʊ/",
                        grammarHint: "Đặt 'ago' ở cuối cụm thời gian: 'two hours ago' (không thêm 'before').",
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
                                "en": "two hours ago",
                                "vi": "cách đây hai tiếng",
                                "hintForm": "two hours ago",
                                "lemma": "two hours ago",
                                "hintVi": "cách đây hai tiếng",
                                "lemmaVi": "cách đây hai tiếng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I ate lunch two hours ago." }
                        ],
                        keywords: ["had", "lunch", "two", "hours", "ago"],
                        aiExplanation: {
                            "context_summary": "Câu giao tiếp hằng ngày cực gọn để báo mình đã ăn rồi.",
                            "grammar_points": [
                                "'ago' luôn đứng sau khoảng thời gian ('two hours ago') và luôn đi với thì Quá khứ đơn ('had lunch').",
                                "Từ 2 tiếng trở lên nhớ thêm '-s' vào 'hours'."
                            ],
                            "native_alternatives": [
                                { "en": "I already had lunch a couple of hours ago.", "note_vi": "'a couple of hours ago' = cách đây khoảng vài tiếng, nghe rất bản xứ." }
                            ],
                            "pro_tip": "Lưu ý: 'two hours ago' tính ngược từ hiện tại; đừng nhầm với 'two hours before' (tính trước một mốc khác)."
                        }
                    },
                    {
                        id: "st4_04_02",
                        context: "Tình huống 2/15 • Kể chuyện chuyển chỗ ở",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A1",
                        topic: "daily",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng 'moved to + địa điểm + [số năm] years ago' để nói mốc thời gian chuyển nhà.",
                        vi: "Gia đình mình đã chuyển đến thành phố này năm năm trước.",
                        sampleCasual: "My family moved to this city five years ago.",
                        sampleFormal: "My family moved to this city five years ago.",
                        ipa: "/maɪ ˈfæməli muːvd tə ðɪs ˈsɪti faɪv jɪrz əˈɡoʊ/",
                        grammarHint: "Dùng 'moved to this city' + mốc thời gian 'five years ago' ở cuối câu.",
                        hints: [
                            {
                                "en": "moved to",
                                "vi": "đã chuyển đến",
                                "hintForm": "moved to",
                                "lemma": "moved to",
                                "hintVi": "đã chuyển đến",
                                "lemmaVi": "đã chuyển đến"
                            },
                            {
                                "en": "this city",
                                "vi": "thành phố này",
                                "hintForm": "this city",
                                "lemma": "this city",
                                "hintVi": "thành phố này",
                                "lemmaVi": "thành phố này"
                            },
                            {
                                "en": "five years ago",
                                "vi": "năm năm trước",
                                "hintForm": "five years ago",
                                "lemma": "five years ago",
                                "hintVi": "năm năm trước",
                                "lemmaVi": "năm năm trước"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "My family relocated to this city five years ago." }
                        ],
                        keywords: ["family", "moved", "city", "five", "years", "ago"],
                        aiExplanation: {
                            "context_summary": "Câu giới thiệu hoàn cảnh sống rất phổ biến khi làm quen bạn mới.",
                            "grammar_points": [
                                "'move' đã có sẵn chữ 'e' cuối nên chỉ cần thêm '-d' thành 'moved' (/muːvd/).",
                                "'move to + địa điểm' = chuyển đến nơi nào đó."
                            ],
                            "native_alternatives": [
                                { "en": "We moved here five years ago.", "note_vi": "Cách nói ngắn gọn nhất khi đang ở sẵn thành phố đó (bỏ 'to' trước 'here')." }
                            ],
                            "pro_tip": "Nhớ ngoại lệ: nói 'moved to this city' (có 'to'), nhưng với 'here / there' thì bỏ 'to' ('moved here')."
                        }
                    },
                    {
                        id: "st4_04_03",
                        context: "Tình huống 3/15 • Hỏi thăm công việc mới của bạn bè",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A1",
                        topic: "office",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng cụm mốc thời gian 'last month' (không kèm giới từ phía trước).",
                        vi: "Cô ấy đã bắt đầu công việc mới vào tháng trước.",
                        sampleCasual: "She started her new job last month.",
                        sampleFormal: "She started her new position last month.",
                        ipa: "/ʃiː ˈstɑːrtɪd hɜːr njuː dʒɒb læst mʌnθ/",
                        grammarHint: "Thêm '-ed' vào 'start' thành 'started' (/ˈstɑːrtɪd/) và nói thẳng 'last month' (không dùng 'in last month').",
                        hints: [
                            {
                                "en": "started",
                                "vi": "đã bắt đầu",
                                "hintForm": "started",
                                "lemma": "start",
                                "hintVi": "đã bắt đầu",
                                "lemmaVi": "bắt đầu"
                            },
                            {
                                "en": "new job",
                                "vi": "công việc mới",
                                "hintForm": "new job",
                                "lemma": "new job",
                                "hintVi": "công việc mới",
                                "lemmaVi": "công việc mới"
                            },
                            {
                                "en": "last month",
                                "vi": "tháng trước",
                                "hintForm": "last month",
                                "lemma": "last month",
                                "hintVi": "tháng trước",
                                "lemmaVi": "tháng trước"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "She began her new job last month." }
                        ],
                        keywords: ["started", "new", "job", "last", "month"],
                        aiExplanation: {
                            "context_summary": "Câu cập nhật tin tức công việc ngắn gọn và tự nhiên.",
                            "grammar_points": [
                                "'start' tận cùng bằng âm /t/ nên đuôi '-ed' đọc thành thêm 1 âm tiết /ɪd/: /ˈstɑːrtɪd/.",
                                "Không bao giờ thêm 'in/on/at' trước 'last month'."
                            ],
                            "native_alternatives": [
                                { "en": "She just started her new job last month.", "note_vi": "Thêm 'just' nhấn mạnh cô ấy mới vào làm thôi." }
                            ],
                            "pro_tip": "Quy tắc đọc đuôi '-ed' thành /ɪd/ chỉ áp dụng cho động từ tận cùng bằng âm /t/ hoặc /d/: started, wanted, decided, visited."
                        }
                    },
                    {
                        id: "st4_04_04",
                        context: "Tình huống 4/15 • Nhắc lại chuyến đi chơi theo mùa",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A1",
                        topic: "travel",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng 'last + mùa trong năm' ('last summer') đi với động từ 'visited'.",
                        vi: "Chúng mình đã đi thăm Đà Lạt vào mùa hè năm ngoái.",
                        sampleCasual: "We visited Da Lat last summer.",
                        sampleFormal: "We visited Da Lat last summer.",
                        ipa: "/wiː ˈvɪzɪtɪd dɑː lɑːt læst ˈsʌmər/",
                        grammarHint: "Dùng 'visited' (không thêm 'to' sau 'visit') + 'last summer' (không thêm 'in').",
                        hints: [
                            {
                                "en": "visited",
                                "vi": "đã đi thăm",
                                "hintForm": "visited",
                                "lemma": "visit",
                                "hintVi": "đã đi thăm",
                                "lemmaVi": "ghé thăm, thăm"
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
                            { label: "Tự nhiên khác", en: "We went to Da Lat last summer." }
                        ],
                        keywords: ["visited", "da lat", "last", "summer"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu chuẩn xác để mở đầu câu chuyện về một kỳ nghỉ trong quá khứ.",
                            "grammar_points": [
                                "'visit' đi trực tiếp với địa điểm ('visited Da Lat', tuyệt đối không nói 'visited to Da Lat').",
                                "'last summer / last winter / last spring' không cần giới từ 'in' đứng trước."
                            ],
                            "native_alternatives": [
                                { "en": "We took a trip to Da Lat last summer.", "note_vi": "Cách nói sinh động hơn khi kể về kỳ nghỉ." }
                            ],
                            "pro_tip": "Phát âm 'visited' 3 âm tiết rõ ràng: /ˈvɪzɪtɪd/ (vì 'visit' kết thúc bằng /t/)."
                        }
                    },
                    {
                        id: "st4_04_05",
                        context: "Tình huống 5/15 • Khoe món đồ công nghệ mới mua",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "food_shop",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng cụm ước lượng thời gian 'a few days ago' (cách đây vài ngày).",
                        vi: "Mình đã mua chiếc điện thoại này cách đây vài ngày.",
                        sampleCasual: "I bought this phone a few days ago.",
                        sampleFormal: "I bought this phone a few days ago.",
                        ipa: "/aɪ bɔːt ðɪs foʊn ə fjuː deɪz əˈɡoʊ/",
                        grammarHint: "Dùng quá khứ 'bought' + cụm thời gian 'a few days ago' ('days' có '-s').",
                        hints: [
                            {
                                "en": "bought",
                                "vi": "đã mua",
                                "hintForm": "bought",
                                "lemma": "buy",
                                "hintVi": "đã mua",
                                "lemmaVi": "mua"
                            },
                            {
                                "en": "phone",
                                "vi": "điện thoại",
                                "hintForm": "phone",
                                "lemma": "phone",
                                "hintVi": "điện thoại",
                                "lemmaVi": "điện thoại"
                            },
                            {
                                "en": "a few days ago",
                                "vi": "cách đây vài ngày",
                                "hintForm": "a few days ago",
                                "lemma": "a few days ago",
                                "hintVi": "cách đây vài ngày",
                                "lemmaVi": "cách đây vài ngày"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I got this phone a few days ago." }
                        ],
                        keywords: ["bought", "phone", "few", "days", "ago"],
                        aiExplanation: {
                            "context_summary": "Cụm 'a few days ago' cực kỳ linh hoạt khi bạn không cần nói chính xác ngày.",
                            "grammar_points": [
                                "Sau 'a few' luôn là danh từ đếm được số nhiều ('a few days', 'a few weeks', 'a few minutes').",
                                "Đặt cả cụm 'a few days ago' ở cuối câu."
                            ],
                            "native_alternatives": [
                                { "en": "I just picked up this phone a couple of days ago.", "note_vi": "'pick up' là cách nói thân mật cực hay cho việc mới mua món đồ gì đó." }
                            ],
                            "pro_tip": "Bạn có thể lắp ghép nhanh bộ cụm siêu tiện: 'a few minutes ago', 'a few days ago', 'a few months ago'."
                        }
                    },
                    {
                        id: "st4_04_06",
                        context: "Tình huống 6/15 • Thông báo cho khách tìm đồng nghiệp",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "office",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng động từ bất quy tắc 'left' (quá khứ của 'leave') kèm 'ten minutes ago'.",
                        vi: "Anh ấy đã rời khỏi văn phòng cách đây mười phút.",
                        sampleCasual: "He left the office ten minutes ago.",
                        sampleFormal: "He left the office ten minutes ago.",
                        ipa: "/hiː left ði ˈɒfɪs ten ˈmɪnɪts əˈɡoʊ/",
                        grammarHint: "Quá khứ của 'leave' là 'left' (không thêm 'from') + 'ten minutes ago'.",
                        hints: [
                            {
                                "en": "left",
                                "vi": "đã rời khỏi",
                                "hintForm": "left",
                                "lemma": "left",
                                "hintVi": "đã rời khỏi",
                                "lemmaVi": "đã rời khỏi"
                            },
                            {
                                "en": "the office",
                                "vi": "văn phòng",
                                "hintForm": "the office",
                                "lemma": "office",
                                "hintVi": "văn phòng",
                                "lemmaVi": "văn phòng, cơ quan"
                            },
                            {
                                "en": "ten minutes ago",
                                "vi": "cách đây mười phút",
                                "hintForm": "ten minutes ago",
                                "lemma": "ten minutes ago",
                                "hintVi": "cách đây mười phút",
                                "lemmaVi": "cách đây mười phút"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "He just left the office ten minutes ago." }
                        ],
                        keywords: ["left", "office", "ten", "minutes", "ago"],
                        aiExplanation: {
                            "context_summary": "Câu cực kỳ thực tế ở công ty khi ai đó vừa lỡ nhịp tìm gặp đồng nghiệp.",
                            "grammar_points": [
                                "'leave' -> bất quy tắc 'left', đi thẳng với địa điểm ('left the office').",
                                "Trong tiếng Anh-Mỹ, hành động vừa mới xong kèm '... ago' luôn dùng Quá khứ đơn."
                            ],
                            "native_alternatives": [
                                { "en": "You just missed him — he left about ten minutes ago.", "note_vi": "Câu trả lời lịch sự, tự nhiên khi báo khách vừa lỡ gặp ai đó." }
                            ],
                            "pro_tip": "Chú ý phát âm 'minutes' là /ˈmɪnɪts/, không đọc là 'mi-nút'."
                        }
                    },
                    {
                        id: "st4_04_07",
                        context: "Tình huống 7/15 • Kể trải nghiệm ẩm thực lần đầu",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "food_shop",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng cụm 'for the first time' (lần đầu tiên) ngay sau hành động đã trải nghiệm.",
                        vi: "Tháng trước mình đã thử ăn sushi lần đầu tiên.",
                        sampleCasual: "I tried sushi for the first time last month.",
                        sampleFormal: "I tried sushi for the first time last month.",
                        ipa: "/aɪ traɪd ˈsuːʃi fər ðə fɜːrst taɪm læst mʌnθ/",
                        grammarHint: "Cụm cố định 'for the first time' (lần đầu tiên) đứng trước mốc thời gian 'last month'.",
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
                                "en": "for the first time",
                                "vi": "lần đầu tiên",
                                "hintForm": "for the first time",
                                "lemma": "for the first time",
                                "hintVi": "lần đầu tiên",
                                "lemmaVi": "lần đầu tiên"
                            },
                            {
                                "en": "last month",
                                "vi": "tháng trước",
                                "hintForm": "last month",
                                "lemma": "last month",
                                "hintVi": "tháng trước",
                                "lemmaVi": "tháng trước"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I had sushi for the first time last month." }
                        ],
                        keywords: ["tried", "sushi", "first", "time", "last", "month"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu cực kỳ tự nhiên để kể về những trải nghiệm mới mẻ bạn vừa thử.",
                            "grammar_points": [
                                "Cụm cố định: 'for the first time' (nhớ đủ cả 4 từ: 'for' + 'the' + 'first' + 'time').",
                                "Trật tự mượt nhất: Hành động ('tried sushi') + 'for the first time' + thời gian ('last month')."
                            ],
                            "native_alternatives": [
                                { "en": "Last month was my first time trying sushi.", "note_vi": "Cách đảo nhấn mạnh mốc thời gian lên đầu câu." }
                            ],
                            "pro_tip": "Tránh nói thiếu giới từ 'for' như 'I tried sushi the first time' — hãy thuộc cả khối 'for the first time'."
                        }
                    },
                    {
                        id: "st4_04_08",
                        context: "Tình huống 8/15 • Kể kỷ niệm lần đầu đi máy bay",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "travel",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Kết hợp 'traveled by plane' với cụm 'for the first time last year'.",
                        vi: "Năm ngoái cô ấy đã đi máy bay lần đầu tiên.",
                        sampleCasual: "She traveled by plane for the first time last year.",
                        sampleFormal: "She traveled by plane for the first time last year.",
                        ipa: "/ʃiː ˈtrævld baɪ pleɪn fər ðə fɜːrst taɪm læst jɪr/",
                        grammarHint: "Dùng 'traveled by plane' (không thêm 'a/the' giữa 'by' và 'plane') + 'for the first time last year'.",
                        hints: [
                            {
                                "en": "traveled by plane",
                                "vi": "đã đi bằng máy bay",
                                "hintForm": "traveled by plane",
                                "lemma": "traveled by plane",
                                "hintVi": "đã đi bằng máy bay",
                                "lemmaVi": "đã đi bằng máy bay"
                            },
                            {
                                "en": "for the first time",
                                "vi": "lần đầu tiên",
                                "hintForm": "for the first time",
                                "lemma": "for the first time",
                                "hintVi": "lần đầu tiên",
                                "lemmaVi": "lần đầu tiên"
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
                            { label: "Tự nhiên khác", en: "She flew on a plane for the first time last year." }
                        ],
                        keywords: ["traveled", "plane", "first", "time", "last", "year"],
                        aiExplanation: {
                            "context_summary": "Dùng khi kể về cột mốc di chuyển hoặc du lịch đáng nhớ.",
                            "grammar_points": [
                                "Khi nói phương tiện đi lại với 'by', KHÔNG dùng mạo từ 'a/the': 'by plane', 'by train', 'by bus'.",
                                "'traveled' (Anh-Mỹ, 1 chữ l) và 'travelled' (Anh-Anh, 2 chữ l) đều đúng."
                            ],
                            "native_alternatives": [
                                { "en": "She took a flight for the first time last year.", "note_vi": "'take a flight' cũng rất phổ biến và tự nhiên." }
                            ],
                            "pro_tip": "Phát âm 'traveled' chỉ có 2 âm tiết gọn /ˈtrævld/ (không đọc 'tra-ve-lựt')."
                        }
                    },
                    {
                        id: "st4_04_09",
                        context: "Tình huống 9/15 • Nhắc lại cột mốc xuất ngoại đầu tiên",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "travel",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng cấu trúc nhấn mạnh 'The first time + S + V2 + was + mốc thời gian'.",
                        vi: "Lần đầu tiên mình đi nước ngoài là cách đây ba năm.",
                        sampleCasual: "The first time I went abroad was three years ago.",
                        sampleFormal: "The first time I traveled abroad was three years ago.",
                        ipa: "/ðə fɜːrst taɪm aɪ went əˈbrɔːd wəz θriː jɪrz əˈɡoʊ/",
                        grammarHint: "Chủ ngữ là cả cụm 'The first time I went abroad' (số ít) -> nối bằng 'was' + 'three years ago'.",
                        hints: [
                            {
                                "en": "The first time",
                                "vi": "lần đầu tiên",
                                "hintForm": "The first time",
                                "lemma": "the first time",
                                "hintVi": "lần đầu tiên",
                                "lemmaVi": "lần đầu tiên"
                            },
                            {
                                "en": "went abroad",
                                "vi": "đã đi nước ngoài",
                                "hintForm": "went abroad",
                                "lemma": "went abroad",
                                "hintVi": "đã đi nước ngoài",
                                "lemmaVi": "đã đi nước ngoài"
                            },
                            {
                                "en": "three years ago",
                                "vi": "cách đây ba năm",
                                "hintForm": "three years ago",
                                "lemma": "three years ago",
                                "hintVi": "cách đây ba năm",
                                "lemmaVi": "cách đây ba năm"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I went abroad for the first time three years ago." }
                        ],
                        keywords: ["first", "time", "went", "abroad", "three", "years", "ago"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu nâng cấp giúp câu kể chuyện nghe mạch lạc và có điểm nhấn như người bản xứ.",
                            "grammar_points": [
                                "Cấu trúc chuẩn: 'The first time + S + V2 + was + thời gian'.",
                                "'abroad' là trạng từ nên nói thẳng 'go/went abroad' (tuyệt đối không thêm 'to' thành 'went to abroad')."
                            ],
                            "native_alternatives": [
                                { "en": "My first trip abroad was three years ago.", "note_vi": "Cách rút gọn bằng cụm danh từ rất gọn gàng." }
                            ],
                            "pro_tip": "Ghi nhớ cụm 'go abroad' (đi nước ngoài) và 'study abroad' (du học) — cả hai đều không có giới từ 'to'."
                        }
                    },
                    {
                        id: "st4_04_10",
                        context: "Tình huống 10/15 • Nhắc lại lần gặp gỡ gần nhất",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "daily",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng cấu trúc 'The last time + S + V2 + was + mốc thời gian'.",
                        vi: "Lần cuối cùng mình gặp anh ấy là vào tuần trước.",
                        sampleCasual: "The last time I saw him was last week.",
                        sampleFormal: "The last time I saw him was last week.",
                        ipa: "/ðə læst taɪm aɪ sɔː hɪm wəz læst wiːk/",
                        grammarHint: "Dùng 'The last time I saw him' (quá khứ của 'see' là 'saw') + 'was last week'.",
                        hints: [
                            {
                                "en": "The last time",
                                "vi": "lần cuối cùng / gần nhất",
                                "hintForm": "The last time",
                                "lemma": "the last time",
                                "hintVi": "lần cuối cùng / gần nhất",
                                "lemmaVi": "lần cuối cùng / gần nhất"
                            },
                            {
                                "en": "saw him",
                                "vi": "đã gặp anh ấy",
                                "hintForm": "saw him",
                                "lemma": "saw him",
                                "hintVi": "đã gặp anh ấy",
                                "lemmaVi": "đã gặp anh ấy"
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
                            { label: "Tự nhiên khác", en: "I last saw him last week." }
                        ],
                        keywords: ["last", "time", "saw", "him", "was", "week"],
                        aiExplanation: {
                            "context_summary": "Cấu trúc cực kỳ hay dùng khi ai đó hỏi dạo này bạn còn gặp một người quen không.",
                            "grammar_points": [
                                "'The last time + S + V2 + was ...' có nghĩa là 'Lần gần nhất / cuối cùng mà... là...'.",
                                "Quá khứ của 'see' là 'saw' (/sɔː/)."
                            ],
                            "native_alternatives": [
                                { "en": "The last time we met was last week.", "note_vi": "Đổi góc nhìn thành 'lần gần nhất chúng mình gặp nhau'." }
                            ],
                            "pro_tip": "Chữ 'last' trong 'the last time' mang nghĩa 'lần gần nhất tính tới bây giờ', không nhất thiết là mãi mãi không gặp nữa."
                        }
                    },
                    {
                        id: "st4_04_11",
                        context: "Tình huống 11/15 • Nhắc lại quán ăn đã lâu chưa ghé",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "food_shop",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Kết hợp 'The last time we ate...' với mốc thời gian 'two months ago'.",
                        vi: "Lần cuối cùng chúng mình ăn ở nhà hàng đó là hai tháng trước.",
                        sampleCasual: "The last time we ate at that restaurant was two months ago.",
                        sampleFormal: "The last time we dined at that restaurant was two months ago.",
                        ipa: "/ðə læst taɪm wiː eɪt æt ðæt ˈrestrɒnt wəz tuː mʌnθs əˈɡoʊ/",
                        grammarHint: "Nối mệnh đề 'The last time we ate at that restaurant' với động từ 'was' + 'two months ago'.",
                        hints: [
                            {
                                "en": "The last time",
                                "vi": "lần cuối cùng",
                                "hintForm": "The last time",
                                "lemma": "the last time",
                                "hintVi": "lần cuối cùng",
                                "lemmaVi": "lần cuối cùng"
                            },
                            {
                                "en": "ate",
                                "vi": "đã ăn",
                                "hintForm": "ate",
                                "lemma": "eat",
                                "hintVi": "đã ăn",
                                "lemmaVi": "ăn"
                            },
                            {
                                "en": "restaurant",
                                "vi": "nhà hàng",
                                "hintForm": "restaurant",
                                "lemma": "restaurant",
                                "hintVi": "nhà hàng",
                                "lemmaVi": "nhà hàng"
                            },
                            {
                                "en": "two months ago",
                                "vi": "hai tháng trước",
                                "hintForm": "two months ago",
                                "lemma": "two months ago",
                                "hintVi": "hai tháng trước",
                                "lemmaVi": "hai tháng trước"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "We last ate at that restaurant two months ago." }
                        ],
                        keywords: ["last", "time", "ate", "restaurant", "two", "months", "ago"],
                        aiExplanation: {
                            "context_summary": "Câu gợi ý khéo khi bạn muốn rủ bạn bè hoặc gia đình quay lại một quán quen.",
                            "grammar_points": [
                                "Dù chủ ngữ trong mệnh đề phụ là 'we', chủ ngữ chính vẫn là cụm số ít 'The last time...' nên bắt buộc dùng 'was' (không dùng 'were')."
                            ],
                            "native_alternatives": [
                                { "en": "It's been two months since we last ate at that place.", "note_vi": "Cách nói nâng cấp hơn để nhấn mạnh đã lâu chưa quay lại." }
                            ],
                            "pro_tip": "Khi nối câu dài, hãy ngắt nhịp hơi nhẹ ngay trước chữ 'was': 'The last time we ate at that restaurant / was two months ago.'"
                        }
                    },
                    {
                        id: "st4_04_12",
                        context: "Tình huống 12/15 • Kiểm tra thời điểm bàn giao ở công ty",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "office",
                        tense: "past",
                        form: "question",
                        explanation: "Hỏi mốc thời gian cụ thể của một hành động bằng 'When did you + V nguyên mẫu?'.",
                        vi: "Bạn đã gửi bản thiết kế cuối cùng khi nào?",
                        sampleCasual: "When did you send the final design?",
                        sampleFormal: "When did you submit the final design?",
                        ipa: "/wen dɪd juː send ðə ˈfaɪnl dɪˈzaɪn/",
                        grammarHint: "Dùng 'When did you + send' (nguyên mẫu, không chia 'sent') + 'the final design?'.",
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
                                "en": "final design",
                                "vi": "bản thiết kế cuối cùng",
                                "hintForm": "final design",
                                "lemma": "final design",
                                "hintVi": "bản thiết kế cuối cùng",
                                "lemmaVi": "bản thiết kế cuối cùng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "When did you send over the final design?" }
                        ],
                        keywords: ["when", "did", "send", "final", "design"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi trực diện, rõ ràng để rà soát tiến độ gửi file trong công việc.",
                            "grammar_points": [
                                "Hỏi thời điểm một hành động đã diễn ra: 'When + did + S + V nguyên mẫu?'.",
                                "'final' là tính từ đứng trước danh từ 'design' (bản thiết kế chốt cuối cùng)."
                            ],
                            "native_alternatives": [
                                { "en": "What time did you send the final design?", "note_vi": "Dùng khi bạn muốn hỏi chính xác khung giờ trong ngày." }
                            ],
                            "pro_tip": "Phát âm 'design' trọng âm rơi vào âm 2: /dɪˈzaɪn/ (chữ 'g' câm, chữ 's' đọc rung /z/)."
                        }
                    },
                    {
                        id: "st4_04_13",
                        context: "Tình huống 13/15 • Hỏi thăm đồng nghiệp làm việc quá sức",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "daily",
                        tense: "past",
                        form: "question",
                        explanation: "Dùng mẫu câu hỏi kinh điển 'When was the last time you + V2?'.",
                        vi: "Lần cuối cùng bạn xin nghỉ một ngày là khi nào?",
                        sampleCasual: "When was the last time you took a day off?",
                        sampleFormal: "When was the last time you took a day off?",
                        ipa: "/wen wəz ðə læst taɪm juː tʊk ə deɪ ɒf/",
                        grammarHint: "Khung cố định 'When was the last time you + V2' (lưu ý: chia quá khứ 'took', không dùng nguyên mẫu 'take').",
                        hints: [
                            {
                                "en": "the last time",
                                "vi": "lần cuối cùng / gần nhất",
                                "hintForm": "the last time",
                                "lemma": "the last time",
                                "hintVi": "lần cuối cùng / gần nhất",
                                "lemmaVi": "lần cuối cùng / gần nhất"
                            },
                            {
                                "en": "took a day off",
                                "vi": "đã nghỉ một ngày",
                                "hintForm": "took a day off",
                                "lemma": "took a day off",
                                "hintVi": "đã nghỉ một ngày",
                                "lemmaVi": "đã nghỉ một ngày"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "When did you last take a day off?" }
                        ],
                        keywords: ["when", "was", "last", "time", "took", "day", "off"],
                        aiExplanation: {
                            "context_summary": "Một trong những mẫu câu hỏi chuyện trò hay nhất trong tiếng Anh để quan tâm bạn bè, đồng nghiệp.",
                            "grammar_points": [
                                "Vì câu hỏi dùng 'When was...' (không có 'did'), động từ phía sau 'you' PHẢI chia ở quá khứ V2 ('took').",
                                "Cụm cố định: 'take a day off' = xin nghỉ phép một ngày."
                            ],
                            "native_alternatives": [
                                { "en": "When was the last time you had a proper break?", "note_vi": "Hỏi lần gần nhất bạn được nghỉ ngơi đúng nghĩa." }
                            ],
                            "pro_tip": "Đọc mượt cụm 'When was the last time you...' thành một khối quen miệng — bạn có thể ghép với mọi động từ quá khứ phía sau!"
                        }
                    },
                    {
                        id: "st4_04_14",
                        context: "Tình huống 14/15 • Gợi mở chuyện du lịch với bạn bè",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "travel",
                        tense: "past",
                        form: "question",
                        explanation: "Áp dụng mẫu 'When was the last time you + went on a trip...?' trong chủ đề du lịch.",
                        vi: "Lần cuối cùng bạn đi du lịch với bạn bè là khi nào?",
                        sampleCasual: "When was the last time you went on a trip with your friends?",
                        sampleFormal: "When was the last time you went on a trip with your friends?",
                        ipa: "/wen wəz ðə læst taɪm juː went ɒn ə trɪp wɪð jʊr frendz/",
                        grammarHint: "Sau 'When was the last time you' dùng quá khứ 'went on a trip' (không dùng 'go').",
                        hints: [
                            {
                                "en": "the last time",
                                "vi": "lần cuối cùng",
                                "hintForm": "the last time",
                                "lemma": "the last time",
                                "hintVi": "lần cuối cùng",
                                "lemmaVi": "lần cuối cùng"
                            },
                            {
                                "en": "went on a trip",
                                "vi": "đã đi du lịch / đi chơi xa",
                                "hintForm": "went on a trip",
                                "lemma": "went on a trip",
                                "hintVi": "đã đi du lịch / đi chơi xa",
                                "lemmaVi": "đã đi du lịch / đi chơi xa"
                            },
                            {
                                "en": "with your friends",
                                "vi": "với bạn bè của bạn",
                                "hintForm": "with your friends",
                                "lemma": "with your friends",
                                "hintVi": "với bạn bè của bạn",
                                "lemmaVi": "với bạn bè của bạn"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "When was the last time you traveled with your friends?" }
                        ],
                        keywords: ["when", "was", "last", "time", "went", "trip", "friends"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi mở rất tự nhiên để khơi gợi kỷ niệm đi chơi cùng nhóm bạn.",
                            "grammar_points": [
                                "Cụm từ cố định: 'go on a trip' -> quá khứ là 'went on a trip' (dùng giới từ 'on' trước 'a trip').",
                                "Nhớ chia quá khứ 'went' sau 'When was the last time you'."
                            ],
                            "native_alternatives": [
                                { "en": "When did you last go on vacation with your friends?", "note_vi": "Cách hỏi gọn khác dùng 'When did you last + V nguyên mẫu?'." }
                            ],
                            "pro_tip": "Phân biệt 2 khung hỏi tương đương: 'When was the last time you + V2?' (chia quá khứ) vs. 'When did you last + V1?' (nguyên mẫu)."
                        }
                    },
                    {
                        id: "st4_04_15",
                        context: "Tình huống 15/15 • Kể cột mốc sự nghiệp trong phỏng vấn",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "interview",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Kể lại dấu mốc lần đầu dẫn dắt dự án bằng 'The first time I led ... was ... ago'.",
                        vi: "Lần đầu tiên mình dẫn dắt một dự án lớn là cách đây hai năm.",
                        sampleCasual: "The first time I led a big project was two years ago.",
                        sampleFormal: "The first time I led a major project was two years ago.",
                        ipa: "/ðə fɜːrst taɪm aɪ led ə bɪɡ ˈprɒdʒekt wəz tuː jɪrz əˈɡoʊ/",
                        grammarHint: "Quá khứ bất quy tắc của 'lead' (dẫn dắt) là 'led' (/led/), nối mệnh đề bằng 'was two years ago'.",
                        hints: [
                            {
                                "en": "The first time",
                                "vi": "lần đầu tiên",
                                "hintForm": "The first time",
                                "lemma": "the first time",
                                "hintVi": "lần đầu tiên",
                                "lemmaVi": "lần đầu tiên"
                            },
                            {
                                "en": "led",
                                "vi": "đã dẫn dắt",
                                "hintForm": "led",
                                "lemma": "lead",
                                "hintVi": "đã dẫn dắt",
                                "lemmaVi": "dẫn dắt, lãnh đạo"
                            },
                            {
                                "en": "big project",
                                "vi": "dự án lớn",
                                "hintForm": "big project",
                                "lemma": "big project",
                                "hintVi": "dự án lớn",
                                "lemmaVi": "dự án lớn"
                            },
                            {
                                "en": "two years ago",
                                "vi": "cách đây hai năm",
                                "hintForm": "two years ago",
                                "lemma": "two years ago",
                                "hintVi": "cách đây hai năm",
                                "lemmaVi": "cách đây hai năm"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I led a big project for the first time two years ago." }
                        ],
                        keywords: ["first", "time", "led", "big", "project", "two", "years", "ago"],
                        aiExplanation: {
                            "context_summary": "Câu mở đầu cực kỳ ấn tượng khi kể về bước ngoặt trưởng thành nghề nghiệp trong buổi phỏng vấn.",
                            "grammar_points": [
                                "'lead' /liːd/ -> quá khứ là 'led' /led/ (chỉ còn 1 chữ 'e', tránh viết nhầm thành 'leaded').",
                                "Cả cụm 'The first time I led a big project' là chủ ngữ số ít -> chia 'was'."
                            ],
                            "native_alternatives": [
                                { "en": "I first took the lead on a major project two years ago.", "note_vi": "Cụm 'take the lead on' rất chuyên nghiệp trong tiếng Anh công sở." }
                            ],
                            "pro_tip": "Trong phỏng vấn, sau câu mở mốc thời gian này bạn có thể kể tiếp kết quả bằng Quá khứ đơn ở Trạm 4.2."
                        }
                    }
                ]
            },
            // =========================================================================
            // TRẠM 5: KỂ CẢM XÚC & ĐÁNH GIÁ TRẢI NGHIỆM (-ED VS -ING, FELT)
            // =========================================================================
            {
                id: "struct_past_feelings_ed_ing",
                number: 23,
                stageId: "stage_4",
                stage: "Chặng 4: Kể chuyện Quá khứ & Chuyến đi",
                orderInStage: 5,
                level: "A2",
                topics: ["daily", "office", "food_shop", "travel", "interview"],
                title: "Kể cảm xúc & Đánh giá trải nghiệm (-ed vs -ing, felt)",
                shortName: "Cảm xúc & Trải nghiệm (-ed / -ing)",
                formula: "S(người) + felt / was / were + Adj-ed  |  S(vật/việc) + was / were + Adj-ing",
                description: "Dùng để diễn tả cảm xúc thật của bản thân (excited, bored, relaxed, proud) và nhận xét bản chất chuyến đi, bộ phim, công việc (exciting, boring, tiring, disappointing).",
                tips: [
                    "Mẹo nhớ nhanh: đuôi '-ed' mô tả CẢM XÚC bên trong người ('I was bored' = mình thấy chán); đuôi '-ing' mô tả ĐẶC ĐIỂM của sự vật/sự việc gây ra cảm xúc đó ('The movie was boring' = bộ phim nhàm chán).",
                    "Quá khứ của 'feel' là 'felt' (/felt/); ở câu phủ định & câu hỏi quay về nguyên mẫu: 'didn't feel', 'Did you feel...?'.",
                    "Học theo cặp giới từ hay đi kèm: 'excited about', 'surprised by / at', 'disappointed with / about', 'proud of'."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st4_05_01",
                        context: "Tình huống 1/15 • Kể cảm giác dễ chịu sau buổi tối đi dạo",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A1",
                        topic: "daily",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng 'felt' (quá khứ của 'feel') + tính từ đuôi '-ed' ('relaxed') để tả cảm giác của bản thân.",
                        vi: "Tối qua mình cảm thấy rất thư giãn sau buổi đi dạo.",
                        sampleCasual: "I felt really relaxed after the walk last night.",
                        sampleFormal: "I felt very relaxed after the walk last night.",
                        ipa: "/aɪ felt ˈrɪəli rɪˈlækst ˈæftər ðə wɔːk læst naɪt/",
                        grammarHint: "Quá khứ của 'feel' là 'felt' + tính từ cảm xúc 'relaxed' (đuôi '-ed' đọc là /t/).",
                        hints: [
                            {
                                "en": "felt",
                                "vi": "đã cảm thấy",
                                "hintForm": "felt",
                                "lemma": "feel",
                                "hintVi": "đã cảm thấy",
                                "lemmaVi": "cảm thấy"
                            },
                            {
                                "en": "relaxed",
                                "vi": "thư giãn, thoải mái",
                                "hintForm": "relaxed",
                                "lemma": "relaxed",
                                "hintVi": "thư giãn, thoải mái",
                                "lemmaVi": "thư giãn, thoải mái"
                            },
                            {
                                "en": "after the walk",
                                "vi": "sau buổi đi dạo",
                                "hintForm": "after the walk",
                                "lemma": "after the walk",
                                "hintVi": "sau buổi đi dạo",
                                "lemmaVi": "sau buổi đi dạo"
                            },
                            {
                                "en": "last night",
                                "vi": "tối qua",
                                "hintForm": "last night",
                                "lemma": "last night",
                                "hintVi": "tối qua",
                                "lemmaVi": "tối qua"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I felt so relaxed after my walk last night." }
                        ],
                        keywords: ["felt", "relaxed", "after", "walk", "last", "night"],
                        aiExplanation: {
                            "context_summary": "Câu chia sẻ nhẹ nhàng, tự nhiên về cảm xúc sau khi nghỉ ngơi hoặc vận động nhẹ.",
                            "grammar_points": [
                                "'feel' là động từ bất quy tắc -> quá khứ là 'felt'.",
                                "Nói về cảm giác của người dùng 'relaxed'; còn mô tả buổi đi dạo thư giãn mới dùng 'relaxing' ('a relaxing walk')."
                            ],
                            "native_alternatives": [
                                { "en": "Going for a walk last night was so relaxing.", "note_vi": "Đổi góc nhìn sang đánh giá hoạt động đi dạo bằng đuôi '-ing'." }
                            ],
                            "pro_tip": "Phát âm 'relaxed' chỉ có 2 âm tiết: /rɪˈlækst/ (không đọc 'ri-lắc-xựt')."
                        }
                    },
                    {
                        id: "st4_05_02",
                        context: "Tình huống 2/15 • Nhận xét nhanh về một chuyến đi",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A1",
                        topic: "travel",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng tính từ đuôi '-ing' ('exciting') để đánh giá tính chất thú vị của chuyến đi.",
                        vi: "Chuyến đi đó thật sự rất thú vị.",
                        sampleCasual: "That trip was really exciting.",
                        sampleFormal: "That trip was truly exciting.",
                        ipa: "/ðæt trɪp wəz ˈrɪəli ɪkˈsaɪtɪŋ/",
                        grammarHint: "Chủ ngữ là sự việc ('That trip') nên dùng tính từ đuôi '-ing' ('exciting', không dùng 'excited').",
                        hints: [
                            {
                                "en": "trip",
                                "vi": "chuyến đi",
                                "hintForm": "trip",
                                "lemma": "trip",
                                "hintVi": "chuyến đi",
                                "lemmaVi": "chuyến đi"
                            },
                            {
                                "en": "really exciting",
                                "vi": "thật sự rất thú vị",
                                "hintForm": "really exciting",
                                "lemma": "really exciting",
                                "hintVi": "thật sự rất thú vị",
                                "lemmaVi": "thật sự rất thú vị"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "That trip was so exciting." }
                        ],
                        keywords: ["trip", "was", "really", "exciting"],
                        aiExplanation: {
                            "context_summary": "Câu chốt đánh giá cực kỳ thông dụng khi bạn bè hỏi chuyến đi vừa rồi thế nào.",
                            "grammar_points": [
                                "Chuyến đi là sự việc tạo ra cảm giác hào hứng -> bắt buộc dùng đuôi '-ing': 'exciting'."
                            ],
                            "native_alternatives": [
                                { "en": "It was such an exciting trip!", "note_vi": "Cấu trúc cảm thán 'such a/an...' nghe rất giàu cảm xúc." }
                            ],
                            "pro_tip": "Tránh lỗi kinh điển: 'That trip was excited' — chuyến đi không tự có cảm xúc nên luôn là 'exciting'."
                        }
                    },
                    {
                        id: "st4_05_03",
                        context: "Tình huống 3/15 • Kể cảm giác hào hứng trước kỳ nghỉ",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A1",
                        topic: "travel",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Đối chiếu trực tiếp với câu trên: nói cảm xúc của người dùng 'excited about'.",
                        vi: "Chúng mình đã rất hào hứng về kỳ nghỉ này.",
                        sampleCasual: "We were super excited about the vacation.",
                        sampleFormal: "We were very excited about the vacation.",
                        ipa: "/wiː wɜːr ˈsuːpər ɪkˈsaɪtɪd əˈbaʊt ðə veɪˈkeɪʃn/",
                        grammarHint: "Cảm xúc của người ('We') dùng đuôi '-ed' ('excited') đi kèm giới từ 'about'.",
                        hints: [
                            {
                                "en": "excited about",
                                "vi": "hào hứng về",
                                "hintForm": "excited about",
                                "lemma": "excited about",
                                "hintVi": "hào hứng về",
                                "lemmaVi": "hào hứng về"
                            },
                            {
                                "en": "the vacation",
                                "vi": "kỳ nghỉ",
                                "hintForm": "the vacation",
                                "lemma": "vacation",
                                "hintVi": "kỳ nghỉ",
                                "lemmaVi": "kỳ nghỉ, kỳ nghỉ hè"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "We were really excited about the trip." }
                        ],
                        keywords: ["were", "excited", "about", "vacation"],
                        aiExplanation: {
                            "context_summary": "Cặp đôi hoàn hảo với câu 2 để nhớ chắc ranh giới giữa 'exciting' và 'excited'.",
                            "grammar_points": [
                                "'We' là người cảm nhận -> dùng 'were excited' (không dùng 'exciting').",
                                "Giới từ cố định đi sau 'excited' là 'about': 'excited about something'."
                            ],
                            "native_alternatives": [
                                { "en": "We couldn't wait for the vacation!", "note_vi": "Cách nói cực kỳ bản xứ diễn tả sự háo hức mong chờ." }
                            ],
                            "pro_tip": "Đuôi '-ed' sau âm /t/ của 'excite' đọc rõ thành /ɪd/: /ɪkˈsaɪtɪd/."
                        }
                    },
                    {
                        id: "st4_05_04",
                        context: "Tình huống 4/15 • Chê nhẹ một bộ phim vừa xem",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A1",
                        topic: "daily",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng tính từ đuôi '-ing' ('boring') để nhận xét bộ phim nhàm chán.",
                        vi: "Bộ phim tối qua khá nhàm chán.",
                        sampleCasual: "The movie last night was pretty boring.",
                        sampleFormal: "Last night's movie was quite boring.",
                        ipa: "/ðə ˈmuːvi læst naɪt wəz ˈprɪti ˈbɔːrɪŋ/",
                        grammarHint: "Đánh giá bộ phim dùng 'boring' (đuôi '-ing') + 'pretty' (khá là) trước tính từ.",
                        hints: [
                            {
                                "en": "movie",
                                "vi": "bộ phim",
                                "hintForm": "movie",
                                "lemma": "movie",
                                "hintVi": "bộ phim",
                                "lemmaVi": "bộ phim"
                            },
                            {
                                "en": "last night",
                                "vi": "tối qua",
                                "hintForm": "last night",
                                "lemma": "last night",
                                "hintVi": "tối qua",
                                "lemmaVi": "tối qua"
                            },
                            {
                                "en": "pretty boring",
                                "vi": "khá nhàm chán",
                                "hintForm": "pretty boring",
                                "lemma": "pretty boring",
                                "hintVi": "khá nhàm chán",
                                "lemmaVi": "khá nhàm chán"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "The movie last night was kind of boring." }
                        ],
                        keywords: ["movie", "last", "night", "pretty", "boring"],
                        aiExplanation: {
                            "context_summary": "Câu nhận xét đời thường rất hay dùng khi trò chuyện về phim ảnh hay sự kiện.",
                            "grammar_points": [
                                "'The movie' là vật gây ra cảm giác chán -> dùng 'boring'.",
                                "'pretty' đứng trước tính từ mang nghĩa 'khá là' (giống 'quite'), cực phổ biến trong giao tiếp Mỹ."
                            ],
                            "native_alternatives": [
                                { "en": "Honestly, the movie last night was a bit dull.", "note_vi": "'dull' là từ đồng nghĩa tự nhiên với 'boring' (tẻ nhạt)." }
                            ],
                            "pro_tip": "Phân biệt vui nhưng rất quan trọng: 'I was bored' (tôi thấy chán) khác hẳn 'I was boring' (tôi là người nhạt nhẽo!)."
                        }
                    },
                    {
                        id: "st4_05_05",
                        context: "Tình huống 5/15 • Than nhẹ sau một buổi họp kéo dài",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "office",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng 'felt a bit bored' để diễn tả cảm giác hơi chán của ai đó trong buổi họp.",
                        vi: "Hôm nay cô ấy cảm thấy hơi chán trong cuộc họp dài.",
                        sampleCasual: "She felt a bit bored during the long meeting today.",
                        sampleFormal: "She felt slightly bored during the long meeting today.",
                        ipa: "/ʃiː felt ə bɪt bɔːrd ˈdjʊrɪŋ ðə lɔːŋ ˈmiːtɪŋ təˈdeɪ/",
                        grammarHint: "Dùng 'felt + a bit bored' (cảm xúc người -> '-ed') + 'during the long meeting'.",
                        hints: [
                            {
                                "en": "felt",
                                "vi": "đã cảm thấy",
                                "hintForm": "felt",
                                "lemma": "feel",
                                "hintVi": "đã cảm thấy",
                                "lemmaVi": "cảm thấy"
                            },
                            {
                                "en": "a bit bored",
                                "vi": "hơi chán",
                                "hintForm": "a bit bored",
                                "lemma": "a bit bored",
                                "hintVi": "hơi chán",
                                "lemmaVi": "hơi chán"
                            },
                            {
                                "en": "during",
                                "vi": "trong suốt",
                                "hintForm": "during",
                                "lemma": "during",
                                "hintVi": "trong suốt",
                                "lemmaVi": "trong suốt"
                            },
                            {
                                "en": "long meeting",
                                "vi": "cuộc họp dài",
                                "hintForm": "long meeting",
                                "lemma": "long meeting",
                                "hintVi": "cuộc họp dài",
                                "lemmaVi": "cuộc họp dài"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "She got a little bored during the long meeting today." }
                        ],
                        keywords: ["felt", "bored", "during", "long", "meeting"],
                        aiExplanation: {
                            "context_summary": "Cách nói giảm nhẹ ('a bit bored') giúp câu nhận xét tự nhiên và lịch sự hơn.",
                            "grammar_points": [
                                "Cảm giác của cô ấy -> dùng 'bored' (/bɔːrd/, 1 âm tiết gọn).",
                                "Cụm 'a bit' hoặc 'a little' đứng trước tính từ tiêu cực giúp giọng điệu mềm mỏng hơn."
                            ],
                            "native_alternatives": [
                                { "en": "The meeting dragged on, so she got a bit bored.", "note_vi": "'drag on' = kéo dài lê thê." }
                            ],
                            "pro_tip": "Chú ý 'bored' đọc gọn 1 âm tiết /bɔːrd/, không tách thành 'bo-rựt'."
                        }
                    },
                    {
                        id: "st4_05_06",
                        context: "Tình huống 6/15 • Kể lại cảm nhận về chuyến bay đường dài",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "travel",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng tính từ ghép 'ten-hour' và tính từ '-ing' ('tiring') để mô tả chuyến bay gây mệt mỏi.",
                        vi: "Chuyến bay kéo dài mười tiếng thật sự rất mệt mỏi.",
                        sampleCasual: "The ten-hour flight was really tiring.",
                        sampleFormal: "The ten-hour flight was very tiring.",
                        ipa: "/ðə ten ˈaʊər flaɪt wəz ˈrɪəli ˈtaɪərɪŋ/",
                        grammarHint: "Tính từ ghép có gạch nối không thêm '-s' ('ten-hour', không nói 'ten-hours') và chuyến bay là sự việc nên dùng 'tiring'.",
                        hints: [
                            {
                                "en": "ten-hour flight",
                                "vi": "chuyến bay 10 tiếng",
                                "hintForm": "ten-hour flight",
                                "lemma": "ten-hour flight",
                                "hintVi": "chuyến bay 10 tiếng",
                                "lemmaVi": "chuyến bay 10 tiếng"
                            },
                            {
                                "en": "really tiring",
                                "vi": "thật sự rất mệt mỏi",
                                "hintForm": "really tiring",
                                "lemma": "really tiring",
                                "hintVi": "thật sự rất mệt mỏi",
                                "lemmaVi": "thật sự rất mệt mỏi"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "The ten-hour flight was exhausting." }
                        ],
                        keywords: ["ten-hour", "flight", "was", "tiring"],
                        aiExplanation: {
                            "context_summary": "Rất hay dùng khi kể lại trải nghiệm bay đường dài hoặc những ngày di chuyển liên tục.",
                            "grammar_points": [
                                "'ten-hour' đóng vai trò tính từ bổ nghĩa cho 'flight' nên giữ số ít 'hour' (không viết 'ten-hours flight').",
                                "Chuyến bay làm người ta mệt -> dùng 'tiring'; còn người bị mệt -> 'tired' ('I was tired after the flight')."
                            ],
                            "native_alternatives": [
                                { "en": "That ten-hour flight really wore me out.", "note_vi": "'wear someone out' = làm ai đó kiệt sức." }
                            ],
                            "pro_tip": "Mẹo ghép tính từ thời lượng cực xịn: 'a two-hour meeting' (cuộc họp 2 tiếng), 'a three-day trip' (chuyến đi 3 ngày)."
                        }
                    },
                    {
                        id: "st4_05_07",
                        context: "Tình huống 7/15 • Khen dịch vụ tại quán cà phê mới ghé",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "food_shop",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng 'was surprised by + danh từ' để diễn tả sự bất ngờ tích cực.",
                        vi: "Hôm qua mình rất bất ngờ với dịch vụ nhanh ở quán đó.",
                        sampleCasual: "I was surprised by the fast service at that cafe yesterday.",
                        sampleFormal: "I was surprised by the quick service at that cafe yesterday.",
                        ipa: "/aɪ wəz sərˈpraɪzd baɪ ðə fæst ˈsɜːrvɪs æt ðæt kæˈfeɪ ˈjestərdeɪ/",
                        grammarHint: "Cảm giác bất ngờ của bản thân dùng 'surprised' + giới từ 'by' (hoặc 'at').",
                        hints: [
                            {
                                "en": "surprised by",
                                "vi": "bất ngờ bởi",
                                "hintForm": "surprised by",
                                "lemma": "surprised by",
                                "hintVi": "bất ngờ bởi",
                                "lemmaVi": "bất ngờ bởi"
                            },
                            {
                                "en": "fast service",
                                "vi": "dịch vụ nhanh",
                                "hintForm": "fast service",
                                "lemma": "fast service",
                                "hintVi": "dịch vụ nhanh",
                                "lemmaVi": "dịch vụ nhanh"
                            },
                            {
                                "en": "yesterday",
                                "vi": "hôm qua",
                                "hintForm": "yesterday",
                                "lemma": "yesterday",
                                "hintVi": "hôm qua",
                                "lemmaVi": "hôm qua"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I was pleasantly surprised by how fast the service was." }
                        ],
                        keywords: ["surprised", "fast", "service", "cafe", "yesterday"],
                        aiExplanation: {
                            "context_summary": "Dùng để khen ngợi trải nghiệm tốt vượt mong đợi tại quán ăn, cửa hàng hoặc dịch vụ.",
                            "grammar_points": [
                                "Cấu trúc chuẩn: 'be surprised by / at something' (bất ngờ bởi điều gì).",
                                "Còn nếu đảo dịch vụ lên làm chủ ngữ thì dùng '-ing': 'The fast service was surprising'."
                            ],
                            "native_alternatives": [
                                { "en": "I was amazed by how quick the service was at that cafe.", "note_vi": "'amazed' nhấn mạnh mức độ ấn tượng mạnh hơn 'surprised'." }
                            ],
                            "pro_tip": "Phát âm 'surprised' chú ý chữ 'r' đầu đọc rất lướt và đuôi '-ed' là /d/: /sərˈpraɪzd/."
                        }
                    },
                    {
                        id: "st4_05_08",
                        context: "Tình huống 8/15 • Đánh giá trải nghiệm ăn uống chưa đạt kỳ vọng",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "food_shop",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng tính từ đuôi '-ing' ('disappointing') để đánh giá chất lượng dịch vụ/đồ ăn.",
                        vi: "Chất lượng đồ ăn ở nhà hàng đó thật đáng thất vọng.",
                        sampleCasual: "The food quality at that restaurant was disappointing.",
                        sampleFormal: "The food quality at that restaurant was disappointing.",
                        ipa: "/ðə fuːd ˈkwɒləti æt ðæt ˈrestrɒnt wəz ˌdɪsəˈpɔɪntɪŋ/",
                        grammarHint: "Chủ ngữ chính là 'The food quality' (số ít, sự vật) -> dùng 'was disappointing'.",
                        hints: [
                            {
                                "en": "food quality",
                                "vi": "chất lượng đồ ăn",
                                "hintForm": "food quality",
                                "lemma": "food quality",
                                "hintVi": "chất lượng đồ ăn",
                                "lemmaVi": "chất lượng đồ ăn"
                            },
                            {
                                "en": "restaurant",
                                "vi": "nhà hàng",
                                "hintForm": "restaurant",
                                "lemma": "restaurant",
                                "hintVi": "nhà hàng",
                                "lemmaVi": "nhà hàng"
                            },
                            {
                                "en": "disappointing",
                                "vi": "đáng thất vọng",
                                "hintForm": "disappointing",
                                "lemma": "disappointing",
                                "hintVi": "đáng thất vọng",
                                "lemmaVi": "đáng thất vọng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "The food at that restaurant was really disappointing." }
                        ],
                        keywords: ["food", "quality", "restaurant", "disappointing"],
                        aiExplanation: {
                            "context_summary": "Câu nhận xét thẳng thắn nhưng lịch sự khi review quán ăn hoặc khách sạn.",
                            "grammar_points": [
                                "Danh từ ghép 'food quality' = chất lượng đồ ăn (chia động từ số ít 'was').",
                                "Đồ ăn gây ra sự thất vọng -> đuôi '-ing': 'disappointing'."
                            ],
                            "native_alternatives": [
                                { "en": "The food there didn't live up to the hype.", "note_vi": "Cách nói cực kỳ bản xứ: đồ ăn không ngon như lời đồn." }
                            ],
                            "pro_tip": "Trọng âm của 'disappointing' rơi vào âm thứ 3: /ˌdɪs-ə-ˈPƆɪN-tɪŋ/."
                        }
                    },
                    {
                        id: "st4_05_09",
                        context: "Tình huống 9/15 • Kể cảm xúc khi công việc gặp trục trặc",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "office",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng 'felt disappointed because...' để kể cảm xúc thất vọng của người kèm lý do.",
                        vi: "Hôm qua anh ấy cảm thấy thất vọng vì họ đã lỡ hạn chót.",
                        sampleCasual: "He felt disappointed because they missed the deadline yesterday.",
                        sampleFormal: "He felt disappointed because they missed the deadline yesterday.",
                        ipa: "/hiː felt ˌdɪsəˈpɔɪntɪd bɪˈkɒz ðeɪ mɪst ðə ˈdedlaɪn ˈjestərdeɪ/",
                        grammarHint: "Cảm xúc người dùng 'felt disappointed' + 'because' + mệnh đề quá khứ 'they missed the deadline'.",
                        hints: [
                            {
                                "en": "felt disappointed",
                                "vi": "cảm thấy thất vọng",
                                "hintForm": "felt disappointed",
                                "lemma": "felt disappointed",
                                "hintVi": "cảm thấy thất vọng",
                                "lemmaVi": "cảm thấy thất vọng"
                            },
                            {
                                "en": "missed the deadline",
                                "vi": "lỡ hạn chót",
                                "hintForm": "missed the deadline",
                                "lemma": "missed the deadline",
                                "hintVi": "lỡ hạn chót",
                                "lemmaVi": "lỡ hạn chót"
                            },
                            {
                                "en": "yesterday",
                                "vi": "hôm qua",
                                "hintForm": "yesterday",
                                "lemma": "yesterday",
                                "hintVi": "hôm qua",
                                "lemmaVi": "hôm qua"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "He was disappointed that they missed the deadline yesterday." }
                        ],
                        keywords: ["felt", "disappointed", "missed", "deadline", "yesterday"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu công sở thực tế kết hợp diễn tả cảm xúc và nguyên nhân rõ ràng.",
                            "grammar_points": [
                                "Cảm xúc của anh ấy -> đuôi '-ed' ('disappointed', đọc /ˌdɪsəˈpɔɪntɪd/).",
                                "Cụm từ cố định công sở: 'miss the deadline' (lỡ hạn chót) ↔ 'meet the deadline' (kịp hạn chót)."
                            ],
                            "native_alternatives": [
                                { "en": "He felt let down because they missed the deadline.", "note_vi": "'feel let down' diễn tả cảm giác hụt hẫng, thất vọng." }
                            ],
                            "pro_tip": "Học ngay cặp đối lập công sở siêu đắt giá: 'meet a deadline' (đạt hạn) ↔ 'miss a deadline' (trễ hạn)."
                        }
                    },
                    {
                        id: "st4_05_10",
                        context: "Tình huống 10/15 • Chia sẻ sự tự tin trước buổi thuyết trình",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "office",
                        tense: "past",
                        form: "negative",
                        explanation: "Phủ định động từ 'feel' ở quá khứ: 'didn't feel stressed' (giữ nguyên mẫu 'feel').",
                        vi: "Sáng nay mình không cảm thấy căng thẳng trước buổi thuyết trình.",
                        sampleCasual: "I didn't feel stressed before the presentation this morning.",
                        sampleFormal: "I did not feel stressed before the presentation this morning.",
                        ipa: "/aɪ ˈdɪdnt fiːl strest bɪˈfɔːr ðə ˌpreznˈteɪʃn ðɪs ˈmɔːrnɪŋ/",
                        grammarHint: "Sau 'didn't' trả 'felt' về nguyên mẫu 'feel' + tính từ cảm xúc 'stressed' (không dùng 'stressful').",
                        hints: [
                            {
                                "en": "feel stressed",
                                "vi": "cảm thấy căng thẳng",
                                "hintForm": "feel stressed",
                                "lemma": "feel stressed",
                                "hintVi": "cảm thấy căng thẳng",
                                "lemmaVi": "cảm thấy căng thẳng"
                            },
                            {
                                "en": "before",
                                "vi": "trước",
                                "hintForm": "before",
                                "lemma": "before",
                                "hintVi": "trước",
                                "lemmaVi": "trước"
                            },
                            {
                                "en": "presentation",
                                "vi": "buổi thuyết trình",
                                "hintForm": "presentation",
                                "lemma": "presentation",
                                "hintVi": "buổi thuyết trình",
                                "lemmaVi": "buổi thuyết trình"
                            },
                            {
                                "en": "this morning",
                                "vi": "sáng nay",
                                "hintForm": "this morning",
                                "lemma": "this morning",
                                "hintVi": "sáng nay",
                                "lemmaVi": "sáng nay"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I didn't feel stressed out before the presentation this morning." }
                        ],
                        keywords: ["didn't", "feel", "stressed", "presentation", "morning"],
                        aiExplanation: {
                            "context_summary": "Câu chia sẻ tích cực sau khi bạn chuẩn bị kỹ và thuyết trình trôi chảy.",
                            "grammar_points": [
                                "Đã có trợ động từ 'didn't' thì dùng nguyên mẫu 'feel' (không nói 'didn't felt').",
                                "Phân biệt: người cảm thấy áp lực là 'stressed'; công việc gây áp lực là 'stressful'."
                            ],
                            "native_alternatives": [
                                { "en": "I felt pretty calm before the presentation this morning.", "note_vi": "Đổi sang cách nói tích cực: cảm thấy khá bình tĩnh." }
                            ],
                            "pro_tip": "Đừng nói 'I am stress' ('stress' là danh từ) — hãy nói 'I feel stressed' hoặc 'I'm stressed'."
                        }
                    },
                    {
                        id: "st4_05_11",
                        context: "Tình huống 11/15 • Ca ngợi cảnh đẹp trong chuyến leo núi",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "travel",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng tính từ mạnh đuôi '-ing' ('amazing') để miêu tả khung cảnh thiên nhiên.",
                        vi: "Khung cảnh từ đỉnh núi đẹp đến mức kinh ngạc.",
                        sampleCasual: "The view from the top of the mountain was amazing.",
                        sampleFormal: "The view from the top of the mountain was breathtaking.",
                        ipa: "/ðə vjuː frəm ðə tɒp əv ðə ˈmaʊntn wəz əˈmeɪzɪŋ/",
                        grammarHint: "Chủ ngữ chính là 'The view' (số ít, khung cảnh) -> chia 'was amazing' (đuôi '-ing').",
                        hints: [
                            {
                                "en": "view",
                                "vi": "khung cảnh, tầm nhìn",
                                "hintForm": "view",
                                "lemma": "view",
                                "hintVi": "khung cảnh, tầm nhìn",
                                "lemmaVi": "khung cảnh, tầm nhìn"
                            },
                            {
                                "en": "top of the mountain",
                                "vi": "đỉnh núi",
                                "hintForm": "top of the mountain",
                                "lemma": "top of the mountain",
                                "hintVi": "đỉnh núi",
                                "lemmaVi": "đỉnh núi"
                            },
                            {
                                "en": "amazing",
                                "vi": "kinh ngạc, tuyệt đẹp",
                                "hintForm": "amazing",
                                "lemma": "amazing",
                                "hintVi": "kinh ngạc, tuyệt đẹp",
                                "lemmaVi": "kinh ngạc, tuyệt đẹp"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "The view from the mountaintop was incredible." }
                        ],
                        keywords: ["view", "top", "mountain", "was", "amazing"],
                        aiExplanation: {
                            "context_summary": "Câu mô tả giàu hình ảnh rất hay dùng khi khoe ảnh đi du lịch vùng núi hoặc biển.",
                            "grammar_points": [
                                "Cụm chuẩn: 'the view from...' (khung cảnh nhìn từ...) và 'the top of the mountain' (đỉnh núi).",
                                "Cảnh đẹp khiến người xem kinh ngạc -> 'amazing'; còn người ngắm bị choáng ngợp -> 'amazed'."
                            ],
                            "native_alternatives": [
                                { "en": "I was amazed by the view from the top of the mountain.", "note_vi": "Đổi sang nhấn mạnh cảm xúc choáng ngợp của bản thân." }
                            ],
                            "pro_tip": "Phát âm 'mountain' trong tiếng Anh-Mỹ hay nuốt âm /t/ gọn thành /ˈmaʊnʔn/."
                        }
                    },
                    {
                        id: "st4_05_12",
                        context: "Tình huống 12/15 • So sánh trải nghiệm thực tế với dự đoán",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "daily",
                        tense: "past",
                        form: "negative",
                        explanation: "Kết hợp câu phủ định 'wasn't as [Adj-ing] as I expected' để nhận xét trải nghiệm nhẹ nhàng hơn dự tính.",
                        vi: "Chuyến đi ngắn đó không mệt như mình đã nghĩ.",
                        sampleCasual: "That short trip wasn't as tiring as I expected.",
                        sampleFormal: "That short trip was not as tiring as I had expected.",
                        ipa: "/ðæt ʃɔːrt trɪp ˈwʌznt æz ˈtaɪərɪŋ æz aɪ ɪkˈspektɪd/",
                        grammarHint: "Dùng 'wasn't as tiring as I expected' ('tiring' đuôi '-ing' cho chuyến đi).",
                        hints: [
                            {
                                "en": "short trip",
                                "vi": "chuyến đi ngắn",
                                "hintForm": "short trip",
                                "lemma": "short trip",
                                "hintVi": "chuyến đi ngắn",
                                "lemmaVi": "chuyến đi ngắn"
                            },
                            {
                                "en": "as tiring as",
                                "vi": "mệt như",
                                "hintForm": "as tiring as",
                                "lemma": "as tiring as",
                                "hintVi": "mệt như",
                                "lemmaVi": "mệt như"
                            },
                            {
                                "en": "expected",
                                "vi": "đã nghĩ, đã dự đoán",
                                "hintForm": "expected",
                                "lemma": "expected",
                                "hintVi": "đã nghĩ, đã dự đoán",
                                "lemmaVi": "đã nghĩ, đã dự đoán"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "That short trip wasn't as tiring as I thought." }
                        ],
                        keywords: ["short", "trip", "wasn't", "tiring", "expected"],
                        aiExplanation: {
                            "context_summary": "Khung so sánh cực kỳ tự nhiên khi thực tế dễ chịu hơn bạn tưởng tượng ban đầu.",
                            "grammar_points": [
                                "Cấu trúc 'not as [Adj] as I expected' = không ... như tôi dự tính.",
                                "Chuyến đi là sự việc -> dùng 'tiring' (không dùng 'tired')."
                            ],
                            "native_alternatives": [
                                { "en": "That quick trip turned out to be much easier than I expected.", "note_vi": "'turn out to be' = hóa ra lại là..." }
                            ],
                            "pro_tip": "Động từ 'expect' tận cùng bằng /t/ nên 'expected' đọc rõ 3 âm tiết /ɪkˈspektɪd/."
                        }
                    },
                    {
                        id: "st4_05_13",
                        context: "Tình huống 13/15 • Hỏi trải nghiệm lần đầu đi du lịch một mình",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "travel",
                        tense: "past",
                        form: "question",
                        explanation: "Đặt câu hỏi Yes/No về cảm xúc quá khứ bằng 'Did you feel nervous when...?'",
                        vi: "Bạn có cảm thấy lo lắng khi đi du lịch một mình lần đầu không?",
                        sampleCasual: "Did you feel nervous when you traveled alone for the first time?",
                        sampleFormal: "Did you feel nervous when you traveled alone for the first time?",
                        ipa: "/dɪd juː fiːl ˈnɜːrvəs wen juː ˈtrævld əˈloʊn fər ðə fɜːrst taɪm/",
                        grammarHint: "Sau 'Did you' giữ nguyên mẫu 'feel nervous'; mệnh đề sau 'when' chia quá khứ 'traveled alone'.",
                        hints: [
                            {
                                "en": "feel nervous",
                                "vi": "cảm thấy lo lắng, hồi hộp",
                                "hintForm": "feel nervous",
                                "lemma": "feel nervous",
                                "hintVi": "cảm thấy lo lắng, hồi hộp",
                                "lemmaVi": "cảm thấy lo lắng, hồi hộp"
                            },
                            {
                                "en": "traveled alone",
                                "vi": "đi du lịch một mình",
                                "hintForm": "traveled alone",
                                "lemma": "traveled alone",
                                "hintVi": "đi du lịch một mình",
                                "lemmaVi": "đi du lịch một mình"
                            },
                            {
                                "en": "for the first time",
                                "vi": "lần đầu tiên",
                                "hintForm": "for the first time",
                                "lemma": "for the first time",
                                "hintVi": "lần đầu tiên",
                                "lemmaVi": "lần đầu tiên"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Were you nervous the first time you traveled solo?" }
                        ],
                        keywords: ["did", "feel", "nervous", "traveled", "alone", "first", "time"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi sâu và rất cuốn hút để kéo dài cuộc trò chuyện về chủ đề du lịch.",
                            "grammar_points": [
                                "Mệnh đề hỏi chính có 'Did' -> nguyên mẫu 'feel'; mệnh đề phụ sau 'when' vẫn phải chia quá khứ 'traveled'.",
                                "Kết hợp lại cụm 'for the first time' đã học ở Trạm 4.4 để ôn xoắn ốc."
                            ],
                            "native_alternatives": [
                                { "en": "Were you nervous on your first solo trip?", "note_vi": "'solo trip' là cụm từ hiện đại chỉ chuyến du lịch một mình." }
                            ],
                            "pro_tip": "'nervous' diễn tả cảm giác hồi hộp, lo lắng trước một trải nghiệm mới hoặc buổi phỏng vấn."
                        }
                    },
                    {
                        id: "st4_05_14",
                        context: "Tình huống 14/15 • Hỏi thăm cảm xúc khi ai đó nhận tin quan trọng",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "daily",
                        tense: "past",
                        form: "question",
                        explanation: "Dùng mẫu câu hỏi mở kinh điển 'How did you feel when + S + V2?'.",
                        vi: "Bạn đã cảm thấy thế nào khi nghe tin đó?",
                        sampleCasual: "How did you feel when you heard the news?",
                        sampleFormal: "How did you feel when you heard the news?",
                        ipa: "/haʊ dɪd juː fiːl wen juː hɜːrd ðə njuːz/",
                        grammarHint: "Đặt 'How did you feel' (nguyên mẫu 'feel') rồi nối với 'when you heard the news?' (quá khứ của 'hear' là 'heard').",
                        hints: [
                            {
                                "en": "feel",
                                "vi": "cảm thấy",
                                "hintForm": "feel",
                                "lemma": "feel",
                                "hintVi": "cảm thấy",
                                "lemmaVi": "cảm thấy"
                            },
                            {
                                "en": "heard",
                                "vi": "đã nghe",
                                "hintForm": "heard",
                                "lemma": "hear",
                                "hintVi": "đã nghe",
                                "lemmaVi": "nghe"
                            },
                            {
                                "en": "the news",
                                "vi": "tin tức đó",
                                "hintForm": "the news",
                                "lemma": "news",
                                "hintVi": "tin tức đó",
                                "lemmaVi": "tin tức"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "How did you feel when you found out?" }
                        ],
                        keywords: ["how", "did", "feel", "heard", "news"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu hỏi đồng cảm cực kỳ quan trọng trong giao tiếp đời thường và phỏng vấn.",
                            "grammar_points": [
                                "'How did you feel...?' là cách hỏi trực tiếp và tự nhiên nhất về cảm xúc đã qua.",
                                "'hear' /hɪr/ -> quá khứ bất quy tắc là 'heard' /hɜːrd/ (chú ý cách đọc đổi hẳn nguyên âm).",
                                "'news' luôn có chữ '-s' nhưng là danh từ không đếm được (không nói 'a news')."
                            ],
                            "native_alternatives": [
                                { "en": "What was your reaction when you heard the news?", "note_vi": "Hỏi phản ứng đầu tiên của đối phương." }
                            ],
                            "pro_tip": "Phát âm 'heard' là /hɜːrd/ (giống từ 'bird' /bɜːrd/), không đọc thành 'hia-đờ'."
                        }
                    },
                    {
                        id: "st4_05_15",
                        context: "Tình huống 15/15 • Chia sẻ khoảnh khắc tự hào trong phỏng vấn",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "interview",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng 'felt really proud when...' để kể lại thành tựu đáng nhớ cùng đội nhóm.",
                        vi: "Mình cảm thấy rất tự hào khi cả nhóm hoàn thành dự án đúng hạn.",
                        sampleCasual: "I felt really proud when our team finished the project on time.",
                        sampleFormal: "I felt very proud when our team completed the project on schedule.",
                        ipa: "/aɪ felt ˈrɪəli praʊd wen ˈaʊər tiːm ˈfɪnɪʃt ðə ˈprɒdʒekt ɒn taɪm/",
                        grammarHint: "Dùng 'I felt really proud' + mệnh đề 'when our team finished the project on time'.",
                        hints: [
                            {
                                "en": "felt really proud",
                                "vi": "cảm thấy rất tự hào",
                                "hintForm": "felt really proud",
                                "lemma": "felt really proud",
                                "hintVi": "cảm thấy rất tự hào",
                                "lemmaVi": "cảm thấy rất tự hào"
                            },
                            {
                                "en": "finished the project",
                                "vi": "hoàn thành dự án",
                                "hintForm": "finished the project",
                                "lemma": "finished the project",
                                "hintVi": "hoàn thành dự án",
                                "lemmaVi": "hoàn thành dự án"
                            },
                            {
                                "en": "on time",
                                "vi": "đúng hạn, đúng giờ",
                                "hintForm": "on time",
                                "lemma": "on time",
                                "hintVi": "đúng hạn, đúng giờ",
                                "lemmaVi": "đúng hạn, đúng giờ"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I was really proud of our team for finishing the project on time." }
                        ],
                        keywords: ["felt", "proud", "team", "finished", "project", "time"],
                        aiExplanation: {
                            "context_summary": "Câu chốt cực kỳ ghi điểm khi nhà tuyển dụng hỏi về một thành tích khiến bạn tự hào.",
                            "grammar_points": [
                                "Cả hai động từ trong câu đều chia Quá khứ đơn: 'felt' và 'finished'.",
                                "Cụm cố định: 'on time' = đúng giờ/đúng hạn quy định (khác với 'in time' = vừa kịp lúc)."
                            ],
                            "native_alternatives": [
                                { "en": "It felt amazing when our team delivered the project on time.", "note_vi": "Kết hợp cấu trúc 'It felt + Adj-ing' rất tự nhiên." }
                            ],
                            "pro_tip": "Trong phỏng vấn, nói 'our team' thay vì chỉ 'I' thể hiện rất tốt tinh thần làm việc nhóm."
                        }
                    }
                ]
            },
            // =========================================================================
            // TRẠM 6: KỂ CHUYỆN KỲ NGHỈ, DU LỊCH & SÂN BAY (FIRST, THEN, FINALLY)
            // =========================================================================
            {
                id: "struct_past_holiday_travel_airport",
                number: 24,
                stageId: "stage_4",
                stage: "Chặng 4: Kể chuyện Quá khứ & Chuyến đi",
                orderInStage: 6,
                level: "A2",
                topics: ["travel", "food_shop", "daily", "office", "interview"],
                title: "Kể chuyện Kỳ nghỉ, Du lịch & Sân bay (First, then, after that, finally)",
                shortName: "Kể chuyện Du lịch & Sân bay",
                formula: "First, S + V2... -> Then / After that, S + V2... -> Finally, S + V2...",
                description: "Tổng hợp toàn bộ Quá khứ đơn và từ nối trình tự để kể trọn vẹn một chuyến đi, trải nghiệm sân bay, khách sạn và kỳ nghỉ.",
                tips: [
                    "Dùng các từ nối trình tự để câu chuyện mượt mà: First (Đầu tiên), Then (Sau đó), After that (Tiếp theo đó), The next day (Ngày hôm sau), Finally (Cuối cùng), Overall (Nhìn chung).",
                    "Nhóm cụm từ sân bay cốt lõi: check in (làm thủ tục), drop off luggage (ký gửi hành lý), go through security (qua cửa an ninh), boarding gate (cổng lên máy bay), baggage claim (khu lấy hành lý).",
                    "Phân biệt: 'check in at the airport' (làm thủ tục bay) và 'check into a hotel' (nhận phòng khách sạn)."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st4_06_01",
                        context: "Tình huống 1/15 • Mở đầu câu chuyện tại quầy làm thủ tục sân bay",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A1",
                        topic: "travel",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Mở đầu chuỗi sự kiện bằng 'First,' kết hợp hai cụm động từ 'checked in' và 'dropped off'.",
                        vi: "Đầu tiên, chúng mình làm thủ tục và ký gửi hành lý tại sân bay.",
                        sampleCasual: "First, we checked in and dropped off our luggage at the airport.",
                        sampleFormal: "First, we checked in and dropped off our luggage at the airport.",
                        ipa: "/fɜːrst wiː tʃekt ɪn ənd drɒpt ɒf ˈaʊər ˈlʌɡɪdʒ æt ði ˈerpɔːrt/",
                        grammarHint: "Mở câu bằng 'First,' rồi chia quá khứ cả hai động từ: 'checked in' và 'dropped off our luggage'.",
                        hints: [
                            {
                                "en": "First",
                                "vi": "đầu tiên",
                                "hintForm": "First",
                                "lemma": "first",
                                "hintVi": "đầu tiên",
                                "lemmaVi": "đầu tiên"
                            },
                            {
                                "en": "checked in",
                                "vi": "đã làm thủ tục",
                                "hintForm": "checked in",
                                "lemma": "checked in",
                                "hintVi": "đã làm thủ tục",
                                "lemmaVi": "đã làm thủ tục"
                            },
                            {
                                "en": "dropped off",
                                "vi": "đã ký gửi (hành lý)",
                                "hintForm": "dropped off",
                                "lemma": "dropped off",
                                "hintVi": "đã ký gửi (hành lý)",
                                "lemmaVi": "đã ký gửi (hành lý)"
                            },
                            {
                                "en": "luggage",
                                "vi": "hành lý",
                                "hintForm": "luggage",
                                "lemma": "luggage",
                                "hintVi": "hành lý",
                                "lemmaVi": "hành lý"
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
                            { label: "Tự nhiên khác", en: "First, we checked in and checked our bags at the airport." }
                        ],
                        keywords: ["first", "checked", "dropped", "luggage", "airport"],
                        aiExplanation: {
                            "context_summary": "Bước khởi đầu chuẩn xác khi kể lại trình tự một chuyến bay.",
                            "grammar_points": [
                                "'drop' kết thúc bằng CVC ngắn -> gấp đôi chữ 'p' khi thêm '-ed': 'dropped' (/drɒpt/).",
                                "'luggage' là danh từ không đếm được, không bao giờ thêm '-s'."
                            ],
                            "native_alternatives": [
                                { "en": "First, we checked in and dropped off our bags at the counter.", "note_vi": "Dùng 'bags' trong văn nói rất gọn và tự nhiên." }
                            ],
                            "pro_tip": "Phát âm 'checked' (/tʃekt/) và 'dropped' (/drɒpt/) đều có đuôi '-ed' đọc thành /t/ gọn 1 âm tiết."
                        }
                    },
                    {
                        id: "st4_06_02",
                        context: "Tình huống 2/15 • Bước tiếp theo khi vào khu vực chờ bay",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A1",
                        topic: "travel",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Nối bước tiếp theo bằng 'Then' + cụm 'went through security' và 'found our boarding gate'.",
                        vi: "Sau đó, chúng mình đi qua cửa an ninh và tìm cổng lên máy bay.",
                        sampleCasual: "Then we went through security and found our boarding gate.",
                        sampleFormal: "Then we went through security and located our boarding gate.",
                        ipa: "/ðen wiː went θruː sɪˈkjʊrəti ənd faʊnd ˈaʊər ˈbɔːrdɪŋ ɡeɪt/",
                        grammarHint: "Dùng 'Then' + hai động từ bất quy tắc 'went through security' và 'found our boarding gate'.",
                        hints: [
                            {
                                "en": "went through security",
                                "vi": "đã đi qua cửa an ninh",
                                "hintForm": "went through security",
                                "lemma": "went through security",
                                "hintVi": "đã đi qua cửa an ninh",
                                "lemmaVi": "đã đi qua cửa an ninh"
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
                                "en": "boarding gate",
                                "vi": "cổng lên máy bay",
                                "hintForm": "boarding gate",
                                "lemma": "boarding gate",
                                "hintVi": "cổng lên máy bay",
                                "lemmaVi": "cổng lên máy bay"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Then we went through security and headed to our boarding gate." }
                        ],
                        keywords: ["then", "went", "security", "found", "boarding", "gate"],
                        aiExplanation: {
                            "context_summary": "Câu nối bước cực kỳ quen thuộc khi tường thuật lại quy trình ở sân bay.",
                            "grammar_points": [
                                "Cụm cố định: 'go through security' -> quá khứ là 'went through security' (không cần mạo từ 'the' trước 'security').",
                                "'find' -> quá khứ bất quy tắc là 'found' (/faʊnd/)."
                            ],
                            "native_alternatives": [
                                { "en": "Next, we cleared security and walked to our gate.", "note_vi": "'clear security' = qua chốt an ninh suôn sẻ." }
                            ],
                            "pro_tip": "Chú ý phân biệt 'boarding pass' (thẻ lên máy bay) và 'boarding gate' (cổng lên máy bay)."
                        }
                    },
                    {
                        id: "st4_06_03",
                        context: "Tình huống 3/15 • Kể lại sự cố trễ chuyến bay",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "travel",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng cụm bị động quen thuộc 'was delayed for...' kết hợp 'because of + danh từ'.",
                        vi: "Chuyến bay của chúng mình bị trễ gần một tiếng vì thời tiết xấu.",
                        sampleCasual: "Our flight was delayed for almost an hour because of bad weather.",
                        sampleFormal: "Our flight was delayed for nearly an hour due to bad weather.",
                        ipa: "/ˈaʊər flaɪt wəz dɪˈleɪd fər ˈɔːlmoʊst ən ˈaʊər bɪˈkɒz əv bæd ˈweðər/",
                        grammarHint: "Dùng 'was delayed for almost an hour' + 'because of bad weather' (không dùng 'a' trước 'bad weather').",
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
                                "en": "delayed",
                                "vi": "bị trễ, bị hoãn",
                                "hintForm": "delayed",
                                "lemma": "delay",
                                "hintVi": "bị trễ, bị hoãn",
                                "lemmaVi": "trì hoãn, chậm trễ"
                            },
                            {
                                "en": "almost an hour",
                                "vi": "gần một tiếng",
                                "hintForm": "almost an hour",
                                "lemma": "almost an hour",
                                "hintVi": "gần một tiếng",
                                "lemmaVi": "gần một tiếng"
                            },
                            {
                                "en": "bad weather",
                                "vi": "thời tiết xấu",
                                "hintForm": "bad weather",
                                "lemma": "bad weather",
                                "hintVi": "thời tiết xấu",
                                "lemmaVi": "thời tiết xấu"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Our flight was delayed by almost an hour because of bad weather." }
                        ],
                        keywords: ["flight", "delayed", "almost", "hour", "bad", "weather"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu cực kỳ thực tế khi giải thích lý do đến nơi muộn hoặc cập nhật tình hình bay.",
                            "grammar_points": [
                                "Chuyến bay bị hoãn luôn dùng 'was delayed' (bị động quá khứ).",
                                "'weather' là danh từ không đếm được -> nói 'bad weather', không nói 'a bad weather'."
                            ],
                            "native_alternatives": [
                                { "en": "Our flight got delayed for almost an hour because of the weather.", "note_vi": "Dùng 'got delayed' rất tự nhiên trong tiếng Anh giao tiếp." }
                            ],
                            "pro_tip": "Học trọn bộ 3 trạng thái chuyến bay trên bảng điện tử: 'on time' (đúng giờ), 'delayed' (bị trễ), 'canceled' (bị hủy)."
                        }
                    },
                    {
                        id: "st4_06_04",
                        context: "Tình huống 4/15 • Chốt phần di chuyển khi máy bay hạ cánh",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "travel",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng từ nối chốt 'Finally,' kết hợp 'landed safely' và 'took a taxi to...'.",
                        vi: "Cuối cùng, máy bay cũng hạ cánh an toàn và chúng mình bắt taxi về khách sạn.",
                        sampleCasual: "Finally, the plane landed safely and we took a taxi to the hotel.",
                        sampleFormal: "Finally, the plane landed safely and we took a taxi to the hotel.",
                        ipa: "/ˈfaɪnəli ðə pleɪn ˈlændɪd ˈseɪfli ənd wiː tʊk ə ˈtæksi tə ðə hoʊˈtel/",
                        grammarHint: "Dùng 'Finally,' + 'landed safely' (trạng từ bổ nghĩa cho 'landed') + 'took a taxi to the hotel'.",
                        hints: [
                            {
                                "en": "Finally",
                                "vi": "cuối cùng",
                                "hintForm": "Finally",
                                "lemma": "finally",
                                "hintVi": "cuối cùng",
                                "lemmaVi": "cuối cùng"
                            },
                            {
                                "en": "landed safely",
                                "vi": "hạ cánh an toàn",
                                "hintForm": "landed safely",
                                "lemma": "landed safely",
                                "hintVi": "hạ cánh an toàn",
                                "lemmaVi": "hạ cánh an toàn"
                            },
                            {
                                "en": "took a taxi",
                                "vi": "đã bắt taxi",
                                "hintForm": "took a taxi",
                                "lemma": "took a taxi",
                                "hintVi": "đã bắt taxi",
                                "lemmaVi": "đã bắt taxi"
                            },
                            {
                                "en": "hotel",
                                "vi": "khách sạn",
                                "hintForm": "hotel",
                                "lemma": "hotel",
                                "hintVi": "khách sạn",
                                "lemmaVi": "khách sạn"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Finally, we landed safely and grabbed a taxi to the hotel." }
                        ],
                        keywords: ["finally", "plane", "landed", "safely", "took", "taxi", "hotel"],
                        aiExplanation: {
                            "context_summary": "Câu chốt mượt mà cho chặng bay để chuyển sang phần kể chuyện tại điểm đến.",
                            "grammar_points": [
                                "'land' tận cùng bằng /d/ nên 'landed' đọc rõ 2 âm tiết: /ˈlændɪd/.",
                                "Bổ nghĩa cho động từ 'landed' phải dùng trạng từ 'safely' (không dùng tính từ 'safe')."
                            ],
                            "native_alternatives": [
                                { "en": "In the end, the plane landed safely and we took a cab to the hotel.", "note_vi": "'cab' là cách gọi taxi rất phổ biến ở Mỹ." }
                            ],
                            "pro_tip": "Học theo cặp cất cánh – hạ cánh: 'take off -> took off' (cất cánh) ↔ 'land -> landed' (hạ cánh)."
                        }
                    },
                    {
                        id: "st4_06_05",
                        context: "Tình huống 5/15 • Ấn tượng ban đầu khi tới quầy lễ tân khách sạn",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "travel",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Nối tính từ miêu tả người ('was very friendly') với hành động quá khứ ('gave us...').",
                        vi: "Nhân viên lễ tân rất thân thiện và đã đưa cho chúng mình bản đồ thành phố.",
                        sampleCasual: "The receptionist was very friendly and gave us a city map.",
                        sampleFormal: "The receptionist was very friendly and provided us with a city map.",
                        ipa: "/ðə rɪˈsepʃənɪst wəz ˈveri ˈfrendli ənd ɡeɪv ʌs ə ˈsɪti mæp/",
                        grammarHint: "Dùng 'was very friendly' (tính từ, dù có đuôi '-ly') và 'gave us a city map' (quá khứ của 'give').",
                        hints: [
                            {
                                "en": "receptionist",
                                "vi": "nhân viên lễ tân",
                                "hintForm": "receptionist",
                                "lemma": "receptionist",
                                "hintVi": "nhân viên lễ tân",
                                "lemmaVi": "nhân viên lễ tân"
                            },
                            {
                                "en": "friendly",
                                "vi": "thân thiện",
                                "hintForm": "friendly",
                                "lemma": "friendly",
                                "hintVi": "thân thiện",
                                "lemmaVi": "thân thiện"
                            },
                            {
                                "en": "gave us",
                                "vi": "đã đưa cho chúng mình",
                                "hintForm": "gave us",
                                "lemma": "gave US",
                                "hintVi": "đã đưa cho chúng mình",
                                "lemmaVi": "đã đưa cho chúng mình"
                            },
                            {
                                "en": "city map",
                                "vi": "bản đồ thành phố",
                                "hintForm": "city map",
                                "lemma": "city map",
                                "hintVi": "bản đồ thành phố",
                                "lemmaVi": "bản đồ thành phố"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "The front desk staff was really friendly and gave us a map of the city." }
                        ],
                        keywords: ["receptionist", "friendly", "gave", "city", "map"],
                        aiExplanation: {
                            "context_summary": "Câu khen ngợi dịch vụ khách sạn giúp câu chuyện chuyến đi thêm chi tiết sinh động.",
                            "grammar_points": [
                                "'give' -> quá khứ bất quy tắc là 'gave' (/ɡeɪv/).",
                                "Cấu trúc 'give someone something' không cần giới từ 'to' ở giữa ('gave us a city map')."
                            ],
                            "native_alternatives": [
                                { "en": "The hotel receptionist was super welcoming and handed us a city map.", "note_vi": "'welcoming' diễn tả sự niềm nở, hiếu khách." }
                            ],
                            "pro_tip": "Nhớ ngoại lệ hay gặp: 'friendly' và 'lovely' kết thúc bằng '-ly' nhưng là TÍNH TỪ, không phải trạng từ."
                        }
                    },
                    {
                        id: "st4_06_06",
                        context: "Tình huống 6/15 • Kể hoạt động ngay sau khi nhận phòng",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "travel",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng mệnh đề thời gian 'After we checked into...' để kết nối mạch hành động liên tiếp.",
                        vi: "Sau khi nhận phòng, chúng mình nghỉ ngơi một chút rồi đi bộ ra bãi biển.",
                        sampleCasual: "After we checked into the hotel, we rested a bit and walked to the beach.",
                        sampleFormal: "After checking into the hotel, we rested for a while and walked to the beach.",
                        ipa: "/ˈæftər wiː tʃekt ˈɪntuː ðə hoʊˈtel wiː ˈrestɪd ə bɪt ənd wɔːkt tə ðə biːtʃ/",
                        grammarHint: "Nhận phòng khách sạn dùng 'checked into the hotel', tiếp theo chia quá khứ 'rested a bit' và 'walked to the beach'.",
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
                                "en": "rested a bit",
                                "vi": "đã nghỉ ngơi một chút",
                                "hintForm": "rested a bit",
                                "lemma": "rested a bit",
                                "hintVi": "đã nghỉ ngơi một chút",
                                "lemmaVi": "đã nghỉ ngơi một chút"
                            },
                            {
                                "en": "walked to the beach",
                                "vi": "đã đi bộ ra bãi biển",
                                "hintForm": "walked to the beach",
                                "lemma": "walked to the beach",
                                "hintVi": "đã đi bộ ra bãi biển",
                                "lemmaVi": "đã đi bộ ra bãi biển"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "After checking into the hotel, we took a short rest and walked down to the beach." }
                        ],
                        keywords: ["after", "checked", "hotel", "rested", "walked", "beach"],
                        aiExplanation: {
                            "context_summary": "Cấu trúc 'After + S + V2, S + V2' giúp ghép nhiều hoạt động trong ngày rất gọn gàng.",
                            "grammar_points": [
                                "Nhận phòng tại khách sạn cụ thể dùng 'check into + khách sạn' (trả phòng là 'check out of').",
                                "'rested' (/ˈrestɪd/) đọc 2 âm tiết, còn 'walked' (/wɔːkt/) chỉ 1 âm tiết với chữ 'l' câm."
                            ],
                            "native_alternatives": [
                                { "en": "Once we checked in, we chilled for a bit and headed to the beach.", "note_vi": "Cách kể rất trẻ trung, tự nhiên của người bản xứ." }
                            ],
                            "pro_tip": "Phát âm 'walked' không đọc âm /l/: đọc gọn /wɔːkt/ (gần giống 'oóc-t')."
                        }
                    },
                    {
                        id: "st4_06_07",
                        context: "Tình huống 7/15 • Kể chuyện đi dạo chợ đêm và mua quà",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "food_shop",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Mở câu bằng mốc 'That evening,' + 'visited the night market and bought some souvenirs'.",
                        vi: "Buổi tối hôm đó, chúng mình ghé chợ đêm và mua ít quà lưu niệm.",
                        sampleCasual: "That evening, we visited the night market and bought some souvenirs.",
                        sampleFormal: "That evening, we visited the night market and purchased some souvenirs.",
                        ipa: "/ðæt ˈiːvnɪŋ wiː ˈvɪzɪtɪd ðə naɪt ˈmɑːrkɪt ənd bɔːt sʌm ˌsuːvəˈnɪrz/",
                        grammarHint: "Dùng 'That evening,' (không thêm 'in/on') + 'visited the night market and bought some souvenirs'.",
                        hints: [
                            {
                                "en": "That evening",
                                "vi": "buổi tối hôm đó",
                                "hintForm": "That evening",
                                "lemma": "that evening",
                                "hintVi": "buổi tối hôm đó",
                                "lemmaVi": "buổi tối hôm đó"
                            },
                            {
                                "en": "night market",
                                "vi": "chợ đêm",
                                "hintForm": "night market",
                                "lemma": "night market",
                                "hintVi": "chợ đêm",
                                "lemmaVi": "chợ đêm"
                            },
                            {
                                "en": "souvenirs",
                                "vi": "quà lưu niệm",
                                "hintForm": "souvenirs",
                                "lemma": "souvenirs",
                                "hintVi": "quà lưu niệm",
                                "lemmaVi": "quà lưu niệm"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "That evening, we went to the night market and picked up some souvenirs." }
                        ],
                        keywords: ["evening", "visited", "night", "market", "bought", "souvenirs"],
                        aiExplanation: {
                            "context_summary": "Câu kể quen thuộc không thể thiếu khi nói về trải nghiệm du lịch buổi tối.",
                            "grammar_points": [
                                "Không dùng giới từ trước 'That evening / That morning / That night'.",
                                "'some' đi với danh từ đếm được số nhiều 'souvenirs' (có '-s')."
                            ],
                            "native_alternatives": [
                                { "en": "Later that evening, we strolled around the night market and bought a few souvenirs.", "note_vi": "'stroll around' = dạo quanh thư thả." }
                            ],
                            "pro_tip": "Chú ý phát âm 'souvenir' bắt nguồn từ tiếng Pháp: /ˌsuːvəˈnɪr/ (đọc 'su-vơ-nia', không đọc 'sâu-ve-nia')."
                        }
                    },
                    {
                        id: "st4_06_08",
                        context: "Tình huống 8/15 • Kể bữa tối lãng mạn trong kỳ nghỉ",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "food_shop",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng cụm nối 'After that,' kết hợp 'had dinner at... by the sea and watched the sunset'.",
                        vi: "Sau đó, chúng mình ăn tối ở một quán hải sản ven biển và ngắm hoàng hôn.",
                        sampleCasual: "After that, we had dinner at a seafood restaurant by the sea and watched the sunset.",
                        sampleFormal: "After that, we dined at a seafood restaurant by the sea and watched the sunset.",
                        ipa: "/ˈæftər ðæt wiː hæd ˈdɪnər æt ə ˈsiːfuːd ˈrestrɒnt baɪ ðə siː ənd wɒtʃt ðə ˈsʌnset/",
                        grammarHint: "Mở bằng 'After that,' + 'had dinner at a seafood restaurant by the sea' + 'watched the sunset'.",
                        hints: [
                            {
                                "en": "After that",
                                "vi": "sau đó",
                                "hintForm": "After that",
                                "lemma": "after that",
                                "hintVi": "sau đó",
                                "lemmaVi": "sau đó"
                            },
                            {
                                "en": "seafood restaurant",
                                "vi": "nhà hàng hải sản",
                                "hintForm": "seafood restaurant",
                                "lemma": "seafood restaurant",
                                "hintVi": "nhà hàng hải sản",
                                "lemmaVi": "nhà hàng hải sản"
                            },
                            {
                                "en": "by the sea",
                                "vi": "ven biển, sát biển",
                                "hintForm": "by the sea",
                                "lemma": "by the sea",
                                "hintVi": "ven biển, sát biển",
                                "lemmaVi": "ven biển, sát biển"
                            },
                            {
                                "en": "watched the sunset",
                                "vi": "ngắm hoàng hôn",
                                "hintForm": "watched the sunset",
                                "lemma": "watched the sunset",
                                "hintVi": "ngắm hoàng hôn",
                                "lemmaVi": "ngắm hoàng hôn"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "After that, we ate dinner at a seaside seafood spot and watched the sunset." }
                        ],
                        keywords: ["after", "dinner", "seafood", "restaurant", "sea", "watched", "sunset"],
                        aiExplanation: {
                            "context_summary": "Câu kể giàu hình ảnh giúp đoạn chia sẻ kỳ nghỉ của bạn nghe cuốn hút hơn hẳn.",
                            "grammar_points": [
                                "'by the sea' = ngay bên bờ biển (tương tự 'by the beach', 'by the river').",
                                "Cụm cố định: 'watch the sunset' (ngắm hoàng hôn) / 'watch the sunrise' (ngắm bình minh)."
                            ],
                            "native_alternatives": [
                                { "en": "Then we grabbed dinner at a beachfront seafood place while watching the sunset.", "note_vi": "Cách kể rất sống động và tự nhiên." }
                            ],
                            "pro_tip": "Phân biệt: 'watch' dùng khi theo dõi thứ gì đó đang chuyển động hoặc diễn biến (phim, hoàng hôn, trận đấu)."
                        }
                    },
                    {
                        id: "st4_06_09",
                        context: "Tình huống 9/15 • Thở phào vì chuyến đi suôn sẻ",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "travel",
                        tense: "past",
                        form: "negative",
                        explanation: "Mở câu bằng 'Luckily,' + phủ định Quá khứ đơn 'didn't get lost or lose...'.",
                        vi: "May mắn là chúng mình không bị lạc đường hay đánh mất hộ chiếu.",
                        sampleCasual: "Luckily, we didn't get lost or lose our passports.",
                        sampleFormal: "Fortunately, we did not get lost or lose our passports.",
                        ipa: "/ˈlʌkɪli wiː ˈdɪdnt ɡet lɒst ɔːr luːz ˈaʊər ˈpæspɔːrts/",
                        grammarHint: "Sau 'didn't' giữ nguyên mẫu cả hai động từ nối bằng 'or': 'get lost or lose our passports'.",
                        hints: [
                            {
                                "en": "Luckily",
                                "vi": "may mắn là",
                                "hintForm": "Luckily",
                                "lemma": "luckily",
                                "hintVi": "may mắn là",
                                "lemmaVi": "may mắn là"
                            },
                            {
                                "en": "get lost",
                                "vi": "bị lạc đường",
                                "hintForm": "get lost",
                                "lemma": "get lost",
                                "hintVi": "bị lạc đường",
                                "lemmaVi": "bị lạc đường"
                            },
                            {
                                "en": "lose",
                                "vi": "đánh mất",
                                "hintForm": "lose",
                                "lemma": "lose",
                                "hintVi": "đánh mất",
                                "lemmaVi": "đánh mất"
                            },
                            {
                                "en": "passports",
                                "vi": "hộ chiếu",
                                "hintForm": "passports",
                                "lemma": "passports",
                                "hintVi": "hộ chiếu",
                                "lemmaVi": "hộ chiếu"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Fortunately, we didn't get lost or lose our passports." }
                        ],
                        keywords: ["luckily", "didn't", "lost", "lose", "passports"],
                        aiExplanation: {
                            "context_summary": "Câu nhấn nhá cảm xúc cực hay khi kể chuyện đi du lịch tự túc.",
                            "grammar_points": [
                                "Trong câu phủ định nối 2 vế, dùng 'or' thay cho 'and': 'didn't get lost or lose...'.",
                                "Cả 'get' và 'lose' đều dùng chung trợ động từ 'didn't' nên giữ dạng nguyên mẫu."
                            ],
                            "native_alternatives": [
                                { "en": "Thankfully, we didn't get lost or misplace our passports.", "note_vi": "'thankfully' = ơn trời / thật may mắn là." }
                            ],
                            "pro_tip": "Phân biệt rõ: 'lose' /luːz/ (động từ — đánh mất) và 'lost' /lɒst/ (quá khứ / tính từ trong 'get lost')."
                        }
                    },
                    {
                        id: "st4_06_10",
                        context: "Tình huống 10/15 • Chuyển sang ngày thứ hai của hành trình",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "travel",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Mở đầu ngày mới bằng 'The next day,' + 'rented a motorbike and went sightseeing'.",
                        vi: "Ngày hôm sau, chúng mình thuê xe máy và đi tham quan quanh hòn đảo.",
                        sampleCasual: "The next day, we rented a motorbike and went sightseeing around the island.",
                        sampleFormal: "The following day, we rented a motorbike and went sightseeing around the island.",
                        ipa: "/ðə nekst deɪ wiː ˈrentɪd ə ˈmoʊtərbaɪk ənd went ˈsaɪtsiːɪŋ əˈraʊnd ði ˈaɪlənd/",
                        grammarHint: "Dùng 'The next day,' + 'rented a motorbike' và cụm 'went sightseeing around the island'.",
                        hints: [
                            {
                                "en": "The next day",
                                "vi": "ngày hôm sau",
                                "hintForm": "The next day",
                                "lemma": "the next day",
                                "hintVi": "ngày hôm sau",
                                "lemmaVi": "ngày hôm sau"
                            },
                            {
                                "en": "rented a motorbike",
                                "vi": "đã thuê xe máy",
                                "hintForm": "rented a motorbike",
                                "lemma": "rented a motorbike",
                                "hintVi": "đã thuê xe máy",
                                "lemmaVi": "đã thuê xe máy"
                            },
                            {
                                "en": "went sightseeing",
                                "vi": "đã đi tham quan, ngắm cảnh",
                                "hintForm": "went sightseeing",
                                "lemma": "went sightseeing",
                                "hintVi": "đã đi tham quan, ngắm cảnh",
                                "lemmaVi": "đã đi tham quan, ngắm cảnh"
                            },
                            {
                                "en": "island",
                                "vi": "hòn đảo",
                                "hintForm": "island",
                                "lemma": "island",
                                "hintVi": "hòn đảo",
                                "lemmaVi": "hòn đảo"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "The next day, we rented a scooter and explored the island." }
                        ],
                        keywords: ["next", "day", "rented", "motorbike", "went", "sightseeing", "island"],
                        aiExplanation: {
                            "context_summary": "Câu chuyện du lịch cực kỳ quen thuộc ở các điểm đến biển đảo như Phú Quốc, Cát Bà, Lý Sơn.",
                            "grammar_points": [
                                "Cụm từ cố định: 'go sightseeing' (đi tham quan) -> quá khứ là 'went sightseeing'.",
                                "'rent' tận cùng bằng /t/ nên 'rented' đọc 2 âm tiết /ˈrentɪd/."
                            ],
                            "native_alternatives": [
                                { "en": "The next morning, we rented bikes and rode around the island.", "note_vi": "Cách nói ngắn gọn khi kể chuyện với bạn bè." }
                            ],
                            "pro_tip": "Chú ý chữ 's' trong 'island' HOÀN TOÀN CÂM: đọc là /ˈaɪlənd/ (ai-lần), tuyệt đối không đọc là 'ai-sờ-lần'."
                        }
                    },
                    {
                        id: "st4_06_11",
                        context: "Tình huống 11/15 • Kể lý do không mua sắm nhiều khi đi chơi",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "daily",
                        tense: "past",
                        form: "negative",
                        explanation: "Kết hợp 'didn't buy too many things' với mệnh đề giải thích 'because my suitcase was...'.",
                        vi: "Mình đã không mua quá nhiều đồ vì va li của mình đã khá đầy rồi.",
                        sampleCasual: "I didn't buy too many things because my suitcase was already quite full.",
                        sampleFormal: "I did not buy too many items because my suitcase was already quite full.",
                        ipa: "/aɪ ˈdɪdnt baɪ tuː ˈmeni θɪŋz bɪˈkɒz maɪ ˈsuːtkeɪs wəz ɔːlˈredi kwaɪt fʊl/",
                        grammarHint: "Dùng 'didn't buy too many things' + 'because my suitcase was already quite full'.",
                        hints: [
                            {
                                "en": "too many things",
                                "vi": "quá nhiều đồ",
                                "hintForm": "too many things",
                                "lemma": "too many things",
                                "hintVi": "quá nhiều đồ",
                                "lemmaVi": "quá nhiều đồ"
                            },
                            {
                                "en": "suitcase",
                                "vi": "va li",
                                "hintForm": "suitcase",
                                "lemma": "suitcase",
                                "hintVi": "va li",
                                "lemmaVi": "va li"
                            },
                            {
                                "en": "already quite full",
                                "vi": "đã khá đầy rồi",
                                "hintForm": "already quite full",
                                "lemma": "already quite full",
                                "hintVi": "đã khá đầy rồi",
                                "lemmaVi": "đã khá đầy rồi"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I didn't buy much because my suitcase was already pretty full." }
                        ],
                        keywords: ["didn't", "buy", "many", "suitcase", "already", "full"],
                        aiExplanation: {
                            "context_summary": "Câu giải thích vui và rất đời thực khi đi du lịch bằng máy bay có giới hạn cân hành lý.",
                            "grammar_points": [
                                "'things' là danh từ đếm được số nhiều -> dùng 'too many things' (không dùng 'too much things').",
                                "Trạng từ 'already' đứng ngay sau động từ to be 'was': 'was already quite full'."
                            ],
                            "native_alternatives": [
                                { "en": "I didn't shop much since I had no room left in my suitcase.", "note_vi": "'no room left' = không còn chỗ trống nào nữa." }
                            ],
                            "pro_tip": "Phát âm 'suitcase' gọn 2 âm tiết /ˈsuːtkeɪs/ (không đọc 'sui-kết')."
                        }
                    },
                    {
                        id: "st4_06_12",
                        context: "Tình huống 12/15 • Hỏi thăm bạn vừa xuống sân bay",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "travel",
                        tense: "past",
                        form: "question",
                        explanation: "Đặt câu hỏi quá khứ với 'Did you have to + V nguyên mẫu?' ở bối cảnh sân bay.",
                        vi: "Bạn có phải đợi lâu ở khu vực lấy hành lý không?",
                        sampleCasual: "Did you have to wait long at the baggage claim?",
                        sampleFormal: "Did you have to wait a long time at the baggage claim?",
                        ipa: "/dɪd juː hæv tə weɪt lɔːŋ æt ðə ˈbæɡɪdʒ kleɪm/",
                        grammarHint: "Sau 'Did you' dùng nguyên mẫu 'have to wait long' (không chia 'had to') + 'at the baggage claim?'.",
                        hints: [
                            {
                                "en": "have to wait long",
                                "vi": "phải đợi lâu",
                                "hintForm": "have to wait long",
                                "lemma": "have to wait long",
                                "hintVi": "phải đợi lâu",
                                "lemmaVi": "phải đợi lâu"
                            },
                            {
                                "en": "baggage claim",
                                "vi": "khu vực nhận hành lý",
                                "hintForm": "baggage claim",
                                "lemma": "baggage claim",
                                "hintVi": "khu vực nhận hành lý",
                                "lemmaVi": "khu vực nhận hành lý"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Did you have to wait a long time for your luggage?" }
                        ],
                        keywords: ["did", "have", "wait", "long", "baggage", "claim"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi thăm cực kỳ tự nhiên khi ra đón người thân hoặc nhắn tin hỏi bạn vừa hạ cánh.",
                            "grammar_points": [
                                "Hỏi 'có phải làm gì không' trong quá khứ: 'Did + S + have to + V nguyên mẫu?'.",
                                "'baggage claim' là biển báo chuẩn ở mọi sân bay quốc tế cho khu băng chuyền nhận hành lý ký gửi."
                            ],
                            "native_alternatives": [
                                { "en": "Did it take long to get your bags at the airport?", "note_vi": "Cách hỏi thân mật về thời gian chờ lấy hành lý." }
                            ],
                            "pro_tip": "Trong câu hỏi và phủ định, người bản xứ rất hay dùng 'wait long' gọn nhẹ thay cho 'wait a long time'."
                        }
                    },
                    {
                        id: "st4_06_13",
                        context: "Tình huống 13/15 • Hỏi điểm ấn tượng nhất của kỳ nghỉ",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "travel",
                        tense: "past",
                        form: "question",
                        explanation: "Dùng mẫu câu hỏi Wh- 'What did you like most about...?' để khơi gợi câu chuyện.",
                        vi: "Bạn thích điểm nào nhất trong kỳ nghỉ vừa rồi?",
                        sampleCasual: "What did you like most about your recent holiday?",
                        sampleFormal: "What did you enjoy most about your recent vacation?",
                        ipa: "/wɒt dɪd juː laɪk moʊst əˈbaʊt jʊr ˈriːsnt ˈhɒlədeɪ/",
                        grammarHint: "Cấu trúc chuẩn: 'What did you like most about + danh từ?' (giữ nguyên 'like').",
                        hints: [
                            {
                                "en": "like most",
                                "vi": "thích nhất",
                                "hintForm": "like most",
                                "lemma": "like most",
                                "hintVi": "thích nhất",
                                "lemmaVi": "thích nhất"
                            },
                            {
                                "en": "recent holiday",
                                "vi": "kỳ nghỉ vừa rồi / gần đây",
                                "hintForm": "recent holiday",
                                "lemma": "recent holiday",
                                "hintVi": "kỳ nghỉ vừa rồi / gần đây",
                                "lemmaVi": "kỳ nghỉ vừa rồi / gần đây"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "What was your favorite part of your recent trip?" }
                        ],
                        keywords: ["what", "did", "like", "most", "recent", "holiday"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi mở thông minh giúp người nghe hào hứng kể lại kỷ niệm đẹp nhất của họ.",
                            "grammar_points": [
                                "'like ... most about something' = thích điều gì nhất ở một trải nghiệm/chuyến đi.",
                                "'recent' = gần đây, vừa rồi (đứng trước danh từ 'holiday' hoặc 'vacation')."
                            ],
                            "native_alternatives": [
                                { "en": "What was the highlight of your recent vacation?", "note_vi": "'highlight' = điểm nhấn đáng nhớ nhất." }
                            ],
                            "pro_tip": "Người Anh chuộng 'holiday', người Mỹ chuộng 'vacation' — cả hai đều hoàn toàn chuẩn."
                        }
                    },
                    {
                        id: "st4_06_14",
                        context: "Tình huống 14/15 • Kể lại chuyến công tác kết hợp tham quan",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "office",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Nối hai chặng lịch trình bằng 'First, ... and then ...' kèm cụm 'go on a business trip'.",
                        vi: "Đầu tiên mình đi công tác hai ngày, sau đó mình ở lại thêm một ngày để khám phá thành phố.",
                        sampleCasual: "First, I went on a business trip for two days, and then I stayed an extra day to explore the city.",
                        sampleFormal: "First, I went on a two-day business trip, and then I stayed an extra day to explore the city.",
                        ipa: "/fɜːrst aɪ went ɒn ə ˈbɪznəs trɪp fər tuː deɪz ənd ðen aɪ steɪd ən ˈekstrə deɪ tuː ɪkˈsplɔːr ðə ˈsɪti/",
                        grammarHint: "Dùng 'went on a business trip for two days' + 'and then I stayed an extra day to explore the city'.",
                        hints: [
                            {
                                "en": "business trip",
                                "vi": "chuyến công tác",
                                "hintForm": "business trip",
                                "lemma": "business trip",
                                "hintVi": "chuyến công tác",
                                "lemmaVi": "chuyến công tác"
                            },
                            {
                                "en": "extra day",
                                "vi": "một ngày thêm",
                                "hintForm": "extra day",
                                "lemma": "extra day",
                                "hintVi": "một ngày thêm",
                                "lemmaVi": "một ngày thêm"
                            },
                            {
                                "en": "explore the city",
                                "vi": "khám phá thành phố",
                                "hintForm": "explore the city",
                                "lemma": "explore the city",
                                "hintVi": "khám phá thành phố",
                                "lemmaVi": "khám phá thành phố"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "First, I had a two-day business trip, then I stayed one more day to explore the city." }
                        ],
                        keywords: ["first", "went", "business", "trip", "stayed", "extra", "explore"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu ghép hai vế mượt mà rất thực tế cho dân văn phòng đi công tác.",
                            "grammar_points": [
                                "Cụm cố định: 'go on a business trip' (đi công tác) -> quá khứ 'went on a business trip'.",
                                "'an extra day' = thêm một ngày nữa (nhớ dùng 'an' trước 'extra')."
                            ],
                            "native_alternatives": [
                                { "en": "I traveled for work for two days and then stayed an extra day to look around the city.", "note_vi": "'travel for work' là cách nói rất tự nhiên thay cho 'go on a business trip'." }
                            ],
                            "pro_tip": "Phát âm 'business' chỉ có 2 âm tiết gọn /ˈbɪznəs/ (không đọc 'bu-si-nét')."
                        }
                    },
                    {
                        id: "st4_06_15",
                        context: "Tình huống 15/15 • Chốt lại ý nghĩa kỳ nghỉ trong giao tiếp công sở & phỏng vấn",
                        stageTag: "Chặng 4: Quá khứ",
                        level: "A2",
                        topic: "interview",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Khép lại câu chuyện bằng 'Overall,' + 'helped me recharge before going back to work'.",
                        vi: "Nhìn chung, chuyến đi thật tuyệt vời và nó đã giúp mình nạp lại năng lượng trước khi quay lại làm việc.",
                        sampleCasual: "Overall, it was a wonderful trip and it helped me recharge before going back to work.",
                        sampleFormal: "Overall, it was a wonderful trip and it helped me recharge before returning to work.",
                        ipa: "/ˌoʊvərˈɔːl ɪt wəz ə ˈwʌndərfl trɪp ənd ɪt helpt miː ˌriːˈtʃɑːrdʒ bɪˈfɔːr ˈɡoʊɪŋ bæk tə wɜːrk/",
                        grammarHint: "Dùng 'Overall,' (nhìn chung) + 'helped me recharge' (sau 'help + O' dùng V nguyên mẫu) + 'before going back to work' (sau giới từ 'before' dùng V-ing).",
                        hints: [
                            {
                                "en": "Overall",
                                "vi": "nhìn chung, tổng kết lại",
                                "hintForm": "Overall",
                                "lemma": "overall",
                                "hintVi": "nhìn chung, tổng kết lại",
                                "lemmaVi": "nhìn chung, tổng kết lại"
                            },
                            {
                                "en": "wonderful trip",
                                "vi": "chuyến đi tuyệt vời",
                                "hintForm": "wonderful trip",
                                "lemma": "wonderful trip",
                                "hintVi": "chuyến đi tuyệt vời",
                                "lemmaVi": "chuyến đi tuyệt vời"
                            },
                            {
                                "en": "recharge",
                                "vi": "nạp lại năng lượng",
                                "hintForm": "recharge",
                                "lemma": "recharge",
                                "hintVi": "nạp lại năng lượng",
                                "lemmaVi": "nạp lại năng lượng"
                            },
                            {
                                "en": "going back to work",
                                "vi": "quay lại làm việc",
                                "hintForm": "going back to work",
                                "lemma": "going back to work",
                                "hintVi": "quay lại làm việc",
                                "lemmaVi": "quay lại làm việc"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Overall, it was a great trip and really helped me recharge for work." }
                        ],
                        keywords: ["overall", "wonderful", "trip", "helped", "recharge", "work"],
                        aiExplanation: {
                            "context_summary": "Câu kết hoàn hảo để gói gọn mọi câu chuyện về kỳ nghỉ hoặc cân bằng công việc – cuộc sống.",
                            "grammar_points": [
                                "'Overall,' là từ nối tổng kết cực chuyên nghiệp ở cuối câu chuyện.",
                                "Cấu trúc 'help someone + V nguyên mẫu' ('helped me recharge') và 'before + V-ing' ('before going back to work')."
                            ],
                            "native_alternatives": [
                                { "en": "All in all, it was an amazing getaway and helped me recharge my batteries.", "note_vi": "'recharge my batteries' là thành ngữ bản xứ cực hay: sạc lại pin tinh thần." }
                            ],
                            "pro_tip": "Phát âm 'helped' gọn 1 âm tiết /helpt/ (đuôi '-ed' sau âm /p/ đọc là /t/)."
                        }
                    }
                ]
            }
    ],
        vocab: [
            // --- TỪ VỰNG TRẠM 1: QUÁ KHỨ ĐƠN VỚI TO BE (WAS / WERE) ---
            {
                "id": "v_s4_t1_01",
                "stageId": "stage_4",
                "structId": "struct_past_simple_tobe",
                "topic": "daily",
                "level": "A1",
                "term": "tired",
                "pos": "adj",
                "ipa": "/ˈtaɪərd/",
                "vi": "mệt mỏi",
                "exampleEn": "I was really tired after work yesterday.",
                "exampleVi": "Hôm qua mình rất mệt sau giờ làm."
            },
            {
                "id": "v_s4_t1_02",
                "stageId": "stage_4",
                "structId": "struct_past_simple_tobe",
                "topic": "office",
                "level": "A1",
                "term": "early",
                "pos": "adv",
                "ipa": "/ˈɜːrli/",
                "vi": "sớm",
                "exampleEn": "She was at the office early this morning.",
                "exampleVi": "Sáng nay cô ấy ở văn phòng từ rất sớm."
            },
            {
                "id": "v_s4_t1_03",
                "stageId": "stage_4",
                "structId": "struct_past_simple_tobe",
                "topic": "travel",
                "level": "A1",
                "term": "last weekend",
                "pos": "n.phr",
                "ipa": "/læst ˈwiːkend/",
                "vi": "cuối tuần trước",
                "exampleEn": "We were in Da Nang last weekend.",
                "exampleVi": "Cuối tuần trước chúng mình ở Đà Nẵng."
            },
            {
                "id": "v_s4_t1_04",
                "stageId": "stage_4",
                "structId": "struct_past_simple_tobe",
                "topic": "food_shop",
                "level": "A1",
                "term": "amazing",
                "pos": "adj",
                "ipa": "/əˈmeɪzɪŋ/",
                "vi": "tuyệt vời, đáng kinh ngạc",
                "exampleEn": "The food at that restaurant was amazing.",
                "exampleVi": "Đồ ăn ở nhà hàng đó ngon tuyệt vời."
            },
            {
                "id": "v_s4_t1_05",
                "stageId": "stage_4",
                "structId": "struct_past_simple_tobe",
                "topic": "daily",
                "level": "A1",
                "term": "sunny",
                "pos": "adj",
                "ipa": "/ˈsʌni/",
                "vi": "có nắng, nắng đẹp",
                "exampleEn": "It was sunny and warm yesterday.",
                "exampleVi": "Hôm qua trời nắng và rất ấm áp."
            },
            {
                "id": "v_s4_t1_06",
                "stageId": "stage_4",
                "structId": "struct_past_simple_tobe",
                "topic": "food_shop",
                "level": "A2",
                "term": "ticket",
                "pos": "n",
                "ipa": "/ˈtɪkɪt/",
                "vi": "vé (xe, tàu, máy bay, xem phim)",
                "exampleEn": "The tickets weren't as expensive as I thought.",
                "exampleVi": "Những chiếc vé đó không đắt như mình nghĩ."
            },
            {
                "id": "v_s4_t1_07",
                "stageId": "stage_4",
                "structId": "struct_past_simple_tobe",
                "topic": "daily",
                "level": "A1",
                "term": "busy",
                "pos": "adj",
                "ipa": "/ˈbɪzi/",
                "vi": "bận rộn",
                "exampleEn": "Were you very busy yesterday?",
                "exampleVi": "Hôm qua bạn có bận lắm không?"
            },
            {
                "id": "v_s4_t1_08",
                "stageId": "stage_4",
                "structId": "struct_past_simple_tobe",
                "topic": "travel",
                "level": "A2",
                "term": "trip",
                "pos": "n",
                "ipa": "/trɪp/",
                "vi": "chuyến đi",
                "exampleEn": "How was your trip to Japan?",
                "exampleVi": "Chuyến đi Nhật Bản của bạn thế nào?"
            },
            {
                "id": "v_s4_t1_09",
                "stageId": "stage_4",
                "structId": "struct_past_simple_tobe",
                "topic": "office",
                "level": "A2",
                "term": "late for",
                "pos": "phr",
                "ipa": "/leɪt fɔːr/",
                "vi": "muộn, trễ (giờ học / giờ họp)",
                "exampleEn": "Was he late for the meeting this morning?",
                "exampleVi": "Sáng nay anh ấy có đi họp muộn không?"
            },
            {
                "id": "v_s4_t1_10",
                "stageId": "stage_4",
                "structId": "struct_past_simple_tobe",
                "topic": "interview",
                "level": "A2",
                "term": "previous",
                "pos": "adj",
                "ipa": "/ˈpriːviəs/",
                "vi": "trước đây, trước đó",
                "exampleEn": "I was a team leader at my previous company.",
                "exampleVi": "Trước đây mình là trưởng nhóm ở công ty cũ."
            },

            // --- TỪ VỰNG TRẠM 2: QUÁ KHỨ ĐƠN KHẲNG ĐỊNH (V-ED & V2) ---
            {
                "id": "v_s4_t2_01",
                "stageId": "stage_4",
                "structId": "struct_past_simple_pos",
                "topic": "office",
                "level": "A1",
                "term": "report",
                "pos": "n",
                "ipa": "/rɪˈpɔːrt/",
                "vi": "bản báo cáo",
                "exampleEn": "I finished the report before lunch.",
                "exampleVi": "Mình đã hoàn thành báo cáo trước bữa trưa."
            },
            {
                "id": "v_s4_t2_02",
                "stageId": "stage_4",
                "structId": "struct_past_simple_pos",
                "topic": "food_shop",
                "level": "A1",
                "term": "bought",
                "pos": "v",
                "ipa": "/bɔːt/",
                "vi": "đã mua (quá khứ của buy)",
                "exampleEn": "She bought some fresh fruit at the market this morning.",
                "exampleVi": "Sáng nay cô ấy đã mua ít trái cây tươi ở chợ."
            },
            {
                "id": "v_s4_t2_03",
                "stageId": "stage_4",
                "structId": "struct_past_simple_pos",
                "topic": "food_shop",
                "level": "A1",
                "term": "nearby",
                "pos": "adv",
                "ipa": "/ˈnɪrbaɪ/",
                "vi": "gần đây, ở gần đó",
                "exampleEn": "They ate pho at a small restaurant nearby yesterday.",
                "exampleVi": "Hôm qua họ đã ăn phở ở một quán nhỏ gần đây."
            },
            {
                "id": "v_s4_t2_04",
                "stageId": "stage_4",
                "structId": "struct_past_simple_pos",
                "topic": "office",
                "level": "A2",
                "term": "confirm",
                "pos": "v",
                "ipa": "/kənˈfɜːrm/",
                "vi": "xác nhận",
                "exampleEn": "He called the client to confirm the schedule yesterday afternoon.",
                "exampleVi": "Chiều hôm qua anh ấy đã gọi cho khách hàng để xác nhận lịch."
            },
            {
                "id": "v_s4_t2_05",
                "stageId": "stage_4",
                "structId": "struct_past_simple_pos",
                "topic": "office",
                "level": "A2",
                "term": "schedule",
                "pos": "n",
                "ipa": "/ˈskedʒuːl/",
                "vi": "lịch trình, thời gian biểu",
                "exampleEn": "He called the client to confirm the schedule yesterday afternoon.",
                "exampleVi": "Chiều hôm qua anh ấy đã gọi cho khách hàng để xác nhận lịch."
            },
            {
                "id": "v_s4_t2_06",
                "stageId": "stage_4",
                "structId": "struct_past_simple_pos",
                "topic": "travel",
                "level": "A2",
                "term": "book",
                "pos": "v",
                "ipa": "/bʊk/",
                "vi": "đặt trước (phòng, vé, bàn)",
                "exampleEn": "We booked our hotel room online last week.",
                "exampleVi": "Tuần trước chúng mình đã đặt phòng khách sạn trên mạng."
            },
            {
                "id": "v_s4_t2_07",
                "stageId": "stage_4",
                "structId": "struct_past_simple_pos",
                "topic": "travel",
                "level": "A2",
                "term": "arrive",
                "pos": "v",
                "ipa": "/əˈraɪv/",
                "vi": "đến nơi",
                "exampleEn": "We arrived at the airport an hour early.",
                "exampleVi": "Chúng mình đã đến sân bay sớm hơn một tiếng."
            },
            {
                "id": "v_s4_t2_08",
                "stageId": "stage_4",
                "structId": "struct_past_simple_pos",
                "topic": "travel",
                "level": "A2",
                "term": "during",
                "pos": "prep",
                "ipa": "/ˈdjʊrɪŋ/",
                "vi": "trong suốt (một khoảng thời gian)",
                "exampleEn": "We took a lot of great photos during the trip.",
                "exampleVi": "Chúng mình đã chụp rất nhiều ảnh đẹp trong chuyến đi."
            },
            {
                "id": "v_s4_t2_09",
                "stageId": "stage_4",
                "structId": "struct_past_simple_pos",
                "topic": "daily",
                "level": "A2",
                "term": "wake up",
                "pos": "phr",
                "ipa": "/weɪk ʌp/",
                "vi": "thức dậy (quá khứ: woke up)",
                "exampleEn": "I woke up early and went for a run this morning.",
                "exampleVi": "Sáng nay mình dậy sớm và đi chạy bộ."
            },
            {
                "id": "v_s4_t2_10",
                "stageId": "stage_4",
                "structId": "struct_past_simple_pos",
                "topic": "food_shop",
                "level": "A2",
                "term": "local dish",
                "pos": "n.phr",
                "ipa": "/ˈloʊkl dɪʃ/",
                "vi": "món ăn địa phương",
                "exampleEn": "We tried a new local dish last night.",
                "exampleVi": "Tối qua chúng mình đã thử một món ăn địa phương mới."
            },
            // --- TỪ VỰNG TRẠM 3: QUÁ KHỨ ĐƠN PHỦ ĐỊNH & CÂU HỎI (DIDN'T / DID) ---
            {
                "id": "v_s4_t3_01",
                "stageId": "stage_4",
                "structId": "struct_past_simple_neg_q",
                "topic": "daily",
                "level": "A1",
                "term": "sleep",
                "pos": "v",
                "ipa": "/sliːp/",
                "vi": "ngủ (quá khứ: slept)",
                "exampleEn": "I didn't sleep very well last night.",
                "exampleVi": "Tối qua mình không ngủ ngon lắm."
            },
            {
                "id": "v_s4_t3_02",
                "stageId": "stage_4",
                "structId": "struct_past_simple_neg_q",
                "topic": "daily",
                "level": "A2",
                "term": "enough",
                "pos": "det",
                "ipa": "/ɪˈnʌf/",
                "vi": "đủ (đứng trước danh từ)",
                "exampleEn": "We didn't have enough time for lunch today.",
                "exampleVi": "Hôm nay chúng mình không có đủ thời gian ăn trưa."
            },
            {
                "id": "v_s4_t3_03",
                "stageId": "stage_4",
                "structId": "struct_past_simple_neg_q",
                "topic": "office",
                "level": "A2",
                "term": "join",
                "pos": "v",
                "ipa": "/dʒɔɪn/",
                "vi": "tham gia (họp, nhóm, sự kiện)",
                "exampleEn": "He didn't join the team meeting yesterday.",
                "exampleVi": "Hôm qua anh ấy không tham gia cuộc họp nhóm."
            },
            {
                "id": "v_s4_t3_04",
                "stageId": "stage_4",
                "structId": "struct_past_simple_neg_q",
                "topic": "travel",
                "level": "A2",
                "term": "heavy rain",
                "pos": "n.phr",
                "ipa": "/ˈhevi reɪn/",
                "vi": "mưa to, mưa lớn",
                "exampleEn": "They didn't go out last night because of the heavy rain.",
                "exampleVi": "Tối qua họ không ra ngoài vì trời mưa to."
            },
            {
                "id": "v_s4_t3_05",
                "stageId": "stage_4",
                "structId": "struct_past_simple_neg_q",
                "topic": "daily",
                "level": "A2",
                "term": "anywhere",
                "pos": "adv",
                "ipa": "/ˈeniwer/",
                "vi": "bất cứ đâu (dùng trong câu hỏi & phủ định)",
                "exampleEn": "Did you go anywhere last weekend?",
                "exampleVi": "Cuối tuần trước bạn có đi đâu chơi không?"
            },
            {
                "id": "v_s4_t3_06",
                "stageId": "stage_4",
                "structId": "struct_past_simple_neg_q",
                "topic": "office",
                "level": "A2",
                "term": "manager",
                "pos": "n",
                "ipa": "/ˈmænɪdʒər/",
                "vi": "người quản lý, trưởng bộ phận",
                "exampleEn": "Did you send the report to our manager yesterday?",
                "exampleVi": "Hôm qua bạn có gửi báo cáo cho quản lý của chúng ta không?"
            },
            {
                "id": "v_s4_t3_07",
                "stageId": "stage_4",
                "structId": "struct_past_simple_neg_q",
                "topic": "travel",
                "level": "A2",
                "term": "catch a flight",
                "pos": "phr",
                "ipa": "/kætʃ ə flaɪt/",
                "vi": "bắt kịp chuyến bay",
                "exampleEn": "Did they catch their flight this morning?",
                "exampleVi": "Sáng nay họ có kịp bắt chuyến bay của họ không?"
            },
            {
                "id": "v_s4_t3_08",
                "stageId": "stage_4",
                "structId": "struct_past_simple_neg_q",
                "topic": "food_shop",
                "level": "A2",
                "term": "pay for",
                "pos": "phr",
                "ipa": "/peɪ fɔːr/",
                "vi": "trả tiền cho (món đồ / dịch vụ)",
                "exampleEn": "How much did you pay for that laptop?",
                "exampleVi": "Bạn đã trả bao nhiêu tiền cho chiếc máy tính xách tay đó?"
            },
            {
                "id": "v_s4_t3_09",
                "stageId": "stage_4",
                "structId": "struct_past_simple_neg_q",
                "topic": "office",
                "level": "A2",
                "term": "leave",
                "pos": "v",
                "ipa": "/liːv/",
                "vi": "rời khỏi, nghỉ việc (quá khứ: left)",
                "exampleEn": "Why did he leave the office so early yesterday?",
                "exampleVi": "Tại sao hôm qua anh ấy lại rời văn phòng sớm thế?"
            },
            {
                "id": "v_s4_t3_10",
                "stageId": "stage_4",
                "structId": "struct_past_simple_neg_q",
                "topic": "interview",
                "level": "A2",
                "term": "decide",
                "pos": "v",
                "ipa": "/dɪˈsaɪd/",
                "vi": "quyết định",
                "exampleEn": "Why did you decide to leave your previous job?",
                "exampleVi": "Tại sao bạn lại quyết định nghỉ công việc trước đây?"
            },
            // --- TỪ VỰNG TRẠM 4: MỐC THỜI GIAN, LẦN ĐẦU & LẦN CUỐI ---
            {
                "id": "v_s4_t4_01",
                "stageId": "stage_4",
                "structId": "struct_past_time_first_last",
                "topic": "daily",
                "level": "A1",
                "term": "ago",
                "pos": "adv",
                "ipa": "/əˈɡoʊ/",
                "vi": "cách đây (đứng sau khoảng thời gian)",
                "exampleEn": "I had lunch two hours ago.",
                "exampleVi": "Mình đã ăn trưa cách đây hai tiếng."
            },
            {
                "id": "v_s4_t4_02",
                "stageId": "stage_4",
                "structId": "struct_past_time_first_last",
                "topic": "daily",
                "level": "A1",
                "term": "move",
                "pos": "v",
                "ipa": "/muːv/",
                "vi": "chuyển nhà, chuyển đến nơi ở mới",
                "exampleEn": "My family moved to this city five years ago.",
                "exampleVi": "Gia đình mình đã chuyển đến thành phố này năm năm trước."
            },
            {
                "id": "v_s4_t4_03",
                "stageId": "stage_4",
                "structId": "struct_past_time_first_last",
                "topic": "travel",
                "level": "A1",
                "term": "last summer",
                "pos": "n.phr",
                "ipa": "/læst ˈsʌmər/",
                "vi": "mùa hè năm ngoái",
                "exampleEn": "We visited Da Lat last summer.",
                "exampleVi": "Chúng mình đã đi thăm Đà Lạt vào mùa hè năm ngoái."
            },
            {
                "id": "v_s4_t4_04",
                "stageId": "stage_4",
                "structId": "struct_past_time_first_last",
                "topic": "food_shop",
                "level": "A2",
                "term": "a few days ago",
                "pos": "phr",
                "ipa": "/ə fjuː deɪz əˈɡoʊ/",
                "vi": "cách đây vài ngày",
                "exampleEn": "I bought this phone a few days ago.",
                "exampleVi": "Mình đã mua chiếc điện thoại này cách đây vài ngày."
            },
            {
                "id": "v_s4_t4_05",
                "stageId": "stage_4",
                "structId": "struct_past_time_first_last",
                "topic": "food_shop",
                "level": "A2",
                "term": "for the first time",
                "pos": "phr",
                "ipa": "/fər ðə fɜːrst taɪm/",
                "vi": "lần đầu tiên",
                "exampleEn": "I tried sushi for the first time last month.",
                "exampleVi": "Tháng trước mình đã thử ăn sushi lần đầu tiên."
            },
            {
                "id": "v_s4_t4_06",
                "stageId": "stage_4",
                "structId": "struct_past_time_first_last",
                "topic": "travel",
                "level": "A2",
                "term": "travel by plane",
                "pos": "phr",
                "ipa": "/ˈtrævl baɪ pleɪn/",
                "vi": "đi bằng máy bay",
                "exampleEn": "She traveled by plane for the first time last year.",
                "exampleVi": "Năm ngoái cô ấy đã đi máy bay lần đầu tiên."
            },
            {
                "id": "v_s4_t4_07",
                "stageId": "stage_4",
                "structId": "struct_past_time_first_last",
                "topic": "travel",
                "level": "A2",
                "term": "go abroad",
                "pos": "phr",
                "ipa": "/ɡoʊ əˈbrɔːd/",
                "vi": "đi nước ngoài (quá khứ: went abroad)",
                "exampleEn": "The first time I went abroad was three years ago.",
                "exampleVi": "Lần đầu tiên mình đi nước ngoài là cách đây ba năm."
            },
            {
                "id": "v_s4_t4_08",
                "stageId": "stage_4",
                "structId": "struct_past_time_first_last",
                "topic": "office",
                "level": "A2",
                "term": "final",
                "pos": "adj",
                "ipa": "/ˈfaɪnl/",
                "vi": "cuối cùng, bản chốt",
                "exampleEn": "When did you send the final design?",
                "exampleVi": "Bạn đã gửi bản thiết kế cuối cùng khi nào?"
            },
            {
                "id": "v_s4_t4_09",
                "stageId": "stage_4",
                "structId": "struct_past_time_first_last",
                "topic": "daily",
                "level": "A2",
                "term": "take a day off",
                "pos": "phr",
                "ipa": "/teɪk ə deɪ ɒf/",
                "vi": "xin nghỉ một ngày (quá khứ: took a day off)",
                "exampleEn": "When was the last time you took a day off?",
                "exampleVi": "Lần cuối cùng bạn xin nghỉ một ngày là khi nào?"
            },
            {
                "id": "v_s4_t4_10",
                "stageId": "stage_4",
                "structId": "struct_past_time_first_last",
                "topic": "interview",
                "level": "A2",
                "term": "lead",
                "pos": "v",
                "ipa": "/liːd/",
                "vi": "dẫn dắt, lãnh đạo (quá khứ: led)",
                "exampleEn": "The first time I led a big project was two years ago.",
                "exampleVi": "Lần đầu tiên mình dẫn dắt một dự án lớn là cách đây hai năm."
            },
            // --- TỪ VỰNG TRẠM 5: CẢM XÚC & ĐÁNH GIÁ TRẢI NGHIỆM (-ED / -ING) ---
            {
                "id": "v_s4_t5_01",
                "stageId": "stage_4",
                "structId": "struct_past_feelings_ed_ing",
                "topic": "daily",
                "level": "A1",
                "term": "relaxed",
                "pos": "adj",
                "ipa": "/rɪˈlækst/",
                "vi": "cảm thấy thư giãn, thoải mái",
                "exampleEn": "I felt really relaxed after the walk last night.",
                "exampleVi": "Tối qua mình cảm thấy rất thư giãn sau buổi đi dạo."
            },
            {
                "id": "v_s4_t5_02",
                "stageId": "stage_4",
                "structId": "struct_past_feelings_ed_ing",
                "topic": "travel",
                "level": "A1",
                "term": "exciting",
                "pos": "adj",
                "ipa": "/ɪkˈsaɪtɪŋ/",
                "vi": "thú vị, gây hứng thú (cho sự việc)",
                "exampleEn": "That trip was really exciting.",
                "exampleVi": "Chuyến đi đó thật sự rất thú vị."
            },
            {
                "id": "v_s4_t5_03",
                "stageId": "stage_4",
                "structId": "struct_past_feelings_ed_ing",
                "topic": "travel",
                "level": "A1",
                "term": "excited",
                "pos": "adj",
                "ipa": "/ɪkˈsaɪtɪd/",
                "vi": "cảm thấy hào hứng, phấn khích (cho người)",
                "exampleEn": "We were super excited about the vacation.",
                "exampleVi": "Chúng mình đã rất hào hứng về kỳ nghỉ này."
            },
            {
                "id": "v_s4_t5_04",
                "stageId": "stage_4",
                "structId": "struct_past_feelings_ed_ing",
                "topic": "daily",
                "level": "A1",
                "term": "boring",
                "pos": "adj",
                "ipa": "/ˈbɔːrɪŋ/",
                "vi": "nhàm chán, tẻ nhạt (cho sự vật/sự việc)",
                "exampleEn": "The movie last night was pretty boring.",
                "exampleVi": "Bộ phim tối qua khá nhàm chán."
            },
            {
                "id": "v_s4_t5_05",
                "stageId": "stage_4",
                "structId": "struct_past_feelings_ed_ing",
                "topic": "travel",
                "level": "A2",
                "term": "tiring",
                "pos": "adj",
                "ipa": "/ˈtaɪərɪŋ/",
                "vi": "gây mệt mỏi (cho chuyến đi/công việc)",
                "exampleEn": "The ten-hour flight was really tiring.",
                "exampleVi": "Chuyến bay kéo dài mười tiếng thật sự rất mệt mỏi."
            },
            {
                "id": "v_s4_t5_06",
                "stageId": "stage_4",
                "structId": "struct_past_feelings_ed_ing",
                "topic": "food_shop",
                "level": "A2",
                "term": "surprised",
                "pos": "adj",
                "ipa": "/sərˈpraɪzd/",
                "vi": "bất ngờ, ngạc nhiên",
                "exampleEn": "I was surprised by the fast service at that cafe yesterday.",
                "exampleVi": "Hôm qua mình rất bất ngờ với dịch vụ nhanh ở quán đó."
            },
            {
                "id": "v_s4_t5_07",
                "stageId": "stage_4",
                "structId": "struct_past_feelings_ed_ing",
                "topic": "food_shop",
                "level": "A2",
                "term": "disappointing",
                "pos": "adj",
                "ipa": "/ˌdɪsəˈpɔɪntɪŋ/",
                "vi": "đáng thất vọng (cho sự vật/trải nghiệm)",
                "exampleEn": "The food quality at that restaurant was disappointing.",
                "exampleVi": "Chất lượng đồ ăn ở nhà hàng đó thật đáng thất vọng."
            },
            {
                "id": "v_s4_t5_08",
                "stageId": "stage_4",
                "structId": "struct_past_feelings_ed_ing",
                "topic": "office",
                "level": "A2",
                "term": "presentation",
                "pos": "n",
                "ipa": "/ˌpreznˈteɪʃn/",
                "vi": "buổi thuyết trình, bài trình bày",
                "exampleEn": "I didn't feel stressed before the presentation this morning.",
                "exampleVi": "Sáng nay mình không cảm thấy căng thẳng trước buổi thuyết trình."
            },
            {
                "id": "v_s4_t5_09",
                "stageId": "stage_4",
                "structId": "struct_past_feelings_ed_ing",
                "topic": "travel",
                "level": "A2",
                "term": "nervous",
                "pos": "adj",
                "ipa": "/ˈnɜːrvəs/",
                "vi": "lo lắng, hồi hộp",
                "exampleEn": "Did you feel nervous when you traveled alone for the first time?",
                "exampleVi": "Bạn có cảm thấy lo lắng khi đi du lịch một mình lần đầu không?"
            },
            {
                "id": "v_s4_t5_10",
                "stageId": "stage_4",
                "structId": "struct_past_feelings_ed_ing",
                "topic": "interview",
                "level": "A2",
                "term": "proud",
                "pos": "adj",
                "ipa": "/praʊd/",
                "vi": "tự hào",
                "exampleEn": "I felt really proud when our team finished the project on time.",
                "exampleVi": "Mình cảm thấy rất tự hào khi cả nhóm hoàn thành dự án đúng hạn."
            },
            // --- TỪ VỰNG TRẠM 6: KỂ CHUYỆN KỲ NGHỈ, DU LỊCH & SÂN BAY ---
            {
                "id": "v_s4_t6_01",
                "stageId": "stage_4",
                "structId": "struct_past_holiday_travel_airport",
                "topic": "travel",
                "level": "A1",
                "term": "luggage",
                "pos": "n",
                "ipa": "/ˈlʌɡɪdʒ/",
                "vi": "hành lý (không đếm được)",
                "exampleEn": "First, we checked in and dropped off our luggage at the airport.",
                "exampleVi": "Đầu tiên, chúng mình làm thủ tục và ký gửi hành lý tại sân bay."
            },
            {
                "id": "v_s4_t6_02",
                "stageId": "stage_4",
                "structId": "struct_past_holiday_travel_airport",
                "topic": "travel",
                "level": "A1",
                "term": "boarding gate",
                "pos": "n.phr",
                "ipa": "/ˈbɔːrdɪŋ ɡeɪt/",
                "vi": "cổng lên máy bay",
                "exampleEn": "Then we went through security and found our boarding gate.",
                "exampleVi": "Sau đó, chúng mình đi qua cửa an ninh và tìm cổng lên máy bay."
            },
            {
                "id": "v_s4_t6_03",
                "stageId": "stage_4",
                "structId": "struct_past_holiday_travel_airport",
                "topic": "travel",
                "level": "A2",
                "term": "delayed",
                "pos": "adj",
                "ipa": "/dɪˈleɪd/",
                "vi": "bị trễ, bị hoãn (chuyến bay/tàu)",
                "exampleEn": "Our flight was delayed for almost an hour because of bad weather.",
                "exampleVi": "Chuyến bay của chúng mình bị trễ gần một tiếng vì thời tiết xấu."
            },
            {
                "id": "v_s4_t6_04",
                "stageId": "stage_4",
                "structId": "struct_past_holiday_travel_airport",
                "topic": "travel",
                "level": "A2",
                "term": "land",
                "pos": "v",
                "ipa": "/lænd/",
                "vi": "hạ cánh (máy bay)",
                "exampleEn": "Finally, the plane landed safely and we took a taxi to the hotel.",
                "exampleVi": "Cuối cùng, máy bay cũng hạ cánh an toàn và chúng mình bắt taxi về khách sạn."
            },
            {
                "id": "v_s4_t6_05",
                "stageId": "stage_4",
                "structId": "struct_past_holiday_travel_airport",
                "topic": "travel",
                "level": "A2",
                "term": "receptionist",
                "pos": "n",
                "ipa": "/rɪˈsepʃənɪst/",
                "vi": "nhân viên lễ tân",
                "exampleEn": "The receptionist was very friendly and gave us a city map.",
                "exampleVi": "Nhân viên lễ tân rất thân thiện và đã đưa cho chúng mình bản đồ thành phố."
            },
            {
                "id": "v_s4_t6_06",
                "stageId": "stage_4",
                "structId": "struct_past_holiday_travel_airport",
                "topic": "food_shop",
                "level": "A2",
                "term": "souvenir",
                "pos": "n",
                "ipa": "/ˌsuːvəˈnɪr/",
                "vi": "quà lưu niệm",
                "exampleEn": "That evening, we visited the night market and bought some souvenirs.",
                "exampleVi": "Buổi tối hôm đó, chúng mình ghé chợ đêm và mua ít quà lưu niệm."
            },
            {
                "id": "v_s4_t6_07",
                "stageId": "stage_4",
                "structId": "struct_past_holiday_travel_airport",
                "topic": "travel",
                "level": "A2",
                "term": "passport",
                "pos": "n",
                "ipa": "/ˈpæspɔːrt/",
                "vi": "hộ chiếu",
                "exampleEn": "Luckily, we didn't get lost or lose our passports.",
                "exampleVi": "May mắn là chúng mình không bị lạc đường hay đánh mất hộ chiếu."
            },
            {
                "id": "v_s4_t6_08",
                "stageId": "stage_4",
                "structId": "struct_past_holiday_travel_airport",
                "topic": "travel",
                "level": "A2",
                "term": "go sightseeing",
                "pos": "phr",
                "ipa": "/ɡoʊ ˈsaɪtsiːɪŋ/",
                "vi": "đi tham quan, ngắm cảnh",
                "exampleEn": "The next day, we rented a motorbike and went sightseeing around the island.",
                "exampleVi": "Ngày hôm sau, chúng mình thuê xe máy và đi tham quan quanh hòn đảo."
            },
            {
                "id": "v_s4_t6_09",
                "stageId": "stage_4",
                "structId": "struct_past_holiday_travel_airport",
                "topic": "travel",
                "level": "A2",
                "term": "baggage claim",
                "pos": "n.phr",
                "ipa": "/ˈbæɡɪdʒ kleɪm/",
                "vi": "khu vực nhận hành lý (tại sân bay)",
                "exampleEn": "Did you have to wait long at the baggage claim?",
                "exampleVi": "Bạn có phải đợi lâu ở khu vực lấy hành lý không?"
            },
            {
                "id": "v_s4_t6_10",
                "stageId": "stage_4",
                "structId": "struct_past_holiday_travel_airport",
                "topic": "interview",
                "level": "A2",
                "term": "recharge",
                "pos": "v",
                "ipa": "/ˌriːˈtʃɑːrdʒ/",
                "vi": "nạp lại năng lượng, hồi phục sức lực",
                "exampleEn": "Overall, it was a wonderful trip and it helped me recharge before going back to work.",
                "exampleVi": "Nhìn chung, chuyến đi thật tuyệt vời và nó đã giúp mình nạp lại năng lượng trước khi quay lại làm việc."
            }
        ]
    });
})(window);