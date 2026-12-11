/**
 * DỮ LIỆU CHẶNG 8: LẬP LUẬN, CÂU ĐIỀU KIỆN & GIAO TIẾP CHUYÊN SÂU (B1)
 * Tích hợp qua VA_DATA_REGISTRY (data/data_registry.js)
 */
(function (global) {
    if (!global.VA_DATA_REGISTRY || typeof global.VA_DATA_REGISTRY.registerStage !== 'function') {
        console.error('[stage_8] Chưa nạp data/data_registry.js');
        return;
    }

    global.VA_DATA_REGISTRY.registerStage('stage_8', {
        title: 'Chặng 8: Lập luận, Câu điều kiện & Giao tiếp chuyên sâu',
        structures: [
            // =========================================================================
            // TRẠM 1: ĐIỀU KIỆN THỰC TẾ & QUY LUẬT TỰ NHIÊN (ZERO & FIRST CONDITIONAL)
            // =========================================================================
            {
                id: "struct_zero_first_conditional",
                number: 43,
                stageId: "stage_8",
                stage: "Chặng 8: Lập luận, Câu điều kiện & Giao tiếp chuyên sâu",
                orderInStage: 1,
                level: "B1",
                topics: ["daily", "office", "food_shop", "travel", "interview"],
                title: "Điều kiện thực tế & Quy luật tự nhiên (Zero & First Conditional)",
                shortName: "Câu điều kiện thực tế (If / Unless)",
                formula: "Loại 0: If + Hiện tại đơn, Hiện tại đơn  |  Loại 1: If / Unless + Hiện tại đơn, S + will/won't/can + V (hoặc Mệnh lệnh)",
                description: "Dùng câu điều kiện loại 0 để nói về thói quen, quy trình và sự thật hiển nhiên; dùng câu điều kiện loại 1 để nêu các khả năng thực tế có thể xảy ra ở tương lai, lời hứa, cảnh báo hoặc hướng dẫn xử lý tình huống.",
                tips: [
                    "Quy tắc thép của câu điều kiện loại 1: trong mệnh đề chứa 'If' hoặc 'Unless', TUYỆT ĐỐI không dùng 'will' — luôn chia Hiện tại đơn ('If it rains...', không viết 'If it will rain...').",
                    "Dấu phẩy: khi mệnh đề 'If / Unless' đứng ĐẦU câu thì có dấu phẩy ngăn cách ở giữa; khi mệnh đề 'If' chuyển ra SAU câu thì KHÔNG cần dấu phẩy.",
                    "'Unless' mang nghĩa bằng 'If ... not' ('Trừ khi...'), nên sau 'Unless' động từ chia ở thể KHẲNG ĐỊNH ('Unless we solve this issue...', không viết 'Unless we don't solve...')."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st8_01_01",
                        context: "Tình huống 1/15 • Chia sẻ quy luật sức khỏe hằng ngày (Điều kiện loại 0)",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng Câu điều kiện loại 0 (Hiện tại đơn + Hiện tại đơn) để nói về một kết quả luôn đúng trong đời sống.",
                        vi: "Nếu bạn uống đủ nước, bạn sẽ cảm thấy tràn đầy năng lượng hơn trong ngày.",
                        sampleCasual: "If you drink enough water, you feel more energetic during the day.",
                        sampleFormal: "If you drink enough water, you feel more energetic during the day.",
                        ipa: "/ɪf juː drɪŋk ɪˈnʌf ˈwɔːtər juː fiːl mɔːr ˌenərˈdʒetɪk ˈdʊrɪŋ ðə deɪ/",
                        grammarHint: "Sự thật/quy luật luôn đúng dùng cả 2 vế Hiện tại đơn: 'If you drink enough water,' + 'you feel more energetic during the day'.",
                        hints: [
                            {
                                "en": "enough water",
                                "vi": "đủ nước",
                                "hintForm": "enough water",
                                "lemma": "enough water",
                                "hintVi": "đủ nước",
                                "lemmaVi": "đủ nước"
                            },
                            {
                                "en": "more energetic",
                                "vi": "tràn đầy năng lượng hơn",
                                "hintForm": "more energetic",
                                "lemma": "more energetic",
                                "hintVi": "tràn đầy năng lượng hơn",
                                "lemmaVi": "tràn đầy năng lượng hơn"
                            },
                            {
                                "en": "during the day",
                                "vi": "trong ngày",
                                "hintForm": "during the day",
                                "lemma": "during the day",
                                "hintVi": "trong ngày",
                                "lemmaVi": "trong ngày"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "If you drink enough water, you'll feel more energetic during the day." }
                        ],
                        keywords: ["if", "drink", "enough", "water", "feel", "energetic", "day"],
                        aiExplanation: {
                            "context_summary": "Câu mẫu chuẩn cho Điều kiện loại 0: diễn tả quy luật sức khỏe luôn đúng mỗi khi bạn thực hiện.",
                            "grammar_points": [
                                "Cả hai vế đều chia Hiện tại đơn ('drink' và 'feel') vì đây là kết quả tự nhiên luôn xảy ra.",
                                "'enough' đứng trước danh từ ('enough water') và tính từ 'energetic' đứng sau 'feel'."
                            ],
                            "native_alternatives": [
                                { "en": "When you stay hydrated, you feel much more energetic throughout the day.", "note_vi": "'stay hydrated' = giữ cơ thể đủ nước — cụm sức khỏe rất bản xứ." }
                            ],
                            "pro_tip": "Phát âm 'energetic' nhấn âm 3: /ˌenərˈdʒetɪk/."
                        }
                    },
                    {
                        id: "st8_01_02",
                        context: "Tình huống 2/15 • Nói về thói quen giấc ngủ của bản thân (Điều kiện loại 0)",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "daily",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng Câu điều kiện loại 0 kể về quy luật cá nhân luôn lặp lại mỗi khi thiếu ngủ.",
                        vi: "Nếu mình ngủ ít hơn sáu tiếng, mình thấy khó tập trung vào sáng hôm sau.",
                        sampleCasual: "If I sleep less than six hours, I struggle to focus the next morning.",
                        sampleFormal: "If I sleep less than six hours, I struggle to focus the next morning.",
                        ipa: "/ɪf aɪ sliːp les ðæn sɪks ˈaʊərz aɪ ˈstrʌɡl tə ˈfoʊkəs ðə nekst ˈmɔːrnɪŋ/",
                        grammarHint: "Dùng cụm tự nhiên 'struggle to focus' (vật lộn/khó tập trung) ở Hiện tại đơn cùng 'less than six hours'.",
                        hints: [
                            {
                                "en": "six hours",
                                "vi": "sáu tiếng",
                                "hintForm": "six hours",
                                "lemma": "six hours",
                                "hintVi": "sáu tiếng",
                                "lemmaVi": "sáu tiếng"
                            },
                            {
                                "en": "struggle to focus",
                                "vi": "khó tập trung",
                                "hintForm": "struggle to focus",
                                "lemma": "struggle to focus",
                                "hintVi": "khó tập trung",
                                "lemmaVi": "khó tập trung"
                            },
                            {
                                "en": "next morning",
                                "vi": "sáng hôm sau",
                                "hintForm": "next morning",
                                "lemma": "next morning",
                                "hintVi": "sáng hôm sau",
                                "lemmaVi": "sáng hôm sau"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "If I get less than six hours of sleep, I struggle to focus the next morning." }
                        ],
                        keywords: ["if", "sleep", "less", "six", "hours", "struggle", "focus", "morning"],
                        aiExplanation: {
                            "context_summary": "Câu giao tiếp đời thường sắc nét giúp bạn mở rộng cách diễn đạt 'khó làm gì' bằng động từ 'struggle to + V'.",
                            "grammar_points": [
                                "'struggle to + V nguyên mẫu' = chật vật, rất khó khăn mới làm được điều gì ('struggle to focus', 'struggle to wake up').",
                                "Với khoảng thời gian tính như một tổng lượng ('six hours'), người bản xứ dùng 'less than six hours'."
                            ],
                            "native_alternatives": [
                                { "en": "If I don't get at least six hours of sleep, I can barely focus the next morning.", "note_vi": "'can barely focus' = hầu như không thể tập trung nổi." }
                            ],
                            "pro_tip": "Phát âm 'struggle' nhấn âm 1: /ˈstrʌɡl/."
                        }
                    },
                    {
                        id: "st8_01_03",
                        context: "Tình huống 3/15 • Giải thích quy trình chăm sóc khách hàng của công ty (Điều kiện loại 0)",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "office",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng Câu điều kiện loại 0 mô tả quy chuẩn vận hành cố định ở doanh nghiệp.",
                        vi: "Nếu một khách hàng báo lỗi, nhóm hỗ trợ của chúng mình phản hồi trong vòng hai giờ.",
                        sampleCasual: "If a customer reports a bug, our support team replies within two hours.",
                        sampleFormal: "If a customer reports a bug, our support team responds within two hours.",
                        ipa: "/ɪf ə ˈkʌstəmər rɪˈpɔːrts ə bʌɡ ˈaʊər səˈpɔːrt tiːm rɪˈplaɪz wɪˈðɪn tuː ˈaʊərz/",
                        grammarHint: "Cả 2 chủ ngữ số ít đều chia '-s/-ies': 'reports a bug' và 'replies' + giới từ 'within two hours' (trong vòng 2 giờ).",
                        hints: [
                            {
                                "en": "reports a bug",
                                "vi": "báo lỗi (phần mềm)",
                                "hintForm": "reports a bug",
                                "lemma": "reports a bug",
                                "hintVi": "báo lỗi (phần mềm)",
                                "lemmaVi": "báo lỗi (phần mềm)"
                            },
                            {
                                "en": "support team",
                                "vi": "nhóm hỗ trợ",
                                "hintForm": "support team",
                                "lemma": "support team",
                                "hintVi": "nhóm hỗ trợ",
                                "lemmaVi": "nhóm hỗ trợ"
                            },
                            {
                                "en": "within two hours",
                                "vi": "trong vòng hai giờ",
                                "hintForm": "within two hours",
                                "lemma": "within two hours",
                                "hintVi": "trong vòng hai giờ",
                                "lemmaVi": "trong vòng hai giờ"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "If a customer reports a bug, our support team responds within two hours." }
                        ],
                        keywords: ["if", "customer", "reports", "bug", "support", "team", "replies", "within"],
                        aiExplanation: {
                            "context_summary": "Câu trình bày quy trình làm việc (SLA) gọn gàng, chuyên nghiệp khi giới thiệu dịch vụ với khách hàng.",
                            "grammar_points": [
                                "Động từ 'reply' khi chia ngôi số ít đổi '-y' thành '-ies': 'replies' (/rɪˈplaɪz/).",
                                "Giới từ 'within + khoảng thời gian' = trong phạm vi không quá khoảng thời gian đó ('within two hours', 'within 24 hours')."
                            ],
                            "native_alternatives": [
                                { "en": "Whenever a customer reports a bug, our support team gets back to them within two hours.", "note_vi": "'Whenever' = bất cứ khi nào; 'get back to someone' = phản hồi lại." }
                            ],
                            "pro_tip": "Trong công nghệ, 'bug' là lỗi kỹ thuật/lỗi phần mềm, rất ngắn gọn và chuẩn quốc tế."
                        }
                    },
                    {
                        id: "st8_01_04",
                        context: "Tình huống 4/15 • Lên kế hoạch đi chơi cuối tuần tùy thời tiết (Điều kiện loại 1)",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "A2",
                        topic: "travel",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Dùng Câu điều kiện loại 1 ('If + Hiện tại đơn, S + will + V') cho kế hoạch có khả năng cao vào ngày mai.",
                        vi: "Nếu ngày mai trời nắng, chúng mình sẽ thuê xe đạp và dạo quanh hồ.",
                        sampleCasual: "If it's sunny tomorrow, we'll rent bicycles and ride around the lake.",
                        sampleFormal: "If it is sunny tomorrow, we will rent bicycles and ride around the lake.",
                        ipa: "/ɪf ɪts ˈsʌni təˈmɒroʊ wiːl rent ˈbaɪsɪklz ənd raɪd əˈraʊnd ðə leɪk/",
                        grammarHint: "Dù có 'tomorrow', mệnh đề 'If' vẫn dùng Hiện tại đơn 'If it's sunny tomorrow' (KHÔNG viết 'If it will be sunny') + vế chính 'we'll rent...'.",
                        hints: [
                            {
                                "en": "sunny",
                                "vi": "có nắng",
                                "hintForm": "sunny",
                                "lemma": "sunny",
                                "hintVi": "có nắng",
                                "lemmaVi": "có nắng"
                            },
                            {
                                "en": "rent bicycles",
                                "vi": "thuê xe đạp",
                                "hintForm": "rent bicycles",
                                "lemma": "rent bicycles",
                                "hintVi": "thuê xe đạp",
                                "lemmaVi": "thuê xe đạp"
                            },
                            {
                                "en": "around the lake",
                                "vi": "quanh hồ",
                                "hintForm": "around the lake",
                                "lemma": "around the lake",
                                "hintVi": "quanh hồ",
                                "lemmaVi": "quanh hồ"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "If it's sunny tomorrow, we'll rent bikes and ride around the lake." }
                        ],
                        keywords: ["if", "sunny", "tomorrow", "we'll", "rent", "bicycles", "ride", "lake"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu điều kiện loại 1 kinh điển khi lên kế hoạch du lịch hay dã ngoại phụ thuộc thời tiết.",
                            "grammar_points": [
                                "Nhắc lại quy tắc vàng: KHÔNG bao giờ đặt 'will' trong vế 'If' dù đang nói về ngày mai ('If it's sunny tomorrow').",
                                "Một trợ động từ 'we'll' dùng chung cho cả hai động từ nguyên mẫu 'rent' và 'ride'."
                            ],
                            "native_alternatives": [
                                { "en": "If the weather's nice tomorrow, we'll rent some bikes and cycle around the lake.", "note_vi": "'cycle around' = đạp xe dạo quanh." }
                            ],
                            "pro_tip": "Trong văn nói hằng ngày, 'bikes' gọn và phổ biến hơn 'bicycles'."
                        }
                    },
                    {
                        id: "st8_01_05",
                        context: "Tình huống 5/15 • Chốt lịch phản hồi bài viết với đồng nghiệp (Điều kiện loại 1)",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "office",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Dùng Câu điều kiện loại 1 để đưa ra cam kết phối hợp công việc rõ ràng.",
                        vi: "Nếu bạn gửi bản nháp trước buổi trưa, mình sẽ xem lại nó vào chiều nay.",
                        sampleCasual: "If you send the draft before noon, I'll review it this afternoon.",
                        sampleFormal: "If you send the draft before noon, I will review it this afternoon.",
                        ipa: "/ɪf juː send ðə dræft bɪˈfɔːr nuːn aɪl rɪˈvjuː ɪt ðɪs ˌæftərˈnuːn/",
                        grammarHint: "Vế điều kiện dùng Hiện tại đơn 'If you send the draft before noon,' + vế cam kết 'I'll review it this afternoon'.",
                        hints: [
                            {
                                "en": "draft",
                                "vi": "bản nháp",
                                "hintForm": "draft",
                                "lemma": "draft",
                                "hintVi": "bản nháp",
                                "lemmaVi": "bản nháp"
                            },
                            {
                                "en": "before noon",
                                "vi": "trước buổi trưa (12 giờ)",
                                "hintForm": "before noon",
                                "lemma": "before noon",
                                "hintVi": "trước buổi trưa (12 giờ)",
                                "lemmaVi": "trước buổi trưa (12 giờ)"
                            },
                            {
                                "en": "review",
                                "vi": "xem lại, duyệt lại",
                                "hintForm": "review",
                                "lemma": "review",
                                "hintVi": "xem lại, duyệt lại",
                                "lemmaVi": "xem lại, duyệt lại"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "If you send me the draft before noon, I'll review it this afternoon." }
                        ],
                        keywords: ["if", "send", "draft", "before", "noon", "i'll", "review", "afternoon"],
                        aiExplanation: {
                            "context_summary": "Câu giao tiếp văn phòng chuẩn mực để đặt mốc thời gian rõ ràng giữa hai bên phối hợp.",
                            "grammar_points": [
                                "'noon' (12 giờ trưa) không dùng mạo từ 'the': nói 'before noon', 'at noon', 'by noon'.",
                                "Động từ 'review' mang nghĩa đọc rà soát, kiểm tra kỹ và góp ý chỉnh sửa."
                            ],
                            "native_alternatives": [
                                { "en": "If you get the draft over to me before noon, I'll look it over this afternoon.", "note_vi": "'look something over' = xem lướt kiểm tra lại." }
                            ],
                            "pro_tip": "Phát âm 'draft' theo Anh-Mỹ là /dræft/ (âm /æ/ mở miệng)."
                        }
                    },
                    {
                        id: "st8_01_06",
                        context: "Tình huống 6/15 • Giới thiệu chương trình khuyến mãi tại cửa hàng",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "A2",
                        topic: "food_shop",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Dùng Câu điều kiện loại 1 để nêu ưu đãi đi kèm điều kiện mua hàng cụ thể.",
                        vi: "Nếu bạn mua hai gói cà phê, cửa hàng sẽ tặng bạn một chiếc cốc miễn phí.",
                        sampleCasual: "If you buy two packs of coffee, the store will give you a free mug.",
                        sampleFormal: "If you buy two packs of coffee, the store will give you a free mug.",
                        ipa: "/ɪf juː baɪ tuː pæks əv ˈkɒfi ðə stɔːr wɪl ɡɪv juː ə friː mʌɡ/",
                        grammarHint: "Dùng 'two packs of coffee' (hai gói cà phê) + vế chính 'the store will give you a free mug'.",
                        hints: [
                            {
                                "en": "packs of coffee",
                                "vi": "gói cà phê",
                                "hintForm": "packs of coffee",
                                "lemma": "packs of coffee",
                                "hintVi": "gói cà phê",
                                "lemmaVi": "gói cà phê"
                            },
                            {
                                "en": "store",
                                "vi": "cửa hàng",
                                "hintForm": "store",
                                "lemma": "store",
                                "hintVi": "cửa hàng",
                                "lemmaVi": "cửa hàng"
                            },
                            {
                                "en": "free mug",
                                "vi": "chiếc cốc miễn phí",
                                "hintForm": "free mug",
                                "lemma": "free mug",
                                "hintVi": "chiếc cốc miễn phí",
                                "lemmaVi": "chiếc cốc miễn phí"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "If you buy two bags of coffee, the store will give you a free mug." }
                        ],
                        keywords: ["if", "buy", "two", "packs", "coffee", "store", "give", "free", "mug"],
                        aiExplanation: {
                            "context_summary": "Câu giao tiếp mua sắm quen thuộc khi nghe hoặc giải thích ưu đãi khuyến mãi.",
                            "grammar_points": [
                                "'mug' là chiếc cốc sứ/cốc có quai cầm to (hay uống cà phê, trà), khác với 'glass' (ly thủy tinh) hay 'cup' (tách nhỏ có đĩa lót).",
                                "Cấu trúc 'give + [người] + [vật]': 'give you a free mug'."
                            ],
                            "native_alternatives": [
                                { "en": "Buy two packs of coffee and you'll get a free mug.", "note_vi": "Cách nói ngắn gọn kiểu biển quảng cáo rất hay gặp ở cửa hàng." }
                            ],
                            "pro_tip": "Với cà phê đóng gói siêu thị, cả 'packs of coffee' và 'bags of coffee' đều tự nhiên."
                        }
                    },
                    {
                        id: "st8_01_07",
                        context: "Tình huống 7/15 • Khuyên bạn đặt vé sớm cho chuyến du lịch sắp tới",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "A2",
                        topic: "travel",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Dùng Câu điều kiện loại 1 để thuyết phục bạn đồng hành chốt kế hoạch sớm.",
                        vi: "Nếu chúng mình đặt vé tàu sớm, chúng mình sẽ tiết kiệm được khá nhiều tiền.",
                        sampleCasual: "If we book the train tickets early, we'll save quite a lot of money.",
                        sampleFormal: "If we book the train tickets early, we will save quite a lot of money.",
                        ipa: "/ɪf wiː bʊk ðə treɪn ˈtɪkɪts ˈɜːrli wiːl seɪv kwaɪt ə lɒt əv ˈmʌni/",
                        grammarHint: "Dùng 'If we book the train tickets early,' + cụm lượng từ tự nhiên 'quite a lot of money' (khá nhiều tiền).",
                        hints: [
                            {
                                "en": "train tickets",
                                "vi": "vé tàu",
                                "hintForm": "train tickets",
                                "lemma": "train tickets",
                                "hintVi": "vé tàu",
                                "lemmaVi": "vé tàu"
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
                                "en": "save",
                                "vi": "tiết kiệm",
                                "hintForm": "save",
                                "lemma": "save",
                                "hintVi": "tiết kiệm",
                                "lemmaVi": "tiết kiệm"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "If we book the train tickets in advance, we'll save quite a lot of money." }
                        ],
                        keywords: ["if", "book", "train", "tickets", "early", "we'll", "save", "money"],
                        aiExplanation: {
                            "context_summary": "Câu gợi ý thực tế khi cùng bạn bè hoặc gia đình lên kế hoạch đặt vé cho kỳ nghỉ lễ.",
                            "grammar_points": [
                                "'quite a lot of + danh từ' mang nghĩa 'khá nhiều', nghe mềm mại và bản xứ hơn chỉ nói 'a lot of'.",
                                "'early' vừa là tính từ vừa là trạng từ ('book early', không có 'earlily')."
                            ],
                            "native_alternatives": [
                                { "en": "If we book our train tickets ahead of time, we'll save a good amount of money.", "note_vi": "'ahead of time' = đặt trước sớm hơn dự kiến." }
                            ],
                            "pro_tip": "Bạn có thể đổi 'early' thành 'in advance' (đặt trước) để câu nghe trang trọng hơn một bậc."
                        }
                    },
                    {
                        id: "st8_01_08",
                        context: "Tình huống 8/15 • Thông báo thời gian có thể nhận việc trong buổi phỏng vấn",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "interview",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Mở rộng Điều kiện loại 1: vế chính có thể dùng 'can / may / should' thay cho 'will' để nói về khả năng sẵn sàng.",
                        vi: "Nếu mình nhận được vị trí này, mình có thể bắt đầu làm việc vào đầu tháng tới.",
                        sampleCasual: "If I get this position, I can start working at the beginning of next month.",
                        sampleFormal: "If I am offered this position, I can start working at the beginning of next month.",
                        ipa: "/ɪf aɪ ɡet ðɪs pəˈzɪʃn aɪ kæn stɑːrt ˈwɜːrkɪŋ æt ðə bɪˈɡɪnɪŋ əv nekst mʌnθ/",
                        grammarHint: "Vế chính dùng 'I can start working' + cụm thời gian chuẩn 'at the beginning of next month' (vào đầu tháng tới).",
                        hints: [
                            {
                                "en": "position",
                                "vi": "vị trí công việc",
                                "hintForm": "position",
                                "lemma": "position",
                                "hintVi": "vị trí công việc",
                                "lemmaVi": "vị trí công việc"
                            },
                            {
                                "en": "start working",
                                "vi": "bắt đầu làm việc",
                                "hintForm": "start working",
                                "lemma": "start working",
                                "hintVi": "bắt đầu làm việc",
                                "lemmaVi": "bắt đầu làm việc"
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
                            { label: "Tự nhiên khác", en: "If I get this role, I can start working at the start of next month." }
                        ],
                        keywords: ["if", "get", "position", "can", "start", "working", "beginning", "next", "month"],
                        aiExplanation: {
                            "context_summary": "Câu trả lời rất rõ ràng và chuyên nghiệp khi nhà tuyển dụng hỏi thời điểm bạn có thể bắt đầu công việc mới.",
                            "grammar_points": [
                                "Trong câu điều kiện loại 1, vế kết quả không nhất thiết lúc nào cũng là 'will' — dùng 'can' nhấn mạnh khả năng sẵn sàng ('I can start...').",
                                "Cụm cố định: 'at the beginning of [tháng/năm]' (vào đầu...) và 'at the end of [tháng/năm]' (vào cuối...)."
                            ],
                            "native_alternatives": [
                                { "en": "If I'm selected for this position, I'll be available to start early next month.", "note_vi": "Cách nói trang trọng và tinh tế cho vòng phỏng vấn cuối." }
                            ],
                            "pro_tip": "Phát âm 'position' nhấn âm 2: /pəˈzɪʃn/."
                        }
                    },
                    {
                        id: "st8_01_09",
                        context: "Tình huống 9/15 • Giục bạn nhanh chân kẻo lỡ chuyến xe cuối",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "A2",
                        topic: "daily",
                        tense: "future",
                        form: "negative",
                        explanation: "Dùng mệnh đề điều kiện phủ định 'If you don't + V' để cảnh báo hậu quả trước mắt.",
                        vi: "Nếu bạn không rời nhà ngay bây giờ, bạn sẽ bị muộn chuyến xe buýt cuối cùng.",
                        sampleCasual: "If you don't leave right now, you'll miss the last bus.",
                        sampleFormal: "If you do not leave right now, you will miss the last bus.",
                        ipa: "/ɪf juː doʊnt liːv raɪt naʊ juːl mɪs ðə læst bʌs/",
                        grammarHint: "Phủ định ở vế 'If' mượn trợ động từ Hiện tại đơn 'don't leave' (KHÔNG dùng 'won't leave') + vế chính 'you'll miss the last bus'.",
                        hints: [
                            {
                                "en": "leave",
                                "vi": "rời đi",
                                "hintForm": "leave",
                                "lemma": "leave",
                                "hintVi": "rời đi",
                                "lemmaVi": "rời đi"
                            },
                            {
                                "en": "right now",
                                "vi": "ngay bây giờ",
                                "hintForm": "right now",
                                "lemma": "right now",
                                "hintVi": "ngay bây giờ",
                                "lemmaVi": "ngay bây giờ"
                            },
                            {
                                "en": "last bus",
                                "vi": "chuyến xe buýt cuối cùng",
                                "hintForm": "last bus",
                                "lemma": "last bus",
                                "hintVi": "chuyến xe buýt cuối cùng",
                                "lemmaVi": "chuyến xe buýt cuối cùng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Unless you leave right now, you'll miss the last bus." }
                        ],
                        keywords: ["if", "don't", "leave", "right", "now", "you'll", "miss", "last", "bus"],
                        aiExplanation: {
                            "context_summary": "Câu nhắc nhở quen thuộc hằng ngày giúp rèn phản xạ phủ định chuẩn ở vế 'If'.",
                            "grammar_points": [
                                "Phủ định trong vế 'If' loại 1 luôn dùng 'don't / doesn't + V' (tuyệt đối không viết 'If you won't leave').",
                                "Rút gọn tự nhiên: 'you will' → 'you'll' (/juːl/)."
                            ],
                            "native_alternatives": [
                                { "en": "If you don't head out now, you're going to miss the last bus.", "note_vi": "'head out' = ra khỏi cửa lên đường." }
                            ],
                            "pro_tip": "Bạn có thể biến nhanh 'If you don't leave' thành 'Unless you leave' với nghĩa tương đương hoàn toàn."
                        }
                    },
                    {
                        id: "st8_01_10",
                        context: "Tình huống 10/15 • Hướng dẫn đồng nghiệp xử lý lỗi tải file lên hệ thống",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "office",
                        tense: "future",
                        form: "negative",
                        explanation: "Kết hợp 'If + Hiện tại đơn phủ định (doesn't)' với câu mệnh lệnh ('check...') để đưa hướng dẫn kỹ thuật gọn gàng.",
                        vi: "Nếu tệp tin không tải lên đúng cách, hãy kiểm tra kết nối mạng của bạn trước.",
                        sampleCasual: "If the file doesn't upload properly, check your internet connection first.",
                        sampleFormal: "If the file does not upload properly, please check your internet connection first.",
                        ipa: "/ɪf ðə faɪl ˈdʌznt ʌpˈloʊd ˈprɒpərli tʃek jʊr ˈɪntərnet kəˈnekʃn fɜːrst/",
                        grammarHint: "Chủ ngữ số ít 'the file' dùng 'doesn't upload properly' + vế hướng dẫn bắt đầu bằng động từ nguyên mẫu 'check your internet connection first'.",
                        hints: [
                            {
                                "en": "upload properly",
                                "vi": "tải lên đúng cách",
                                "hintForm": "upload properly",
                                "lemma": "upload properly",
                                "hintVi": "tải lên đúng cách",
                                "lemmaVi": "tải lên đúng cách"
                            },
                            {
                                "en": "internet connection",
                                "vi": "kết nối mạng",
                                "hintForm": "internet connection",
                                "lemma": "Internet connection",
                                "hintVi": "kết nối mạng",
                                "lemmaVi": "kết nối mạng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "If the file doesn't upload properly, please check your internet connection first." }
                        ],
                        keywords: ["if", "file", "doesn't", "upload", "properly", "check", "internet", "connection"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu hướng dẫn xử lý sự cố (troubleshooting) siêu thực tế trong công việc hằng ngày.",
                            "grammar_points": [
                                "Vế chính của Câu điều kiện loại 1 có thể là câu mệnh lệnh ('check...', 'call me...', 'restart...') để hướng dẫn bước xử lý ngay lập tức.",
                                "Trạng từ 'properly' (một cách đúng chuẩn, trơn tru) rất hay đi với các động từ kỹ thuật ('work properly', 'upload properly')."
                            ],
                            "native_alternatives": [
                                { "en": "If the file fails to upload properly, check your internet connection first.", "note_vi": "'fail to + V' = không thực hiện được, nghe rất chuẩn kỹ thuật." }
                            ],
                            "pro_tip": "Động từ 'upload' (tải lên) nhấn âm 2 (/ʌpˈloʊd/), đối lập với 'download' (tải xuống)."
                        }
                    },
                    {
                        id: "st8_01_11",
                        context: "Tình huống 11/15 • Chốt phương án dự phòng nếu tối nay trời mưa",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "A2",
                        topic: "travel",
                        tense: "future",
                        form: "negative",
                        explanation: "Dùng vế chính phủ định 'we won't + V' trong Câu điều kiện loại 1 để nêu kế hoạch hủy hoạt động ngoài trời.",
                        vi: "Nếu trời mưa to tối nay, chúng mình sẽ không ăn tối ngoài trời đâu.",
                        sampleCasual: "If it rains heavily tonight, we won't have dinner outdoors.",
                        sampleFormal: "If it rains heavily tonight, we will not have dinner outdoors.",
                        ipa: "/ɪf ɪt reɪnz ˈhevɪli təˈnaɪt wiː woʊnt hæv ˈdɪnər ˌaʊtˈdɔːrz/",
                        grammarHint: "Chủ ngữ 'it' chia 'rains' thêm '-s' ('If it rains heavily tonight,') + vế chính phủ định 'we won't have dinner outdoors'.",
                        hints: [
                            {
                                "en": "rains heavily",
                                "vi": "mưa to",
                                "hintForm": "rains heavily",
                                "lemma": "rains heavily",
                                "hintVi": "mưa to",
                                "lemmaVi": "mưa to"
                            },
                            {
                                "en": "dinner",
                                "vi": "bữa tối",
                                "hintForm": "dinner",
                                "lemma": "dinner",
                                "hintVi": "bữa tối",
                                "lemmaVi": "bữa tối"
                            },
                            {
                                "en": "outdoors",
                                "vi": "ngoài trời",
                                "hintForm": "outdoors",
                                "lemma": "outdoors",
                                "hintVi": "ngoài trời",
                                "lemmaVi": "ngoài trời"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "If it rains heavily tonight, we won't eat dinner outside." }
                        ],
                        keywords: ["if", "rains", "heavily", "tonight", "won't", "dinner", "outdoors"],
                        aiExplanation: {
                            "context_summary": "Câu trao đổi thực tế khi đi du lịch biển hoặc tổ chức tiệc sân vườn gặp ngày thời tiết thất thường.",
                            "grammar_points": [
                                "Nhớ chia '-s' cho 'rains' vì chủ ngữ là 'it' ở Hiện tại đơn.",
                                "Phân biệt: 'outdoors' (có '-s') là trạng từ đứng cuối câu ('have dinner outdoors'), còn 'outdoor' (không '-s') là tính từ đứng trước danh từ ('outdoor dinner')."
                            ],
                            "native_alternatives": [
                                { "en": "If it pours tonight, we'll move dinner indoors.", "note_vi": "'indoors' (trong nhà) là từ trái nghĩa trực tiếp của 'outdoors'." }
                            ],
                            "pro_tip": "Ghi nhớ cặp trạng từ có '-s': 'outdoors' (ngoài trời) ↔ 'indoors' (trong nhà)."
                        }
                    },
                    {
                        id: "st8_01_12",
                        context: "Tình huống 12/15 • Cảnh báo sớm rủi ro chi phí trong cuộc họp nhóm",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "office",
                        tense: "future",
                        form: "negative",
                        explanation: "Dùng liên từ 'Unless' (= 'If ... not') để cảnh báo sắc gọn hơn trong lập luận công việc.",
                        vi: "Trừ khi chúng mình giải quyết vấn đề này sớm, chi phí sẽ tiếp tục tăng.",
                        sampleCasual: "Unless we solve this issue soon, the costs will keep rising.",
                        sampleFormal: "Unless we resolve this issue soon, the costs will continue to rise.",
                        ipa: "/ənˈles wiː sɒlv ðɪs ˈɪʃuː suːn ðə kɒsts wɪl kiːp ˈraɪzɪŋ/",
                        grammarHint: "Sau 'Unless' dùng động từ KHẲNG ĐỊNH ('Unless we solve this issue soon,') + 'keep + V-ing' ('will keep rising').",
                        hints: [
                            {
                                "en": "solve this issue",
                                "vi": "giải quyết vấn đề này",
                                "hintForm": "solve this issue",
                                "lemma": "solve this issue",
                                "hintVi": "giải quyết vấn đề này",
                                "lemmaVi": "giải quyết vấn đề này"
                            },
                            {
                                "en": "costs",
                                "vi": "chi phí",
                                "hintForm": "costs",
                                "lemma": "cost",
                                "hintVi": "chi phí",
                                "lemmaVi": "có giá là, tốn"
                            },
                            {
                                "en": "keep rising",
                                "vi": "tiếp tục tăng",
                                "hintForm": "keep rising",
                                "lemma": "keep rising",
                                "hintVi": "tiếp tục tăng",
                                "lemmaVi": "tiếp tục tăng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "If we don't solve this issue soon, the costs will keep rising." }
                        ],
                        keywords: ["unless", "solve", "issue", "soon", "costs", "will", "keep", "rising"],
                        aiExplanation: {
                            "context_summary": "Câu lập luận rất chuyên nghiệp ở trình độ B1 giúp cảnh báo rủi ro mà vẫn giữ giọng điệu khách quan.",
                            "grammar_points": [
                                "'Unless we solve...' = 'If we don't solve...' — vì bản thân 'unless' đã chứa nghĩa phủ định nên tuyệt đối không thêm 'don't' phía sau.",
                                "Cấu trúc 'keep + V-ing' ('keep rising') diễn tả xu hướng tiếp diễn liên tục."
                            ],
                            "native_alternatives": [
                                { "en": "Unless we address this issue soon, costs will keep going up.", "note_vi": "'address an issue' = xử lý, giải quyết một vấn đề." }
                            ],
                            "pro_tip": "Phát âm 'unless' nhấn âm 2: /ənˈles/."
                        }
                    },
                    {
                        id: "st8_01_13",
                        context: "Tình huống 13/15 • Nêu chính sách bảo hành/hoàn tiền khi mua hàng online",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "food_shop",
                        tense: "future",
                        form: "affirmative",
                        explanation: "Đảo mệnh đề 'if' ra phía sau câu (KHÔNG dùng dấu phẩy ở giữa) để nhấn mạnh cam kết hoàn tiền lên đầu.",
                        vi: "Nhân viên sẽ hoàn tiền đầy đủ nếu sản phẩm bị hỏng khi giao đến.",
                        sampleCasual: "The staff will offer a full refund if the item arrives damaged.",
                        sampleFormal: "The staff will offer a full refund if the item arrives damaged.",
                        ipa: "/ðə stæf wɪl ˈɒfər ə fʊl ˈriːfʌnd ɪf ði ˈaɪtəm əˈraɪvz ˈdæmɪdʒd/",
                        grammarHint: "Khi 'if' đứng giữa câu KHÔNG dùng dấu phẩy; nhớ chia '-s' cho 'arrives' + tính từ mô tả trạng thái 'damaged'.",
                        hints: [
                            {
                                "en": "full refund",
                                "vi": "hoàn tiền đầy đủ",
                                "hintForm": "full refund",
                                "lemma": "full refund",
                                "hintVi": "hoàn tiền đầy đủ",
                                "lemmaVi": "hoàn tiền đầy đủ"
                            },
                            {
                                "en": "item",
                                "vi": "món hàng, sản phẩm",
                                "hintForm": "item",
                                "lemma": "item",
                                "hintVi": "món hàng, sản phẩm",
                                "lemmaVi": "món hàng, sản phẩm"
                            },
                            {
                                "en": "damaged",
                                "vi": "bị hư hỏng",
                                "hintForm": "damaged",
                                "lemma": "damage",
                                "hintVi": "bị hư hỏng",
                                "lemmaVi": "thiệt hại, tổn hại"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "The staff will give a full refund if the item arrives damaged." }
                        ],
                        keywords: ["staff", "will", "offer", "full", "refund", "if", "item", "arrives", "damaged"],
                        aiExplanation: {
                            "context_summary": "Câu giao tiếp mua sắm trực tuyến cực kỳ thiết thực khi hỏi về chính sách đổi trả hàng.",
                            "grammar_points": [
                                "Khi đưa kết quả ('The staff will offer a full refund') lên đầu và đặt 'if...' ở vế sau, bỏ dấu phẩy trước 'if'.",
                                "Cụm 'arrive + tính từ' ('arrive damaged', 'arrive safe') cực gọn và tự nhiên để tả tình trạng lúc giao tới."
                            ],
                            "native_alternatives": [
                                { "en": "You'll get a full refund if your order arrives damaged.", "note_vi": "Cách nói trực tiếp hướng tới khách hàng." }
                            ],
                            "pro_tip": "Danh từ 'refund' nhấn âm 1: /ˈriːfʌnd/; 'damaged' gọn 2 âm tiết: /ˈdæmɪdʒd/."
                        }
                    },
                    {
                        id: "st8_01_14",
                        context: "Tình huống 14/15 • Bàn phương án dự phòng khi đi du lịch gặp mùa bão",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "travel",
                        tense: "future",
                        form: "question",
                        explanation: "Đặt câu hỏi Wh- điều kiện loại 1: 'What will we do if + Hiện tại đơn?' (chỉ đảo ngữ ở vế chính).",
                        vi: "Chúng mình sẽ làm gì nếu chuyến bay bị hủy vì cơn bão?",
                        sampleCasual: "What will we do if the flight is canceled because of the storm?",
                        sampleFormal: "What will we do if the flight is canceled due to the storm?",
                        ipa: "/wɒt wɪl wiː duː ɪf ðə flaɪt ɪz ˈkænsld bɪˈkɒz əv ðə stɔːrm/",
                        grammarHint: "Đảo ngữ ở vế câu hỏi 'What will we do' + vế 'if' giữ trật tự khẳng định Hiện tại đơn 'if the flight is canceled because of the storm?'.",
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
                                "en": "canceled",
                                "vi": "bị hủy",
                                "hintForm": "canceled",
                                "lemma": "cancel",
                                "hintVi": "bị hủy",
                                "lemmaVi": "hủy, bãi bỏ"
                            },
                            {
                                "en": "storm",
                                "vi": "cơn bão",
                                "hintForm": "storm",
                                "lemma": "storm",
                                "hintVi": "cơn bão",
                                "lemmaVi": "cơn bão"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "What will we do if our flight gets canceled because of the storm?" }
                        ],
                        keywords: ["what", "will", "do", "if", "flight", "canceled", "storm"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi lập phương án dự phòng rất thiết thực trước mỗi chuyến bay mùa mưa bão.",
                            "grammar_points": [
                                "Trong câu hỏi điều kiện loại 1, ta thường đặt vế hỏi ('What will we do') lên đầu rồi nối 'if + S + V (Hiện tại đơn)?'.",
                                "Đánh vần: Anh-Mỹ viết 'canceled' (1 chữ 'l'), Anh-Anh viết 'cancelled' (2 chữ 'l') — đọc đều là /ˈkænsld/."
                            ],
                            "native_alternatives": [
                                { "en": "What's our backup plan if the flight gets canceled because of the storm?", "note_vi": "'backup plan' = kế hoạch dự phòng — cụm giao tiếp cực hay." }
                            ],
                            "pro_tip": "Học luôn cụm bị động nhẹ 'is canceled / gets canceled' để làm bước đệm sang Trạm 8.4."
                        }
                    },
                    {
                        id: "st8_01_15",
                        context: "Tình huống 15/15 • Câu hỏi xử lý tình huống kinh điển trong phỏng vấn",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "interview",
                        tense: "future",
                        form: "question",
                        explanation: "Dùng câu hỏi 'How will you handle it if...?' để hỏi cách ứng xử trước tình huống thực tế ở chỗ làm.",
                        vi: "Bạn sẽ xử lý ra sao nếu một khách hàng không hài lòng với dịch vụ của bạn?",
                        sampleCasual: "How will you handle it if a client is unhappy with your service?",
                        sampleFormal: "How will you handle it if a client is dissatisfied with your service?",
                        ipa: "/haʊ wɪl juː ˈhændl ɪt ɪf ə ˈklaɪənt ɪz ʌnˈhæpi wɪð jʊr ˈsɜːrvɪs/",
                        grammarHint: "Dùng 'How will you handle it' (xử lý tình huống đó) + 'if a client is unhappy with your service?' (không hài lòng với dùng 'unhappy with').",
                        hints: [
                            {
                                "en": "handle",
                                "vi": "xử lý, giải quyết",
                                "hintForm": "handle",
                                "lemma": "handle",
                                "hintVi": "xử lý, giải quyết",
                                "lemmaVi": "xử lý, giải quyết"
                            },
                            {
                                "en": "unhappy",
                                "vi": "không hài lòng",
                                "hintForm": "unhappy",
                                "lemma": "unhappy",
                                "hintVi": "không hài lòng",
                                "lemmaVi": "không hài lòng"
                            },
                            {
                                "en": "service",
                                "vi": "dịch vụ",
                                "hintForm": "service",
                                "lemma": "service",
                                "hintVi": "dịch vụ",
                                "lemmaVi": "dịch vụ"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "How will you deal with it if a client is unhappy with your service?" }
                        ],
                        keywords: ["how", "will", "handle", "if", "client", "unhappy", "service"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi tình huống cực kỳ phổ biến trong phỏng vấn vị trí chăm sóc khách hàng, kinh doanh hoặc quản lý dự án.",
                            "grammar_points": [
                                "Động từ 'handle' (xử lý tình huống/vấn đề) cần có tân ngữ 'it' đi kèm: 'handle it'.",
                                "Tính từ 'unhappy' / 'happy' / 'satisfied' khi đi kèm đối tượng luôn dùng giới từ 'with' ('unhappy with your service')."
                            ],
                            "native_alternatives": [
                                { "en": "How would you handle a situation where a client is unhappy with your service?", "note_vi": "Đổi sang 'would' tạo câu giả định nhẹ nhàng hơn — sẽ luyện chuyên sâu ở Trạm 8.2." }
                            ],
                            "pro_tip": "Phát âm 'handle' gọn 2 âm tiết nhấn âm 1: /ˈhændl/."
                        }
                    }
                ]
            },
            // =========================================================================
            // TRẠM 2: GIẢ ĐỊNH KHÔNG CÓ THẬT & LỜI KHUYÊN TINH TẾ (SECOND CONDITIONAL)
            // =========================================================================
            {
                id: "struct_second_conditional_hypothetical_advice",
                number: 44,
                stageId: "stage_8",
                stage: "Chặng 8: Lập luận, Câu điều kiện & Giao tiếp chuyên sâu",
                orderInStage: 2,
                level: "B1",
                topics: ["daily", "office", "food_shop", "travel", "interview"],
                title: "Giả định không có thật & Lời khuyên tinh tế (Second Conditional)",
                shortName: "Giả định & Lời khuyên (If + Past, Would)",
                formula: "If + S + V2/ed (were / didn't + V), S + would ('d) / wouldn't / could + V  |  If I were you, I'd + V",
                description: "Dùng câu điều kiện loại 2 để tưởng tượng tình huống giả định khác với thực tế hiện tại, bày tỏ mong ước khó xảy ra và đưa ra lời khuyên tinh tế bằng cụm 'If I were you'.",
                tips: [
                    "Tuy vế 'If' dùng động từ Quá khứ đơn (V2/ed), câu điều kiện loại 2 KHÔNG nói về quá khứ mà đang giả định điều trái với hiện tại hoặc khó xảy ra ở tương lai ('If I had more free time...' = thực tế giờ mình không có).",
                    "Trong vế 'If', động từ To be chuẩn mực dùng 'were' cho TẤT CẢ các ngôi — đặc biệt cụm cố định 'If I were you, I'd...' (Nếu mình là bạn, mình sẽ...) không đổi thành 'was'.",
                    "Trong văn nói, chú ý phân biệt ''d' = 'would' (theo sau là V nguyên mẫu: 'I'd learn') với ''d' = 'had' (theo sau là V3/ed ở quá khứ hoàn thành)."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st8_02_01",
                        context: "Tình huống 1/15 • Tưởng tượng sở thích muốn theo đuổi khi bận rộn",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'If I had..., I'd + V' để nói về điều bạn sẽ làm nếu thực tế hiện tại có thêm thời gian.",
                        vi: "Nếu mình có thêm thời gian rảnh, mình sẽ học chơi đàn guitar.",
                        sampleCasual: "If I had more free time, I'd learn to play the guitar.",
                        sampleFormal: "If I had more free time, I would learn to play the guitar.",
                        ipa: "/ɪf aɪ hæd mɔːr friː taɪm aɪd lɜːrn tə pleɪ ðə ɡɪˈtɑːr/",
                        grammarHint: "Vế 'If' chia Quá khứ đơn 'had' + vế chính dùng 'I'd learn' ('I would learn') + nhớ có 'the' trước tên nhạc cụ ('play the guitar').",
                        hints: [
                            {
                                "en": "free time",
                                "vi": "thời gian rảnh",
                                "hintForm": "free time",
                                "lemma": "free time",
                                "hintVi": "thời gian rảnh",
                                "lemmaVi": "thời gian rảnh"
                            },
                            {
                                "en": "learn to play",
                                "vi": "học chơi (nhạc cụ)",
                                "hintForm": "learn to play",
                                "lemma": "learn to play",
                                "hintVi": "học chơi (nhạc cụ)",
                                "lemmaVi": "học chơi (nhạc cụ)"
                            },
                            {
                                "en": "guitar",
                                "vi": "đàn guitar",
                                "hintForm": "guitar",
                                "lemma": "guitar",
                                "hintVi": "đàn guitar",
                                "lemmaVi": "đàn guitar"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "If I had more spare time, I'd learn to play the guitar." }
                        ],
                        keywords: ["if", "had", "free", "time", "i'd", "learn", "play", "guitar"],
                        aiExplanation: {
                            "context_summary": "Câu mở đầu chuẩn mực nhất cho Điều kiện loại 2: thực tế hiện tại bạn đang bận nên chỉ giả định nếu có thêm thời gian.",
                            "grammar_points": [
                                "Vế 'If' lùi về quá khứ đơn ('had'), vế chính dùng 'would + V nguyên mẫu' (viết gọn 'I'd learn').",
                                "Chơi nhạc cụ luôn có mạo từ 'the': 'play the guitar / the piano' (khác với chơi thể thao không có 'the': 'play tennis')."
                            ],
                            "native_alternatives": [
                                { "en": "If I had more free time on my hands, I'd pick up the guitar.", "note_vi": "'pick up the guitar' = bắt đầu tự học chơi đàn guitar." }
                            ],
                            "pro_tip": "Phát âm 'guitar' nhấn âm 2: /ɡɪˈtɑːr/ (không nhấn âm 1)."
                        }
                    },
                    {
                        id: "st8_02_02",
                        context: "Tình huống 2/15 • Mơ mộng về cuộc sống gần biển cùng bạn bè",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'If we lived..., we'd + V' để nói về một thói quen giả định nếu nơi ở hiện tại khác đi.",
                        vi: "Nếu chúng mình sống gần biển, chúng mình sẽ đi bơi mỗi sáng.",
                        sampleCasual: "If we lived near the beach, we'd go swimming every morning.",
                        sampleFormal: "If we lived near the beach, we would go swimming every morning.",
                        ipa: "/ɪf wiː lɪvd nɪr ðə biːtʃ wiːd ɡoʊ ˈswɪmɪŋ ˈevri ˈmɔːrnɪŋ/",
                        grammarHint: "Vế 'If' dùng 'lived near the beach' (không thêm 'to' sau 'near') + vế chính 'we'd go swimming every morning'.",
                        hints: [
                            {
                                "en": "near the beach",
                                "vi": "gần bãi biển",
                                "hintForm": "near the beach",
                                "lemma": "near the beach",
                                "hintVi": "gần bãi biển",
                                "lemmaVi": "gần bãi biển"
                            },
                            {
                                "en": "go swimming",
                                "vi": "đi bơi",
                                "hintForm": "go swimming",
                                "lemma": "go swimming",
                                "hintVi": "đi bơi",
                                "lemmaVi": "đi bơi"
                            },
                            {
                                "en": "every morning",
                                "vi": "mỗi sáng",
                                "hintForm": "every morning",
                                "lemma": "every morning",
                                "hintVi": "mỗi sáng",
                                "lemmaVi": "mỗi sáng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "If we lived by the beach, we'd go swimming every morning." }
                        ],
                        keywords: ["if", "lived", "near", "beach", "we'd", "swimming", "every", "morning"],
                        aiExplanation: {
                            "context_summary": "Câu trò chuyện thoải mái khi bàn về phong cách sống lý tưởng bên bờ biển.",
                            "grammar_points": [
                                "Rút gọn tự nhiên: 'we would' → 'we'd' (/wiːd/).",
                                "Hoạt động thể thao đi với 'go + V-ing': 'go swimming', 'go running', 'go hiking'."
                            ],
                            "native_alternatives": [
                                { "en": "If we lived by the sea, we'd go for a swim every morning.", "note_vi": "'go for a swim' cũng rất phổ biến và tự nhiên." }
                            ],
                            "pro_tip": "Nhớ phát âm 'lived' 1 âm tiết gọn: /lɪvd/."
                        }
                    },
                    {
                        id: "st8_02_03",
                        context: "Tình huống 3/15 • Góp ý cải thiện phúc lợi làm việc tại văn phòng",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "office",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng Điều kiện loại 2 để đề xuất một thay đổi chính sách giả định trong doanh nghiệp một cách khách quan.",
                        vi: "Nếu công ty có giờ làm việc linh hoạt, nhân viên sẽ cảm thấy ít căng thẳng hơn.",
                        sampleCasual: "If the company offered flexible hours, employees would feel less stressed.",
                        sampleFormal: "If the company offered flexible working hours, employees would feel less stressed.",
                        ipa: "/ɪf ðə ˈkʌmpəni ˈɒfərd ˈfleksəbl ˈaʊərz ɪmˈplɔɪiːz wʊd fiːl les strest/",
                        grammarHint: "Vế 'If' chia quá khứ 'offered flexible hours' + vế chính 'employees would feel less stressed' (đuôi '-ed' cho cảm xúc người).",
                        hints: [
                            {
                                "en": "flexible hours",
                                "vi": "giờ làm việc linh hoạt",
                                "hintForm": "flexible hours",
                                "lemma": "flexible hours",
                                "hintVi": "giờ làm việc linh hoạt",
                                "lemmaVi": "giờ làm việc linh hoạt"
                            },
                            {
                                "en": "employees",
                                "vi": "nhân viên",
                                "hintForm": "employees",
                                "lemma": "employee",
                                "hintVi": "nhân viên",
                                "lemmaVi": "nhân viên, người lao động"
                            },
                            {
                                "en": "less stressed",
                                "vi": "ít căng thẳng hơn",
                                "hintForm": "less stressed",
                                "lemma": "less stressed",
                                "hintVi": "ít căng thẳng hơn",
                                "lemmaVi": "ít căng thẳng hơn"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "If the company offered flexible working hours, staff would feel less stressed." }
                        ],
                        keywords: ["if", "company", "offered", "flexible", "hours", "employees", "would", "stressed"],
                        aiExplanation: {
                            "context_summary": "Câu lập luận công sở sắc nét, rất hay dùng trong khảo sát nhân sự hoặc thảo luận về môi trường làm việc.",
                            "grammar_points": [
                                "Phân biệt tính từ: 'stressed' (cảm thấy bị căng thẳng — dùng cho người) ↔ 'stressful' (gây căng thẳng — dùng cho công việc/tình huống).",
                                "Cụm công sở chuẩn: 'flexible hours' (giờ làm việc linh hoạt)."
                            ],
                            "native_alternatives": [
                                { "en": "If the company offered flexible hours, employees would be way less stressed.", "note_vi": "Dùng 'way less' trong văn nói nhấn mạnh 'ít hơn rất nhiều'." }
                            ],
                            "pro_tip": "Phát âm 'stressed' chỉ có 1 âm tiết với âm cuối /st/: /strest/."
                        }
                    },
                    {
                        id: "st8_02_04",
                        context: "Tình huống 4/15 • Nhận xét không gian của một quán cà phê quen",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "food_shop",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng Điều kiện loại 2 để nêu một điểm cộng giả định khiến bạn thích quán hơn.",
                        vi: "Nếu quán cà phê này có chỗ ngồi ngoài trời, mình sẽ đến đây thường xuyên hơn.",
                        sampleCasual: "If this cafe had outdoor seating, I'd come here more often.",
                        sampleFormal: "If this cafe had outdoor seating, I would come here more often.",
                        ipa: "/ɪf ðɪs kæˈfeɪ hæd ˈaʊtdɔːr ˈsiːtɪŋ aɪd kʌm hɪr mɔːr ˈɒfn/",
                        grammarHint: "Dùng tính từ 'outdoor' (không '-s') đứng trước danh từ 'seating' ('outdoor seating') + 'I'd come here more often'.",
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
                                "en": "outdoor seating",
                                "vi": "chỗ ngồi ngoài trời",
                                "hintForm": "outdoor seating",
                                "lemma": "outdoor seating",
                                "hintVi": "chỗ ngồi ngoài trời",
                                "lemmaVi": "chỗ ngồi ngoài trời"
                            },
                            {
                                "en": "more often",
                                "vi": "thường xuyên hơn",
                                "hintForm": "more often",
                                "lemma": "more often",
                                "hintVi": "thường xuyên hơn",
                                "lemmaVi": "thường xuyên hơn"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "If this cafe had outdoor seating, I'd visit more often." }
                        ],
                        keywords: ["if", "cafe", "had", "outdoor", "seating", "i'd", "more", "often"],
                        aiExplanation: {
                            "context_summary": "Câu nhận xét tự nhiên khi trò chuyện cùng bạn bè về không gian quán xá.",
                            "grammar_points": [
                                "Ôn lại khác biệt từ Trạm 8.1: 'outdoor' (không '-s') là tính từ bổ nghĩa cho danh từ ('outdoor seating'), còn 'outdoors' (có '-s') là trạng từ.",
                                "'seating' là danh từ không đếm được chỉ khu vực chỗ ngồi của quán, nhà hát hay máy bay."
                            ],
                            "native_alternatives": [
                                { "en": "If this cafe had a patio, I'd be here all the time.", "note_vi": "'patio' = khoảng sân hiên ngoài trời của quán ăn/cà phê." }
                            ],
                            "pro_tip": "Phát âm 'often' theo Anh-Mỹ thường đọc nhẹ/lược chữ 't': /ˈɒfn/ (hoặc /ˈɒftən/ đều đúng)."
                        }
                    },
                    {
                        id: "st8_02_05",
                        context: "Tình huống 5/15 • Nói về cơ hội nghề nghiệp giả định nếu giỏi thêm ngoại ngữ",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "interview",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'could + V' ở vế chính của Điều kiện loại 2 để nhấn mạnh KHẢ NĂNG có thể làm được điều gì.",
                        vi: "Nếu cô ấy nói tiếng Nhật lưu loát, cô ấy có thể ứng tuyển vị trí đó ở Tokyo.",
                        sampleCasual: "If she spoke Japanese fluently, she could apply for that role in Tokyo.",
                        sampleFormal: "If she spoke Japanese fluently, she could apply for that position in Tokyo.",
                        ipa: "/ɪf ʃiː spoʊk ˌdʒæpəˈniːz ˈfluːəntli ʃiː kʊd əˈplaɪ fər ðæt roʊl ɪn ˈtoʊkioʊ/",
                        grammarHint: "V2 của 'speak' là 'spoke' + vế chính dùng 'she could apply for' (ứng tuyển công việc luôn đi với giới từ 'for').",
                        hints: [
                            {
                                "en": "spoke",
                                "vi": "nói (dạng giả định)",
                                "hintForm": "spoke",
                                "lemma": "speak",
                                "hintVi": "nói (dạng giả định)",
                                "lemmaVi": "nói, trò chuyện"
                            },
                            {
                                "en": "fluently",
                                "vi": "lưu loát",
                                "hintForm": "fluently",
                                "lemma": "fluently",
                                "hintVi": "lưu loát",
                                "lemmaVi": "lưu loát"
                            },
                            {
                                "en": "apply for",
                                "vi": "ứng tuyển vào",
                                "hintForm": "apply for",
                                "lemma": "apply for",
                                "hintVi": "ứng tuyển vào",
                                "lemmaVi": "ứng tuyển vào"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "If she spoke Japanese fluently, she could apply for that job in Tokyo." }
                        ],
                        keywords: ["if", "spoke", "japanese", "fluently", "could", "apply", "role", "tokyo"],
                        aiExplanation: {
                            "context_summary": "Câu ví dụ rõ ràng cho cách dùng 'could' (có thể sẽ) thay cho 'would' ở vế kết quả Điều kiện loại 2.",
                            "grammar_points": [
                                "Trong Điều kiện loại 2, dùng 'could' khi muốn nói 'sẽ có khả năng / có cơ hội làm gì' thay vì chắc chắn sẽ làm ('would').",
                                "Cụm cố định tuyển dụng: 'apply for + vị trí/công việc' ('apply for that role'), khác với 'apply to + tên công ty/trường học'."
                            ],
                            "native_alternatives": [
                                { "en": "If she were fluent in Japanese, she could go for that role in Tokyo.", "note_vi": "Dùng tính từ 'be fluent in [ngôn ngữ]' cũng rất tự nhiên." }
                            ],
                            "pro_tip": "Phân biệt giới từ sau 'apply': 'apply FOR a job' (ứng tuyển vị trí) ↔ 'apply TO a company' (nộp đơn tới công ty)."
                        }
                    },
                    {
                        id: "st8_02_06",
                        context: "Tình huống 6/15 • Khuyên bạn thân bình tĩnh cân nhắc trước lựa chọn lớn",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "daily",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng mẫu câu khuyên tinh tế bậc nhất trình độ B1: 'If I were you, I'd + V nguyên mẫu'.",
                        vi: "Nếu mình là bạn, mình sẽ nghỉ vài ngày trước khi đưa ra quyết định.",
                        sampleCasual: "If I were you, I'd take a few days off before making a decision.",
                        sampleFormal: "If I were you, I would take a few days off before making a decision.",
                        ipa: "/ɪf aɪ wɜːr juː aɪd teɪk ə fjuː deɪz ɒf bɪˈfɔːr ˈmeɪkɪŋ ə dɪˈsɪʒn/",
                        grammarHint: "Dùng cụm cố định 'If I were you, I'd' + 'take a few days off' (xin nghỉ vài ngày) + 'before making a decision' (V-ing sau 'before').",
                        hints: [
                            {
                                "en": "take a few days off",
                                "vi": "nghỉ ngơi vài ngày",
                                "hintForm": "take a few days off",
                                "lemma": "take a few days off",
                                "hintVi": "nghỉ ngơi vài ngày",
                                "lemmaVi": "nghỉ ngơi vài ngày"
                            },
                            {
                                "en": "making a decision",
                                "vi": "đưa ra quyết định",
                                "hintForm": "making a decision",
                                "lemma": "making a decision",
                                "hintVi": "đưa ra quyết định",
                                "lemmaVi": "đưa ra quyết định"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "If I were you, I'd take a couple of days off before making a decision." }
                        ],
                        keywords: ["if", "were", "i'd", "take", "days", "off", "before", "making", "decision"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu đặt mình vào vị trí người nghe để góp ý nhẹ nhàng, chín chắn — tinh tế hơn nhiều so với 'You should...'.",
                            "grammar_points": [
                                "Cụm bất biến chuẩn ngữ pháp: 'If I were you, I'd...' (luôn dùng 'were', không dùng 'was').",
                                "Kết hợp từ chuẩn: 'make a decision' (đưa ra quyết định — KHÔNG nói 'do a decision') và 'take [thời gian] off' (nghỉ phép/nghỉ ngơi)."
                            ],
                            "native_alternatives": [
                                { "en": "If I were in your shoes, I'd take a few days off before deciding.", "note_vi": "'in your shoes' = ở vào hoàn cảnh của bạn, thành ngữ bản xứ rất hay." }
                            ],
                            "pro_tip": "Phát âm 'decision' nhấn âm 2 với âm /ʒ/: /dɪˈsɪʒn/."
                        }
                    },
                    {
                        id: "st8_02_07",
                        context: "Tình huống 7/15 • Góp ý cách xử lý vướng mắc với đồng nghiệp",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "office",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'If I were you, I'd discuss...' để đưa lời khuyên công sở thẳng thắn mà vẫn tôn trọng đồng nghiệp.",
                        vi: "Nếu mình là bạn, mình sẽ trao đổi vấn đề này trực tiếp với quản lý của bạn.",
                        sampleCasual: "If I were you, I'd discuss this issue directly with your manager.",
                        sampleFormal: "If I were you, I would discuss this issue directly with your manager.",
                        ipa: "/ɪf aɪ wɜːr juː aɪd dɪˈskʌs ðɪs ˈɪʃuː dəˈrektli wɪð jʊr ˈmænɪdʒər/",
                        grammarHint: "Dùng 'discuss this issue' (không thêm 'about' sau 'discuss') + trạng từ 'directly' + 'with your manager'.",
                        hints: [
                            {
                                "en": "discuss",
                                "vi": "trao đổi, thảo luận",
                                "hintForm": "discuss",
                                "lemma": "discuss",
                                "hintVi": "trao đổi, thảo luận",
                                "lemmaVi": "trao đổi, thảo luận"
                            },
                            {
                                "en": "directly",
                                "vi": "trực tiếp",
                                "hintForm": "directly",
                                "lemma": "directly",
                                "hintVi": "trực tiếp",
                                "lemmaVi": "trực tiếp"
                            },
                            {
                                "en": "manager",
                                "vi": "người quản lý",
                                "hintForm": "manager",
                                "lemma": "manager",
                                "hintVi": "người quản lý",
                                "lemmaVi": "người quản lý"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "If I were you, I'd talk about this issue directly with your manager." }
                        ],
                        keywords: ["if", "were", "i'd", "discuss", "issue", "directly", "manager"],
                        aiExplanation: {
                            "context_summary": "Câu khuyên khéo léo ở nơi làm việc khi đồng nghiệp đang băn khoăn có nên trình bày khó khăn với sếp hay không.",
                            "grammar_points": [
                                "Ôn lại lỗi hay gặp: 'discuss + vấn đề + with + ai' (tuyệt đối không thêm 'about' sau 'discuss').",
                                "Trạng từ 'directly' nhấn mạnh việc trao đổi thẳng thắn mặt đối mặt, không đi vòng qua người khác."
                            ],
                            "native_alternatives": [
                                { "en": "If I were you, I'd bring this issue up directly with your manager.", "note_vi": "'bring up an issue' = chủ động nêu vấn đề ra để trao đổi." }
                            ],
                            "pro_tip": "Phát âm 'directly' có hai cách đều chuẩn: /dəˈrektli/ hoặc /daɪˈrektli/."
                        }
                    },
                    {
                        id: "st8_02_08",
                        context: "Tình huống 8/15 • Góp ý chỉnh sửa CV giúp bạn trước khi đi xin việc",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "interview",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'If I were you, I'd highlight...' để đưa lời khuyên sắc bén cho hồ sơ xin việc.",
                        vi: "Nếu mình là bạn, mình sẽ làm nổi bật những kết quả gần đây nhất trong sơ yếu lý lịch của bạn.",
                        sampleCasual: "If I were you, I'd highlight your most recent results on your resume.",
                        sampleFormal: "If I were you, I would highlight your most recent results on your resume.",
                        ipa: "/ɪf aɪ wɜːr juː aɪd ˈhaɪlaɪt jʊr moʊst ˈriːsnt rɪˈzʌlts ɒn jʊr ˈrezəmeɪ/",
                        grammarHint: "Dùng động từ 'highlight' (làm nổi bật) + 'your most recent results' + giới từ 'on' cho tài liệu ('on your resume').",
                        hints: [
                            {
                                "en": "highlight",
                                "vi": "làm nổi bật, nhấn mạnh",
                                "hintForm": "highlight",
                                "lemma": "highlight",
                                "hintVi": "làm nổi bật, nhấn mạnh",
                                "lemmaVi": "làm nổi bật, nhấn mạnh"
                            },
                            {
                                "en": "recent results",
                                "vi": "những kết quả gần đây",
                                "hintForm": "recent results",
                                "lemma": "recent results",
                                "hintVi": "những kết quả gần đây",
                                "lemmaVi": "những kết quả gần đây"
                            },
                            {
                                "en": "resume",
                                "vi": "sơ yếu lý lịch, CV",
                                "hintForm": "resume",
                                "lemma": "resume",
                                "hintVi": "sơ yếu lý lịch, CV",
                                "lemmaVi": "sơ yếu lý lịch, CV"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "If I were you, I'd highlight your most recent results on your CV." }
                        ],
                        keywords: ["if", "were", "i'd", "highlight", "recent", "results", "resume"],
                        aiExplanation: {
                            "context_summary": "Câu góp ý CV cực kỳ thực tế giúp bạn dùng tự nhiên bộ từ vựng tuyển dụng 'highlight' và 'resume'.",
                            "grammar_points": [
                                "Thông tin viết trên hồ sơ/trang giấy thường dùng giới từ 'on': 'on your resume', 'on your CV'.",
                                "'most recent' = gần đây nhất / mới nhất."
                            ],
                            "native_alternatives": [
                                { "en": "If I were you, I'd put your most recent achievements front and center on your resume.", "note_vi": "'front and center' = đặt ngay vị trí nổi bật dễ thấy nhất." }
                            ],
                            "pro_tip": "Phát âm 'resume' (danh từ = CV, gốc Pháp) có 3 âm tiết nhấn âm 1: /ˈrezəmeɪ/ (khác động từ 'resume' = tiếp tục đọc là /rɪˈzuːm/)."
                        }
                    },
                    {
                        id: "st8_02_09",
                        context: "Tình huống 9/15 • Chia sẻ về quãng đường đi làm xa mỗi ngày",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "daily",
                        tense: "present",
                        form: "negative",
                        explanation: "Dùng mệnh đề điều kiện phủ định 'If I didn't have...' để giả định nếu một bất tiện hiện tại không tồn tại.",
                        vi: "Nếu mình không phải đi làm xa, mình sẽ có thêm năng lượng cho gia đình.",
                        sampleCasual: "If I didn't have a long commute, I'd have more energy for my family.",
                        sampleFormal: "If I did not have a long commute, I would have more energy for my family.",
                        ipa: "/ɪf aɪ ˈdɪdnt hæv ə lɒŋ kəˈmjuːt aɪd hæv mɔːr ˈenərdʒi fər maɪ ˈfæməli/",
                        grammarHint: "Phủ định quá khứ ở vế 'If' dùng 'didn't + V nguyên mẫu' ('didn't have') + cụm chuẩn 'a long commute' (quãng đường đi làm xa).",
                        hints: [
                            {
                                "en": "long commute",
                                "vi": "quãng đường đi làm xa",
                                "hintForm": "long commute",
                                "lemma": "long commute",
                                "hintVi": "quãng đường đi làm xa",
                                "lemmaVi": "quãng đường đi làm xa"
                            },
                            {
                                "en": "energy",
                                "vi": "năng lượng, sức lực",
                                "hintForm": "energy",
                                "lemma": "energy",
                                "hintVi": "năng lượng, sức lực",
                                "lemmaVi": "năng lượng, sức lực"
                            },
                            {
                                "en": "family",
                                "vi": "gia đình",
                                "hintForm": "family",
                                "lemma": "family",
                                "hintVi": "gia đình",
                                "lemmaVi": "gia đình"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "If I didn't have such a long commute, I'd have more energy for my family." }
                        ],
                        keywords: ["if", "didn't", "long", "commute", "i'd", "more", "energy", "family"],
                        aiExplanation: {
                            "context_summary": "Câu tâm sự rất đời thực của dân đi làm khi nói về sự cân bằng giữa công việc và gia đình.",
                            "grammar_points": [
                                "Danh từ 'commute' mang nghĩa rất gọn: hành trình đi lại hằng ngày giữa nhà và nơi làm việc ('a long commute' = đi làm xa, 'a short commute' = gần chỗ làm).",
                                "Sau trợ động từ 'didn't', động từ chính 'have' trở về nguyên mẫu (KHÔNG viết 'didn't had')."
                            ],
                            "native_alternatives": [
                                { "en": "Without such a long daily commute, I'd have a lot more energy for my family.", "note_vi": "Dùng 'Without + danh từ' thay cho 'If I didn't have...' là cách rút gọn rất sang ở mức B1–B2." }
                            ],
                            "pro_tip": "Phát âm 'commute' nhấn âm 2: /kəˈmjuːt/."
                        }
                    },
                    {
                        id: "st8_02_10",
                        context: "Tình huống 10/15 • Nhận xét hiệu suất họp hành trong nhóm",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "office",
                        tense: "present",
                        form: "negative",
                        explanation: "Dùng 'If we didn't + V..., our team would be...' để góp ý cải thiện hiệu suất làm việc.",
                        vi: "Nếu chúng mình không lãng phí thời gian vào các cuộc họp dài, nhóm mình sẽ làm việc hiệu quả hơn.",
                        sampleCasual: "If we didn't waste time on long meetings, our team would be more productive.",
                        sampleFormal: "If we did not waste time on long meetings, our team would be more productive.",
                        ipa: "/ɪf wiː ˈdɪdnt weɪst taɪm ɒn lɒŋ ˈmiːtɪŋz ˈaʊər tiːm wʊd biː mɔːr prəˈdʌktɪv/",
                        grammarHint: "Dùng 'didn't waste time on long meetings' + vế chính phải có 'be' trước tính từ ('would be more productive').",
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
                                "en": "long meetings",
                                "vi": "những cuộc họp dài",
                                "hintForm": "long meetings",
                                "lemma": "long meetings",
                                "hintVi": "những cuộc họp dài",
                                "lemmaVi": "những cuộc họp dài"
                            },
                            {
                                "en": "more productive",
                                "vi": "hiệu quả hơn, năng suất hơn",
                                "hintForm": "more productive",
                                "lemma": "more productive",
                                "hintVi": "hiệu quả hơn, năng suất hơn",
                                "lemmaVi": "hiệu quả hơn, năng suất hơn"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "If we didn't spend so much time in long meetings, our team would be more productive." }
                        ],
                        keywords: ["if", "didn't", "waste", "time", "long", "meetings", "would", "productive"],
                        aiExplanation: {
                            "context_summary": "Câu nhận xét cực kỳ trúng tâm lý dân văn phòng khi muốn tinh gọn các cuộc họp không cần thiết.",
                            "grammar_points": [
                                "Nhớ luôn thêm 'be' sau 'would' khi theo sau là tính từ ('would be more productive', không viết 'would more productive').",
                                "Cụm cố định: 'waste time on [danh từ]' ('waste time on long meetings')."
                            ],
                            "native_alternatives": [
                                { "en": "If we cut back on long meetings, our team would get a lot more done.", "note_vi": "'get more done' = hoàn thành được nhiều việc hơn, rất tự nhiên." }
                            ],
                            "pro_tip": "Phát âm 'productive' nhấn âm 2: /prəˈdʌktɪv/."
                        }
                    },
                    {
                        id: "st8_02_11",
                        context: "Tình huống 11/15 • Khuyên bạn tránh chọn khách sạn khu vực ồn ào",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "travel",
                        tense: "present",
                        form: "negative",
                        explanation: "Đảo vế chính phủ định 'I wouldn't + V' lên trước 'if I were you' để khuyên ngăn nhẹ nhàng khi đặt phòng du lịch.",
                        vi: "Mình sẽ không đặt khách sạn đó nếu mình là bạn, vì khu vực đó khá ồn ào.",
                        sampleCasual: "I wouldn't book that hotel if I were you, because the area is quite noisy.",
                        sampleFormal: "I would not book that hotel if I were you, because the area is quite noisy.",
                        ipa: "/aɪ ˈwʊdnt bʊk ðæt hoʊˈtel ɪf aɪ wɜːr juː bɪˈkɒz ði ˈeriə ɪz kwaɪt ˈnɔɪzi/",
                        grammarHint: "Vế khuyên ngăn đặt trước 'if I were you' (không dấu phẩy giữa 'hotel' và 'if') + giải thích 'because the area is quite noisy'.",
                        hints: [
                            {
                                "en": "book",
                                "vi": "đặt trước (phòng)",
                                "hintForm": "book",
                                "lemma": "book",
                                "hintVi": "đặt trước (phòng)",
                                "lemmaVi": "đặt trước (phòng)"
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
                                "en": "quite noisy",
                                "vi": "khá ồn ào",
                                "hintForm": "quite noisy",
                                "lemma": "quite noisy",
                                "hintVi": "khá ồn ào",
                                "lemmaVi": "khá ồn ào"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "If I were you, I wouldn't book that hotel because the area is quite noisy." }
                        ],
                        keywords: ["wouldn't", "book", "hotel", "if", "were", "area", "quite", "noisy"],
                        aiExplanation: {
                            "context_summary": "Cách dùng phủ định 'I wouldn't ... if I were you' rất tinh tế để khuyên ai đó tránh một lựa chọn không tốt.",
                            "grammar_points": [
                                "Có thể đặt 'if I were you' ở đầu câu HOẶC sau vế chính ('I wouldn't book that hotel if I were you') đều cực kỳ tự nhiên.",
                                "Đọc 'the' trước 'area' là /ði/: /ði ˈeriə/."
                            ],
                            "native_alternatives": [
                                { "en": "I'd steer clear of that hotel if I were you — the neighborhood gets pretty loud.", "note_vi": "'steer clear of' = né tránh, không nên chọn." }
                            ],
                            "pro_tip": "Phát âm 'wouldn't' câm chữ 'l': /ˈwʊdnt/."
                        }
                    },
                    {
                        id: "st8_02_12",
                        context: "Tình huống 12/15 • Chia sẻ quan điểm mua sắm thực tế với bạn bè",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "A2",
                        topic: "food_shop",
                        tense: "present",
                        form: "negative",
                        explanation: "Kết hợp cả hai vế phủ định 'I wouldn't buy ... if I didn't need ...' để nêu nguyên tắc chi tiêu của bản thân.",
                        vi: "Mình sẽ không mua chiếc điện thoại đắt tiền đó nếu mình không thực sự cần nó.",
                        sampleCasual: "I wouldn't buy that expensive phone if I didn't really need it.",
                        sampleFormal: "I would not buy that expensive phone if I did not really need it.",
                        ipa: "/aɪ ˈwʊdnt baɪ ðæt ɪkˈspensɪv foʊn ɪf aɪ ˈdɪdnt ˈrɪəli niːd ɪt/",
                        grammarHint: "Ghép hai vế phủ định chuẩn: 'I wouldn't buy that expensive phone' + 'if I didn't really need it' (không dùng dấu phẩy trước 'if').",
                        hints: [
                            {
                                "en": "expensive phone",
                                "vi": "chiếc điện thoại đắt tiền",
                                "hintForm": "expensive phone",
                                "lemma": "expensive phone",
                                "hintVi": "chiếc điện thoại đắt tiền",
                                "lemmaVi": "chiếc điện thoại đắt tiền"
                            },
                            {
                                "en": "need",
                                "vi": "cần",
                                "hintForm": "need",
                                "lemma": "need",
                                "hintVi": "cần",
                                "lemmaVi": "cần"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "If I didn't really need it, I wouldn't buy that expensive phone." }
                        ],
                        keywords: ["wouldn't", "buy", "expensive", "phone", "if", "didn't", "really", "need"],
                        aiExplanation: {
                            "context_summary": "Câu giao tiếp mua sắm gần gũi giúp luyện phản xạ ghép đôi 'wouldn't' với 'didn't' mà không bị rối thì.",
                            "grammar_points": [
                                "Khi 'if' nằm giữa câu, không đặt dấu phẩy phía trước nó.",
                                "Trạng từ 'really' đặt giữa 'didn't' và động từ chính 'need' để nhấn mạnh mức độ cần thiết."
                            ],
                            "native_alternatives": [
                                { "en": "I wouldn't splash out on that pricey phone unless I really needed it.", "note_vi": "'splash out on' = mạnh tay chi nhiều tiền mua món đồ gì." }
                            ],
                            "pro_tip": "Phát âm 'expensive' nhấn âm 2: /ɪkˈspensɪv/."
                        }
                    },
                    {
                        id: "st8_02_13",
                        context: "Tình huống 13/15 • Trò chuyện vui về chuyến du lịch mơ ước",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "question",
                        explanation: "Đặt câu hỏi Wh- điều kiện loại 2: 'Where would you go ... if you + V2?' (luyện động từ bất quy tắc 'win → won').",
                        vi: "Bạn sẽ đi đâu đầu tiên nếu bạn trúng hai vé máy bay miễn phí?",
                        sampleCasual: "Where would you go first if you won two free flight tickets?",
                        sampleFormal: "Where would you go first if you won two free flight tickets?",
                        ipa: "/wer wʊd juː ɡoʊ fɜːrst ɪf juː wʌn tuː friː flaɪt ˈtɪkɪts/",
                        grammarHint: "Đảo ngữ ở vế hỏi 'Where would you go first' + vế 'if' dùng V2 của 'win' là 'won' (/wʌn/) + 'two free flight tickets?'.",
                        hints: [
                            {
                                "en": "first",
                                "vi": "đầu tiên",
                                "hintForm": "first",
                                "lemma": "first",
                                "hintVi": "đầu tiên",
                                "lemmaVi": "đầu tiên"
                            },
                            {
                                "en": "won",
                                "vi": "trúng thưởng, thắng",
                                "hintForm": "won",
                                "lemma": "win",
                                "hintVi": "trúng thưởng, thắng",
                                "lemmaVi": "thắng, chiến thắng"
                            },
                            {
                                "en": "free flight tickets",
                                "vi": "vé máy bay miễn phí",
                                "hintForm": "free flight tickets",
                                "lemma": "free flight tickets",
                                "hintVi": "vé máy bay miễn phí",
                                "lemmaVi": "vé máy bay miễn phí"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Where would you travel first if you won two free plane tickets?" }
                        ],
                        keywords: ["where", "would", "go", "first", "if", "won", "free", "flight", "tickets"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi mở câu chuyện cực kỳ thú vị để trò chuyện giải trí với bạn bè hoặc luyện nói nhóm.",
                            "grammar_points": [
                                "Trật tự câu hỏi Wh- Điều kiện loại 2: Wh- + would + S + V nguyên mẫu + if + S + V2/ed?",
                                "Động từ bất quy tắc 'win' → quá khứ 'won' đọc giống hệt số 1 'one' (/wʌn/, không đọc 'uôn')."
                            ],
                            "native_alternatives": [
                                { "en": "Where's the first place you'd fly to if you won two free tickets?", "note_vi": "Cách hỏi cực kỳ tự nhiên trong hội thoại đời thường." }
                            ],
                            "pro_tip": "Nhớ phát âm 'won' giống hệt 'one': /wʌn/."
                        }
                    },
                    {
                        id: "st8_02_14",
                        context: "Tình huống 14/15 • Đặt câu hỏi giả định sâu về trải nghiệm sống ở nước ngoài",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "daily",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'if you could + V' trong câu hỏi giả định 'What would you do if you could...?' để mở rộng ý tưởng.",
                        vi: "Bạn sẽ làm gì nếu bạn có thể sống ở bất kỳ quốc gia nào trong một năm?",
                        sampleCasual: "What would you do if you could live in any country for a year?",
                        sampleFormal: "What would you do if you could live in any country for a year?",
                        ipa: "/wɒt wʊd juː duː ɪf juː kʊd lɪv ɪn ˈeni ˈkʌntri fər ə jɪr/",
                        grammarHint: "Dùng khung kinh điển 'What would you do if you could live' + 'in any country for a year?'.",
                        hints: [
                            {
                                "en": "live",
                                "vi": "sinh sống",
                                "hintForm": "live",
                                "lemma": "live",
                                "hintVi": "sinh sống",
                                "lemmaVi": "sinh sống"
                            },
                            {
                                "en": "any country",
                                "vi": "bất kỳ quốc gia nào",
                                "hintForm": "any country",
                                "lemma": "any country",
                                "hintVi": "bất kỳ quốc gia nào",
                                "lemmaVi": "bất kỳ quốc gia nào"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "What would you do if you could live anywhere in the world for a year?" }
                        ],
                        keywords: ["what", "would", "do", "if", "could", "live", "any", "country", "year"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu hỏi kinh điển rất hay dùng trong câu lạc bộ tiếng Anh và các bài thi nói trình độ B1.",
                            "grammar_points": [
                                "Trong vế 'if' của Điều kiện loại 2, có thể dùng 'could' (quá khứ của 'can') để giả định 'nếu bạn có thể...'.",
                                "'any' trong câu khẳng định/điều kiện mang nghĩa 'bất kỳ ... nào' và đi với danh từ số ít ('any country')."
                            ],
                            "native_alternatives": [
                                { "en": "If you could spend a year living in any country, what would you do?", "note_vi": "Đảo vế 'If' lên đầu nhấn mạnh bối cảnh tưởng tượng." }
                            ],
                            "pro_tip": "Đừng nhầm 'What will you do...' (việc thực tế sắp làm) với 'What would you do...' (tình huống giả định tưởng tượng)."
                        }
                    },
                    {
                        id: "st8_02_15",
                        context: "Tình huống 15/15 • Câu hỏi phỏng vấn tình huống giả định dành cho ứng viên",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "interview",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'What would you change first if you + V-ed...?' để kiểm tra tư duy quản lý và sáng kiến của ứng viên.",
                        vi: "Bạn sẽ thay đổi điều gì đầu tiên nếu bạn quản lý nhóm bán hàng của chúng tôi?",
                        sampleCasual: "What would you change first if you managed our sales team?",
                        sampleFormal: "What would you change first if you managed our sales team?",
                        ipa: "/wɒt wʊd juː tʃeɪndʒ fɜːrst ɪf juː ˈmænɪdʒd ˈaʊər seɪlz tiːm/",
                        grammarHint: "Đảo 'would' ở vế đầu 'What would you change first' + vế 'if' chia quá khứ đơn 'if you managed our sales team?'.",
                        hints: [
                            {
                                "en": "change",
                                "vi": "thay đổi",
                                "hintForm": "change",
                                "lemma": "change",
                                "hintVi": "thay đổi",
                                "lemmaVi": "thay đổi"
                            },
                            {
                                "en": "managed",
                                "vi": "quản lý",
                                "hintForm": "managed",
                                "lemma": "manage",
                                "hintVi": "quản lý",
                                "lemmaVi": "quản lý, xoay sở"
                            },
                            {
                                "en": "sales team",
                                "vi": "nhóm bán hàng, đội ngũ kinh doanh",
                                "hintForm": "sales team",
                                "lemma": "sales team",
                                "hintVi": "nhóm bán hàng, đội ngũ kinh doanh",
                                "lemmaVi": "nhóm bán hàng, đội ngũ kinh doanh"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "What would you improve first if you managed our sales team?" }
                        ],
                        keywords: ["what", "would", "change", "first", "if", "managed", "sales", "team"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi giả định cực kỳ phổ biến trong các vòng phỏng vấn cấp trưởng nhóm hoặc chuyên viên giàu kinh nghiệm.",
                            "grammar_points": [
                                "Nhà tuyển dụng dùng Điều kiện loại 2 ('would you change ... if you managed') vì hiện tại bạn chưa chính thức nhận vị trí đó — cách hỏi này rất tự nhiên và lịch sự.",
                                "Trong cụm 'sales team', danh từ 'sales' (kinh doanh/bán hàng) luôn giữ chữ '-s'."
                            ],
                            "native_alternatives": [
                                { "en": "What's the first thing you would change if you led our sales team?", "note_vi": "Cách hỏi trực diện, giàu năng lượng khi phỏng vấn." }
                            ],
                            "pro_tip": "Phát âm 'managed' gọn 2 âm tiết với âm cuối /dʒd/: /ˈmænɪdʒd/."
                        }
                    }
                ]
            },
            // =========================================================================
            // TRẠM 4: CÂU BỊ ĐỘNG TRONG CÔNG VIỆC & ĐỜI SỐNG (PASSIVE VOICE: PRESENT & PAST SIMPLE)
            // =========================================================================
            {
                id: "struct_passive_voice_present_past",
                number: 46,
                stageId: "stage_8",
                stage: "Chặng 8: Lập luận, Câu điều kiện & Giao tiếp chuyên sâu",
                orderInStage: 4,
                level: "B1",
                topics: ["daily", "office", "food_shop", "travel", "interview"],
                title: "Câu bị động trong công việc & đời sống (Passive Voice: Present & Past Simple)",
                shortName: "Câu bị động (Present & Past Passive)",
                formula: "Hiện tại đơn: S + am/is/are (not) + V3/ed  |  Quá khứ đơn: S + was/were (not) + V3/ed  |  (?) (Wh-) + Am/Is/Are/Was/Were + S + V3/ed?",
                description: "Dùng câu bị động khi muốn nhấn mạnh vào hành động, sản phẩm hoặc kết quả thay vì người thực hiện (hoặc khi người thực hiện không quan trọng / không cần nhắc tới) trong công sở, du lịch, mua sắm và phỏng vấn.",
                tips: [
                    "Công thức cốt lõi của mọi câu bị động là 'Be + V3/ed': chỉ cần chia đúng động từ To be theo thì ('is/are' cho Hiện tại đơn, 'was/were' cho Quá khứ đơn) rồi nối với phân từ 2 (V3/ed).",
                    "Chỉ thêm 'by + người/đơn vị thực hiện' khi thông tin đó thực sự quan trọng hoặc đáng nhấn mạnh ('designed by a talented young team'); còn lại cứ bỏ qua cho câu gọn và tự nhiên.",
                    "Rất nhiều thông báo đời sống và công sở thực chất là câu bị động: 'isn't included' (không bao gồm), 'aren't allowed to' (không được phép), 'was built' (được xây dựng)."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st8_04_01",
                        context: "Tình huống 1/15 • Giới thiệu điểm đặc biệt của một quán cà phê quen",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "A2",
                        topic: "food_shop",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng Hiện tại đơn bị động 'is roasted' để nhấn mạnh quy trình rang cà phê diễn ra đều đặn mỗi sáng.",
                        vi: "Cà phê ở quán này được rang tươi mỗi buổi sáng.",
                        sampleCasual: "The coffee at this shop is roasted fresh every morning.",
                        sampleFormal: "The coffee at this shop is roasted fresh every morning.",
                        ipa: "/ðə ˈkɒfi æt ðɪs ʃɒp ɪz ˈroʊstɪd freʃ ˈevri ˈmɔːrnɪŋ/",
                        grammarHint: "'The coffee' là danh từ không đếm được nên chia 'is roasted' + tính từ 'fresh every morning'.",
                        hints: [
                            {
                                "en": "roasted fresh",
                                "vi": "được rang tươi mới",
                                "hintForm": "roasted fresh",
                                "lemma": "roasted fresh",
                                "hintVi": "được rang tươi mới",
                                "lemmaVi": "được rang tươi mới"
                            },
                            {
                                "en": "every morning",
                                "vi": "mỗi buổi sáng",
                                "hintForm": "every morning",
                                "lemma": "every morning",
                                "hintVi": "mỗi buổi sáng",
                                "lemmaVi": "mỗi buổi sáng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "The coffee at this shop is freshly roasted every morning." }
                        ],
                        keywords: ["coffee", "shop", "is", "roasted", "fresh", "every", "morning"],
                        aiExplanation: {
                            "context_summary": "Câu khen ngợi đồ uống cực kỳ tự nhiên khi giới thiệu quán cà phê ruột cho bạn bè.",
                            "grammar_points": [
                                "Ta không cần nói rõ ai rang cà phê (hiển nhiên là nhân viên quán), nên dùng câu bị động 'is roasted' rất gọn.",
                                "Động từ 'roast' kết thúc bằng âm /t/ nên 'roasted' đọc rõ đuôi /ɪd/: /ˈroʊstɪd/."
                            ],
                            "native_alternatives": [
                                { "en": "They roast the coffee beans fresh here every morning.", "note_vi": "Cách nói chủ động tương đương trong hội thoại thân mật." }
                            ],
                            "pro_tip": "Cả 'roasted fresh' và 'freshly roasted' đều rất phổ biến trên thực đơn quán cà phê."
                        }
                    },
                    {
                        id: "st8_04_02",
                        context: "Tình huống 2/15 • Giải thích quy trình kiểm soát chất lượng với khách hàng",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "office",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng Hiện tại đơn bị động 'is checked carefully' để trình bày quy chuẩn vận hành chuyên nghiệp.",
                        vi: "Mỗi đơn hàng đều được kiểm tra cẩn thận trước khi vận chuyển.",
                        sampleCasual: "Every order is checked carefully before shipping.",
                        sampleFormal: "Every order is carefully checked prior to shipping.",
                        ipa: "/ˈevri ˈɔːrdər ɪz tʃekt ˈkerfəli bɪˈfɔːr ˈʃɪpɪŋ/",
                        grammarHint: "Sau 'Every' danh từ số ít ('Every order') luôn chia 'is checked' + trạng từ 'carefully before shipping'.",
                        hints: [
                            {
                                "en": "order",
                                "vi": "đơn hàng",
                                "hintForm": "order",
                                "lemma": "order",
                                "hintVi": "đơn hàng",
                                "lemmaVi": "đơn hàng"
                            },
                            {
                                "en": "carefully",
                                "vi": "cẩn thận",
                                "hintForm": "carefully",
                                "lemma": "carefully",
                                "hintVi": "cẩn thận",
                                "lemmaVi": "cẩn thận"
                            },
                            {
                                "en": "shipping",
                                "vi": "việc vận chuyển, giao hàng",
                                "hintForm": "shipping",
                                "lemma": "ship",
                                "hintVi": "việc vận chuyển, giao hàng",
                                "lemmaVi": "tàu thủy, tàu lớn"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Every order is carefully checked before shipping." }
                        ],
                        keywords: ["every", "order", "is", "checked", "carefully", "before", "shipping"],
                        aiExplanation: {
                            "context_summary": "Câu cam kết chất lượng chuẩn thương mại điện tử và bán lẻ giúp tạo sự yên tâm cho khách mua hàng.",
                            "grammar_points": [
                                "Chủ ngữ có 'Every + danh từ số ít' luôn chia động từ số ít ('is checked').",
                                "Đuôi '-ed' sau âm /k/ của 'checked' đọc thành âm /t/: /tʃekt/."
                            ],
                            "native_alternatives": [
                                { "en": "Every order goes through a careful quality check before it ships.", "note_vi": "Cách nói tự nhiên khác khi giới thiệu khâu kiểm hàng." }
                            ],
                            "pro_tip": "Trạng từ 'carefully' có thể đặt sau ('is checked carefully') hoặc giữa ('is carefully checked') đều đúng chuẩn."
                        }
                    },
                    {
                        id: "st8_04_03",
                        context: "Tình huống 3/15 • Trấn an du khách về ngôn ngữ giao tiếp khi đi du lịch",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'is widely spoken' (V3 của 'speak' là 'spoken') để nói về mức độ phổ biến của một ngôn ngữ.",
                        vi: "Tiếng Anh được sử dụng rộng rãi tại hầu hết các khách sạn lớn.",
                        sampleCasual: "English is widely spoken at most major hotels.",
                        sampleFormal: "English is widely spoken at most major hotels.",
                        ipa: "/ˈɪŋɡlɪʃ ɪz ˈwaɪdli ˈspoʊkən æt moʊst ˈmeɪdʒər hoʊˈtelz/",
                        grammarHint: "Cụm cố định: 'is widely spoken' (đặt trạng từ 'widely' trước V3 'spoken') + 'at most major hotels'.",
                        hints: [
                            {
                                "en": "widely spoken",
                                "vi": "được nói rộng rãi",
                                "hintForm": "widely spoken",
                                "lemma": "widely spoken",
                                "hintVi": "được nói rộng rãi",
                                "lemmaVi": "được nói rộng rãi"
                            },
                            {
                                "en": "major hotels",
                                "vi": "các khách sạn lớn",
                                "hintForm": "major hotels",
                                "lemma": "major hotels",
                                "hintVi": "các khách sạn lớn",
                                "lemmaVi": "các khách sạn lớn"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "English is widely spoken at most big hotels." }
                        ],
                        keywords: ["english", "is", "widely", "spoken", "most", "major", "hotels"],
                        aiExplanation: {
                            "context_summary": "Câu thông tin du lịch chuẩn mực giúp du khách an tâm hơn về việc giao tiếp tại điểm đến.",
                            "grammar_points": [
                                "Kết hợp từ cực chuẩn: 'be widely spoken' (được nói rộng rãi), 'be widely used' (được sử dụng rộng rãi).",
                                "Không dùng 'of' ngay sau 'most' khi đi với danh từ chung ('most major hotels')."
                            ],
                            "native_alternatives": [
                                { "en": "English is commonly spoken at most major hotels here.", "note_vi": "Thay 'widely' bằng 'commonly' cũng rất tự nhiên." }
                            ],
                            "pro_tip": "Tên ngôn ngữ ('English', 'Vietnamese', 'Japanese') luôn là danh từ số ít nên chia 'is spoken'."
                        }
                    },
                    {
                        id: "st8_04_04",
                        context: "Tình huống 4/15 • Giới thiệu món bánh đặc sản địa phương cho bạn bè",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "daily",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng Hiện tại đơn bị động số nhiều 'are made from' để nói về nguyên liệu chế biến nên sản phẩm.",
                        vi: "Những chiếc bánh thủ công này được làm từ nguyên liệu địa phương.",
                        sampleCasual: "These handmade cakes are made from local ingredients.",
                        sampleFormal: "These handmade cakes are made from local ingredients.",
                        ipa: "/ðiːz ˈhændmeɪd keɪks ɑːr meɪd frəm ˈloʊkl ɪnˈɡriːdiənts/",
                        grammarHint: "Chủ ngữ số nhiều 'These handmade cakes' chia 'are made from' (làm từ nguyên liệu nào dùng 'made from') + 'local ingredients'.",
                        hints: [
                            {
                                "en": "handmade cakes",
                                "vi": "những chiếc bánh thủ công",
                                "hintForm": "handmade cakes",
                                "lemma": "handmade cakes",
                                "hintVi": "những chiếc bánh thủ công",
                                "lemmaVi": "những chiếc bánh thủ công"
                            },
                            {
                                "en": "local ingredients",
                                "vi": "nguyên liệu địa phương",
                                "hintForm": "local ingredients",
                                "lemma": "local ingredients",
                                "hintVi": "nguyên liệu địa phương",
                                "lemmaVi": "nguyên liệu địa phương"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "These handmade cakes are made with local ingredients." }
                        ],
                        keywords: ["handmade", "cakes", "are", "made", "from", "local", "ingredients"],
                        aiExplanation: {
                            "context_summary": "Câu giới thiệu ẩm thực và quà địa phương rất hấp dẫn, tự nhiên khi đi du lịch hay tiếp khách.",
                            "grammar_points": [
                                "Phân biệt nhanh: 'made of' khi vẫn nhìn thấy rõ chất liệu gốc ('a table made of wood'), còn 'made from' hoặc 'made with' rất phổ biến cho món ăn, nguyên liệu pha trộn.",
                                "Chủ ngữ số nhiều 'cakes' đi với động từ To be số nhiều 'are made'."
                            ],
                            "native_alternatives": [
                                { "en": "These homemade cakes are made using fresh local ingredients.", "note_vi": "'homemade' = làm tại nhà; 'handmade' = làm thủ công bằng tay." }
                            ],
                            "pro_tip": "Phát âm 'ingredients' nhấn âm 2: /ɪnˈɡriːdiənts/."
                        }
                    },
                    {
                        id: "st8_04_05",
                        context: "Tình huống 5/15 • Mô tả lịch báo cáo định kỳ cho nhân viên mới",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "office",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng Hiện tại đơn bị động số nhiều 'are sent to...' để nói về quy trình báo cáo định kỳ hằng tuần.",
                        vi: "Các báo cáo hàng tuần được gửi cho toàn bộ nhóm vào chiều thứ Sáu.",
                        sampleCasual: "Weekly reports are sent to the whole team on Friday afternoon.",
                        sampleFormal: "Weekly reports are distributed to the entire team on Friday afternoon.",
                        ipa: "/ˈwiːkli rɪˈpɔːrts ɑːr sent tə ðə hoʊl tiːm ɒn ˈfraɪdeɪ ˌæftərˈnuːn/",
                        grammarHint: "Chủ ngữ số nhiều 'Weekly reports' chia 'are sent to' (V3 của 'send' là 'sent') + 'the whole team on Friday afternoon'.",
                        hints: [
                            {
                                "en": "weekly reports",
                                "vi": "các báo cáo hàng tuần",
                                "hintForm": "weekly reports",
                                "lemma": "weekly reports",
                                "hintVi": "các báo cáo hàng tuần",
                                "lemmaVi": "các báo cáo hàng tuần"
                            },
                            {
                                "en": "whole team",
                                "vi": "toàn bộ nhóm",
                                "hintForm": "whole team",
                                "lemma": "whole team",
                                "hintVi": "toàn bộ nhóm",
                                "lemmaVi": "toàn bộ nhóm"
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
                            { label: "Tự nhiên khác", en: "Weekly reports are emailed to the whole team on Friday afternoon." }
                        ],
                        keywords: ["weekly", "reports", "are", "sent", "whole", "team", "friday", "afternoon"],
                        aiExplanation: {
                            "context_summary": "Câu phổ biến quy trình làm việc nội bộ ngắn gọn và rõ lịch trình trong văn phòng.",
                            "grammar_points": [
                                "V3 của 'send' là 'sent' (chú ý phát âm rõ âm cuối /t/ phân biệt với 'send' /d/).",
                                "Buổi đi kèm thứ cụ thể ('Friday afternoon') luôn dùng giới từ 'on'."
                            ],
                            "native_alternatives": [
                                { "en": "Weekly reports go out to the whole team every Friday afternoon.", "note_vi": "'go out to' = được phát hành/gửi tới mọi người, rất tự nhiên trong công sở." }
                            ],
                            "pro_tip": "Chữ 'w' trong 'whole' hoàn toàn CÂM — đọc giống 'hole': /hoʊl/."
                        }
                    },
                    {
                        id: "st8_04_06",
                        context: "Tình huống 6/15 • Giới thiệu một công trình lịch sử khi dẫn bạn tham quan",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "A2",
                        topic: "travel",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng Quá khứ đơn bị động 'was built' để giới thiệu thời điểm xây dựng của một công trình.",
                        vi: "Cây cầu lịch sử này được xây dựng cách đây hơn một trăm năm.",
                        sampleCasual: "This historic bridge was built over a hundred years ago.",
                        sampleFormal: "This historic bridge was built over a hundred years ago.",
                        ipa: "/ðɪs hɪˈstɒrɪk brɪdʒ wəz bɪlt ˈoʊvər ə ˈhʌndrəd jɪrz əˈɡoʊ/",
                        grammarHint: "Chủ ngữ số ít 'This historic bridge' chia Quá khứ bị động 'was built' (V3 của 'build') + 'over a hundred years ago'.",
                        hints: [
                            {
                                "en": "historic bridge",
                                "vi": "cây cầu lịch sử",
                                "hintForm": "historic bridge",
                                "lemma": "historic bridge",
                                "hintVi": "cây cầu lịch sử",
                                "lemmaVi": "cây cầu lịch sử"
                            },
                            {
                                "en": "built",
                                "vi": "được xây dựng",
                                "hintForm": "built",
                                "lemma": "build",
                                "hintVi": "được xây dựng",
                                "lemmaVi": "xây dựng"
                            },
                            {
                                "en": "hundred years ago",
                                "vi": "trăm năm trước",
                                "hintForm": "hundred years ago",
                                "lemma": "hundred years ago",
                                "hintVi": "trăm năm trước",
                                "lemmaVi": "trăm năm trước"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "This historic bridge was built more than a hundred years ago." }
                        ],
                        keywords: ["historic", "bridge", "was", "built", "over", "hundred", "years", "ago"],
                        aiExplanation: {
                            "context_summary": "Câu giới thiệu điểm tham quan kinh điển khi kể về cầu cổ, bảo tàng hay di tích với bạn nước ngoài.",
                            "grammar_points": [
                                "Ba cột bất quy tắc: 'build' → 'built' → 'built' (/bɪlt/).",
                                "Với công trình xây dựng trong quá khứ, tiếng Anh gần như luôn dùng bị động 'was built' thay vì chủ động."
                            ],
                            "native_alternatives": [
                                { "en": "This historic bridge dates back over a hundred years.", "note_vi": "'date back...' = có niên đại từ cách đây..., rất hay khi thuyết minh du lịch." }
                            ],
                            "pro_tip": "Phân biệt: 'historic' = có ý nghĩa lịch sử quan trọng; 'historical' = thuộc về lĩnh vực lịch sử (như sách lịch sử, phim lịch sử)."
                        }
                    },
                    {
                        id: "st8_04_07",
                        context: "Tình huống 7/15 • Khen ngợi đội ngũ tạo ra trang web mới của công ty",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "office",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng Quá khứ đơn bị động kèm 'by + tác nhân' ('was designed by...') khi muốn ghi nhận công sức của người thực hiện.",
                        vi: "Trang web mới của chúng mình được thiết kế bởi một nhóm trẻ tài năng.",
                        sampleCasual: "Our new website was designed by a talented young team.",
                        sampleFormal: "Our new website was designed by a talented young team.",
                        ipa: "/ˈaʊər nuː ˈwebsaɪt wəz dɪˈzaɪnd baɪ ə ˈtæləntɪd jʌŋ tiːm/",
                        grammarHint: "Dùng 'was designed by' (nêu rõ người/nhóm thực hiện dùng giới từ 'by') + 'a talented young team'.",
                        hints: [
                            {
                                "en": "website",
                                "vi": "trang web",
                                "hintForm": "website",
                                "lemma": "website",
                                "hintVi": "trang web",
                                "lemmaVi": "trang web"
                            },
                            {
                                "en": "designed",
                                "vi": "được thiết kế",
                                "hintForm": "designed",
                                "lemma": "design",
                                "hintVi": "được thiết kế",
                                "lemmaVi": "thiết kế, lập kế hoạch"
                            },
                            {
                                "en": "talented",
                                "vi": "tài năng",
                                "hintForm": "talented",
                                "lemma": "talented",
                                "hintVi": "tài năng",
                                "lemmaVi": "tài năng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Our new website was created by a talented young team." }
                        ],
                        keywords: ["new", "website", "was", "designed", "by", "talented", "young", "team"],
                        aiExplanation: {
                            "context_summary": "Câu giới thiệu sản phẩm vừa lịch sự vừa ghi nhận xứng đáng đội ngũ thiết kế đứng sau.",
                            "grammar_points": [
                                "Dùng 'by + [người/nhóm]' ở cuối câu bị động khi bạn muốn nhấn mạnh ai là tác giả của sản phẩm đó.",
                                "Trật tự tính từ: ý kiến đánh giá ('talented') đứng trước độ tuổi ('young')."
                            ],
                            "native_alternatives": [
                                { "en": "Our new website was put together by a really talented young team.", "note_vi": "Cách nói thân mật khi khen ngợi đồng nghiệp." }
                            ],
                            "pro_tip": "Phát âm 'designed' gọn 2 âm tiết với âm cuối /nd/: /dɪˈzaɪnd/."
                        }
                    },
                    {
                        id: "st8_04_08",
                        context: "Tình huống 8/15 • Kể lại câu chuyện may mắn tìm lại được đồ thất lạc",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "daily",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Nối hai phân từ bị động sau cùng một 'was' ('was found ... and returned to him') để câu kể chuyện gọn mượt.",
                        vi: "Chiếc ví của anh ấy được tìm thấy trên xe buýt và trả lại cho anh ấy.",
                        sampleCasual: "His wallet was found on the bus and returned to him.",
                        sampleFormal: "His wallet was found on the bus and returned to him.",
                        ipa: "/hɪz ˈwɒlɪt wəz faʊnd ɒn ðə bʌs ənd rɪˈtɜːrnd tə hɪm/",
                        grammarHint: "V3 của 'find' là 'found'; chỉ cần dùng 'was' một lần cho cả hai phân từ 'found on the bus' và 'returned to him'.",
                        hints: [
                            {
                                "en": "wallet",
                                "vi": "chiếc ví",
                                "hintForm": "wallet",
                                "lemma": "wallet",
                                "hintVi": "chiếc ví",
                                "lemmaVi": "chiếc ví"
                            },
                            {
                                "en": "found",
                                "vi": "được tìm thấy",
                                "hintForm": "found",
                                "lemma": "find",
                                "hintVi": "được tìm thấy",
                                "lemmaVi": "tìm thấy, tìm"
                            },
                            {
                                "en": "returned",
                                "vi": "được trả lại",
                                "hintForm": "returned",
                                "lemma": "returned",
                                "hintVi": "được trả lại",
                                "lemmaVi": "được trả lại"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "His wallet was found on the bus and given back to him." }
                        ],
                        keywords: ["wallet", "was", "found", "bus", "returned", "him"],
                        aiExplanation: {
                            "context_summary": "Câu kể chuyện đời thường rất tự nhiên khi không biết đích danh người nhặt được ví mà chỉ tập trung vào chiếc ví.",
                            "grammar_points": [
                                "Khi hai hành động bị động cùng chung một chủ ngữ và cùng thì, không cần lặp lại 'was' lần hai: 'was found ... and returned'.",
                                "Trên các phương tiện giao thông công cộng lớn dùng giới từ 'on': 'on the bus', 'on the train', 'on the plane'."
                            ],
                            "native_alternatives": [
                                { "en": "Luckily, his wallet was found on the bus and returned safely to him.", "note_vi": "Thêm 'Luckily' mở đầu kể chuyện tự nhiên hơn." }
                            ],
                            "pro_tip": "Phát âm 'returned' nhấn âm 2 với âm cuối /nd/: /rɪˈtɜːrnd/."
                        }
                    },
                    {
                        id: "st8_04_09",
                        context: "Tình huống 9/15 • Kể dấu ấn được tin tưởng giao trọng trách khi phỏng vấn",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "interview",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng 'I was chosen to + V' (V3 của 'choose' là 'chosen') để kể thành tích được cấp trên tin tưởng giao việc.",
                        vi: "Năm ngoái mình được chọn để dẫn dắt dự án đào tạo này.",
                        sampleCasual: "I was chosen to lead this training project last year.",
                        sampleFormal: "I was selected to lead this training project last year.",
                        ipa: "/aɪ wəz ˈtʃoʊzn tə liːd ðɪs ˈtreɪnɪŋ ˈprɒdʒekt læst jɪr/",
                        grammarHint: "V3 của 'choose' là 'chosen' (KHÔNG dùng 'chose') + cấu trúc 'be chosen to + V' ('was chosen to lead').",
                        hints: [
                            {
                                "en": "chosen",
                                "vi": "được chọn",
                                "hintForm": "chosen",
                                "lemma": "choose",
                                "hintVi": "được chọn",
                                "lemmaVi": "chọn, lựa chọn"
                            },
                            {
                                "en": "training project",
                                "vi": "dự án đào tạo",
                                "hintForm": "training project",
                                "lemma": "training project",
                                "hintVi": "dự án đào tạo",
                                "lemmaVi": "dự án đào tạo"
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
                            { label: "Tự nhiên khác", en: "I was selected to lead this training project last year." }
                        ],
                        keywords: ["was", "chosen", "lead", "training", "project", "last", "year"],
                        aiExplanation: {
                            "context_summary": "Câu trả lời rất khéo léo trong phỏng vấn: vừa thể hiện năng lực lãnh đạo, vừa cho thấy bạn được công ty cũ đánh giá cao.",
                            "grammar_points": [
                                "Ba cột bất quy tắc dễ nhầm: 'choose' (/tʃuːz/) → 'chose' (/tʃoʊz/) → 'chosen' (/ˈtʃoʊzn/).",
                                "Sau bị động 'was chosen / was selected / was asked', luôn nối bằng 'to + V nguyên mẫu'."
                            ],
                            "native_alternatives": [
                                { "en": "I was picked to head up this training project last year.", "note_vi": "'head up' = đứng đầu phụ trách một dự án hay bộ phận." }
                            ],
                            "pro_tip": "Trong văn cảnh phỏng vấn trang trọng, có thể nâng cấp 'was chosen' thành 'was selected'."
                        }
                    },
                    {
                        id: "st8_04_10",
                        context: "Tình huống 10/15 • Báo cáo thành công bước đầu của một sự kiện công ty",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "office",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng Quá khứ đơn bị động số nhiều 'were sold' (V3 của 'sell' là 'sold') để nhấn mạnh kết quả bán vé ấn tượng.",
                        vi: "Hơn hai trăm vé đã được bán ngay trong ngày đầu tiên.",
                        sampleCasual: "Over two hundred tickets were sold on the very first day.",
                        sampleFormal: "Over two hundred tickets were sold on the very first day.",
                        ipa: "/ˈoʊvər tuː ˈhʌndrəd ˈtɪkɪts wɜːr soʊld ɒn ðə ˈveri fɜːrst deɪ/",
                        grammarHint: "Chủ ngữ số nhiều 'tickets' chia 'were sold' (V3 của 'sell') + cụm nhấn mạnh 'on the very first day' (ngay ngày đầu tiên).",
                        hints: [
                            {
                                "en": "tickets",
                                "vi": "vé",
                                "hintForm": "tickets",
                                "lemma": "ticket",
                                "hintVi": "vé",
                                "lemmaVi": "vé"
                            },
                            {
                                "en": "sold",
                                "vi": "được bán",
                                "hintForm": "sold",
                                "lemma": "sell",
                                "hintVi": "được bán",
                                "lemmaVi": "bán"
                            },
                            {
                                "en": "very first day",
                                "vi": "ngay ngày đầu tiên",
                                "hintForm": "very first day",
                                "lemma": "very first day",
                                "hintVi": "ngay ngày đầu tiên",
                                "lemmaVi": "ngay ngày đầu tiên"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "More than two hundred tickets were sold on the very first day." }
                        ],
                        keywords: ["over", "two", "hundred", "tickets", "were", "sold", "first", "day"],
                        aiExplanation: {
                            "context_summary": "Câu báo cáo kết quả sự kiện gọn gàng, ấn tượng, làm nổi bật con số bán ra thay vì người bán.",
                            "grammar_points": [
                                "Từ 'very' đứng trước 'first / last / best' mang nghĩa nhấn mạnh 'ngay chính...' ('on the very first day' = ngay trong ngày đầu tiên).",
                                "Ba cột bất quy tắc: 'sell' → 'sold' → 'sold' (/soʊld/)."
                            ],
                            "native_alternatives": [
                                { "en": "Over two hundred tickets sold out on the very first day.", "note_vi": "Nếu bán sạch không còn vé nào, dùng 'sold out'." }
                            ],
                            "pro_tip": "Số đếm 'hundred / thousand' khi có số cụ thể đứng trước KHÔNG thêm '-s': nói 'two hundred tickets', không nói 'two hundreds tickets'."
                        }
                    },
                    {
                        id: "st8_04_11",
                        context: "Tình huống 11/15 • Giải thích chi tiết gói đặt phòng tại quầy lễ tân khách sạn",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "negative",
                        explanation: "Dùng phủ định Hiện tại đơn bị động 'isn't included in...' — câu cực kỳ quen thuộc khi đặt phòng hoặc mua tour.",
                        vi: "Bữa sáng không được bao gồm trong giá phòng tiêu chuẩn.",
                        sampleCasual: "Breakfast isn't included in the standard room price.",
                        sampleFormal: "Breakfast is not included in the standard room rate.",
                        ipa: "/ˈbrekfəst ˈɪznt ɪnˈkluːdɪd ɪn ðə ˈstændərd ruːm praɪs/",
                        grammarHint: "Cụm bị động cố định: 'isn't included in' (không được bao gồm trong) + 'the standard room price'.",
                        hints: [
                            {
                                "en": "included",
                                "vi": "được bao gồm",
                                "hintForm": "included",
                                "lemma": "include",
                                "hintVi": "được bao gồm",
                                "lemmaVi": "bao gồm"
                            },
                            {
                                "en": "standard room price",
                                "vi": "giá phòng tiêu chuẩn",
                                "hintForm": "standard room price",
                                "lemma": "standard room price",
                                "hintVi": "giá phòng tiêu chuẩn",
                                "lemmaVi": "giá phòng tiêu chuẩn"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Breakfast isn't included in the standard room rate." }
                        ],
                        keywords: ["breakfast", "isn't", "included", "standard", "room", "price"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu du lịch sinh tồn bạn sẽ gặp liên tục trên các trang đặt phòng khách sạn hoặc khi hỏi lễ tân.",
                            "grammar_points": [
                                "Cụm giới từ chuẩn: 'be included in [giá / gói dịch vụ]' ('included in the price').",
                                "Tên bữa ăn nói chung ('Breakfast') không dùng mạo từ 'the' ở đầu câu."
                            ],
                            "native_alternatives": [
                                { "en": "The standard room price doesn't cover breakfast.", "note_vi": "'cover' = bao gồm chi phí cho khoản gì." }
                            ],
                            "pro_tip": "Trong ngành khách sạn, người ta rất hay dùng 'room rate' thay cho 'room price'."
                        }
                    },
                    {
                        id: "st8_04_12",
                        context: "Tình huống 12/15 • Giải thích nguyên nhân trễ thông báo do trục trặc hệ thống",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "office",
                        tense: "past",
                        form: "negative",
                        explanation: "Dùng phủ định Quá khứ đơn bị động 'wasn't sent on time' để trình bày sự cố một cách khách quan, không đổ lỗi cá nhân.",
                        vi: "Email đó đã không được gửi đúng giờ vì một lỗi kỹ thuật.",
                        sampleCasual: "That email wasn't sent on time because of a technical error.",
                        sampleFormal: "That email was not sent on time due to a technical error.",
                        ipa: "/ðæt ˈiːmeɪl ˈwɒznt sent ɒn taɪm bɪˈkɒz əv ə ˈteknɪkl ˈerər/",
                        grammarHint: "Chủ ngữ số ít 'That email' chia phủ định quá khứ 'wasn't sent on time' + 'because of a technical error'.",
                        hints: [
                            {
                                "en": "on time",
                                "vi": "đúng giờ",
                                "hintForm": "on time",
                                "lemma": "on time",
                                "hintVi": "đúng giờ",
                                "lemmaVi": "đúng giờ"
                            },
                            {
                                "en": "technical error",
                                "vi": "lỗi kỹ thuật",
                                "hintForm": "technical error",
                                "lemma": "technical error",
                                "hintVi": "lỗi kỹ thuật",
                                "lemmaVi": "lỗi kỹ thuật"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "That email wasn't sent on time due to a technical error." }
                        ],
                        keywords: ["email", "wasn't", "sent", "time", "because", "technical", "error"],
                        aiExplanation: {
                            "context_summary": "Một ưu điểm tinh tế của câu bị động nơi công sở: nói rõ chuyện gì đã xảy ra mà vẫn giữ thái độ lịch sự, chuyên nghiệp.",
                            "grammar_points": [
                                "Phủ định của 'was sent' chỉ cần thêm 'not' ngay sau 'was' → 'wasn't sent'.",
                                "'on time' = đúng giờ theo lịch hẹn (khác với 'in time' = kịp lúc trước khi quá muộn)."
                            ],
                            "native_alternatives": [
                                { "en": "That email didn't go out on time because of a technical glitch.", "note_vi": "'technical glitch' = trục trặc kỹ thuật nhỏ, rất phổ biến trong văn nói." }
                            ],
                            "pro_tip": "Phát âm 'technical' nhấn âm 1 với chữ 'ch' đọc thành âm /k/: /ˈteknɪkl/."
                        }
                    },
                    {
                        id: "st8_04_13",
                        context: "Tình huống 13/15 • Giải thích nội quy tại phòng tranh hoặc bảo tàng",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "daily",
                        tense: "present",
                        form: "negative",
                        explanation: "Dùng cấu trúc bị động nội quy cực phổ biến 'aren't allowed to + V nguyên mẫu' (không được phép làm gì).",
                        vi: "Khách tham quan không được phép chụp ảnh bên trong phòng trưng bày.",
                        sampleCasual: "Visitors aren't allowed to take photos inside the gallery.",
                        sampleFormal: "Visitors are not allowed to take photographs inside the gallery.",
                        ipa: "/ˈvɪzɪtərz ɑːrnt əˈlaʊd tə teɪk ˈfoʊtoʊz ɪnˈsaɪd ðə ˈɡæləri/",
                        grammarHint: "Cấu trúc chuẩn: 'be (not) allowed to + V nguyên mẫu' ('aren't allowed to take photos') + 'inside the gallery'.",
                        hints: [
                            {
                                "en": "visitors",
                                "vi": "khách tham quan",
                                "hintForm": "visitors",
                                "lemma": "visitor",
                                "hintVi": "khách tham quan",
                                "lemmaVi": "khách, khách tham quan"
                            },
                            {
                                "en": "allowed",
                                "vi": "được phép",
                                "hintForm": "allowed",
                                "lemma": "allow",
                                "hintVi": "được phép",
                                "lemmaVi": "cho phép, để cho"
                            },
                            {
                                "en": "gallery",
                                "vi": "phòng trưng bày",
                                "hintForm": "gallery",
                                "lemma": "gallery",
                                "hintVi": "phòng trưng bày",
                                "lemmaVi": "phòng trưng bày"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Visitors aren't permitted to take photos inside the gallery." }
                        ],
                        keywords: ["visitors", "aren't", "allowed", "take", "photos", "inside", "gallery"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu nội quy công cộng phổ biến nhất mà bạn sẽ thấy ở bảo tàng, sân bay, bệnh viện và công sở.",
                            "grammar_points": [
                                "Nhớ nối đủ 'to + V' sau 'allowed': 'aren't allowed to take photos' (KHÔNG bỏ 'to').",
                                "Phát âm 'allowed' giống hệt 'aloud' (thành tiếng): /əˈlaʊd/."
                            ],
                            "native_alternatives": [
                                { "en": "Taking photos isn't allowed inside the gallery.", "note_vi": "Đưa 'Taking photos' lên làm chủ ngữ cũng siêu gọn và phổ biến trên biển báo." }
                            ],
                            "pro_tip": "Phát âm 'gallery' nhấn âm 1: /ˈɡæləri/."
                        }
                    },
                    {
                        id: "st8_04_14",
                        context: "Tình huống 14/15 • Hỏi nguồn gốc xuất xứ sản phẩm tại cửa hàng cà phê",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "A2",
                        topic: "food_shop",
                        tense: "present",
                        form: "question",
                        explanation: "Đặt câu hỏi bị động Hiện tại đơn 'Where are + S (số nhiều) + V3?' để hỏi xuất xứ của sản phẩm.",
                        vi: "Những hạt cà phê hữu cơ này được trồng ở đâu vậy?",
                        sampleCasual: "Where are these organic coffee beans grown?",
                        sampleFormal: "Where are these organic coffee beans grown?",
                        ipa: "/wer ɑːr ðiːz ɔːrˈɡænɪk ˈkɒfi biːnz ɡroʊn/",
                        grammarHint: "Đảo 'are' lên trước chủ ngữ số nhiều 'these organic coffee beans' + V3 của 'grow' là 'grown?' (/ɡroʊn/).",
                        hints: [
                            {
                                "en": "organic coffee beans",
                                "vi": "hạt cà phê hữu cơ",
                                "hintForm": "organic coffee beans",
                                "lemma": "organic coffee beans",
                                "hintVi": "hạt cà phê hữu cơ",
                                "lemmaVi": "hạt cà phê hữu cơ"
                            },
                            {
                                "en": "grown",
                                "vi": "được trồng",
                                "hintForm": "grown",
                                "lemma": "grow",
                                "hintVi": "được trồng",
                                "lemmaVi": "lớn lên, phát triển, trồng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Where are these organic coffee beans produced?" }
                        ],
                        keywords: ["where", "are", "organic", "coffee", "beans", "grown"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi mua sắm tinh tế khi bạn quan tâm đến xuất xứ nông sản, thực phẩm sạch hay đồ thủ công.",
                            "grammar_points": [
                                "Trật tự câu hỏi Wh- bị động: Wh- + am/is/are/was/were + S + V3/ed?",
                                "Ba cột bất quy tắc: 'grow' → 'grew' (V2) → 'grown' (V3, /ɡroʊn/)."
                            ],
                            "native_alternatives": [
                                { "en": "Where do these organic coffee beans come from?", "note_vi": "Câu hỏi chủ động đồng nghĩa rất phổ biến khi trò chuyện với nhân viên quán." }
                            ],
                            "pro_tip": "Phát âm 'organic' nhấn âm 2: /ɔːrˈɡænɪk/."
                        }
                    },
                    {
                        id: "st8_04_15",
                        context: "Tình huống 15/15 • Nhà tuyển dụng hỏi về quá trình đào tạo ở công ty cũ",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "interview",
                        tense: "past",
                        form: "question",
                        explanation: "Đặt câu hỏi bị động Quá khứ đơn 'How were you + V-ed...?' để tìm hiểu cách bạn được hướng dẫn nghề nghiệp trước đây.",
                        vi: "Bạn đã được đào tạo như thế nào ở vị trí trước đây của mình?",
                        sampleCasual: "How were you trained in your previous role?",
                        sampleFormal: "How were you trained in your previous role?",
                        ipa: "/haʊ wɜːr juː treɪnd ɪn jʊr ˈpriːviəs roʊl/",
                        grammarHint: "Đảo 'were' lên trước 'you': 'How were you trained' (V-ed 'trained' 1 âm tiết) + 'in your previous role?'.",
                        hints: [
                            {
                                "en": "trained",
                                "vi": "được đào tạo",
                                "hintForm": "trained",
                                "lemma": "train",
                                "hintVi": "được đào tạo",
                                "lemmaVi": "tàu hỏa"
                            },
                            {
                                "en": "previous role",
                                "vi": "vị trí trước đây",
                                "hintForm": "previous role",
                                "lemma": "previous role",
                                "hintVi": "vị trí trước đây",
                                "lemmaVi": "vị trí trước đây"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "How were you trained in your previous job?" }
                        ],
                        keywords: ["how", "were", "trained", "previous", "role"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi phỏng vấn thực tế giúp nhà tuyển dụng hiểu cách bạn học việc và làm quen quy trình mới.",
                            "grammar_points": [
                                "Phân biệt chủ động và bị động: 'How did you train?' (Bạn đã tự rèn luyện thế nào?) ≠ 'How were you trained?' (Bạn đã được công ty/người khác đào tạo ra sao?).",
                                "Đuôi '-ed' của 'trained' đọc nhẹ thành /d/: /treɪnd/."
                            ],
                            "native_alternatives": [
                                { "en": "What kind of training were you given in your previous role?", "note_vi": "Phiên bản bị động dùng 'were you given' rất lịch sự trong phỏng vấn." }
                            ],
                            "pro_tip": "Ghi nhớ phản xạ trả lời bị động ngay cho câu này: 'I was trained by a senior team member for two weeks.'"
                        }
                    }
                ]
            },
            // =========================================================================
            // TRẠM 5: LẬP LUẬN TƯƠNG PHẢN, NGUYÊN NHÂN & MỤC ĐÍCH (ALTHOUGH / EVEN THOUGH / DESPITE / BECAUSE OF / SO THAT)
            // =========================================================================
            {
                id: "struct_contrast_cause_purpose_connectors",
                number: 47,
                stageId: "stage_8",
                stage: "Chặng 8: Lập luận, Câu điều kiện & Giao tiếp chuyên sâu",
                orderInStage: 5,
                level: "B1",
                topics: ["daily", "office", "food_shop", "travel", "interview"],
                title: "Lập luận tương phản, Nguyên nhân & Mục đích (Although / Even though / Despite / Because of / So that)",
                shortName: "Từ nối lập luận (Although / Despite / So that)",
                formula: "Although / Even though + S + V, S + V  |  Despite + N/V-ing, S + V  |  Because of + N/V-ing  |  S + V + so that + S + can/could + V",
                description: "Dùng các liên từ và giới từ lập luận chuẩn B1 để nối câu phức mạch lạc khi nêu ý tương phản, giải thích nguyên nhân và trình bày mục đích trong giao tiếp hằng ngày, công việc và phỏng vấn.",
                tips: [
                    "Lỗi kinh điển người Việt hay mắc nhất: trong tiếng Anh KHÔNG BAO GIỜ dùng cặp 'Although / Even though ... but ...' trong cùng một câu — đã có 'Although' ở đầu thì bỏ 'but' ở vế sau.",
                    "Phân biệt gọn gàng vế đi sau: 'Although / Even though / Because / So that' + MỆNH ĐỀ (S + V); còn 'Despite / Because of' + CỤM DANH TỪ hoặc V-ing (và tuyệt đối không viết 'Despite of').",
                    "Với 'So that' để nêu mục đích ('để mà...'), vế sau thường đi kèm động từ khuyết thiếu 'can / could / won't' ('so that everyone can prepare questions')."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st8_05_01",
                        context: "Tình huống 1/15 • Kể về buổi đi dạo cuối tuần bất chấp thời tiết",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "A2",
                        topic: "daily",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng 'Although + S + V, S + V' để nối hai ý tương phản trong cùng một câu (không dùng 'but').",
                        vi: "Mặc dù trời mưa to, chúng mình vẫn tận hưởng buổi đi dạo cuối tuần.",
                        sampleCasual: "Although it rained heavily, we still enjoyed our weekend walk.",
                        sampleFormal: "Although it rained heavily, we still enjoyed our weekend walk.",
                        ipa: "/ɔːlˈðoʊ ɪt reɪnd ˈhevɪli wiː stɪl ɪnˈdʒɔɪd ˈaʊər ˈwiːkend wɔːk/",
                        grammarHint: "Đã dùng 'Although' ở đầu câu thì TUYỆT ĐỐI không thêm 'but' ở vế sau ('we still enjoyed', không viết 'but we still enjoyed').",
                        hints: [
                            {
                                "en": "rained heavily",
                                "vi": "mưa to",
                                "hintForm": "rained heavily",
                                "lemma": "rained heavily",
                                "hintVi": "mưa to",
                                "lemmaVi": "mưa to"
                            },
                            {
                                "en": "enjoyed",
                                "vi": "đã tận hưởng",
                                "hintForm": "enjoyed",
                                "lemma": "enjoy",
                                "hintVi": "đã tận hưởng",
                                "lemmaVi": "thưởng thức, thích"
                            },
                            {
                                "en": "weekend walk",
                                "vi": "buổi đi dạo cuối tuần",
                                "hintForm": "weekend walk",
                                "lemma": "weekend walk",
                                "hintVi": "buổi đi dạo cuối tuần",
                                "lemmaVi": "buổi đi dạo cuối tuần"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "We still enjoyed our weekend walk although it rained heavily." }
                        ],
                        keywords: ["although", "rained", "heavily", "still", "enjoyed", "weekend", "walk"],
                        aiExplanation: {
                            "context_summary": "Câu mẫu chuẩn để bỏ thói quen dịch từng chữ 'Mặc dù... nhưng...' sang 'Although... but...'.",
                            "grammar_points": [
                                "'Although' và 'but' không bao giờ đứng chung trong một câu; muốn nhấn mạnh ý 'vẫn cứ...', hãy đặt 'still' trước động từ vế sau ('we still enjoyed').",
                                "Khi mệnh đề 'Although' đứng đầu câu, dùng dấu phẩy ngăn cách với vế chính."
                            ],
                            "native_alternatives": [
                                { "en": "It rained heavily, yet we still enjoyed our weekend walk.", "note_vi": "Nếu muốn nối hai vế độc lập mà không dùng 'Although', có thể dùng 'but' hoặc 'yet'." }
                            ],
                            "pro_tip": "Phát âm 'although' nhấn âm 2 với âm /ð/ (câm chữ 'gh'): /ɔːlˈðoʊ/."
                        }
                    },
                    {
                        id: "st8_05_02",
                        context: "Tình huống 2/15 • Tự hào tổng kết kết quả một dự án gấp ở công ty",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "office",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng 'Although + S + V' để làm nổi bật thành quả tốt đẹp đạt được trong điều kiện áp lực thời gian.",
                        vi: "Mặc dù hạn chót rất gấp, nhóm mình vẫn bàn giao công việc chất lượng.",
                        sampleCasual: "Although the deadline was tight, our team delivered quality work.",
                        sampleFormal: "Although the deadline was tight, our team delivered high-quality work.",
                        ipa: "/ɔːlˈðoʊ ðə ˈdedlaɪn wəz taɪt ˈaʊər tiːm dɪˈlɪvərd ˈkwɒləti wɜːrk/",
                        grammarHint: "Dùng 'Although the deadline was tight,' + động từ công sở chuẩn 'delivered quality work' ('work' không đếm được nên không có 'a').",
                        hints: [
                            {
                                "en": "deadline",
                                "vi": "hạn chót",
                                "hintForm": "deadline",
                                "lemma": "deadline",
                                "hintVi": "hạn chót",
                                "lemmaVi": "hạn chót"
                            },
                            {
                                "en": "delivered",
                                "vi": "đã bàn giao",
                                "hintForm": "delivered",
                                "lemma": "deliver",
                                "hintVi": "đã bàn giao",
                                "lemmaVi": "giao hàng, phân phát"
                            },
                            {
                                "en": "quality work",
                                "vi": "công việc chất lượng",
                                "hintForm": "quality work",
                                "lemma": "quality work",
                                "hintVi": "công việc chất lượng",
                                "lemmaVi": "công việc chất lượng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Although the deadline was tight, our team delivered high-quality work." }
                        ],
                        keywords: ["although", "deadline", "tight", "team", "delivered", "quality", "work"],
                        aiExplanation: {
                            "context_summary": "Câu báo cáo ngắn gọn và rất sáng khi nhìn lại dự án cùng sếp hoặc trả lời phỏng vấn về khả năng làm việc dưới áp lực.",
                            "grammar_points": [
                                "Động từ 'deliver' trong môi trường công sở mang nghĩa hoàn thành và bàn giao đúng cam kết ('deliver results', 'deliver quality work').",
                                "Kết hợp từ chuẩn: 'a tight deadline' / 'the deadline was tight' (hạn chót sát nút)."
                            ],
                            "native_alternatives": [
                                { "en": "Despite the tight deadline, our team still delivered top-notch work.", "note_vi": "Đổi 'Although the deadline was tight' sang 'Despite the tight deadline' cực kỳ mượt." }
                            ],
                            "pro_tip": "Phát âm 'delivered' nhấn âm 2, gọn 3 âm tiết với âm cuối /rd/: /dɪˈlɪvərd/."
                        }
                    },
                    {
                        id: "st8_05_03",
                        context: "Tình huống 3/15 • Đánh giá cao một quán ăn nhỏ chất lượng",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "food_shop",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'Although' ở Hiện tại đơn để nêu ưu điểm nổi trội vượt qua một hạn chế nhỏ của quán ăn.",
                        vi: "Mặc dù thực đơn khá ít món, nhưng món nào cũng tươi ngon tuyệt vời.",
                        sampleCasual: "Although the menu is small, every dish tastes wonderfully fresh.",
                        sampleFormal: "Although the menu is small, every dish tastes wonderfully fresh.",
                        ipa: "/ɔːlˈðoʊ ðə ˈmenjuː ɪz smɔːl ˈevri dɪʃ teɪsts ˈwʌndərfəli freʃ/",
                        grammarHint: "Sau 'every' luôn là danh từ số ít ('every dish') nên chia 'tastes' thêm '-s' + 'wonderfully fresh' (tính từ sau 'taste').",
                        hints: [
                            {
                                "en": "menu",
                                "vi": "thực đơn",
                                "hintForm": "menu",
                                "lemma": "menu",
                                "hintVi": "thực đơn",
                                "lemmaVi": "thực đơn"
                            },
                            {
                                "en": "dish",
                                "vi": "món ăn",
                                "hintForm": "dish",
                                "lemma": "dish",
                                "hintVi": "món ăn",
                                "lemmaVi": "món ăn"
                            },
                            {
                                "en": "wonderfully fresh",
                                "vi": "tươi ngon tuyệt vời",
                                "hintForm": "wonderfully fresh",
                                "lemma": "wonderfully fresh",
                                "hintVi": "tươi ngon tuyệt vời",
                                "lemmaVi": "tươi ngon tuyệt vời"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Although the menu is limited, every dish tastes wonderfully fresh." }
                        ],
                        keywords: ["although", "menu", "small", "every", "dish", "tastes", "fresh"],
                        aiExplanation: {
                            "context_summary": "Câu review quán ăn cực kỳ tự nhiên, sắc thái khen ngợi chân thực và thuyết phục.",
                            "grammar_points": [
                                "Động từ giác quan 'taste' nối trực tiếp với tính từ ('tastes fresh'), còn trạng từ 'wonderfully' đứng trước để bổ nghĩa cho tính từ 'fresh'.",
                                "Lưu ý phát âm 'menu' có âm /j/: /ˈmenjuː/."
                            ],
                            "native_alternatives": [
                                { "en": "The menu may be small, but every single dish tastes super fresh.", "note_vi": "Cách khen phóng khoáng, tự nhiên trong văn nói." }
                            ],
                            "pro_tip": "Bật rõ âm cuối /sts/ của 'tastes': /teɪsts/."
                        }
                    },
                    {
                        id: "st8_05_04",
                        context: "Tình huống 4/15 • Khâm phục kỷ luật rèn luyện thể thao của bạn bè",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "daily",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng 'Even though + S + V' để nhấn mạnh sự tương phản MẠNH hơn 'Although' ('Ngay cả khi / Dù cho...').",
                        vi: "Ngay cả khi cảm thấy kiệt sức, anh ấy vẫn hoàn thành buổi tập buổi tối.",
                        sampleCasual: "Even though he felt exhausted, he finished his evening workout.",
                        sampleFormal: "Even though he felt exhausted, he completed his evening workout.",
                        ipa: "/ˈiːvn ðoʊ hiː felt ɪɡˈzɔːstɪd hiː ˈfɪnɪʃt hɪz ˈiːvnɪŋ ˈwɜːrkaʊt/",
                        grammarHint: "'Even though' đi với mệnh đề đầy đủ 'he felt exhausted' (V2 của 'feel' là 'felt') + 'he finished his evening workout'.",
                        hints: [
                            {
                                "en": "exhausted",
                                "vi": "kiệt sức, mệt nhoài",
                                "hintForm": "exhausted",
                                "lemma": "exhausted",
                                "hintVi": "kiệt sức, mệt nhoài",
                                "lemmaVi": "kiệt sức, mệt nhoài"
                            },
                            {
                                "en": "finished",
                                "vi": "đã hoàn thành",
                                "hintForm": "finished",
                                "lemma": "finished",
                                "hintVi": "đã hoàn thành",
                                "lemmaVi": "đã hoàn thành"
                            },
                            {
                                "en": "evening workout",
                                "vi": "buổi tập buổi tối",
                                "hintForm": "evening workout",
                                "lemma": "evening workout",
                                "hintVi": "buổi tập buổi tối",
                                "lemmaVi": "buổi tập buổi tối"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Even though he was exhausted, he finished his evening workout." }
                        ],
                        keywords: ["even", "though", "felt", "exhausted", "finished", "evening", "workout"],
                        aiExplanation: {
                            "context_summary": "Câu kể giàu cảm hứng thể hiện rõ sức nhấn của 'Even though' khi nói về nỗ lực vượt qua mệt mỏi.",
                            "grammar_points": [
                                "'Even though' có cùng cấu trúc ngữ pháp với 'Although' (+ S + V), nhưng nhấn mạnh yếu tố bất ngờ mạnh mẽ hơn.",
                                "'exhausted' (kiệt sức) là tính từ cực mạnh thay cho 'very tired'."
                            ],
                            "native_alternatives": [
                                { "en": "Even though he was completely drained, he still pushed through his evening workout.", "note_vi": "'push through' = cố gắng vượt qua hoàn thành cho bằng được." }
                            ],
                            "pro_tip": "Chữ 'h' trong 'exhausted' hoàn toàn CÂM — đọc là /ɪɡˈzɔːstɪd/."
                        }
                    },
                    {
                        id: "st8_05_05",
                        context: "Tình huống 5/15 • Kể lại trải nghiệm giữ bình tĩnh trong buổi phỏng vấn",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "interview",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng 'Even though I was...' để kể lại sự bản lĩnh vượt qua cảm giác lo lắng lúc đầu.",
                        vi: "Dù rất hồi hộp, mình vẫn trả lời bình tĩnh mọi câu hỏi phỏng vấn.",
                        sampleCasual: "Even though I was nervous, I answered every interview question calmly.",
                        sampleFormal: "Even though I was nervous, I answered every interview question calmly.",
                        ipa: "/ˈiːvn ðoʊ aɪ wəz ˈnɜːrvəs aɪ ˈænsərd ˈevri ˈɪntərvjuː ˈkwestʃən ˈkɑːmli/",
                        grammarHint: "Bổ nghĩa cho động từ 'answered' dùng trạng từ 'calmly' (chữ 'l' câm: /ˈkɑːmli/) + 'every interview question' (số ít sau 'every').",
                        hints: [
                            {
                                "en": "nervous",
                                "vi": "hồi hộp, lo lắng",
                                "hintForm": "nervous",
                                "lemma": "nervous",
                                "hintVi": "hồi hộp, lo lắng",
                                "lemmaVi": "hồi hộp, lo lắng"
                            },
                            {
                                "en": "interview question",
                                "vi": "câu hỏi phỏng vấn",
                                "hintForm": "interview question",
                                "lemma": "interview question",
                                "hintVi": "câu hỏi phỏng vấn",
                                "lemmaVi": "câu hỏi phỏng vấn"
                            },
                            {
                                "en": "calmly",
                                "vi": "một cách bình tĩnh",
                                "hintForm": "calmly",
                                "lemma": "calmly",
                                "hintVi": "một cách bình tĩnh",
                                "lemmaVi": "một cách bình tĩnh"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Although I was nervous, I answered every interview question calmly." }
                        ],
                        keywords: ["even", "though", "nervous", "answered", "every", "interview", "question", "calmly"],
                        aiExplanation: {
                            "context_summary": "Câu chia sẻ chân thực khi bạn kể lại kết quả một buổi phỏng vấn quan trọng với người thân hay bạn bè.",
                            "grammar_points": [
                                "Động từ 'answer' đi thẳng với tân ngữ ('answered every interview question') — KHÔNG thêm giới từ 'to'.",
                                "Trạng từ chỉ cách thức 'calmly' đặt gọn ở cuối câu."
                            ],
                            "native_alternatives": [
                                { "en": "Even though I had butterflies in my stomach, I handled every interview question calmly.", "note_vi": "'have butterflies in one's stomach' = hồi hộp bồn chồn — thành ngữ rất hay." }
                            ],
                            "pro_tip": "Chữ 'l' trong 'calm' và 'calmly' hoàn toàn CÂM — đọc là /kɑːm/ và /ˈkɑːmli/."
                        }
                    },
                    {
                        id: "st8_05_06",
                        context: "Tình huống 6/15 • Giới thiệu một điểm đến du lịch nhỏ mà thú vị",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "travel",
                        tense: "present",
                        form: "negative",
                        explanation: "Kết hợp 'Even though' với vế chính mang nghĩa phủ định 'never feels boring' để tạo ấn tượng tích cực.",
                        vi: "Dù hòn đảo rất nhỏ, nơi đây chưa bao giờ gây nhàm chán cho du khách.",
                        sampleCasual: "Even though the island is tiny, it never feels boring for visitors.",
                        sampleFormal: "Even though the island is tiny, it never feels boring for visitors.",
                        ipa: "/ˈiːvn ðoʊ ði ˈaɪlənd ɪz ˈtaɪni ɪt ˈnevər fiːlz ˈbɔːrɪŋ fər ˈvɪzɪtərz/",
                        grammarHint: "Dùng tính từ đuôi '-ing' ('boring') để tả bản chất gây nhàm chán của hòn đảo (khác 'bored' dùng cho cảm giác của người).",
                        hints: [
                            {
                                "en": "island",
                                "vi": "hòn đảo",
                                "hintForm": "island",
                                "lemma": "island",
                                "hintVi": "hòn đảo",
                                "lemmaVi": "hòn đảo"
                            },
                            {
                                "en": "tiny",
                                "vi": "nhỏ bé, tí hon",
                                "hintForm": "tiny",
                                "lemma": "tiny",
                                "hintVi": "nhỏ bé, tí hon",
                                "lemmaVi": "nhỏ bé, tí hon"
                            },
                            {
                                "en": "boring",
                                "vi": "nhàm chán",
                                "hintForm": "boring",
                                "lemma": "boring",
                                "hintVi": "nhàm chán",
                                "lemmaVi": "nhàm chán"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Although the island is tiny, it never feels boring for visitors." }
                        ],
                        keywords: ["even", "though", "island", "tiny", "never", "feels", "boring", "visitors"],
                        aiExplanation: {
                            "context_summary": "Câu nhận xét du lịch giàu sức gợi khi giới thiệu một hòn đảo nhỏ xinh nhưng có nhiều trải nghiệm hay.",
                            "grammar_points": [
                                "Chữ 's' trong 'island' hoàn toàn CÂM — đọc là /ˈaɪlənd/ (và đọc 'the' là /ði/ phía trước).",
                                "'never' đứng ngay trước động từ thường 'feels' ('it never feels boring')."
                            ],
                            "native_alternatives": [
                                { "en": "Tiny as the island is, there's never a dull moment for visitors.", "note_vi": "'never a dull moment' = lúc nào cũng có chuyện thú vị để khám phá." }
                            ],
                            "pro_tip": "Phát âm 'tiny' nhấn âm 1: /ˈtaɪni/."
                        }
                    },
                    {
                        id: "st8_05_07",
                        context: "Tình huống 7/15 • Kể chuyện ra sân bay kịp giờ dù đường đông",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "travel",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng 'Despite + cụm danh từ' ('Despite the heavy traffic') thay vì mệnh đề đầy đủ (KHÔNG thêm 'of').",
                        vi: "Bất chấp tình trạng kẹt xe nặng, chúng mình vẫn đến sân bay đúng giờ.",
                        sampleCasual: "Despite the heavy traffic, we reached the airport on time.",
                        sampleFormal: "Despite the heavy traffic, we reached the airport on time.",
                        ipa: "/dɪˈspaɪt ðə ˈhevi ˈtræfɪk wiː riːtʃt ði ˈerpɔːrt ɒn taɪm/",
                        grammarHint: "Sau 'Despite' dùng thẳng cụm danh từ 'the heavy traffic' (KHÔNG viết 'Despite of'); động từ 'reach' đi thẳng địa điểm ('reached the airport').",
                        hints: [
                            {
                                "en": "heavy traffic",
                                "vi": "tình trạng kẹt xe nặng",
                                "hintForm": "heavy traffic",
                                "lemma": "heavy traffic",
                                "hintVi": "tình trạng kẹt xe nặng",
                                "lemmaVi": "tình trạng kẹt xe nặng"
                            },
                            {
                                "en": "reached",
                                "vi": "đã đến nơi",
                                "hintForm": "reached",
                                "lemma": "reach",
                                "hintVi": "đã đến nơi",
                                "lemmaVi": "vươn tới, chạm tới, đến nơi"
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
                            { label: "Tự nhiên khác", en: "In spite of the heavy traffic, we reached the airport on time." }
                        ],
                        keywords: ["despite", "heavy", "traffic", "reached", "airport", "time"],
                        aiExplanation: {
                            "context_summary": "Ví dụ kinh điển phân biệt 'Despite' (+ cụm danh từ) với 'Although' (+ mệnh đề S + V).",
                            "grammar_points": [
                                "Ghi nhớ cặp tương đương: 'Despite + N' = 'In spite of + N' — tuyệt đối KHÔNG viết 'Despite of'.",
                                "Động từ 'reach' không dùng giới từ phía sau ('reached the airport', khác với 'arrived at the airport')."
                            ],
                            "native_alternatives": [
                                { "en": "Despite getting stuck in heavy traffic, we made it to the airport on time.", "note_vi": "Dùng 'Despite + V-ing' ('getting stuck') cực kỳ sinh động." }
                            ],
                            "pro_tip": "Phát âm 'despite' nhấn âm 2: /dɪˈspaɪt/."
                        }
                    },
                    {
                        id: "st8_05_08",
                        context: "Tình huống 8/15 • Báo cáo thành công ấn tượng của sự kiện tiếp thị",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "office",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng 'Despite + cụm danh từ' ('Despite a limited budget') tạo phong cách báo cáo súc tích, chuyên nghiệp.",
                        vi: "Bất chấp ngân sách hạn hẹp, sự kiện tiếp thị đã thành công vượt mong đợi.",
                        sampleCasual: "Despite a limited budget, the marketing event succeeded beyond expectations.",
                        sampleFormal: "Despite a limited budget, the marketing event succeeded beyond expectations.",
                        ipa: "/dɪˈspaɪt ə ˈlɪmɪtɪd ˈbʌdʒɪt ðə ˈmɑːrkɪtɪŋ ɪˈvent səkˈsiːdɪd bɪˈjɒnd ˌekspekˈteɪʃnz/",
                        grammarHint: "Dùng 'Despite a limited budget,' + động từ 'succeeded' (quá khứ của 'succeed') + cụm đắt giá 'beyond expectations'.",
                        hints: [
                            {
                                "en": "limited budget",
                                "vi": "ngân sách hạn hẹp",
                                "hintForm": "limited budget",
                                "lemma": "limited budget",
                                "hintVi": "ngân sách hạn hẹp",
                                "lemmaVi": "ngân sách hạn hẹp"
                            },
                            {
                                "en": "marketing event",
                                "vi": "sự kiện tiếp thị",
                                "hintForm": "marketing event",
                                "lemma": "marketing event",
                                "hintVi": "sự kiện tiếp thị",
                                "lemmaVi": "sự kiện tiếp thị"
                            },
                            {
                                "en": "beyond expectations",
                                "vi": "vượt ngoài mong đợi",
                                "hintForm": "beyond expectations",
                                "lemma": "beyond expectations",
                                "hintVi": "vượt ngoài mong đợi",
                                "lemmaVi": "vượt ngoài mong đợi"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "In spite of a limited budget, the marketing event succeeded beyond expectations." }
                        ],
                        keywords: ["despite", "limited", "budget", "marketing", "event", "succeeded", "beyond", "expectations"],
                        aiExplanation: {
                            "context_summary": "Câu tổng kết dự án cực kỳ thuyết phục ở văn phòng hoặc khi khoe thành tích trong buổi phỏng vấn.",
                            "grammar_points": [
                                "Phân biệt họ từ 'success': 'succeed' (động từ = thành công), 'success' (danh từ), 'successful' (tính từ).",
                                "Cụm 'beyond expectations' luôn để 'expectations' ở dạng số nhiều."
                            ],
                            "native_alternatives": [
                                { "en": "Despite working with a tight budget, the marketing event exceeded all expectations.", "note_vi": "'exceed expectations' = vượt xa mọi kỳ vọng — cụm chuẩn kinh doanh." }
                            ],
                            "pro_tip": "Phát âm 'succeeded' nhấn âm 2 với âm /iː/ dài: /səkˈsiːdɪd/."
                        }
                    },
                    {
                        id: "st8_05_09",
                        context: "Tình huống 9/15 • Khen ngợi khả năng bắt nhịp nhanh của nhân sự mới",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "interview",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng 'Despite + V-ing' ('Despite having...') khi cả hai vế có cùng một chủ ngữ ('she').",
                        vi: "Mặc dù có ít kinh nghiệm, cô ấy đã thích nghi nhanh với vai trò mới.",
                        sampleCasual: "Despite having little experience, she adapted quickly to the new role.",
                        sampleFormal: "Despite having limited experience, she adapted quickly to the new role.",
                        ipa: "/dɪˈspaɪt ˈhævɪŋ ˈlɪtl ɪkˈspɪriəns ʃiː əˈdæptɪd ˈkwɪkli tə ðə nuː roʊl/",
                        grammarHint: "Sau giới từ 'Despite' động từ phải thêm '-ing' ('Despite having little experience,') + 'adapted quickly to the new role'.",
                        hints: [
                            {
                                "en": "little experience",
                                "vi": "ít kinh nghiệm",
                                "hintForm": "little experience",
                                "lemma": "little experience",
                                "hintVi": "ít kinh nghiệm",
                                "lemmaVi": "ít kinh nghiệm"
                            },
                            {
                                "en": "adapted quickly",
                                "vi": "thích nghi nhanh",
                                "hintForm": "adapted quickly",
                                "lemma": "adapted quickly",
                                "hintVi": "thích nghi nhanh",
                                "lemmaVi": "thích nghi nhanh"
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
                            { label: "Tự nhiên khác", en: "Although she had little experience, she adapted quickly to the new role." }
                        ],
                        keywords: ["despite", "having", "little", "experience", "adapted", "quickly", "new", "role"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu B1 cực kỳ gọn đẹp khi biến mệnh đề cùng chủ ngữ thành 'Despite + V-ing'.",
                            "grammar_points": [
                                "'experience' không đếm được nên 'ít kinh nghiệm' dùng 'little experience' (không dùng 'few experience').",
                                "Động từ 'adapt' đi với giới từ 'to': 'adapted quickly to the new role'."
                            ],
                            "native_alternatives": [
                                { "en": "Despite being new to the field, she got up to speed remarkably fast.", "note_vi": "'get up to speed' = nhanh chóng nắm bắt bắt kịp công việc." }
                            ],
                            "pro_tip": "Phát âm 'adapted' nhấn âm 2 và đọc rõ đuôi /ɪd/: /əˈdæptɪd/."
                        }
                    },
                    {
                        id: "st8_05_10",
                        context: "Tình huống 10/15 • Kể lý do phải hủy kế hoạch leo núi cuối tuần",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "A2",
                        topic: "travel",
                        tense: "past",
                        form: "negative",
                        explanation: "Dùng 'because of + cụm danh từ' (thay vì 'because + S + V') để nêu nguyên nhân ngắn gọn.",
                        vi: "Chúng mình đã không thể đi leo núi vì cơn giông bất ngờ.",
                        sampleCasual: "We couldn't go hiking because of the sudden thunderstorm.",
                        sampleFormal: "We could not go hiking because of the sudden thunderstorm.",
                        ipa: "/wiː ˈkʊdnt ɡoʊ ˈhaɪkɪŋ bɪˈkɒz əv ðə ˈsʌdn ˈθʌndərstɔːrm/",
                        grammarHint: "Vì phía sau chỉ là cụm danh từ ('the sudden thunderstorm') chứ không có động từ nên BẮT BUỘC dùng 'because of'.",
                        hints: [
                            {
                                "en": "go hiking",
                                "vi": "đi leo núi, đi bộ đường dài",
                                "hintForm": "go hiking",
                                "lemma": "go hiking",
                                "hintVi": "đi leo núi, đi bộ đường dài",
                                "lemmaVi": "đi leo núi, đi bộ đường dài"
                            },
                            {
                                "en": "sudden thunderstorm",
                                "vi": "cơn giông bất ngờ",
                                "hintForm": "sudden thunderstorm",
                                "lemma": "sudden thunderstorm",
                                "hintVi": "cơn giông bất ngờ",
                                "lemmaVi": "cơn giông bất ngờ"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "We couldn't go hiking due to the sudden thunderstorm." }
                        ],
                        keywords: ["couldn't", "hiking", "because", "of", "sudden", "thunderstorm"],
                        aiExplanation: {
                            "context_summary": "Câu ví dụ rõ ràng giúp phân biệt dứt điểm 'because' (đi với S + V) và 'because of' (đi với cụm danh từ).",
                            "grammar_points": [
                                "So sánh ngay: 'because it stormed suddenly' (có chủ ngữ + động từ) ↔ 'because of the sudden thunderstorm' (chỉ là cụm danh từ).",
                                "'go hiking' dùng cho hoạt động đi bộ leo núi, băng rừng dã ngoại."
                            ],
                            "native_alternatives": [
                                { "en": "We had to call off our hike because of the sudden thunderstorm.", "note_vi": "'call off' = hủy bỏ một sự kiện hay kế hoạch đã định." }
                            ],
                            "pro_tip": "Phát âm 'sudden' nhấn âm 1 gọn 2 âm tiết: /ˈsʌdn/."
                        }
                    },
                    {
                        id: "st8_05_11",
                        context: "Tình huống 11/15 • Thông báo lý do dời lịch ra mắt sản phẩm tại công ty",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "office",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Kết hợp câu bị động Quá khứ đơn ('was delayed') với 'because of + cụm danh từ' để báo cáo nguyên nhân sự cố.",
                        vi: "Buổi ra mắt sản phẩm đã bị hoãn lại do các vấn đề chuỗi cung ứng.",
                        sampleCasual: "The product launch was delayed because of supply chain issues.",
                        sampleFormal: "The product launch was delayed due to supply chain issues.",
                        ipa: "/ðə ˈprɒdʌkt lɔːntʃ wəz dɪˈleɪd bɪˈkɒz əv səˈplaɪ tʃeɪn ˈɪʃuːz/",
                        grammarHint: "Ôn lại bị động Trạm 8.4 'was delayed' + 'because of supply chain issues' (cụm danh từ nguyên nhân).",
                        hints: [
                            {
                                "en": "product launch",
                                "vi": "buổi ra mắt sản phẩm",
                                "hintForm": "product launch",
                                "lemma": "product launch",
                                "hintVi": "buổi ra mắt sản phẩm",
                                "lemmaVi": "buổi ra mắt sản phẩm"
                            },
                            {
                                "en": "delayed",
                                "vi": "bị hoãn lại",
                                "hintForm": "delayed",
                                "lemma": "delay",
                                "hintVi": "bị hoãn lại",
                                "lemmaVi": "trì hoãn, chậm trễ"
                            },
                            {
                                "en": "supply chain issues",
                                "vi": "các vấn đề chuỗi cung ứng",
                                "hintForm": "supply chain issues",
                                "lemma": "supply chain issues",
                                "hintVi": "các vấn đề chuỗi cung ứng",
                                "lemmaVi": "các vấn đề chuỗi cung ứng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "The product launch was delayed due to supply chain issues." }
                        ],
                        keywords: ["product", "launch", "was", "delayed", "because", "supply", "chain", "issues"],
                        aiExplanation: {
                            "context_summary": "Câu thông báo kinh doanh rất thực tế và chuẩn mực khi giải thích lý do lùi lịch ra mắt sản phẩm.",
                            "grammar_points": [
                                "Trong email hoặc báo cáo trang trọng, bạn có thể thay 'because of' bằng 'due to' với cấu trúc y hệt ('due to supply chain issues').",
                                "'supply chain' (chuỗi cung ứng) là cụm thuật ngữ kinh doanh rất phổ biến trên báo chí và công việc."
                            ],
                            "native_alternatives": [
                                { "en": "The product launch was pushed back because of supply chain disruptions.", "note_vi": "'disruptions' = sự gián đoạn, nghe rất chuyên nghiệp." }
                            ],
                            "pro_tip": "Phát âm 'supply' nhấn âm 2: /səˈplaɪ/."
                        }
                    },
                    {
                        id: "st8_05_12",
                        context: "Tình huống 12/15 • Giải thích lý do một tiệm bánh luôn đông khách",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "A2",
                        topic: "food_shop",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'because of' theo nghĩa tích cực ('nhờ có...') kèm hai cụm danh từ nối bằng 'and'.",
                        vi: "Tiệm bánh này luôn đông khách nhờ đội ngũ nhân viên thân thiện và bánh mì tươi.",
                        sampleCasual: "This bakery stays popular because of its friendly staff and fresh bread.",
                        sampleFormal: "This bakery remains popular because of its friendly staff and fresh bread.",
                        ipa: "/ðɪs ˈbeɪkəri steɪz ˈpɒpjələr bɪˈkɒz əv ɪts ˈfrendli stæf ənd freʃ bred/",
                        grammarHint: "Dùng 'stays popular' (duy trì sức hút) + 'because of its friendly staff and fresh bread' (tính từ sở hữu của vật số ít là 'its', không có dấu nháy).",
                        hints: [
                            {
                                "en": "popular",
                                "vi": "được ưa chuộng, đông khách",
                                "hintForm": "popular",
                                "lemma": "popular",
                                "hintVi": "được ưa chuộng, đông khách",
                                "lemmaVi": "được ưa chuộng, đông khách"
                            },
                            {
                                "en": "friendly staff",
                                "vi": "đội ngũ nhân viên thân thiện",
                                "hintForm": "friendly staff",
                                "lemma": "friendly staff",
                                "hintVi": "đội ngũ nhân viên thân thiện",
                                "lemmaVi": "đội ngũ nhân viên thân thiện"
                            },
                            {
                                "en": "fresh bread",
                                "vi": "bánh mì tươi",
                                "hintForm": "fresh bread",
                                "lemma": "fresh bread",
                                "hintVi": "bánh mì tươi",
                                "lemmaVi": "bánh mì tươi"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "This bakery stays popular thanks to its friendly staff and fresh bread." }
                        ],
                        keywords: ["bakery", "stays", "popular", "because", "friendly", "staff", "fresh", "bread"],
                        aiExplanation: {
                            "context_summary": "Câu nhận xét tự nhiên cho thấy 'because of' dùng được cho cả nguyên nhân tích cực lẫn tiêu cực.",
                            "grammar_points": [
                                "Phân biệt chính tả hay nhầm: 'its' (không có dấu nháy = của nó) ≠ 'it's' (có dấu nháy = 'it is / it has').",
                                "Với nguyên nhân tích cực ('nhờ có...'), có thể thay 'because of' bằng 'thanks to' nghe càng ấm áp."
                            ],
                            "native_alternatives": [
                                { "en": "This bakery keeps a loyal crowd thanks to its friendly staff and fresh bread.", "note_vi": "'a loyal crowd' = lượng khách ruột trung thành." }
                            ],
                            "pro_tip": "'staff' và 'bread' đều không thêm '-s' trong cụm này."
                        }
                    },
                    {
                        id: "st8_05_13",
                        context: "Tình huống 13/15 • Chia sẻ bí quyết quản lý thời gian hiệu quả hằng ngày",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "daily",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'so that + S + can + V' để giải thích mục đích rõ ràng của một thói quen làm việc tốt.",
                        vi: "Mình ghi ra các việc ưu tiên hằng ngày để có thể giữ sự tập trung.",
                        sampleCasual: "I write down my daily priorities so that I can stay focused.",
                        sampleFormal: "I write down my daily priorities so that I can stay focused.",
                        ipa: "/aɪ raɪt daʊn maɪ ˈdeɪli praɪˈɒrətiz soʊ ðæt aɪ kæn steɪ ˈfoʊkəst/",
                        grammarHint: "Dùng 'write down my daily priorities' + mệnh đề mục đích 'so that I can stay focused' (không cần dấu phẩy trước 'so that').",
                        hints: [
                            {
                                "en": "write down",
                                "vi": "ghi chép lại",
                                "hintForm": "write down",
                                "lemma": "write down",
                                "hintVi": "ghi chép lại",
                                "lemmaVi": "ghi chép lại"
                            },
                            {
                                "en": "daily priorities",
                                "vi": "các việc ưu tiên hằng ngày",
                                "hintForm": "daily priorities",
                                "lemma": "daily priorities",
                                "hintVi": "các việc ưu tiên hằng ngày",
                                "lemmaVi": "các việc ưu tiên hằng ngày"
                            },
                            {
                                "en": "stay focused",
                                "vi": "giữ sự tập trung",
                                "hintForm": "stay focused",
                                "lemma": "stay focused",
                                "hintVi": "giữ sự tập trung",
                                "lemmaVi": "giữ sự tập trung"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I write down my daily priorities so I can stay focused." }
                        ],
                        keywords: ["write", "down", "daily", "priorities", "so", "that", "stay", "focused"],
                        aiExplanation: {
                            "context_summary": "Câu chia sẻ phương pháp làm việc cực kỳ ghi điểm khi trò chuyện với đồng nghiệp hoặc trả lời câu hỏi phỏng vấn về quản lý thời gian.",
                            "grammar_points": [
                                "Phân biệt: 'so' đứng sau dấu phẩy chỉ KẾT QUẢ ('It was late, so I left'); còn 'so that' (không dấu phẩy) chỉ MỤC ĐÍCH ('để mà...').",
                                "Trong văn nói thân mật, đôi khi người bản xứ lược 'that' nói gọn '... so I can stay focused'."
                            ],
                            "native_alternatives": [
                                { "en": "I jot down my top priorities each morning so that I can stay on track.", "note_vi": "'jot down' = ghi chú nhanh; 'stay on track' = bám sát kế hoạch." }
                            ],
                            "pro_tip": "Phát âm 'priorities' nhấn âm 2: /praɪˈɒrətiz/."
                        }
                    },
                    {
                        id: "st8_05_14",
                        context: "Tình huống 14/15 • Nhờ đồng nghiệp gửi trước tài liệu họp cho cả nhóm",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "office",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'so that + [chủ ngữ khác] + can + V' — trường hợp bắt buộc dùng 'so that' vì hai vế khác chủ ngữ ('you' và 'everyone').",
                        vi: "Bạn vui lòng chia sẻ bộ trang chiếu sớm để mọi người có thể chuẩn bị câu hỏi.",
                        sampleCasual: "Please share the slides early so that everyone can prepare questions.",
                        sampleFormal: "Please share the slides in advance so that everyone can prepare questions.",
                        ipa: "/pliːz ʃer ðə slaɪdz ˈɜːrli soʊ ðæt ˈevriwʌn kæn prɪˈper ˈkwestʃənz/",
                        grammarHint: "Vì hành động mục đích thuộc về người khác ('everyone'), dùng 'so that everyone can prepare questions' (không dùng 'to prepare').",
                        hints: [
                            {
                                "en": "slides",
                                "vi": "các trang chiếu, slide",
                                "hintForm": "slides",
                                "lemma": "slide",
                                "hintVi": "các trang chiếu, slide",
                                "lemmaVi": "trượt, lướt"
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
                                "en": "prepare questions",
                                "vi": "chuẩn bị câu hỏi",
                                "hintForm": "prepare questions",
                                "lemma": "prepare questions",
                                "hintVi": "chuẩn bị câu hỏi",
                                "lemmaVi": "chuẩn bị câu hỏi"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Please share the slides ahead of time so that everyone can prepare questions." }
                        ],
                        keywords: ["please", "share", "slides", "early", "so", "that", "everyone", "prepare", "questions"],
                        aiExplanation: {
                            "context_summary": "Câu nhắn tin chuẩn mực ở môi trường văn phòng giúp các cuộc họp diễn ra chất lượng và tiết kiệm thời gian.",
                            "grammar_points": [
                                "Khi hai vế KHÁC chủ ngữ (vế 1: bạn chia sẻ; vế 2: mọi người chuẩn bị), ta bắt buộc dùng 'so that + S + can + V' thay vì 'to + V'.",
                                "Cụm 'share the slides' ngắn gọn và đúng từ vựng thực tế công sở cho tệp bài thuyết trình."
                            ],
                            "native_alternatives": [
                                { "en": "Could you send out the slide deck early so everyone has time to prepare questions?", "note_vi": "'slide deck' = trọn bộ file slide thuyết trình, rất phổ biến ở công ty quốc tế." }
                            ],
                            "pro_tip": "Phát âm 'prepare' nhấn âm 2: /prɪˈper/."
                        }
                    },
                    {
                        id: "st8_05_15",
                        context: "Tình huống 15/15 • Bàn giờ khởi hành để tránh tắc đường sáng sớm",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "question",
                        explanation: "Kết hợp câu hỏi gợi ý 'Should we + V...?' với mệnh đề mục đích 'so that we can + V?'.",
                        vi: "Chúng mình có nên xuất phát trước bảy giờ để tránh giờ cao điểm không?",
                        sampleCasual: "Should we leave before seven so that we can avoid rush hour?",
                        sampleFormal: "Should we depart before seven so that we can avoid rush hour?",
                        ipa: "/ʃʊd wiː liːv bɪˈfɔːr ˈsevn soʊ ðæt wiː kæn əˈvɔɪd rʌʃ ˈaʊər/",
                        grammarHint: "Đảo 'Should we leave before seven' + vế mục đích 'so that we can avoid rush hour?' (không cần mạo từ 'the' trước 'rush hour').",
                        hints: [
                            {
                                "en": "leave",
                                "vi": "xuất phát, rời đi",
                                "hintForm": "leave",
                                "lemma": "leave",
                                "hintVi": "xuất phát, rời đi",
                                "lemmaVi": "xuất phát, rời đi"
                            },
                            {
                                "en": "avoid",
                                "vi": "tránh",
                                "hintForm": "avoid",
                                "lemma": "avoid",
                                "hintVi": "tránh",
                                "lemmaVi": "tránh"
                            },
                            {
                                "en": "rush hour",
                                "vi": "giờ cao điểm",
                                "hintForm": "rush hour",
                                "lemma": "rush hour",
                                "hintVi": "giờ cao điểm",
                                "lemmaVi": "giờ cao điểm"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Should we leave before seven so that we avoid rush hour?" }
                        ],
                        keywords: ["should", "leave", "before", "seven", "so", "that", "avoid", "rush", "hour"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi bàn bạc cực kỳ thực tế trước mỗi chuyến đi đường dài hoặc ra sân bay vào buổi sáng.",
                            "grammar_points": [
                                "'rush hour' (giờ cao điểm giao thông) thường đứng trực tiếp sau động từ mà không cần mạo từ 'the' ('avoid rush hour', 'during rush hour').",
                                "Động từ 'avoid' có thể đi thẳng với danh từ ('avoid rush hour') hoặc V-ing ('avoid getting stuck')."
                            ],
                            "native_alternatives": [
                                { "en": "Should we head out before seven so we can beat rush hour?", "note_vi": "'beat rush hour' = đi trước để vượt qua khung giờ tắc đường." }
                            ],
                            "pro_tip": "Phát âm 'avoid' nhấn âm 2: /əˈvɔɪd/."
                        }
                    }
                ]
            },
            // =========================================================================
            // TRẠM 6: CÂU HỎI GIÁN TIẾP LỊCH SỰ, TƯỜNG THUẬT & BÀY TỎ QUAN ĐIỂM (B1)
            // =========================================================================
            {
                id: "struct_indirect_questions_reported_speech_opinions",
                number: 48,
                stageId: "stage_8",
                stage: "Chặng 8: Lập luận, Câu điều kiện & Giao tiếp chuyên sâu",
                orderInStage: 6,
                level: "B1",
                topics: ["daily", "office", "food_shop", "travel", "interview"],
                title: "Câu hỏi gián tiếp lịch sự, Tường thuật & Bày tỏ quan điểm (Indirect Questions, Reported Speech & Opinions)",
                shortName: "Hỏi lịch sự, Tường thuật & Quan điểm B1",
                formula: "Could you tell me + Wh-/if/whether + S + V?  |  S + said/told + (that) + S + V (lùi thì)  |  In my opinion / From my point of view, ...",
                description: "Dùng câu hỏi gián tiếp để hỏi lịch sự với người lạ, đối tác và nhà tuyển dụng; dùng câu tường thuật để truyền đạt lại lời nói, lời khuyên; và bày tỏ quan điểm, đồng tình hoặc phản biện khéo léo ở trình độ B1.",
                tips: [
                    "Quy tắc vàng của Câu hỏi gián tiếp: sau cụm mở đầu lịch sự ('Could you tell me...', 'Do you know...', 'I was wondering...'), vế hỏi giữ nguyên TRẬT TỰ CÂU KHẲNG ĐỊNH (S + V) — nói '...where the station is?', KHÔNG nói '...where is the station?'.",
                    "Trong Câu tường thuật, phân biệt ngay: 'said (that) + mệnh đề' (không cần tân ngữ người), còn 'told + [ai đó] + (that)' BẮT BUỘC có người nghe ('She told me that...'). Khi động từ tường thuật ở quá khứ, lùi một thì: will → would, am/is → was, don't → didn't, have → had.",
                    "Khi không đồng ý với ai trong công việc hay thảo luận, hãy ghi nhận ý đối phương trước bằng 'I see your point, but...' để giữ thái độ chuyên nghiệp và lịch sự."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st8_06_01",
                        context: "Tình huống 1/15 • Hỏi đường lịch sự với người đi đường khi du lịch",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "travel",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng câu hỏi gián tiếp 'Could you tell me where + S + is?' (không đảo 'is' lên trước chủ ngữ).",
                        vi: "Bạn có thể cho mình biết ga tàu điện ngầm gần nhất ở đâu không?",
                        sampleCasual: "Could you tell me where the nearest subway station is?",
                        sampleFormal: "Could you please tell me where the nearest subway station is?",
                        ipa: "/kʊd juː tel miː wer ðə ˈnɪrɪst ˈsʌbweɪ ˈsteɪʃn ɪz/",
                        grammarHint: "Sau 'Could you tell me where', giữ trật tự khẳng định 'the nearest subway station is?' (KHÔNG viết 'where is the nearest subway station?').",
                        hints: [
                            {
                                "en": "nearest",
                                "vi": "gần nhất",
                                "hintForm": "nearest",
                                "lemma": "nearest",
                                "hintVi": "gần nhất",
                                "lemmaVi": "gần nhất"
                            },
                            {
                                "en": "subway station",
                                "vi": "ga tàu điện ngầm",
                                "hintForm": "subway station",
                                "lemma": "subway station",
                                "hintVi": "ga tàu điện ngầm",
                                "lemmaVi": "ga tàu điện ngầm"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Could you tell me where the closest subway station is?" }
                        ],
                        keywords: ["could", "tell", "where", "nearest", "subway", "station"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi đường lịch sự chuẩn mực nhất khi đi du lịch nước ngoài, mềm mại hơn nhiều so với hỏi thẳng 'Where is...?'",
                            "grammar_points": [
                                "Vì đầu câu đã đảo ngữ ('Could you tell me...'), vế sau tuyệt đối không đảo ngữ lần nữa: đặt 'is' ở cuối câu ('...where the nearest subway station is?').",
                                "Đặt dấu hỏi chấm '?' ở cuối câu vì vế mở đầu 'Could you tell me...' là câu hỏi."
                            ],
                            "native_alternatives": [
                                { "en": "Excuse me, could you point me toward the nearest subway station?", "note_vi": "'point someone toward' = chỉ giúp hướng đi tới đâu." }
                            ],
                            "pro_tip": "Ở Mỹ dùng 'subway', còn ở Anh dùng 'underground / tube' và ở nhiều nước châu Á dùng 'metro'."
                        }
                    },
                    {
                        id: "st8_06_02",
                        context: "Tình huống 2/15 • Hỏi giờ đóng cửa chợ đêm với nhân viên địa phương",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "food_shop",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'Do you know what time + S + V-s?' (bỏ trợ động từ 'does' và chia '-s' trực tiếp cho động từ).",
                        vi: "Bạn có biết chợ đêm đóng cửa lúc mấy giờ không?",
                        sampleCasual: "Do you know what time the night market closes?",
                        sampleFormal: "Do you know what time the night market closes?",
                        ipa: "/duː juː noʊ wɒt taɪm ðə naɪt ˈmɑːrkɪt ˈkloʊzɪz/",
                        grammarHint: "Bỏ 'does' trong vế sau và chia '-es' cho chủ ngữ số ít: 'what time the night market closes?' (KHÔNG viết 'what time does the night market close?').",
                        hints: [
                            {
                                "en": "night market",
                                "vi": "chợ đêm",
                                "hintForm": "night market",
                                "lemma": "night market",
                                "hintVi": "chợ đêm",
                                "lemmaVi": "chợ đêm"
                            },
                            {
                                "en": "closes",
                                "vi": "đóng cửa",
                                "hintForm": "closes",
                                "lemma": "close",
                                "hintVi": "đóng cửa",
                                "lemmaVi": "đóng, khép"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Could you tell me what time the night market closes?" }
                        ],
                        keywords: ["know", "what", "time", "night", "market", "closes"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi siêu hữu ích khi đi mua sắm, ăn uống buổi tối tại điểm du lịch.",
                            "grammar_points": [
                                "Câu hỏi trực tiếp là 'What time does the night market close?', khi chuyển sang gián tiếp sau 'Do you know' thì bỏ 'does' và chia 'closes' như câu khẳng định.",
                                "Phát âm 'closes' có 2 âm tiết rõ đuôi /ɪz/: /ˈkloʊzɪz/."
                            ],
                            "native_alternatives": [
                                { "en": "Do you know how late the night market stays open?", "note_vi": "'stay open' = mở cửa tới mấy giờ muộn, rất tự nhiên." }
                            ],
                            "pro_tip": "Luôn kiểm tra lại sau 'Do you know / Could you tell me': KHÔNG còn 'do / does / did' ở vế sau!"
                        }
                    },
                    {
                        id: "st8_06_03",
                        context: "Tình huống 3/15 • Nhờ đồng nghiệp xem giúp hợp đồng một cách cực kỳ lịch sự",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "office",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng mẫu mở lời chuyên nghiệp nhất nơi công sở 'I was wondering if you could + V' (kết thúc bằng dấu chấm).",
                        vi: "Mình đang tự hỏi liệu hôm nay bạn có thể xem qua bản hợp đồng này không.",
                        sampleCasual: "I was wondering if you could review this contract today.",
                        sampleFormal: "I was wondering if you could review this contract today.",
                        ipa: "/aɪ wəz ˈwʌndərɪŋ ɪf juː kʊd rɪˈvjuː ðɪs ˈkɒntrækt təˈdeɪ/",
                        grammarHint: "Dùng cụm lịch sự 'I was wondering if you could' + 'review this contract today.' (câu trần thuật dùng dấu chấm, không dùng dấu hỏi).",
                        hints: [
                            {
                                "en": "review",
                                "vi": "xem qua, rà soát",
                                "hintForm": "review",
                                "lemma": "review",
                                "hintVi": "xem qua, rà soát",
                                "lemmaVi": "xem qua, rà soát"
                            },
                            {
                                "en": "contract",
                                "vi": "bản hợp đồng",
                                "hintForm": "contract",
                                "lemma": "contract",
                                "hintVi": "bản hợp đồng",
                                "lemmaVi": "bản hợp đồng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I was wondering if you could look over this contract today." }
                        ],
                        keywords: ["wondering", "if", "could", "review", "contract", "today"],
                        aiExplanation: {
                            "context_summary": "Cấu trúc nhờ vả lịch sự đỉnh cao ở môi trường doanh nghiệp quốc tế — dùng cực hay khi viết email hoặc nhắn tin cho sếp, đồng nghiệp.",
                            "grammar_points": [
                                "Dù dùng quá khứ tiếp diễn 'I was wondering' và 'could', câu này nói về hiện tại — lùi thì giúp lời nhờ nghe mềm mại, không gây áp lực.",
                                "Vì vế đầu 'I was wondering...' là câu khẳng định, cuối câu đặt dấu chấm '.'."
                            ],
                            "native_alternatives": [
                                { "en": "I was wondering if you might have time to review this contract today.", "note_vi": "Thêm 'might have time' càng thêm phần tinh tế." }
                            ],
                            "pro_tip": "Danh từ 'contract' (hợp đồng) nhấn âm 1: /ˈkɒntrækt/."
                        }
                    },
                    {
                        id: "st8_06_04",
                        context: "Tình huống 4/15 • Đặt câu hỏi ngược lại nhà tuyển dụng cuối buổi phỏng vấn",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "interview",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'Could you let me know whether + S + V-s?' để chuyển câu hỏi Yes/No thành câu hỏi gián tiếp trang trọng.",
                        vi: "Bạn có thể cho mình biết liệu vị trí này có cho phép làm việc từ xa không?",
                        sampleCasual: "Could you let me know whether this position offers remote work?",
                        sampleFormal: "Could you let me know whether this position offers remote work?",
                        ipa: "/kʊd juː let miː noʊ ˈweðər ðɪs pəˈzɪʃn ˈɒfərz rɪˈmoʊt wɜːrk/",
                        grammarHint: "Với câu hỏi Yes/No gián tiếp, dùng 'whether' (hoặc 'if') + trật tự khẳng định 'this position offers remote work?'.",
                        hints: [
                            {
                                "en": "position",
                                "vi": "vị trí công việc",
                                "hintForm": "position",
                                "lemma": "position",
                                "hintVi": "vị trí công việc",
                                "lemmaVi": "vị trí công việc"
                            },
                            {
                                "en": "offers",
                                "vi": "cung cấp, có chế độ",
                                "hintForm": "offers",
                                "lemma": "offer",
                                "hintVi": "cung cấp, có chế độ",
                                "lemmaVi": "đề nghị, cung cấp, chào hàng"
                            },
                            {
                                "en": "remote work",
                                "vi": "làm việc từ xa",
                                "hintForm": "remote work",
                                "lemma": "remote work",
                                "hintVi": "làm việc từ xa",
                                "lemmaVi": "làm việc từ xa"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Could you let me know if this position offers remote work?" }
                        ],
                        keywords: ["could", "let", "know", "whether", "position", "offers", "remote", "work"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi cực kỳ chuyên nghiệp khi bạn muốn tìm hiểu chế độ làm việc linh hoạt trong buổi phỏng vấn.",
                            "grammar_points": [
                                "Khi biến câu hỏi Yes/No ('Does this position offer...?') thành gián tiếp, nối bằng 'whether' (trang trọng hơn) hoặc 'if', bỏ 'does' và chia 'offers'.",
                                "Cụm 'let someone know' = cho ai đó biết thông tin."
                            ],
                            "native_alternatives": [
                                { "en": "Could you tell me whether remote work is an option for this role?", "note_vi": "Cách hỏi rất tự nhiên, nhẹ nhàng trong phỏng vấn." }
                            ],
                            "pro_tip": "Phát âm 'whether' giống hệt 'weather' (thời tiết): /ˈweðər/."
                        }
                    },
                    {
                        id: "st8_06_05",
                        context: "Tình huống 5/15 • Hỏi thăm nhẹ nhàng về chi phí tập gym với người quen",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "daily",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng cụm mở đầu rất bản xứ 'Do you happen to know + how much + S + V-s?' để hỏi khi không chắc người kia có biết hay không.",
                        vi: "Bạn có tình cờ biết thẻ tập gym theo tháng giá bao nhiêu không?",
                        sampleCasual: "Do you happen to know how much a monthly gym membership costs?",
                        sampleFormal: "Do you happen to know how much a monthly gym membership costs?",
                        ipa: "/duː juː ˈhæpən tə noʊ haʊ mʌtʃ ə ˈmʌnθli dʒɪm ˈmembərʃɪp kɒsts/",
                        grammarHint: "Dùng 'Do you happen to know how much' + chủ ngữ số ít 'a monthly gym membership' + động từ chia '-s' 'costs?'.",
                        hints: [
                            {
                                "en": "monthly",
                                "vi": "hàng tháng",
                                "hintForm": "monthly",
                                "lemma": "monthly",
                                "hintVi": "hàng tháng",
                                "lemmaVi": "hàng tháng"
                            },
                            {
                                "en": "gym membership",
                                "vi": "thẻ hội viên phòng gym",
                                "hintForm": "gym membership",
                                "lemma": "gym membership",
                                "hintVi": "thẻ hội viên phòng gym",
                                "lemmaVi": "thẻ hội viên phòng gym"
                            },
                            {
                                "en": "costs",
                                "vi": "có giá",
                                "hintForm": "costs",
                                "lemma": "cost",
                                "hintVi": "có giá",
                                "lemmaVi": "có giá là, tốn"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Do you know how much a monthly gym membership costs?" }
                        ],
                        keywords: ["happen", "know", "how", "much", "monthly", "gym", "membership", "costs"],
                        aiExplanation: {
                            "context_summary": "Cụm 'Do you happen to know...?' là dấu ấn giao tiếp tự nhiên của người bản xứ, giúp người nghe không thấy ngại nếu họ không biết câu trả lời.",
                            "grammar_points": [
                                "Chủ ngữ 'a monthly gym membership' ở số ít nên bỏ 'does' và chia thẳng 'costs' ở cuối câu.",
                                "'happen to + V' = tình cờ biết/có điều gì."
                            ],
                            "native_alternatives": [
                                { "en": "By any chance, do you know how much a monthly gym membership runs?", "note_vi": "'By any chance' = tình cờ, ngẫu nhiên; 'run' ở văn nói Mỹ mang nghĩa 'có giá'." }
                            ],
                            "pro_tip": "Phát âm rõ âm cuối /sts/ của 'costs': /kɒsts/."
                        }
                    },
                    {
                        id: "st8_06_06",
                        context: "Tình huống 6/15 • Truyền đạt lại thông báo chính sách mới ở công ty",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "office",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng câu tường thuật 'said that + S + would + V' (lùi 'will' thành 'would' sau động từ quá khứ 'said').",
                        vi: "Người quản lý nói rằng chính sách mới sẽ bắt đầu vào tháng tới.",
                        sampleCasual: "The manager said that the new policy would start next month.",
                        sampleFormal: "The manager stated that the new policy would take effect next month.",
                        ipa: "/ðə ˈmænɪdʒər sed ðæt ðə nuː ˈpɒləsi wʊd stɑːrt nekst mʌnθ/",
                        grammarHint: "Sau 'The manager said that', lùi 'will start' thành 'would start' + 'next month'.",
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
                                "en": "new policy",
                                "vi": "chính sách mới",
                                "hintForm": "new policy",
                                "lemma": "new policy",
                                "hintVi": "chính sách mới",
                                "lemmaVi": "chính sách mới"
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
                            { label: "Tự nhiên khác", en: "The manager said the new policy would start next month." }
                        ],
                        keywords: ["manager", "said", "that", "new", "policy", "would", "start", "next", "month"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu tường thuật cốt lõi nơi công sở khi bạn truyền đạt lại nội dung cuộc họp cho đồng nghiệp vắng mặt.",
                            "grammar_points": [
                                "Lời nói gốc: 'The new policy will start next month.' → Khi tường thuật sau 'said', lùi 'will' thành 'would'.",
                                "Từ 'that' sau 'said' có thể giữ cho rõ mạch hoặc lược bỏ trong văn nói nhanh."
                            ],
                            "native_alternatives": [
                                { "en": "The manager mentioned that the new policy would kick in next month.", "note_vi": "'kick in' = bắt đầu có hiệu lực, rất hay trong văn nói công sở." }
                            ],
                            "pro_tip": "Phát âm quá khứ 'said' là /sed/ (nguyên âm /e/ ngắn, KHÔNG đọc 'sây-đờ')."
                        }
                    },
                    {
                        id: "st8_06_07",
                        context: "Tình huống 7/15 • Kể lại kế hoạch du lịch mà một người bạn vừa chia sẻ",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "A2",
                        topic: "daily",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng 'told me that' (nhớ có tân ngữ 'me') và lùi thì Hiện tại tiếp diễn ('am planning') thành Quá khứ tiếp diễn ('was planning').",
                        vi: "Cô ấy nói với mình rằng cô ấy đang lên kế hoạch cho một chuyến đi ngắn đến Huế.",
                        sampleCasual: "She told me that she was planning a short trip to Hue.",
                        sampleFormal: "She told me that she was planning a short trip to Hue.",
                        ipa: "/ʃiː toʊld miː ðæt ʃiː wəz ˈplænɪŋ ə ʃɔːrt trɪp tə hweɪ/",
                        grammarHint: "Dùng 'She told me that' (KHÔNG viết 'said me' hay 'told to me') + lùi 'is planning' thành 'was planning a short trip to Hue'.",
                        hints: [
                            {
                                "en": "planning",
                                "vi": "đang lên kế hoạch",
                                "hintForm": "planning",
                                "lemma": "planning",
                                "hintVi": "đang lên kế hoạch",
                                "lemmaVi": "đang lên kế hoạch"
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
                            { label: "Tự nhiên khác", en: "She told me she was planning a short trip to Hue." }
                        ],
                        keywords: ["told", "that", "was", "planning", "short", "trip", "hue"],
                        aiExplanation: {
                            "context_summary": "Câu kể lại chuyện bạn bè rất đời thường, giúp ghi nhớ chắc cặp 'said' vs. 'told me'.",
                            "grammar_points": [
                                "Quy tắc phân biệt không bao giờ nhầm: 'said (to me) that...' ↔ 'told me that...' (sau 'told' nối thẳng người nghe, KHÔNG có 'to').",
                                "Lời nói gốc: 'I'm planning a short trip to Hue.' → Đổi đại từ 'I' thành 'she' và lùi 'am' thành 'was'."
                            ],
                            "native_alternatives": [
                                { "en": "She let me know she was planning a quick getaway to Hue.", "note_vi": "'quick getaway' = chuyến đi xả hơi ngắn ngày." }
                            ],
                            "pro_tip": "Phát âm 'told' rõ âm cuối /ld/: /toʊld/."
                        }
                    },
                    {
                        id: "st8_06_08",
                        context: "Tình huống 8/15 • Kể lại thông tin thanh toán khi đi ăn nhà hàng",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "food_shop",
                        tense: "past",
                        form: "negative",
                        explanation: "Tường thuật câu phủ định: lùi 'don't accept' thành 'didn't accept' sau 'The waiter told us that...'.",
                        vi: "Người phục vụ nói với chúng mình rằng họ không chấp nhận thẻ tín dụng nước ngoài.",
                        sampleCasual: "The waiter told us that they didn't accept foreign credit cards.",
                        sampleFormal: "The waiter informed us that they did not accept foreign credit cards.",
                        ipa: "/ðə ˈweɪtər toʊld ʌs ðæt ðeɪ ˈdɪdnt əkˈsept ˈfɒrən ˈkredɪt kɑːrdz/",
                        grammarHint: "Dùng 'told us that' + lùi phủ định 'don't accept' thành 'they didn't accept foreign credit cards'.",
                        hints: [
                            {
                                "en": "waiter",
                                "vi": "người phục vụ",
                                "hintForm": "waiter",
                                "lemma": "waiter",
                                "hintVi": "người phục vụ",
                                "lemmaVi": "người phục vụ"
                            },
                            {
                                "en": "accept",
                                "vi": "chấp nhận",
                                "hintForm": "accept",
                                "lemma": "accept",
                                "hintVi": "chấp nhận",
                                "lemmaVi": "chấp nhận"
                            },
                            {
                                "en": "foreign credit cards",
                                "vi": "thẻ tín dụng nước ngoài",
                                "hintForm": "foreign credit cards",
                                "lemma": "foreign credit cards",
                                "hintVi": "thẻ tín dụng nước ngoài",
                                "lemmaVi": "thẻ tín dụng nước ngoài"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "The waiter told us they didn't accept foreign credit cards." }
                        ],
                        keywords: ["waiter", "told", "that", "didn't", "accept", "foreign", "credit", "cards"],
                        aiExplanation: {
                            "context_summary": "Tình huống du lịch ẩm thực rất hay gặp khi kể lại lý do phải trả bằng tiền mặt tại quán.",
                            "grammar_points": [
                                "Lời gốc: 'We don't accept foreign credit cards.' → Tường thuật: đổi 'We' thành 'they', lùi 'don't' thành 'didn't'.",
                                "Sau 'didn't', động từ 'accept' giữ ở dạng nguyên mẫu."
                            ],
                            "native_alternatives": [
                                { "en": "The server told us they didn't take foreign credit cards.", "note_vi": "Ở Mỹ, 'server' (trung tính giới) rất phổ biến thay cho 'waiter/waitress'." }
                            ],
                            "pro_tip": "Chữ 'g' trong 'foreign' hoàn toàn CÂM — đọc nhấn âm 1 là /ˈfɒrən/."
                        }
                    },
                    {
                        id: "st8_06_09",
                        context: "Tình huống 9/15 • Tường thuật lại lời khuyên hữu ích của hướng dẫn viên",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "travel",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Dùng cấu trúc tường thuật lời khuyên/yêu cầu cực gọn: 'advised / told / asked + [người] + to + V'.",
                        vi: "Hướng dẫn viên khuyên chúng mình nên mang giày đi bộ thoải mái.",
                        sampleCasual: "The tour guide advised us to bring comfortable walking shoes.",
                        sampleFormal: "The tour guide advised us to bring comfortable walking shoes.",
                        ipa: "/ðə tʊr ɡaɪd ədˈvaɪzd ʌs tə brɪŋ ˈkʌmftəbl ˈwɔːkɪŋ ʃuːz/",
                        grammarHint: "Cấu trúc tường thuật lời khuyên: 'advised + [người] + to + V' ('advised us to bring') + 'comfortable walking shoes'.",
                        hints: [
                            {
                                "en": "tour guide",
                                "vi": "hướng dẫn viên du lịch",
                                "hintForm": "tour guide",
                                "lemma": "tour guide",
                                "hintVi": "hướng dẫn viên du lịch",
                                "lemmaVi": "hướng dẫn viên du lịch"
                            },
                            {
                                "en": "advised",
                                "vi": "đã khuyên",
                                "hintForm": "advised",
                                "lemma": "advise",
                                "hintVi": "đã khuyên",
                                "lemmaVi": "khuyên, khuyên bảo, tư vấn"
                            },
                            {
                                "en": "comfortable walking shoes",
                                "vi": "giày đi bộ thoải mái",
                                "hintForm": "comfortable walking shoes",
                                "lemma": "comfortable walking shoes",
                                "hintVi": "giày đi bộ thoải mái",
                                "lemmaVi": "giày đi bộ thoải mái"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "The tour guide recommended that we bring comfortable walking shoes." }
                        ],
                        keywords: ["tour", "guide", "advised", "bring", "comfortable", "walking", "shoes"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu ngắn gọn giúp bạn tường thuật lời khuyên, lời dặn dò mà không cần viết mệnh đề 'that' dài dòng.",
                            "grammar_points": [
                                "Phân biệt chính tả & phát âm: 'advise' (động từ, âm /z/ — quá khứ 'advised' /ədˈvaɪzd/) ≠ 'advice' (danh từ không đếm được, âm /s/ /ədˈvaɪs/).",
                                "Nhóm động từ tường thuật theo khung '+ [người] + to V': 'advise / remind / ask / tell someone to V'."
                            ],
                            "native_alternatives": [
                                { "en": "The tour guide told us to pack comfortable walking shoes.", "note_vi": "Dùng 'told us to pack' gọn và rất tự nhiên trong văn nói." }
                            ],
                            "pro_tip": "Phát âm 'comfortable' kiểu bản xứ đọc lướt gọn thành 3 âm tiết: /ˈkʌmftəbl/ (không đọc 'com-phó-tây-bồ')."
                        }
                    },
                    {
                        id: "st8_06_10",
                        context: "Tình huống 10/15 • Tường thuật lại câu hỏi kiểm tra tiến độ của đồng nghiệp",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "office",
                        tense: "past",
                        form: "affirmative",
                        explanation: "Tường thuật câu hỏi Yes/No: dùng 'asked me if + S + had + V-ed' (lùi Hiện tại hoàn thành thành Quá khứ hoàn thành, giữ trật tự khẳng định).",
                        vi: "Đồng nghiệp hỏi mình liệu mình đã làm xong bài thuyết trình cho khách hàng chưa.",
                        sampleCasual: "My coworker asked me if I had finished the client presentation.",
                        sampleFormal: "My colleague asked me whether I had finished the client presentation.",
                        ipa: "/maɪ ˈkoʊwɜːrkər æskt miː ɪf aɪ hæd ˈfɪnɪʃt ðə ˈklaɪənt ˌprezənˈteɪʃn/",
                        grammarHint: "Dùng 'asked me if' + trật tự khẳng định và lùi thì 'I had finished' (KHÔNG đảo 'had I finished') + 'the client presentation.'.",
                        hints: [
                            {
                                "en": "coworker",
                                "vi": "đồng nghiệp",
                                "hintForm": "coworker",
                                "lemma": "coworker",
                                "hintVi": "đồng nghiệp",
                                "lemmaVi": "đồng nghiệp"
                            },
                            {
                                "en": "finished",
                                "vi": "đã hoàn thành",
                                "hintForm": "finished",
                                "lemma": "finished",
                                "hintVi": "đã hoàn thành",
                                "lemmaVi": "đã hoàn thành"
                            },
                            {
                                "en": "client presentation",
                                "vi": "bài thuyết trình cho khách hàng",
                                "hintForm": "client presentation",
                                "lemma": "client presentation",
                                "hintVi": "bài thuyết trình cho khách hàng",
                                "lemmaVi": "bài thuyết trình cho khách hàng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "My colleague asked me whether I had finished the client presentation." }
                        ],
                        keywords: ["coworker", "asked", "if", "had", "finished", "client", "presentation"],
                        aiExplanation: {
                            "context_summary": "Kết hợp hoàn hảo hai kỹ năng trọng tâm của Trạm 8.6: trật tự câu hỏi gián tiếp và lùi thì trong câu tường thuật.",
                            "grammar_points": [
                                "Câu hỏi gốc: 'Have you finished the client presentation?' → Tường thuật: 'asked me if' + đổi 'you' thành 'I' + lùi 'have finished' thành 'had finished'.",
                                "Câu tường thuật câu hỏi là câu kể lại nên kết thúc bằng dấu chấm '.', KHÔNG đặt dấu hỏi '?'."
                            ],
                            "native_alternatives": [
                                { "en": "My coworker checked in to see if I'd finished the client presentation.", "note_vi": "Cách kể cực kỳ tự nhiên trong văn nói công sở." }
                            ],
                            "pro_tip": "Phát âm 'asked' gọn 1 âm tiết với âm cuối /skt/: /æskt/."
                        }
                    },
                    {
                        id: "st8_06_11",
                        context: "Tình huống 11/15 • Bày tỏ quan điểm tích cực về giá trị của việc học ngoại ngữ",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "daily",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'In my opinion,' mở đầu câu bày tỏ quan điểm cá nhân mạch lạc, kèm chủ ngữ V-ing chia số ít.",
                        vi: "Theo quan điểm của mình, việc học thêm một ngoại ngữ mở ra rất nhiều cánh cửa mới.",
                        sampleCasual: "In my opinion, learning a second language opens many new doors.",
                        sampleFormal: "In my opinion, learning a second language opens many new doors.",
                        ipa: "/ɪn maɪ əˈpɪnjən ˈlɜːrnɪŋ ə ˈsekənd ˈlæŋɡwɪdʒ ˈoʊpənz ˈmeni nuː dɔːrz/",
                        grammarHint: "Dùng 'In my opinion,' (KHÔNG viết 'In my opinion, I think...') + chủ ngữ V-ing 'learning a second language' chia số ít 'opens many new doors'.",
                        hints: [
                            {
                                "en": "second language",
                                "vi": "ngôn ngữ thứ hai, ngoại ngữ",
                                "hintForm": "second language",
                                "lemma": "second language",
                                "hintVi": "ngôn ngữ thứ hai, ngoại ngữ",
                                "lemmaVi": "ngôn ngữ thứ hai, ngoại ngữ"
                            },
                            {
                                "en": "new doors",
                                "vi": "những cánh cửa / cơ hội mới",
                                "hintForm": "new doors",
                                "lemma": "new doors",
                                "hintVi": "những cánh cửa / cơ hội mới",
                                "lemmaVi": "những cánh cửa / cơ hội mới"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "In my view, learning a second language opens many new doors." }
                        ],
                        keywords: ["opinion", "learning", "second", "language", "opens", "many", "new", "doors"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu trình bày quan điểm kinh điển trình độ B1, dùng được cho mọi chủ đề học tập, công việc và đời sống.",
                            "grammar_points": [
                                "Tránh lỗi lặp nghĩa phổ biến: đã mở đầu bằng 'In my opinion,' thì KHÔNG thêm 'I think' ngay phía sau.",
                                "Hình ảnh ẩn dụ tự nhiên: 'open new doors' = mở ra những cơ hội mới trong sự nghiệp và cuộc sống."
                            ],
                            "native_alternatives": [
                                { "en": "Personally, I feel that learning a second language opens up so many new opportunities.", "note_vi": "Dùng 'Personally, I feel that...' nghe gần gũi và chân thành." }
                            ],
                            "pro_tip": "Phát âm 'opinion' nhấn âm 2: /əˈpɪnjən/."
                        }
                    },
                    {
                        id: "st8_06_12",
                        context: "Tình huống 12/15 • Nêu góc nhìn chuyên nghiệp về hiệu quả làm việc nhóm",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "office",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'From my point of view,' kết hợp động từ đắt giá 'matters more than + V-ing' để lập luận thuyết phục.",
                        vi: "Từ góc nhìn của mình, giao tiếp rõ ràng quan trọng hơn là làm việc nhanh.",
                        sampleCasual: "From my point of view, clear communication matters more than working fast.",
                        sampleFormal: "From my perspective, clear communication matters more than working quickly.",
                        ipa: "/frəm maɪ pɔɪnt əv vjuː klɪr kəˌmjuːnɪˈkeɪʃn ˈmætərz mɔːr ðæn ˈwɜːrkɪŋ fæst/",
                        grammarHint: "Dùng 'From my point of view,' + động từ 'matters' (có nghĩa 'quan trọng', chia số ít) + 'more than working fast'.",
                        hints: [
                            {
                                "en": "clear communication",
                                "vi": "giao tiếp rõ ràng",
                                "hintForm": "clear communication",
                                "lemma": "clear communication",
                                "hintVi": "giao tiếp rõ ràng",
                                "lemmaVi": "giao tiếp rõ ràng"
                            },
                            {
                                "en": "matters",
                                "vi": "quan trọng, có ý nghĩa",
                                "hintForm": "matters",
                                "lemma": "matter",
                                "hintVi": "quan trọng, có ý nghĩa",
                                "lemmaVi": "vấn đề, việc"
                            },
                            {
                                "en": "working fast",
                                "vi": "làm việc nhanh",
                                "hintForm": "working fast",
                                "lemma": "working fast",
                                "hintVi": "làm việc nhanh",
                                "lemmaVi": "làm việc nhanh"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "From my perspective, clear communication matters more than working fast." }
                        ],
                        keywords: ["point", "view", "clear", "communication", "matters", "more", "working", "fast"],
                        aiExplanation: {
                            "context_summary": "Câu lập luận công sở sắc sảo, giúp bạn nâng tầm diễn đạt thay vì lúc nào cũng chỉ dùng 'is more important than'.",
                            "grammar_points": [
                                "Động từ 'matter' mang nghĩa 'quan trọng, đáng kể' — nói 'clear communication matters more than...' nghe cực kỳ bản xứ và gọn gàng.",
                                "Cụm 'From my point of view' và 'From my perspective' đều là cách mở ý chuẩn B1."
                            ],
                            "native_alternatives": [
                                { "en": "The way I see it, clear communication is far more important than speed.", "note_vi": "'The way I see it,' = Theo cách nhìn của mình, rất tự nhiên khi họp nhóm." }
                            ],
                            "pro_tip": "Nhớ luôn đi kèm giới từ 'From': 'From my point of view' (KHÔNG dùng 'In my point of view')."
                        }
                    },
                    {
                        id: "st8_06_13",
                        context: "Tình huống 13/15 • Thể hiện sự đồng thuận cao trong buổi phỏng vấn hoặc thảo luận",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "interview",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'I totally agree with your point about + V-ing' để đồng tình mạnh mẽ và tạo thiện cảm với đối phương.",
                        vi: "Mình hoàn toàn đồng ý với quan điểm của bạn về việc đặt khách hàng lên hàng đầu.",
                        sampleCasual: "I totally agree with your point about putting customers first.",
                        sampleFormal: "I completely agree with your point about putting customers first.",
                        ipa: "/aɪ ˈtoʊtəli əˈɡriː wɪð jʊr pɔɪnt əˈbaʊt ˈpʊtɪŋ ˈkʌstəmərz fɜːrst/",
                        grammarHint: "Dùng 'I totally agree with' (KHÔNG viết 'I am agree') + sau giới từ 'about' dùng V-ing 'putting customers first'.",
                        hints: [
                            {
                                "en": "totally agree",
                                "vi": "hoàn toàn đồng ý",
                                "hintForm": "totally agree",
                                "lemma": "totally agree",
                                "hintVi": "hoàn toàn đồng ý",
                                "lemmaVi": "hoàn toàn đồng ý"
                            },
                            {
                                "en": "point",
                                "vi": "quan điểm, ý kiến",
                                "hintForm": "point",
                                "lemma": "point",
                                "hintVi": "quan điểm, ý kiến",
                                "lemmaVi": "quan điểm, ý kiến"
                            },
                            {
                                "en": "customers",
                                "vi": "khách hàng",
                                "hintForm": "customers",
                                "lemma": "customer",
                                "hintVi": "khách hàng",
                                "lemmaVi": "khách hàng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I completely agree with your point about putting customers first." }
                        ],
                        keywords: ["totally", "agree", "with", "point", "about", "putting", "customers", "first"],
                        aiExplanation: {
                            "context_summary": "Câu phản hồi tích cực giúp bạn xây dựng sự kết nối mượt mà trong cuộc họp hoặc phỏng vấn.",
                            "grammar_points": [
                                "Lỗi sai siêu kinh điển cần tránh: 'agree' là ĐỘNG TỪ thường nên nói 'I totally agree with...' (TUYỆT ĐỐI không nói 'I am agree').",
                                "Cụm thành ngữ dịch vụ chuẩn: 'put customers first' (đặt khách hàng lên hàng đầu)."
                            ],
                            "native_alternatives": [
                                { "en": "I couldn't agree more with your point about putting customers first.", "note_vi": "'I couldn't agree more' = Không thể đồng ý hơn được nữa (cực kỳ bản xứ)." }
                            ],
                            "pro_tip": "Phân biệt giới từ sau 'agree': 'agree WITH [người / quan điểm]' ↔ 'agree ON [kế hoạch / lịch hẹn]'."
                        }
                    },
                    {
                        id: "st8_06_14",
                        context: "Tình huống 14/15 • Phản biện khéo léo, giữ hòa khí trong cuộc họp nhóm",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "office",
                        tense: "present",
                        form: "negative",
                        explanation: "Dùng mẫu phản biện lịch sự chuẩn B1: 'I see your point, but I don't think + mệnh đề khẳng định'.",
                        vi: "Mình hiểu ý của bạn, nhưng mình không nghĩ cách tiếp cận đó khả thi đâu.",
                        sampleCasual: "I see your point, but I don't think that approach is practical.",
                        sampleFormal: "I understand your point, but I do not think that approach is practical.",
                        ipa: "/aɪ siː jʊr pɔɪnt bʌt aɪ doʊnt θɪŋk ðæt əˈproʊtʃ ɪz ˈpræktɪkl/",
                        grammarHint: "Ghi nhận trước bằng 'I see your point,' + đặt phủ định ở vế đầu 'I don't think' rồi giữ khẳng định phía sau ('that approach is practical').",
                        hints: [
                            {
                                "en": "approach",
                                "vi": "cách tiếp cận, phương pháp",
                                "hintForm": "approach",
                                "lemma": "approach",
                                "hintVi": "cách tiếp cận, phương pháp",
                                "lemmaVi": "cách tiếp cận, phương pháp"
                            },
                            {
                                "en": "practical",
                                "vi": "khả thi, thực tế",
                                "hintForm": "practical",
                                "lemma": "practical",
                                "hintVi": "khả thi, thực tế",
                                "lemmaVi": "khả thi, thực tế"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I understand your point, but I don't think that approach is practical." }
                        ],
                        keywords: ["see", "point", "don't", "think", "approach", "practical"],
                        aiExplanation: {
                            "context_summary": "Kỹ năng mềm cực kỳ quan trọng khi làm việc nhóm quốc tế: bất đồng quan điểm một cách lịch sự, tập trung vào giải pháp thay vì công kích cá nhân.",
                            "grammar_points": [
                                "Trong tiếng Anh tự nhiên, ta nói 'I don't think that approach is practical' (phủ định ở 'don't think') thay vì 'I think that approach isn't practical'.",
                                "'I see your point' = Mình hiểu góc nhìn của bạn — câu đệm làm dịu mọi cuộc tranh luận."
                            ],
                            "native_alternatives": [
                                { "en": "That's a fair point, though I'm not sure that approach is practical.", "note_vi": "Dùng 'I'm not sure...' phản biện còn nhẹ nhàng, tinh tế hơn nữa." }
                            ],
                            "pro_tip": "Phát âm 'approach' nhấn âm 2: /əˈproʊtʃ/; 'practical' nhấn âm 1: /ˈpræktɪkl/."
                        }
                    },
                    {
                        id: "st8_06_15",
                        context: "Tình huống 15/15 • Chốt lại bí quyết chinh phục tiếng Anh sau trọn vẹn 8 Chặng",
                        stageTag: "Chặng 8: Lập luận & Giao tiếp B1",
                        level: "B1",
                        topic: "daily",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'Overall,' để tổng kết quan điểm cuối cùng, kèm cụm 'the secret to + V-ing' (giới từ 'to' đi với V-ing).",
                        vi: "Nhìn chung, việc giữ sự đều đặn mỗi ngày chính là bí quyết thực sự để làm chủ tiếng Anh.",
                        sampleCasual: "Overall, staying consistent every day is the real secret to mastering English.",
                        sampleFormal: "Overall, staying consistent every day is the real secret to mastering English.",
                        ipa: "/ˌoʊvərˈɔːl ˈsteɪɪŋ kənˈsɪstənt ˈevri deɪ ɪz ðə riːl ˈsiːkrət tə ˈmæstərɪŋ ˈɪŋɡlɪʃ/",
                        grammarHint: "Mở ý tổng kết bằng 'Overall,' + chủ ngữ V-ing 'staying consistent every day' chia 'is' + cụm cố định 'the secret to + V-ing' ('to mastering English').",
                        hints: [
                            {
                                "en": "overall",
                                "vi": "nhìn chung, tổng kết lại",
                                "hintForm": "overall",
                                "lemma": "overall",
                                "hintVi": "nhìn chung, tổng kết lại",
                                "lemmaVi": "nhìn chung, tổng kết lại"
                            },
                            {
                                "en": "staying consistent",
                                "vi": "giữ sự đều đặn, kiên trì",
                                "hintForm": "staying consistent",
                                "lemma": "staying consistent",
                                "hintVi": "giữ sự đều đặn, kiên trì",
                                "lemmaVi": "giữ sự đều đặn, kiên trì"
                            },
                            {
                                "en": "mastering English",
                                "vi": "làm chủ tiếng Anh",
                                "hintForm": "mastering English",
                                "lemma": "mastering English",
                                "hintVi": "làm chủ tiếng Anh",
                                "lemmaVi": "làm chủ tiếng Anh"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Overall, being consistent every day is the real key to mastering English." }
                        ],
                        keywords: ["overall", "staying", "consistent", "every", "day", "secret", "mastering", "english"],
                        aiExplanation: {
                            "context_summary": "Câu chốt hoàn hảo khép lại trọn vẹn hành trình 8 Chặng A1–B1: vừa chuẩn ngữ pháp B1, vừa là lời nhắc nhẹ về sức mạnh của sự kiên trì bền bỉ mỗi ngày.",
                            "grammar_points": [
                                "Điểm ngữ pháp B1 cực hay cần ghi nhớ: trong cụm 'the secret to / the key to + [việc gì]', chữ 'to' là GIỚI TỪ nên theo sau phải là V-ing ('the secret to mastering English', KHÔNG viết 'to master').",
                                "Trạng từ 'Overall,' đặt đầu câu dùng để tóm gọn kết luận sau khi trình bày ý kiến."
                            ],
                            "native_alternatives": [
                                { "en": "All in all, showing up consistently every day is the true key to mastering English.", "note_vi": "'All in all,' = Tựu trung lại; 'show up consistently' = đều đặn xuất hiện luyện tập mỗi ngày." }
                            ],
                            "pro_tip": "Nhớ cặp đôi hay gặp: 'the secret to + V-ing' và 'the key to + V-ing' ('the key to speaking fluently')."
                        }
                    }
                ]
            }
        ],
        vocab: [
            // --- TỪ VỰNG TRẠM 1: ĐIỀU KIỆN THỰC TẾ & QUY LUẬT TỰ NHIÊN (IF / UNLESS) ---
            {
                "id": "v_s8_t1_01",
                "stageId": "stage_8",
                "structId": "struct_zero_first_conditional",
                "topic": "daily",
                "level": "B1",
                "term": "energetic",
                "pos": "adj",
                "ipa": "/ˌenərˈdʒetɪk/",
                "vi": "tràn đầy năng lượng, năng động",
                "exampleEn": "If you drink enough water, you feel more energetic during the day.",
                "exampleVi": "Nếu bạn uống đủ nước, bạn sẽ cảm thấy tràn đầy năng lượng hơn trong ngày."
            },
            {
                "id": "v_s8_t1_02",
                "stageId": "stage_8",
                "structId": "struct_zero_first_conditional",
                "topic": "daily",
                "level": "B1",
                "term": "struggle",
                "pos": "v",
                "ipa": "/ˈstrʌɡl/",
                "vi": "gặp khó khăn, chật vật",
                "exampleEn": "If I sleep less than six hours, I struggle to focus the next morning.",
                "exampleVi": "Nếu mình ngủ ít hơn sáu tiếng, mình thấy khó tập trung vào sáng hôm sau."
            },
            {
                "id": "v_s8_t1_03",
                "stageId": "stage_8",
                "structId": "struct_zero_first_conditional",
                "topic": "office",
                "level": "B1",
                "term": "bug",
                "pos": "n",
                "ipa": "/bʌɡ/",
                "vi": "lỗi phần mềm, lỗi hệ thống",
                "exampleEn": "If a customer reports a bug, our support team replies within two hours.",
                "exampleVi": "Nếu một khách hàng báo lỗi, nhóm hỗ trợ của chúng mình phản hồi trong vòng hai giờ."
            },
            {
                "id": "v_s8_t1_04",
                "stageId": "stage_8",
                "structId": "struct_zero_first_conditional",
                "topic": "office",
                "level": "B1",
                "term": "draft",
                "pos": "n",
                "ipa": "/dræft/",
                "vi": "bản nháp, bản thảo",
                "exampleEn": "If you send the draft before noon, I'll review it this afternoon.",
                "exampleVi": "Nếu bạn gửi bản nháp trước buổi trưa, mình sẽ xem lại nó vào chiều nay."
            },
            {
                "id": "v_s8_t1_05",
                "stageId": "stage_8",
                "structId": "struct_zero_first_conditional",
                "topic": "food_shop",
                "level": "A2",
                "term": "mug",
                "pos": "n",
                "ipa": "/mʌɡ/",
                "vi": "cốc sứ có quai (uống trà, cà phê)",
                "exampleEn": "If you buy two packs of coffee, the store will give you a free mug.",
                "exampleVi": "Nếu bạn mua hai gói cà phê, cửa hàng sẽ tặng bạn một chiếc cốc miễn phí."
            },
            {
                "id": "v_s8_t1_06",
                "stageId": "stage_8",
                "structId": "struct_zero_first_conditional",
                "topic": "office",
                "level": "B1",
                "term": "properly",
                "pos": "adv",
                "ipa": "/ˈprɒpərli/",
                "vi": "đúng cách, trơn tru",
                "exampleEn": "If the file doesn't upload properly, check your internet connection first.",
                "exampleVi": "Nếu tệp tin không tải lên đúng cách, hãy kiểm tra kết nối mạng của bạn trước."
            },
            {
                "id": "v_s8_t1_07",
                "stageId": "stage_8",
                "structId": "struct_zero_first_conditional",
                "topic": "travel",
                "level": "A2",
                "term": "outdoors",
                "pos": "adv",
                "ipa": "/ˌaʊtˈdɔːrz/",
                "vi": "ở ngoài trời",
                "exampleEn": "If it rains heavily tonight, we won't have dinner outdoors.",
                "exampleVi": "Nếu trời mưa to tối nay, chúng mình sẽ không ăn tối ngoài trời đâu."
            },
            {
                "id": "v_s8_t1_08",
                "stageId": "stage_8",
                "structId": "struct_zero_first_conditional",
                "topic": "office",
                "level": "B1",
                "term": "unless",
                "pos": "conj",
                "ipa": "/ənˈles/",
                "vi": "trừ khi, nếu không",
                "exampleEn": "Unless we solve this issue soon, the costs will keep rising.",
                "exampleVi": "Trừ khi chúng mình giải quyết vấn đề này sớm, chi phí sẽ tiếp tục tăng."
            },
            {
                "id": "v_s8_t1_09",
                "stageId": "stage_8",
                "structId": "struct_zero_first_conditional",
                "topic": "food_shop",
                "level": "B1",
                "term": "full refund",
                "pos": "n.phr",
                "ipa": "/fʊl ˈriːfʌnd/",
                "vi": "hoàn tiền đầy đủ",
                "exampleEn": "The staff will offer a full refund if the item arrives damaged.",
                "exampleVi": "Nhân viên sẽ hoàn tiền đầy đủ nếu sản phẩm bị hỏng khi giao đến."
            },
            {
                "id": "v_s8_t1_10",
                "stageId": "stage_8",
                "structId": "struct_zero_first_conditional",
                "topic": "interview",
                "level": "B1",
                "term": "handle",
                "pos": "v",
                "ipa": "/ˈhændl/",
                "vi": "xử lý, giải quyết (tình huống/vấn đề)",
                "exampleEn": "How will you handle it if a client is unhappy with your service?",
                "exampleVi": "Bạn sẽ xử lý ra sao nếu một khách hàng không hài lòng với dịch vụ của bạn?"
            },
            // --- TỪ VỰNG TRẠM 2: GIẢ ĐỊNH & LỜI KHUYÊN TINH TẾ (SECOND CONDITIONAL) ---
            {
                "id": "v_s8_t2_01",
                "stageId": "stage_8",
                "structId": "struct_second_conditional_hypothetical_advice",
                "topic": "office",
                "level": "B1",
                "term": "flexible hours",
                "pos": "n.phr",
                "ipa": "/ˈfleksəbl ˈaʊərz/",
                "vi": "giờ làm việc linh hoạt",
                "exampleEn": "If the company offered flexible hours, employees would feel less stressed.",
                "exampleVi": "Nếu công ty có giờ làm việc linh hoạt, nhân viên sẽ cảm thấy ít căng thẳng hơn."
            },
            {
                "id": "v_s8_t2_02",
                "stageId": "stage_8",
                "structId": "struct_second_conditional_hypothetical_advice",
                "topic": "office",
                "level": "A2",
                "term": "stressed",
                "pos": "adj",
                "ipa": "/strest/",
                "vi": "căng thẳng, áp lực",
                "exampleEn": "If the company offered flexible hours, employees would feel less stressed.",
                "exampleVi": "Nếu công ty có giờ làm việc linh hoạt, nhân viên sẽ cảm thấy ít căng thẳng hơn."
            },
            {
                "id": "v_s8_t2_03",
                "stageId": "stage_8",
                "structId": "struct_second_conditional_hypothetical_advice",
                "topic": "food_shop",
                "level": "B1",
                "term": "outdoor seating",
                "pos": "n.phr",
                "ipa": "/ˈaʊtdɔːr ˈsiːtɪŋ/",
                "vi": "khu vực chỗ ngồi ngoài trời",
                "exampleEn": "If this cafe had outdoor seating, I'd come here more often.",
                "exampleVi": "Nếu quán cà phê này có chỗ ngồi ngoài trời, mình sẽ đến đây thường xuyên hơn."
            },
            {
                "id": "v_s8_t2_04",
                "stageId": "stage_8",
                "structId": "struct_second_conditional_hypothetical_advice",
                "topic": "interview",
                "level": "B1",
                "term": "apply for",
                "pos": "phr",
                "ipa": "/əˈplaɪ fɔːr/",
                "vi": "ứng tuyển vào (vị trí, công việc)",
                "exampleEn": "If she spoke Japanese fluently, she could apply for that role in Tokyo.",
                "exampleVi": "Nếu cô ấy nói tiếng Nhật lưu loát, cô ấy có thể ứng tuyển vị trí đó ở Tokyo."
            },
            {
                "id": "v_s8_t2_05",
                "stageId": "stage_8",
                "structId": "struct_second_conditional_hypothetical_advice",
                "topic": "daily",
                "level": "B1",
                "term": "take days off",
                "pos": "phr",
                "ipa": "/teɪk deɪz ɒf/",
                "vi": "xin nghỉ phép, nghỉ vài ngày",
                "exampleEn": "If I were you, I'd take a few days off before making a decision.",
                "exampleVi": "Nếu mình là bạn, mình sẽ nghỉ vài ngày trước khi đưa ra quyết định."
            },
            {
                "id": "v_s8_t2_06",
                "stageId": "stage_8",
                "structId": "struct_second_conditional_hypothetical_advice",
                "topic": "office",
                "level": "B1",
                "term": "directly",
                "pos": "adv",
                "ipa": "/dəˈrektli/",
                "vi": "một cách trực tiếp, thẳng thắn",
                "exampleEn": "If I were you, I'd discuss this issue directly with your manager.",
                "exampleVi": "Nếu mình là bạn, mình sẽ trao đổi vấn đề này trực tiếp với quản lý của bạn."
            },
            {
                "id": "v_s8_t2_07",
                "stageId": "stage_8",
                "structId": "struct_second_conditional_hypothetical_advice",
                "topic": "interview",
                "level": "B1",
                "term": "highlight",
                "pos": "v",
                "ipa": "/ˈhaɪlaɪt/",
                "vi": "làm nổi bật, nhấn mạnh",
                "exampleEn": "If I were you, I'd highlight your most recent results on your resume.",
                "exampleVi": "Nếu mình là bạn, mình sẽ làm nổi bật những kết quả gần đây nhất trong sơ yếu lý lịch của bạn."
            },
            {
                "id": "v_s8_t2_08",
                "stageId": "stage_8",
                "structId": "struct_second_conditional_hypothetical_advice",
                "topic": "interview",
                "level": "B1",
                "term": "resume",
                "pos": "n",
                "ipa": "/ˈrezəmeɪ/",
                "vi": "sơ yếu lý lịch, bản CV",
                "exampleEn": "If I were you, I'd highlight your most recent results on your resume.",
                "exampleVi": "Nếu mình là bạn, mình sẽ làm nổi bật những kết quả gần đây nhất trong sơ yếu lý lịch của bạn."
            },
            {
                "id": "v_s8_t2_09",
                "stageId": "stage_8",
                "structId": "struct_second_conditional_hypothetical_advice",
                "topic": "daily",
                "level": "B1",
                "term": "commute",
                "pos": "n",
                "ipa": "/kəˈmjuːt/",
                "vi": "quãng đường đi làm hằng ngày",
                "exampleEn": "If I didn't have a long commute, I'd have more energy for my family.",
                "exampleVi": "Nếu mình không phải đi làm xa, mình sẽ có thêm năng lượng cho gia đình."
            },
            {
                "id": "v_s8_t2_10",
                "stageId": "stage_8",
                "structId": "struct_second_conditional_hypothetical_advice",
                "topic": "office",
                "level": "B1",
                "term": "productive",
                "pos": "adj",
                "ipa": "/prəˈdʌktɪv/",
                "vi": "năng suất, làm việc hiệu quả",
                "exampleEn": "If we didn't waste time on long meetings, our team would be more productive.",
                "exampleVi": "Nếu chúng mình không lãng phí thời gian vào các cuộc họp dài, nhóm mình sẽ làm việc hiệu quả hơn."
            },
            // --- TỪ VỰNG TRẠM 3: MỆNH ĐỀ QUAN HỆ (WHO / WHICH / THAT / WHERE) ---
            {
                "id": "v_s8_t3_01",
                "stageId": "stage_8",
                "structId": "struct_relative_clauses_who_which_that_where",
                "topic": "daily",
                "level": "B1",
                "term": "run",
                "pos": "v",
                "ipa": "/rʌn/",
                "vi": "vận hành, điều hành (cửa hàng, công ty)",
                "exampleEn": "I have a neighbor who runs a small flower shop.",
                "exampleVi": "Mình có một người hàng xóm đang kinh doanh một tiệm hoa nhỏ."
            },
            {
                "id": "v_s8_t3_02",
                "stageId": "stage_8",
                "structId": "struct_relative_clauses_who_which_that_where",
                "topic": "office",
                "level": "A2",
                "term": "logo",
                "pos": "n",
                "ipa": "/ˈloʊɡoʊ/",
                "vi": "biểu trưng thương hiệu, logo",
                "exampleEn": "She's the designer who created our new company logo.",
                "exampleVi": "Cô ấy là nhà thiết kế đã tạo ra biểu trưng mới cho công ty chúng mình."
            },
            {
                "id": "v_s8_t3_03",
                "stageId": "stage_8",
                "structId": "struct_relative_clauses_who_which_that_where",
                "topic": "interview",
                "level": "B1",
                "term": "communicate",
                "pos": "v",
                "ipa": "/kəˈmjuːnɪkeɪt/",
                "vi": "giao tiếp, truyền đạt thông tin",
                "exampleEn": "We're looking for someone who communicates clearly with international clients.",
                "exampleVi": "Chúng tôi đang tìm một người giao tiếp rõ ràng với các khách hàng quốc tế."
            },
            {
                "id": "v_s8_t3_04",
                "stageId": "stage_8",
                "structId": "struct_relative_clauses_who_which_that_where",
                "topic": "daily",
                "level": "B1",
                "term": "feedback",
                "pos": "n",
                "ipa": "/ˈfiːdbæk/",
                "vi": "lời góp ý, nhận xét phản hồi",
                "exampleEn": "The teacher who taught my English class gave me helpful feedback.",
                "exampleVi": "Cô giáo từng dạy lớp tiếng Anh của mình đã cho mình những góp ý rất hữu ích."
            },
            {
                "id": "v_s8_t3_05",
                "stageId": "stage_8",
                "structId": "struct_relative_clauses_who_which_that_where",
                "topic": "office",
                "level": "B1",
                "term": "track",
                "pos": "v",
                "ipa": "/træk/",
                "vi": "theo dõi (tiến độ, đầu việc, dữ liệu)",
                "exampleEn": "This is the software which helps our team track daily tasks.",
                "exampleVi": "Đây là phần mềm giúp nhóm mình theo dõi các đầu việc hằng ngày."
            },
            {
                "id": "v_s8_t3_06",
                "stageId": "stage_8",
                "structId": "struct_relative_clauses_who_which_that_where",
                "topic": "travel",
                "level": "A2",
                "term": "night train",
                "pos": "n.phr",
                "ipa": "/naɪt treɪn/",
                "vi": "chuyến tàu đêm",
                "exampleEn": "We took a night train which arrived in Hue early in the morning.",
                "exampleVi": "Chúng mình đã đi một chuyến tàu đêm đến Huế vào sáng sớm."
            },
            {
                "id": "v_s8_t3_07",
                "stageId": "stage_8",
                "structId": "struct_relative_clauses_who_which_that_where",
                "topic": "food_shop",
                "level": "B1",
                "term": "recommend",
                "pos": "v",
                "ipa": "/ˌrekəˈmend/",
                "vi": "giới thiệu, gợi ý, tiến cử",
                "exampleEn": "The restaurant that you recommended last week serves amazing seafood.",
                "exampleVi": "Nhà hàng mà bạn giới thiệu tuần trước phục vụ hải sản tuyệt vời lắm."
            },
            {
                "id": "v_s8_t3_08",
                "stageId": "stage_8",
                "structId": "struct_relative_clauses_who_which_that_where",
                "topic": "daily",
                "level": "A2",
                "term": "fix",
                "pos": "v",
                "ipa": "/fɪks/",
                "vi": "sửa chữa, khắc phục",
                "exampleEn": "Do you know anyone that can fix a broken laptop screen?",
                "exampleVi": "Bạn có biết ai có thể sửa màn hình máy tính xách tay bị vỡ không?"
            },
            {
                "id": "v_s8_t3_09",
                "stageId": "stage_8",
                "structId": "struct_relative_clauses_who_which_that_where",
                "topic": "travel",
                "level": "A2",
                "term": "grow up",
                "pos": "phr",
                "ipa": "/ɡroʊ ʌp/",
                "vi": "lớn lên, trưởng thành",
                "exampleEn": "This is the quiet village where my grandparents grew up.",
                "exampleVi": "Đây là ngôi làng yên bình nơi ông bà mình đã lớn lên."
            },
            {
                "id": "v_s8_t3_10",
                "stageId": "stage_8",
                "structId": "struct_relative_clauses_who_which_that_where",
                "topic": "office",
                "level": "B1",
                "term": "hold a meeting",
                "pos": "phr",
                "ipa": "/hoʊld ə ˈmiːtɪŋ/",
                "vi": "tổ chức một cuộc họp",
                "exampleEn": "We need a quiet room where our team can hold online meetings.",
                "exampleVi": "Chúng mình cần một căn phòng yên tĩnh nơi nhóm mình có thể tổ chức các cuộc họp trực tuyến."
            },
            // --- TỪ VỰNG TRẠM 4: CÂU BỊ ĐỘNG (PRESENT & PAST PASSIVE) ---
            {
                "id": "v_s8_t4_01",
                "stageId": "stage_8",
                "structId": "struct_passive_voice_present_past",
                "topic": "food_shop",
                "level": "B1",
                "term": "roast",
                "pos": "v",
                "ipa": "/roʊst/",
                "vi": "rang (cà phê, hạt), nướng lò",
                "exampleEn": "The coffee at this shop is roasted fresh every morning.",
                "exampleVi": "Cà phê ở quán này được rang tươi mỗi buổi sáng."
            },
            {
                "id": "v_s8_t4_02",
                "stageId": "stage_8",
                "structId": "struct_passive_voice_present_past",
                "topic": "office",
                "level": "A2",
                "term": "shipping",
                "pos": "n",
                "ipa": "/ˈʃɪpɪŋ/",
                "vi": "việc vận chuyển, giao hàng",
                "exampleEn": "Every order is checked carefully before shipping.",
                "exampleVi": "Mỗi đơn hàng đều được kiểm tra cẩn thận trước khi vận chuyển."
            },
            {
                "id": "v_s8_t4_03",
                "stageId": "stage_8",
                "structId": "struct_passive_voice_present_past",
                "topic": "travel",
                "level": "B1",
                "term": "widely",
                "pos": "adv",
                "ipa": "/ˈwaɪdli/",
                "vi": "rộng rãi, phổ biến",
                "exampleEn": "English is widely spoken at most major hotels.",
                "exampleVi": "Tiếng Anh được sử dụng rộng rãi tại hầu hết các khách sạn lớn."
            },
            {
                "id": "v_s8_t4_04",
                "stageId": "stage_8",
                "structId": "struct_passive_voice_present_past",
                "topic": "daily",
                "level": "B1",
                "term": "local ingredients",
                "pos": "n.phr",
                "ipa": "/ˈloʊkl ɪnˈɡriːdiənts/",
                "vi": "nguyên liệu địa phương",
                "exampleEn": "These handmade cakes are made from local ingredients.",
                "exampleVi": "Những chiếc bánh thủ công này được làm từ nguyên liệu địa phương."
            },
            {
                "id": "v_s8_t4_05",
                "stageId": "stage_8",
                "structId": "struct_passive_voice_present_past",
                "topic": "travel",
                "level": "B1",
                "term": "historic",
                "pos": "adj",
                "ipa": "/hɪˈstɒrɪk/",
                "vi": "mang tính lịch sử, cổ kính",
                "exampleEn": "This historic bridge was built over a hundred years ago.",
                "exampleVi": "Cây cầu lịch sử này được xây dựng cách đây hơn một trăm năm."
            },
            {
                "id": "v_s8_t4_06",
                "stageId": "stage_8",
                "structId": "struct_passive_voice_present_past",
                "topic": "office",
                "level": "B1",
                "term": "talented",
                "pos": "adj",
                "ipa": "/ˈtæləntɪd/",
                "vi": "tài năng, có năng khiếu",
                "exampleEn": "Our new website was designed by a talented young team.",
                "exampleVi": "Trang web mới của chúng mình được thiết kế bởi một nhóm trẻ tài năng."
            },
            {
                "id": "v_s8_t4_07",
                "stageId": "stage_8",
                "structId": "struct_passive_voice_present_past",
                "topic": "travel",
                "level": "A2",
                "term": "included",
                "pos": "adj",
                "ipa": "/ɪnˈkluːdɪd/",
                "vi": "được bao gồm, đã tính kèm",
                "exampleEn": "Breakfast isn't included in the standard room price.",
                "exampleVi": "Bữa sáng không được bao gồm trong giá phòng tiêu chuẩn."
            },
            {
                "id": "v_s8_t4_08",
                "stageId": "stage_8",
                "structId": "struct_passive_voice_present_past",
                "topic": "office",
                "level": "B1",
                "term": "technical error",
                "pos": "n.phr",
                "ipa": "/ˈteknɪkl ˈerər/",
                "vi": "lỗi kỹ thuật",
                "exampleEn": "That email wasn't sent on time because of a technical error.",
                "exampleVi": "Email đó đã không được gửi đúng giờ vì một lỗi kỹ thuật."
            },
            {
                "id": "v_s8_t4_09",
                "stageId": "stage_8",
                "structId": "struct_passive_voice_present_past",
                "topic": "daily",
                "level": "A2",
                "term": "gallery",
                "pos": "n",
                "ipa": "/ˈɡæləri/",
                "vi": "phòng trưng bày, triển lãm nghệ thuật",
                "exampleEn": "Visitors aren't allowed to take photos inside the gallery.",
                "exampleVi": "Khách tham quan không được phép chụp ảnh bên trong phòng trưng bày."
            },
            {
                "id": "v_s8_t4_10",
                "stageId": "stage_8",
                "structId": "struct_passive_voice_present_past",
                "topic": "food_shop",
                "level": "B1",
                "term": "organic",
                "pos": "adj",
                "ipa": "/ɔːrˈɡænɪk/",
                "vi": "hữu cơ, canh tác tự nhiên",
                "exampleEn": "Where are these organic coffee beans grown?",
                "exampleVi": "Những hạt cà phê hữu cơ này được trồng ở đâu vậy?"
            },
            // --- TỪ VỰNG TRẠM 5: TỪ NỐI LẬP LUẬN (ALTHOUGH / EVEN THOUGH / DESPITE / BECAUSE OF / SO THAT) ---
            {
                "id": "v_s8_t5_01",
                "stageId": "stage_8",
                "structId": "struct_contrast_cause_purpose_connectors",
                "topic": "office",
                "level": "B1",
                "term": "deliver",
                "pos": "v",
                "ipa": "/dɪˈlɪvər/",
                "vi": "bàn giao (công việc, kết quả), giao hàng",
                "exampleEn": "Although the deadline was tight, our team delivered quality work.",
                "exampleVi": "Mặc dù hạn chót rất gấp, nhóm mình vẫn bàn giao công việc chất lượng."
            },
            {
                "id": "v_s8_t5_02",
                "stageId": "stage_8",
                "structId": "struct_contrast_cause_purpose_connectors",
                "topic": "daily",
                "level": "B1",
                "term": "exhausted",
                "pos": "adj",
                "ipa": "/ɪɡˈzɔːstɪd/",
                "vi": "kiệt sức, mệt nhoài",
                "exampleEn": "Even though he felt exhausted, he finished his evening workout.",
                "exampleVi": "Ngay cả khi cảm thấy kiệt sức, anh ấy vẫn hoàn thành buổi tập buổi tối."
            },
            {
                "id": "v_s8_t5_03",
                "stageId": "stage_8",
                "structId": "struct_contrast_cause_purpose_connectors",
                "topic": "interview",
                "level": "B1",
                "term": "calmly",
                "pos": "adv",
                "ipa": "/ˈkɑːmli/",
                "vi": "một cách bình tĩnh",
                "exampleEn": "Even though I was nervous, I answered every interview question calmly.",
                "exampleVi": "Dù rất hồi hộp, mình vẫn trả lời bình tĩnh mọi câu hỏi phỏng vấn."
            },
            {
                "id": "v_s8_t5_04",
                "stageId": "stage_8",
                "structId": "struct_contrast_cause_purpose_connectors",
                "topic": "travel",
                "level": "B1",
                "term": "despite",
                "pos": "prep",
                "ipa": "/dɪˈspaɪt/",
                "vi": "bất chấp, mặc dù (đi với danh từ / V-ing)",
                "exampleEn": "Despite the heavy traffic, we reached the airport on time.",
                "exampleVi": "Bất chấp tình trạng kẹt xe nặng, chúng mình vẫn đến sân bay đúng giờ."
            },
            {
                "id": "v_s8_t5_05",
                "stageId": "stage_8",
                "structId": "struct_contrast_cause_purpose_connectors",
                "topic": "office",
                "level": "B1",
                "term": "beyond expectations",
                "pos": "phr",
                "ipa": "/bɪˈjɒnd ˌekspekˈteɪʃnz/",
                "vi": "vượt ngoài mong đợi",
                "exampleEn": "Despite a limited budget, the marketing event succeeded beyond expectations.",
                "exampleVi": "Bất chấp ngân sách hạn hẹp, sự kiện tiếp thị đã thành công vượt mong đợi."
            },
            {
                "id": "v_s8_t5_06",
                "stageId": "stage_8",
                "structId": "struct_contrast_cause_purpose_connectors",
                "topic": "travel",
                "level": "A2",
                "term": "thunderstorm",
                "pos": "n",
                "ipa": "/ˈθʌndərstɔːrm/",
                "vi": "cơn giông, mưa bão có sấm sét",
                "exampleEn": "We couldn't go hiking because of the sudden thunderstorm.",
                "exampleVi": "Chúng mình đã không thể đi leo núi vì cơn giông bất ngờ."
            },
            {
                "id": "v_s8_t5_07",
                "stageId": "stage_8",
                "structId": "struct_contrast_cause_purpose_connectors",
                "topic": "office",
                "level": "B1",
                "term": "supply chain",
                "pos": "n.phr",
                "ipa": "/səˈplaɪ tʃeɪn/",
                "vi": "chuỗi cung ứng",
                "exampleEn": "The product launch was delayed because of supply chain issues.",
                "exampleVi": "Buổi ra mắt sản phẩm đã bị hoãn lại do các vấn đề chuỗi cung ứng."
            },
            {
                "id": "v_s8_t5_08",
                "stageId": "stage_8",
                "structId": "struct_contrast_cause_purpose_connectors",
                "topic": "daily",
                "level": "B1",
                "term": "priority",
                "pos": "n",
                "ipa": "/praɪˈɒrəti/",
                "vi": "việc ưu tiên, sự ưu tiên",
                "exampleEn": "I write down my daily priorities so that I can stay focused.",
                "exampleVi": "Mình ghi ra các việc ưu tiên hằng ngày để có thể giữ sự tập trung."
            },
            {
                "id": "v_s8_t5_09",
                "stageId": "stage_8",
                "structId": "struct_contrast_cause_purpose_connectors",
                "topic": "daily",
                "level": "B1",
                "term": "stay focused",
                "pos": "phr",
                "ipa": "/steɪ ˈfoʊkəst/",
                "vi": "giữ sự tập trung",
                "exampleEn": "I write down my daily priorities so that I can stay focused.",
                "exampleVi": "Mình ghi ra các việc ưu tiên hằng ngày để có thể giữ sự tập trung."
            },
            {
                "id": "v_s8_t5_10",
                "stageId": "stage_8",
                "structId": "struct_contrast_cause_purpose_connectors",
                "topic": "travel",
                "level": "A2",
                "term": "rush hour",
                "pos": "n.phr",
                "ipa": "/rʌʃ ˈaʊər/",
                "vi": "giờ cao điểm (giao thông)",
                "exampleEn": "Should we leave before seven so that we can avoid rush hour?",
                "exampleVi": "Chúng mình có nên xuất phát trước bảy giờ để tránh giờ cao điểm không?"
            },
            // --- TỪ VỰNG TRẠM 6: HỎI LỊCH SỰ, TƯỜNG THUẬT & QUAN ĐIỂM B1 ---
            {
                "id": "v_s8_t6_01",
                "stageId": "stage_8",
                "structId": "struct_indirect_questions_reported_speech_opinions",
                "topic": "travel",
                "level": "A2",
                "term": "subway station",
                "pos": "n.phr",
                "ipa": "/ˈsʌbweɪ ˈsteɪʃn/",
                "vi": "ga tàu điện ngầm",
                "exampleEn": "Could you tell me where the nearest subway station is?",
                "exampleVi": "Bạn có thể cho mình biết ga tàu điện ngầm gần nhất ở đâu không?"
            },
            {
                "id": "v_s8_t6_02",
                "stageId": "stage_8",
                "structId": "struct_indirect_questions_reported_speech_opinions",
                "topic": "office",
                "level": "B1",
                "term": "contract",
                "pos": "n",
                "ipa": "/ˈkɒntrækt/",
                "vi": "bản hợp đồng",
                "exampleEn": "I was wondering if you could review this contract today.",
                "exampleVi": "Mình đang tự hỏi liệu hôm nay bạn có thể xem qua bản hợp đồng này không."
            },
            {
                "id": "v_s8_t6_03",
                "stageId": "stage_8",
                "structId": "struct_indirect_questions_reported_speech_opinions",
                "topic": "interview",
                "level": "B1",
                "term": "remote work",
                "pos": "n.phr",
                "ipa": "/rɪˈmoʊt wɜːrk/",
                "vi": "làm việc từ xa",
                "exampleEn": "Could you let me know whether this position offers remote work?",
                "exampleVi": "Bạn có thể cho mình biết liệu vị trí này có cho phép làm việc từ xa không?"
            },
            {
                "id": "v_s8_t6_04",
                "stageId": "stage_8",
                "structId": "struct_indirect_questions_reported_speech_opinions",
                "topic": "daily",
                "level": "B1",
                "term": "membership",
                "pos": "n",
                "ipa": "/ˈmembərʃɪp/",
                "vi": "tư cách thành viên, thẻ hội viên",
                "exampleEn": "Do you happen to know how much a monthly gym membership costs?",
                "exampleVi": "Bạn có tình cờ biết thẻ tập gym theo tháng giá bao nhiêu không?"
            },
            {
                "id": "v_s8_t6_05",
                "stageId": "stage_8",
                "structId": "struct_indirect_questions_reported_speech_opinions",
                "topic": "office",
                "level": "B1",
                "term": "policy",
                "pos": "n",
                "ipa": "/ˈpɒləsi/",
                "vi": "chính sách, quy định",
                "exampleEn": "The manager said that the new policy would start next month.",
                "exampleVi": "Người quản lý nói rằng chính sách mới sẽ bắt đầu vào tháng tới."
            },
            {
                "id": "v_s8_t6_06",
                "stageId": "stage_8",
                "structId": "struct_indirect_questions_reported_speech_opinions",
                "topic": "food_shop",
                "level": "A2",
                "term": "accept",
                "pos": "v",
                "ipa": "/əkˈsept/",
                "vi": "chấp nhận, nhận thanh toán",
                "exampleEn": "The waiter told us that they didn't accept foreign credit cards.",
                "exampleVi": "Người phục vụ nói với chúng mình rằng họ không chấp nhận thẻ tín dụng nước ngoài."
            },
            {
                "id": "v_s8_t6_07",
                "stageId": "stage_8",
                "structId": "struct_indirect_questions_reported_speech_opinions",
                "topic": "travel",
                "level": "B1",
                "term": "advise",
                "pos": "v",
                "ipa": "/ədˈvaɪz/",
                "vi": "khuyên bảo, tư vấn",
                "exampleEn": "The tour guide advised us to bring comfortable walking shoes.",
                "exampleVi": "Hướng dẫn viên khuyên chúng mình nên mang giày đi bộ thoải mái."
            },
            {
                "id": "v_s8_t6_08",
                "stageId": "stage_8",
                "structId": "struct_indirect_questions_reported_speech_opinions",
                "topic": "office",
                "level": "B1",
                "term": "matter",
                "pos": "v",
                "ipa": "/ˈmætər/",
                "vi": "quan trọng, có ý nghĩa",
                "exampleEn": "From my point of view, clear communication matters more than working fast.",
                "exampleVi": "Từ góc nhìn của mình, giao tiếp rõ ràng quan trọng hơn là làm việc nhanh."
            },
            {
                "id": "v_s8_t6_09",
                "stageId": "stage_8",
                "structId": "struct_indirect_questions_reported_speech_opinions",
                "topic": "office",
                "level": "B1",
                "term": "practical",
                "pos": "adj",
                "ipa": "/ˈpræktɪkl/",
                "vi": "khả thi, thiết thực, thực tế",
                "exampleEn": "I see your point, but I don't think that approach is practical.",
                "exampleVi": "Mình hiểu ý của bạn, nhưng mình không nghĩ cách tiếp cận đó khả thi đâu."
            },
            {
                "id": "v_s8_t6_10",
                "stageId": "stage_8",
                "structId": "struct_indirect_questions_reported_speech_opinions",
                "topic": "daily",
                "level": "B1",
                "term": "master",
                "pos": "v",
                "ipa": "/ˈmæstər/",
                "vi": "làm chủ, thông thạo hoàn toàn",
                "exampleEn": "Overall, staying consistent every day is the real secret to mastering English.",
                "exampleVi": "Nhìn chung, việc giữ sự đều đặn mỗi ngày chính là bí quyết thực sự để làm chủ tiếng Anh."
            }
        ]
    });
})(window);