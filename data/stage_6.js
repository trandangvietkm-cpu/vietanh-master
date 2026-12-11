/**
 * DỮ LIỆU CHẶNG 6: KẾ HOẠCH, DỰ ĐỊNH & TƯƠNG LAI (A2-B1)
 * Tích hợp qua VA_DATA_REGISTRY (data/data_registry.js)
 */
(function (global) {
    if (!global.VA_DATA_REGISTRY || typeof global.VA_DATA_REGISTRY.registerStage !== 'function') {
        console.error('[stage_6] Chưa nạp data/data_registry.js');
        return;
    }

    global.VA_DATA_REGISTRY.registerStage('stage_6', {
        title: 'Chặng 6: Kế hoạch, Dự định & Tương lai',
        structures: [
            // =========================================================================
            // TRẠM 1: NGÀY THÁNG, GIỜ GIẤC, LỄ HỘI & LỊCH HẸN (IN / ON / AT)
            // =========================================================================
            {
                id: "struct_dates_times_holidays_appointments",
                number: 31,
                stageId: "stage_6",
                stage: "Chặng 6: Kế hoạch, Dự định & Tương lai",
                orderInStage: 1,
                level: "A2",
                topics: ["daily", "office", "food_shop", "travel", "interview"],
                title: "Ngày tháng, Giờ giấc, Lễ hội & Lịch hẹn (in / on / at)",
                shortName: "Ngày tháng, Giờ giấc & Lịch hẹn",
                formula: "at + giờ chính xác / night  |  on + thứ / ngày / lễ có 'Day'  |  in + tháng / mùa / buổi  |  Does [lịch] work for you?",
                description: "Dùng để nói chính xác giờ giấc, ngày tháng, dịp lễ hội và trao đổi, chốt lịch hẹn trôi chảy trong đời sống, du lịch, công sở.",
                tips: [
                    "Quy tắc tam giác thời gian dễ nhớ: 'in' cho khoảng rộng (tháng, mùa, năm, buổi trong ngày) → 'on' cho ngày cụ thể (thứ, ngày tháng, lễ có chữ Day) → 'at' cho điểm giờ chính xác ('at nine o'clock', 'at noon', 'at night').",
                    "Khi đọc ngày trong tháng luôn dùng SỐ THỨ TỰ (first, second, third, tenth, fifteenth...): 'October tenth' hoặc 'the tenth of October'.",
                    "Trong giao tiếp chốt lịch công sở, câu 'Does [thời gian] work for you?' cực kỳ tự nhiên để hỏi xem khung giờ đó có phù hợp với đối phương không."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st6_01_01",
                        context: "Tình huống 1/15 • Chia sẻ khung giờ bắt đầu ngày mới",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'at + giờ' ('at half past six') kết hợp 'in the morning' để nói giờ sinh hoạt hằng ngày.",
                        vi: "Mình thường bắt đầu ngày mới lúc sáu giờ rưỡi sáng.",
                        sampleCasual: "I usually start my day at half past six in the morning.",
                        sampleFormal: "I usually begin my day at half past six in the morning.",
                        ipa: "/aɪ ˈjuːʒuəli stɑːrt maɪ deɪ æt hæf pæst sɪks ɪn ðə ˈmɔːrnɪŋ/",
                        grammarHint: "Dùng 'at half past six' (sáu giờ rưỡi) và 'in the morning' (buổi sáng dùng 'in the').",
                        hints: [
                            {
                                "en": "start my day",
                                "vi": "bắt đầu ngày mới",
                                "hintForm": "start my day",
                                "lemma": "start my day",
                                "hintVi": "bắt đầu ngày mới",
                                "lemmaVi": "bắt đầu ngày mới"
                            },
                            {
                                "en": "half past six",
                                "vi": "sáu giờ rưỡi",
                                "hintForm": "half past six",
                                "lemma": "half past six",
                                "hintVi": "sáu giờ rưỡi",
                                "lemmaVi": "sáu giờ rưỡi"
                            },
                            {
                                "en": "in the morning",
                                "vi": "vào buổi sáng",
                                "hintForm": "in the morning",
                                "lemma": "in the morning",
                                "hintVi": "vào buổi sáng",
                                "lemmaVi": "vào buổi sáng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I usually start my day at six thirty in the morning." }
                        ],
                        keywords: ["usually", "start", "day", "half", "past", "six", "morning"],
                        aiExplanation: {
                            "context_summary": "Câu mở đầu tự nhiên khi trò chuyện về thói quen buổi sáng và đồng hồ sinh học.",
                            "grammar_points": [
                                "Giờ rưỡi có hai cách nói chuẩn: 'half past six' hoặc gọn hơn kiểu Mỹ là 'six thirty'.",
                                "Luôn dùng giới từ 'at' trước giờ chính xác ('at half past six') và 'in' trước buổi trong ngày ('in the morning')."
                            ],
                            "native_alternatives": [
                                { "en": "My day usually kicks off at 6:30 AM.", "note_vi": "'kick off' = bắt đầu, rất sống động trong văn nói." }
                            ],
                            "pro_tip": "Chữ 'l' trong 'half' hoàn toàn CÂM — đọc là /hæf/."
                        }
                    },
                    {
                        id: "st6_01_02",
                        context: "Tình huống 2/15 • Thông báo giờ họp sáng cho đồng nghiệp mới",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'at a quarter to + giờ' để nói giờ kém 15 phút một cách chuẩn xác.",
                        vi: "Cuộc họp buổi sáng của chúng mình bắt đầu lúc chín giờ kém mười lăm.",
                        sampleCasual: "Our morning meeting begins at a quarter to nine.",
                        sampleFormal: "Our morning meeting begins at a quarter to nine.",
                        ipa: "/ˈaʊər ˈmɔːrnɪŋ ˈmiːtɪŋ bɪˈɡɪnz æt ə ˈkwɔːrtər tə naɪn/",
                        grammarHint: "Giờ kém 15 dùng 'a quarter to nine' (kém dùng 'to', hơn 15 dùng 'past'); nhớ chia '-s' cho 'begins'.",
                        hints: [
                            {
                                "en": "morning meeting",
                                "vi": "cuộc họp buổi sáng",
                                "hintForm": "morning meeting",
                                "lemma": "morning meeting",
                                "hintVi": "cuộc họp buổi sáng",
                                "lemmaVi": "cuộc họp buổi sáng"
                            },
                            {
                                "en": "begins",
                                "vi": "bắt đầu",
                                "hintForm": "begins",
                                "lemma": "begin",
                                "hintVi": "bắt đầu",
                                "lemmaVi": "bắt đầu"
                            },
                            {
                                "en": "quarter to nine",
                                "vi": "chín giờ kém mười lăm",
                                "hintForm": "quarter to nine",
                                "lemma": "quarter to nine",
                                "hintVi": "chín giờ kém mười lăm",
                                "lemmaVi": "chín giờ kém mười lăm"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Our morning meeting starts at eight forty-five." }
                        ],
                        keywords: ["morning", "meeting", "begins", "quarter", "nine"],
                        aiExplanation: {
                            "context_summary": "Tình huống văn phòng thực tế giúp bạn nghe bắt nhịp ngay khi người nước ngoài đọc giờ kiểu 'quarter to / quarter past'.",
                            "grammar_points": [
                                "'a quarter' = một phần tư (15 phút): 'a quarter to nine' = 8:45 (kém 15), 'a quarter past nine' = 9:15 (hơn 15).",
                                "Chủ ngữ số ít 'Our morning meeting' cần chia động từ thêm '-s': 'begins'."
                            ],
                            "native_alternatives": [
                                { "en": "Our morning stand-up starts at 8:45 sharp.", "note_vi": "'sharp' sau giờ nghĩa là 'đúng giờ không lệch phút nào'." }
                            ],
                            "pro_tip": "Trong tiếng Anh-Mỹ, người ta hay lược 'a' nói gọn 'quarter to nine' hoặc đọc thẳng 'eight forty-five'."
                        }
                    },
                    {
                        id: "st6_01_03",
                        context: "Tình huống 3/15 • Cho biết khung giờ mở cửa của cửa hàng",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "food_shop",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng cấu trúc 'be open from [giờ] to [giờ]' kèm 'at night' cho khung giờ mở cửa.",
                        vi: "Tiệm bánh này mở cửa từ bảy giờ sáng đến chín giờ tối.",
                        sampleCasual: "This bakery is open from seven in the morning to nine at night.",
                        sampleFormal: "This bakery is open from seven in the morning until nine at night.",
                        ipa: "/ðɪs ˈbeɪkəri ɪz ˈoʊpən frəm ˈsevn ɪn ðə ˈmɔːrnɪŋ tə naɪn æt naɪt/",
                        grammarHint: "Dùng tính từ 'is open' (không dùng 'is opening') + khung 'from ... to ...' + 'at night' (không dùng 'in the night').",
                        hints: [
                            {
                                "en": "bakery",
                                "vi": "tiệm bánh",
                                "hintForm": "bakery",
                                "lemma": "bakery",
                                "hintVi": "tiệm bánh",
                                "lemmaVi": "tiệm bánh"
                            },
                            {
                                "en": "open",
                                "vi": "mở cửa",
                                "hintForm": "open",
                                "lemma": "open",
                                "hintVi": "mở cửa",
                                "lemmaVi": "mở cửa"
                            },
                            {
                                "en": "at night",
                                "vi": "vào buổi tối, ban đêm",
                                "hintForm": "at night",
                                "lemma": "at night",
                                "hintVi": "vào buổi tối, ban đêm",
                                "lemmaVi": "vào buổi tối, ban đêm"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "This bakery is open from 7 AM to 9 PM." }
                        ],
                        keywords: ["bakery", "open", "from", "seven", "morning", "nine", "night"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu chuẩn khi hỏi hoặc giới thiệu giờ hoạt động của tiệm bánh, quán ăn, siêu thị.",
                            "grammar_points": [
                                "Cặp giới từ chỉ khung thời gian: 'from ... to ...' hoặc 'from ... until ...'.",
                                "Để nói trạng thái đang hoạt động/mở cửa của cửa hàng, dùng tính từ 'be open' / 'be closed'."
                            ],
                            "native_alternatives": [
                                { "en": "This bakery runs from 7 AM to 9 PM daily.", "note_vi": "Cách nói gọn gàng, tự nhiên khi giới thiệu lịch mở cửa." }
                            ],
                            "pro_tip": "Phát âm 'bakery' có 3 âm tiết nhấn âm 1: /ˈbeɪkəri/."
                        }
                    },
                    {
                        id: "st6_01_04",
                        context: "Tình huống 4/15 • Kể về ngày sinh nhật của người thân",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'on + tháng + ngày số thứ tự' để nói chính xác ngày sinh nhật.",
                        vi: "Sinh nhật của em gái mình là vào ngày mười tháng Mười.",
                        sampleCasual: "My younger sister's birthday is on October tenth.",
                        sampleFormal: "My younger sister's birthday is on October tenth.",
                        ipa: "/maɪ ˈjʌŋɡər ˈsɪstərz ˈbɜːrθdeɪ ɪz ɒn ɒkˈtoʊbər tenθ/",
                        grammarHint: "Ngày cụ thể dùng giới từ 'on' ('on October tenth') và nhớ đọc ngày bằng số thứ tự 'tenth' (không dùng 'ten').",
                        hints: [
                            {
                                "en": "younger sister's birthday",
                                "vi": "sinh nhật của em gái",
                                "hintForm": "younger sister's birthday",
                                "lemma": "younger sister's birthday",
                                "hintVi": "sinh nhật của em gái",
                                "lemmaVi": "sinh nhật của em gái"
                            },
                            {
                                "en": "October tenth",
                                "vi": "ngày mười tháng Mười",
                                "hintForm": "October tenth",
                                "lemma": "October tenth",
                                "hintVi": "ngày mười tháng Mười",
                                "lemmaVi": "ngày mười tháng Mười"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "My younger sister's birthday is on the tenth of October." }
                        ],
                        keywords: ["younger", "sister's", "birthday", "on", "october", "tenth"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu chuẩn để nói ngày sinh nhật hoặc các ngày kỷ niệm trong gia đình.",
                            "grammar_points": [
                                "Có ngày cụ thể đi kèm tháng thì BẮT BUỘC dùng 'on' ('on October tenth'), còn chỉ có tháng không có ngày mới dùng 'in' ('in October').",
                                "Kiểu Mỹ đặt tháng trước ngày ('October tenth'); kiểu Anh đặt ngày trước tháng ('the tenth of October')."
                            ],
                            "native_alternatives": [
                                { "en": "My little sister's birthday falls on October 10th.", "note_vi": "'fall on + ngày' = rơi vào ngày, rất tự nhiên khi nói lịch." }
                            ],
                            "pro_tip": "Nhớ thổi nhẹ âm /θ/ ở cuối số thứ tự 'tenth': /tenθ/."
                        }
                    },
                    {
                        id: "st6_01_05",
                        context: "Tình huống 5/15 • Chốt hạn nộp báo cáo trong công việc",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng cấu trúc công sở cực chuẩn 'be due on + ngày' để báo ngày đến hạn.",
                        vi: "Bản báo cáo cuối cùng có hạn nộp vào ngày mười lăm tháng Ba.",
                        sampleCasual: "The final report is due on March fifteenth.",
                        sampleFormal: "The final report is due on March fifteenth.",
                        ipa: "/ðə ˈfaɪnl rɪˈpɔːrt ɪz duː ɒn mɑːrtʃ ˌfɪfˈtiːnθ/",
                        grammarHint: "Dùng tính từ 'is due on' (đến hạn nộp vào ngày) + 'March fifteenth' (số thứ tự 'fifteenth').",
                        hints: [
                            {
                                "en": "final report",
                                "vi": "bản báo cáo cuối cùng",
                                "hintForm": "final report",
                                "lemma": "final report",
                                "hintVi": "bản báo cáo cuối cùng",
                                "lemmaVi": "bản báo cáo cuối cùng"
                            },
                            {
                                "en": "due",
                                "vi": "đến hạn, hạn chót",
                                "hintForm": "due",
                                "lemma": "due",
                                "hintVi": "đến hạn, hạn chót",
                                "lemmaVi": "đến hạn, hạn chót"
                            },
                            {
                                "en": "March fifteenth",
                                "vi": "ngày mười lăm tháng Ba",
                                "hintForm": "March fifteenth",
                                "lemma": "March fifteenth",
                                "hintVi": "ngày mười lăm tháng Ba",
                                "lemmaVi": "ngày mười lăm tháng Ba"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "The final report is due on the fifteenth of March." }
                        ],
                        keywords: ["final", "report", "due", "on", "march", "fifteenth"],
                        aiExplanation: {
                            "context_summary": "Cụm từ 'be due on + ngày' là câu cửa miệng không thể thiếu khi theo dõi deadline ở công ty.",
                            "grammar_points": [
                                "'due' là tính từ nên luôn đi sau động từ 'to be': 'is due on March fifteenth'.",
                                "Để nói hạn chót (nộp trước hoặc đúng ngày đó), có thể thay 'on' bằng 'by': 'is due by March fifteenth'."
                            ],
                            "native_alternatives": [
                                { "en": "The deadline for the final report is March 15th.", "note_vi": "Cách nói tương đương dùng danh từ 'deadline'." }
                            ],
                            "pro_tip": "Đừng viết nhầm 'five-teenth' — số thứ tự của 15 viết là 'fifteenth' (/ˌfɪfˈtiːnθ/)."
                        }
                    },
                    {
                        id: "st6_01_06",
                        context: "Tình huống 6/15 • Tư vấn thời điểm đẹp để du lịch Hà Nội",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng giới từ 'in + tháng' ('in October') khi chỉ nói đến tháng mà không kèm ngày.",
                        vi: "Thời tiết ở Hà Nội mát mẻ và dễ chịu vào tháng Mười.",
                        sampleCasual: "The weather in Hanoi is cool and pleasant in October.",
                        sampleFormal: "The weather in Hanoi is cool and pleasant in October.",
                        ipa: "/ðə ˈweðər ɪn hæˈnɔɪ ɪz kuːl ənd ˈpleznt ɪn ɒkˈtoʊbər/",
                        grammarHint: "Chỉ có tên tháng (không kèm ngày) luôn dùng 'in October'; 'weather' là danh từ không đếm được nên chia 'is'.",
                        hints: [
                            {
                                "en": "weather",
                                "vi": "thời tiết",
                                "hintForm": "weather",
                                "lemma": "weather",
                                "hintVi": "thời tiết",
                                "lemmaVi": "thời tiết"
                            },
                            {
                                "en": "cool and pleasant",
                                "vi": "mát mẻ và dễ chịu",
                                "hintForm": "cool and pleasant",
                                "lemma": "cool and pleasant",
                                "hintVi": "mát mẻ và dễ chịu",
                                "lemmaVi": "mát mẻ và dễ chịu"
                            },
                            {
                                "en": "October",
                                "vi": "tháng Mười",
                                "hintForm": "October",
                                "lemma": "October",
                                "hintVi": "tháng Mười",
                                "lemmaVi": "tháng Mười"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Hanoi weather is cool and pleasant in October." }
                        ],
                        keywords: ["weather", "hanoi", "cool", "pleasant", "in", "october"],
                        aiExplanation: {
                            "context_summary": "Câu giới thiệu rất hay khi tư vấn mùa du lịch đẹp nhất ở Việt Nam cho bạn bè nước ngoài.",
                            "grammar_points": [
                                "Với tháng, mùa và năm, luôn dùng giới từ 'in': 'in October', 'in autumn', 'in 2026'.",
                                "Tên các tháng trong năm luôn viết hoa chữ cái đầu."
                            ],
                            "native_alternatives": [
                                { "en": "October is a great time to visit Hanoi because the weather is cool and pleasant.", "note_vi": "Cách gợi ý du lịch rất tự nhiên và giàu sức thuyết phục." }
                            ],
                            "pro_tip": "Chú ý phát âm 'pleasant' đọc là /ˈpleznt/ (nguyên âm /e/, không đọc 'pli-dần')."
                        }
                    },
                    {
                        id: "st6_01_07",
                        context: "Tình huống 7/15 • Giới thiệu nét văn hóa ngày Tết với bạn nước ngoài",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'during + tên kỳ lễ kéo dài' ('during Lunar New Year') để nói hoạt động diễn ra trong suốt dịp lễ.",
                        vi: "Các gia đình Việt Nam thường quây quần bên nhau trong dịp Tết Nguyên Đán.",
                        sampleCasual: "Vietnamese families usually gather together during Lunar New Year.",
                        sampleFormal: "Vietnamese families usually gather together during Lunar New Year.",
                        ipa: "/ˌvjetnəˈmiːz ˈfæməliz ˈjuːʒuəli ˈɡæðər təˈɡeðər ˈdʊrɪŋ ˈluːnər nuː jɪr/",
                        grammarHint: "Dùng 'gather together' (quây quần cùng nhau) + giới từ 'during' cho kỳ lễ kéo dài nhiều ngày ('during Lunar New Year').",
                        hints: [
                            {
                                "en": "Vietnamese families",
                                "vi": "các gia đình Việt Nam",
                                "hintForm": "Vietnamese families",
                                "lemma": "Vietnamese families",
                                "hintVi": "các gia đình Việt Nam",
                                "lemmaVi": "các gia đình Việt Nam"
                            },
                            {
                                "en": "gather together",
                                "vi": "quây quần bên nhau",
                                "hintForm": "gather together",
                                "lemma": "gather together",
                                "hintVi": "quây quần bên nhau",
                                "lemmaVi": "quây quần bên nhau"
                            },
                            {
                                "en": "during Lunar New Year",
                                "vi": "trong dịp Tết Nguyên Đán",
                                "hintForm": "during Lunar New Year",
                                "lemma": "during Lunar new year",
                                "hintVi": "trong dịp Tết Nguyên Đán",
                                "lemmaVi": "trong dịp Tết Nguyên Đán"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Vietnamese families usually get together during Lunar New Year." }
                        ],
                        keywords: ["vietnamese", "families", "usually", "gather", "together", "during", "lunar"],
                        aiExplanation: {
                            "context_summary": "Câu giới thiệu văn hóa Việt Nam mạch lạc và ấm áp khi trò chuyện cùng bạn quốc tế.",
                            "grammar_points": [
                                "'during + danh từ' dùng cho cả một khoảng thời gian hoặc dịp lễ kéo dài ('during Lunar New Year', 'during the holiday').",
                                "Trạng từ tần suất 'usually' đứng trước động từ thường 'gather'."
                            ],
                            "native_alternatives": [
                                { "en": "Families in Vietnam usually reunite for Lunar New Year.", "note_vi": "'reunite' = đoàn tụ, rất đúng sắc thái sum vầy ngày Tết." }
                            ],
                            "pro_tip": "Phát âm 'gather' có âm /ð/ (giống 'mother'): /ˈɡæðər/."
                        }
                    },
                    {
                        id: "st6_01_08",
                        context: "Tình huống 8/15 • Nhắc lịch nghỉ lễ cho đối tác hoặc khách du lịch",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng giới từ 'on' trước tên ngày lễ có chữ 'Day' ('on National Day', 'on Christmas Day').",
                        vi: "Hầu hết các văn phòng và ngân hàng đều đóng cửa vào ngày Quốc Khánh.",
                        sampleCasual: "Most offices and banks are closed on National Day.",
                        sampleFormal: "Most offices and banks are closed on National Day.",
                        ipa: "/moʊst ˈɒfɪsɪz ənd bæŋks ɑːr kloʊzd ɒn ˈnæʃnəl deɪ/",
                        grammarHint: "Tên ngày lễ có từ 'Day' luôn dùng giới từ 'on' ('on National Day'); không dùng 'of' ngay sau 'Most' trước danh từ chung.",
                        hints: [
                            {
                                "en": "offices and banks",
                                "vi": "các văn phòng và ngân hàng",
                                "hintForm": "offices and banks",
                                "lemma": "offices and banks",
                                "hintVi": "các văn phòng và ngân hàng",
                                "lemmaVi": "các văn phòng và ngân hàng"
                            },
                            {
                                "en": "closed",
                                "vi": "đóng cửa",
                                "hintForm": "closed",
                                "lemma": "closed",
                                "hintVi": "đóng cửa",
                                "lemmaVi": "đóng cửa"
                            },
                            {
                                "en": "National Day",
                                "vi": "ngày Quốc Khánh",
                                "hintForm": "National Day",
                                "lemma": "national day",
                                "hintVi": "ngày Quốc Khánh",
                                "lemmaVi": "ngày Quốc Khánh"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Most offices and banks stay closed on National Day." }
                        ],
                        keywords: ["most", "offices", "banks", "closed", "on", "national", "day"],
                        aiExplanation: {
                            "context_summary": "Thông tin cực kỳ hữu ích khi bạn nhắc khách hàng quốc tế hoặc du khách lưu ý lịch nghỉ lễ.",
                            "grammar_points": [
                                "Phân biệt chuẩn: kỳ lễ nhiều ngày không có 'Day' dùng 'at / during' ('at Christmas', 'during Tet'), nhưng ngày lễ có chữ 'Day' LUÔN dùng 'on' ('on National Day', 'on New Year's Day').",
                                "Nói chung 'hầu hết văn phòng' dùng 'Most offices' (không thêm 'of the')."
                            ],
                            "native_alternatives": [
                                { "en": "Almost all offices and banks are closed for National Day.", "note_vi": "'closed for [dịp lễ]' cũng rất hay xuất hiện trên thông báo." }
                            ],
                            "pro_tip": "Phát âm 'closed' là 1 âm tiết gọn với âm cuối /zd/: /kloʊzd/."
                        }
                    },
                    {
                        id: "st6_01_09",
                        context: "Tình huống 9/15 • Thông báo lịch hẹn khám cá nhân với đồng nghiệp",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Kết hợp cả hai giới từ 'at + giờ' và 'on + thứ' trong một câu thông báo lịch hẹn.",
                        vi: "Mình có một lịch hẹn nha sĩ lúc ba giờ vào thứ Ba.",
                        sampleCasual: "I have a dental appointment at three o'clock on Tuesday.",
                        sampleFormal: "I have a dental appointment at three o'clock on Tuesday.",
                        ipa: "/aɪ hæv ə ˈdentl əˈpɔɪntmənt æt θriː əˈklɒk ɒn ˈtuːzdeɪ/",
                        grammarHint: "Trật tự tự nhiên: đơn vị thời gian nhỏ đứng trước ('at three o'clock') rồi đến ngày ('on Tuesday').",
                        hints: [
                            {
                                "en": "dental appointment",
                                "vi": "lịch hẹn nha sĩ",
                                "hintForm": "dental appointment",
                                "lemma": "dental appointment",
                                "hintVi": "lịch hẹn nha sĩ",
                                "lemmaVi": "lịch hẹn nha sĩ"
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
                                "en": "Tuesday",
                                "vi": "thứ Ba",
                                "hintForm": "Tuesday",
                                "lemma": "Tuesday",
                                "hintVi": "thứ Ba",
                                "lemmaVi": "thứ Ba"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I have a dentist appointment at three o'clock on Tuesday." }
                        ],
                        keywords: ["have", "dental", "appointment", "three", "o'clock", "tuesday"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu chuẩn khi xin về sớm hoặc báo trước lịch hẹn cá nhân ở cơ quan.",
                            "grammar_points": [
                                "'appointment' dùng cho các lịch hẹn dịch vụ/chuyên môn (bác sĩ, nha sĩ, cắt tóc, phỏng vấn), khác với 'date' (hẹn hò) hay 'meeting' (cuộc họp).",
                                "Ghi nhớ cặp giới từ chuẩn: giờ dùng 'at' ('at three o'clock'), thứ dùng 'on' ('on Tuesday')."
                            ],
                            "native_alternatives": [
                                { "en": "I've got a dentist appointment Tuesday at 3 PM.", "note_vi": "Cách nói ngắn gọn, đời thường trong tiếng Anh-Mỹ." }
                            ],
                            "pro_tip": "Phát âm 'appointment' nhấn âm 2: /əˈpɔɪntmənt/."
                        }
                    },
                    {
                        id: "st6_01_10",
                        context: "Tình huống 10/15 • Báo khung giờ bận khi sắp lịch họp",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "negative",
                        explanation: "Dùng 'I'm not available on [thứ + buổi]' kèm nguyên nhân ngắn bằng 'because of + danh từ'.",
                        vi: "Chiều thứ Tư mình không rảnh vì có một buổi hội thảo.",
                        sampleCasual: "I'm not available on Wednesday afternoon because of a workshop.",
                        sampleFormal: "I am not available on Wednesday afternoon because of a workshop.",
                        ipa: "/aɪm nɒt əˈveɪləbl ɒn ˈwenzdeɪ ˌæftərˈnuːn bɪˈkɒz əv ə ˈwɜːrkʃɒp/",
                        grammarHint: "Dùng 'on Wednesday afternoon' (buổi đi kèm thứ dùng 'on') và 'because of + danh từ' ('because of a workshop').",
                        hints: [
                            {
                                "en": "available",
                                "vi": "rảnh rỗi, có mặt được",
                                "hintForm": "available",
                                "lemma": "available",
                                "hintVi": "rảnh rỗi, có mặt được",
                                "lemmaVi": "rảnh rỗi, có mặt được"
                            },
                            {
                                "en": "Wednesday afternoon",
                                "vi": "chiều thứ Tư",
                                "hintForm": "Wednesday afternoon",
                                "lemma": "Wednesday afternoon",
                                "hintVi": "chiều thứ Tư",
                                "lemmaVi": "chiều thứ Tư"
                            },
                            {
                                "en": "workshop",
                                "vi": "buổi hội thảo",
                                "hintForm": "workshop",
                                "lemma": "workshop",
                                "hintVi": "buổi hội thảo",
                                "lemmaVi": "buổi hội thảo"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I'm not free on Wednesday afternoon because of a workshop." }
                        ],
                        keywords: ["not", "available", "wednesday", "afternoon", "because", "workshop"],
                        aiExplanation: {
                            "context_summary": "Câu từ chối khung giờ họp lịch sự và chuyên nghiệp hơn nhiều so với nói 'I'm busy'.",
                            "grammar_points": [
                                "Phân biệt: 'because + mệnh đề (S + V)', còn 'because of + cụm danh từ' ('because of a workshop').",
                                "Chữ 'd' đầu tiên trong 'Wednesday' hoàn toàn câm — đọc là /ˈwenzdeɪ/."
                            ],
                            "native_alternatives": [
                                { "en": "Wednesday afternoon doesn't work for me — I have a workshop then.", "note_vi": "Cách báo kẹt lịch cực kỳ tự nhiên trong nhóm làm việc." }
                            ],
                            "pro_tip": "Phát âm 'available' nhấn âm 2: /əˈveɪləbl/."
                        }
                    },
                    {
                        id: "st6_01_11",
                        context: "Tình huống 11/15 • Thông báo ngày nghỉ cố định của phòng khám",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "negative",
                        explanation: "Dùng Hiện tại đơn phủ định kèm 'on Sundays or public holidays' cho lịch hoạt động cố định.",
                        vi: "Phòng khám gần nhà mình không mở cửa vào các ngày Chủ Nhật hay ngày nghỉ lễ.",
                        sampleCasual: "Our local clinic doesn't open on Sundays or public holidays.",
                        sampleFormal: "Our local clinic does not open on Sundays or public holidays.",
                        ipa: "/ˈaʊər ˈloʊkl ˈklɪnɪk ˈdʌznt ˈoʊpən ɒn ˈsʌndeɪz ɔːr ˈpʌblɪk ˈhɒlədeɪz/",
                        grammarHint: "Dùng 'on Sundays' (thêm '-s' để chỉ mọi Chủ Nhật) nối với 'public holidays' bằng 'or' trong câu phủ định.",
                        hints: [
                            {
                                "en": "local clinic",
                                "vi": "phòng khám địa phương, gần nhà",
                                "hintForm": "local clinic",
                                "lemma": "local clinic",
                                "hintVi": "phòng khám địa phương, gần nhà",
                                "lemmaVi": "phòng khám địa phương, gần nhà"
                            },
                            {
                                "en": "Sundays",
                                "vi": "các ngày Chủ Nhật",
                                "hintForm": "Sundays",
                                "lemma": "Sunday",
                                "hintVi": "các ngày Chủ Nhật",
                                "lemmaVi": "ngày chủ nhật"
                            },
                            {
                                "en": "public holidays",
                                "vi": "các ngày nghỉ lễ",
                                "hintForm": "public holidays",
                                "lemma": "public holidays",
                                "hintVi": "các ngày nghỉ lễ",
                                "lemmaVi": "các ngày nghỉ lễ"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Our local clinic is closed on Sundays and public holidays." }
                        ],
                        keywords: ["local", "clinic", "doesn't", "open", "sundays", "public", "holidays"],
                        aiExplanation: {
                            "context_summary": "Câu thông tin thiết thực khi trao đổi về giờ làm việc của phòng khám, bưu điện hay cơ quan hành chính.",
                            "grammar_points": [
                                "Trong câu phủ định liệt kê hai điều không xảy ra, dùng 'or' ('on Sundays or public holidays').",
                                "Thêm '-s' vào thứ ('on Sundays', 'on Mondays') mang nghĩa lặp lại vào mọi ngày đó trong tuần."
                            ],
                            "native_alternatives": [
                                { "en": "Our neighborhood clinic is closed on Sundays and national holidays.", "note_vi": "'neighborhood clinic' rất tự nhiên trong tiếng Anh-Mỹ." }
                            ],
                            "pro_tip": "Cả 'public holiday' (phổ biến toàn cầu) và 'national holiday' đều chỉ ngày nghỉ lễ chính thức."
                        }
                    },
                    {
                        id: "st6_01_12",
                        context: "Tình huống 12/15 • Hỏi xác nhận ngày tổ chức tiệc nhóm",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng khung câu hỏi gọn 'What date is + sự kiện + thời gian?' để hỏi ngày tổ chức.",
                        vi: "Bữa tiệc tối của nhóm mình vào tháng tới diễn ra ngày nào vậy?",
                        sampleCasual: "What date is our team dinner next month?",
                        sampleFormal: "What date is our team dinner next month?",
                        ipa: "/wɒt deɪt ɪz ˈaʊər tiːm ˈdɪnər nekst mʌnθ/",
                        grammarHint: "Hỏi ngày dương lịch dùng 'What date is...' (khác 'What day is...' hỏi thứ mấy) và không dùng 'in' trước 'next month'.",
                        hints: [
                            {
                                "en": "date",
                                "vi": "ngày (dương lịch)",
                                "hintForm": "date",
                                "lemma": "date",
                                "hintVi": "ngày (dương lịch)",
                                "lemmaVi": "ngày (dương lịch)"
                            },
                            {
                                "en": "team dinner",
                                "vi": "bữa tiệc tối của nhóm",
                                "hintForm": "team dinner",
                                "lemma": "team dinner",
                                "hintVi": "bữa tiệc tối của nhóm",
                                "lemmaVi": "bữa tiệc tối của nhóm"
                            },
                            {
                                "en": "next month",
                                "vi": "tháng tới",
                                "hintForm": "next month",
                                "lemma": "next month",
                                "hintVi": "tháng tới",
                                "lemmaVi": "tháng tới"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "When is our team dinner next month?" }
                        ],
                        keywords: ["what", "date", "team", "dinner", "next", "month"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi ngắn gọn, rõ ý khi bạn cần ghi chú chính xác ngày sự kiện vào lịch cá nhân.",
                            "grammar_points": [
                                "Phân biệt chuẩn: 'What day...?' hỏi thứ trong tuần (Monday, Tuesday...), còn 'What date...?' hỏi ngày trong tháng (March 15th).",
                                "Không đặt giới từ trước 'next month / next week / last year'."
                            ],
                            "native_alternatives": [
                                { "en": "Which date did we set for our team dinner next month?", "note_vi": "Hỏi khi nhóm đã từng bàn và chốt ngày trước đó." }
                            ],
                            "pro_tip": "Khi trả lời câu hỏi 'What date...?', dùng 'It's on + tháng + ngày' (vd: 'It's on May twelfth')."
                        }
                    },
                    {
                        id: "st6_01_13",
                        context: "Tình huống 13/15 • Hỏi giờ tàu khởi hành tại nhà ga",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng Hiện tại đơn với 'What time does + phương tiện + leave?' cho lịch trình tàu xe cố định.",
                        vi: "Chuyến tàu tiếp theo đi Đà Nẵng rời ga lúc mấy giờ?",
                        sampleCasual: "What time does the next train to Da Nang leave?",
                        sampleFormal: "What time does the next train to Da Nang depart?",
                        ipa: "/wɒt taɪm dʌz ðə nekst treɪn tə dɑː næŋ liːv/",
                        grammarHint: "Dùng Hiện tại đơn cho thời gian biểu tàu xe: 'What time does the next train to Da Nang leave?'.",
                        hints: [
                            {
                                "en": "next train",
                                "vi": "chuyến tàu tiếp theo",
                                "hintForm": "next train",
                                "lemma": "next train",
                                "hintVi": "chuyến tàu tiếp theo",
                                "lemmaVi": "chuyến tàu tiếp theo"
                            },
                            {
                                "en": "leave",
                                "vi": "rời đi, khởi hành",
                                "hintForm": "leave",
                                "lemma": "leave",
                                "hintVi": "rời đi, khởi hành",
                                "lemmaVi": "rời đi, khởi hành"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "What time does the next train to Da Nang depart?" }
                        ],
                        keywords: ["what", "time", "does", "next", "train", "leave"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi sinh tồn ở nhà ga, bến xe hoặc sân bay khi kiểm tra lịch chạy chuyến kế tiếp.",
                            "grammar_points": [
                                "Với lịch trình cố định của tàu, xe buýt, máy bay hay giờ chiếu phim, tiếng Anh dùng thì Hiện tại đơn dù nói về giờ sắp tới.",
                                "Hướng đi tới thành phố nào dùng giới từ 'to': 'the train to Da Nang', 'the flight to Tokyo'."
                            ],
                            "native_alternatives": [
                                { "en": "When does the next train to Da Nang head out?", "note_vi": "Cách hỏi thân mật kiểu Mỹ." }
                            ],
                            "pro_tip": "Phân biệt phát âm: 'leave' /liːv/ (rời đi — âm /iː/ dài) và 'live' /lɪv/ (sống — âm /ɪ/ ngắn)."
                        }
                    },
                    {
                        id: "st6_01_14",
                        context: "Tình huống 14/15 • Hỏi chốt khung giờ hẹn với đối tác hoặc khách hàng",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng mẫu câu chốt lịch chuẩn bản xứ 'Does [thời gian] work for you?'.",
                        vi: "Mười giờ sáng thứ Năm có tiện cho bạn không?",
                        sampleCasual: "Does ten o'clock on Thursday morning work for you?",
                        sampleFormal: "Does ten o'clock on Thursday morning work for you?",
                        ipa: "/dʌz ten əˈklɒk ɒn ˈθɜːrzdeɪ ˈmɔːrnɪŋ wɜːrk fər juː/",
                        grammarHint: "Dùng cụm công sở cực hay 'Does [khung giờ] work for you?' (có phù hợp lịch với bạn không); chủ ngữ thời gian chia trợ động từ 'Does'.",
                        hints: [
                            {
                                "en": "ten o'clock",
                                "vi": "mười giờ đúng",
                                "hintForm": "ten o'clock",
                                "lemma": "ten o'clock",
                                "hintVi": "mười giờ đúng",
                                "lemmaVi": "mười giờ đúng"
                            },
                            {
                                "en": "Thursday morning",
                                "vi": "sáng thứ Năm",
                                "hintForm": "Thursday morning",
                                "lemma": "Thursday morning",
                                "hintVi": "sáng thứ Năm",
                                "lemmaVi": "sáng thứ Năm"
                            },
                            {
                                "en": "work for you",
                                "vi": "tiện / phù hợp với bạn",
                                "hintForm": "work for you",
                                "lemma": "work for you",
                                "hintVi": "tiện / phù hợp với bạn",
                                "lemmaVi": "tiện / phù hợp với bạn"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Is ten o'clock on Thursday morning good for you?" }
                        ],
                        keywords: ["does", "ten", "o'clock", "thursday", "morning", "work"],
                        aiExplanation: {
                            "context_summary": "Một trong những câu chốt lịch tự nhiên và chuyên nghiệp nhất trong giao tiếp tiếng Anh hằng ngày lẫn công sở.",
                            "grammar_points": [
                                "Ở đây 'work for someone' KHÔNG mang nghĩa 'làm việc cho ai', mà có nghĩa là 'phù hợp / tiện lịch với ai đó'.",
                                "Trả lời nhanh khi đồng ý: 'Yes, that works for me!' hoặc 'Ten o'clock works great!'."
                            ],
                            "native_alternatives": [
                                { "en": "Would Thursday at 10 AM suit you?", "note_vi": "'suit you' rất lịch sự, hay dùng trong tiếng Anh-Anh." }
                            ],
                            "pro_tip": "Dùng thử cụm 'That works for me!' mỗi khi ai đó đề xuất lịch hẹn — bạn sẽ nghe giống người bản xứ ngay lập tức."
                        }
                    },
                    {
                        id: "st6_01_15",
                        context: "Tình huống 15/15 • Xác nhận giờ có mặt trước buổi phỏng vấn xin việc",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "interview",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'What time should I arrive for... on [thứ]?' để xác nhận lịch phỏng vấn chu đáo.",
                        vi: "Thứ Hai này mình nên có mặt lúc mấy giờ cho buổi phỏng vấn?",
                        sampleCasual: "What time should I arrive for the interview on Monday?",
                        sampleFormal: "What time should I arrive for the interview on Monday?",
                        ipa: "/wɒt taɪm ʃʊd aɪ əˈraɪv fər ði ˈɪntərvjuː ɒn ˈmʌndeɪ/",
                        grammarHint: "Dùng 'What time should I arrive' + 'for the interview' (cho sự kiện dùng 'for') + 'on Monday?'.",
                        hints: [
                            {
                                "en": "arrive",
                                "vi": "đến, có mặt",
                                "hintForm": "arrive",
                                "lemma": "arrive",
                                "hintVi": "đến, có mặt",
                                "lemmaVi": "đến, có mặt"
                            },
                            {
                                "en": "interview",
                                "vi": "buổi phỏng vấn",
                                "hintForm": "interview",
                                "lemma": "interview",
                                "hintVi": "buổi phỏng vấn",
                                "lemmaVi": "buổi phỏng vấn"
                            },
                            {
                                "en": "Monday",
                                "vi": "thứ Hai",
                                "hintForm": "Monday",
                                "lemma": "Monday",
                                "hintVi": "thứ Hai",
                                "lemmaVi": "thứ Hai"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "What time should I be there for the interview on Monday?" }
                        ],
                        keywords: ["what", "time", "should", "arrive", "interview", "monday"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi ngắn gọn, chỉn chu để xác nhận giờ đến sớm làm thủ tục trước buổi phỏng vấn.",
                            "grammar_points": [
                                "Đến vì một mục đích/sự kiện dùng 'arrive for + sự kiện' ('arrive for the interview', 'arrive for the meeting').",
                                "Ôn lại đảo ngữ 'What time should I + V nguyên mẫu?' từ Chặng 5."
                            ],
                            "native_alternatives": [
                                { "en": "What time would you like me to arrive for Monday's interview?", "note_vi": "Phiên bản lịch sự hơn khi nhắn email cho bộ phận nhân sự." }
                            ],
                            "pro_tip": "Đọc 'the' trước 'interview' là /ði/: /ði ˈɪntərvjuː/."
                        }
                    }
                ]
            },
            // =========================================================================
            // TRẠM 2: KẾ HOẠCH & DỰ ĐỊNH CÁ NHÂN (BE GOING TO + V)
            // =========================================================================
            {
                id: "struct_be_going_to_plans_predictions",
                number: 32,
                stageId: "stage_6",
                stage: "Chặng 6: Kế hoạch, Dự định & Tương lai",
                orderInStage: 2,
                level: "A2",
                topics: ["daily", "office", "food_shop", "travel", "interview"],
                title: "Kế hoạch & Dự định cá nhân (Be going to + V)",
                shortName: "Kế hoạch & Dự định (Be going to)",
                formula: "(+) S + am/is/are + going to + V  |  (-) S + am not/isn't/aren't + going to + V  |  (?) (Wh-) + Am/Is/Are + S + going to + V?",
                description: "Dùng để nói về kế hoạch, dự định đã suy nghĩ từ trước và đưa ra dự đoán có dấu hiệu rõ ràng ngay ở hiện tại.",
                tips: [
                    "Đừng bao giờ quên động từ To be ('am / is / are') trước 'going to': nói 'I'm going to buy...', không nói 'I going to buy...'.",
                    "Ngoài kế hoạch đã định sẵn, 'be going to' còn dùng để dự đoán điều sắp xảy ra khi có bằng chứng trước mắt ('Look at those dark clouds, it's going to rain').",
                    "Trong văn nói nhanh, người bản xứ thường đọc lướt 'going to' thành 'gonna' (/ˈɡɒnə/), nhưng khi viết bài hoặc giao tiếp lịch sự vẫn viết đủ 'going to'."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st6_02_01",
                        context: "Tình huống 1/15 • Chia sẻ kế hoạch rèn luyện thể thao mới",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "daily",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Dùng 'I'm going to + V nguyên mẫu' để nói về một dự định cá nhân đã lên kế hoạch trước.",
                        vi: "Mình dự định sẽ bắt đầu học bơi vào tháng tới.",
                        sampleCasual: "I'm going to start learning to swim next month.",
                        sampleFormal: "I am going to start learning to swim next month.",
                        ipa: "/aɪm ˈɡoʊɪŋ tə stɑːrt ˈlɜːrnɪŋ tə swɪm nekst mʌnθ/",
                        grammarHint: "Dùng 'I'm going to start' + 'learning to swim' + 'next month' (không thêm 'in' trước 'next month').",
                        hints: [
                            {
                                "en": "start learning",
                                "vi": "bắt đầu học",
                                "hintForm": "start learning",
                                "lemma": "start learning",
                                "hintVi": "bắt đầu học",
                                "lemmaVi": "bắt đầu học"
                            },
                            {
                                "en": "swim",
                                "vi": "bơi",
                                "hintForm": "swim",
                                "lemma": "swim",
                                "hintVi": "bơi",
                                "lemmaVi": "bơi"
                            },
                            {
                                "en": "next month",
                                "vi": "tháng tới",
                                "hintForm": "next month",
                                "lemma": "next month",
                                "hintVi": "tháng tới",
                                "lemmaVi": "tháng tới"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I'm going to start taking swimming lessons next month." }
                        ],
                        keywords: ["going", "to", "start", "learning", "swim", "next", "month"],
                        aiExplanation: {
                            "context_summary": "Câu chia sẻ kế hoạch học kỹ năng mới tự nhiên khi trò chuyện cùng bạn bè.",
                            "grammar_points": [
                                "'be going to + V nguyên mẫu' dùng cho kế hoạch đã có ý định từ trước lúc nói.",
                                "Sau 'learn' có thể dùng 'to + V': 'learn to swim' (học bơi)."
                            ],
                            "native_alternatives": [
                                { "en": "I'm going to pick up swimming next month.", "note_vi": "'pick up + kỹ năng' = bắt đầu học một kỹ năng hay môn thể thao mới." }
                            ],
                            "pro_tip": "Không bao giờ đặt giới từ 'in/on/at' trước 'next month', 'next week', 'next year'."
                        }
                    },
                    {
                        id: "st6_02_02",
                        context: "Tình huống 2/15 • Kể kế hoạch sửa sang nhà cửa cuối tuần",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "daily",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Dùng 'We're going to + V' cho kế hoạch gia đình đã bàn bạc trước cho dịp cuối tuần.",
                        vi: "Cuối tuần này chúng mình định sơn lại phòng khách.",
                        sampleCasual: "We're going to repaint the living room this weekend.",
                        sampleFormal: "We are going to repaint the living room this weekend.",
                        ipa: "/wɪr ˈɡoʊɪŋ tə ˌriːˈpeɪnt ðə ˈlɪvɪŋ ruːm ðɪs ˈwiːkend/",
                        grammarHint: "Chủ ngữ 'We' chia 'We're going to' + 'repaint the living room' + 'this weekend'.",
                        hints: [
                            {
                                "en": "repaint",
                                "vi": "sơn lại",
                                "hintForm": "repaint",
                                "lemma": "repaint",
                                "hintVi": "sơn lại",
                                "lemmaVi": "sơn lại"
                            },
                            {
                                "en": "living room",
                                "vi": "phòng khách",
                                "hintForm": "living room",
                                "lemma": "living room",
                                "hintVi": "phòng khách",
                                "lemmaVi": "phòng khách"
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
                            { label: "Tự nhiên khác", en: "We're going to paint the living room again this weekend." }
                        ],
                        keywords: ["going", "to", "repaint", "living", "room", "weekend"],
                        aiExplanation: {
                            "context_summary": "Câu kể kế hoạch cuối tuần rất đời thường khi đồng nghiệp hỏi bạn dự định làm gì.",
                            "grammar_points": [
                                "Tiền tố 're-' gắn trước động từ mang nghĩa 'làm lại': 'repaint' (sơn lại), 'redecorate' (trang trí lại).",
                                "'the living room' dùng mạo từ 'the' vì nói đến phòng khách cụ thể của nhà mình."
                            ],
                            "native_alternatives": [
                                { "en": "We're going to give the living room a fresh coat of paint this weekend.", "note_vi": "Cách nói cực kỳ sinh động của người bản xứ." }
                            ],
                            "pro_tip": "Nhớ rút gọn tự nhiên trong văn nói: 'We are' → 'We're' (/wɪr/)."
                        }
                    },
                    {
                        id: "st6_02_03",
                        context: "Tình huống 3/15 • Thông báo kế hoạch ra mắt sản phẩm của công ty",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "office",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Dùng 'Our company is going to launch...' cho dự án đã lên lộ trình rõ ràng.",
                        vi: "Công ty mình sắp ra mắt một trang web mới vào mùa thu này.",
                        sampleCasual: "Our company is going to launch a new website this autumn.",
                        sampleFormal: "Our company is going to launch a new website this autumn.",
                        ipa: "/ˈaʊər ˈkʌmpəni ɪz ˈɡoʊɪŋ tə lɔːntʃ ə nuː ˈwebsaɪt ðɪs ˈɔːtəm/",
                        grammarHint: "Chủ ngữ số ít 'Our company' chia 'is going to' + động từ công sở 'launch' (ra mắt) + 'this autumn'.",
                        hints: [
                            {
                                "en": "launch",
                                "vi": "ra mắt, tung ra",
                                "hintForm": "launch",
                                "lemma": "launch",
                                "hintVi": "ra mắt, tung ra",
                                "lemmaVi": "ra mắt, tung ra"
                            },
                            {
                                "en": "new website",
                                "vi": "trang web mới",
                                "hintForm": "new website",
                                "lemma": "new website",
                                "hintVi": "trang web mới",
                                "lemmaVi": "trang web mới"
                            },
                            {
                                "en": "this autumn",
                                "vi": "mùa thu này",
                                "hintForm": "this autumn",
                                "lemma": "this autumn",
                                "hintVi": "mùa thu này",
                                "lemmaVi": "mùa thu này"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Our company is going to launch a new website this fall." }
                        ],
                        keywords: ["company", "going", "to", "launch", "new", "website", "autumn"],
                        aiExplanation: {
                            "context_summary": "Câu thông báo kế hoạch kinh doanh gọn gàng và chuyên nghiệp ở nơi làm việc.",
                            "grammar_points": [
                                "Động từ 'launch' là từ chuẩn công sở để nói về việc ra mắt sản phẩm, ứng dụng, trang web hoặc chiến dịch mới.",
                                "Mùa thu có thể gọi là 'autumn' (phổ biến toàn cầu) hoặc 'fall' (thông dụng ở Mỹ)."
                            ],
                            "native_alternatives": [
                                { "en": "Our company is going to roll out a new website this fall.", "note_vi": "'roll out' = triển khai ra mắt theo lộ trình, rất hay dùng trong ngành công nghệ." }
                            ],
                            "pro_tip": "Chữ 'n' cuối trong 'autumn' hoàn toàn CÂM — đọc là /ˈɔːtəm/."
                        }
                    },
                    {
                        id: "st6_02_04",
                        context: "Tình huống 4/15 • Kể kế hoạch du lịch mùa hè của bạn bè",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "travel",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Chia ngôi thứ ba số ít 'She's going to travel to...' cho kế hoạch du lịch sắp tới.",
                        vi: "Mùa hè này cô ấy định đi du lịch Phú Quốc cùng gia đình.",
                        sampleCasual: "She's going to travel to Phu Quoc with her family this summer.",
                        sampleFormal: "She is going to travel to Phu Quoc with her family this summer.",
                        ipa: "/ʃiːz ˈɡoʊɪŋ tə ˈtrævl tə fuː kwɒk wɪð hɜːr ˈfæməli ðɪs ˈsʌmər/",
                        grammarHint: "Dùng 'She's going to travel to' + địa điểm + 'with her family this summer'.",
                        hints: [
                            {
                                "en": "travel",
                                "vi": "đi du lịch",
                                "hintForm": "travel",
                                "lemma": "travel",
                                "hintVi": "đi du lịch",
                                "lemmaVi": "đi du lịch"
                            },
                            {
                                "en": "family",
                                "vi": "gia đình",
                                "hintForm": "family",
                                "lemma": "family",
                                "hintVi": "gia đình",
                                "lemmaVi": "gia đình"
                            },
                            {
                                "en": "this summer",
                                "vi": "mùa hè này",
                                "hintForm": "this summer",
                                "lemma": "this summer",
                                "hintVi": "mùa hè này",
                                "lemmaVi": "mùa hè này"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "She's going to take a trip to Phu Quoc with her family this summer." }
                        ],
                        keywords: ["going", "to", "travel", "phu", "quoc", "family", "summer"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu chuẩn để chia sẻ kế hoạch du lịch hè của người thân hay đồng nghiệp.",
                            "grammar_points": [
                                "Động từ 'travel' đi kèm điểm đến luôn có giới từ 'to': 'travel to Phu Quoc', 'travel to Japan'.",
                                "Đặt mốc thời gian 'this summer' ở cuối câu giúp câu mạch lạc, đúng trật tự tiếng Anh."
                            ],
                            "native_alternatives": [
                                { "en": "She's going to head to Phu Quoc for a family vacation this summer.", "note_vi": "'head to' = đi tới, rất tự nhiên trong văn nói." }
                            ],
                            "pro_tip": "Phát âm 'travel' nhấn âm 1: /ˈtrævl/ (âm /æ/ mở miệng rõ)."
                        }
                    },
                    {
                        id: "st6_02_05",
                        context: "Tình huống 5/15 • Nói về dự định mua sắm đồ gia dụng",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "food_shop",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Dùng 'I'm going to buy...' để diễn tả món đồ bạn đã quyết định sẽ mua.",
                        vi: "Mình định mua một chiếc máy pha cà phê mới cho căn bếp.",
                        sampleCasual: "I'm going to buy a new coffee maker for my kitchen.",
                        sampleFormal: "I am going to buy a new coffee maker for my kitchen.",
                        ipa: "/aɪm ˈɡoʊɪŋ tə baɪ ə nuː ˈkɒfi ˈmeɪkər fər maɪ ˈkɪtʃɪn/",
                        grammarHint: "Dùng 'I'm going to buy' + 'a new coffee maker' + 'for my kitchen'.",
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
                                "en": "coffee maker",
                                "vi": "máy pha cà phê",
                                "hintForm": "coffee maker",
                                "lemma": "coffee maker",
                                "hintVi": "máy pha cà phê",
                                "lemmaVi": "máy pha cà phê"
                            },
                            {
                                "en": "kitchen",
                                "vi": "căn bếp",
                                "hintForm": "kitchen",
                                "lemma": "kitchen",
                                "hintVi": "căn bếp",
                                "lemmaVi": "căn bếp"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I'm going to buy a new coffee machine for my kitchen." }
                        ],
                        keywords: ["going", "to", "buy", "coffee", "maker", "kitchen"],
                        aiExplanation: {
                            "context_summary": "Câu giao tiếp mua sắm đời thường khi nói về món đồ gia dụng bạn đang nhắm mua.",
                            "grammar_points": [
                                "'coffee maker' (Mỹ) và 'coffee machine' (Anh/quốc tế) đều chỉ máy pha cà phê.",
                                "Danh từ đếm được số ít 'coffee maker' cần có mạo từ 'a' phía trước."
                            ],
                            "native_alternatives": [
                                { "en": "I'm going to get a new coffee maker for the kitchen.", "note_vi": "Trong văn nói, 'get' thường xuyên được dùng thay cho 'buy'." }
                            ],
                            "pro_tip": "Phân biệt phát âm: 'kitchen' /ˈkɪtʃɪn/ (nhà bếp) và 'chicken' /ˈtʃɪkɪn/ (thịt gà) — hai từ rất hay bị đọc lẫn âm đầu."
                        }
                    },
                    {
                        id: "st6_02_06",
                        context: "Tình huống 6/15 • Dự đoán thời tiết qua dấu hiệu trước mắt",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "travel",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Dùng 'it's going to + V' để dự đoán sự việc sắp xảy ra dựa trên dấu hiệu thấy ngay trước mắt.",
                        vi: "Nhìn những đám mây đen kìa, trời sắp mưa to rồi đấy.",
                        sampleCasual: "Look at those dark clouds, it's going to rain heavily.",
                        sampleFormal: "Look at those dark clouds; it is going to rain heavily.",
                        ipa: "/lʊk æt ðoʊz dɑːrk klaʊdz ɪts ˈɡoʊɪŋ tə reɪn ˈhevɪli/",
                        grammarHint: "Dự đoán có bằng chứng trước mắt dùng 'it's going to rain heavily' (trạng từ 'heavily' bổ nghĩa cho 'rain').",
                        hints: [
                            {
                                "en": "dark clouds",
                                "vi": "những đám mây đen",
                                "hintForm": "dark clouds",
                                "lemma": "dark clouds",
                                "hintVi": "những đám mây đen",
                                "lemmaVi": "những đám mây đen"
                            },
                            {
                                "en": "rain heavily",
                                "vi": "mưa to",
                                "hintForm": "rain heavily",
                                "lemma": "rain heavily",
                                "hintVi": "mưa to",
                                "lemmaVi": "mưa to"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Look at those dark clouds, it's going to rain hard." }
                        ],
                        keywords: ["look", "dark", "clouds", "going", "to", "rain", "heavily"],
                        aiExplanation: {
                            "context_summary": "Ví dụ kinh điển nhất cho cách dùng thứ hai của 'be going to': dự đoán dựa trên bằng chứng hiện tại.",
                            "grammar_points": [
                                "Khi nhìn thấy mây đen kéo tới ngay trước mắt, dùng 'it's going to rain' (tự nhiên và chắc chắn hơn 'it will rain').",
                                "Cụm kết hợp chuẩn cho 'mưa to': 'rain heavily' hoặc 'rain hard' (không dùng 'rain big')."
                            ],
                            "native_alternatives": [
                                { "en": "Look at those dark clouds — it's about to pour.", "note_vi": "'pour' = mưa như trút nước; 'be about to' = sắp sửa xảy ra ngay tức khắc." }
                            ],
                            "pro_tip": "Nhớ luôn đi kèm giới từ 'at' sau 'Look' khi chỉ vào vật gì: 'Look at those dark clouds'."
                        }
                    },
                    {
                        id: "st6_02_07",
                        context: "Tình huống 7/15 • Lo lắng lỡ tàu vì kẹt xe trên đường ra ga",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "daily",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Dùng 'we're going to miss...' để dự đoán hậu quả rõ ràng từ tình huống hiện tại.",
                        vi: "Đường đông quá, chúng mình sắp bị lỡ chuyến tàu mất rồi.",
                        sampleCasual: "The traffic is terrible, so we're going to miss our train.",
                        sampleFormal: "The traffic is terrible, so we are going to miss our train.",
                        ipa: "/ðə ˈtræfɪk ɪz ˈterəbl soʊ wɪr ˈɡoʊɪŋ tə mɪs ˈaʊər treɪn/",
                        grammarHint: "'traffic' là danh từ không đếm được nên chia 'is terrible' + ', so we're going to miss our train'.",
                        hints: [
                            {
                                "en": "traffic",
                                "vi": "giao thông, tình trạng đường xá",
                                "hintForm": "traffic",
                                "lemma": "traffic",
                                "hintVi": "giao thông, tình trạng đường xá",
                                "lemmaVi": "giao thông, tình trạng đường xá"
                            },
                            {
                                "en": "terrible",
                                "vi": "tệ, kẹt cứng",
                                "hintForm": "terrible",
                                "lemma": "terrible",
                                "hintVi": "tệ, kẹt cứng",
                                "lemmaVi": "tệ, kẹt cứng"
                            },
                            {
                                "en": "miss our train",
                                "vi": "lỡ chuyến tàu",
                                "hintForm": "miss our train",
                                "lemma": "miss our train",
                                "hintVi": "lỡ chuyến tàu",
                                "lemmaVi": "lỡ chuyến tàu"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "The traffic is bad, so we're going to miss our train." }
                        ],
                        keywords: ["traffic", "terrible", "going", "to", "miss", "train"],
                        aiExplanation: {
                            "context_summary": "Câu nói thực tế khi ngồi trên taxi gặp tắc đường và thấy rõ nguy cơ trễ giờ tàu xe.",
                            "grammar_points": [
                                "'traffic' là danh từ không đếm được -> luôn đi với động từ số ít 'is' (không bao giờ thêm '-s').",
                                "Động từ 'miss' dùng chuẩn cho việc lỡ tàu xe, máy bay, cuộc họp ('miss the train / flight / bus')."
                            ],
                            "native_alternatives": [
                                { "en": "Traffic is awful — we're going to miss our train at this rate.", "note_vi": "'at this rate' = cứ đà này thì, nghe cực kỳ tự nhiên." }
                            ],
                            "pro_tip": "Phát âm 'terrible' nhấn âm 1: /ˈterəbl/."
                        }
                    },
                    {
                        id: "st6_02_08",
                        context: "Tình huống 8/15 • Tự đặt kỷ luật ngủ sớm cho tối nay",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "daily",
                        tense: "future",
                        form: "negative",
                        explanation: "Dùng phủ định 'I'm not going to + V' để nói quyết tâm không làm một việc gì đó.",
                        vi: "Tối nay mình sẽ không thức khuya vì mình cần nghỉ ngơi.",
                        sampleCasual: "I'm not going to stay up late tonight because I need some rest.",
                        sampleFormal: "I am not going to stay up late tonight because I need some rest.",
                        ipa: "/aɪm nɒt ˈɡoʊɪŋ tə steɪ ʌp leɪt təˈnaɪt bɪˈkɒz aɪ niːd sʌm rest/",
                        grammarHint: "Phủ định ngôi 'I' là 'I'm not going to' + cụm động từ 'stay up late' (thức khuya) + 'need some rest'.",
                        hints: [
                            {
                                "en": "stay up late",
                                "vi": "thức khuya",
                                "hintForm": "stay up late",
                                "lemma": "stay up late",
                                "hintVi": "thức khuya",
                                "lemmaVi": "thức khuya"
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
                                "en": "need some rest",
                                "vi": "cần nghỉ ngơi",
                                "hintForm": "need some rest",
                                "lemma": "need some rest",
                                "hintVi": "cần nghỉ ngơi",
                                "lemmaVi": "cần nghỉ ngơi"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I'm not going to stay up late tonight because I need to rest." }
                        ],
                        keywords: ["not", "going", "to", "stay", "late", "tonight", "rest"],
                        aiExplanation: {
                            "context_summary": "Câu giao tiếp hằng ngày rất hay dùng khi bạn tự nhắc mình nghỉ sớm để hồi sức.",
                            "grammar_points": [
                                "Phủ định của 'I'm going to' chỉ cần thêm 'not' sau 'I'm': 'I'm not going to...'.",
                                "Cụm cố định: 'stay up late' (thức khuya) và 'get / need some rest' (nghỉ ngơi một chút)."
                            ],
                            "native_alternatives": [
                                { "en": "I'm definitely not staying up late tonight — I really need to recharge.", "note_vi": "'recharge' = nạp lại năng lượng, rất hay dùng trong văn nói." }
                            ],
                            "pro_tip": "Lưu ý: 'rest' vừa là danh từ không đếm được ('some rest'), vừa là động từ ('need to rest')."
                        }
                    },
                    {
                        id: "st6_02_09",
                        context: "Tình huống 9/15 • Nhận xét sau trải nghiệm ăn uống không hài lòng",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "food_shop",
                        tense: "future",
                        form: "negative",
                        explanation: "Dùng 'They aren't going to + V' để nói về quyết định sẽ không quay lại một địa điểm.",
                        vi: "Họ sẽ không ăn ở đó nữa vì dịch vụ chậm quá.",
                        sampleCasual: "They aren't going to eat there again because the service is slow.",
                        sampleFormal: "They are not going to eat there again because the service is slow.",
                        ipa: "/ðeɪ ɑːrnt ˈɡoʊɪŋ tuː iːt ðer əˈɡen bɪˈkɒz ðə ˈsɜːrvɪs ɪz sloʊ/",
                        grammarHint: "Chủ ngữ 'They' dùng 'aren't going to' + 'eat there again' (không thêm 'at' trước 'there') + 'the service is slow'.",
                        hints: [
                            {
                                "en": "eat there again",
                                "vi": "ăn ở đó nữa",
                                "hintForm": "eat there again",
                                "lemma": "eat there again",
                                "hintVi": "ăn ở đó nữa",
                                "lemmaVi": "ăn ở đó nữa"
                            },
                            {
                                "en": "service",
                                "vi": "dịch vụ",
                                "hintForm": "service",
                                "lemma": "service",
                                "hintVi": "dịch vụ",
                                "lemmaVi": "dịch vụ"
                            },
                            {
                                "en": "slow",
                                "vi": "chậm chạp",
                                "hintForm": "slow",
                                "lemma": "slow",
                                "hintVi": "chậm chạp",
                                "lemmaVi": "chậm chạp"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "They're not going to eat there again because the service is slow." }
                        ],
                        keywords: ["aren't", "going", "to", "eat", "there", "again", "service", "slow"],
                        aiExplanation: {
                            "context_summary": "Câu đánh giá quán ăn tự nhiên khi nhắc đến trải nghiệm phục vụ kém.",
                            "grammar_points": [
                                "Phủ định của 'They are' có hai dạng rút gọn đều chuẩn: 'They aren't going to' hoặc 'They're not going to'.",
                                "'there' không đi với giới từ 'at/in': nói 'eat there', không nói 'eat at there'."
                            ],
                            "native_alternatives": [
                                { "en": "They're not going back to that place — the service took forever.", "note_vi": "'take forever' = lâu kinh khủng, cụm cảm thán cực kỳ bản xứ." }
                            ],
                            "pro_tip": "Phát âm 'service' nhấn âm 1 với âm dài /ɜːr/: /ˈsɜːrvɪs/."
                        }
                    },
                    {
                        id: "st6_02_10",
                        context: "Tình huống 10/15 • Nói về định hướng công việc của đồng nghiệp",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "office",
                        tense: "future",
                        form: "negative",
                        explanation: "Dùng phủ định ngôi thứ ba số ít 'He isn't going to + V' để nói về dự định nghề nghiệp.",
                        vi: "Anh ấy sẽ không đổi việc trong năm nay vì anh ấy thích nhóm của mình.",
                        sampleCasual: "He isn't going to change jobs this year because he likes his team.",
                        sampleFormal: "He is not going to change jobs this year because he likes his team.",
                        ipa: "/hiː ˈɪznt ˈɡoʊɪŋ tə tʃeɪndʒ dʒɒbz ðɪs jɪr bɪˈkɒz hiː laɪks hɪz tiːm/",
                        grammarHint: "Dùng 'He isn't going to' + cụm tự nhiên 'change jobs' (để 'jobs' số nhiều) + 'this year'.",
                        hints: [
                            {
                                "en": "change jobs",
                                "vi": "đổi việc, chuyển việc",
                                "hintForm": "change jobs",
                                "lemma": "change jobs",
                                "hintVi": "đổi việc, chuyển việc",
                                "lemmaVi": "đổi việc, chuyển việc"
                            },
                            {
                                "en": "this year",
                                "vi": "năm nay",
                                "hintForm": "this year",
                                "lemma": "this year",
                                "hintVi": "năm nay",
                                "lemmaVi": "năm nay"
                            },
                            {
                                "en": "team",
                                "vi": "nhóm làm việc",
                                "hintForm": "team",
                                "lemma": "team",
                                "hintVi": "nhóm làm việc",
                                "lemmaVi": "nhóm làm việc"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "He's not going to change jobs this year because he likes his team." }
                        ],
                        keywords: ["isn't", "going", "to", "change", "jobs", "year", "likes", "team"],
                        aiExplanation: {
                            "context_summary": "Câu chuyện công sở quen thuộc khi chia sẻ dự định gắn bó hay chuyển việc trong năm.",
                            "grammar_points": [
                                "Trong tiếng Anh tự nhiên, 'đổi việc / nhảy việc' nói là 'change jobs' (số nhiều, vì chuyển từ việc cũ sang việc mới).",
                                "Không dùng giới từ 'in' trước 'this year'."
                            ],
                            "native_alternatives": [
                                { "en": "He's not planning to switch jobs this year because he loves his team.", "note_vi": "'switch jobs' là cách nói hiện đại đồng nghĩa với 'change jobs'." }
                            ],
                            "pro_tip": "Cả 'He isn't going to' và 'He's not going to' đều hoàn toàn đúng và tự nhiên."
                        }
                    },
                    {
                        id: "st6_02_11",
                        context: "Tình huống 11/15 • Bàn việc chuẩn bị hành lý gọn nhẹ trước chuyến đi",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "travel",
                        tense: "future",
                        form: "negative",
                        explanation: "Dùng 'We aren't going to pack...' kết hợp danh từ không đếm được 'luggage'.",
                        vi: "Chúng mình sẽ không mang hành lý nặng cho chuyến đi ngắn này.",
                        sampleCasual: "We aren't going to pack heavy luggage for this short trip.",
                        sampleFormal: "We are not going to pack heavy luggage for this short trip.",
                        ipa: "/wiː ɑːrnt ˈɡoʊɪŋ tə pæk ˈhevi ˈlʌɡɪdʒ fər ðɪs ʃɔːrt trɪp/",
                        grammarHint: "'luggage' là danh từ KHÔNG đếm được (không thêm '-s', không dùng 'a') đi sau động từ 'pack' (đóng gói hành lý).",
                        hints: [
                            {
                                "en": "pack",
                                "vi": "đóng gói, chuẩn bị đồ",
                                "hintForm": "pack",
                                "lemma": "pack",
                                "hintVi": "đóng gói, chuẩn bị đồ",
                                "lemmaVi": "đóng gói, chuẩn bị đồ"
                            },
                            {
                                "en": "heavy luggage",
                                "vi": "hành lý nặng",
                                "hintForm": "heavy luggage",
                                "lemma": "heavy luggage",
                                "hintVi": "hành lý nặng",
                                "lemmaVi": "hành lý nặng"
                            },
                            {
                                "en": "short trip",
                                "vi": "chuyến đi ngắn",
                                "hintForm": "short trip",
                                "lemma": "short trip",
                                "hintVi": "chuyến đi ngắn",
                                "lemmaVi": "chuyến đi ngắn"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "We're not going to pack heavy luggage for this short trip." }
                        ],
                        keywords: ["aren't", "going", "to", "pack", "heavy", "luggage", "short", "trip"],
                        aiExplanation: {
                            "context_summary": "Câu trao đổi thiết thực trước khi đi du lịch cuối tuần hoặc công tác ngắn ngày.",
                            "grammar_points": [
                                "'luggage' (và 'baggage') là danh từ không đếm được — tuyệt đối không viết 'luggages' hay 'a heavy luggage'.",
                                "Động từ 'pack' có nghĩa chuẩn là xếp đồ vào vali/ba lô cho chuyến đi."
                            ],
                            "native_alternatives": [
                                { "en": "We're going to travel light for this short trip.", "note_vi": "'travel light' = đi du lịch gọn nhẹ ít hành lý — cụm bản xứ cực hay." }
                            ],
                            "pro_tip": "Muốn đếm từng kiện hành lý, dùng 'a piece of luggage' hoặc 'two suitcases'."
                        }
                    },
                    {
                        id: "st6_02_12",
                        context: "Tình huống 12/15 • Hỏi thăm kế hoạch cuối tuần của bạn bè",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "daily",
                        tense: "future",
                        form: "question",
                        explanation: "Đặt câu hỏi Yes/No về dự định bằng cách đảo To be lên đầu câu: 'Are you going to + V?'.",
                        vi: "Cuối tuần này bạn có định đến thăm ông bà không?",
                        sampleCasual: "Are you going to visit your grandparents this weekend?",
                        sampleFormal: "Are you going to visit your grandparents this weekend?",
                        ipa: "/ɑːr juː ˈɡoʊɪŋ tə ˈvɪzɪt jʊr ˈɡrænperənts ðɪs ˈwiːkend/",
                        grammarHint: "Đảo 'Are' lên trước 'you': 'Are you going to visit' (không thêm 'to' sau 'visit') + 'your grandparents this weekend?'.",
                        hints: [
                            {
                                "en": "visit",
                                "vi": "đến thăm",
                                "hintForm": "visit",
                                "lemma": "visit",
                                "hintVi": "đến thăm",
                                "lemmaVi": "đến thăm"
                            },
                            {
                                "en": "grandparents",
                                "vi": "ông bà",
                                "hintForm": "grandparents",
                                "lemma": "grandparent",
                                "hintVi": "ông bà",
                                "lemmaVi": "ông bà"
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
                            { label: "Tự nhiên khác", en: "Are you going to go see your grandparents this weekend?" }
                        ],
                        keywords: ["are", "going", "to", "visit", "grandparents", "weekend"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi thăm nhẹ nhàng, gần gũi về lịch thăm gia đình cuối tuần.",
                            "grammar_points": [
                                "Động từ 'visit' đi thẳng với người hoặc nơi chốn ('visit your grandparents', 'visit Hanoi') — không nói 'visit to'.",
                                "Trả lời ngắn chuẩn: 'Yes, I am.' / 'No, I'm not.'."
                            ],
                            "native_alternatives": [
                                { "en": "Do you have plans to visit your grandparents this weekend?", "note_vi": "Cách hỏi tương đương rất tự nhiên." }
                            ],
                            "pro_tip": "Khi nói nhanh, chữ 'd' trong 'grandparents' thường được đọc lướt nhẹ: /ˈɡrænperənts/."
                        }
                    },
                    {
                        id: "st6_02_13",
                        context: "Tình huống 13/15 • Hỏi người nhà thực đơn bữa tối nay",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "food_shop",
                        tense: "future",
                        form: "question",
                        explanation: "Đặt câu hỏi Wh- với 'be going to': 'What are you going to + V?'.",
                        vi: "Tối nay bạn định nấu món gì cho bữa tối thế?",
                        sampleCasual: "What are you going to cook for dinner tonight?",
                        sampleFormal: "What are you going to cook for dinner tonight?",
                        ipa: "/wɒt ɑːr juː ˈɡoʊɪŋ tə kʊk fər ˈdɪnər təˈnaɪt/",
                        grammarHint: "Trật tự câu hỏi chuẩn: 'What + are + you + going to + cook' + 'for dinner tonight?'.",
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
                                "en": "for dinner",
                                "vi": "cho bữa tối",
                                "hintForm": "for dinner",
                                "lemma": "for dinner",
                                "hintVi": "cho bữa tối",
                                "lemmaVi": "cho bữa tối"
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
                            { label: "Tự nhiên khác", en: "What are you going to make for dinner tonight?" }
                        ],
                        keywords: ["what", "are", "going", "to", "cook", "dinner", "tonight"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi cửa miệng gần như ngày nào cũng dùng trong gia đình vào cuối buổi chiều.",
                            "grammar_points": [
                                "Trật tự câu hỏi Wh- với 'be going to': Wh- + am/is/are + S + going to + V nguyên mẫu?",
                                "Cụm chuẩn cho các bữa ăn: 'for breakfast / for lunch / for dinner' (không dùng mạo từ 'the')."
                            ],
                            "native_alternatives": [
                                { "en": "What are we having for dinner tonight?", "note_vi": "Cách hỏi cực kỳ thân mật trong gia đình: Tối nay nhà mình ăn gì thế?" }
                            ],
                            "pro_tip": "Người bản xứ rất hay dùng 'make for dinner' thay cho 'cook for dinner' trong văn nói hằng ngày."
                        }
                    },
                    {
                        id: "st6_02_14",
                        context: "Tình huống 14/15 • Hỏi lịch trình thuyết trình dự án với khách hàng",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "office",
                        tense: "future",
                        form: "question",
                        explanation: "Đặt câu hỏi 'When is [chủ ngữ số ít] going to + V?' để nắm rõ tiến độ công việc.",
                        vi: "Nhóm mình định trình bày ý tưởng mới với khách hàng khi nào?",
                        sampleCasual: "When is our team going to present the new idea to the client?",
                        sampleFormal: "When is our team going to present the new idea to the client?",
                        ipa: "/wen ɪz ˈaʊər tiːm ˈɡoʊɪŋ tə prɪˈzent ðə nuː aɪˈdiːə tə ðə ˈklaɪənt/",
                        grammarHint: "Chủ ngữ 'our team' chia số ít 'When is our team going to' + cấu trúc 'present [thứ gì] to [ai đó]'.",
                        hints: [
                            {
                                "en": "present",
                                "vi": "trình bày, thuyết trình",
                                "hintForm": "present",
                                "lemma": "present",
                                "hintVi": "trình bày, thuyết trình",
                                "lemmaVi": "trình bày, thuyết trình"
                            },
                            {
                                "en": "new idea",
                                "vi": "ý tưởng mới",
                                "hintForm": "new idea",
                                "lemma": "new idea",
                                "hintVi": "ý tưởng mới",
                                "lemmaVi": "ý tưởng mới"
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
                            { label: "Tự nhiên khác", en: "When are we going to present the new idea to the client?" }
                        ],
                        keywords: ["when", "is", "team", "going", "present", "idea", "client"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi công sở mạch lạc khi phối hợp cùng nhóm để chuẩn bị buổi thuyết trình cho khách hàng.",
                            "grammar_points": [
                                "Cấu trúc cố định: 'present [something] to [someone]' (trình bày điều gì trước ai đó).",
                                "Lưu ý trọng âm cực quan trọng: động từ 'present' (trình bày) nhấn ÂM 2 (/prɪˈzent/), khác với danh từ 'present' (món quà) nhấn âm 1 (/ˈpreznt/)."
                            ],
                            "native_alternatives": [
                                { "en": "When is our team going to pitch the new idea to the client?", "note_vi": "'pitch an idea' = trình bày thuyết phục ý tưởng, rất phổ biến trong kinh doanh." }
                            ],
                            "pro_tip": "Phát âm đúng trọng âm động từ 'present' (/prɪˈzent/) sẽ giúp bạn nghe chuyên nghiệp hẳn trong cuộc họp."
                        }
                    },
                    {
                        id: "st6_02_15",
                        context: "Tình huống 15/15 • Câu hỏi định hướng phát triển bản thân trong phỏng vấn",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "B1",
                        topic: "interview",
                        tense: "future",
                        form: "question",
                        explanation: "Dùng 'How are you going to + V...?' để hỏi về phương pháp và kế hoạch hành động cụ thể.",
                        vi: "Bạn dự định sẽ phát triển kỹ năng chuyên môn như thế nào trong năm tới?",
                        sampleCasual: "How are you going to develop your professional skills next year?",
                        sampleFormal: "How are you going to develop your professional skills next year?",
                        ipa: "/haʊ ɑːr juː ˈɡoʊɪŋ tə dɪˈveləp jʊr prəˈfeʃənl skɪlz nekst jɪr/",
                        grammarHint: "Dùng 'How are you going to develop' + 'your professional skills' + 'next year?'.",
                        hints: [
                            {
                                "en": "develop",
                                "vi": "phát triển, trau dồi",
                                "hintForm": "develop",
                                "lemma": "develop",
                                "hintVi": "phát triển, trau dồi",
                                "lemmaVi": "phát triển, trau dồi"
                            },
                            {
                                "en": "professional skills",
                                "vi": "kỹ năng chuyên môn",
                                "hintForm": "professional skills",
                                "lemma": "professional skills",
                                "hintVi": "kỹ năng chuyên môn",
                                "lemmaVi": "kỹ năng chuyên môn"
                            },
                            {
                                "en": "next year",
                                "vi": "năm tới",
                                "hintForm": "next year",
                                "lemma": "next year",
                                "hintVi": "năm tới",
                                "lemmaVi": "năm tới"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "How are you going to improve your professional skills next year?" }
                        ],
                        keywords: ["how", "are", "going", "develop", "professional", "skills", "year"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi rất hay gặp trong buổi phỏng vấn hoặc đánh giá định kỳ cuối năm với quản lý.",
                            "grammar_points": [
                                "'How are you going to...?' hỏi về kế hoạch hành động cụ thể ('bằng cách nào').",
                                "Kết hợp từ chuẩn: 'develop / improve your professional skills' (phát triển kỹ năng chuyên môn)."
                            ],
                            "native_alternatives": [
                                { "en": "What's your plan for growing your professional skills next year?", "note_vi": "Cách hỏi cởi mở, tự nhiên trong buổi trao đổi 1-1 với quản lý." }
                            ],
                            "pro_tip": "Phát âm 'develop' nhấn âm 2: /dɪˈveləp/ (không nhấn âm 1)."
                        }
                    }
                ]
            },
            // =========================================================================
            // TRẠM 3: LỊCH HẸN ĐÃ CHỐT CHO TƯƠNG LAI (PRESENT CONTINUOUS FOR FUTURE)
            // =========================================================================
            {
                id: "struct_present_continuous_future",
                number: 33,
                stageId: "stage_6",
                stage: "Chặng 6: Kế hoạch, Dự định & Tương lai",
                orderInStage: 3,
                level: "A2",
                topics: ["daily", "office", "food_shop", "travel", "interview"],
                title: "Lịch hẹn đã chốt cho tương lai (Present Continuous for Future)",
                shortName: "Lịch hẹn đã chốt (Present Continuous)",
                formula: "(+) S + am/is/are + V-ing + [thời gian tương lai]  |  (-) S + am not/isn't/aren't + V-ing  |  (?) (Wh-) + Am/Is/Are + S + V-ing?",
                description: "Dùng thì Hiện tại tiếp diễn kèm mốc thời gian tương lai để nói về các cuộc hẹn, chuyến bay, lịch họp hay sự kiện đã sắp xếp, đặt chỗ hoặc chốt chắc chắn từ trước.",
                tips: [
                    "Khác với 'be going to' (mới là dự định trong đầu), 'be + V-ing' dùng khi bạn đã CHỐT LỊCH với người khác, đã mua vé hoặc đã ghi vào thời gian biểu.",
                    "Luôn đi kèm mốc thời gian tương lai cụ thể ('tonight', 'tomorrow morning', 'this Friday', 'next week') để người nghe phân biệt ngay với hành động đang diễn ra lúc nói.",
                    "Với câu hỏi lịch trình cá nhân tự nhiên nhất của người bản xứ, hãy dùng 'What are you doing...?' thay vì hỏi cứng 'What will you do...?'."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st6_03_01",
                        context: "Tình huống 1/15 • Kể lịch hẹn tối nay với bạn bè",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "daily",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Dùng 'I'm having dinner with...' + 'tonight' cho cuộc hẹn ăn tối đã chốt sẵn.",
                        vi: "Tối nay mình sẽ đi ăn tối cùng một vài người bạn cũ.",
                        sampleCasual: "I'm having dinner with some old friends tonight.",
                        sampleFormal: "I am having dinner with some old friends tonight.",
                        ipa: "/aɪm ˈhævɪŋ ˈdɪnər wɪð sʌm oʊld frendz təˈnaɪt/",
                        grammarHint: "Dùng Hiện tại tiếp diễn 'I'm having dinner' (đã chốt hẹn) + 'with some old friends tonight'.",
                        hints: [
                            {
                                "en": "having dinner",
                                "vi": "đi ăn tối",
                                "hintForm": "having dinner",
                                "lemma": "having dinner",
                                "hintVi": "đi ăn tối",
                                "lemmaVi": "đi ăn tối"
                            },
                            {
                                "en": "old friends",
                                "vi": "những người bạn cũ",
                                "hintForm": "old friends",
                                "lemma": "old friends",
                                "hintVi": "những người bạn cũ",
                                "lemmaVi": "những người bạn cũ"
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
                            { label: "Tự nhiên khác", en: "I'm meeting some old friends for dinner tonight." }
                        ],
                        keywords: ["having", "dinner", "old", "friends", "tonight"],
                        aiExplanation: {
                            "context_summary": "Câu giao tiếp hằng ngày cực kỳ tự nhiên khi chia sẻ kế hoạch buổi tối đã hẹn trước.",
                            "grammar_points": [
                                "Bình thường 'have' mang nghĩa sở hữu không chia tiếp diễn, nhưng khi mang nghĩa ăn/uống ('have dinner / coffee / lunch') thì dùng 'having' hoàn toàn chuẩn.",
                                "Từ 'tonight' chốt rõ thời điểm tương lai gần cho thì Hiện tại tiếp diễn."
                            ],
                            "native_alternatives": [
                                { "en": "I'm catching up with some old friends over dinner tonight.", "note_vi": "'catch up with' = gặp gỡ ôn chuyện cũ, cực kỳ bản xứ." }
                            ],
                            "pro_tip": "Khi nói về cuộc hẹn đã ấn định với ai đó, dùng 'I'm having dinner...' nghe tự nhiên hơn hẳn 'I will have dinner...'."
                        }
                    },
                    {
                        id: "st6_03_02",
                        context: "Tình huống 2/15 • Báo lịch bay đã đặt vé cho người thân",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "travel",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Dùng 'We're flying to...' + 'tomorrow morning' cho chuyến bay đã đặt vé chắc chắn.",
                        vi: "Sáng mai chúng mình sẽ bay vào Thành phố Hồ Chí Minh.",
                        sampleCasual: "We're flying to Ho Chi Minh City tomorrow morning.",
                        sampleFormal: "We are flying to Ho Chi Minh City tomorrow morning.",
                        ipa: "/wɪr ˈflaɪɪŋ tə hoʊ tʃiː mɪn ˈsɪti təˈmɒroʊ ˈmɔːrnɪŋ/",
                        grammarHint: "Dùng 'We're flying to' (chuyến bay đã chốt vé) + 'tomorrow morning' (không dùng 'in' trước 'tomorrow morning').",
                        hints: [
                            {
                                "en": "flying",
                                "vi": "bay",
                                "hintForm": "flying",
                                "lemma": "fly",
                                "hintVi": "bay",
                                "lemmaVi": "bay, đi máy bay"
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
                            { label: "Tự nhiên khác", en: "We're taking a flight to Ho Chi Minh City tomorrow morning." }
                        ],
                        keywords: ["flying", "ho", "chi", "minh", "city", "tomorrow", "morning"],
                        aiExplanation: {
                            "context_summary": "Câu thông báo lịch di chuyển gọn gàng khi vé máy bay và giờ khởi hành đã chốt sẵn.",
                            "grammar_points": [
                                "Các động từ di chuyển như 'fly', 'leave', 'arrive', 'go' rất hay dùng Hiện tại tiếp diễn để báo lịch trình đã đặt vé.",
                                "Không đặt giới từ 'in' hay 'on' trước 'tomorrow morning'."
                            ],
                            "native_alternatives": [
                                { "en": "We're heading down to Ho Chi Minh City by plane tomorrow morning.", "note_vi": "'head down to' = đi vào phía Nam, rất tự nhiên trong văn nói." }
                            ],
                            "pro_tip": "Chú ý phát âm 'flying' có 2 âm tiết rõ ràng: /ˈflaɪɪŋ/."
                        }
                    },
                    {
                        id: "st6_03_03",
                        context: "Tình huống 3/15 • Báo lịch tiếp khách hàng của đồng nghiệp",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "office",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Dùng 'She's meeting...' kèm khung giờ và buổi cụ thể cho lịch hẹn công việc đã xác nhận.",
                        vi: "Chiều nay cô ấy sẽ gặp khách hàng mới vào lúc hai giờ.",
                        sampleCasual: "She's meeting the new client at two o'clock this afternoon.",
                        sampleFormal: "She is meeting the new client at two o'clock this afternoon.",
                        ipa: "/ʃiːz ˈmiːtɪŋ ðə nuː ˈklaɪənt æt tuː əˈklɒk ðɪs ˌæftərˈnuːn/",
                        grammarHint: "Dùng 'She's meeting the new client' (không thêm 'with' bắt buộc) + 'at two o'clock this afternoon'.",
                        hints: [
                            {
                                "en": "meeting",
                                "vi": "gặp gỡ",
                                "hintForm": "meeting",
                                "lemma": "meeting",
                                "hintVi": "gặp gỡ",
                                "lemmaVi": "gặp gỡ"
                            },
                            {
                                "en": "new client",
                                "vi": "khách hàng mới",
                                "hintForm": "new client",
                                "lemma": "new client",
                                "hintVi": "khách hàng mới",
                                "lemmaVi": "khách hàng mới"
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
                            { label: "Tự nhiên khác", en: "She's meeting with the new client at two o'clock this afternoon." }
                        ],
                        keywords: ["meeting", "new", "client", "two", "o'clock", "afternoon"],
                        aiExplanation: {
                            "context_summary": "Câu cập nhật lịch họp văn phòng chuẩn xác khi có đồng nghiệp hỏi tìm ai đó.",
                            "grammar_points": [
                                "Cả 'meet the client' và 'meet with the client' (phổ biến ở Mỹ cho họp công việc) đều tự nhiên.",
                                "Đặt giờ nhỏ ('at two o'clock') trước buổi ('this afternoon') theo đúng trật tự thời gian tiếng Anh."
                            ],
                            "native_alternatives": [
                                { "en": "She has a meeting with the new client at 2 PM today.", "note_vi": "Cách nói tương đương dùng danh từ 'meeting'." }
                            ],
                            "pro_tip": "Phát âm 'client' có 2 âm tiết: /ˈklaɪənt/ (không đọc 'cờ-lai-ần-tờ' nặng âm cuối)."
                        }
                    },
                    {
                        id: "st6_03_04",
                        context: "Tình huống 4/15 • Chia sẻ tin vui chuyển nhà của bạn bè",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "daily",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Dùng 'He's moving into...' + 'next week' khi đã ký hợp đồng thuê nhà và chốt ngày dọn vào.",
                        vi: "Tuần tới anh ấy sẽ chuyển vào một căn hộ mới gần nơi làm việc.",
                        sampleCasual: "He's moving into a new apartment near his office next week.",
                        sampleFormal: "He is moving into a new apartment near his office next week.",
                        ipa: "/hiːz ˈmuːvɪŋ ˈɪntuː ə nuː əˈpɑːrtmənt nɪr hɪz ˈɒfɪs nekst wiːk/",
                        grammarHint: "Dọn vào nhà mới dùng cụm động từ 'move into' (chuyển ra dùng 'move out of') + 'near his office next week'.",
                        hints: [
                            {
                                "en": "moving into",
                                "vi": "chuyển vào",
                                "hintForm": "moving into",
                                "lemma": "moving into",
                                "hintVi": "chuyển vào",
                                "lemmaVi": "chuyển vào"
                            },
                            {
                                "en": "new apartment",
                                "vi": "căn hộ mới",
                                "hintForm": "new apartment",
                                "lemma": "new apartment",
                                "hintVi": "căn hộ mới",
                                "lemmaVi": "căn hộ mới"
                            },
                            {
                                "en": "next week",
                                "vi": "tuần tới",
                                "hintForm": "next week",
                                "lemma": "next week",
                                "hintVi": "tuần tới",
                                "lemmaVi": "tuần tới"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "He's moving into a new flat near his office next week." }
                        ],
                        keywords: ["moving", "into", "new", "apartment", "office", "next", "week"],
                        aiExplanation: {
                            "context_summary": "Câu chuyện đời thường quen thuộc khi kể tin đồng nghiệp hoặc bạn bè sắp dọn sang chỗ ở mới.",
                            "grammar_points": [
                                "Cặp cụm động từ chuyển nhà rất chuẩn: 'move into [nhà mới]' (dọn vào) ↔ 'move out of [nhà cũ]' (dọn ra).",
                                "Không dùng giới từ 'to' sau 'near': nói 'near his office'."
                            ],
                            "native_alternatives": [
                                { "en": "He's relocating to a new apartment close to work next week.", "note_vi": "'relocate' trang trọng hơn, hay dùng khi chuyển nhà vì công việc." }
                            ],
                            "pro_tip": "Tiếng Anh-Mỹ gọi căn hộ là 'apartment', còn Anh-Anh thường gọi là 'flat'."
                        }
                    },
                    {
                        id: "st6_03_05",
                        context: "Tình huống 5/15 • Kể kế hoạch tiệc cuối tuần đã mời khách sẵn",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "food_shop",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Dùng 'They're hosting...' + 'this Sunday' cho bữa tiệc gia đình đã chốt ngày và mời khách.",
                        vi: "Chủ Nhật này họ sẽ tổ chức một bữa tiệc nướng nhỏ trong vườn.",
                        sampleCasual: "They're hosting a small barbecue in the garden this Sunday.",
                        sampleFormal: "They are hosting a small barbecue in the garden this Sunday.",
                        ipa: "/ðer ˈhoʊstɪŋ ə smɔːl ˈbɑːrbɪkjuː ɪn ðə ˈɡɑːrdn ðɪs ˈsʌndeɪ/",
                        grammarHint: "Tổ chức tiệc tại nhà dùng động từ 'hosting' + 'a small barbecue in the garden this Sunday'.",
                        hints: [
                            {
                                "en": "hosting",
                                "vi": "tổ chức, chủ trì",
                                "hintForm": "hosting",
                                "lemma": "host",
                                "hintVi": "tổ chức, chủ trì",
                                "lemmaVi": "chủ nhà, người dẫn chương trình"
                            },
                            {
                                "en": "barbecue",
                                "vi": "bữa tiệc nướng",
                                "hintForm": "barbecue",
                                "lemma": "barbecue",
                                "hintVi": "bữa tiệc nướng",
                                "lemmaVi": "bữa tiệc nướng"
                            },
                            {
                                "en": "garden",
                                "vi": "khu vườn",
                                "hintForm": "garden",
                                "lemma": "garden",
                                "hintVi": "khu vườn",
                                "lemmaVi": "khu vườn"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "They're having a small barbecue in the garden this Sunday." }
                        ],
                        keywords: ["hosting", "small", "barbecue", "garden", "sunday"],
                        aiExplanation: {
                            "context_summary": "Câu nói sinh động về kế hoạch tụ họp bạn bè ăn uống cuối tuần.",
                            "grammar_points": [
                                "Động từ 'host' mang nghĩa đứng ra làm chủ nhà tổ chức tiệc, sự kiện hoặc cuộc họp.",
                                "Không dùng giới từ 'on' trước 'this Sunday'."
                            ],
                            "native_alternatives": [
                                { "en": "They're throwing a little backyard barbecue this Sunday.", "note_vi": "'throw a party / barbecue' là cụm cực kỳ tự nhiên trong văn nói." }
                            ],
                            "pro_tip": "Phát âm 'barbecue' nhấn âm 1: /ˈbɑːrbɪkjuː/ (hay viết tắt là BBQ)."
                        }
                    },
                    {
                        id: "st6_03_06",
                        context: "Tình huống 6/15 • Thông báo lịch đào tạo nội bộ của nhóm",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "B1",
                        topic: "office",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Dùng 'Our team is attending...' + 'this Friday' cho buổi đào tạo đã có lịch đăng ký chính thức.",
                        vi: "Thứ Sáu này nhóm mình sẽ tham dự một khóa đào tạo trực tuyến.",
                        sampleCasual: "Our team is attending an online training session this Friday.",
                        sampleFormal: "Our team is attending an online training session this Friday.",
                        ipa: "/ˈaʊər tiːm ɪz əˈtendɪŋ ən ˈɒnlaɪn ˈtreɪnɪŋ ˈseʃn ðɪs ˈfraɪdeɪ/",
                        grammarHint: "Động từ 'attend' đi thẳng với sự kiện (không có 'to'/'at') + 'an online training session' (dùng 'an' trước 'online').",
                        hints: [
                            {
                                "en": "attending",
                                "vi": "tham dự",
                                "hintForm": "attending",
                                "lemma": "attend",
                                "hintVi": "tham dự",
                                "lemmaVi": "tham dự"
                            },
                            {
                                "en": "online training session",
                                "vi": "khóa đào tạo trực tuyến",
                                "hintForm": "online training session",
                                "lemma": "online training session",
                                "hintVi": "khóa đào tạo trực tuyến",
                                "lemmaVi": "khóa đào tạo trực tuyến"
                            },
                            {
                                "en": "this Friday",
                                "vi": "thứ Sáu này",
                                "hintForm": "this Friday",
                                "lemma": "this Friday",
                                "hintVi": "thứ Sáu này",
                                "lemmaVi": "thứ Sáu này"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Our team is joining an online training session this Friday." }
                        ],
                        keywords: ["team", "attending", "online", "training", "session", "friday"],
                        aiExplanation: {
                            "context_summary": "Câu thông báo lịch đào tạo chuyên nghiệp, ngắn gọn trong môi trường công ty.",
                            "grammar_points": [
                                "Động từ 'attend' (tham dự lớp học, cuộc họp, hội thảo) KHÔNG đi kèm giới từ phía sau ('attending an online training session').",
                                "'online' bắt đầu bằng âm nguyên âm /ɒ/ nên mạo từ phía trước là 'an'."
                            ],
                            "native_alternatives": [
                                { "en": "Our team is taking part in an online workshop this Friday.", "note_vi": "'take part in' = tham gia tích cực vào hoạt động." }
                            ],
                            "pro_tip": "Nhớ dùng 'a training session' (đếm được) thay vì 'a training' (vì 'training' đứng một mình là danh từ không đếm được)."
                        }
                    },
                    {
                        id: "st6_03_07",
                        context: "Tình huống 7/15 • Báo giờ đến của người thân đi tàu tới thăm",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "travel",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Dùng 'are arriving on + chuyến tàu/bay' cho lịch đến đã có vé tàu cụ thể.",
                        vi: "Tối thứ Sáu này bố mẹ mình sẽ đến bằng chuyến tàu muộn.",
                        sampleCasual: "My parents are arriving on the late train this Friday evening.",
                        sampleFormal: "My parents are arriving on the late train this Friday evening.",
                        ipa: "/maɪ ˈperənts ɑːr əˈraɪvɪŋ ɒn ðə leɪt treɪn ðɪs ˈfraɪdeɪ ˈiːvnɪŋ/",
                        grammarHint: "Đến bằng một chuyến tàu cụ thể dùng giới từ 'on' ('on the late train') + 'this Friday evening'.",
                        hints: [
                            {
                                "en": "arriving",
                                "vi": "đến nơi",
                                "hintForm": "arriving",
                                "lemma": "arrive",
                                "hintVi": "đến nơi",
                                "lemmaVi": "đến nơi"
                            },
                            {
                                "en": "late train",
                                "vi": "chuyến tàu muộn",
                                "hintForm": "late train",
                                "lemma": "late train",
                                "hintVi": "chuyến tàu muộn",
                                "lemmaVi": "chuyến tàu muộn"
                            },
                            {
                                "en": "Friday evening",
                                "vi": "tối thứ Sáu",
                                "hintForm": "Friday evening",
                                "lemma": "Friday evening",
                                "hintVi": "tối thứ Sáu",
                                "lemmaVi": "tối thứ Sáu"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "My parents are getting here on the late train this Friday evening." }
                        ],
                        keywords: ["parents", "arriving", "late", "train", "friday", "evening"],
                        aiExplanation: {
                            "context_summary": "Câu nói tự nhiên khi kể lịch đón bố mẹ hoặc bạn bè từ xa tới chơi.",
                            "grammar_points": [
                                "Khi có mạo từ 'the' chỉ một chuyến tàu/máy bay cụ thể, dùng 'on' ('on the late train', 'on the 8 PM flight'), khác với nói chung phương tiện ('by train').",
                                "Chủ ngữ số nhiều 'My parents' đi với 'are arriving'."
                            ],
                            "native_alternatives": [
                                { "en": "My parents are coming in on the late train Friday night.", "note_vi": "'come in on [chuyến tàu/bay]' là cách nói bản xứ rất mượt." }
                            ],
                            "pro_tip": "Phát âm 'arriving' nhấn âm 2: /əˈraɪvɪŋ/."
                        }
                    },
                    {
                        id: "st6_03_08",
                        context: "Tình huống 8/15 • Chia sẻ lịch phỏng vấn vòng cuối đã nhận thư mời",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "B1",
                        topic: "interview",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Dùng 'I'm having my final interview with...' + 'on Wednesday morning' cho lịch phỏng vấn đã chốt.",
                        vi: "Sáng thứ Tư này mình có buổi phỏng vấn cuối cùng với giám đốc.",
                        sampleCasual: "I'm having my final interview with the director on Wednesday morning.",
                        sampleFormal: "I am having my final interview with the director on Wednesday morning.",
                        ipa: "/aɪm ˈhævɪŋ maɪ ˈfaɪnl ˈɪntərvjuː wɪð ðə dɪˈrektər ɒn ˈwenzdeɪ ˈmɔːrnɪŋ/",
                        grammarHint: "Dùng 'I'm having my final interview' + 'with the director' + 'on Wednesday morning' (có thứ dùng 'on').",
                        hints: [
                            {
                                "en": "final interview",
                                "vi": "buổi phỏng vấn cuối cùng",
                                "hintForm": "final interview",
                                "lemma": "final interview",
                                "hintVi": "buổi phỏng vấn cuối cùng",
                                "lemmaVi": "buổi phỏng vấn cuối cùng"
                            },
                            {
                                "en": "director",
                                "vi": "giám đốc",
                                "hintForm": "director",
                                "lemma": "director",
                                "hintVi": "giám đốc",
                                "lemmaVi": "giám đốc"
                            },
                            {
                                "en": "Wednesday morning",
                                "vi": "sáng thứ Tư",
                                "hintForm": "Wednesday morning",
                                "lemma": "Wednesday morning",
                                "hintVi": "sáng thứ Tư",
                                "lemmaVi": "sáng thứ Tư"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I'm doing my final interview with the director on Wednesday morning." }
                        ],
                        keywords: ["having", "final", "interview", "director", "wednesday", "morning"],
                        aiExplanation: {
                            "context_summary": "Câu báo tin mừng với bạn bè hoặc gia đình khi bạn bước vào vòng phỏng vấn chốt hạ.",
                            "grammar_points": [
                                "Khi lịch phỏng vấn đã được nhân sự xác nhận ngày giờ, dùng 'I'm having my final interview...' nghe rất rõ ràng và tự tin.",
                                "Buổi đi kèm thứ ('Wednesday morning') luôn dùng giới từ 'on'."
                            ],
                            "native_alternatives": [
                                { "en": "I'm interviewing with the director for the final round on Wednesday morning.", "note_vi": "Dùng thẳng động từ 'interviewing with' rất phổ biến trong văn nói Mỹ." }
                            ],
                            "pro_tip": "Phát âm 'director' nhấn âm 2: /dɪˈrektər/ (hoặc /daɪˈrektər/)."
                        }
                    },
                    {
                        id: "st6_03_09",
                        context: "Tình huống 9/15 • Báo lịch làm việc từ xa cho đồng nghiệp",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "office",
                        tense: "future",
                        form: "negative",
                        explanation: "Dùng phủ định 'I'm not coming to...' kết hợp 'because I'm working from home' cho lịch làm việc đã đăng ký.",
                        vi: "Ngày mai mình không đến văn phòng vì mình làm việc tại nhà.",
                        sampleCasual: "I'm not coming to the office tomorrow because I'm working from home.",
                        sampleFormal: "I am not coming to the office tomorrow because I am working from home.",
                        ipa: "/aɪm nɒt ˈkʌmɪŋ tə ði ˈɒfɪs təˈmɒroʊ bɪˈkɒz aɪm ˈwɜːrkɪŋ frəm hoʊm/",
                        grammarHint: "Dùng 'I'm not coming to the office tomorrow' + cụm cố định 'working from home' (không dùng 'at' trong cụm WFH chuẩn).",
                        hints: [
                            {
                                "en": "office",
                                "vi": "văn phòng",
                                "hintForm": "office",
                                "lemma": "office",
                                "hintVi": "văn phòng",
                                "lemmaVi": "văn phòng"
                            },
                            {
                                "en": "tomorrow",
                                "vi": "ngày mai",
                                "hintForm": "tomorrow",
                                "lemma": "tomorrow",
                                "hintVi": "ngày mai",
                                "lemmaVi": "ngày mai"
                            },
                            {
                                "en": "working from home",
                                "vi": "làm việc tại nhà",
                                "hintForm": "working from home",
                                "lemma": "working from home",
                                "hintVi": "làm việc tại nhà",
                                "lemmaVi": "làm việc tại nhà"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I'm not going into the office tomorrow because I'm working from home." }
                        ],
                        keywords: ["not", "coming", "office", "tomorrow", "working", "home"],
                        aiExplanation: {
                            "context_summary": "Câu nhắn tin quen thuộc nhất ở các công ty hiện đại có chế độ làm việc linh hoạt (hybrid).",
                            "grammar_points": [
                                "Cụm công sở chuẩn quốc tế là 'work from home' (viết tắt WFH — luôn dùng giới từ 'from').",
                                "Cả hai vế đều chia Hiện tại tiếp diễn vì đây là lịch làm việc đã đăng ký cố định cho ngày mai."
                            ],
                            "native_alternatives": [
                                { "en": "I'm working remotely tomorrow, so I won't be in the office.", "note_vi": "'work remotely' = làm việc từ xa (ở nhà hoặc quán cà phê đều được)." }
                            ],
                            "pro_tip": "Phát âm 'tomorrow' nhấn âm 2: /təˈmɒroʊ/."
                        }
                    },
                    {
                        id: "st6_03_10",
                        context: "Tình huống 10/15 • Giải thích lý do bạn vắng mặt ở tiệc cưới",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "daily",
                        tense: "future",
                        form: "negative",
                        explanation: "Dùng phủ định ngôi số ít 'She isn't attending...' kèm lịch công tác trùng ngày.",
                        vi: "Thứ Bảy này cô ấy không tham dự tiệc cưới vì cô ấy đang đi công tác.",
                        sampleCasual: "She isn't attending the wedding this Saturday because she's traveling for work.",
                        sampleFormal: "She is not attending the wedding this Saturday because she is traveling for work.",
                        ipa: "/ʃiː ˈɪznt əˈtendɪŋ ðə ˈwedɪŋ ðɪs ˈsætərdeɪ bɪˈkɒz ʃiːz ˈtrævlɪŋ fər wɜːrk/",
                        grammarHint: "Dùng 'She isn't attending the wedding' + cụm tự nhiên 'traveling for work' (đi công tác).",
                        hints: [
                            {
                                "en": "attending the wedding",
                                "vi": "tham dự tiệc cưới",
                                "hintForm": "attending the wedding",
                                "lemma": "attending the wedding",
                                "hintVi": "tham dự tiệc cưới",
                                "lemmaVi": "tham dự tiệc cưới"
                            },
                            {
                                "en": "this Saturday",
                                "vi": "thứ Bảy này",
                                "hintForm": "this Saturday",
                                "lemma": "this Saturday",
                                "hintVi": "thứ Bảy này",
                                "lemmaVi": "thứ Bảy này"
                            },
                            {
                                "en": "traveling for work",
                                "vi": "đi công tác",
                                "hintForm": "traveling for work",
                                "lemma": "traveling for work",
                                "hintVi": "đi công tác",
                                "lemmaVi": "đi công tác"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "She isn't going to the wedding this Saturday because she's traveling for work." }
                        ],
                        keywords: ["isn't", "attending", "wedding", "saturday", "traveling", "work"],
                        aiExplanation: {
                            "context_summary": "Câu giải thích lịch sự khi báo giúp lý do vắng mặt của một người bạn tại sự kiện cuối tuần.",
                            "grammar_points": [
                                "Cụm 'travel for work' (hoặc 'go on a business trip') là cách nói chuẩn và tự nhiên nhất cho 'đi công tác'.",
                                "Phủ định của 'She is' có thể viết 'She isn't' hoặc 'She's not'."
                            ],
                            "native_alternatives": [
                                { "en": "She's missing the wedding this Saturday because she's out of town for work.", "note_vi": "'out of town for work' = đi công tác xa thành phố." }
                            ],
                            "pro_tip": "Chú ý chính tả: Anh-Mỹ viết 'traveling' (1 chữ 'l'), còn Anh-Anh viết 'travelling' (2 chữ 'l')."
                        }
                    },
                    {
                        id: "st6_03_11",
                        context: "Tình huống 11/15 • Thông báo đã đổi khách sạn trong chuyến du lịch",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "travel",
                        tense: "future",
                        form: "negative",
                        explanation: "Dùng 'We aren't staying at...' + lý do đã làm ở quá khứ ('because I changed the booking').",
                        vi: "Tối nay chúng mình không ở lại khách sạn đó vì mình đã đổi đặt phòng rồi.",
                        sampleCasual: "We aren't staying at that hotel tonight because I changed the booking.",
                        sampleFormal: "We are not staying at that hotel tonight because I changed the reservation.",
                        ipa: "/wiː ɑːrnt ˈsteɪɪŋ æt ðæt hoʊˈtel təˈnaɪt bɪˈkɒz aɪ tʃeɪndʒd ðə ˈbʊkɪŋ/",
                        grammarHint: "Lưu trú tại khách sạn dùng 'stay at + khách sạn' ('staying at that hotel') + quá khứ đơn 'changed the booking'.",
                        hints: [
                            {
                                "en": "staying",
                                "vi": "ở lại, lưu trú",
                                "hintForm": "staying",
                                "lemma": "stay",
                                "hintVi": "ở lại, lưu trú",
                                "lemmaVi": "ở lại, duy trì"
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
                                "en": "changed the booking",
                                "vi": "đổi đặt phòng",
                                "hintForm": "changed the booking",
                                "lemma": "changed the booking",
                                "hintVi": "đổi đặt phòng",
                                "lemmaVi": "đổi đặt phòng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "We're not staying at that hotel tonight because I changed the booking." }
                        ],
                        keywords: ["aren't", "staying", "hotel", "tonight", "changed", "booking"],
                        aiExplanation: {
                            "context_summary": "Tình huống du lịch thực tế khi bạn cập nhật thay đổi chỗ nghỉ cho bạn đồng hành.",
                            "grammar_points": [
                                "Vế đầu dùng Hiện tại tiếp diễn cho lịch tối nay ('We aren't staying...'), vế sau dùng Quá khứ đơn cho việc đã thao tác xong ('I changed...').",
                                "Danh từ 'booking' (hoặc 'reservation') dùng chuẩn cho đơn đặt phòng khách sạn, vé máy bay hay bàn ăn."
                            ],
                            "native_alternatives": [
                                { "en": "We're staying at a different hotel tonight since I switched our booking.", "note_vi": "Diễn đạt theo chiều khẳng định nghe rất gọn và rõ ý." }
                            ],
                            "pro_tip": "Phát âm 'changed' là 1 âm tiết với âm cuối /dʒd/: /tʃeɪndʒd/ (không đọc thành 2 âm tiết)."
                        }
                    },
                    {
                        id: "st6_03_12",
                        context: "Tình huống 12/15 • Hỏi lịch ăn tối của người nhà để chuẩn bị nấu cơm",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "food_shop",
                        tense: "future",
                        form: "question",
                        explanation: "Đặt câu hỏi Yes/No về lịch hẹn bằng cách đảo 'Are' lên trước chủ ngữ: 'Are you + V-ing?'.",
                        vi: "Tối mai bạn có đi ăn ngoài cùng đồng nghiệp không?",
                        sampleCasual: "Are you eating out with your colleagues tomorrow evening?",
                        sampleFormal: "Are you eating out with your colleagues tomorrow evening?",
                        ipa: "/ɑːr juː ˈiːtɪŋ aʊt wɪð jʊr ˈkɒliːɡz təˈmɒroʊ ˈiːvnɪŋ/",
                        grammarHint: "Đảo 'Are' lên đầu câu: 'Are you eating out' (đi ăn ngoài) + 'with your colleagues tomorrow evening?'.",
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
                                "en": "colleagues",
                                "vi": "các đồng nghiệp",
                                "hintForm": "colleagues",
                                "lemma": "colleague",
                                "hintVi": "các đồng nghiệp",
                                "lemmaVi": "đồng nghiệp"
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
                            { label: "Tự nhiên khác", en: "Are you dining out with your coworkers tomorrow evening?" }
                        ],
                        keywords: ["are", "eating", "out", "colleagues", "tomorrow", "evening"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi thực tế trong gia đình để biết tối mai có cần nấu phần ăn hay không.",
                            "grammar_points": [
                                "Đảo động từ To be lên đầu câu ('Are you eating out...?') để hỏi về một lịch hẹn đã có kế hoạch sẵn.",
                                "Cụm động từ 'eat out' nghĩa là đi ăn ở quán/nhà hàng thay vì ăn ở nhà."
                            ],
                            "native_alternatives": [
                                { "en": "Are you grabbing dinner with your coworkers tomorrow night?", "note_vi": "Cách hỏi cực kỳ thân mật trong tiếng Anh-Mỹ." }
                            ],
                            "pro_tip": "Phát âm 'colleagues' nhấn âm 1 với âm dài /iː/: /ˈkɒliːɡz/."
                        }
                    },
                    {
                        id: "st6_03_13",
                        context: "Tình huống 13/15 • Hỏi thăm lịch cuối tuần trước khi ngỏ lời rủ đi chơi",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "daily",
                        tense: "future",
                        form: "question",
                        explanation: "Dùng câu hỏi kinh điển 'What are you doing + [thời gian tương lai]?' để hỏi thăm kế hoạch của bạn bè.",
                        vi: "Tối thứ Bảy này bạn sẽ làm gì?",
                        sampleCasual: "What are you doing this Saturday evening?",
                        sampleFormal: "What are you doing this Saturday evening?",
                        ipa: "/wɒt ɑːr juː ˈduːɪŋ ðɪs ˈsætərdeɪ ˈiːvnɪŋ/",
                        grammarHint: "Khung hỏi kế hoạch cực tự nhiên: 'What are you doing' + 'this Saturday evening?' (không dùng 'on' trước 'this').",
                        hints: [
                            {
                                "en": "doing",
                                "vi": "làm",
                                "hintForm": "doing",
                                "lemma": "do",
                                "hintVi": "làm",
                                "lemmaVi": "làm, thực hiện"
                            },
                            {
                                "en": "Saturday evening",
                                "vi": "tối thứ Bảy",
                                "hintForm": "Saturday evening",
                                "lemma": "Saturday evening",
                                "hintVi": "tối thứ Bảy",
                                "lemmaVi": "tối thứ Bảy"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "What are you doing this Saturday night?" }
                        ],
                        keywords: ["what", "are", "doing", "saturday", "evening"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi mở đầu chuẩn bản xứ nhất trước khi rủ ai đó đi cà phê, xem phim hay ăn tối.",
                            "grammar_points": [
                                "Nếu nói 'What are you doing?' đứng một mình là hỏi ngay lúc này, nhưng thêm 'this Saturday evening' lập tức chuyển sang hỏi lịch cuối tuần.",
                                "Trả lời nhanh khi chưa có lịch: 'Nothing much!' (Chưa có kế hoạch gì đặc biệt cả!)."
                            ],
                            "native_alternatives": [
                                { "en": "Are you up to anything this Saturday evening?", "note_vi": "'be up to anything' = có làm gì/có kèo gì không, rất thân mật." }
                            ],
                            "pro_tip": "Ghi nhớ phản xạ đôi này: Hỏi 'What are you doing...?' → Đáp 'Nothing much, why?' (Chưa làm gì cả, có chuyện gì thế?)."
                        }
                    },
                    {
                        id: "st6_03_14",
                        context: "Tình huống 14/15 • Hỏi giờ hẹn đón người ở sân bay",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "travel",
                        tense: "future",
                        form: "question",
                        explanation: "Dùng 'What time are you meeting [ai] at [địa điểm]?' để hỏi chính xác giờ hẹn đã sắp xếp.",
                        vi: "Chiều mai bạn sẽ gặp anh ấy ở sân bay lúc mấy giờ?",
                        sampleCasual: "What time are you meeting him at the airport tomorrow afternoon?",
                        sampleFormal: "What time are you meeting him at the airport tomorrow afternoon?",
                        ipa: "/wɒt taɪm ɑːr juː ˈmiːtɪŋ hɪm æt ði ˈerpɔːrt təˈmɒroʊ ˌæftərˈnuːn/",
                        grammarHint: "Đưa cụm 'What time' lên đầu rồi đảo 'are you meeting him' + 'at the airport tomorrow afternoon?'.",
                        hints: [
                            {
                                "en": "meeting",
                                "vi": "gặp, đón",
                                "hintForm": "meeting",
                                "lemma": "meeting",
                                "hintVi": "gặp, đón",
                                "lemmaVi": "gặp, đón"
                            },
                            {
                                "en": "airport",
                                "vi": "sân bay",
                                "hintForm": "airport",
                                "lemma": "airport",
                                "hintVi": "sân bay",
                                "lemmaVi": "sân bay"
                            },
                            {
                                "en": "tomorrow afternoon",
                                "vi": "chiều mai",
                                "hintForm": "tomorrow afternoon",
                                "lemma": "tomorrow afternoon",
                                "hintVi": "chiều mai",
                                "lemmaVi": "chiều mai"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "When are you meeting him at the airport tomorrow afternoon?" }
                        ],
                        keywords: ["what", "time", "meeting", "airport", "tomorrow", "afternoon"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi xác nhận khung giờ hẹn đón khách hoặc người thân rất thực tế.",
                            "grammar_points": [
                                "Trật tự địa điểm và thời gian ở cuối câu: NƠI CHỐN đứng trước ('at the airport') → THỜI GIAN đứng sau ('tomorrow afternoon').",
                                "Dùng giới từ 'at' cho điểm hẹn cụ thể: 'at the airport', 'at the station'."
                            ],
                            "native_alternatives": [
                                { "en": "What time are you picking him up from the airport tomorrow afternoon?", "note_vi": "Dùng 'picking him up' nếu nhấn mạnh việc lái xe ra đón." }
                            ],
                            "pro_tip": "Ghi nhớ thứ tự vàng cuối câu tiếng Anh: Place (nơi chốn) → Time (thời gian)."
                        }
                    },
                    {
                        id: "st6_03_15",
                        context: "Tình huống 15/15 • Hỏi người phụ trách chính buổi thuyết trình tuần tới",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "B1",
                        topic: "office",
                        tense: "future",
                        form: "question",
                        explanation: "Dùng câu hỏi chủ ngữ 'Who is + V-ing...?' để hỏi ai là người được phân công trong lịch tuần tới.",
                        vi: "Tuần tới ai sẽ phụ trách dẫn dắt buổi thuyết trình cho khách hàng?",
                        sampleCasual: "Who is leading the client presentation next week?",
                        sampleFormal: "Who is leading the client presentation next week?",
                        ipa: "/huː ɪz ˈliːdɪŋ ðə ˈklaɪənt ˌprezənˈteɪʃn nekst wiːk/",
                        grammarHint: "Khi 'Who' làm chủ ngữ câu hỏi, chia số ít thẳng 'Who is leading' + 'the client presentation next week?'.",
                        hints: [
                            {
                                "en": "leading",
                                "vi": "dẫn dắt, phụ trách chính",
                                "hintForm": "leading",
                                "lemma": "leading",
                                "hintVi": "dẫn dắt, phụ trách chính",
                                "lemmaVi": "dẫn dắt, phụ trách chính"
                            },
                            {
                                "en": "client presentation",
                                "vi": "buổi thuyết trình cho khách hàng",
                                "hintForm": "client presentation",
                                "lemma": "client presentation",
                                "hintVi": "buổi thuyết trình cho khách hàng",
                                "lemmaVi": "buổi thuyết trình cho khách hàng"
                            },
                            {
                                "en": "next week",
                                "vi": "tuần tới",
                                "hintForm": "next week",
                                "lemma": "next week",
                                "hintVi": "tuần tới",
                                "lemmaVi": "tuần tới"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Who's leading the client presentation next week?" }
                        ],
                        keywords: ["who", "leading", "client", "presentation", "next", "week"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi phân công công việc cực kỳ sắc gọn và chuyên nghiệp trong các cuộc họp đầu tuần.",
                            "grammar_points": [
                                "Khi 'Who' đóng vai trò chủ ngữ, luôn chia động từ số ít ('Who is leading...?', viết gọn 'Who's leading...?').",
                                "Cụm danh từ ghép 'client presentation' đặt danh từ phụ 'client' trước danh từ chính 'presentation'."
                            ],
                            "native_alternatives": [
                                { "en": "Who's running the client presentation next week?", "note_vi": "'run a presentation / meeting' = điều phối, phụ trách chạy buổi họp." }
                            ],
                            "pro_tip": "Phát âm 'presentation' nhấn âm 3: /ˌprezənˈteɪʃn/."
                        }
                    }
                ]
            },
            // =========================================================================
            // TRẠM 4: MONG MUỐN & MỤC TIÊU TƯƠNG LAI (WANT TO / WOULD LIKE TO / HOPE TO / PLAN TO)
            // =========================================================================
            {
                id: "struct_desires_goals_want_hope_plan",
                number: 34,
                stageId: "stage_6",
                stage: "Chặng 6: Kế hoạch, Dự định & Tương lai",
                orderInStage: 4,
                level: "A2",
                topics: ["daily", "office", "food_shop", "travel", "interview"],
                title: "Mong muốn & Mục tiêu tương lai (Want to / Would like to / Hope to / Plan to)",
                shortName: "Mong muốn & Mục tiêu (Want / Hope / Plan)",
                formula: "(+) S + want / would like / hope / plan + to V  |  (-) S + don't/doesn't + want/plan + to V  |  (?) (Wh-) + Do/Does + S + hope/plan/want + to V?",
                description: "Dùng để chia sẻ ước muốn cá nhân, bày tỏ mong muốn lịch sự, nói về hy vọng và các mục tiêu đã lên kế hoạch trong đời sống, du lịch, công việc và phỏng vấn.",
                tips: [
                    "Cả bốn động từ 'want', 'would like', 'hope', 'plan' đều theo sau bởi 'to + V nguyên mẫu' ('I hope to visit...', 'We plan to open...').",
                    "Phân biệt sắc thái: 'want to' thân mật/trực tiếp; 'would like to' ('d like to) lịch sự, chuyên nghiệp hơn hẳn; 'hope to' nói điều mong ước (chưa chắc 100%); 'plan to' nhấn mạnh đã có dự tính cụ thể.",
                    "Với ngôi thứ ba số ít ('He / She / It / Our company'), nhớ chia '-s' ở khẳng định ('wants to', 'hopes to', 'plans to'), riêng 'would like to' giữ nguyên cho mọi ngôi."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st6_04_01",
                        context: "Tình huống 1/15 • Chia sẻ mục tiêu học ngoại ngữ trong năm",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'I want to + V nguyên mẫu' để nói thẳng mong muốn cá nhân.",
                        vi: "Mình muốn học nói tiếng Anh lưu loát hơn trong năm nay.",
                        sampleCasual: "I want to learn to speak English more fluently this year.",
                        sampleFormal: "I want to learn to speak English more fluently this year.",
                        ipa: "/aɪ wɒnt tə lɜːrn tə spiːk ˈɪŋɡlɪʃ mɔːr ˈfluːəntli ðɪs jɪr/",
                        grammarHint: "Dùng 'want to learn to speak English' + trạng từ so sánh hơn 'more fluently' (bổ nghĩa cho 'speak') + 'this year'.",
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
                                "en": "more fluently",
                                "vi": "lưu loát hơn",
                                "hintForm": "more fluently",
                                "lemma": "more fluently",
                                "hintVi": "lưu loát hơn",
                                "lemmaVi": "lưu loát hơn"
                            },
                            {
                                "en": "this year",
                                "vi": "năm nay",
                                "hintForm": "this year",
                                "lemma": "this year",
                                "hintVi": "năm nay",
                                "lemmaVi": "năm nay"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I want to speak English more fluently this year." }
                        ],
                        keywords: ["want", "learn", "speak", "english", "more", "fluently", "year"],
                        aiExplanation: {
                            "context_summary": "Câu chia sẻ mục tiêu học tập gần gũi, tạo động lực khi trò chuyện cùng bạn bè hoặc giáo viên.",
                            "grammar_points": [
                                "Bổ nghĩa cho động từ 'speak' phải dùng trạng từ 'fluently', so sánh hơn là 'more fluently' (không dùng tính từ 'fluent').",
                                "Trong văn nói tự nhiên, 'want to' thường đọc nối mượt thành /ˈwɒnə/ ('wanna'), nhưng khi viết vẫn ghi đủ 'want to'."
                            ],
                            "native_alternatives": [
                                { "en": "My goal this year is to speak English more fluently.", "note_vi": "Cách diễn đạt rõ ràng về mục tiêu cá nhân." }
                            ],
                            "pro_tip": "Phát âm 'fluently' có 3 âm tiết nhấn âm 1: /ˈfluːəntli/."
                        }
                    },
                    {
                        id: "st6_04_02",
                        context: "Tình huống 2/15 • Kể về mục tiêu tài chính của bạn bè",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Chia ngôi thứ ba số ít 'She wants to + V' kèm mục đích 'to buy...'.",
                        vi: "Cô ấy muốn tiết kiệm đủ tiền để mua một chiếc xe máy mới.",
                        sampleCasual: "She wants to save enough money to buy a new motorbike.",
                        sampleFormal: "She wants to save enough money to buy a new motorbike.",
                        ipa: "/ʃiː wɒnts tə seɪv ɪˈnʌf ˈmʌni tə baɪ ə nuː ˈmoʊtərbaɪk/",
                        grammarHint: "Chủ ngữ 'She' chia 'wants to' + vị trí chuẩn 'enough + danh từ' ('enough money', không viết 'money enough').",
                        hints: [
                            {
                                "en": "save enough money",
                                "vi": "tiết kiệm đủ tiền",
                                "hintForm": "save enough money",
                                "lemma": "save enough money",
                                "hintVi": "tiết kiệm đủ tiền",
                                "lemmaVi": "tiết kiệm đủ tiền"
                            },
                            {
                                "en": "new motorbike",
                                "vi": "chiếc xe máy mới",
                                "hintForm": "new motorbike",
                                "lemma": "new motorbike",
                                "hintVi": "chiếc xe máy mới",
                                "lemmaVi": "chiếc xe máy mới"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "She wants to save enough money to buy a new motorcycle." }
                        ],
                        keywords: ["wants", "save", "enough", "money", "buy", "motorbike"],
                        aiExplanation: {
                            "context_summary": "Câu chuyện đời thường quen thuộc khi nói về mục tiêu tiết kiệm mua sắm.",
                            "grammar_points": [
                                "Quy tắc vị trí của 'enough': đứng TRƯỚC danh từ ('enough money', 'enough time'), nhưng đứng SAU tính từ ('old enough', 'good enough').",
                                "Dùng 'to buy' ở vế sau để nêu mục đích ('để mua')."
                            ],
                            "native_alternatives": [
                                { "en": "She's saving up to buy a new motorbike.", "note_vi": "'save up' = dành dụm tiền cho một món đồ cụ thể." }
                            ],
                            "pro_tip": "Phát âm 'enough' nhấn âm 2 với âm cuối /f/: /ɪˈnʌf/."
                        }
                    },
                    {
                        id: "st6_04_03",
                        context: "Tình huống 3/15 • Chia sẻ sở thích nấu ăn cuối tuần",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "food_shop",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'I'd like to try + V-ing' để nói mong muốn thử trải nghiệm một hoạt động mới.",
                        vi: "Mình muốn thử làm món phở bò tại nhà vào cuối tuần này.",
                        sampleCasual: "I'd like to try making beef pho at home this weekend.",
                        sampleFormal: "I would like to try making beef pho at home this weekend.",
                        ipa: "/aɪd laɪk tə traɪ ˈmeɪkɪŋ biːf fʌ æt hoʊm ðɪs ˈwiːkend/",
                        grammarHint: "Dùng 'I'd like to' + 'try making' (thử trải nghiệm một cách làm dùng 'try + V-ing') + 'at home this weekend'.",
                        hints: [
                            {
                                "en": "making beef pho",
                                "vi": "làm món phở bò",
                                "hintForm": "making beef pho",
                                "lemma": "making beef pho",
                                "hintVi": "làm món phở bò",
                                "lemmaVi": "làm món phở bò"
                            },
                            {
                                "en": "at home",
                                "vi": "tại nhà",
                                "hintForm": "at home",
                                "lemma": "at home",
                                "hintVi": "tại nhà",
                                "lemmaVi": "tại nhà"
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
                            { label: "Tự nhiên khác", en: "I'd like to try cooking beef pho at home this weekend." }
                        ],
                        keywords: ["i'd", "like", "try", "making", "beef", "pho", "weekend"],
                        aiExplanation: {
                            "context_summary": "Câu chia sẻ thú vị khi nói về dự định vào bếp thử nấu một món mới cuối tuần.",
                            "grammar_points": [
                                "'I'd like to' = 'I would like to' nghe mềm mại và dễ mến hơn 'I want to'.",
                                "Phân biệt: 'try + V-ing' = thử làm cho biết/trải nghiệm ('try making pho'); còn 'try + to V' = cố gắng nỗ lực làm việc khó."
                            ],
                            "native_alternatives": [
                                { "en": "I'd love to try my hand at making beef pho this weekend.", "note_vi": "'try one's hand at' = thử sức với việc gì, cực kỳ bản xứ." }
                            ],
                            "pro_tip": "Cụm 'at home' không bao giờ dùng 'the' hay 'my' ở giữa ('at home', không nói 'at my home' khi nói chung)."
                        }
                    },
                    {
                        id: "st6_04_04",
                        context: "Tình huống 4/15 • Đề xuất nội dung cần bàn trước khi khởi động dự án",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'We'd like to + V' để nêu đề xuất lịch sự, chuyên nghiệp trong cuộc họp.",
                        vi: "Chúng mình muốn thảo luận về ngân sách trước khi bắt đầu dự án.",
                        sampleCasual: "We'd like to discuss the budget before starting the project.",
                        sampleFormal: "We would like to discuss the budget before starting the project.",
                        ipa: "/wiːd laɪk tə dɪˈskʌs ðə ˈbʌdʒɪt bɪˈfɔːr ˈstɑːrtɪŋ ðə ˈprɒdʒekt/",
                        grammarHint: "Động từ 'discuss' KHÔNG đi với 'about' ('discuss the budget') và sau 'before' dùng V-ing ('before starting the project').",
                        hints: [
                            {
                                "en": "discuss the budget",
                                "vi": "thảo luận về ngân sách",
                                "hintForm": "discuss the budget",
                                "lemma": "discuss the budget",
                                "hintVi": "thảo luận về ngân sách",
                                "lemmaVi": "thảo luận về ngân sách"
                            },
                            {
                                "en": "starting the project",
                                "vi": "bắt đầu dự án",
                                "hintForm": "starting the project",
                                "lemma": "starting the project",
                                "hintVi": "bắt đầu dự án",
                                "lemmaVi": "bắt đầu dự án"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "We'd like to talk about the budget before starting the project." }
                        ],
                        keywords: ["we'd", "like", "discuss", "budget", "before", "starting", "project"],
                        aiExplanation: {
                            "context_summary": "Câu mở ý cực kỳ chuẩn mực trong cuộc họp công ty hoặc khi trao đổi với khách hàng.",
                            "grammar_points": [
                                "Lỗi kinh điển cần tránh: nói 'discuss the budget' (KHÔNG nói 'discuss about the budget'); chỉ khi dùng 'talk' mới thêm 'about' ('talk about the budget').",
                                "Trong công sở, 'We'd like to...' lịch sự hơn nhiều so với 'We want to...'."
                            ],
                            "native_alternatives": [
                                { "en": "We'd like to go over the budget before kicking off the project.", "note_vi": "'kick off a project' = chính thức khởi động dự án." }
                            ],
                            "pro_tip": "Phát âm 'budget' có chữ 'd' câm nhẹ (chỉ bật âm /dʒ/): /ˈbʌdʒɪt/."
                        }
                    },
                    {
                        id: "st6_04_05",
                        context: "Tình huống 5/15 • Thể hiện mong muốn cống hiến trong buổi phỏng vấn",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "B1",
                        topic: "interview",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'I'd like to contribute [thứ gì] to [điều gì]' để ghi điểm chuyên nghiệp khi phỏng vấn.",
                        vi: "Mình muốn đóng góp kinh nghiệm của bản thân cho sự phát triển của công ty.",
                        sampleCasual: "I'd like to contribute my experience to the company's growth.",
                        sampleFormal: "I would like to contribute my experience to the company's growth.",
                        ipa: "/aɪd laɪk tə kənˈtrɪbjuːt maɪ ɪkˈspɪriəns tə ðə ˈkʌmpəniz ɡroʊθ/",
                        grammarHint: "Cấu trúc cố định: 'contribute [thứ gì] to [điều gì]' ('contribute my experience to the company's growth').",
                        hints: [
                            {
                                "en": "contribute",
                                "vi": "đóng góp",
                                "hintForm": "contribute",
                                "lemma": "contribute",
                                "hintVi": "đóng góp",
                                "lemmaVi": "đóng góp"
                            },
                            {
                                "en": "experience",
                                "vi": "kinh nghiệm",
                                "hintForm": "experience",
                                "lemma": "experience",
                                "hintVi": "kinh nghiệm",
                                "lemmaVi": "kinh nghiệm"
                            },
                            {
                                "en": "company's growth",
                                "vi": "sự phát triển của công ty",
                                "hintForm": "company's growth",
                                "lemma": "company's growth",
                                "hintVi": "sự phát triển của công ty",
                                "lemmaVi": "sự phát triển của công ty"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I'd like to bring my experience to help the company grow." }
                        ],
                        keywords: ["i'd", "like", "contribute", "experience", "company's", "growth"],
                        aiExplanation: {
                            "context_summary": "Câu trả lời sáng giá khi nhà tuyển dụng hỏi lý do bạn ứng tuyển hoặc mục tiêu của bạn tại công ty.",
                            "grammar_points": [
                                "'experience' mang nghĩa kinh nghiệm làm việc là danh từ không đếm được -> không thêm '-s' ('my experience').",
                                "Luôn đi kèm giới từ 'to' sau 'contribute' ('contribute ... to ...')."
                            ],
                            "native_alternatives": [
                                { "en": "I'm excited to contribute my experience toward the company's continued growth.", "note_vi": "Phiên bản nâng cấp tự tin và chuyên nghiệp hơn." }
                            ],
                            "pro_tip": "Phát âm 'contribute' nhấn âm 2: /kənˈtrɪbjuːt/."
                        }
                    },
                    {
                        id: "st6_04_06",
                        context: "Tình huống 6/15 • Nói về chuyến du lịch mơ ước",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'I hope to + V nguyên mẫu' để nói về một ước mong hướng tới tương lai.",
                        vi: "Mình hy vọng sẽ được đi thăm Nhật Bản vào mùa hoa anh đào tới.",
                        sampleCasual: "I hope to visit Japan during the next cherry blossom season.",
                        sampleFormal: "I hope to visit Japan during the next cherry blossom season.",
                        ipa: "/aɪ hoʊp tə ˈvɪzɪt dʒəˈpæn ˈdʊrɪŋ ðə nekst ˈtʃeri ˈblɒsəm ˈsiːzn/",
                        grammarHint: "Dùng 'I hope to visit Japan' (không thêm 'to' sau 'visit') + 'during the next cherry blossom season'.",
                        hints: [
                            {
                                "en": "visit Japan",
                                "vi": "thăm Nhật Bản",
                                "hintForm": "visit Japan",
                                "lemma": "visit Japan",
                                "hintVi": "thăm Nhật Bản",
                                "lemmaVi": "thăm Nhật Bản"
                            },
                            {
                                "en": "cherry blossom season",
                                "vi": "mùa hoa anh đào",
                                "hintForm": "cherry blossom season",
                                "lemma": "cherry blossom season",
                                "hintVi": "mùa hoa anh đào",
                                "lemmaVi": "mùa hoa anh đào"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I hope to travel to Japan during the next cherry blossom season." }
                        ],
                        keywords: ["hope", "visit", "japan", "during", "cherry", "blossom", "season"],
                        aiExplanation: {
                            "context_summary": "Câu trò chuyện du lịch ấm áp khi chia sẻ điểm đến yêu thích trong danh sách mơ ước.",
                            "grammar_points": [
                                "Khi chủ ngữ của 'hope' và hành động phía sau là cùng một người, dùng gọn 'I hope to + V' (không cần lặp 'I hope that I will...').",
                                "Với một mùa sự kiện kéo dài, dùng giới từ 'during' ('during the next cherry blossom season')."
                            ],
                            "native_alternatives": [
                                { "en": "I'm hoping to make it to Japan for cherry blossom season next year.", "note_vi": "Dùng 'I'm hoping to...' nghe rất gần gũi và tự nhiên trong văn nói." }
                            ],
                            "pro_tip": "Phát âm 'Japan' nhấn âm 2: /dʒəˈpæn/."
                        }
                    },
                    {
                        id: "st6_04_07",
                        context: "Tình huống 7/15 • Đặt kỳ vọng tiến độ tích cực cho dự án nhóm",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "B1",
                        topic: "office",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'We hope to + V' kết hợp cụm công sở đắt giá 'ahead of schedule'.",
                        vi: "Chúng mình hy vọng sẽ hoàn thành dự án sớm hơn dự kiến.",
                        sampleCasual: "We hope to finish the project ahead of schedule.",
                        sampleFormal: "We hope to complete the project ahead of schedule.",
                        ipa: "/wiː hoʊp tə ˈfɪnɪʃ ðə ˈprɒdʒekt əˈhed əv ˈskedʒuːl/",
                        grammarHint: "Dùng 'We hope to finish the project' + cụm cố định 'ahead of schedule' (sớm hơn tiến độ/dự kiến).",
                        hints: [
                            {
                                "en": "finish the project",
                                "vi": "hoàn thành dự án",
                                "hintForm": "finish the project",
                                "lemma": "finish the project",
                                "hintVi": "hoàn thành dự án",
                                "lemmaVi": "hoàn thành dự án"
                            },
                            {
                                "en": "ahead of schedule",
                                "vi": "sớm hơn dự kiến",
                                "hintForm": "ahead of schedule",
                                "lemma": "ahead of schedule",
                                "hintVi": "sớm hơn dự kiến",
                                "lemmaVi": "sớm hơn dự kiến"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "We hope to complete the project ahead of schedule." }
                        ],
                        keywords: ["hope", "finish", "project", "ahead", "schedule"],
                        aiExplanation: {
                            "context_summary": "Câu cập nhật tiến độ rất chuyên nghiệp khi báo cáo với quản lý hoặc khách hàng.",
                            "grammar_points": [
                                "Bộ ba cụm tiến độ vàng trong công sở: 'ahead of schedule' (vượt tiến độ) — 'on schedule' (đúng tiến độ) — 'behind schedule' (chậm tiến độ).",
                                "Cả 'finish' và 'complete' đều đi thẳng với 'the project'."
                            ],
                            "native_alternatives": [
                                { "en": "We're hoping to wrap up the project ahead of schedule.", "note_vi": "'wrap up' = hoàn tất gọn gàng." }
                            ],
                            "pro_tip": "Ghi nhớ cả bộ 3 cụm với 'schedule' để báo cáo tiến độ công việc cực kỳ sắc nét."
                        }
                    },
                    {
                        id: "st6_04_08",
                        context: "Tình huống 8/15 • Chờ phản hồi sau buổi phỏng vấn xin việc",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "B1",
                        topic: "interview",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Chia ngôi số ít 'He hopes to + V' để nói về sự mong đợi kết quả phỏng vấn.",
                        vi: "Anh ấy hy vọng sẽ nhận được tin tốt từ bộ phận nhân sự sớm.",
                        sampleCasual: "He hopes to hear good news from the HR department soon.",
                        sampleFormal: "He hopes to receive good news from the HR department soon.",
                        ipa: "/hiː hoʊps tə hɪr ɡʊd nuːz frəm ði ˌeɪtʃ ˈɑːr dɪˈpɑːrtmənt suːn/",
                        grammarHint: "Chủ ngữ 'He' chia 'hopes to' + 'news' là danh từ KHÔNG đếm được (không dùng 'a good news') + 'from the HR department soon'.",
                        hints: [
                            {
                                "en": "good news",
                                "vi": "tin tốt",
                                "hintForm": "good news",
                                "lemma": "good news",
                                "hintVi": "tin tốt",
                                "lemmaVi": "tin tốt"
                            },
                            {
                                "en": "HR department",
                                "vi": "bộ phận nhân sự",
                                "hintForm": "HR department",
                                "lemma": "HR department",
                                "hintVi": "bộ phận nhân sự",
                                "lemmaVi": "bộ phận nhân sự"
                            },
                            {
                                "en": "soon",
                                "vi": "sớm",
                                "hintForm": "soon",
                                "lemma": "soon",
                                "hintVi": "sớm",
                                "lemmaVi": "sớm"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "He hopes to get good news from the HR department soon." }
                        ],
                        keywords: ["hopes", "hear", "good", "news", "hr", "department", "soon"],
                        aiExplanation: {
                            "context_summary": "Câu nói tự nhiên khi kể về tâm trạng chờ kết quả phỏng vấn của bạn bè hay người thân.",
                            "grammar_points": [
                                "'news' luôn kết thúc bằng '-s' nhưng là danh từ KHÔNG đếm được -> tuyệt đối không viết 'a good news', chỉ nói 'good news' hoặc 'some good news'.",
                                "HR viết tắt của 'Human Resources' (Nhân sự), phát âm chữ cái là /ˌeɪtʃ ˈɑːr/."
                            ],
                            "native_alternatives": [
                                { "en": "He's hoping to hear back with good news from HR soon.", "note_vi": "'hear back from [ai]' = nhận được phản hồi lại từ ai." }
                            ],
                            "pro_tip": "Đọc 'the' trước 'HR' là /ði/ vì chữ H đọc bắt đầu bằng nguyên âm /eɪ/: /ði ˌeɪtʃ ˈɑːr/."
                        }
                    },
                    {
                        id: "st6_04_09",
                        context: "Tình huống 9/15 • Đặt thói quen đọc sách đều đặn cho bản thân",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'I plan to + V nguyên mẫu' để nhấn mạnh kế hoạch cá nhân đã xác định rõ.",
                        vi: "Mình dự định sẽ đọc một cuốn sách tiếng Anh mỗi tháng.",
                        sampleCasual: "I plan to read one English book every month.",
                        sampleFormal: "I plan to read one English book every month.",
                        ipa: "/aɪ plæn tə riːd wʌn ˈɪŋɡlɪʃ bʊk ˈevri mʌnθ/",
                        grammarHint: "Dùng 'I plan to read' + 'one English book' + 'every month' (sau 'every' danh từ luôn ở số ít).",
                        hints: [
                            {
                                "en": "read",
                                "vi": "đọc",
                                "hintForm": "read",
                                "lemma": "read",
                                "hintVi": "đọc",
                                "lemmaVi": "đọc"
                            },
                            {
                                "en": "English book",
                                "vi": "cuốn sách tiếng Anh",
                                "hintForm": "English book",
                                "lemma": "English book",
                                "hintVi": "cuốn sách tiếng Anh",
                                "lemmaVi": "cuốn sách tiếng Anh"
                            },
                            {
                                "en": "every month",
                                "vi": "mỗi tháng",
                                "hintForm": "every month",
                                "lemma": "every month",
                                "hintVi": "mỗi tháng",
                                "lemmaVi": "mỗi tháng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I plan to read an English book every month." }
                        ],
                        keywords: ["plan", "read", "one", "english", "book", "every", "month"],
                        aiExplanation: {
                            "context_summary": "Câu đặt mục tiêu học tập cụ thể, đo lường được và rất dễ áp dụng hằng ngày.",
                            "grammar_points": [
                                "'plan to + V' mang sắc thái rõ ràng, có định hướng cụ thể hơn 'want to + V'.",
                                "Sau 'every' luôn là danh từ số ít: 'every month', 'every day', 'every week'."
                            ],
                            "native_alternatives": [
                                { "en": "I'm planning to read one English book a month.", "note_vi": "Dùng 'a month' thay cho 'every month' nghe cực kỳ tự nhiên." }
                            ],
                            "pro_tip": "Phát âm 'read' ở dạng nguyên mẫu là /riːd/ (âm /iː/ dài), khác quá khứ đọc là /red/."
                        }
                    },
                    {
                        id: "st6_04_10",
                        context: "Tình huống 10/15 • Chia sẻ hành trình du lịch khám phá miền Trung",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "B1",
                        topic: "travel",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'They plan to explore...' kèm giới từ 'along' (dọc theo) để mô tả lộ trình du lịch.",
                        vi: "Họ dự định sẽ khám phá các thị trấn nhỏ dọc theo bờ biển miền Trung.",
                        sampleCasual: "They plan to explore small towns along the central coast.",
                        sampleFormal: "They plan to explore small towns along the central coast.",
                        ipa: "/ðeɪ plæn tuː ɪkˈsplɔːr smɔːl taʊnz əˈlɒŋ ðə ˈsentrəl koʊst/",
                        grammarHint: "Dùng 'plan to explore' + 'small towns' + 'along the central coast' (dọc theo bờ biển miền Trung).",
                        hints: [
                            {
                                "en": "explore",
                                "vi": "khám phá",
                                "hintForm": "explore",
                                "lemma": "explore",
                                "hintVi": "khám phá",
                                "lemmaVi": "khám phá"
                            },
                            {
                                "en": "small towns",
                                "vi": "các thị trấn nhỏ",
                                "hintForm": "small towns",
                                "lemma": "small towns",
                                "hintVi": "các thị trấn nhỏ",
                                "lemmaVi": "các thị trấn nhỏ"
                            },
                            {
                                "en": "central coast",
                                "vi": "bờ biển miền Trung",
                                "hintForm": "central coast",
                                "lemma": "central coast",
                                "hintVi": "bờ biển miền Trung",
                                "lemmaVi": "bờ biển miền Trung"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "They're planning to explore small towns along the central coast." }
                        ],
                        keywords: ["plan", "explore", "small", "towns", "along", "central", "coast"],
                        aiExplanation: {
                            "context_summary": "Câu mô tả lịch trình du lịch giàu hình ảnh, rất hay dùng khi nói về chuyến đi phượt hoặc khám phá văn hóa.",
                            "grammar_points": [
                                "Giới từ 'along' diễn tả chuyển động hoặc vị trí trải dọc theo một đường dài ('along the coast', 'along the river', 'along the street').",
                                "Động từ 'explore' đi thẳng với địa điểm cần khám phá (không cần giới từ)."
                            ],
                            "native_alternatives": [
                                { "en": "They plan to road-trip through small towns along the central coast.", "note_vi": "'road-trip' = đi du lịch bằng ô tô/xe máy qua nhiều điểm." }
                            ],
                            "pro_tip": "Phát âm 'explore' nhấn âm 2: /ɪkˈsplɔːr/."
                        }
                    },
                    {
                        id: "st6_04_11",
                        context: "Tình huống 11/15 • Nói về kế hoạch mở rộng kinh doanh của công ty",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "B1",
                        topic: "office",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Chia ngôi số ít 'Our company plans to + V' khi nói về chiến lược kinh doanh năm tới.",
                        vi: "Công ty chúng mình dự định mở thêm hai chi nhánh nữa vào năm tới.",
                        sampleCasual: "Our company plans to open two more branches next year.",
                        sampleFormal: "Our company plans to open two more branches next year.",
                        ipa: "/ˈaʊər ˈkʌmpəni plænz tuː ˈoʊpən tuː mɔːr ˈbræntʃɪz nekst jɪr/",
                        grammarHint: "Chủ ngữ số ít 'Our company' chia 'plans to' + số nhiều của 'branch' thêm '-es': 'two more branches'.",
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
                                "en": "two more branches",
                                "vi": "thêm hai chi nhánh nữa",
                                "hintForm": "two more branches",
                                "lemma": "two more branches",
                                "hintVi": "thêm hai chi nhánh nữa",
                                "lemmaVi": "thêm hai chi nhánh nữa"
                            },
                            {
                                "en": "next year",
                                "vi": "năm tới",
                                "hintForm": "next year",
                                "lemma": "next year",
                                "hintVi": "năm tới",
                                "lemmaVi": "năm tới"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Our company is planning to open two more branches next year." }
                        ],
                        keywords: ["company", "plans", "open", "two", "more", "branches", "year"],
                        aiExplanation: {
                            "context_summary": "Câu giới thiệu tầm nhìn phát triển công ty rất chuẩn khi trao đổi với đối tác hoặc ứng viên.",
                            "grammar_points": [
                                "Danh từ kết thúc bằng '-ch' như 'branch' khi sang số nhiều thêm '-es' và đọc thêm 1 âm tiết: 'branches' /ˈbræntʃɪz/.",
                                "Cấu trúc 'số đếm + more + danh từ số nhiều' ('two more branches') = thêm hai chi nhánh nữa."
                            ],
                            "native_alternatives": [
                                { "en": "Our company plans to expand with two new branches next year.", "note_vi": "'expand' = mở rộng quy mô, từ vựng kinh doanh rất tốt." }
                            ],
                            "pro_tip": "Phát âm rõ âm /ɪz/ ở cuối 'branches': /ˈbræntʃɪz/."
                        }
                    },
                    {
                        id: "st6_04_12",
                        context: "Tình huống 12/15 • Bày tỏ quyết tâm nắm bắt cơ hội học hỏi",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "negative",
                        explanation: "Dùng phủ định 'I don't want to + V' để nhấn mạnh điều bạn không muốn bỏ lỡ.",
                        vi: "Mình không muốn bỏ lỡ cơ hội tuyệt vời này để học hỏi.",
                        sampleCasual: "I don't want to miss this great opportunity to learn.",
                        sampleFormal: "I do not want to miss this great opportunity to learn.",
                        ipa: "/aɪ doʊnt wɒnt tə mɪs ðɪs ɡreɪt ˌɒpərˈtuːnəti tə lɜːrn/",
                        grammarHint: "Phủ định của 'want to' mượn trợ động từ 'don't': 'I don't want to miss' + 'this great opportunity to learn'.",
                        hints: [
                            {
                                "en": "miss",
                                "vi": "bỏ lỡ",
                                "hintForm": "miss",
                                "lemma": "miss",
                                "hintVi": "bỏ lỡ",
                                "lemmaVi": "bỏ lỡ"
                            },
                            {
                                "en": "great opportunity",
                                "vi": "cơ hội tuyệt vời",
                                "hintForm": "great opportunity",
                                "lemma": "great opportunity",
                                "hintVi": "cơ hội tuyệt vời",
                                "lemmaVi": "cơ hội tuyệt vời"
                            },
                            {
                                "en": "learn",
                                "vi": "học hỏi",
                                "hintForm": "learn",
                                "lemma": "learn",
                                "hintVi": "học hỏi",
                                "lemmaVi": "học hỏi"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I don't want to miss this great chance to learn." }
                        ],
                        keywords: ["don't", "want", "miss", "great", "opportunity", "learn"],
                        aiExplanation: {
                            "context_summary": "Câu nói giàu tinh thần cầu tiến, dùng rất hay cả trong học tập lẫn khi trao đổi về cơ hội công việc.",
                            "grammar_points": [
                                "Cụm kết hợp chuẩn: 'miss an opportunity / miss a chance' (bỏ lỡ một cơ hội).",
                                "Cấu trúc 'opportunity to + V nguyên mẫu' = cơ hội để làm gì ('opportunity to learn')."
                            ],
                            "native_alternatives": [
                                { "en": "I don't want to pass up this great opportunity to learn.", "note_vi": "'pass up' = bỏ qua, để vụt mất cơ hội." }
                            ],
                            "pro_tip": "Phát âm 'opportunity' có 5 âm tiết nhấn âm 3: /ˌɒpərˈtuːnəti/."
                        }
                    },
                    {
                        id: "st6_04_13",
                        context: "Tình huống 13/15 • Trao đổi gọn gàng khi chuẩn bị gọi món ở quán ăn",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "food_shop",
                        tense: "present",
                        form: "negative",
                        explanation: "Dùng phủ định 'We don't plan to + V' để nói trước dự tính chi tiêu/gọi món vừa phải.",
                        vi: "Tối nay chúng mình không định gọi quá nhiều đồ ăn đâu.",
                        sampleCasual: "We don't plan to order too much food tonight.",
                        sampleFormal: "We do not plan to order too much food tonight.",
                        ipa: "/wiː doʊnt plæn tuː ˈɔːrdər tuː mʌtʃ fuːd təˈnaɪt/",
                        grammarHint: "Dùng 'We don't plan to order' + 'too much food' (vì 'food' không đếm được nên dùng 'much', không dùng 'many').",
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
                                "en": "too much food",
                                "vi": "quá nhiều đồ ăn",
                                "hintForm": "too much food",
                                "lemma": "too much food",
                                "hintVi": "quá nhiều đồ ăn",
                                "lemmaVi": "quá nhiều đồ ăn"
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
                            { label: "Tự nhiên khác", en: "We aren't planning to order too much food tonight." }
                        ],
                        keywords: ["don't", "plan", "order", "much", "food", "tonight"],
                        aiExplanation: {
                            "context_summary": "Câu nói đời thường rất tự nhiên khi đi ăn tối nhẹ nhàng và muốn tránh gọi dư thừa.",
                            "grammar_points": [
                                "'food' là danh từ không đếm được nên đi với 'too much' ('too much food'), không dùng 'too many food'.",
                                "Cả 'We don't plan to...' và 'We aren't planning to...' đều mang nghĩa 'Chúng mình không định...'."
                            ],
                            "native_alternatives": [
                                { "en": "We're planning to keep dinner light tonight.", "note_vi": "'keep dinner light' = ăn tối nhẹ nhàng thôi." }
                            ],
                            "pro_tip": "Nếu muốn nói 'quá nhiều món ăn', dùng danh từ đếm được số nhiều 'too many dishes'."
                        }
                    },
                    {
                        id: "st6_04_14",
                        context: "Tình huống 14/15 • Câu hỏi kinh điển của nhà tuyển dụng về mục tiêu nghề nghiệp",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "B1",
                        topic: "interview",
                        tense: "present",
                        form: "question",
                        explanation: "Đặt câu hỏi Wh- với 'hope to': 'What do you hope to + V...?' để hỏi về kỳ vọng và mục tiêu.",
                        vi: "Bạn hy vọng sẽ đạt được điều gì trong vai trò mới này?",
                        sampleCasual: "What do you hope to achieve in this new role?",
                        sampleFormal: "What do you hope to achieve in this new role?",
                        ipa: "/wɒt duː juː hoʊp tuː əˈtʃiːv ɪn ðɪs nuː roʊl/",
                        grammarHint: "Đảo trợ động từ 'do': 'What do you hope to achieve' + giới từ 'in' trước vị trí công việc ('in this new role?').",
                        hints: [
                            {
                                "en": "achieve",
                                "vi": "đạt được",
                                "hintForm": "achieve",
                                "lemma": "achieve",
                                "hintVi": "đạt được",
                                "lemmaVi": "đạt được"
                            },
                            {
                                "en": "new role",
                                "vi": "vai trò mới",
                                "hintForm": "new role",
                                "lemma": "new role",
                                "hintVi": "vai trò mới",
                                "lemmaVi": "vai trò mới"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "What do you hope to accomplish in this new role?" }
                        ],
                        keywords: ["what", "hope", "achieve", "new", "role"],
                        aiExplanation: {
                            "context_summary": "Một trong những câu hỏi phỏng vấn phổ biến nhất để đánh giá định hướng lâu dài của ứng viên.",
                            "grammar_points": [
                                "Giới từ đi với vị trí/vai trò công việc là 'in': 'in this role', 'in this position'.",
                                "Động từ 'achieve' (hoặc 'accomplish') rất chuẩn và sắc gọn khi nói về thành quả công việc."
                            ],
                            "native_alternatives": [
                                { "en": "What are you hoping to achieve in this position?", "note_vi": "Dùng 'position' đồng nghĩa trang trọng với 'role'." }
                            ],
                            "pro_tip": "Phát âm 'achieve' nhấn âm 2 với âm /iː/ dài: /əˈtʃiːv/."
                        }
                    },
                    {
                        id: "st6_04_15",
                        context: "Tình huống 15/15 • Hỏi thăm điểm đến dự kiến cho kỳ nghỉ sắp tới",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "question",
                        explanation: "Đặt câu hỏi 'Where do you plan to + V...?' để hỏi thăm kế hoạch du lịch của bạn bè.",
                        vi: "Bạn dự định sẽ đi du lịch ở đâu trong kỳ nghỉ tới?",
                        sampleCasual: "Where do you plan to travel on your next vacation?",
                        sampleFormal: "Where do you plan to travel on your next vacation?",
                        ipa: "/wer duː juː plæn tə ˈtrævl ɒn jʊr nekst veɪˈkeɪʃn/",
                        grammarHint: "Trật tự câu hỏi: 'Where do you plan to travel' + giới từ 'on' trước 'vacation' ('on your next vacation?').",
                        hints: [
                            {
                                "en": "travel",
                                "vi": "đi du lịch",
                                "hintForm": "travel",
                                "lemma": "travel",
                                "hintVi": "đi du lịch",
                                "lemmaVi": "đi du lịch"
                            },
                            {
                                "en": "next vacation",
                                "vi": "kỳ nghỉ tới",
                                "hintForm": "next vacation",
                                "lemma": "next vacation",
                                "hintVi": "kỳ nghỉ tới",
                                "lemmaVi": "kỳ nghỉ tới"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Where do you plan to go on your next holiday?" }
                        ],
                        keywords: ["where", "plan", "travel", "next", "vacation"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi mở câu chuyện du lịch cực kỳ thoải mái với đồng nghiệp hay bạn bè.",
                            "grammar_points": [
                                "Cụm giới từ cố định với kỳ nghỉ là 'on': 'on vacation', 'on your next vacation', 'on holiday'.",
                                "Không đặt 'to' sau 'Where' trong câu 'Where do you plan to travel?'."
                            ],
                            "native_alternatives": [
                                { "en": "Where are you planning to go for your next vacation?", "note_vi": "Cách hỏi thân mật rất phổ biến trong văn nói hằng ngày." }
                            ],
                            "pro_tip": "Phát âm 'vacation' nhấn âm 2: /veɪˈkeɪʃn/."
                        }
                    }
                ]
            },
            // =========================================================================
            // TRẠM 5: QUYẾT ĐỊNH TỨC THÌ, LỜI HỨA & DỰ ĐOÁN (WILL / WON'T)
            // =========================================================================
            {
                id: "struct_will_wont_decisions_promises_predictions",
                number: 35,
                stageId: "stage_6",
                stage: "Chặng 6: Kế hoạch, Dự định & Tương lai",
                orderInStage: 5,
                level: "A2",
                topics: ["daily", "office", "food_shop", "travel", "interview"],
                title: "Quyết định tức thì, Lời hứa & Dự đoán (Will / Won't)",
                shortName: "Quyết định tức thì & Lời hứa (Will / Won't)",
                formula: "(+) S + will ('ll) + V  |  (-) S + won't + V  |  (?) (Wh-) + Will + S + V?",
                description: "Dùng để đưa ra quyết định ngay tại thời điểm nói (gọi món, ngỏ ý giúp ngay), cam kết lời hứa và nêu dự đoán dựa trên suy nghĩ cá nhân.",
                tips: [
                    "Khác với 'be going to' (đã tính trước), 'will / 'll' dùng khi bạn vừa nảy ra quyết định ngay lúc nói (như nhìn thực đơn rồi gọi món, thấy cửa reo liền đứng dậy mở).",
                    "Sau 'will / won't' động từ chính LUÔN ở dạng nguyên mẫu không 'to' và giữ nguyên cho mọi chủ ngữ ('She will help', 'It won't take long').",
                    "Trong mệnh đề thời gian đi kèm 'as soon as / when / before' nói về tương lai, dùng HIỆN TẠI ĐƠN chứ không lặp lại 'will' ('as soon as I arrive', không viết 'as soon as I will arrive')."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st6_05_01",
                        context: "Tình huống 1/15 • Chọn món ngay tại quầy quán cà phê",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "food_shop",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Dùng 'I'll have...' — mẫu câu bản xứ chuẩn nhất khi chốt gọi đồ ăn, thức uống ngay tại quán.",
                        vi: "Cho mình gọi một ly trà chanh đá và một chiếc bánh mì kẹp nhé.",
                        sampleCasual: "I'll have an iced lemon tea and a sandwich, please.",
                        sampleFormal: "I will have an iced lemon tea and a sandwich, please.",
                        ipa: "/aɪl hæv ən aɪst ˈlemən tiː ənd ə ˈsænwɪtʃ pliːz/",
                        grammarHint: "Quyết định gọi món ngay tại bàn dùng 'I'll have' + 'an iced lemon tea' (dùng 'an' trước 'iced') + 'and a sandwich, please'.",
                        hints: [
                            {
                                "en": "iced lemon tea",
                                "vi": "trà chanh đá",
                                "hintForm": "iced lemon tea",
                                "lemma": "iced lemon tea",
                                "hintVi": "trà chanh đá",
                                "lemmaVi": "trà chanh đá"
                            },
                            {
                                "en": "sandwich",
                                "vi": "bánh mì kẹp",
                                "hintForm": "sandwich",
                                "lemma": "sandwich",
                                "hintVi": "bánh mì kẹp",
                                "lemmaVi": "bánh mì kẹp"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I'll get an iced lemon tea and a sandwich, please." }
                        ],
                        keywords: ["i'll", "have", "iced", "lemon", "tea", "sandwich", "please"],
                        aiExplanation: {
                            "context_summary": "Câu gọi món cực kỳ tự nhiên ở nhà hàng hay quán cà phê khi bạn vừa xem xong thực đơn.",
                            "grammar_points": [
                                "Khi gọi món ngay lúc nói, người bản xứ dùng 'I'll have...' (quyết định tức thì) chứ không dùng 'I'm going to have...'.",
                                "'iced' mang nghĩa 'có đá / ướp lạnh' (thêm '-ed'), bắt đầu bằng nguyên âm /aɪ/ nên dùng 'an iced lemon tea'."
                            ],
                            "native_alternatives": [
                                { "en": "Could I get an iced lemon tea and a sandwich, please?", "note_vi": "Cách gọi món lịch sự tương đương rất phổ biến ở Mỹ." }
                            ],
                            "pro_tip": "Phát âm 'sandwich' thường đọc lướt nhẹ chữ 'd': /ˈsænwɪtʃ/."
                        }
                    },
                    {
                        id: "st6_05_02",
                        context: "Tình huống 2/15 • Phản xạ ngay khi thấy điện thoại đổ chuông",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "daily",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Dùng 'so I'll + V' để diễn tả hành động quyết định làm ngay lập tức theo tình huống vừa xảy ra.",
                        vi: "Điện thoại đang reo kìa, nên để mình nghe máy ngay bây giờ.",
                        sampleCasual: "The phone is ringing, so I'll answer it right now.",
                        sampleFormal: "The phone is ringing, so I will answer it right now.",
                        ipa: "/ðə foʊn ɪz ˈrɪŋɪŋ soʊ aɪl ˈænsər ɪt raɪt naʊ/",
                        grammarHint: "Vế đầu dùng Hiện tại tiếp diễn ('The phone is ringing') + vế quyết định ngay lúc nói dùng 'so I'll answer it right now'.",
                        hints: [
                            {
                                "en": "ringing",
                                "vi": "đang reo, đổ chuông",
                                "hintForm": "ringing",
                                "lemma": "ringing",
                                "hintVi": "đang reo, đổ chuông",
                                "lemmaVi": "đang reo, đổ chuông"
                            },
                            {
                                "en": "answer",
                                "vi": "nghe máy, trả lời",
                                "hintForm": "answer",
                                "lemma": "answer",
                                "hintVi": "nghe máy, trả lời",
                                "lemmaVi": "nghe máy, trả lời"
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
                            { label: "Tự nhiên khác", en: "The phone is ringing, so I'll get it right now." }
                        ],
                        keywords: ["phone", "ringing", "i'll", "answer", "right", "now"],
                        aiExplanation: {
                            "context_summary": "Tình huống kinh điển thể hiện rõ nhất sắc thái quyết định tức thì của 'will / 'll'.",
                            "grammar_points": [
                                "Nghe máy điện thoại hoặc ra mở cửa đều dùng rất tự nhiên với động từ 'answer' ('answer the phone / door') hoặc 'get' ('I'll get it').",
                                "Luôn ưu tiên rút gọn 'I will' → 'I'll' (/aɪl/) trong văn nói đời thường."
                            ],
                            "native_alternatives": [
                                { "en": "The phone's ringing — I'll grab it!", "note_vi": "'I'll grab it' = Để mình chạy ra nghe/lấy cho, cực kỳ đời thường." }
                            ],
                            "pro_tip": "Chữ 'w' trong 'answer' hoàn toàn CÂM — đọc là /ˈænsər/."
                        }
                    },
                    {
                        id: "st6_05_03",
                        context: "Tình huống 3/15 • Phản hồi nhanh cho đồng nghiệp sau cuộc họp",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "office",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Dùng 'I'll send you...' để chủ động cam kết gửi tài liệu ngay sau khi kết thúc trao đổi.",
                        vi: "Mình sẽ gửi cho bạn bản tóm tắt cuộc họp ngay sau bữa trưa.",
                        sampleCasual: "I'll send you the meeting summary right after lunch.",
                        sampleFormal: "I will send you the meeting summary right after lunch.",
                        ipa: "/aɪl send juː ðə ˈmiːtɪŋ ˈsʌməri raɪt ˈæftər lʌntʃ/",
                        grammarHint: "Dùng 'I'll send you' (không thêm 'to' giữa 'send' và 'you') + 'the meeting summary right after lunch'.",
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
                                "en": "meeting summary",
                                "vi": "bản tóm tắt cuộc họp",
                                "hintForm": "meeting summary",
                                "lemma": "meeting summary",
                                "hintVi": "bản tóm tắt cuộc họp",
                                "lemmaVi": "bản tóm tắt cuộc họp"
                            },
                            {
                                "en": "right after lunch",
                                "vi": "ngay sau bữa trưa",
                                "hintForm": "right after lunch",
                                "lemma": "right after lunch",
                                "hintVi": "ngay sau bữa trưa",
                                "lemmaVi": "ngay sau bữa trưa"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I'll email you the meeting summary right after lunch." }
                        ],
                        keywords: ["i'll", "send", "meeting", "summary", "right", "after", "lunch"],
                        aiExplanation: {
                            "context_summary": "Câu chốt việc gọn gàng, đáng tin cậy ở môi trường văn phòng khi vừa tan họp.",
                            "grammar_points": [
                                "'right after + mốc thời gian/sự kiện' mang nghĩa 'ngay lập tức sau khi...' ('right after lunch', 'right after work').",
                                "Cụm danh từ ghép 'meeting summary' đặt danh từ phụ 'meeting' trước danh từ chính 'summary'."
                            ],
                            "native_alternatives": [
                                { "en": "I'll shoot over the meeting recap right after lunch.", "note_vi": "'meeting recap' = bản tóm tắt nhanh cuộc họp, rất phổ biến ở công sở." }
                            ],
                            "pro_tip": "Phát âm 'summary' nhấn âm 1: /ˈsʌməri/."
                        }
                    },
                    {
                        id: "st6_05_04",
                        context: "Tình huống 4/15 • Chủ động xách đồ giúp bạn ngay lúc nhìn thấy",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "travel",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Dùng 'I'll carry it...' để đưa ra lời đề nghị giúp đỡ tức thì đầy thiện chí.",
                        vi: "Chiếc vali đó trông nặng quá, để mình xách nó lên tầng trên giúp bạn nhé.",
                        sampleCasual: "That suitcase looks heavy, so I'll carry it upstairs for you.",
                        sampleFormal: "That suitcase looks heavy, so I will carry it upstairs for you.",
                        ipa: "/ðæt ˈsuːtkeɪs lʊks ˈhevi soʊ aɪl ˈkæri ɪt ˌʌpˈsterz fər juː/",
                        grammarHint: "Dùng 'looks heavy' (tính từ sau 'look') + 'so I'll carry it upstairs for you' (không thêm 'to' trước 'upstairs').",
                        hints: [
                            {
                                "en": "suitcase",
                                "vi": "chiếc vali",
                                "hintForm": "suitcase",
                                "lemma": "suitcase",
                                "hintVi": "chiếc vali",
                                "lemmaVi": "chiếc vali"
                            },
                            {
                                "en": "heavy",
                                "vi": "nặng",
                                "hintForm": "heavy",
                                "lemma": "heavy",
                                "hintVi": "nặng",
                                "lemmaVi": "nặng"
                            },
                            {
                                "en": "upstairs",
                                "vi": "lên tầng trên",
                                "hintForm": "upstairs",
                                "lemma": "upstairs",
                                "hintVi": "lên tầng trên",
                                "lemmaVi": "lên tầng trên"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "That suitcase looks heavy, so I'll take it upstairs for you." }
                        ],
                        keywords: ["suitcase", "looks", "heavy", "i'll", "carry", "upstairs"],
                        aiExplanation: {
                            "context_summary": "Câu ngỏ ý giúp đỡ tự phát rất lịch sự khi thấy người thân, bạn bè hoặc du khách mang vali nặng.",
                            "grammar_points": [
                                "'upstairs' (tầng trên) và 'downstairs' (tầng dưới) là trạng từ chỉ hướng nên đi thẳng sau động từ mà KHÔNG cần giới từ 'to'.",
                                "Chủ ngữ số ít 'That suitcase' chia 'looks' thêm '-s'."
                            ],
                            "native_alternatives": [
                                { "en": "Let me grab that heavy suitcase and bring it upstairs for you.", "note_vi": "Cách nói thân thiện, tự nhiên kiểu bản xứ." }
                            ],
                            "pro_tip": "Phát âm 'suitcase' đọc gọn /ˈsuːtkeɪs/ (âm /uː/ dài, không đọc 'suýt-cây')."
                        }
                    },
                    {
                        id: "st6_05_05",
                        context: "Tình huống 5/15 • Nảy ra ý mua thêm đồ khi thấy tủ lạnh hết sữa",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "daily",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Kết hợp cụm 'be out of + đồ dùng' (hết sạch) với quyết định tức thì 'so I'll buy...'.",
                        vi: "Nhà mình hết sữa rồi, nên mình sẽ mua một hộp trên đường về nhà.",
                        sampleCasual: "We're out of milk, so I'll buy a carton on my way home.",
                        sampleFormal: "We are out of milk, so I will buy a carton on my way home.",
                        ipa: "/wɪr aʊt əv mɪlk soʊ aɪl baɪ ə ˈkɑːrtn ɒn maɪ weɪ hoʊm/",
                        grammarHint: "Hết đồ dùng cụm 'be out of milk' + 'so I'll buy a carton' + cụm cố định 'on my way home' (không thêm 'to' trước 'home').",
                        hints: [
                            {
                                "en": "out of milk",
                                "vi": "hết sữa",
                                "hintForm": "out of milk",
                                "lemma": "out of milk",
                                "hintVi": "hết sữa",
                                "lemmaVi": "hết sữa"
                            },
                            {
                                "en": "carton",
                                "vi": "hộp giấy (đựng sữa)",
                                "hintForm": "carton",
                                "lemma": "carton",
                                "hintVi": "hộp giấy (đựng sữa)",
                                "lemmaVi": "hộp giấy (đựng sữa)"
                            },
                            {
                                "en": "on my way home",
                                "vi": "trên đường về nhà",
                                "hintForm": "on my way home",
                                "lemma": "on my way home",
                                "hintVi": "trên đường về nhà",
                                "lemmaVi": "trên đường về nhà"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "We're out of milk, so I'll pick up a carton on my way home." }
                        ],
                        keywords: ["out", "milk", "i'll", "buy", "carton", "way", "home"],
                        aiExplanation: {
                            "context_summary": "Câu giao tiếp gia đình siêu đời thực, đồng thời rèn hai cụm từ bản xứ cực hay: 'out of' và 'on my way home'.",
                            "grammar_points": [
                                "'be out of [thứ gì]' = hết sạch không còn chút nào ('out of milk', 'out of coffee', 'out of time').",
                                "Cụm 'on my way home' không bao giờ thêm 'to' trước 'home' (nhưng đến nơi khác thì có 'to': 'on my way to work')."
                            ],
                            "native_alternatives": [
                                { "en": "We ran out of milk, so I'll grab some on my way back.", "note_vi": "'run out of' nhấn mạnh hành động vừa dùng cạn hết." }
                            ],
                            "pro_tip": "Đơn vị hộp giấy cho sữa hoặc nước ép là 'a carton of milk / orange juice'."
                        }
                    },
                    {
                        id: "st6_05_06",
                        context: "Tình huống 6/15 • Hứa báo tin an toàn cho người thân trước chuyến bay",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "travel",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Dùng 'I promise I'll + V' kèm mệnh đề thời gian 'as soon as + Hiện tại đơn'.",
                        vi: "Mình hứa sẽ nhắn tin cho bạn ngay khi mình đến sân bay.",
                        sampleCasual: "I promise I'll text you as soon as I arrive at the airport.",
                        sampleFormal: "I promise I will text you as soon as I arrive at the airport.",
                        ipa: "/aɪ ˈprɒmɪs aɪl tekst juː æz suːn æz aɪ əˈraɪv æt ði ˈerpɔːrt/",
                        grammarHint: "Sau 'as soon as' dùng HIỆN TẠI ĐƠN ('I arrive', KHÔNG viết 'I will arrive') + 'at the airport'.",
                        hints: [
                            {
                                "en": "promise",
                                "vi": "hứa",
                                "hintForm": "promise",
                                "lemma": "promise",
                                "hintVi": "hứa",
                                "lemmaVi": "hứa"
                            },
                            {
                                "en": "as soon as",
                                "vi": "ngay khi",
                                "hintForm": "as soon as",
                                "lemma": "as soon as",
                                "hintVi": "ngay khi",
                                "lemmaVi": "ngay khi"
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
                            { label: "Tự nhiên khác", en: "I promise I'll message you as soon as I get to the airport." }
                        ],
                        keywords: ["promise", "i'll", "text", "soon", "arrive", "airport"],
                        aiExplanation: {
                            "context_summary": "Câu trấn an ấm áp dành cho người thân hoặc bạn bè mỗi khi bạn đi công tác hay du lịch xa.",
                            "grammar_points": [
                                "Quy tắc ngữ pháp rất hay bị sai: trong mệnh đề bắt đầu bằng 'as soon as / when / until', luôn chia Hiện tại đơn để nói về tương lai ('as soon as I arrive').",
                                "Động từ 'text' (nhắn tin điện thoại) đi thẳng với người nhận: 'text you'."
                            ],
                            "native_alternatives": [
                                { "en": "I promise I'll shoot you a text the moment I land.", "note_vi": "'the moment I land' = ngay khoảnh khắc máy bay hạ cánh." }
                            ],
                            "pro_tip": "Phát âm 'promise' nhấn âm 1 với âm cuối /s/: /ˈprɒmɪs/ (không đọc 'pờ-rô-mai')."
                        }
                    },
                    {
                        id: "st6_05_07",
                        context: "Tình huống 7/15 • Cam kết phản hồi tiến độ với khách hàng",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "B1",
                        topic: "office",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Dùng 'We'll keep you updated as soon as + Hiện tại đơn' trong giao tiếp chăm sóc khách hàng.",
                        vi: "Chúng mình sẽ cập nhật cho bạn ngay khi có thông tin mới.",
                        sampleCasual: "We'll keep you updated as soon as we get new information.",
                        sampleFormal: "We will keep you updated as soon as we receive new information.",
                        ipa: "/wiːl kiːp juː ˌʌpˈdeɪtɪd æz suːn æz wiː ɡet nuː ˌɪnfərˈmeɪʃn/",
                        grammarHint: "Dùng cụm công sở chuẩn 'keep you updated' + 'as soon as we get' (Hiện tại đơn) + 'new information' (không thêm '-s').",
                        hints: [
                            {
                                "en": "keep you updated",
                                "vi": "cập nhật thông tin cho bạn",
                                "hintForm": "keep you updated",
                                "lemma": "keep you updated",
                                "hintVi": "cập nhật thông tin cho bạn",
                                "lemmaVi": "cập nhật thông tin cho bạn"
                            },
                            {
                                "en": "as soon as",
                                "vi": "ngay khi",
                                "hintForm": "as soon as",
                                "lemma": "as soon as",
                                "hintVi": "ngay khi",
                                "lemmaVi": "ngay khi"
                            },
                            {
                                "en": "new information",
                                "vi": "thông tin mới",
                                "hintForm": "new information",
                                "lemma": "new information",
                                "hintVi": "thông tin mới",
                                "lemmaVi": "thông tin mới"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "We'll keep you informed as soon as we get new information." }
                        ],
                        keywords: ["we'll", "keep", "updated", "soon", "get", "new", "information"],
                        aiExplanation: {
                            "context_summary": "Câu cam kết chuyên nghiệp cực kỳ hữu ích khi viết email hoặc trao đổi tiến độ với đối tác, khách hàng.",
                            "grammar_points": [
                                "Cấu trúc 'keep + [người] + updated / informed' = liên tục cập nhật tình hình cho ai đó.",
                                "'information' là danh từ KHÔNG đếm được — không thêm '-s', không dùng 'an information'."
                            ],
                            "native_alternatives": [
                                { "en": "We'll keep you in the loop as soon as there's any update.", "note_vi": "'keep someone in the loop' = luôn báo tình hình để họ nắm sát." }
                            ],
                            "pro_tip": "Nhớ rút gọn gọn gàng khi nói: 'We will' → 'We'll' (/wiːl/)."
                        }
                    },
                    {
                        id: "st6_05_08",
                        context: "Tình huống 8/15 • Giữ lời hứa bảo mật chuyện riêng của bạn thân",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "daily",
                        tense: "future",
                        form: "negative",
                        explanation: "Dùng phủ định 'I won't + V' để đưa ra lời hứa sẽ không làm điều gì đó.",
                        vi: "Đừng lo lắng, mình sẽ không chia sẻ bí mật của bạn với bất kỳ ai đâu.",
                        sampleCasual: "Don't worry, I won't share your secret with anyone.",
                        sampleFormal: "Do not worry, I will not share your secret with anyone.",
                        ipa: "/doʊnt ˈwɜːri aɪ woʊnt ʃer jʊr ˈsiːkrət wɪð ˈeniwʌn/",
                        grammarHint: "Phủ định của 'will' là 'won't' ('I won't share') + 'your secret with anyone' (dùng 'anyone' trong câu phủ định).",
                        hints: [
                            {
                                "en": "worry",
                                "vi": "lo lắng",
                                "hintForm": "worry",
                                "lemma": "worry",
                                "hintVi": "lo lắng",
                                "lemmaVi": "lo lắng"
                            },
                            {
                                "en": "share",
                                "vi": "chia sẻ, tiết lộ",
                                "hintForm": "share",
                                "lemma": "share",
                                "hintVi": "chia sẻ, tiết lộ",
                                "lemmaVi": "chia sẻ, tiết lộ"
                            },
                            {
                                "en": "secret",
                                "vi": "bí mật",
                                "hintForm": "secret",
                                "lemma": "secret",
                                "hintVi": "bí mật",
                                "lemmaVi": "bí mật"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Don't worry, I won't tell anyone your secret." }
                        ],
                        keywords: ["don't", "worry", "won't", "share", "secret", "anyone"],
                        aiExplanation: {
                            "context_summary": "Câu nói tạo sự tin cậy tuyệt đối khi bạn bè tâm sự chuyện riêng tư.",
                            "grammar_points": [
                                "'won't' là viết tắt của 'will not', đi trực tiếp với động từ nguyên mẫu ('won't share').",
                                "Trong câu phủ định, dùng 'anyone' (bất kỳ ai) thay vì 'someone'."
                            ],
                            "native_alternatives": [
                                { "en": "Don't worry, your secret is safe with me.", "note_vi": "Thành ngữ cực kỳ tự nhiên: Bí mật của bạn an toàn ở chỗ mình rồi." }
                            ],
                            "pro_tip": "Phân biệt phát âm cực quan trọng: 'won't' /woʊnt/ (sẽ không — tròn môi âm /oʊ/) khác với 'want' /wɒnt/ (muốn — mở miệng âm /ɒ/)."
                        }
                    },
                    {
                        id: "st6_05_09",
                        context: "Tình huống 9/15 • Khẳng định với đồng nghiệp sẽ đi họp đúng giờ",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "office",
                        tense: "future",
                        form: "negative",
                        explanation: "Dùng 'I won't be + tính từ' để hứa chắc chắn sẽ không lặp lại sơ suất cũ.",
                        vi: "Lần này mình sẽ không đến muộn cuộc họp đâu.",
                        sampleCasual: "I won't be late for the meeting this time.",
                        sampleFormal: "I will not be late for the meeting this time.",
                        ipa: "/aɪ woʊnt biː leɪt fər ðə ˈmiːtɪŋ ðɪs taɪm/",
                        grammarHint: "Vì 'late' là tính từ nên BẮT BUỘC có động từ nguyên mẫu 'be' sau 'won't': 'I won't be late for the meeting this time'.",
                        hints: [
                            {
                                "en": "late for the meeting",
                                "vi": "muộn cuộc họp",
                                "hintForm": "late for the meeting",
                                "lemma": "late for the meeting",
                                "hintVi": "muộn cuộc họp",
                                "lemmaVi": "muộn cuộc họp"
                            },
                            {
                                "en": "this time",
                                "vi": "lần này",
                                "hintForm": "this time",
                                "lemma": "this time",
                                "hintVi": "lần này",
                                "lemmaVi": "lần này"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I promise I won't be late for the meeting this time." }
                        ],
                        keywords: ["won't", "be", "late", "meeting", "this", "time"],
                        aiExplanation: {
                            "context_summary": "Câu cam kết ngắn gọn, dễ dùng hằng ngày trong công việc lẫn học tập.",
                            "grammar_points": [
                                "Lỗi rất hay gặp: quên chữ 'be' trước tính từ ('I won't late' là SAI — phải là 'I won't be late').",
                                "Cụm giới từ chuẩn: 'be late for [sự kiện]' ('late for work', 'late for class', 'late for the meeting')."
                            ],
                            "native_alternatives": [
                                { "en": "I'll make sure I'm on time for the meeting this time.", "note_vi": "Diễn đạt theo chiều khẳng định nghe chủ động và chắc chắn hơn." }
                            ],
                            "pro_tip": "Luôn nhớ: sau 'will / won't' trước tính từ hoặc danh từ phải có 'be' ('will be ready', 'won't be late')."
                        }
                    },
                    {
                        id: "st6_05_10",
                        context: "Tình huống 10/15 • Nêu nhận định tích cực về mẫu thiết kế sản phẩm mới",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "B1",
                        topic: "office",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Dùng 'I think ... will + V' để đưa ra dự đoán dựa trên quan điểm và đánh giá cá nhân.",
                        vi: "Mình nghĩ thiết kế mới này sẽ thu hút nhiều khách hàng trẻ hơn.",
                        sampleCasual: "I think this new design will attract more young customers.",
                        sampleFormal: "I think this new design will attract more young customers.",
                        ipa: "/aɪ θɪŋk ðɪs nuː dɪˈzaɪn wɪl əˈtrækt mɔːr jʌŋ ˈkʌstəmərz/",
                        grammarHint: "Dự đoán theo quan điểm cá nhân dùng 'I think ... will attract' + 'more young customers' (số nhiều 'customers').",
                        hints: [
                            {
                                "en": "new design",
                                "vi": "thiết kế mới",
                                "hintForm": "new design",
                                "lemma": "new design",
                                "hintVi": "thiết kế mới",
                                "lemmaVi": "thiết kế mới"
                            },
                            {
                                "en": "attract",
                                "vi": "thu hút",
                                "hintForm": "attract",
                                "lemma": "attract",
                                "hintVi": "thu hút",
                                "lemmaVi": "thu hút"
                            },
                            {
                                "en": "young customers",
                                "vi": "khách hàng trẻ",
                                "hintForm": "young customers",
                                "lemma": "young customers",
                                "hintVi": "khách hàng trẻ",
                                "lemmaVi": "khách hàng trẻ"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I think this new design will bring in more young customers." }
                        ],
                        keywords: ["think", "new", "design", "will", "attract", "young", "customers"],
                        aiExplanation: {
                            "context_summary": "Câu đóng góp ý kiến rất thuyết phục trong buổi họp sản phẩm hay marketing.",
                            "grammar_points": [
                                "Khi đưa ra dự đoán dựa trên niềm tin hoặc nhận định cá nhân (không phải bằng chứng vật lý trước mắt), tiếng Anh ưu tiên dùng 'I think / I believe ... will + V'.",
                                "Động từ 'attract' đi trực tiếp với tân ngữ ('attract more young customers')."
                            ],
                            "native_alternatives": [
                                { "en": "I think this new design will really appeal to younger customers.", "note_vi": "'appeal to' = hấp dẫn, đánh trúng gu của nhóm khách hàng nào đó." }
                            ],
                            "pro_tip": "Phát âm 'design' nhấn âm 2 với âm /z/ và chữ 'g' câm: /dɪˈzaɪn/."
                        }
                    },
                    {
                        id: "st6_05_11",
                        context: "Tình huống 11/15 • Trấn an người đi cùng về thời gian di chuyển",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "travel",
                        tense: "future",
                        form: "negative",
                        explanation: "Dùng 'won't take long' để dự đoán một chuyến đi hay việc làm sẽ diễn ra nhanh chóng.",
                        vi: "Chuyến đi xe sẽ không mất nhiều thời gian vì đường hôm nay khá thông thoáng.",
                        sampleCasual: "The drive won't take long because the roads are quite clear today.",
                        sampleFormal: "The drive will not take long because the roads are quite clear today.",
                        ipa: "/ðə draɪv woʊnt teɪk lɒŋ bɪˈkɒz ðə roʊdz ɑːr kwaɪt klɪr təˈdeɪ/",
                        grammarHint: "Dùng cụm bản xứ gọn 'won't take long' (sẽ không mất lâu) + 'the roads are quite clear today'.",
                        hints: [
                            {
                                "en": "take long",
                                "vi": "mất nhiều thời gian",
                                "hintForm": "take long",
                                "lemma": "take long",
                                "hintVi": "mất nhiều thời gian",
                                "lemmaVi": "mất nhiều thời gian"
                            },
                            {
                                "en": "roads",
                                "vi": "đường xá",
                                "hintForm": "roads",
                                "lemma": "roads",
                                "hintVi": "đường xá",
                                "lemmaVi": "đường xá"
                            },
                            {
                                "en": "quite clear",
                                "vi": "khá thông thoáng",
                                "hintForm": "quite clear",
                                "lemma": "quite clear",
                                "hintVi": "khá thông thoáng",
                                "lemmaVi": "khá thông thoáng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "The drive won't take long because the roads are pretty clear today." }
                        ],
                        keywords: ["drive", "won't", "take", "long", "roads", "quite", "clear"],
                        aiExplanation: {
                            "context_summary": "Câu nói nhẹ nhàng giúp người đi cùng yên tâm khi bắt đầu hành trình bằng ô tô.",
                            "grammar_points": [
                                "'take long' (mất thời gian lâu) rất hay dùng trong câu phủ định và câu hỏi ('It won't take long', 'Will it take long?').",
                                "'the drive' dùng như danh từ mang nghĩa 'chuyến đi bằng xe'."
                            ],
                            "native_alternatives": [
                                { "en": "It won't be a long drive — traffic is really light today.", "note_vi": "'traffic is light' = đường vắng, ít xe cộ." }
                            ],
                            "pro_tip": "Ghi nhớ câu ngắn siêu tiện 'It won't take long!' (Sẽ không mất lâu đâu!) để dùng mọi lúc."
                        }
                    },
                    {
                        id: "st6_05_12",
                        context: "Tình huống 12/15 • Khẳng định giá trị bản thân trong buổi phỏng vấn",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "B1",
                        topic: "interview",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Dùng 'I believe ... will help me + V' để thể hiện sự tự tin thuyết phục nhà tuyển dụng.",
                        vi: "Mình tin rằng kinh nghiệm này sẽ giúp mình đóng góp hiệu quả cho nhóm.",
                        sampleCasual: "I believe this experience will help me contribute effectively to the team.",
                        sampleFormal: "I believe this experience will help me contribute effectively to the team.",
                        ipa: "/aɪ bɪˈliːv ðɪs ɪkˈspɪriəns wɪl help miː kənˈtrɪbjuːt ɪˈfektɪvli tə ðə tiːm/",
                        grammarHint: "Dùng 'I believe this experience will help me contribute' + trạng từ 'effectively' + 'to the team'.",
                        hints: [
                            {
                                "en": "believe",
                                "vi": "tin rằng",
                                "hintForm": "believe",
                                "lemma": "believe",
                                "hintVi": "tin rằng",
                                "lemmaVi": "tin rằng"
                            },
                            {
                                "en": "experience",
                                "vi": "kinh nghiệm",
                                "hintForm": "experience",
                                "lemma": "experience",
                                "hintVi": "kinh nghiệm",
                                "lemmaVi": "kinh nghiệm"
                            },
                            {
                                "en": "effectively",
                                "vi": "một cách hiệu quả",
                                "hintForm": "effectively",
                                "lemma": "effectively",
                                "hintVi": "một cách hiệu quả",
                                "lemmaVi": "một cách hiệu quả"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I believe this experience will help me contribute well to the team." }
                        ],
                        keywords: ["believe", "experience", "will", "help", "contribute", "effectively", "team"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu chuẩn mực để khép lại phần giới thiệu bản thân hoặc trả lời câu hỏi 'Tại sao chúng tôi nên chọn bạn?'.",
                            "grammar_points": [
                                "'I believe...' mang sắc thái trang trọng và tự tin hơn 'I think...' khi đi phỏng vấn.",
                                "Sau 'help me' dùng động từ nguyên mẫu 'contribute', bổ nghĩa bởi trạng từ 'effectively' rồi nối 'to the team'."
                            ],
                            "native_alternatives": [
                                { "en": "I'm confident this background will help me make a strong contribution to the team.", "note_vi": "'I'm confident...' thể hiện phong thái chững chạc của ứng viên có kinh nghiệm." }
                            ],
                            "pro_tip": "Phát âm 'effectively' nhấn âm 2: /ɪˈfektɪvli/."
                        }
                    },
                    {
                        id: "st6_05_13",
                        context: "Tình huống 13/15 • Nhờ người nhà nhắc lịch gọi điện quan trọng",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "daily",
                        tense: "future",
                        form: "question",
                        explanation: "Dùng 'Will you + V nguyên mẫu?' để nhờ vả nhẹ nhàng hoặc hỏi xác nhận một việc sắp tới.",
                        vi: "Chiều nay bạn sẽ nhắc mình gọi cho bác sĩ chứ?",
                        sampleCasual: "Will you remind me to call the doctor this afternoon?",
                        sampleFormal: "Will you please remind me to call the doctor this afternoon?",
                        ipa: "/wɪl juː rɪˈmaɪnd miː tə kɔːl ðə ˈdɒktər ðɪs ˌæftərˈnuːn/",
                        grammarHint: "Cấu trúc cố định: 'remind + [người] + to + V' ('remind me to call the doctor') + 'this afternoon?'.",
                        hints: [
                            {
                                "en": "remind",
                                "vi": "nhắc nhở",
                                "hintForm": "remind",
                                "lemma": "remind",
                                "hintVi": "nhắc nhở",
                                "lemmaVi": "nhắc nhở"
                            },
                            {
                                "en": "call the doctor",
                                "vi": "gọi cho bác sĩ",
                                "hintForm": "call the doctor",
                                "lemma": "call the doctor",
                                "hintVi": "gọi cho bác sĩ",
                                "lemmaVi": "gọi cho bác sĩ"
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
                            { label: "Tự nhiên khác", en: "Could you remind me to call the doctor this afternoon?" }
                        ],
                        keywords: ["will", "remind", "call", "doctor", "afternoon"],
                        aiExplanation: {
                            "context_summary": "Câu nhờ nhắc việc cực kỳ quen thuộc giữa người thân hoặc đồng nghiệp thân thiết.",
                            "grammar_points": [
                                "Phân biệt hai từ cực hay nhầm: 'remember' (tự mình nhớ) ≠ 'remind someone to V' (nhắc người khác làm gì).",
                                "Đảo 'Will' lên đầu câu trước chủ ngữ 'you': 'Will you remind me...?'."
                            ],
                            "native_alternatives": [
                                { "en": "Can you give me a quick reminder to call the doctor this afternoon?", "note_vi": "'give someone a reminder' = nhắc nhẹ ai đó một tiếng." }
                            ],
                            "pro_tip": "Phát âm 'remind' nhấn âm 2: /rɪˈmaɪnd/."
                        }
                    },
                    {
                        id: "st6_05_14",
                        context: "Tình huống 14/15 • Hỏi nhóm kỹ thuật thời điểm hoàn thành bản cập nhật",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "B1",
                        topic: "office",
                        tense: "future",
                        form: "question",
                        explanation: "Đặt câu hỏi Wh- với 'will ... be + tính từ': 'When will [thứ gì] be ready?'.",
                        vi: "Bản cập nhật phần mềm mới sẽ sẵn sàng vào khi nào?",
                        sampleCasual: "When will the new software update be ready?",
                        sampleFormal: "When will the new software update be ready?",
                        ipa: "/wen wɪl ðə nuː ˈsɒftwer ˈʌpdeɪt biː ˈredi/",
                        grammarHint: "Nhớ đảo 'will' lên trước chủ ngữ và giữ nguyên mẫu 'be' trước tính từ 'ready': 'When will the new software update be ready?'.",
                        hints: [
                            {
                                "en": "software update",
                                "vi": "bản cập nhật phần mềm",
                                "hintForm": "software update",
                                "lemma": "software update",
                                "hintVi": "bản cập nhật phần mềm",
                                "lemmaVi": "bản cập nhật phần mềm"
                            },
                            {
                                "en": "ready",
                                "vi": "sẵn sàng",
                                "hintForm": "ready",
                                "lemma": "ready",
                                "hintVi": "sẵn sàng",
                                "lemmaVi": "sẵn sàng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "When will the new software update be available?" }
                        ],
                        keywords: ["when", "will", "new", "software", "update", "ready"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi ngắn gọn, rõ trọng tâm dùng hằng ngày khi theo dõi tiến độ kỹ thuật hay đơn hàng.",
                            "grammar_points": [
                                "Trật tự câu hỏi Wh- với 'will': Wh- + will + S + V nguyên mẫu (ở đây là 'be ready')?",
                                "Danh từ 'update' (bản cập nhật) nhấn âm 1 (/ˈʌpdeɪt/), còn động từ 'update' (cập nhật) thường nhấn âm 2 (/ʌpˈdeɪt/)."
                            ],
                            "native_alternatives": [
                                { "en": "When will the new software update go live?", "note_vi": "'go live' = chính thức phát hành chạy thực tế." }
                            ],
                            "pro_tip": "Áp dụng nhanh khung 'When will ... be ready?' cho mọi tình huống: 'When will dinner be ready?', 'When will the report be ready?'."
                        }
                    },
                    {
                        id: "st6_05_15",
                        context: "Tình huống 15/15 • Hỏi cửa hàng xác nhận thời gian giao đơn hàng",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "food_shop",
                        tense: "future",
                        form: "question",
                        explanation: "Dùng câu hỏi Yes/No 'Will [đơn hàng] arrive before...?' để kiểm tra mốc giao nhận.",
                        vi: "Đơn hàng trực tuyến của mình sẽ đến trước chiều thứ Sáu chứ?",
                        sampleCasual: "Will my online order arrive before Friday afternoon?",
                        sampleFormal: "Will my online order arrive before Friday afternoon?",
                        ipa: "/wɪl maɪ ˈɒnlaɪn ˈɔːrdər əˈraɪv bɪˈfɔːr ˈfraɪdeɪ ˌæftərˈnuːn/",
                        grammarHint: "Đảo 'Will' lên trước chủ ngữ 'my online order' + động từ nguyên mẫu 'arrive' + 'before Friday afternoon?'.",
                        hints: [
                            {
                                "en": "online order",
                                "vi": "đơn hàng trực tuyến",
                                "hintForm": "online order",
                                "lemma": "online order",
                                "hintVi": "đơn hàng trực tuyến",
                                "lemmaVi": "đơn hàng trực tuyến"
                            },
                            {
                                "en": "arrive",
                                "vi": "đến nơi",
                                "hintForm": "arrive",
                                "lemma": "arrive",
                                "hintVi": "đến nơi",
                                "lemmaVi": "đến nơi"
                            },
                            {
                                "en": "Friday afternoon",
                                "vi": "chiều thứ Sáu",
                                "hintForm": "Friday afternoon",
                                "lemma": "Friday afternoon",
                                "hintVi": "chiều thứ Sáu",
                                "lemmaVi": "chiều thứ Sáu"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Will my online order get here before Friday afternoon?" }
                        ],
                        keywords: ["will", "online", "order", "arrive", "before", "friday", "afternoon"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi thực tế khi mua sắm online và cần nhận hàng kịp trước cuối tuần.",
                            "grammar_points": [
                                "Sau 'Will + chủ ngữ số ít', động từ 'arrive' giữ nguyên mẫu (KHÔNG thêm '-s').",
                                "Trả lời ngắn gọn: 'Yes, it will.' / 'No, it won't.'."
                            ],
                            "native_alternatives": [
                                { "en": "Will my online order make it by Friday afternoon?", "note_vi": "'make it by...' = đến kịp trước mốc giờ/ngày nào đó." }
                            ],
                            "pro_tip": "Phân biệt nhanh: 'before Friday' (trước thứ Sáu) còn 'by Friday' (chậm nhất là trong thứ Sáu)."
                        }
                    }
                ]
            },
            // =========================================================================
            // TRẠM 6: KHẢ NĂNG CHƯA CHẮC CHẮN & ĐỐI CHIẾU TƯƠNG LAI (MAY / MIGHT, WILL VS. BE GOING TO)
            // =========================================================================
            {
                id: "struct_may_might_will_vs_going_to",
                number: 36,
                stageId: "stage_6",
                stage: "Chặng 6: Kế hoạch, Dự định & Tương lai",
                orderInStage: 6,
                level: "B1",
                topics: ["daily", "office", "food_shop", "travel", "interview"],
                title: "Khả năng chưa chắc chắn & Đối chiếu tương lai (May / Might, Will vs. Be going to)",
                shortName: "Khả năng & Đối chiếu tương lai (May / Might)",
                formula: "S + may/might (not) + V  |  Be going to (đã định / có dấu hiệu)  ↔  Will (quyết định ngay / lời hứa / dự đoán cá nhân)",
                description: "Dùng để nói về khả năng có thể xảy ra (chưa chắc chắn) với may/might, đồng thời phân biệt dứt điểm khi nào chọn Be going to và khi nào chọn Will trong giao tiếp thực tế.",
                tips: [
                    "Sau 'may / might / may not / might not' động từ chính LUÔN ở dạng nguyên mẫu không 'to' và giữ nguyên cho mọi chủ ngữ ('It might be delayed', 'We may not have...').",
                    "Trong giao tiếp hiện đại, 'may' và 'might' đều diễn tả khả năng ~50/50 ('có thể sẽ'), trong đó 'might' phổ biến hơn trong văn nói thân mật còn 'may' hơi trang trọng hơn một chút.",
                    "Chốt nhanh bộ ba tương lai: Đã quyết định từ trước hoặc thấy bằng chứng trước mắt → 'be going to'; Vừa nảy ra quyết định ngay lúc nói, hứa hẹn hoặc đoán theo ý kiến cá nhân → 'will'; Chưa chắc chắn → 'may / might'."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st6_06_01",
                        context: "Tình huống 1/15 • Thông báo khả năng trễ chuyến tại sân bay",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "travel",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Dùng 'might be + tính từ/V3' để nói về một khả năng có thể xảy ra khi đi máy bay.",
                        vi: "Chuyến bay của chúng mình có thể bị hoãn vì thời tiết xấu.",
                        sampleCasual: "Our flight might be delayed because of the bad weather.",
                        sampleFormal: "Our flight may be delayed due to the bad weather.",
                        ipa: "/ˈaʊər flaɪt maɪt biː dɪˈleɪd bɪˈkɒz əv ðə bæd ˈweðər/",
                        grammarHint: "Sau 'might' phải có 'be' trước 'delayed' ('might be delayed') + 'because of + cụm danh từ' ('because of the bad weather').",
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
                                "vi": "bị hoãn, chậm trễ",
                                "hintForm": "delayed",
                                "lemma": "delay",
                                "hintVi": "bị hoãn, chậm trễ",
                                "lemmaVi": "trì hoãn, chậm trễ"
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
                            { label: "Tự nhiên khác", en: "Our flight may be delayed because of the bad weather." }
                        ],
                        keywords: ["flight", "might", "be", "delayed", "because", "bad", "weather"],
                        aiExplanation: {
                            "context_summary": "Câu giao tiếp du lịch cực kỳ thực tế khi ngồi chờ lên máy bay gặp ngày mưa bão.",
                            "grammar_points": [
                                "'delayed' mang nghĩa bị hoãn (tính từ / dạng bị động), nên sau 'might' bắt buộc có 'be': 'might be delayed'.",
                                "Trước cụm danh từ 'the bad weather' phải dùng 'because of' (không dùng 'because' đứng một mình)."
                            ],
                            "native_alternatives": [
                                { "en": "There's a chance our flight might get delayed because of the weather.", "note_vi": "'get delayed' rất phổ biến và tự nhiên trong văn nói." }
                            ],
                            "pro_tip": "Phát âm 'delayed' nhấn âm 2 và đọc gọn 2 âm tiết: /dɪˈleɪd/."
                        }
                    },
                    {
                        id: "st6_06_02",
                        context: "Tình huống 2/15 • Nói kế hoạch bỏ ngỏ cuối tuần với bạn bè",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "daily",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Dùng 'I might + V nguyên mẫu' khi dự định mới ở mức khả năng, chưa chốt chắc chắn.",
                        vi: "Cuối tuần này mình có thể đến thăm chị gái nếu mình rảnh.",
                        sampleCasual: "I might visit my older sister this weekend if I'm free.",
                        sampleFormal: "I might visit my older sister this weekend if I am free.",
                        ipa: "/aɪ maɪt ˈvɪzɪt maɪ ˈoʊldər ˈsɪstər ðɪs ˈwiːkend ɪf aɪm friː/",
                        grammarHint: "Dùng 'I might visit' (không có 'to' sau 'might' hay 'visit') + 'this weekend' + 'if I'm free'.",
                        hints: [
                            {
                                "en": "visit",
                                "vi": "đến thăm",
                                "hintForm": "visit",
                                "lemma": "visit",
                                "hintVi": "đến thăm",
                                "lemmaVi": "đến thăm"
                            },
                            {
                                "en": "older sister",
                                "vi": "chị gái",
                                "hintForm": "older sister",
                                "lemma": "older sister",
                                "hintVi": "chị gái",
                                "lemmaVi": "chị gái"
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
                            { label: "Tự nhiên khác", en: "I may visit my older sister this weekend if I'm free." }
                        ],
                        keywords: ["might", "visit", "older", "sister", "weekend", "free"],
                        aiExplanation: {
                            "context_summary": "Câu trả lời rất tự nhiên khi ai đó hỏi lịch cuối tuần nhưng bạn vẫn chưa chốt hẳn.",
                            "grammar_points": [
                                "Trong mệnh đề điều kiện 'if' nói về tương lai, dùng Hiện tại đơn ('if I'm free', không dùng 'if I will be free').",
                                "Động từ 'visit' đi thẳng với người được thăm: 'visit my older sister'."
                            ],
                            "native_alternatives": [
                                { "en": "I might drop by my sister's place this weekend if I have time.", "note_vi": "'drop by' = ghé qua thăm chơi ngắn gọn." }
                            ],
                            "pro_tip": "Cả 'older sister' và 'elder sister' đều đúng, nhưng 'older sister' phổ biến hơn nhiều trong giao tiếp hằng ngày."
                        }
                    },
                    {
                        id: "st6_06_03",
                        context: "Tình huống 3/15 • Cập nhật khả năng thay đổi lịch họp trong nhóm",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "office",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Dùng 'may + V nguyên mẫu' để truyền đạt khả năng thay đổi lịch một cách lịch sự, chuyên nghiệp.",
                        vi: "Người quản lý có thể dời cuộc họp sang chiều thứ Năm.",
                        sampleCasual: "The manager may move the meeting to Thursday afternoon.",
                        sampleFormal: "The manager may move the meeting to Thursday afternoon.",
                        ipa: "/ðə ˈmænɪdʒər meɪ muːv ðə ˈmiːtɪŋ tə ˈθɜːrzdeɪ ˌæftərˈnuːn/",
                        grammarHint: "Chủ ngữ số ít 'The manager' vẫn dùng 'may move' (không thêm '-s') + 'to Thursday afternoon'.",
                        hints: [
                            {
                                "en": "manager",
                                "vi": "người quản lý",
                                "hintForm": "manager",
                                "lemma": "manager",
                                "hintVi": "người quản lý",
                                "lemmaVi": "người quản lý"
                            },
                            {
                                "en": "move the meeting",
                                "vi": "dời cuộc họp",
                                "hintForm": "move the meeting",
                                "lemma": "move the meeting",
                                "hintVi": "dời cuộc họp",
                                "lemmaVi": "dời cuộc họp"
                            },
                            {
                                "en": "Thursday afternoon",
                                "vi": "chiều thứ Năm",
                                "hintForm": "Thursday afternoon",
                                "lemma": "Thursday afternoon",
                                "hintVi": "chiều thứ Năm",
                                "lemmaVi": "chiều thứ Năm"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "The manager might move the meeting to Thursday afternoon." }
                        ],
                        keywords: ["manager", "may", "move", "meeting", "thursday", "afternoon"],
                        aiExplanation: {
                            "context_summary": "Câu báo trước rất hữu ích trong công việc khi lịch họp có khả năng điều chỉnh.",
                            "grammar_points": [
                                "'move [cuộc họp] to [khung giờ mới]' là cách nói siêu gọn và tự nhiên thay cho 'reschedule'.",
                                "Vì 'may' là động từ khuyết thiếu nên cả 'may' và 'move' đều giữ nguyên, không chia '-s'."
                            ],
                            "native_alternatives": [
                                { "en": "The manager may push the meeting to Thursday afternoon.", "note_vi": "'push a meeting to...' = lùi lịch họp sang thời điểm muộn hơn." }
                            ],
                            "pro_tip": "Phân biệt: 'move a meeting up' = đẩy lịch lên sớm hơn; 'push a meeting back' = lùi lịch lại muộn hơn."
                        }
                    },
                    {
                        id: "st6_06_04",
                        context: "Tình huống 4/15 • Lưu ý bạn trước khi hẹn đi quán cà phê cuối tuần",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "food_shop",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Dùng 'may be + tính từ' để dự đoán tình trạng một địa điểm vào khung giờ cao điểm.",
                        vi: "Quán cà phê này có thể sẽ khá đông vào sáng Chủ Nhật.",
                        sampleCasual: "This cafe may be quite crowded on Sunday morning.",
                        sampleFormal: "This cafe may be quite crowded on Sunday morning.",
                        ipa: "/ðɪs kæˈfeɪ meɪ biː kwaɪt ˈkraʊdɪd ɒn ˈsʌndeɪ ˈmɔːrnɪŋ/",
                        grammarHint: "Dùng 'may be quite crowded' (nhớ có 'be' trước tính từ 'crowded') + 'on Sunday morning' (buổi kèm thứ dùng 'on').",
                        hints: [
                            {
                                "en": "cafe",
                                "vi": "quán cà phê",
                                "hintForm": "cafe",
                                "lemma": "cafe",
                                "hintVi": "quán cà phê",
                                "lemmaVi": "quán cà phê"
                            },
                            {
                                "en": "quite crowded",
                                "vi": "khá đông đúc",
                                "hintForm": "quite crowded",
                                "lemma": "quite crowded",
                                "hintVi": "khá đông đúc",
                                "lemmaVi": "khá đông đúc"
                            },
                            {
                                "en": "Sunday morning",
                                "vi": "sáng Chủ Nhật",
                                "hintForm": "Sunday morning",
                                "lemma": "Sunday morning",
                                "hintVi": "sáng Chủ Nhật",
                                "lemmaVi": "sáng Chủ Nhật"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "This cafe might be quite crowded on Sunday morning." }
                        ],
                        keywords: ["cafe", "may", "be", "quite", "crowded", "sunday", "morning"],
                        aiExplanation: {
                            "context_summary": "Câu nhắc nhẹ rất thực tế khi rủ bạn bè hẹn gặp ở quán nổi tiếng vào sáng cuối tuần.",
                            "grammar_points": [
                                "Phân biệt viết liền và viết tách: 'may be' (2 từ = động từ 'có thể sẽ là') ≠ 'maybe' (1 từ = trạng từ 'có lẽ', đặt ở đầu câu).",
                                "Trước 'Sunday morning' (có thứ cụ thể) dùng giới từ 'on'."
                            ],
                            "native_alternatives": [
                                { "en": "This cafe can get pretty crowded on Sunday mornings.", "note_vi": "Cách nói tự nhiên khi nhận xét quy luật quen thuộc của quán." }
                            ],
                            "pro_tip": "Cẩn thận lỗi chính tả kinh điển: 'This cafe maybe crowded' là SAI — phải tách 2 từ 'may be'."
                        }
                    },
                    {
                        id: "st6_06_05",
                        context: "Tình huống 5/15 • Báo khả năng bạn vắng mặt ở buổi tiệc tối",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "daily",
                        tense: "future",
                        form: "negative",
                        explanation: "Dùng phủ định 'might not + V nguyên mẫu' để nói một việc có khả năng không xảy ra.",
                        vi: "Tối nay anh ấy có thể sẽ không đến bữa tiệc vì cảm thấy mệt.",
                        sampleCasual: "He might not come to the party tonight because he feels tired.",
                        sampleFormal: "He might not come to the party tonight because he feels tired.",
                        ipa: "/hiː maɪt nɒt kʌm tə ðə ˈpɑːrti təˈnaɪt bɪˈkɒz hiː fiːlz ˈtaɪərd/",
                        grammarHint: "Đặt 'not' ngay sau 'might' ('might not come', không viết tắt 'mightn't' trong tiếng Anh-Mỹ) + 'feels tired'.",
                        hints: [
                            {
                                "en": "party",
                                "vi": "bữa tiệc",
                                "hintForm": "party",
                                "lemma": "party",
                                "hintVi": "bữa tiệc",
                                "lemmaVi": "bữa tiệc"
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
                                "en": "feels tired",
                                "vi": "cảm thấy mệt",
                                "hintForm": "feels tired",
                                "lemma": "feels tired",
                                "hintVi": "cảm thấy mệt",
                                "lemmaVi": "cảm thấy mệt"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "He may not come to the party tonight because he feels tired." }
                        ],
                        keywords: ["might", "not", "come", "party", "tonight", "feels", "tired"],
                        aiExplanation: {
                            "context_summary": "Câu trao đổi tự nhiên khi bạn bè hỏi liệu một người trong nhóm tối nay có đi tiệc được không.",
                            "grammar_points": [
                                "Trong giao tiếp hiện đại, luôn viết và đọc tách 2 từ 'might not' / 'may not' (không rút gọn thành 'mayn't').",
                                "Động từ 'feel' chia ngôi 'he' thêm '-s' ('feels') và đi thẳng với tính từ 'tired'."
                            ],
                            "native_alternatives": [
                                { "en": "He might not make it to the party tonight — he's feeling worn out.", "note_vi": "'worn out' = thấm mệt, kiệt sức." }
                            ],
                            "pro_tip": "Nhớ 'might not' nghĩa là 'có thể không', nhẹ hơn nhiều so với 'won't' (chắc chắn không)."
                        }
                    },
                    {
                        id: "st6_06_06",
                        context: "Tình huống 6/15 • Ước lượng khối lượng công việc trong ngày với đồng nghiệp",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "B1",
                        topic: "office",
                        tense: "future",
                        form: "negative",
                        explanation: "Dùng 'We may not have enough time to + V' để cảnh báo sớm nguy cơ thiếu thời gian.",
                        vi: "Chúng mình có thể không có đủ thời gian để xem lại toàn bộ tài liệu hôm nay.",
                        sampleCasual: "We may not have enough time to review all the documents today.",
                        sampleFormal: "We may not have enough time to review all the documents today.",
                        ipa: "/wiː meɪ nɒt hæv ɪˈnʌf taɪm tə rɪˈvjuː ɔːl ðə ˈdɒkjumənts təˈdeɪ/",
                        grammarHint: "Dùng 'may not have' + 'enough time to review' + 'all the documents today'.",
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
                                "en": "review",
                                "vi": "xem lại, rà soát",
                                "hintForm": "review",
                                "lemma": "review",
                                "hintVi": "xem lại, rà soát",
                                "lemmaVi": "xem lại, rà soát"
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
                            { label: "Tự nhiên khác", en: "We might not have enough time to review all the documents today." }
                        ],
                        keywords: ["may", "not", "have", "enough", "time", "review", "documents"],
                        aiExplanation: {
                            "context_summary": "Câu trao đổi thực tế giúp nhóm sớm sắp xếp lại thứ tự ưu tiên khi lượng tài liệu quá nhiều.",
                            "grammar_points": [
                                "Cấu trúc 'have enough time to + V nguyên mẫu' = có đủ thời gian để làm gì.",
                                "'all the documents' mang nghĩa 'toàn bộ số tài liệu đó' (xác định cụ thể)."
                            ],
                            "native_alternatives": [
                                { "en": "We might not get through all the documents today.", "note_vi": "'get through' = xử lý xong xuôi một khối lượng công việc." }
                            ],
                            "pro_tip": "Báo trước nguy cơ bằng 'We may not have enough time...' nghe bình tĩnh và chuyên nghiệp hơn là kêu ca phút chót."
                        }
                    },
                    {
                        id: "st6_06_07",
                        context: "Tình huống 7/15 • Nhắc bạn đặt bàn trước cho tối cuối tuần",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "food_shop",
                        tense: "future",
                        form: "negative",
                        explanation: "Dùng 'might not have any...' để dự đoán tình trạng hết bàn ở quán đông khách.",
                        vi: "Nhà hàng đó có thể không còn bàn trống nào vào tối thứ Bảy.",
                        sampleCasual: "That restaurant might not have any empty tables on Saturday night.",
                        sampleFormal: "That restaurant may not have any available tables on Saturday night.",
                        ipa: "/ðæt ˈrestrɒnt maɪt nɒt hæv ˈeni ˈempti ˈteɪblz ɒn ˈsætərdeɪ naɪt/",
                        grammarHint: "Trong câu phủ định dùng 'any' trước danh từ số nhiều: 'any empty tables' + 'on Saturday night'.",
                        hints: [
                            {
                                "en": "restaurant",
                                "vi": "nhà hàng",
                                "hintForm": "restaurant",
                                "lemma": "restaurant",
                                "hintVi": "nhà hàng",
                                "lemmaVi": "nhà hàng"
                            },
                            {
                                "en": "empty tables",
                                "vi": "bàn trống",
                                "hintForm": "empty tables",
                                "lemma": "empty tables",
                                "hintVi": "bàn trống",
                                "lemmaVi": "bàn trống"
                            },
                            {
                                "en": "Saturday night",
                                "vi": "tối thứ Bảy",
                                "hintForm": "Saturday night",
                                "lemma": "Saturday night",
                                "hintVi": "tối thứ Bảy",
                                "lemmaVi": "tối thứ Bảy"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "That restaurant might not have any free tables on Saturday night." }
                        ],
                        keywords: ["restaurant", "might", "not", "any", "empty", "tables", "saturday"],
                        aiExplanation: {
                            "context_summary": "Câu nhắc hợp lý để thuyết phục cả nhóm đặt bàn trước khi đi ăn cuối tuần.",
                            "grammar_points": [
                                "Với câu mang nghĩa phủ định ('might not have'), dùng 'any' thay cho 'some': 'any empty tables'.",
                                "Tối của một ngày cụ thể ('Saturday night') luôn đi với giới từ 'on' (khác 'at night' nói chung)."
                            ],
                            "native_alternatives": [
                                { "en": "That place might be fully booked on Saturday night.", "note_vi": "'fully booked' = đã kín chỗ toàn bộ — cụm rất hay trong du lịch và ăn uống." }
                            ],
                            "pro_tip": "Phát âm 'restaurant' theo Anh-Mỹ gọn thành 2 âm tiết: /ˈrestrɒnt/."
                        }
                    },
                    {
                        id: "st6_06_08",
                        context: "Tình huống 8/15 • Đối chiếu: Chọn 'Be going to' cho kế hoạch đã chuẩn bị sẵn",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "travel",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Vì đã mua vé từ trước (kế hoạch đã chốt sẵn), dùng 'be going to' thay vì 'will'.",
                        vi: "Chúng mình đã mua vé rồi và sẽ đi tàu ra Huế vào ngày mai.",
                        sampleCasual: "We already bought tickets, and we're going to take the train to Hue tomorrow.",
                        sampleFormal: "We already bought tickets, and we are going to take the train to Hue tomorrow.",
                        ipa: "/wiː ɔːlˈredi bɔːt ˈtɪkɪts ənd wɪr ˈɡoʊɪŋ tə teɪk ðə treɪn tə hweɪ təˈmɒroʊ/",
                        grammarHint: "Kế hoạch đã chuẩn bị sẵn ('already bought tickets') dùng 'we're going to take the train' (KHÔNG dùng 'will').",
                        hints: [
                            {
                                "en": "bought tickets",
                                "vi": "đã mua vé",
                                "hintForm": "bought tickets",
                                "lemma": "bought tickets",
                                "hintVi": "đã mua vé",
                                "lemmaVi": "đã mua vé"
                            },
                            {
                                "en": "take the train",
                                "vi": "đi tàu hỏa",
                                "hintForm": "take the train",
                                "lemma": "take the train",
                                "hintVi": "đi tàu hỏa",
                                "lemmaVi": "đi tàu hỏa"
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
                            { label: "Tự nhiên khác", en: "We already bought our tickets, and we're going to take the train to Hue tomorrow." }
                        ],
                        keywords: ["already", "bought", "tickets", "going", "to", "take", "train", "tomorrow"],
                        aiExplanation: {
                            "context_summary": "Tình huống mẫu chuẩn để nhớ ranh giới: có sự chuẩn bị/mua vé từ trước → bắt buộc chọn 'be going to' (hoặc Hiện tại tiếp diễn).",
                            "grammar_points": [
                                "Nếu nói 'we will take the train' ở đây sẽ nghe như vừa mới nảy ra quyết định, mâu thuẫn với việc 'already bought tickets'.",
                                "Cụm phương tiện chuẩn: 'take the train to [địa điểm]'."
                            ],
                            "native_alternatives": [
                                { "en": "We've already got our tickets and we're taking the train to Hue tomorrow.", "note_vi": "Dùng Hiện tại tiếp diễn 'we're taking' cũng cực kỳ tự nhiên khi vé đã cầm tay." }
                            ],
                            "pro_tip": "Phát âm quá khứ 'bought' đọc là /bɔːt/ (chữ 'gh' hoàn toàn câm)."
                        }
                    },
                    {
                        id: "st6_06_09",
                        context: "Tình huống 9/15 • Đối chiếu: Chọn 'Will' cho quyết định giúp đỡ tức thì",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "A2",
                        topic: "daily",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Ngược với câu trên, vì vừa phát hiện bạn quên ô ngay lúc nói, dùng 'I'll lend...' thay vì 'going to'.",
                        vi: "Ồ, bạn quên mang ô rồi, nên để mình cho bạn mượn chiếc ô của mình nhé.",
                        sampleCasual: "Oh, you forgot your umbrella, so I'll lend you mine.",
                        sampleFormal: "Oh, you forgot your umbrella, so I will lend you mine.",
                        ipa: "/oʊ juː fərˈɡɒt jʊr ʌmˈbrelə soʊ aɪl lend juː maɪn/",
                        grammarHint: "Quyết định tức thì ngay lúc nói dùng 'I'll lend you mine' (đại từ sở hữu 'mine' thay cho 'my umbrella').",
                        hints: [
                            {
                                "en": "forgot",
                                "vi": "đã quên",
                                "hintForm": "forgot",
                                "lemma": "forget",
                                "hintVi": "đã quên",
                                "lemmaVi": "quên"
                            },
                            {
                                "en": "umbrella",
                                "vi": "chiếc ô",
                                "hintForm": "umbrella",
                                "lemma": "umbrella",
                                "hintVi": "chiếc ô",
                                "lemmaVi": "chiếc ô"
                            },
                            {
                                "en": "lend",
                                "vi": "cho mượn",
                                "hintForm": "lend",
                                "lemma": "lend",
                                "hintVi": "cho mượn",
                                "lemmaVi": "cho mượn"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Oh, you forgot your umbrella, so I'll lend you my umbrella." }
                        ],
                        keywords: ["forgot", "umbrella", "i'll", "lend", "mine"],
                        aiExplanation: {
                            "context_summary": "Cặp đối chiếu hoàn hảo với câu 8: thấy bạn gặp sự cố liền nảy ra ý giúp ngay → luôn dùng 'I'll...'.",
                            "grammar_points": [
                                "Phân biệt dứt điểm cặp từ hay nhầm nhất: 'lend' = cho ai mượn ('lend you mine') ↔ 'borrow' = đi mượn từ ai ('borrow yours').",
                                "Dùng đại từ sở hữu 'mine' ở cuối câu để tránh lặp lại chữ 'umbrella'."
                            ],
                            "native_alternatives": [
                                { "en": "Oh, you forgot your umbrella — here, I'll lend you mine.", "note_vi": "Thêm 'here' khi đưa tận tay đồ vật cho ai đó nghe rất tự nhiên." }
                            ],
                            "pro_tip": "Mẹo nhớ nhanh: L trong 'Lend' = Leave (đồ rời tay mình cho người khác mượn)."
                        }
                    },
                    {
                        id: "st6_06_10",
                        context: "Tình huống 10/15 • Đối chiếu: Chọn 'Be going to' khi dự đoán có dấu hiệu rõ ràng",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "B1",
                        topic: "office",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Dùng 'is going to take longer than expected' vì bạn đang nhìn thẳng vào lịch trình dày đặc trước mắt.",
                        vi: "Nhìn lịch trình dày đặc này xem, dự án này sẽ mất nhiều thời gian hơn dự kiến đấy.",
                        sampleCasual: "Look at this busy schedule, this project is going to take longer than expected.",
                        sampleFormal: "Look at this busy schedule; this project is going to take longer than expected.",
                        ipa: "/lʊk æt ðɪs ˈbɪzi ˈskedʒuːl ðɪs ˈprɒdʒekt ɪz ˈɡoʊɪŋ tə teɪk ˈlɒŋɡər ðæn ɪkˈspektɪd/",
                        grammarHint: "Dự đoán từ bằng chứng nhìn thấy ngay ('Look at this busy schedule') dùng 'is going to take' + 'longer than expected'.",
                        hints: [
                            {
                                "en": "busy schedule",
                                "vi": "lịch trình dày đặc",
                                "hintForm": "busy schedule",
                                "lemma": "busy schedule",
                                "hintVi": "lịch trình dày đặc",
                                "lemmaVi": "lịch trình dày đặc"
                            },
                            {
                                "en": "project",
                                "vi": "dự án",
                                "hintForm": "project",
                                "lemma": "project",
                                "hintVi": "dự án",
                                "lemmaVi": "dự án"
                            },
                            {
                                "en": "longer than expected",
                                "vi": "lâu hơn dự kiến",
                                "hintForm": "longer than expected",
                                "lemma": "longer than expected",
                                "hintVi": "lâu hơn dự kiến",
                                "lemmaVi": "lâu hơn dự kiến"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Look at this tight schedule, this project is going to take longer than expected." }
                        ],
                        keywords: ["look", "busy", "schedule", "project", "going", "longer", "expected"],
                        aiExplanation: {
                            "context_summary": "Câu nhận định công sở rất sắc sảo, rèn phản xạ dùng 'be going to' khi có dữ liệu hay bằng chứng trực quan.",
                            "grammar_points": [
                                "Cụm so sánh cực hữu ích trong công việc: 'longer than expected' (lâu hơn dự kiến), 'better than expected' (tốt hơn mong đợi).",
                                "Có bằng chứng cụ thể trước mắt ('Look at this busy schedule') → dùng 'is going to'."
                            ],
                            "native_alternatives": [
                                { "en": "Judging by this packed schedule, the project is going to take longer than planned.", "note_vi": "'packed schedule' = lịch kín mít." }
                            ],
                            "pro_tip": "Phát âm 'expected' nhấn âm 2 và đọc rõ đuôi /ɪd/: /ɪkˈspektɪd/."
                        }
                    },
                    {
                        id: "st6_06_11",
                        context: "Tình huống 11/15 • Đối chiếu: Chọn 'Will' khi dự đoán theo quan điểm cá nhân",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "B1",
                        topic: "daily",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Dùng 'I think ... will help you + V' khi nêu nhận định, niềm tin cá nhân về lợi ích trong tương lai.",
                        vi: "Mình nghĩ cuốn sách này sẽ giúp bạn cảm thấy tự tin hơn khi nói tiếng Anh.",
                        sampleCasual: "I think this book will help you feel more confident speaking English.",
                        sampleFormal: "I think this book will help you feel more confident speaking English.",
                        ipa: "/aɪ θɪŋk ðɪs bʊk wɪl help juː fiːl mɔːr ˈkɒnfɪdənt ˈspiːkɪŋ ˈɪŋɡlɪʃ/",
                        grammarHint: "Đi với 'I think...' dùng 'will help you feel' + 'more confident' + V-ing 'speaking English'.",
                        hints: [
                            {
                                "en": "feel more confident",
                                "vi": "cảm thấy tự tin hơn",
                                "hintForm": "feel more confident",
                                "lemma": "feel more confident",
                                "hintVi": "cảm thấy tự tin hơn",
                                "lemmaVi": "cảm thấy tự tin hơn"
                            },
                            {
                                "en": "speaking English",
                                "vi": "khi nói tiếng Anh",
                                "hintForm": "speaking English",
                                "lemma": "speaking English",
                                "hintVi": "khi nói tiếng Anh",
                                "lemmaVi": "khi nói tiếng Anh"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I think this book will help you feel more confident when speaking English." }
                        ],
                        keywords: ["think", "book", "will", "help", "feel", "confident", "speaking"],
                        aiExplanation: {
                            "context_summary": "Câu giới thiệu tài liệu học tập ấm áp và khích lệ, thể hiện rõ cách dùng 'will' theo quan điểm cá nhân.",
                            "grammar_points": [
                                "Sau 'feel' là tính từ ('feel more confident'), sau đó dùng thẳng V-ing ('speaking English') để nêu hoạt động liên quan.",
                                "Khi mở đầu bằng 'I think / I believe / I'm sure', tiếng Anh ưu tiên dùng 'will'."
                            ],
                            "native_alternatives": [
                                { "en": "I think this book will really boost your confidence in speaking English.", "note_vi": "'boost your confidence' = tăng sự tự tin, cụm rất tự nhiên." }
                            ],
                            "pro_tip": "Phát âm 'confident' nhấn âm 1: /ˈkɒnfɪdənt/."
                        }
                    },
                    {
                        id: "st6_06_12",
                        context: "Tình huống 12/15 • Kết hợp kế hoạch chính ('be going to') và phương án dự phòng ('might')",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "B1",
                        topic: "travel",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Ghép mượt 'I'm going to + V' (dự định chính) với 'or I might + V' (phương án linh hoạt chưa chốt).",
                        vi: "Mình định đi bộ quanh khu phố cổ, hoặc có thể mình sẽ ghé thăm một viện bảo tàng.",
                        sampleCasual: "I'm going to walk around the old town, or I might visit a museum.",
                        sampleFormal: "I am going to walk around the old town, or I might visit a museum.",
                        ipa: "/aɪm ˈɡoʊɪŋ tə wɔːk əˈraʊnd ði oʊld taʊn ɔːr aɪ maɪt ˈvɪzɪt ə mjuːˈziːəm/",
                        grammarHint: "Vế dự định chính dùng 'I'm going to walk around the old town', vế phương án mở dùng 'or I might visit a museum'.",
                        hints: [
                            {
                                "en": "walk around",
                                "vi": "đi dạo quanh",
                                "hintForm": "walk around",
                                "lemma": "walk around",
                                "hintVi": "đi dạo quanh",
                                "lemmaVi": "đi dạo quanh"
                            },
                            {
                                "en": "old town",
                                "vi": "khu phố cổ",
                                "hintForm": "old town",
                                "lemma": "old town",
                                "hintVi": "khu phố cổ",
                                "lemmaVi": "khu phố cổ"
                            },
                            {
                                "en": "museum",
                                "vi": "viện bảo tàng",
                                "hintForm": "museum",
                                "lemma": "museum",
                                "hintVi": "viện bảo tàng",
                                "lemmaVi": "viện bảo tàng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I'm going to stroll around the old town, or I might visit a museum." }
                        ],
                        keywords: ["going", "walk", "around", "old", "town", "might", "visit", "museum"],
                        aiExplanation: {
                            "context_summary": "Câu nói cực kỳ tự nhiên khi kể lịch trình du lịch vừa có kế hoạch chính, vừa để ngỏ lựa chọn phụ.",
                            "grammar_points": [
                                "Đặt cạnh nhau trong cùng một câu thấy rõ độ chắc chắn giảm dần: 'I'm going to...' (đã định làm) → 'or I might...' (cũng có thể làm thêm/thay thế).",
                                "Đọc 'the' trước 'old town' là /ði/: /ði oʊld taʊn/."
                            ],
                            "native_alternatives": [
                                { "en": "I'm going to explore the old town and maybe check out a museum.", "note_vi": "'check out' = ghé xem thử cho biết." }
                            ],
                            "pro_tip": "Phát âm 'museum' nhấn âm 2 với âm /iː/: /mjuːˈziːəm/."
                        }
                    },
                    {
                        id: "st6_06_13",
                        context: "Tình huống 13/15 • Trấn an đồng nghiệp bằng cam kết chắc chắn 'won't'",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "B1",
                        topic: "office",
                        tense: "future",
                        form: "negative",
                        explanation: "Dùng 'we won't + V' để khẳng định cam kết chắc chắn (mạnh hơn nhiều so với 'might not').",
                        vi: "Đừng lo lắng, chúng mình sẽ không bỏ lỡ hạn chót đâu vì chúng mình đã lên kế hoạch cẩn thận rồi.",
                        sampleCasual: "Don't worry, we won't miss the deadline because we planned carefully.",
                        sampleFormal: "Do not worry, we will not miss the deadline because we planned carefully.",
                        ipa: "/doʊnt ˈwɜːri wiː woʊnt mɪs ðə ˈdedlaɪn bɪˈkɒz wiː plænd ˈkerfəli/",
                        grammarHint: "Cam kết chắc chắn dùng 'we won't miss the deadline' + quá khứ đơn 'planned carefully' (trạng từ 'carefully' bổ nghĩa cho 'planned').",
                        hints: [
                            {
                                "en": "miss the deadline",
                                "vi": "lỡ hạn chót",
                                "hintForm": "miss the deadline",
                                "lemma": "miss the deadline",
                                "hintVi": "lỡ hạn chót",
                                "lemmaVi": "lỡ hạn chót"
                            },
                            {
                                "en": "planned carefully",
                                "vi": "đã lên kế hoạch cẩn thận",
                                "hintForm": "planned carefully",
                                "lemma": "planned carefully",
                                "hintVi": "đã lên kế hoạch cẩn thận",
                                "lemmaVi": "đã lên kế hoạch cẩn thận"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Don't worry, we won't miss the deadline because we've planned carefully." }
                        ],
                        keywords: ["don't", "worry", "won't", "miss", "deadline", "planned", "carefully"],
                        aiExplanation: {
                            "context_summary": "Câu trấn an tự tin giúp cả nhóm hoặc quản lý yên tâm về tiến độ dự án.",
                            "grammar_points": [
                                "So sánh sắc thái: 'we won't miss' (chắc chắn không lỡ — cam kết rõ ràng) ≠ 'we might not miss' (có thể không lỡ — nghe rất thiếu tự tin).",
                                "Cụm công sở chuẩn: 'miss the deadline' (lỡ hạn) ↔ 'meet the deadline' (kịp hạn)."
                            ],
                            "native_alternatives": [
                                { "en": "Don't worry, we'll definitely meet the deadline — we've planned ahead.", "note_vi": "'meet the deadline' = hoàn thành đúng hạn, nói theo chiều khẳng định rất mạnh." }
                            ],
                            "pro_tip": "Chú ý gấp đôi chữ 'n' khi chia quá khứ động từ 'plan' → 'planned' (/plænd/, 1 âm tiết)."
                        }
                    },
                    {
                        id: "st6_06_14",
                        context: "Tình huống 14/15 • Trả lời hoặc thảo luận câu hỏi tầm nhìn tương lai khi phỏng vấn",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "B1",
                        topic: "interview",
                        tense: "future",
                        form: "question",
                        explanation: "Dùng khung câu hỏi B1 'Do you think [chủ ngữ] will + V...?' để hỏi quan điểm dự đoán tương lai.",
                        vi: "Bạn có nghĩ trí tuệ nhân tạo sẽ thay đổi cách chúng ta làm việc trong tương lai không?",
                        sampleCasual: "Do you think artificial intelligence will change how we work in the future?",
                        sampleFormal: "Do you think artificial intelligence will change how we work in the future?",
                        ipa: "/duː juː θɪŋk ˌɑːrtɪˈfɪʃl ɪnˈtelɪdʒəns wɪl tʃeɪndʒ haʊ wiː wɜːrk ɪn ðə ˈfjuːtʃər/",
                        grammarHint: "Sau 'Do you think' giữ trật tự câu khẳng định ('artificial intelligence will change', KHÔNG đảo 'will' lên trước) + 'how we work in the future?'.",
                        hints: [
                            {
                                "en": "artificial intelligence",
                                "vi": "trí tuệ nhân tạo",
                                "hintForm": "artificial intelligence",
                                "lemma": "artificial intelligence",
                                "hintVi": "trí tuệ nhân tạo",
                                "lemmaVi": "trí tuệ nhân tạo"
                            },
                            {
                                "en": "change",
                                "vi": "thay đổi",
                                "hintForm": "change",
                                "lemma": "change",
                                "hintVi": "thay đổi",
                                "lemmaVi": "thay đổi"
                            },
                            {
                                "en": "in the future",
                                "vi": "trong tương lai",
                                "hintForm": "in the future",
                                "lemma": "in the future",
                                "hintVi": "trong tương lai",
                                "lemmaVi": "trong tương lai"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Do you think AI will change the way we work in the future?" }
                        ],
                        keywords: ["think", "artificial", "intelligence", "will", "change", "work", "future"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi thảo luận cực kỳ thời sự trong phỏng vấn, hội thảo công nghệ và giao tiếp B1.",
                            "grammar_points": [
                                "Khi đã đảo trợ động từ ở đầu câu ('Do you think...?'), mệnh đề phía sau giữ nguyên trật tự S + will + V ('artificial intelligence will change...').",
                                "Cụm 'how we work' = 'the way we work' (cách chúng ta làm việc)."
                            ],
                            "native_alternatives": [
                                { "en": "How do you think AI will reshape the way we work in the future?", "note_vi": "'reshape' = định hình lại, rất sắc nét cho chủ đề công nghệ." }
                            ],
                            "pro_tip": "Trong văn nói hằng ngày, có thể gọi tắt 'artificial intelligence' là 'AI' (/ˌeɪ ˈaɪ/)."
                        }
                    },
                    {
                        id: "st6_06_15",
                        context: "Tình huống 15/15 • Khẳng định thái độ cầu tiến trước thử thách mới trong phỏng vấn",
                        stageTag: "Chặng 6: Kế hoạch & Tương lai",
                        level: "B1",
                        topic: "interview",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Kết hợp 'might be + tính từ' (nhìn nhận thực tế) với lời cam kết 'but I'll do my best to + V' để ghi điểm phỏng vấn.",
                        vi: "Thử thách này có thể sẽ khó lúc ban đầu, nhưng mình sẽ cố gắng hết sức để học nhanh.",
                        sampleCasual: "This challenge might be tough at first, but I'll do my best to learn fast.",
                        sampleFormal: "This challenge may be tough at first, but I will do my best to learn quickly.",
                        ipa: "/ðɪs ˈtʃælɪndʒ maɪt biː tʌf æt fɜːrst bʌt aɪl duː maɪ best tə lɜːrn fæst/",
                        grammarHint: "Dùng 'might be tough at first' (lúc ban đầu dùng 'at first') + lời hứa 'but I'll do my best to learn fast'.",
                        hints: [
                            {
                                "en": "challenge",
                                "vi": "thử thách",
                                "hintForm": "challenge",
                                "lemma": "challenge",
                                "hintVi": "thử thách",
                                "lemmaVi": "thử thách"
                            },
                            {
                                "en": "tough at first",
                                "vi": "khó lúc ban đầu",
                                "hintForm": "tough at first",
                                "lemma": "tough at first",
                                "hintVi": "khó lúc ban đầu",
                                "lemmaVi": "khó lúc ban đầu"
                            },
                            {
                                "en": "do my best",
                                "vi": "cố gắng hết sức",
                                "hintForm": "do my best",
                                "lemma": "do my best",
                                "hintVi": "cố gắng hết sức",
                                "lemmaVi": "cố gắng hết sức"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "This challenge might be hard at first, but I'll do my best to learn quickly." }
                        ],
                        keywords: ["challenge", "might", "tough", "first", "i'll", "best", "learn", "fast"],
                        aiExplanation: {
                            "context_summary": "Câu chốt Chặng 6 cực kỳ đắt giá cho buổi phỏng vấn: vừa thực tế nhận diện độ khó, vừa thể hiện tinh thần quyết tâm.",
                            "grammar_points": [
                                "Vế 1 dùng 'might be' thừa nhận khả năng khó khăn một cách chín chắn; vế 2 dùng 'I'll do my best' đưa ra cam kết mạnh mẽ.",
                                "'fast' vừa là tính từ vừa là trạng từ (KHÔNG bao giờ viết 'fastly')."
                            ],
                            "native_alternatives": [
                                { "en": "There might be a steep learning curve at first, but I'll give it my all to get up to speed quickly.", "note_vi": "Phiên bản B2 cực ấn tượng khi đi phỏng vấn vị trí mới." }
                            ],
                            "pro_tip": "Phát âm 'tough' đọc giống 'tʌf' (đuôi '-gh' đọc thành âm /f/, vần với 'enough')."
                        }
                    }
                ]
            }
        ],
        vocab: [
            // --- TỪ VỰNG TRẠM 1: NGÀY THÁNG, GIỜ GIẤC, LỄ HỘI & LỊCH HẸN ---
            {
                "id": "v_s6_t1_01",
                "stageId": "stage_6",
                "structId": "struct_dates_times_holidays_appointments",
                "topic": "daily",
                "level": "A1",
                "term": "half past",
                "pos": "phr",
                "ipa": "/hæf pæst/",
                "vi": "giờ rưỡi (30 phút qua giờ)",
                "exampleEn": "I usually start my day at half past six in the morning.",
                "exampleVi": "Mình thường bắt đầu ngày mới lúc sáu giờ rưỡi sáng."
            },
            {
                "id": "v_s6_t1_02",
                "stageId": "stage_6",
                "structId": "struct_dates_times_holidays_appointments",
                "topic": "office",
                "level": "A2",
                "term": "quarter to",
                "pos": "phr",
                "ipa": "/ˈkwɔːrtər tuː/",
                "vi": "kém mười lăm phút",
                "exampleEn": "Our morning meeting begins at a quarter to nine.",
                "exampleVi": "Cuộc họp buổi sáng của chúng mình bắt đầu lúc chín giờ kém mười lăm."
            },
            {
                "id": "v_s6_t1_03",
                "stageId": "stage_6",
                "structId": "struct_dates_times_holidays_appointments",
                "topic": "food_shop",
                "level": "A1",
                "term": "bakery",
                "pos": "n",
                "ipa": "/ˈbeɪkəri/",
                "vi": "tiệm bánh mì, tiệm bánh ngọt",
                "exampleEn": "This bakery is open from seven in the morning to nine at night.",
                "exampleVi": "Tiệm bánh này mở cửa từ bảy giờ sáng đến chín giờ tối."
            },
            {
                "id": "v_s6_t1_04",
                "stageId": "stage_6",
                "structId": "struct_dates_times_holidays_appointments",
                "topic": "office",
                "level": "A2",
                "term": "due",
                "pos": "adj",
                "ipa": "/duː/",
                "vi": "đến hạn, hạn chót",
                "exampleEn": "The final report is due on March fifteenth.",
                "exampleVi": "Bản báo cáo cuối cùng có hạn nộp vào ngày mười lăm tháng Ba."
            },
            {
                "id": "v_s6_t1_05",
                "stageId": "stage_6",
                "structId": "struct_dates_times_holidays_appointments",
                "topic": "travel",
                "level": "A2",
                "term": "pleasant",
                "pos": "adj",
                "ipa": "/ˈpleznt/",
                "vi": "dễ chịu, thoải mái",
                "exampleEn": "The weather in Hanoi is cool and pleasant in October.",
                "exampleVi": "Thời tiết ở Hà Nội mát mẻ và dễ chịu vào tháng Mười."
            },
            {
                "id": "v_s6_t1_06",
                "stageId": "stage_6",
                "structId": "struct_dates_times_holidays_appointments",
                "topic": "daily",
                "level": "A2",
                "term": "gather",
                "pos": "v",
                "ipa": "/ˈɡæðər/",
                "vi": "tụ họp, quây quần",
                "exampleEn": "Vietnamese families usually gather together during Lunar New Year.",
                "exampleVi": "Các gia đình Việt Nam thường quây quần bên nhau trong dịp Tết Nguyên Đán."
            },
            {
                "id": "v_s6_t1_07",
                "stageId": "stage_6",
                "structId": "struct_dates_times_holidays_appointments",
                "topic": "daily",
                "level": "A2",
                "term": "dental appointment",
                "pos": "n.phr",
                "ipa": "/ˈdentl əˈpɔɪntmənt/",
                "vi": "lịch hẹn nha sĩ",
                "exampleEn": "I have a dental appointment at three o'clock on Tuesday.",
                "exampleVi": "Mình có một lịch hẹn nha sĩ lúc ba giờ vào thứ Ba."
            },
            {
                "id": "v_s6_t1_08",
                "stageId": "stage_6",
                "structId": "struct_dates_times_holidays_appointments",
                "topic": "office",
                "level": "A2",
                "term": "available",
                "pos": "adj",
                "ipa": "/əˈveɪləbl/",
                "vi": "rảnh rỗi, có mặt được",
                "exampleEn": "I'm not available on Wednesday afternoon because of a workshop.",
                "exampleVi": "Chiều thứ Tư mình không rảnh vì có một buổi hội thảo."
            },
            {
                "id": "v_s6_t1_09",
                "stageId": "stage_6",
                "structId": "struct_dates_times_holidays_appointments",
                "topic": "daily",
                "level": "A2",
                "term": "public holiday",
                "pos": "n.phr",
                "ipa": "/ˈpʌblɪk ˈhɒlədeɪ/",
                "vi": "ngày nghỉ lễ chính thức",
                "exampleEn": "Our local clinic doesn't open on Sundays or public holidays.",
                "exampleVi": "Phòng khám gần nhà mình không mở cửa vào các ngày Chủ Nhật hay ngày nghỉ lễ."
            },
            {
                "id": "v_s6_t1_10",
                "stageId": "stage_6",
                "structId": "struct_dates_times_holidays_appointments",
                "topic": "office",
                "level": "A2",
                "term": "work for someone",
                "pos": "phr",
                "ipa": "/wɜːrk fər ˈsʌmwʌn/",
                "vi": "tiện lịch, phù hợp với ai đó",
                "exampleEn": "Does ten o'clock on Thursday morning work for you?",
                "exampleVi": "Mười giờ sáng thứ Năm có tiện cho bạn không?"
            },
            // --- TỪ VỰNG TRẠM 2: KẾ HOẠCH & DỰ ĐỊNH (BE GOING TO) ---
            {
                "id": "v_s6_t2_01",
                "stageId": "stage_6",
                "structId": "struct_be_going_to_plans_predictions",
                "topic": "daily",
                "level": "A2",
                "term": "repaint",
                "pos": "v",
                "ipa": "/ˌriːˈpeɪnt/",
                "vi": "sơn lại",
                "exampleEn": "We're going to repaint the living room this weekend.",
                "exampleVi": "Cuối tuần này chúng mình định sơn lại phòng khách."
            },
            {
                "id": "v_s6_t2_02",
                "stageId": "stage_6",
                "structId": "struct_be_going_to_plans_predictions",
                "topic": "office",
                "level": "A2",
                "term": "launch",
                "pos": "v",
                "ipa": "/lɔːntʃ/",
                "vi": "ra mắt, tung ra (sản phẩm/trang web)",
                "exampleEn": "Our company is going to launch a new website this autumn.",
                "exampleVi": "Công ty mình sắp ra mắt một trang web mới vào mùa thu này."
            },
            {
                "id": "v_s6_t2_03",
                "stageId": "stage_6",
                "structId": "struct_be_going_to_plans_predictions",
                "topic": "food_shop",
                "level": "A2",
                "term": "coffee maker",
                "pos": "n.phr",
                "ipa": "/ˈkɒfi ˈmeɪkər/",
                "vi": "máy pha cà phê",
                "exampleEn": "I'm going to buy a new coffee maker for my kitchen.",
                "exampleVi": "Mình định mua một chiếc máy pha cà phê mới cho căn bếp."
            },
            {
                "id": "v_s6_t2_04",
                "stageId": "stage_6",
                "structId": "struct_be_going_to_plans_predictions",
                "topic": "travel",
                "level": "A2",
                "term": "dark clouds",
                "pos": "n.phr",
                "ipa": "/dɑːrk klaʊdz/",
                "vi": "những đám mây đen",
                "exampleEn": "Look at those dark clouds, it's going to rain heavily.",
                "exampleVi": "Nhìn những đám mây đen kìa, trời sắp mưa to rồi đấy."
            },
            {
                "id": "v_s6_t2_05",
                "stageId": "stage_6",
                "structId": "struct_be_going_to_plans_predictions",
                "topic": "daily",
                "level": "A2",
                "term": "miss the train",
                "pos": "phr",
                "ipa": "/mɪs ðə treɪn/",
                "vi": "lỡ chuyến tàu",
                "exampleEn": "The traffic is terrible, so we're going to miss our train.",
                "exampleVi": "Đường đông quá, chúng mình sắp bị lỡ chuyến tàu mất rồi."
            },
            {
                "id": "v_s6_t2_06",
                "stageId": "stage_6",
                "structId": "struct_be_going_to_plans_predictions",
                "topic": "daily",
                "level": "A2",
                "term": "stay up late",
                "pos": "phr",
                "ipa": "/steɪ ʌp leɪt/",
                "vi": "thức khuya",
                "exampleEn": "I'm not going to stay up late tonight because I need some rest.",
                "exampleVi": "Tối nay mình sẽ không thức khuya vì mình cần nghỉ ngơi."
            },
            {
                "id": "v_s6_t2_07",
                "stageId": "stage_6",
                "structId": "struct_be_going_to_plans_predictions",
                "topic": "office",
                "level": "A2",
                "term": "change jobs",
                "pos": "phr",
                "ipa": "/tʃeɪndʒ dʒɒbz/",
                "vi": "đổi việc, chuyển việc",
                "exampleEn": "He isn't going to change jobs this year because he likes his team.",
                "exampleVi": "Anh ấy sẽ không đổi việc trong năm nay vì anh ấy thích nhóm của mình."
            },
            {
                "id": "v_s6_t2_08",
                "stageId": "stage_6",
                "structId": "struct_be_going_to_plans_predictions",
                "topic": "travel",
                "level": "A2",
                "term": "luggage",
                "pos": "n",
                "ipa": "/ˈlʌɡɪdʒ/",
                "vi": "hành lý",
                "exampleEn": "We aren't going to pack heavy luggage for this short trip.",
                "exampleVi": "Chúng mình sẽ không mang hành lý nặng cho chuyến đi ngắn này."
            },
            {
                "id": "v_s6_t2_09",
                "stageId": "stage_6",
                "structId": "struct_be_going_to_plans_predictions",
                "topic": "office",
                "level": "A2",
                "term": "present",
                "pos": "v",
                "ipa": "/prɪˈzent/",
                "vi": "trình bày, thuyết trình",
                "exampleEn": "When is our team going to present the new idea to the client?",
                "exampleVi": "Nhóm mình định trình bày ý tưởng mới với khách hàng khi nào?"
            },
            {
                "id": "v_s6_t2_10",
                "stageId": "stage_6",
                "structId": "struct_be_going_to_plans_predictions",
                "topic": "interview",
                "level": "B1",
                "term": "professional skills",
                "pos": "n.phr",
                "ipa": "/prəˈfeʃənl skɪlz/",
                "vi": "kỹ năng chuyên môn",
                "exampleEn": "How are you going to develop your professional skills next year?",
                "exampleVi": "Bạn dự định sẽ phát triển kỹ năng chuyên môn như thế nào trong năm tới?"
            },
            // --- TỪ VỰNG TRẠM 3: LỊCH HẸN ĐÃ CHỐT (PRESENT CONTINUOUS FOR FUTURE) ---
            {
                "id": "v_s6_t3_01",
                "stageId": "stage_6",
                "structId": "struct_present_continuous_future",
                "topic": "daily",
                "level": "A1",
                "term": "old friends",
                "pos": "n.phr",
                "ipa": "/oʊld frendz/",
                "vi": "những người bạn cũ, bạn lâu năm",
                "exampleEn": "I'm having dinner with some old friends tonight.",
                "exampleVi": "Tối nay mình sẽ đi ăn tối cùng một vài người bạn cũ."
            },
            {
                "id": "v_s6_t3_02",
                "stageId": "stage_6",
                "structId": "struct_present_continuous_future",
                "topic": "daily",
                "level": "A2",
                "term": "move into",
                "pos": "phr",
                "ipa": "/muːv ˈɪntuː/",
                "vi": "chuyển vào, dọn vào (nhà mới)",
                "exampleEn": "He's moving into a new apartment near his office next week.",
                "exampleVi": "Tuần tới anh ấy sẽ chuyển vào một căn hộ mới gần nơi làm việc."
            },
            {
                "id": "v_s6_t3_03",
                "stageId": "stage_6",
                "structId": "struct_present_continuous_future",
                "topic": "food_shop",
                "level": "A2",
                "term": "host",
                "pos": "v",
                "ipa": "/hoʊst/",
                "vi": "tổ chức, chủ trì (tiệc/sự kiện)",
                "exampleEn": "They're hosting a small barbecue in the garden this Sunday.",
                "exampleVi": "Chủ Nhật này họ sẽ tổ chức một bữa tiệc nướng nhỏ trong vườn."
            },
            {
                "id": "v_s6_t3_04",
                "stageId": "stage_6",
                "structId": "struct_present_continuous_future",
                "topic": "food_shop",
                "level": "A2",
                "term": "barbecue",
                "pos": "n",
                "ipa": "/ˈbɑːrbɪkjuː/",
                "vi": "bữa tiệc nướng ngoài trời",
                "exampleEn": "They're hosting a small barbecue in the garden this Sunday.",
                "exampleVi": "Chủ Nhật này họ sẽ tổ chức một bữa tiệc nướng nhỏ trong vườn."
            },
            {
                "id": "v_s6_t3_05",
                "stageId": "stage_6",
                "structId": "struct_present_continuous_future",
                "topic": "office",
                "level": "A2",
                "term": "attend",
                "pos": "v",
                "ipa": "/əˈtend/",
                "vi": "tham dự (hội thảo, tiệc, lớp học)",
                "exampleEn": "Our team is attending an online training session this Friday.",
                "exampleVi": "Thứ Sáu này nhóm mình sẽ tham dự một khóa đào tạo trực tuyến."
            },
            {
                "id": "v_s6_t3_06",
                "stageId": "stage_6",
                "structId": "struct_present_continuous_future",
                "topic": "office",
                "level": "B1",
                "term": "training session",
                "pos": "n.phr",
                "ipa": "/ˈtreɪnɪŋ ˈseʃn/",
                "vi": "buổi đào tạo, khóa tập huấn",
                "exampleEn": "Our team is attending an online training session this Friday.",
                "exampleVi": "Thứ Sáu này nhóm mình sẽ tham dự một khóa đào tạo trực tuyến."
            },
            {
                "id": "v_s6_t3_07",
                "stageId": "stage_6",
                "structId": "struct_present_continuous_future",
                "topic": "interview",
                "level": "A2",
                "term": "director",
                "pos": "n",
                "ipa": "/dɪˈrektər/",
                "vi": "giám đốc",
                "exampleEn": "I'm having my final interview with the director on Wednesday morning.",
                "exampleVi": "Sáng thứ Tư này mình có buổi phỏng vấn cuối cùng với giám đốc."
            },
            {
                "id": "v_s6_t3_08",
                "stageId": "stage_6",
                "structId": "struct_present_continuous_future",
                "topic": "office",
                "level": "A2",
                "term": "work from home",
                "pos": "phr",
                "ipa": "/wɜːrk frəm hoʊm/",
                "vi": "làm việc tại nhà",
                "exampleEn": "I'm not coming to the office tomorrow because I'm working from home.",
                "exampleVi": "Ngày mai mình không đến văn phòng vì mình làm việc tại nhà."
            },
            {
                "id": "v_s6_t3_09",
                "stageId": "stage_6",
                "structId": "struct_present_continuous_future",
                "topic": "travel",
                "level": "A2",
                "term": "booking",
                "pos": "n",
                "ipa": "/ˈbʊkɪŋ/",
                "vi": "đơn đặt phòng, đặt chỗ trước",
                "exampleEn": "We aren't staying at that hotel tonight because I changed the booking.",
                "exampleVi": "Tối nay chúng mình không ở lại khách sạn đó vì mình đã đổi đặt phòng rồi."
            },
            {
                "id": "v_s6_t3_10",
                "stageId": "stage_6",
                "structId": "struct_present_continuous_future",
                "topic": "office",
                "level": "B1",
                "term": "presentation",
                "pos": "n",
                "ipa": "/ˌprezənˈteɪʃn/",
                "vi": "bài thuyết trình, buổi trình bày",
                "exampleEn": "Who is leading the client presentation next week?",
                "exampleVi": "Tuần tới ai sẽ phụ trách dẫn dắt buổi thuyết trình cho khách hàng?"
            },
            // --- TỪ VỰNG TRẠM 4: MONG MUỐN & MỤC TIÊU (WANT / WOULD LIKE / HOPE / PLAN) ---
            {
                "id": "v_s6_t4_01",
                "stageId": "stage_6",
                "structId": "struct_desires_goals_want_hope_plan",
                "topic": "daily",
                "level": "A2",
                "term": "fluently",
                "pos": "adv",
                "ipa": "/ˈfluːəntli/",
                "vi": "một cách lưu loát, trôi chảy",
                "exampleEn": "I want to learn to speak English more fluently this year.",
                "exampleVi": "Mình muốn học nói tiếng Anh lưu loát hơn trong năm nay."
            },
            {
                "id": "v_s6_t4_02",
                "stageId": "stage_6",
                "structId": "struct_desires_goals_want_hope_plan",
                "topic": "office",
                "level": "A2",
                "term": "budget",
                "pos": "n",
                "ipa": "/ˈbʌdʒɪt/",
                "vi": "ngân sách",
                "exampleEn": "We'd like to discuss the budget before starting the project.",
                "exampleVi": "Chúng mình muốn thảo luận về ngân sách trước khi bắt đầu dự án."
            },
            {
                "id": "v_s6_t4_03",
                "stageId": "stage_6",
                "structId": "struct_desires_goals_want_hope_plan",
                "topic": "interview",
                "level": "B1",
                "term": "contribute",
                "pos": "v",
                "ipa": "/kənˈtrɪbjuːt/",
                "vi": "đóng góp",
                "exampleEn": "I'd like to contribute my experience to the company's growth.",
                "exampleVi": "Mình muốn đóng góp kinh nghiệm của bản thân cho sự phát triển của công ty."
            },
            {
                "id": "v_s6_t4_04",
                "stageId": "stage_6",
                "structId": "struct_desires_goals_want_hope_plan",
                "topic": "travel",
                "level": "A2",
                "term": "cherry blossom",
                "pos": "n.phr",
                "ipa": "/ˈtʃeri ˈblɒsəm/",
                "vi": "hoa anh đào",
                "exampleEn": "I hope to visit Japan during the next cherry blossom season.",
                "exampleVi": "Mình hy vọng sẽ được đi thăm Nhật Bản vào mùa hoa anh đào tới."
            },
            {
                "id": "v_s6_t4_05",
                "stageId": "stage_6",
                "structId": "struct_desires_goals_want_hope_plan",
                "topic": "office",
                "level": "B1",
                "term": "ahead of schedule",
                "pos": "phr",
                "ipa": "/əˈhed əv ˈskedʒuːl/",
                "vi": "sớm hơn dự kiến, vượt tiến độ",
                "exampleEn": "We hope to finish the project ahead of schedule.",
                "exampleVi": "Chúng mình hy vọng sẽ hoàn thành dự án sớm hơn dự kiến."
            },
            {
                "id": "v_s6_t4_06",
                "stageId": "stage_6",
                "structId": "struct_desires_goals_want_hope_plan",
                "topic": "interview",
                "level": "B1",
                "term": "HR department",
                "pos": "n.phr",
                "ipa": "/ˌeɪtʃ ˈɑːr dɪˈpɑːrtmənt/",
                "vi": "bộ phận nhân sự",
                "exampleEn": "He hopes to hear good news from the HR department soon.",
                "exampleVi": "Anh ấy hy vọng sẽ nhận được tin tốt từ bộ phận nhân sự sớm."
            },
            {
                "id": "v_s6_t4_07",
                "stageId": "stage_6",
                "structId": "struct_desires_goals_want_hope_plan",
                "topic": "travel",
                "level": "A2",
                "term": "explore",
                "pos": "v",
                "ipa": "/ɪkˈsplɔːr/",
                "vi": "khám phá",
                "exampleEn": "They plan to explore small towns along the central coast.",
                "exampleVi": "Họ dự định sẽ khám phá các thị trấn nhỏ dọc theo bờ biển miền Trung."
            },
            {
                "id": "v_s6_t4_08",
                "stageId": "stage_6",
                "structId": "struct_desires_goals_want_hope_plan",
                "topic": "office",
                "level": "B1",
                "term": "branch",
                "pos": "n",
                "ipa": "/bræntʃ/",
                "vi": "chi nhánh (công ty, ngân hàng)",
                "exampleEn": "Our company plans to open two more branches next year.",
                "exampleVi": "Công ty chúng mình dự định mở thêm hai chi nhánh nữa vào năm tới."
            },
            {
                "id": "v_s6_t4_09",
                "stageId": "stage_6",
                "structId": "struct_desires_goals_want_hope_plan",
                "topic": "daily",
                "level": "A2",
                "term": "opportunity",
                "pos": "n",
                "ipa": "/ˌɒpərˈtuːnəti/",
                "vi": "cơ hội",
                "exampleEn": "I don't want to miss this great opportunity to learn.",
                "exampleVi": "Mình không muốn bỏ lỡ cơ hội tuyệt vời này để học hỏi."
            },
            {
                "id": "v_s6_t4_10",
                "stageId": "stage_6",
                "structId": "struct_desires_goals_want_hope_plan",
                "topic": "interview",
                "level": "B1",
                "term": "achieve",
                "pos": "v",
                "ipa": "/əˈtʃiːv/",
                "vi": "đạt được (mục tiêu, thành tựu)",
                "exampleEn": "What do you hope to achieve in this new role?",
                "exampleVi": "Bạn hy vọng sẽ đạt được điều gì trong vai trò mới này?"
            },
            // --- TỪ VỰNG TRẠM 5: QUYẾT ĐỊNH TỨC THÌ, LỜI HỨA & DỰ ĐOÁN (WILL / WON'T) ---
            {
                "id": "v_s6_t5_01",
                "stageId": "stage_6",
                "structId": "struct_will_wont_decisions_promises_predictions",
                "topic": "office",
                "level": "A2",
                "term": "meeting summary",
                "pos": "n.phr",
                "ipa": "/ˈmiːtɪŋ ˈsʌməri/",
                "vi": "bản tóm tắt cuộc họp",
                "exampleEn": "I'll send you the meeting summary right after lunch.",
                "exampleVi": "Mình sẽ gửi cho bạn bản tóm tắt cuộc họp ngay sau bữa trưa."
            },
            {
                "id": "v_s6_t5_02",
                "stageId": "stage_6",
                "structId": "struct_will_wont_decisions_promises_predictions",
                "topic": "travel",
                "level": "A1",
                "term": "suitcase",
                "pos": "n",
                "ipa": "/ˈsuːtkeɪs/",
                "vi": "chiếc vali",
                "exampleEn": "That suitcase looks heavy, so I'll carry it upstairs for you.",
                "exampleVi": "Chiếc vali đó trông nặng quá, để mình xách nó lên tầng trên giúp bạn nhé."
            },
            {
                "id": "v_s6_t5_03",
                "stageId": "stage_6",
                "structId": "struct_will_wont_decisions_promises_predictions",
                "topic": "daily",
                "level": "A2",
                "term": "out of",
                "pos": "phr",
                "ipa": "/aʊt əv/",
                "vi": "hết sạch (đồ dùng, hàng hóa)",
                "exampleEn": "We're out of milk, so I'll buy a carton on my way home.",
                "exampleVi": "Nhà mình hết sữa rồi, nên mình sẽ mua một hộp trên đường về nhà."
            },
            {
                "id": "v_s6_t5_04",
                "stageId": "stage_6",
                "structId": "struct_will_wont_decisions_promises_predictions",
                "topic": "daily",
                "level": "A2",
                "term": "carton",
                "pos": "n",
                "ipa": "/ˈkɑːrtn/",
                "vi": "hộp giấy (đựng sữa, nước ép)",
                "exampleEn": "We're out of milk, so I'll buy a carton on my way home.",
                "exampleVi": "Nhà mình hết sữa rồi, nên mình sẽ mua một hộp trên đường về nhà."
            },
            {
                "id": "v_s6_t5_05",
                "stageId": "stage_6",
                "structId": "struct_will_wont_decisions_promises_predictions",
                "topic": "travel",
                "level": "A2",
                "term": "as soon as",
                "pos": "conj",
                "ipa": "/æz suːn æz/",
                "vi": "ngay khi",
                "exampleEn": "I promise I'll text you as soon as I arrive at the airport.",
                "exampleVi": "Mình hứa sẽ nhắn tin cho bạn ngay khi mình đến sân bay."
            },
            {
                "id": "v_s6_t5_06",
                "stageId": "stage_6",
                "structId": "struct_will_wont_decisions_promises_predictions",
                "topic": "office",
                "level": "B1",
                "term": "keep someone updated",
                "pos": "phr",
                "ipa": "/kiːp ˈsʌmwʌn ˌʌpˈdeɪtɪd/",
                "vi": "cập nhật thông tin cho ai đó",
                "exampleEn": "We'll keep you updated as soon as we get new information.",
                "exampleVi": "Chúng mình sẽ cập nhật cho bạn ngay khi có thông tin mới."
            },
            {
                "id": "v_s6_t5_07",
                "stageId": "stage_6",
                "structId": "struct_will_wont_decisions_promises_predictions",
                "topic": "daily",
                "level": "A2",
                "term": "secret",
                "pos": "n",
                "ipa": "/ˈsiːkrət/",
                "vi": "bí mật",
                "exampleEn": "Don't worry, I won't share your secret with anyone.",
                "exampleVi": "Đừng lo lắng, mình sẽ không chia sẻ bí mật của bạn với bất kỳ ai đâu."
            },
            {
                "id": "v_s6_t5_08",
                "stageId": "stage_6",
                "structId": "struct_will_wont_decisions_promises_predictions",
                "topic": "office",
                "level": "B1",
                "term": "attract",
                "pos": "v",
                "ipa": "/əˈtrækt/",
                "vi": "thu hút, lôi cuốn",
                "exampleEn": "I think this new design will attract more young customers.",
                "exampleVi": "Mình nghĩ thiết kế mới này sẽ thu hút nhiều khách hàng trẻ hơn."
            },
            {
                "id": "v_s6_t5_09",
                "stageId": "stage_6",
                "structId": "struct_will_wont_decisions_promises_predictions",
                "topic": "interview",
                "level": "B1",
                "term": "effectively",
                "pos": "adv",
                "ipa": "/ɪˈfektɪvli/",
                "vi": "một cách hiệu quả",
                "exampleEn": "I believe this experience will help me contribute effectively to the team.",
                "exampleVi": "Mình tin rằng kinh nghiệm này sẽ giúp mình đóng góp hiệu quả cho nhóm."
            },
            {
                "id": "v_s6_t5_10",
                "stageId": "stage_6",
                "structId": "struct_will_wont_decisions_promises_predictions",
                "topic": "daily",
                "level": "A2",
                "term": "remind",
                "pos": "v",
                "ipa": "/rɪˈmaɪnd/",
                "vi": "nhắc nhở",
                "exampleEn": "Will you remind me to call the doctor this afternoon?",
                "exampleVi": "Chiều nay bạn sẽ nhắc mình gọi cho bác sĩ chứ?"
            },
            // --- TỪ VỰNG TRẠM 6: KHẢ NĂNG & ĐỐI CHIẾU TƯƠNG LAI (MAY / MIGHT / WILL VS. GOING TO) ---
            {
                "id": "v_s6_t6_01",
                "stageId": "stage_6",
                "structId": "struct_may_might_will_vs_going_to",
                "topic": "travel",
                "level": "A2",
                "term": "delayed",
                "pos": "adj",
                "ipa": "/dɪˈleɪd/",
                "vi": "bị hoãn, chậm trễ",
                "exampleEn": "Our flight might be delayed because of the bad weather.",
                "exampleVi": "Chuyến bay của chúng mình có thể bị hoãn vì thời tiết xấu."
            },
            {
                "id": "v_s6_t6_02",
                "stageId": "stage_6",
                "structId": "struct_may_might_will_vs_going_to",
                "topic": "food_shop",
                "level": "A2",
                "term": "crowded",
                "pos": "adj",
                "ipa": "/ˈkraʊdɪd/",
                "vi": "đông đúc",
                "exampleEn": "This cafe may be quite crowded on Sunday morning.",
                "exampleVi": "Quán cà phê này có thể sẽ khá đông vào sáng Chủ Nhật."
            },
            {
                "id": "v_s6_t6_03",
                "stageId": "stage_6",
                "structId": "struct_may_might_will_vs_going_to",
                "topic": "daily",
                "level": "A2",
                "term": "lend",
                "pos": "v",
                "ipa": "/lend/",
                "vi": "cho mượn",
                "exampleEn": "Oh, you forgot your umbrella, so I'll lend you mine.",
                "exampleVi": "Ồ, bạn quên mang ô rồi, nên để mình cho bạn mượn chiếc ô của mình nhé."
            },
            {
                "id": "v_s6_t6_04",
                "stageId": "stage_6",
                "structId": "struct_may_might_will_vs_going_to",
                "topic": "office",
                "level": "B1",
                "term": "longer than expected",
                "pos": "phr",
                "ipa": "/ˈlɒŋɡər ðæn ɪkˈspektɪd/",
                "vi": "lâu hơn dự kiến",
                "exampleEn": "Look at this busy schedule, this project is going to take longer than expected.",
                "exampleVi": "Nhìn lịch trình dày đặc này xem, dự án này sẽ mất nhiều thời gian hơn dự kiến đấy."
            },
            {
                "id": "v_s6_t6_05",
                "stageId": "stage_6",
                "structId": "struct_may_might_will_vs_going_to",
                "topic": "daily",
                "level": "A2",
                "term": "confident",
                "pos": "adj",
                "ipa": "/ˈkɒnfɪdənt/",
                "vi": "tự tin",
                "exampleEn": "I think this book will help you feel more confident speaking English.",
                "exampleVi": "Mình nghĩ cuốn sách này sẽ giúp bạn cảm thấy tự tin hơn khi nói tiếng Anh."
            },
            {
                "id": "v_s6_t6_06",
                "stageId": "stage_6",
                "structId": "struct_may_might_will_vs_going_to",
                "topic": "travel",
                "level": "A2",
                "term": "old town",
                "pos": "n.phr",
                "ipa": "/oʊld taʊn/",
                "vi": "khu phố cổ",
                "exampleEn": "I'm going to walk around the old town, or I might visit a museum.",
                "exampleVi": "Mình định đi bộ quanh khu phố cổ, hoặc có thể mình sẽ ghé thăm một viện bảo tàng."
            },
            {
                "id": "v_s6_t6_07",
                "stageId": "stage_6",
                "structId": "struct_may_might_will_vs_going_to",
                "topic": "travel",
                "level": "A1",
                "term": "museum",
                "pos": "n",
                "ipa": "/mjuːˈziːəm/",
                "vi": "viện bảo tàng",
                "exampleEn": "I'm going to walk around the old town, or I might visit a museum.",
                "exampleVi": "Mình định đi bộ quanh khu phố cổ, hoặc có thể mình sẽ ghé thăm một viện bảo tàng."
            },
            {
                "id": "v_s6_t6_08",
                "stageId": "stage_6",
                "structId": "struct_may_might_will_vs_going_to",
                "topic": "office",
                "level": "B1",
                "term": "miss the deadline",
                "pos": "phr",
                "ipa": "/mɪs ðə ˈdedlaɪn/",
                "vi": "lỡ hạn chót",
                "exampleEn": "Don't worry, we won't miss the deadline because we planned carefully.",
                "exampleVi": "Đừng lo lắng, chúng mình sẽ không bỏ lỡ hạn chót đâu vì chúng mình đã lên kế hoạch cẩn thận rồi."
            },
            {
                "id": "v_s6_t6_09",
                "stageId": "stage_6",
                "structId": "struct_may_might_will_vs_going_to",
                "topic": "interview",
                "level": "B1",
                "term": "artificial intelligence",
                "pos": "n.phr",
                "ipa": "/ˌɑːrtɪˈfɪʃl ɪnˈtelɪdʒəns/",
                "vi": "trí tuệ nhân tạo (AI)",
                "exampleEn": "Do you think artificial intelligence will change how we work in the future?",
                "exampleVi": "Bạn có nghĩ trí tuệ nhân tạo sẽ thay đổi cách chúng ta làm việc trong tương lai không?"
            },
            {
                "id": "v_s6_t6_10",
                "stageId": "stage_6",
                "structId": "struct_may_might_will_vs_going_to",
                "topic": "interview",
                "level": "B1",
                "term": "do one's best",
                "pos": "phr",
                "ipa": "/duː wʌnz best/",
                "vi": "cố gắng hết sức",
                "exampleEn": "This challenge might be tough at first, but I'll do my best to learn fast.",
                "exampleVi": "Thử thách này có thể sẽ khó lúc ban đầu, nhưng mình sẽ cố gắng hết sức để học nhanh."
            }
        ]
    });
})(window);