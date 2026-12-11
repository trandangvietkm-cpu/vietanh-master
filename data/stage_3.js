/**
 * DỮ LIỆU CHẶNG 3: HÀNH ĐỘNG ĐANG DIỄN RA & MÔ TẢ (data/stage_3.js)
 * - Gồm 7 Trạm ngữ pháp chuẩn A1–A2 (Đợt 1: Trạm 1 & Trạm 2 — Present Continuous + / - / ?)
 * - Đăng ký tự động qua window.VA_DATA_REGISTRY.registerStage('stage_3', ...)
 * - Cấu trúc thuần dữ liệu (JSON-safe) sẵn sàng chuyển đổi sang Next.js / Database.
 */

if (window.VA_DATA_REGISTRY && typeof window.VA_DATA_REGISTRY.registerStage === 'function') {
    window.VA_DATA_REGISTRY.registerStage('stage_3', {
        title: 'Chặng 3: Hành động đang diễn ra & Mô tả',
        structures: [
            // =========================================================================
            // TRẠM 1: HIỆN TẠI TIẾP DIỄN (+ / -)
            // =========================================================================
            {
                id: "struct_present_continuous_pos_neg",
                number: 13,
                stageId: "stage_3",
                stage: "Chặng 3: Hành động đang diễn ra & Mô tả",
                orderInStage: 1,
                level: "A1",
                topics: ["daily", "office", "food_shop", "travel"],
                title: "Thì Hiện tại tiếp diễn (+ / -) — Hành động đang diễn ra",
                shortName: "Hiện tại tiếp diễn (+ / -)",
                formula: "(+) S + am/is/are + V-ing  |  (-) S + am/is/are + not + V-ing",
                description: "Diễn tả hành động đang xảy ra ngay tại lúc nói hoặc sự việc đang diễn ra tạm thời trong thời gian này.",
                tips: [
                    "I + am ('m) | He, She, It + is ('s) | You, We, They + are ('re).",
                    "Phủ định: 'm not / isn't / aren't + V-ing (chú ý không bỏ động từ to be trước V-ing).",
                    "Thêm -ing: bỏ 'e' câm (make -> making), gấp đôi phụ âm cuối với từ ngắn CVC (sit -> sitting, run -> running)."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st3_01_01",
                        context: "Tình huống 1/15 • Trả lời điện thoại khi đang nấu ăn",
                        stageTag: "Chặng 3: Đang diễn ra",
                        level: "A1",
                        topic: "daily",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Nói hành động đang làm ngay lúc này với chủ ngữ 'I'.",
                        vi: "Mình đang nấu bữa tối ngay lúc này.",
                        sampleCasual: "I'm cooking dinner right now.",
                        sampleFormal: "I am cooking dinner at the moment.",
                        ipa: "/aɪm ˈkʊkɪŋ ˈdɪnər raɪt naʊ/",
                        grammarHint: "Dùng 'I'm + V-ing' (cooking) và cụm 'right now' ở cuối câu.",
                        hints: [
                            {
                                "en": "cook dinner",
                                "vi": "nấu bữa tối",
                                "hintForm": "cook dinner",
                                "lemma": "cook dinner",
                                "hintVi": "nấu bữa tối",
                                "lemmaVi": "nấu bữa tối"
                            },
                            {
                                "en": "right now",
                                "vi": "ngay lúc này",
                                "hintForm": "right now",
                                "lemma": "right now",
                                "hintVi": "ngay lúc này",
                                "lemmaVi": "ngay lúc này"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I'm making dinner right now." }
                        ],
                        keywords: ["cooking", "dinner", "right", "now"],
                        aiExplanation: {
                            "context_summary": "Câu nói cực kỳ thông dụng khi nghe điện thoại hoặc nhắn tin báo bận.",
                            "grammar_points": [
                                "Chủ ngữ 'I' đi với 'am' (rút gọn 'I'm') + động từ thêm '-ing' ('cooking').",
                                "Cụm 'right now' nhấn mạnh hành động đang diễn ra ngay giây phút này."
                            ],
                            "native_alternatives": [
                                { "en": "I'm making dinner right now.", "note_vi": "Người bản xứ rất hay dùng 'make dinner' thay cho 'cook dinner'." },
                                { "en": "I'm in the middle of cooking dinner.", "note_vi": "Nhấn mạnh mình đang làm dở tay." }
                            ],
                            "pro_tip": "Trong giao tiếp tự nhiên, luôn rút gọn 'I am' thành 'I'm' để câu nghe trôi chảy hơn."
                        }
                    },
                    {
                        id: "st3_01_02",
                        context: "Tình huống 2/15 • Báo cáo nhanh tại văn phòng",
                        stageTag: "Chặng 3: Đang diễn ra",
                        level: "A1",
                        topic: "office",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Nói về công việc đồng nghiệp đang làm ngay lúc này.",
                        vi: "Cô ấy đang gửi một email cho khách hàng.",
                        sampleCasual: "She's sending an email to the client.",
                        sampleFormal: "She is sending an email to the client.",
                        ipa: "/ʃiːz ˈsendɪŋ ən ˈiːmeɪl tə ðə ˈklaɪənt/",
                        grammarHint: "Dùng 'She's + sending' và cấu trúc 'send sth to sb'.",
                        hints: [
                            {
                                "en": "send an email",
                                "vi": "gửi một email",
                                "hintForm": "send an email",
                                "lemma": "send an email",
                                "hintVi": "gửi một email",
                                "lemmaVi": "gửi một email"
                            },
                            {
                                "en": "the client",
                                "vi": "khách hàng",
                                "hintForm": "the client",
                                "lemma": "client",
                                "hintVi": "khách hàng",
                                "lemmaVi": "khách hàng"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "She's emailing the client." }
                        ],
                        keywords: ["sending", "email", "client"],
                        aiExplanation: {
                            "context_summary": "Dùng trong môi trường công sở khi giải thích đồng nghiệp đang bận việc gì.",
                            "grammar_points": [
                                "'She is' rút gọn thành 'She's' + 'sending'.",
                                "Trước 'email' (bắt đầu bằng nguyên âm /iː/) dùng mạo từ 'an'."
                            ],
                            "native_alternatives": [
                                { "en": "She's emailing the client right now.", "note_vi": "Dùng 'email' như động từ rất gọn trong tiếng Anh công sở." }
                            ],
                            "pro_tip": "Nhớ phân biệt 'client' (khách hàng sử dụng dịch vụ chuyên môn) và 'customer' (khách mua hàng lẻ)."
                        }
                    },
                    {
                        id: "st3_01_03",
                        context: "Tình huống 3/15 • Chờ bạn ở quán cà phê",
                        stageTag: "Chặng 3: Đang diễn ra",
                        level: "A1",
                        topic: "food_shop",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Báo cho bạn biết mình đang ngồi chờ ở đâu.",
                        vi: "Mình đang đợi bạn ở quán cà phê.",
                        sampleCasual: "I'm waiting for you at the coffee shop.",
                        sampleFormal: "I am waiting for you at the cafe.",
                        ipa: "/aɪm ˈweɪtɪŋ fər juː æt ðə ˈkɒfi ʃɒp/",
                        grammarHint: "Động từ 'wait' luôn đi với giới từ 'for' trước đối tượng được chờ.",
                        hints: [
                            {
                                "en": "wait for",
                                "vi": "đợi ai đó",
                                "hintForm": "wait for",
                                "lemma": "wait for",
                                "hintVi": "đợi ai đó",
                                "lemmaVi": "đợi ai đó"
                            },
                            {
                                "en": "at the coffee shop",
                                "vi": "ở quán cà phê",
                                "hintForm": "at the coffee shop",
                                "lemma": "at the coffee shop",
                                "hintVi": "ở quán cà phê",
                                "lemmaVi": "ở quán cà phê"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I'm waiting for you at the cafe." }
                        ],
                        keywords: ["waiting", "for", "coffee", "shop"],
                        aiExplanation: {
                            "context_summary": "Câu nhắn tin quen thuộc nhất khi hẹn gặp bạn bè.",
                            "grammar_points": [
                                "Cấu trúc cố định: 'wait for someone' (đợi ai đó) — không bỏ giới từ 'for'.",
                                "Dùng giới từ 'at' trước địa điểm hẹn cụ thể ('at the coffee shop')."
                            ],
                            "native_alternatives": [
                                { "en": "I'm already at the cafe waiting for you.", "note_vi": "Nhấn mạnh mình đã đến sẵn và đang ngồi chờ." }
                            ],
                            "pro_tip": "Lỗi hay gặp nhất của người Việt là nói 'I'm waiting you' (thiếu 'for'). Hãy nhớ cụm 'wait for you' thành 1 khối."
                        }
                    },
                    {
                        id: "st3_01_04",
                        context: "Tình huống 4/15 • Miêu tả thời tiết bên ngoài",
                        stageTag: "Chặng 3: Đang diễn ra",
                        level: "A1",
                        topic: "daily",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Nói về thời tiết đang xảy ra ngay lúc này với chủ ngữ giả 'It'.",
                        vi: "Bên ngoài trời đang mưa rất to.",
                        sampleCasual: "It's raining heavily outside.",
                        sampleFormal: "It is raining heavily outside.",
                        ipa: "/ɪts ˈreɪnɪŋ ˈhevɪli ˌaʊtˈsaɪd/",
                        grammarHint: "Dùng chủ ngữ giả 'It's + raining' + trạng từ 'heavily' (hoặc 'hard').",
                        hints: [
                            {
                                "en": "It's raining",
                                "vi": "trời đang mưa",
                                "hintForm": "It's raining",
                                "lemma": "it's raining",
                                "hintVi": "trời đang mưa",
                                "lemmaVi": "trời đang mưa"
                            },
                            {
                                "en": "heavily / hard",
                                "vi": "rất to, nặng hạt",
                                "hintForm": "heavily / hard",
                                "lemma": "heavily / hard",
                                "hintVi": "rất to, nặng hạt",
                                "lemmaVi": "rất to, nặng hạt"
                            },
                            {
                                "en": "outside",
                                "vi": "bên ngoài",
                                "hintForm": "outside",
                                "lemma": "outside",
                                "hintVi": "bên ngoài",
                                "lemmaVi": "bên ngoài"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "It's raining really hard outside." }
                        ],
                        keywords: ["raining", "heavily", "outside"],
                        aiExplanation: {
                            "context_summary": "Dùng để nhắc người thân mang ô hoặc đổi kế hoạch đi chơi.",
                            "grammar_points": [
                                "Thời tiết dùng chủ ngữ giả 'It' + 'is' ('It's') + 'raining'.",
                                "Bổ nghĩa cho động từ 'rain' dùng trạng từ 'heavily' hoặc 'hard'."
                            ],
                            "native_alternatives": [
                                { "en": "It's pouring outside.", "note_vi": "Cách nói cực kỳ tự nhiên khi trời mưa như trút nước." }
                            ],
                            "pro_tip": "Không nói 'raining big'. Trong tiếng Anh, mưa to là 'raining heavily' hoặc 'raining hard'."
                        }
                    },
                    {
                        id: "st3_01_05",
                        context: "Tình huống 5/15 • Nói về việc đồng nghiệp đang họp",
                        stageTag: "Chặng 3: Đang diễn ra",
                        level: "A1",
                        topic: "office",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng chủ ngữ số nhiều 'They' với 'are + V-ing'.",
                        vi: "Họ đang họp trong phòng họp chính.",
                        sampleCasual: "They're having a meeting in the main room.",
                        sampleFormal: "They are having a meeting in the main meeting room.",
                        ipa: "/ðer ˈhævɪŋ ə ˈmiːtɪŋ ɪn ðə meɪn ruːm/",
                        grammarHint: "'have a meeting' -> bỏ 'e' khi thêm '-ing' thành 'having a meeting'.",
                        hints: [
                            {
                                "en": "have a meeting",
                                "vi": "họp",
                                "hintForm": "have a meeting",
                                "lemma": "have a meeting",
                                "hintVi": "họp",
                                "lemmaVi": "họp"
                            },
                            {
                                "en": "in the main room",
                                "vi": "trong phòng chính",
                                "hintForm": "in the main room",
                                "lemma": "in the main room",
                                "hintVi": "trong phòng chính",
                                "lemmaVi": "trong phòng chính"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "They're in a meeting right now." }
                        ],
                        keywords: ["having", "meeting", "main", "room"],
                        aiExplanation: {
                            "context_summary": "Thông báo tình trạng của nhóm đồng nghiệp tại văn phòng.",
                            "grammar_points": [
                                "'They are' rút gọn thành 'They're'.",
                                "Động từ 'have' tận cùng là 'e' câm -> bỏ 'e' trước khi thêm '-ing' thành 'having'."
                            ],
                            "native_alternatives": [
                                { "en": "They're in a meeting in the main conference room.", "note_vi": "Cụm 'be in a meeting' rất ngắn gọn và phổ biến." }
                            ],
                            "pro_tip": "Nhớ quy tắc bỏ 'e': have -> having, make -> making, write -> writing."
                        }
                    },
                    {
                        id: "st3_01_06",
                        context: "Tình huống 6/15 • Câu phủ định khi đang rảnh",
                        stageTag: "Chặng 3: Đang diễn ra",
                        level: "A1",
                        topic: "office",
                        tense: "present",
                        form: "negative",
                        explanation: "Nói mình không đang làm việc hôm nay (phủ định với 'I'm not').",
                        vi: "Hôm nay mình không đi làm.",
                        sampleCasual: "I'm not working today.",
                        sampleFormal: "I am not working today.",
                        ipa: "/aɪm nɒt ˈwɜːrkɪŋ təˈdeɪ/",
                        grammarHint: "Phủ định của 'I'm' là 'I'm not' + V-ing ('working').",
                        hints: [
                            {
                                "en": "I'm not working",
                                "vi": "mình không làm việc",
                                "hintForm": "I'm not working",
                                "lemma": "I'm not working",
                                "hintVi": "mình không làm việc",
                                "lemmaVi": "mình không làm việc"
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
                            { label: "Tự nhiên khác", en: "I have the day off today." }
                        ],
                        keywords: ["not", "working", "today"],
                        aiExplanation: {
                            "context_summary": "Dùng khi bạn nghỉ phép hoặc cuối tuần và muốn rủ bạn bè đi chơi.",
                            "grammar_points": [
                                "Phủ định Hiện tại tiếp diễn: 'I'm not' + V-ing (không có dạng rút gọn 'amn't').",
                                "Hiện tại tiếp diễn cũng dùng cho trạng thái tạm thời trong ngày hôm nay."
                            ],
                            "native_alternatives": [
                                { "en": "I'm off today.", "note_vi": "Cách nói cực ngắn gọn của người bản xứ khi được nghỉ làm." }
                            ],
                            "pro_tip": "Rất nhiều người hay dịch nhầm thành 'I don't work today' — dùng 'I'm not working today' sẽ tự nhiên hơn nhiều."
                        }
                    },
                    {
                        id: "st3_01_07",
                        context: "Tình huống 7/15 • Phủ định hành động của người khác",
                        stageTag: "Chặng 3: Đang diễn ra",
                        level: "A1",
                        topic: "daily",
                        tense: "present",
                        form: "negative",
                        explanation: "Nói ai đó không đang chú ý lắng nghe (phủ định với 'isn't').",
                        vi: "Anh ấy không đang nghe mình nói đâu.",
                        sampleCasual: "He isn't listening to me.",
                        sampleFormal: "He is not listening to me.",
                        ipa: "/hiː ˈɪznt ˈlɪsnɪŋ tə miː/",
                        grammarHint: "Dùng 'He isn't listening' và nhớ giới từ 'to' sau 'listen'.",
                        hints: [
                            {
                                "en": "isn't listening",
                                "vi": "không đang nghe",
                                "hintForm": "isn't listening",
                                "lemma": "isn't listening",
                                "hintVi": "không đang nghe",
                                "lemmaVi": "không đang nghe"
                            },
                            {
                                "en": "listen to me",
                                "vi": "nghe tôi nói",
                                "hintForm": "listen to me",
                                "lemma": "listen to me",
                                "hintVi": "nghe tôi nói",
                                "lemmaVi": "nghe tôi nói"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "He's not listening to me." }
                        ],
                        keywords: ["isn't", "listening", "to", "me"],
                        aiExplanation: {
                            "context_summary": "Dùng trong hội thoại đời thường khi thấy ai đó mải mê việc khác không chú ý.",
                            "grammar_points": [
                                "'He is not' có 2 cách rút gọn đều đúng: 'He isn't' hoặc 'He's not'.",
                                "Động từ 'listen' luôn đi với giới từ 'to' khi có tân ngữ phía sau."
                            ],
                            "native_alternatives": [
                                { "en": "He's not even paying attention.", "note_vi": "Nhấn mạnh anh ấy thậm chí chẳng buồn chú ý." }
                            ],
                            "pro_tip": "Chú ý phát âm 'listening' /ˈlɪsnɪŋ/ — chữ 't' hoàn toàn câm, không đọc là 'lít-tơn-ning'."
                        }
                    },
                    {
                        id: "st3_01_08",
                        context: "Tình huống 8/15 • Trên chuyến du lịch",
                        stageTag: "Chặng 3: Đang diễn ra",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Nói về nơi ở tạm thời trong chuyến du lịch.",
                        vi: "Chúng mình đang ở một khách sạn nhỏ gần bãi biển.",
                        sampleCasual: "We're staying at a small hotel near the beach.",
                        sampleFormal: "We are staying at a small hotel near the beach.",
                        ipa: "/wɪr ˈsteɪɪŋ æt ə smɔːl hoʊˈtel nɪr ðə biːtʃ/",
                        grammarHint: "Lưu trú tạm thời luôn dùng Hiện tại tiếp diễn: 'We're staying at...'.",
                        hints: [
                            {
                                "en": "stay at a hotel",
                                "vi": "ở tại khách sạn",
                                "hintForm": "stay at a hotel",
                                "lemma": "stay at a hotel",
                                "hintVi": "ở tại khách sạn",
                                "lemmaVi": "ở tại khách sạn"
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
                            { label: "Tự nhiên khác", en: "We're staying in a little hotel by the beach." }
                        ],
                        keywords: ["staying", "hotel", "near", "beach"],
                        aiExplanation: {
                            "context_summary": "Câu chia sẻ cực hay khi gọi điện về cho gia đình hoặc đăng trạng thái đi du lịch.",
                            "grammar_points": [
                                "Dùng Hiện tại tiếp diễn ('are staying') cho chỗ ở tạm thời, khác với chỗ ở cố định ('live').",
                                "Giới từ 'at' đi với địa điểm lưu trú ('stay at a hotel')."
                            ],
                            "native_alternatives": [
                                { "en": "We're staying at a cozy hotel right by the beach.", "note_vi": "Thêm 'cozy' (ấm cúng) và 'right by' (ngay sát) nghe rất sống động." }
                            ],
                            "pro_tip": "Phân biệt: 'I live in Hanoi' (sống lâu dài -> Hiện tại đơn) vs. 'I'm staying at a hotel' (ở tạm -> Hiện tại tiếp diễn)."
                        }
                    },
                    {
                        id: "st3_01_09",
                        context: "Tình huống 9/15 • Việc học tập trong giai đoạn này",
                        stageTag: "Chặng 3: Đang diễn ra",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Nói về một kế hoạch học tập đang diễn ra trong thời gian này.",
                        vi: "Dạo này mình đang học tiếng Anh để phục vụ công việc.",
                        sampleCasual: "I'm learning English for my job these days.",
                        sampleFormal: "I am currently learning English for my work.",
                        ipa: "/aɪm ˈlɜːrnɪŋ ˈɪŋɡlɪʃ fər maɪ dʒɒb ðiːz deɪz/",
                        grammarHint: "Dùng 'I'm learning' kết hợp cụm 'these days' (dạo này).",
                        hints: [
                            {
                                "en": "learn English",
                                "vi": "học tiếng Anh",
                                "hintForm": "learn English",
                                "lemma": "learn English",
                                "hintVi": "học tiếng Anh",
                                "lemmaVi": "học tiếng Anh"
                            },
                            {
                                "en": "for my job",
                                "vi": "cho công việc của mình",
                                "hintForm": "for my job",
                                "lemma": "for my job",
                                "hintVi": "cho công việc của mình",
                                "lemmaVi": "cho công việc của mình"
                            },
                            {
                                "en": "these days",
                                "vi": "dạo này",
                                "hintForm": "these days",
                                "lemma": "these days",
                                "hintVi": "dạo này",
                                "lemmaVi": "dạo này"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I'm studying English for work these days." }
                        ],
                        keywords: ["learning", "english", "job", "these", "days"],
                        aiExplanation: {
                            "context_summary": "Dùng để kể về một thói quen hoặc mục tiêu bạn đang theo đuổi trong giai đoạn gần đây.",
                            "grammar_points": [
                                "Hiện tại tiếp diễn không nhất thiết phải xảy ra đúng giây phút nói, mà có thể là cả một giai đoạn ('these days').",
                                "Cụm 'for my job' hoặc 'for work' đều tự nhiên."
                            ],
                            "native_alternatives": [
                                { "en": "I'm brushing up on my English for work.", "note_vi": "Dùng khi bạn đang ôn luyện, nâng cấp lại vốn tiếng Anh." }
                            ],
                            "pro_tip": "Cụm 'these days' đặt ở cuối hoặc đầu câu đều rất tự nhiên để chỉ thời gian gần đây."
                        }
                    },
                    {
                        id: "st3_01_10",
                        context: "Tình huống 10/15 • Câu phủ định với chủ ngữ số nhiều",
                        stageTag: "Chặng 3: Đang diễn ra",
                        level: "A2",
                        topic: "food_shop",
                        tense: "present",
                        form: "negative",
                        explanation: "Nói về việc cửa hàng đang không mở cửa hoặc tạm nghỉ.",
                        vi: "Họ không đang nhận đơn hàng mới ngay lúc này.",
                        sampleCasual: "They aren't taking new orders right now.",
                        sampleFormal: "They are not accepting new orders at the moment.",
                        ipa: "/ðeɪ ɑːrnt ˈteɪkɪŋ njuː ˈɔːrdərz raɪt naʊ/",
                        grammarHint: "Dùng 'They aren't taking' (bỏ 'e' ở 'take' -> 'taking').",
                        hints: [
                            {
                                "en": "aren't taking",
                                "vi": "không đang nhận",
                                "hintForm": "aren't taking",
                                "lemma": "aren't taking",
                                "hintVi": "không đang nhận",
                                "lemmaVi": "không đang nhận"
                            },
                            {
                                "en": "new orders",
                                "vi": "đơn hàng mới",
                                "hintForm": "new orders",
                                "lemma": "new orders",
                                "hintVi": "đơn hàng mới",
                                "lemmaVi": "đơn hàng mới"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "They're not taking any new orders right now." }
                        ],
                        keywords: ["aren't", "taking", "new", "orders"],
                        aiExplanation: {
                            "context_summary": "Câu rất thực tế khi đặt đồ ăn, mua sắm online hoặc hỏi dịch vụ.",
                            "grammar_points": [
                                "'They are not' rút gọn thành 'They aren't' hoặc 'They're not'.",
                                "Cụm tự nhiên trong bán hàng: 'take orders' (nhận đơn)."
                            ],
                            "native_alternatives": [
                                { "en": "They've paused new orders for now.", "note_vi": "Cách nói chuyên nghiệp khi quán/shop tạm dừng nhận đơn." }
                            ],
                            "pro_tip": "Với nhà hàng hay shop, cụm 'take orders' nghe tự nhiên hơn nhiều so với 'receive orders'."
                        }
                    },
                        {
                        id: "st3_01_11",
                        context: "Tình huống 11/15 • Làm thủ tục tại sân bay",
                        stageTag: "Chặng 3: Đang diễn ra",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Báo tin cho người nhà khi đang xếp hàng ở sân bay.",
                        vi: "Mình đang xếp hàng chờ làm thủ tục ở sân bay.",
                        sampleCasual: "I'm waiting in line to check in at the airport.",
                        sampleFormal: "I am waiting in line to check in at the airport.",
                        ipa: "/aɪm ˈweɪtɪŋ ɪn laɪn tə tʃek ɪn æt ði ˈerpɔːrt/",
                        grammarHint: "Dùng cụm 'wait in line' (xếp hàng) và 'check in' (làm thủ tục).",
                        hints: [
                            {
                                "en": "wait in line",
                                "vi": "xếp hàng",
                                "hintForm": "wait in line",
                                "lemma": "wait in line",
                                "hintVi": "xếp hàng",
                                "lemmaVi": "xếp hàng"
                            },
                            {
                                "en": "check in",
                                "vi": "làm thủ tục",
                                "hintForm": "check in",
                                "lemma": "check in",
                                "hintVi": "làm thủ tục",
                                "lemmaVi": "làm thủ tục"
                            },
                            {
                                "en": "at the airport",
                                "vi": "ở sân bay",
                                "hintForm": "at the airport",
                                "lemma": "at the airport",
                                "hintVi": "ở sân bay",
                                "lemmaVi": "ở sân bay"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I'm in line to check in at the airport." }
                        ],
                        keywords: ["waiting", "line", "check", "airport"],
                        aiExplanation: {
                            "context_summary": "Câu nhắn tin cực kỳ thực tế khi đi du lịch hoặc công tác bằng máy bay.",
                            "grammar_points": [
                                "Cụm cố định: 'wait in line' (Anh-Mỹ) hoặc 'stand in a queue' (Anh-Anh) = xếp hàng.",
                                "'check in' là cụm động từ chỉ việc làm thủ tục sân bay hoặc khách sạn."
                            ],
                            "native_alternatives": [
                                { "en": "I'm standing in the check-in line right now.", "note_vi": "Cách nói ngắn gọn, tự nhiên của người bản xứ." }
                            ],
                            "pro_tip": "Trước 'airport' (bắt đầu bằng nguyên âm), 'the' đọc là /ðiː/."
                        }
                    },
                    {
                        id: "st3_01_12",
                        context: "Tình huống 12/15 • Báo lỗi thiết bị ở công ty",
                        stageTag: "Chặng 3: Đang diễn ra",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "negative",
                        explanation: "Nói về sự cố tạm thời của máy tính trong ngày hôm nay.",
                        vi: "Hôm nay máy tính của mình không hoạt động bình thường.",
                        sampleCasual: "My computer isn't working properly today.",
                        sampleFormal: "My computer is not functioning properly today.",
                        ipa: "/maɪ kəmˈpjuːtər ˈɪznt ˈwɜːrkɪŋ ˈprɒpərli təˈdeɪ/",
                        grammarHint: "Dùng 'isn't working' + trạng từ 'properly' (đúng cách, bình thường).",
                        hints: [
                            {
                                "en": "isn't working",
                                "vi": "không hoạt động",
                                "hintForm": "isn't working",
                                "lemma": "isn't working",
                                "hintVi": "không hoạt động",
                                "lemmaVi": "không hoạt động"
                            },
                            {
                                "en": "properly",
                                "vi": "bình thường, đúng cách",
                                "hintForm": "properly",
                                "lemma": "properly",
                                "hintVi": "bình thường, đúng cách",
                                "lemmaVi": "bình thường, đúng cách"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "My laptop isn't working right today." }
                        ],
                        keywords: ["computer", "isn't", "working", "properly"],
                        aiExplanation: {
                            "context_summary": "Rất hữu ích khi nhờ bộ phận IT hỗ trợ hoặc giải thích với đồng nghiệp.",
                            "grammar_points": [
                                "'My computer' là danh từ số ít -> đi với 'isn't working'.",
                                "Trạng từ 'properly' bổ nghĩa cho động từ 'work'."
                            ],
                            "native_alternatives": [
                                { "en": "My computer is acting up today.", "note_vi": "Cụm 'act up' cực kỳ bản xứ khi máy móc dở chứng." }
                            ],
                            "pro_tip": "Khi nói đồ vật bị hỏng tạm thời, dùng 'isn't working' tự nhiên hơn 'doesn't work'."
                        }
                    },
                    {
                        id: "st3_01_13",
                        context: "Tình huống 13/15 • Khen ngợi sự tiến bộ",
                        stageTag: "Chặng 3: Đang diễn ra",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Diễn tả một sự thay đổi hoặc phát triển đang diễn ra dần dần.",
                        vi: "Tiếng Anh của bạn đang tiến bộ rất nhanh đấy.",
                        sampleCasual: "Your English is getting better really fast.",
                        sampleFormal: "Your English is improving very quickly.",
                        ipa: "/jʊr ˈɪŋɡlɪʃ ɪz ˈɡetɪŋ ˈbetər ˈrɪəli fæst/",
                        grammarHint: "Dùng 'is getting better' (đang tốt lên) hoặc 'is improving'.",
                        hints: [
                            {
                                "en": "get better",
                                "vi": "tiến bộ, tốt hơn",
                                "hintForm": "get better",
                                "lemma": "get better",
                                "hintVi": "tiến bộ, tốt hơn",
                                "lemmaVi": "tiến bộ, tốt hơn"
                            },
                            {
                                "en": "really fast",
                                "vi": "rất nhanh",
                                "hintForm": "really fast",
                                "lemma": "really fast",
                                "hintVi": "rất nhanh",
                                "lemmaVi": "rất nhanh"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Your English is improving so fast." }
                        ],
                        keywords: ["english", "getting", "better", "fast"],
                        aiExplanation: {
                            "context_summary": "Hiện tại tiếp diễn dùng rất hay để diễn tả xu hướng thay đổi, tiến bộ.",
                            "grammar_points": [
                                "'get' là động từ ngắn 1 âm tiết kết thúc bằng CVC -> gấp đôi chữ 't' thành 'getting'.",
                                "Cấu trúc 'be getting + tính từ so sánh hơn' = đang ngày càng..."
                            ],
                            "native_alternatives": [
                                { "en": "You're getting really good at English!", "note_vi": "Lời khen rất thân thiện và khích lệ." }
                            ],
                            "pro_tip": "Nhớ gấp đôi phụ âm cuối với các từ ngắn: get -> getting, sit -> sitting, run -> running."
                        }
                    },
                    {
                        id: "st3_01_14",
                        context: "Tình huống 14/15 • Thay đổi thói quen ăn uống",
                        stageTag: "Chặng 3: Đang diễn ra",
                        level: "A2",
                        topic: "food_shop",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Nói về một nỗ lực tạm thời trong tháng này.",
                        vi: "Tháng này mình đang cố gắng ăn ít đường hơn.",
                        sampleCasual: "I'm trying to eat less sugar this month.",
                        sampleFormal: "I am trying to consume less sugar this month.",
                        ipa: "/aɪm ˈtraɪɪŋ tə iːt les ˈʃʊɡər ðɪs mʌnθ/",
                        grammarHint: "Cấu trúc 'try to + V' (cố gắng làm gì) và 'less + danh từ không đếm được'.",
                        hints: [
                            {
                                "en": "try to",
                                "vi": "cố gắng",
                                "hintForm": "try to",
                                "lemma": "try to",
                                "hintVi": "cố gắng",
                                "lemmaVi": "cố gắng"
                            },
                            {
                                "en": "less sugar",
                                "vi": "ít đường hơn",
                                "hintForm": "less sugar",
                                "lemma": "less sugar",
                                "hintVi": "ít đường hơn",
                                "lemmaVi": "ít đường hơn"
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
                            { label: "Tự nhiên khác", en: "I'm cutting down on sugar this month." }
                        ],
                        keywords: ["trying", "eat", "less", "sugar", "month"],
                        aiExplanation: {
                            "context_summary": "Câu giao tiếp quen thuộc khi từ chối đồ ngọt hoặc nói về chế độ ăn lành mạnh.",
                            "grammar_points": [
                                "'I'm trying to + V nguyên mẫu' = mình đang cố gắng làm gì đó.",
                                "'sugar' không đếm được nên dùng 'less sugar' (không dùng 'fewer')."
                            ],
                            "native_alternatives": [
                                { "en": "I'm cutting back on sugar lately.", "note_vi": "'cut back on' = cắt giảm bớt, rất tự nhiên." }
                            ],
                            "pro_tip": "Động từ tận cùng là '-y' giữ nguyên 'y' khi thêm '-ing': try -> trying, study -> studying."
                        }
                    },
                    {
                        id: "st3_01_15",
                        context: "Tình huống 15/15 • Chia sẻ mục tiêu nghề nghiệp",
                        stageTag: "Chặng 3: Đang diễn ra",
                        level: "A2",
                        topic: "interview",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Giới thiệu ngắn gọn về việc tìm kiếm cơ hội mới trong phỏng vấn hoặc kết nối.",
                        vi: "Hiện tại mình đang tìm kiếm một cơ hội mới trong ngành thiết kế.",
                        sampleCasual: "I'm currently looking for a new opportunity in design.",
                        sampleFormal: "I am currently seeking a new opportunity in the design field.",
                        ipa: "/aɪm ˈkɜːrəntli ˈlʊkɪŋ fər ə njuː ˌɒpərˈtjuːnəti ɪn dɪˈzaɪn/",
                        grammarHint: "Đặt trạng từ 'currently' (hiện tại) giữa 'I'm' và 'looking for'.",
                        hints: [
                            {
                                "en": "currently",
                                "vi": "hiện tại",
                                "hintForm": "currently",
                                "lemma": "currently",
                                "hintVi": "hiện tại",
                                "lemmaVi": "hiện tại"
                            },
                            {
                                "en": "look for",
                                "vi": "tìm kiếm",
                                "hintForm": "look for",
                                "lemma": "look for",
                                "hintVi": "tìm kiếm",
                                "lemmaVi": "tìm kiếm"
                            },
                            {
                                "en": "a new opportunity",
                                "vi": "một cơ hội mới",
                                "hintForm": "a new opportunity",
                                "lemma": "a new opportunity",
                                "hintVi": "một cơ hội mới",
                                "lemmaVi": "một cơ hội mới"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "I'm looking for a new role in design right now." }
                        ],
                        keywords: ["currently", "looking", "for", "opportunity", "design"],
                        aiExplanation: {
                            "context_summary": "Câu giới thiệu rất chuyên nghiệp cho buổi phỏng vấn hoặc trò chuyện nghề nghiệp.",
                            "grammar_points": [
                                "Trạng từ 'currently' đứng sau động từ to be và trước V-ing: 'I'm currently looking for...'.",
                                "Dùng giới từ 'in' trước lĩnh vực nghề nghiệp ('in design')."
                            ],
                            "native_alternatives": [
                                { "en": "I'm open to new opportunities in design.", "note_vi": "Cách nói tinh tế khi muốn báo mình sẵn sàng đón nhận cơ hội mới." }
                            ],
                            "pro_tip": "Tránh nói 'I'm finding a new job' — 'find' là tìm thấy kết quả, còn đang trong quá trình tìm phải dùng 'look for'."
                        }
                    }
                ]
            },

            // =========================================================================
            // TRẠM 2: HIỆN TẠI TIẾP DIỄN (CÂU HỎI ?)
            // =========================================================================
            {
                id: "struct_present_continuous_question",
                number: 14,
                stageId: "stage_3",
                stage: "Chặng 3: Hành động đang diễn ra & Mô tả",
                orderInStage: 2,
                level: "A1",
                topics: ["daily", "office", "travel", "food_shop"],
                title: "Thì Hiện tại tiếp diễn (?) — Hỏi thăm đang làm gì",
                shortName: "Hiện tại tiếp diễn (?)",
                formula: "Am/Is/Are + S + V-ing?  |  Wh- + am/is/are + S + V-ing?",
                description: "Dùng để hỏi người khác đang làm gì ngay lúc này, kiểm tra tình trạng công việc hoặc gọi điện hỏi thăm.",
                tips: [
                    "Đảo 'Am / Is / Are' lên trước chủ ngữ để tạo câu hỏi Yes/No (VD: Are you working?).",
                    "Với câu hỏi có từ để hỏi (What, Where, Who, Why...), đặt từ để hỏi lên đầu: What + are + you + doing?",
                    "Trả lời ngắn: Yes, I am / No, I'm not (không rút gọn 'Yes, I'm')."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st3_02_01",
                        context: "Tình huống 1/15 • Nhắn tin hỏi thăm bạn bè",
                        stageTag: "Chặng 3: Hỏi đang làm gì",
                        level: "A1",
                        topic: "daily",
                        tense: "present",
                        form: "question",
                        explanation: "Câu hỏi mở kinh điển nhất trong giao tiếp hằng ngày.",
                        vi: "Bạn đang làm gì ngay lúc này thế?",
                        sampleCasual: "What are you doing right now?",
                        sampleFormal: "What are you doing at the moment?",
                        ipa: "/wɒt ɑːr juː ˈduːɪŋ raɪt naʊ/",
                        grammarHint: "Đặt 'What' lên đầu + 'are you' + 'doing'.",
                        hints: [
                            {
                                "en": "What are you doing",
                                "vi": "bạn đang làm gì",
                                "hintForm": "What are you doing",
                                "lemma": "what are you doing",
                                "hintVi": "bạn đang làm gì",
                                "lemmaVi": "bạn đang làm gì"
                            },
                            {
                                "en": "right now",
                                "vi": "ngay lúc này",
                                "hintForm": "right now",
                                "lemma": "right now",
                                "hintVi": "ngay lúc này",
                                "lemmaVi": "ngay lúc này"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "What are you up to right now?" }
                        ],
                        keywords: ["what", "are", "you", "doing", "now"],
                        aiExplanation: {
                            "context_summary": "Câu mở đầu tin nhắn hoặc cuộc gọi phổ biến nhất giữa bạn bè, người thân.",
                            "grammar_points": [
                                "Cấu trúc: Wh-word ('What') + 'are' + chủ ngữ ('you') + V-ing ('doing').",
                                "Luôn đảo 'are' lên trước 'you' trong câu hỏi trực tiếp."
                            ],
                            "native_alternatives": [
                                { "en": "What are you up to?", "note_vi": "Cực kỳ thân mật và tự nhiên, nghĩa là 'Cậu đang làm gì/có chuyện gì vui thế?'." }
                            ],
                            "pro_tip": "Khi nói nhanh, người bản xứ thường nối âm 'What are you' nghe gần như 'Whatcha doing?'."
                        }
                    },
                    {
                        id: "st3_02_02",
                        context: "Tình huống 2/15 • Hỏi lịch sự trước khi nói chuyện",
                        stageTag: "Chặng 3: Hỏi đang làm gì",
                        level: "A1",
                        topic: "office",
                        tense: "present",
                        form: "question",
                        explanation: "Câu hỏi Yes/No kiểm tra xem đối phương có đang bận làm việc không.",
                        vi: "Bây giờ bạn có đang làm việc không?",
                        sampleCasual: "Are you working right now?",
                        sampleFormal: "Are you working at the moment?",
                        ipa: "/ɑːr juː ˈwɜːrkɪŋ raɪt naʊ/",
                        grammarHint: "Đảo 'Are' lên đầu câu: 'Are you working...?'",
                        hints: [
                            {
                                "en": "Are you working",
                                "vi": "bạn có đang làm việc không",
                                "hintForm": "Are you working",
                                "lemma": "are you working",
                                "hintVi": "bạn có đang làm việc không",
                                "lemmaVi": "bạn có đang làm việc không"
                            },
                            {
                                "en": "right now",
                                "vi": "bây giờ",
                                "hintForm": "right now",
                                "lemma": "right now",
                                "hintVi": "bây giờ",
                                "lemmaVi": "bây giờ"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Are you busy working right now?" }
                        ],
                        keywords: ["are", "you", "working", "now"],
                        aiExplanation: {
                            "context_summary": "Rất lịch sự khi gọi điện cho bạn hoặc đồng nghiệp để tránh làm phiền.",
                            "grammar_points": [
                                "Câu hỏi Yes/No: Đảo 'Are' lên trước 'you' + 'working'.",
                                "Trả lời ngắn: 'Yes, I am.' hoặc 'No, I'm not.'"
                            ],
                            "native_alternatives": [
                                { "en": "Are you in the middle of something?", "note_vi": "Nghĩa là 'Bạn có đang làm dở việc gì không?' — rất tinh tế." }
                            ],
                            "pro_tip": "Không bao giờ trả lời ngắn là 'Yes, I'm' — luôn nói đầy đủ 'Yes, I am'."
                        }
                    },
                    {
                        id: "st3_02_03",
                        context: "Tình huống 3/15 • Gặp người quen trên đường",
                        stageTag: "Chặng 3: Hỏi đang làm gì",
                        level: "A1",
                        topic: "daily",
                        tense: "present",
                        form: "question",
                        explanation: "Hỏi ai đó đang đi đâu với 'Where'.",
                        vi: "Bạn đang đi đâu vậy?",
                        sampleCasual: "Where are you going?",
                        sampleFormal: "Where are you heading?",
                        ipa: "/wer ɑːr juː ˈɡoʊɪŋ/",
                        grammarHint: "Cấu trúc: 'Where + are + you + going?'",
                        hints: [
                            {
                                "en": "Where",
                                "vi": "ở đâu / đi đâu",
                                "hintForm": "Where",
                                "lemma": "where",
                                "hintVi": "ở đâu / đi đâu",
                                "lemmaVi": "ở đâu / đi đâu"
                            },
                            {
                                "en": "are you going",
                                "vi": "bạn đang đi",
                                "hintForm": "are you going",
                                "lemma": "are you going",
                                "hintVi": "bạn đang đi",
                                "lemmaVi": "bạn đang đi"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Where are you heading?" }
                        ],
                        keywords: ["where", "are", "you", "going"],
                        aiExplanation: {
                            "context_summary": "Câu chào hỏi thân mật khi tình cờ gặp bạn bè hay đồng nghiệp ngoài đường.",
                            "grammar_points": [
                                "Từ để hỏi 'Where' + 'are you' + 'going'.",
                                "Không cần thêm giới từ 'to' ở cuối câu."
                            ],
                            "native_alternatives": [
                                { "en": "Where are you off to?", "note_vi": "Cách nói rất bản xứ, thân thiện khi thấy ai đó chuẩn bị ra ngoài." }
                            ],
                            "pro_tip": "Động từ 'head' ('Where are you heading?') là từ cực kỳ phổ biến thay cho 'go' trong giao tiếp hàng ngày."
                        }
                    },
                    {
                        id: "st3_02_04",
                        context: "Tình huống 4/15 • Hỏi về đồng nghiệp tại công ty",
                        stageTag: "Chặng 3: Hỏi đang làm gì",
                        level: "A1",
                        topic: "office",
                        tense: "present",
                        form: "question",
                        explanation: "Câu hỏi Yes/No với ngôi thứ ba số ít 'Is he/she...'.",
                        vi: "Anh ấy có đang nói chuyện điện thoại không?",
                        sampleCasual: "Is he talking on the phone?",
                        sampleFormal: "Is he speaking on the phone at the moment?",
                        ipa: "/ɪz hiː ˈtɔːkɪŋ ɒn ðə foʊn/",
                        grammarHint: "Đảo 'Is' lên đầu câu và dùng cụm 'on the phone'.",
                        hints: [
                            {
                                "en": "Is he talking",
                                "vi": "anh ấy có đang nói chuyện không",
                                "hintForm": "Is he talking",
                                "lemma": "is he talking",
                                "hintVi": "anh ấy có đang nói chuyện không",
                                "lemmaVi": "anh ấy có đang nói chuyện không"
                            },
                            {
                                "en": "on the phone",
                                "vi": "trên điện thoại",
                                "hintForm": "on the phone",
                                "lemma": "on the phone",
                                "hintVi": "trên điện thoại",
                                "lemmaVi": "trên điện thoại"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Is he on the phone right now?" }
                        ],
                        keywords: ["is", "he", "talking", "on", "phone"],
                        aiExplanation: {
                            "context_summary": "Dùng khi bạn muốn gặp sếp hoặc đồng nghiệp nhưng muốn hỏi trước xem họ có đang nghe điện thoại không.",
                            "grammar_points": [
                                "Chủ ngữ 'he' -> đảo 'Is' lên đầu: 'Is he talking...?'",
                                "Cụm giới từ cố định: 'on the phone' (không dùng 'in the phone')."
                            ],
                            "native_alternatives": [
                                { "en": "Is he on a call right now?", "note_vi": "Rất phổ biến trong văn phòng khi ai đó đang họp/gọi điện." }
                            ],
                            "pro_tip": "Ghi nhớ cụm 'on the phone' / 'on a call' — luôn dùng giới từ 'on'."
                        }
                    },
                    {
                        id: "st3_02_05",
                        context: "Tình huống 5/15 • Hỏi tại quán ăn",
                        stageTag: "Chặng 3: Hỏi đang làm gì",
                        level: "A1",
                        topic: "food_shop",
                        tense: "present",
                        form: "question",
                        explanation: "Hỏi bạn mình đang ăn hoặc uống món gì.",
                        vi: "Bạn đang uống gì trông ngon thế?",
                        sampleCasual: "What are you drinking? It looks good.",
                        sampleFormal: "What are you drinking? It looks delicious.",
                        ipa: "/wɒt ɑːr juː ˈdrɪŋkɪŋ ɪt lʊks ɡʊd/",
                        grammarHint: "Vế 1 dùng Hiện tại tiếp diễn ('What are you drinking?'), vế 2 dùng 'It looks good'.",
                        hints: [
                            {
                                "en": "What are you drinking?",
                                "vi": "bạn đang uống gì?",
                                "hintForm": "What are you drinking?",
                                "lemma": "what are you drinking",
                                "hintVi": "bạn đang uống gì?",
                                "lemmaVi": "bạn đang uống gì?"
                            },
                            {
                                "en": "It looks good",
                                "vi": "trông ngon đấy",
                                "hintForm": "It looks good",
                                "lemma": "it looks good",
                                "hintVi": "trông ngon đấy",
                                "lemmaVi": "trông ngon đấy"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "What are you having? It looks tasty." }
                        ],
                        keywords: ["what", "drinking", "looks", "good"],
                        aiExplanation: {
                            "context_summary": "Câu bắt chuyện rất tự nhiên khi đi cà phê hoặc ăn trưa cùng bạn bè.",
                            "grammar_points": [
                                "'What are you drinking?' hỏi hành động đang diễn ra.",
                                "'look' (trông có vẻ) là động từ chỉ cảm giác nên chia Hiện tại đơn ('It looks good'), không dùng 'is looking'."
                            ],
                            "native_alternatives": [
                                { "en": "Ooh, what's that you're drinking?", "note_vi": "Rất tự nhiên, thân thiện khi tò mò về đồ uống của bạn." }
                            ],
                            "pro_tip": "Người bản xứ rất hay dùng 'What are you having?' cho cả đồ ăn lẫn đồ uống."
                        }
                    },
                    {
                        id: "st3_02_06",
                        context: "Tình huống 6/15 • Thấy ai đó đang tìm đồ",
                        stageTag: "Chặng 3: Hỏi đang làm gì",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "question",
                        explanation: "Hỏi ai đó đang tìm kiếm thứ gì với cụm động từ 'look for'.",
                        vi: "Bạn đang tìm cái gì vậy?",
                        sampleCasual: "What are you looking for?",
                        sampleFormal: "What are you looking for?",
                        ipa: "/wɒt ɑːr juː ˈlʊkɪŋ fɔːr/",
                        grammarHint: "Dùng cụm 'look for' (tìm kiếm), giữ giới từ 'for' ở cuối câu hỏi.",
                        hints: [
                            {
                                "en": "look for",
                                "vi": "tìm kiếm",
                                "hintForm": "look for",
                                "lemma": "look for",
                                "hintVi": "tìm kiếm",
                                "lemmaVi": "tìm kiếm"
                            },
                            {
                                "en": "What are you looking for?",
                                "vi": "bạn đang tìm gì vậy?",
                                "hintForm": "What are you looking for?",
                                "lemma": "what are you looking for",
                                "hintVi": "bạn đang tìm gì vậy?",
                                "lemmaVi": "bạn đang tìm gì vậy?"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Are you looking for something?" }
                        ],
                        keywords: ["what", "looking", "for"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi cực kỳ hữu ích khi muốn giúp ai đó đang loay hoay tìm đồ hoặc tìm sản phẩm trong cửa hàng.",
                            "grammar_points": [
                                "Cụm động từ 'look for' = tìm kiếm.",
                                "Trong câu hỏi với 'What', giới từ 'for' được đặt ở cuối câu: 'What are you looking for?'."
                            ],
                            "native_alternatives": [
                                { "en": "Can I help you find something?", "note_vi": "Câu nhân viên bán hàng thường hỏi khách một cách lịch sự." }
                            ],
                            "pro_tip": "Phân biệt: 'look at' (nhìn vào) vs. 'look for' (tìm kiếm) vs. 'look after' (chăm sóc)."
                        }
                    },
                    {
                        id: "st3_02_07",
                        context: "Tình huống 7/15 • Hỏi lý do với 'Why'",
                        stageTag: "Chặng 3: Hỏi đang làm gì",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "question",
                        explanation: "Hỏi lý do tại sao ai đó đang làm một việc ngay lúc này.",
                        vi: "Sao bạn lại cười thế?",
                        sampleCasual: "Why are you smiling?",
                        sampleFormal: "Why are you smiling?",
                        ipa: "/waɪ ɑːr juː ˈsmaɪlɪŋ/",
                        grammarHint: "'smile' bỏ 'e' thêm '-ing' -> 'smiling'. Đặt 'Why' lên đầu câu.",
                        hints: [
                            {
                                "en": "Why",
                                "vi": "tại sao",
                                "hintForm": "Why",
                                "lemma": "why",
                                "hintVi": "tại sao",
                                "lemmaVi": "tại sao"
                            },
                            {
                                "en": "smiling",
                                "vi": "đang mỉm cười",
                                "hintForm": "smiling",
                                "lemma": "smile",
                                "hintVi": "đang mỉm cười",
                                "lemmaVi": "cười"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Why are you laughing?" }
                        ],
                        keywords: ["why", "are", "you", "smiling"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi thân mật khi thấy bạn bè tự dưng mỉm cười một mình.",
                            "grammar_points": [
                                "Cấu trúc: 'Why + are + you + V-ing?'",
                                "'smile' tận cùng là 'e' câm -> bỏ 'e' thành 'smiling'."
                            ],
                            "native_alternatives": [
                                { "en": "What are you smiling about?", "note_vi": "Nghĩa là 'Bạn đang cười chuyện gì thế?', nghe rất tự nhiên." }
                            ],
                            "pro_tip": "'smile' là mỉm cười (không thành tiếng), còn 'laugh' là cười thành tiếng."
                        }
                    },
                    {
                        id: "st3_02_08",
                        context: "Tình huống 8/15 • Hỏi về thời tiết ở nơi khác",
                        stageTag: "Chặng 3: Hỏi đang làm gì",
                        level: "A1",
                        topic: "travel",
                        tense: "present",
                        form: "question",
                        explanation: "Gọi điện hỏi thăm thời tiết hiện tại ở một thành phố khác.",
                        vi: "Ở Hà Nội bây giờ trời có đang mưa không?",
                        sampleCasual: "Is it raining in Hanoi right now?",
                        sampleFormal: "Is it currently raining in Hanoi?",
                        ipa: "/ɪz ɪt ˈreɪnɪŋ ɪn hæˈnɔɪ raɪt naʊ/",
                        grammarHint: "Đảo 'Is' lên trước chủ ngữ giả 'it': 'Is it raining...?'",
                        hints: [
                            {
                                "en": "Is it raining",
                                "vi": "trời có đang mưa không",
                                "hintForm": "Is it raining",
                                "lemma": "is it raining",
                                "hintVi": "trời có đang mưa không",
                                "lemmaVi": "trời có đang mưa không"
                            },
                            {
                                "en": "in Hanoi",
                                "vi": "ở Hà Nội",
                                "hintForm": "in Hanoi",
                                "lemma": "in Hanoi",
                                "hintVi": "ở Hà Nội",
                                "lemmaVi": "ở Hà Nội"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Is it raining over there right now?" }
                        ],
                        keywords: ["is", "it", "raining", "hanoi"],
                        aiExplanation: {
                            "context_summary": "Dùng khi gọi điện cho người thân hoặc chuẩn bị bay/di chuyển đến thành phố khác.",
                            "grammar_points": [
                                "Câu hỏi Yes/No về thời tiết: 'Is it + V-ing?'",
                                "Dùng giới từ 'in' trước tên thành phố ('in Hanoi')."
                            ],
                            "native_alternatives": [
                                { "en": "Is it raining where you are?", "note_vi": "Hỏi chung 'Chỗ bạn đang ở có mưa không?'." }
                            ],
                            "pro_tip": "Nhớ luôn phải có chủ ngữ giả 'it' — không nói 'Is raining in Hanoi?'."
                        }
                    },
                    {
                        id: "st3_02_09",
                        context: "Tình huống 9/15 • Hỏi ai đang gọi điện / gõ cửa",
                        stageTag: "Chặng 3: Hỏi đang làm gì",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "question",
                        explanation: "Hỏi với 'Who' khi chưa biết đối tượng thực hiện hành động.",
                        vi: "Bạn đang nói chuyện với ai thế?",
                        sampleCasual: "Who are you talking to?",
                        sampleFormal: "Who are you speaking with?",
                        ipa: "/huː ɑːr juː ˈtɔːkɪŋ tuː/",
                        grammarHint: "Dùng 'Who + are + you + talking to?' (giữ giới từ 'to' ở cuối câu).",
                        hints: [
                            {
                                "en": "Who",
                                "vi": "ai",
                                "hintForm": "Who",
                                "lemma": "who",
                                "hintVi": "ai",
                                "lemmaVi": "ai"
                            },
                            {
                                "en": "talk to",
                                "vi": "nói chuyện với",
                                "hintForm": "talk to",
                                "lemma": "talk to",
                                "hintVi": "nói chuyện với",
                                "lemmaVi": "nói chuyện với"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Who are you chatting with?" }
                        ],
                        keywords: ["who", "are", "you", "talking", "to"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi thông dụng trong đời sống và công việc khi thấy ai đó đang nhắn tin hoặc gọi điện.",
                            "grammar_points": [
                                "Cụm 'talk to someone' -> khi hỏi với 'Who', giới từ 'to' nằm ở cuối câu.",
                                "Có thể dùng 'talking to' hoặc 'talking with' đều tự nhiên."
                            ],
                            "native_alternatives": [
                                { "en": "Who's on the phone?", "note_vi": "Hỏi nhanh 'Ai gọi điện thế?' khi thấy người khác đang cầm máy." }
                            ],
                            "pro_tip": "Trong văn nói hiện đại, luôn dùng 'Who are you talking to?' thay vì 'To whom are you talking?' (quá cứng nhắc)."
                        }
                    },
                    {
                        id: "st3_02_10",
                        context: "Tình huống 10/15 • Hỏi tiến độ dự án với đồng nghiệp",
                        stageTag: "Chặng 3: Hỏi đang làm gì",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "question",
                        explanation: "Hỏi đồng nghiệp hiện tại đang phụ trách dự án nào.",
                        vi: "Dạo này bạn đang làm dự án nào thế?",
                        sampleCasual: "What project are you working on these days?",
                        sampleFormal: "Which project are you currently working on?",
                        ipa: "/wɒt ˈprɒdʒekt ɑːr juː ˈwɜːrkɪŋ ɒn ðiːz deɪz/",
                        grammarHint: "Dùng cụm 'work on a project' (làm một dự án), giữ giới từ 'on' sau 'working'.",
                        hints: [
                            {
                                "en": "What project",
                                "vi": "dự án nào",
                                "hintForm": "What project",
                                "lemma": "what project",
                                "hintVi": "dự án nào",
                                "lemmaVi": "dự án nào"
                            },
                            {
                                "en": "work on",
                                "vi": "làm việc trên (dự án)",
                                "hintForm": "work on",
                                "lemma": "work on",
                                "hintVi": "làm việc trên (dự án)",
                                "lemmaVi": "làm việc trên (dự án)"
                            },
                            {
                                "en": "these days",
                                "vi": "dạo này",
                                "hintForm": "these days",
                                "lemma": "these days",
                                "hintVi": "dạo này",
                                "lemmaVi": "dạo này"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "What are you working on at the moment?" }
                        ],
                        keywords: ["project", "working", "on", "these", "days"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi giao tiếp công sở cực kỳ tự nhiên khi hỏi thăm đồng nghiệp hoặc bạn bè làm cùng ngành.",
                            "grammar_points": [
                                "Cụm động từ cố định: 'work on + dự án/nhiệm vụ'.",
                                "'What project' đi liền nhau thành cụm từ để hỏi ở đầu câu."
                            ],
                            "native_alternatives": [
                                { "en": "What's keeping you busy these days?", "note_vi": "Cách hỏi thân mật kiểu bản xứ: 'Dạo này bạn đang bận rộn với việc gì thế?'." }
                            ],
                            "pro_tip": "Nhớ dùng 'work on a project' (không dịch từng chữ là 'do a project')."
                        }
                    },
                    {
                        id: "st3_02_11",
                        context: "Tình huống 11/15 • Hỏi thăm sở thích đọc sách",
                        stageTag: "Chặng 3: Hỏi đang làm gì",
                        level: "A1",
                        topic: "daily",
                        tense: "present",
                        form: "question",
                        explanation: "Hỏi bạn bè dạo này đang đọc cuốn sách nào.",
                        vi: "Bạn đang đọc cuốn sách nào thế?",
                        sampleCasual: "What book are you reading?",
                        sampleFormal: "Which book are you reading at the moment?",
                        ipa: "/wɒt bʊk ɑːr juː ˈriːdɪŋ/",
                        grammarHint: "Đặt cụm 'What book' lên đầu câu + 'are you reading?'.",
                        hints: [
                            {
                                "en": "What book",
                                "vi": "cuốn sách nào",
                                "hintForm": "What book",
                                "lemma": "what book",
                                "hintVi": "cuốn sách nào",
                                "lemmaVi": "cuốn sách nào"
                            },
                            {
                                "en": "are you reading",
                                "vi": "bạn đang đọc",
                                "hintForm": "are you reading",
                                "lemma": "are you reading",
                                "hintVi": "bạn đang đọc",
                                "lemmaVi": "bạn đang đọc"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "What are you reading these days?" }
                        ],
                        keywords: ["what", "book", "are", "you", "reading"],
                        aiExplanation: {
                            "context_summary": "Câu mở chuyện rất hay khi thấy ai đó đang cầm sách hoặc hỏi thăm dạo này họ đọc gì.",
                            "grammar_points": [
                                "'What + danh từ' ('What book') đóng vai trò cụm từ để hỏi ở đầu câu.",
                                "Tiếp theo đảo 'are' lên trước chủ ngữ 'you' + 'reading'."
                            ],
                            "native_alternatives": [
                                { "en": "Reading anything good lately?", "note_vi": "Cách hỏi thân mật kiểu bản xứ: 'Dạo này có đọc gì hay không?'." }
                            ],
                            "pro_tip": "Phát âm 'reading' là /ˈriːdɪŋ/ (âm /iː/ dài)."
                        }
                    },
                    {
                        id: "st3_02_12",
                        context: "Tình huống 12/15 • Hỏi chỗ ở khi bạn đi du lịch",
                        stageTag: "Chặng 3: Hỏi đang làm gì",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "question",
                        explanation: "Hỏi bạn mình đang lưu trú ở đâu trong chuyến đi.",
                        vi: "Bạn đang ở đâu trong chuyến đi Đà Nẵng thế?",
                        sampleCasual: "Where are you staying on your Da Nang trip?",
                        sampleFormal: "Where are you staying during your trip to Da Nang?",
                        ipa: "/wer ɑːr juː ˈsteɪɪŋ ɒn jʊr dɑː næŋ trɪp/",
                        grammarHint: "Dùng 'Where are you staying' cho chỗ ở tạm thời khi đi du lịch.",
                        hints: [
                            {
                                "en": "Where are you staying",
                                "vi": "bạn đang ở đâu",
                                "hintForm": "Where are you staying",
                                "lemma": "where are you staying",
                                "hintVi": "bạn đang ở đâu",
                                "lemmaVi": "bạn đang ở đâu"
                            },
                            {
                                "en": "on your trip",
                                "vi": "trong chuyến đi của bạn",
                                "hintForm": "on your trip",
                                "lemma": "on your trip",
                                "hintVi": "trong chuyến đi của bạn",
                                "lemmaVi": "trong chuyến đi của bạn"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Where are you staying in Da Nang?" }
                        ],
                        keywords: ["where", "staying", "da", "nang", "trip"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi tự nhiên khi bạn bè đang đi du lịch hoặc công tác xa.",
                            "grammar_points": [
                                "Hỏi chỗ ở tạm thời luôn dùng 'stay' ở Hiện tại tiếp diễn ('Where are you staying?').",
                                "Giới từ 'on' đi với 'trip' ('on your trip')."
                            ],
                            "native_alternatives": [
                                { "en": "Which hotel are you staying at?", "note_vi": "Hỏi cụ thể tên khách sạn bạn đang ở." }
                            ],
                            "pro_tip": "Không dùng 'Where are you living?' khi hỏi người đang đi du lịch."
                        }
                    },
                    {
                        id: "st3_02_13",
                        context: "Tình huống 13/15 • Xin mượn ghế ở quán cà phê",
                        stageTag: "Chặng 3: Hỏi đang làm gì",
                        level: "A2",
                        topic: "food_shop",
                        tense: "present",
                        form: "question",
                        explanation: "Hỏi lịch sự xem ai đó có đang dùng chiếc ghế trống bên cạnh không.",
                        vi: "Bạn có đang dùng chiếc ghế này không?",
                        sampleCasual: "Are you using this chair?",
                        sampleFormal: "Excuse me, are you using this chair?",
                        ipa: "/ɑːr juː ˈjuːzɪŋ ðɪs tʃer/",
                        grammarHint: "'use' bỏ 'e' thêm '-ing' thành 'using'. Đảo 'Are' lên đầu câu.",
                        hints: [
                            {
                                "en": "Are you using",
                                "vi": "bạn có đang dùng không",
                                "hintForm": "Are you using",
                                "lemma": "are you using",
                                "hintVi": "bạn có đang dùng không",
                                "lemmaVi": "bạn có đang dùng không"
                            },
                            {
                                "en": "this chair",
                                "vi": "chiếc ghế này",
                                "hintForm": "this chair",
                                "lemma": "this chair",
                                "hintVi": "chiếc ghế này",
                                "lemmaVi": "chiếc ghế này"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Is anyone sitting here?" }
                        ],
                        keywords: ["are", "you", "using", "this", "chair"],
                        aiExplanation: {
                            "context_summary": "Câu giao tiếp thực tế cực kỳ cần thiết ở quán cà phê, nhà hàng hoặc phòng chờ.",
                            "grammar_points": [
                                "Động từ 'use' bỏ 'e' câm -> 'using'.",
                                "Thêm 'Excuse me,' ở đầu câu để hỏi người lạ thật lịch sự."
                            ],
                            "native_alternatives": [
                                { "en": "Mind if I take this chair?", "note_vi": "Cách hỏi rất lịch sự và tự nhiên của người bản xứ." }
                            ],
                            "pro_tip": "Phát âm 'using' là /ˈjuːzɪŋ/ (âm /z/, không phải /s/)."
                        }
                    },
                    {
                        id: "st3_02_14",
                        context: "Tình huống 14/15 • Hỏi thông tin cuộc họp",
                        stageTag: "Chặng 3: Hỏi đang làm gì",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "question",
                        explanation: "Hỏi xem ai là người chủ trì cuộc họp sắp diễn ra chiều nay.",
                        vi: "Chiều nay ai phụ trách buổi họp thế?",
                        sampleCasual: "Who's leading the meeting this afternoon?",
                        sampleFormal: "Who is leading the meeting this afternoon?",
                        ipa: "/huːz ˈliːdɪŋ ðə ˈmiːtɪŋ ðɪs ˌæftərˈnuːn/",
                        grammarHint: "Khi 'Who' làm chủ ngữ, chia động từ ngôi thứ 3 số ít: 'Who's + V-ing?'.",
                        hints: [
                            {
                                "en": "Who's leading",
                                "vi": "ai phụ trách / dẫn dắt",
                                "hintForm": "Who's leading",
                                "lemma": "who's leading",
                                "hintVi": "ai phụ trách / dẫn dắt",
                                "lemmaVi": "ai phụ trách / dẫn dắt"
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
                                "en": "this afternoon",
                                "vi": "chiều nay",
                                "hintForm": "this afternoon",
                                "lemma": "this afternoon",
                                "hintVi": "chiều nay",
                                "lemmaVi": "chiều nay"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Who's running the meeting this afternoon?" }
                        ],
                        keywords: ["who", "leading", "meeting", "afternoon"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi quen thuộc nơi công sở trước mỗi cuộc họp nhóm.",
                            "grammar_points": [
                                "Khi 'Who' đóng vai trò chủ ngữ, luôn chia với 'is' ('Who's') + V-ing.",
                                "Hiện tại tiếp diễn còn dùng để hỏi về kế hoạch đã ấn định trong ngày ('this afternoon')."
                            ],
                            "native_alternatives": [
                                { "en": "Who's in charge of today's meeting?", "note_vi": "Dùng cụm 'be in charge of' (chịu trách nhiệm)." }
                            ],
                            "pro_tip": "Trong môi trường công sở, 'lead a meeting' hoặc 'run a meeting' nghe rất chuyên nghiệp."
                        }
                    },
                    {
                        id: "st3_02_15",
                        context: "Tình huống 15/15 • Câu hỏi trong buổi phỏng vấn",
                        stageTag: "Chặng 3: Hỏi đang làm gì",
                        level: "A2",
                        topic: "interview",
                        tense: "present",
                        form: "question",
                        explanation: "Hỏi ứng viên hoặc đồng nghiệp xem họ có đang trau dồi kỹ năng mới nào không.",
                        vi: "Hiện tại bạn có đang học thêm kỹ năng mới nào không?",
                        sampleCasual: "Are you learning any new skills at the moment?",
                        sampleFormal: "Are you currently learning any new skills?",
                        ipa: "/ɑːr juː ˈlɜːrnɪŋ ˈeni njuː skɪlz æt ðə ˈmoʊmənt/",
                        grammarHint: "Trong câu hỏi dùng 'any' trước danh từ số nhiều ('any new skills').",
                        hints: [
                            {
                                "en": "Are you learning",
                                "vi": "bạn có đang học không",
                                "hintForm": "Are you learning",
                                "lemma": "are you learning",
                                "hintVi": "bạn có đang học không",
                                "lemmaVi": "bạn có đang học không"
                            },
                            {
                                "en": "any new skills",
                                "vi": "kỹ năng mới nào",
                                "hintForm": "any new skills",
                                "lemma": "any new skills",
                                "hintVi": "kỹ năng mới nào",
                                "lemmaVi": "kỹ năng mới nào"
                            },
                            {
                                "en": "at the moment",
                                "vi": "hiện tại",
                                "hintForm": "at the moment",
                                "lemma": "at the moment",
                                "hintVi": "hiện tại",
                                "lemmaVi": "hiện tại"
                            }
                        ],
                        alternatives: [
                            { label: "Tự nhiên khác", en: "Are you picking up any new skills these days?" }
                        ],
                        keywords: ["learning", "any", "new", "skills", "moment"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi rất hay gặp trong phỏng vấn tuyển dụng để đánh giá tinh thần cầu tiến.",
                            "grammar_points": [
                                "Dùng 'any' trong câu hỏi với danh từ số nhiều ('any new skills').",
                                "Cụm 'at the moment' lịch sự hơn một chút so với 'right now'."
                            ],
                            "native_alternatives": [
                                { "en": "What new skills are you working on right now?", "note_vi": "Câu hỏi mở giúp ứng viên chia sẻ chi tiết hơn." }
                            ],
                            "pro_tip": "Nhớ thêm 's' vào 'skills' vì sau 'any' với danh từ đếm được luôn dùng dạng số nhiều."
                        }
                    } 
                ]
            },
            // =========================================================================
            // TRẠM 3: HIỆN TẠI ĐƠN VS. HIỆN TẠI TIẾP DIỄN
            // =========================================================================
            {
                id: "struct_present_simple_vs_continuous",
                number: 15,
                stageId: "stage_3",
                stage: "Chặng 3: Hành động đang diễn ra & Mô tả",
                orderInStage: 3,
                level: "A2",
                topics: ["daily", "office", "food_shop", "travel", "interview"],
                title: "Hiện tại đơn vs. Hiện tại tiếp diễn — Thói quen & Đang diễn ra",
                shortName: "HTĐ vs. HTTD",
                formula: "HTĐ (thói quen/sự thật): S + V(s/es)  |  HTTD (lúc này/tạm thời): S + am/is/are + V-ing",
                description: "Phân biệt rõ thói quen lặp lại, công việc cố định (Hiện tại đơn) với hành động đang xảy ra ngay lúc nói hoặc tình huống tạm thời (Hiện tại tiếp diễn).",
                tips: [
                    "Thói quen hằng ngày (usually, every day, normally, on weekends) -> dùng Hiện tại đơn: S + V(s/es) / don't / doesn't + V.",
                    "Đang xảy ra lúc này hoặc tạm thời (right now, today, this week, these days) -> dùng Hiện tại tiếp diễn: S + am/is/are + V-ing.",
                    "Cẩn thận nhóm động từ trạng thái (know, understand, want, need, like, love): KHÔNG thêm '-ing' kể cả khi nói về cảm giác ngay lúc này."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st3_03_01",
                        context: "Tình huống 1/15 • So sánh thói quen uống buổi sáng với hôm nay",
                        stageTag: "Chặng 3: Thói quen vs. Lúc này",
                        level: "A1",
                        topic: "food_shop",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Đối chiếu thói quen thường ngày (usually + HTĐ) với ngoại lệ hôm nay (today + HTTD).",
                        vi: "Bình thường mình uống trà, nhưng hôm nay mình đang uống cà phê.",
                        sampleCasual: "I usually drink tea, but today I'm drinking coffee.",
                        sampleFormal: "I usually drink tea, but today I am drinking coffee.",
                        ipa: "/aɪ ˈjuːʒuəli drɪŋk tiː bʌt təˈdeɪ aɪm ˈdrɪŋkɪŋ ˈkɔːfi/",
                        grammarHint: "Vế 1 chỉ thói quen ('usually') -> chia Hiện tại đơn ('drink'). Vế 2 chỉ ngoại lệ đang diễn ra hôm nay ('today') -> chia Hiện tại tiếp diễn ('I'm drinking').",
                        buildSteps: [
                            "Bình thường mình uống trà",
                            "nhưng hôm nay",
                            "mình đang uống cà phê"
                        ],
                        sentenceFrame: "I [thường] [uống] tea, but today I'm [đang uống] coffee.",
                        hints: [
                            {
                                "en": "usually",
                                "vi": "thường, bình thường",
                                "hintForm": "usually",
                                "lemma": "usually",
                                "hintVi": "thường, bình thường",
                                "lemmaVi": "thường, bình thường"
                            },
                            {
                                "en": "tea",
                                "vi": "trà",
                                "hintForm": "tea",
                                "lemma": "tea",
                                "hintVi": "trà",
                                "lemmaVi": "trà"
                            },
                            {
                                "en": "coffee",
                                "vi": "cà phê",
                                "hintForm": "coffee",
                                "lemma": "coffee",
                                "hintVi": "cà phê",
                                "lemmaVi": "cà phê"
                            }
                        ],
                        alternatives: [
                            { label: "Đầy đủ", en: "I usually drink tea, but today I am drinking coffee.", speakable: "I usually drink tea, but today I am drinking coffee." },
                            { label: "Tự nhiên khác", en: "I usually drink tea, but I'm having coffee today.", speakable: "I usually drink tea, but I'm having coffee today." }
                        ],
                        keywords: ["usually", "drink", "tea", "today", "drinking", "coffee"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu kinh điển nhất để luyện phản xạ chuyển đổi giữa Hiện tại đơn và Hiện tại tiếp diễn trong cùng một câu.",
                            "grammar_points": [
                                "Trạng từ tần suất 'usually' đứng trước động từ thường ('usually drink').",
                                "Liên từ 'but' nối vế đối lập với ngoại lệ tạm thời 'today' dùng Hiện tại tiếp diễn ('I'm drinking')."
                            ],
                            "native_alternatives": [
                                { "en": "I normally have tea, but I'm having coffee today.", "note_vi": "Người bản xứ rất hay dùng 'have' thay cho 'drink/eat'." },
                                { "en": "I'm usually a tea person, but I'm drinking coffee today.", "note_vi": "Cách nói rất tự nhiên khi kể gu đồ uống của mình." }
                            ],
                            "pro_tip": "Khi thấy cặp dấu hiệu đối lập 'usually ... but today ...', hãy bật ngay công tắc: Vế 1 chia Hiện tại đơn, Vế 2 chia Hiện tại tiếp diễn."
                        }
                    },
                    {
                        id: "st3_03_02",
                        context: "Tình huống 2/15 • Thay đổi phương tiện đi làm hôm nay",
                        stageTag: "Chặng 3: Thói quen vs. Lúc này",
                        level: "A1",
                        topic: "office",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Đối chiếu thói quen đi làm hằng ngày với cách di chuyển tạm thời hôm nay.",
                        vi: "Mỗi ngày mình đi làm bằng xe buýt, nhưng hôm nay mình đang đi bộ.",
                        sampleCasual: "I take the bus to work every day, but today I'm walking.",
                        sampleFormal: "I take the bus to work every day, but today I am walking.",
                        ipa: "/aɪ teɪk ðə bʌs tə wɜːrk ˈevri deɪ bʌt təˈdeɪ aɪm ˈwɔːkɪŋ/",
                        grammarHint: "Vế 1 có 'every day' -> dùng Hiện tại đơn ('take the bus'). Vế 2 có 'today' -> dùng Hiện tại tiếp diễn ('I'm walking').",
                        buildSteps: [
                            "Mình bắt xe buýt đi làm mỗi ngày",
                            "nhưng hôm nay",
                            "mình đang đi bộ"
                        ],
                        sentenceFrame: "I [bắt xe buýt] to work [mỗi ngày], but today I'm [đang đi bộ].",
                        hints: [
                            {
                                "en": "take the bus",
                                "vi": "đi xe buýt",
                                "hintForm": "take the bus",
                                "lemma": "take the bus",
                                "hintVi": "đi xe buýt",
                                "lemmaVi": "đi xe buýt"
                            },
                            {
                                "en": "every day",
                                "vi": "mỗi ngày",
                                "hintForm": "every day",
                                "lemma": "every day",
                                "hintVi": "mỗi ngày",
                                "lemmaVi": "mỗi ngày"
                            },
                            {
                                "en": "walk",
                                "vi": "đi bộ",
                                "hintForm": "walk",
                                "lemma": "walk",
                                "hintVi": "đi bộ",
                                "lemmaVi": "đi bộ"
                            }
                        ],
                        alternatives: [
                            { label: "Cách khác", en: "I go to work by bus every day, but today I'm walking.", speakable: "I go to work by bus every day, but today I'm walking." },
                            { label: "Đổi vị trí thời gian", en: "Every day I take the bus to work, but today I'm walking.", speakable: "Every day I take the bus to work, but today I'm walking." }
                        ],
                        keywords: ["take", "bus", "work", "every", "day", "walking"],
                        aiExplanation: {
                            "context_summary": "Dùng khi kể với đồng nghiệp về chuyện đi lại hằng ngày và ngoại lệ trong ngày hôm nay.",
                            "grammar_points": [
                                "'every day' (tách 2 chữ) là cụm trạng từ chỉ thời gian đặt ở cuối hoặc đầu câu.",
                                "'take the bus to work' gọn và bản xứ hơn 'go to work by bus'."
                            ],
                            "native_alternatives": [
                                { "en": "I usually commute by bus, but I'm walking to work today.", "note_vi": "Dùng động từ 'commute' (đi làm hằng ngày) nghe rất chuyên nghiệp." }
                            ],
                            "pro_tip": "Phân biệt: 'every day' (mỗi ngày — trạng từ) khác với 'everyday' (hằng ngày — tính từ đứng trước danh từ như 'everyday life')."
                        }
                    },
                    {
                        id: "st3_03_03",
                        context: "Tình huống 3/15 • Mô tả trang phục công sở hôm nay",
                        stageTag: "Chặng 3: Thói quen vs. Lúc này",
                        level: "A1",
                        topic: "office",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Luyện chia ngôi thứ 3 số ít 'he' ở cả hai thì: thêm '-s' ở HTĐ và 'he's + V-ing' ở HTTD.",
                        vi: "Bình thường anh ấy mặc đồ thoải mái, nhưng hôm nay anh ấy đang mặc vest.",
                        sampleCasual: "He usually wears casual clothes, but today he's wearing a suit.",
                        sampleFormal: "He usually wears casual clothes, but today he is wearing a suit.",
                        ipa: "/hiː ˈjuːʒuəli werz ˈkæʒuəl kloʊðz bʌt təˈdeɪ hiːz ˈwerɪŋ ə suːt/",
                        grammarHint: "Chủ ngữ 'He' ở Hiện tại đơn nhớ thêm '-s' ('wears'). Vế sau mô tả đồ đang mặc ngay lúc này -> dùng 'he's wearing a suit'.",
                        buildSteps: [
                            "Anh ấy thường mặc đồ thoải mái",
                            "nhưng hôm nay",
                            "anh ấy đang mặc vest"
                        ],
                        sentenceFrame: "He usually [mặc + s] [đồ thoải mái], but today he's [đang mặc] a [bộ vest].",
                        hints: [
                            {
                                "en": "wear",
                                "vi": "mặc, đội, đeo",
                                "hintForm": "wear",
                                "lemma": "wear",
                                "hintVi": "mặc, đội, đeo",
                                "lemmaVi": "mặc, đội, đeo"
                            },
                            {
                                "en": "casual clothes",
                                "vi": "đồ mặc thường ngày, thoải mái",
                                "hintForm": "casual clothes",
                                "lemma": "casual clothes",
                                "hintVi": "đồ mặc thường ngày, thoải mái",
                                "lemmaVi": "đồ mặc thường ngày, thoải mái"
                            },
                            {
                                "en": "suit",
                                "vi": "bộ vest, com-lê",
                                "hintForm": "suit",
                                "lemma": "suit",
                                "hintVi": "bộ vest, com-lê",
                                "lemmaVi": "bộ vest, com-lê"
                            }
                        ],
                        alternatives: [
                            { label: "Đầy đủ", en: "He usually wears casual clothes, but today he is wearing a suit.", speakable: "He usually wears casual clothes, but today he is wearing a suit." },
                            { label: "Cách khác", en: "He normally wears casual clothes, but he's wearing a suit today.", speakable: "He normally wears casual clothes, but he's wearing a suit today." }
                        ],
                        keywords: ["usually", "wears", "casual", "clothes", "wearing", "suit"],
                        aiExplanation: {
                            "context_summary": "Câu mô tả trang phục công sở cực kỳ quen thuộc khi có buổi họp quan trọng hoặc gặp đối tác.",
                            "grammar_points": [
                                "Ngôi thứ 3 số ít 'He' chia Hiện tại đơn bắt buộc thêm '-s': 'wears'.",
                                "Trong tiếng Anh, nói ai đó đang mặc trang phục gì ngay lúc này luôn dùng Hiện tại tiếp diễn ('is wearing')."
                            ],
                            "native_alternatives": [
                                { "en": "He usually dresses casually, but he's dressed up in a suit today.", "note_vi": "Dùng 'dress casually' (ăn mặc thoải mái) và 'dress up' (ăn mặc chỉnh tề)." }
                            ],
                            "pro_tip": "Chú ý phát âm 'suit' là /suːt/ (giống chữ 'xút'), đừng nhầm sang 'sweet' /swiːt/ (ngọt)."
                        }
                    },
                    {
                        id: "st3_03_04",
                        context: "Tình huống 4/15 • Phân biệt nơi sống cố định và chỗ ở tạm thời",
                        stageTag: "Chặng 3: Thói quen vs. Lúc này",
                        level: "A1",
                        topic: "travel",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Phân biệt trạng thái lâu dài ('live' -> HTĐ) với lưu trú tạm thời ('stay' -> HTTD).",
                        vi: "Mình sống ở Hà Nội, nhưng tuần này mình đang ở Sài Gòn.",
                        sampleCasual: "I live in Hanoi, but this week I'm staying in Saigon.",
                        sampleFormal: "I live in Hanoi, but this week I am staying in Ho Chi Minh City.",
                        ipa: "/aɪ lɪv ɪn hæˈnɔɪ bʌt ðɪs wiːk aɪm ˈsteɪɪŋ ɪn saɪˈɡɑːn/",
                        grammarHint: "Nơi sống lâu dài dùng Hiện tại đơn ('I live in...'). Chỗ ở tạm trong 'this week' dùng Hiện tại tiếp diễn ('I'm staying in...').",
                        buildSteps: [
                            "Mình sống ở Hà Nội",
                            "nhưng tuần này",
                            "mình đang ở tạm tại Sài Gòn"
                        ],
                        sentenceFrame: "I [sống] in Hanoi, but [tuần này] I'm [đang ở tạm] in Saigon.",
                        hints: [
                            {
                                "en": "live in",
                                "vi": "sống ở (lâu dài)",
                                "hintForm": "live in",
                                "lemma": "live in",
                                "hintVi": "sống ở (lâu dài)",
                                "lemmaVi": "sống ở (lâu dài)"
                            },
                            {
                                "en": "this week",
                                "vi": "tuần này",
                                "hintForm": "this week",
                                "lemma": "this week",
                                "hintVi": "tuần này",
                                "lemmaVi": "tuần này"
                            },
                            {
                                "en": "stay in",
                                "vi": "ở tạm tại",
                                "hintForm": "stay in",
                                "lemma": "stay in",
                                "hintVi": "ở tạm tại",
                                "lemmaVi": "ở tạm tại"
                            }
                        ],
                        alternatives: [
                            { label: "Trang trọng", en: "I live in Hanoi, but this week I'm staying in Ho Chi Minh City.", speakable: "I live in Hanoi, but this week I'm staying in Ho Chi Minh City." },
                            { label: "Đổi vị trí thời gian", en: "I live in Hanoi, but I'm staying in Saigon this week.", speakable: "I live in Hanoi, but I'm staying in Saigon this week." }
                        ],
                        keywords: ["live", "hanoi", "this", "week", "staying", "saigon"],
                        aiExplanation: {
                            "context_summary": "Câu giao tiếp rất thực tế khi đi công tác hoặc du lịch ngắn ngày ở thành phố khác.",
                            "grammar_points": [
                                "'live' diễn tả nơi cư trú ổn định -> chia Hiện tại đơn.",
                                "'this week' báo hiệu khoảng thời gian ngắn hạn -> dùng 'I'm staying' (Hiện tại tiếp diễn)."
                            ],
                            "native_alternatives": [
                                { "en": "I'm based in Hanoi, but I'm in Saigon for the week.", "note_vi": "Cụm 'be based in' rất hay dùng khi giới thiệu nơi sống/làm việc chính." }
                            ],
                            "pro_tip": "Phân biệt cặp động từ vàng này: 'live' (sống lâu dài) đi với HTĐ, còn 'stay' (ở tạm khách sạn/đi công tác) đi với HTTD."
                        }
                    },
                    {
                        id: "st3_03_05",
                        context: "Tình huống 5/15 • Công việc cố định vs. Nhiệm vụ tạm thời tại công ty",
                        stageTag: "Chặng 3: Thói quen vs. Lúc này",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Phân biệt phòng ban cố định của đồng nghiệp với dự án hỗ trợ ngắn hạn trong tháng.",
                        vi: "Cô ấy làm việc ở phòng marketing, nhưng tháng này cô ấy đang hỗ trợ đội bán hàng.",
                        sampleCasual: "She works in marketing, but this month she's helping the sales team.",
                        sampleFormal: "She works in the marketing department, but this month she is helping the sales team.",
                        ipa: "/ʃiː wɜːrks ɪn ˈmɑːrkɪtɪŋ bʌt ðɪs mʌnθ ʃiːz ˈhelpɪŋ ðə seɪlz tiːm/",
                        grammarHint: "Vế 1 là vị trí cố định ('She works in...'). Vế 2 là việc hỗ trợ tạm trong 'this month' -> dùng 'she's helping'.",
                        buildSteps: [
                            "Cô ấy làm ở bộ phận marketing",
                            "nhưng tháng này",
                            "cô ấy đang hỗ trợ đội bán hàng"
                        ],
                        sentenceFrame: "She [làm việc + s] in [marketing], but [tháng này] she's [đang hỗ trợ] the [đội bán hàng].",
                        hints: [
                            {
                                "en": "marketing",
                                "vi": "bộ phận tiếp thị / marketing",
                                "hintForm": "marketing",
                                "lemma": "marketing",
                                "hintVi": "bộ phận tiếp thị / marketing",
                                "lemmaVi": "bộ phận tiếp thị / marketing"
                            },
                            {
                                "en": "this month",
                                "vi": "tháng này",
                                "hintForm": "this month",
                                "lemma": "this month",
                                "hintVi": "tháng này",
                                "lemmaVi": "tháng này"
                            },
                            {
                                "en": "sales team",
                                "vi": "đội bán hàng",
                                "hintForm": "sales team",
                                "lemma": "sales team",
                                "hintVi": "đội bán hàng",
                                "lemmaVi": "đội bán hàng"
                            }
                        ],
                        alternatives: [
                            { label: "Đầy đủ", en: "She works in the marketing department, but this month she is helping the sales team.", speakable: "She works in the marketing department, but this month she is helping the sales team." },
                            { label: "Tự nhiên khác", en: "She works in marketing, but she's helping out the sales team this month.", speakable: "She works in marketing, but she's helping out the sales team this month." }
                        ],
                        keywords: ["works", "marketing", "month", "helping", "sales", "team"],
                        aiExplanation: {
                            "context_summary": "Câu giao tiếp công sở chuẩn chỉnh để giải thích sự điều chuyển hoặc hỗ trợ chéo giữa các phòng ban.",
                            "grammar_points": [
                                "Dùng giới từ 'in' trước lĩnh vực hoặc phòng ban ('work in marketing').",
                                "Với công việc mang tính tạm thời kéo dài vài tuần/tháng ('this month'), tiếng Anh dùng Hiện tại tiếp diễn."
                            ],
                            "native_alternatives": [
                                { "en": "She's normally on the marketing team, but she's supporting sales this month.", "note_vi": "Nghe rất chuyên nghiệp trong các cuộc họp doanh nghiệp." }
                            ],
                            "pro_tip": "Nhớ có chữ 's' ở cuối từ 'sales' trong cụm 'sales team' (đội bán hàng), không viết là 'sale team'."
                        }
                    },
                    {
                        id: "st3_03_06",
                        context: "Tình huống 6/15 • Sở thích chung vs. Phủ định hành động ngay lúc này",
                        stageTag: "Chặng 3: Thói quen vs. Lúc này",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "negative",
                        explanation: "Kết hợp sở thích cố định ('love + V-ing' ở HTĐ) với phủ định HTTD ('I'm not + V-ing').",
                        vi: "Mình rất thích xem phim, nhưng bây giờ mình không đang xem TV.",
                        sampleCasual: "I love watching movies, but I'm not watching TV right now.",
                        sampleFormal: "I love watching movies, but I am not watching TV at the moment.",
                        ipa: "/aɪ lʌv ˈwɑːtʃɪŋ ˈmuːviz bʌt aɪm nɑːt ˈwɑːtʃɪŋ ˌtiːˈviː raɪt naʊ/",
                        grammarHint: "Vế 1 dùng 'I love watching...' (Hiện tại đơn diễn tả sở thích). Vế 2 phủ định hành động ngay lúc này dùng 'I'm not watching'.",
                        buildSteps: [
                            "Mình rất thích xem phim",
                            "nhưng ngay lúc này",
                            "mình không đang xem TV"
                        ],
                        sentenceFrame: "I [rất thích] [xem phim], but I'm not [đang xem] TV [ngay lúc này].",
                        hints: [
                            {
                                "en": "watch movies",
                                "vi": "xem phim",
                                "hintForm": "watch movies",
                                "lemma": "watch movies",
                                "hintVi": "xem phim",
                                "lemmaVi": "xem phim"
                            },
                            {
                                "en": "right now",
                                "vi": "ngay lúc này",
                                "hintForm": "right now",
                                "lemma": "right now",
                                "hintVi": "ngay lúc này",
                                "lemmaVi": "ngay lúc này"
                            }
                        ],
                        alternatives: [
                            { label: "Đầy đủ", en: "I love watching movies, but I am not watching TV right now.", speakable: "I love watching movies, but I am not watching TV right now." },
                            { label: "Cách khác", en: "I really like watching movies, but I'm not watching TV at the moment.", speakable: "I really like watching movies, but I'm not watching TV at the moment." }
                        ],
                        keywords: ["love", "watching", "movies", "not", "tv", "now"],
                        aiExplanation: {
                            "context_summary": "Luyện cách tách bạch giữa 'watching' đi sau 'love' (danh động từ chỉ sở thích) và 'am not watching' (thì Hiện tại tiếp diễn).",
                            "grammar_points": [
                                "'love' là động từ trạng thái -> luôn chia Hiện tại đơn ('I love'), theo sau là V-ing ('watching movies').",
                                "Phủ định của Hiện tại tiếp diễn với 'I' là 'I'm not + V-ing'."
                            ],
                            "native_alternatives": [
                                { "en": "I'm a huge movie fan, though I'm not watching anything right now.", "note_vi": "Cách nói sinh động khi trò chuyện với bạn bè." }
                            ],
                            "pro_tip": "Đừng nhầm 'I love watching' là thì tiếp diễn — ở đây động từ chính là 'love' (Hiện tại đơn), còn 'watching' chỉ là tân ngữ đứng sau 'love'."
                        }
                    },
                    {
                        id: "st3_03_07",
                        context: "Tình huống 7/15 • Phủ định thói quen ăn uống vs. Ngoại lệ hôm nay",
                        stageTag: "Chặng 3: Thói quen vs. Lúc này",
                        level: "A2",
                        topic: "food_shop",
                        tense: "present",
                        form: "negative",
                        explanation: "Luyện phủ định Hiện tại đơn ('don't usually + V') đối lập với ngoại lệ HTTD.",
                        vi: "Thường thì mình không ăn đồ ngọt, nhưng hôm nay mình đang ăn một miếng bánh.",
                        sampleCasual: "I don't usually eat sweets, but today I'm having a piece of cake.",
                        sampleFormal: "I do not usually eat sweets, but today I am eating a piece of cake.",
                        ipa: "/aɪ doʊnt ˈjuːʒuəli iːt swiːts bʌt təˈdeɪ aɪm ˈhævɪŋ ə piːs əv keɪk/",
                        grammarHint: "Phủ định thói quen đặt 'usually' giữa 'don't' và động từ: 'I don't usually eat...'. Vế sau dùng 'I'm having / I'm eating'.",
                        buildSteps: [
                            "Mình thường không ăn đồ ngọt",
                            "nhưng hôm nay",
                            "mình đang ăn một miếng bánh"
                        ],
                        sentenceFrame: "I don't [thường] [ăn] [đồ ngọt], but today I'm [đang ăn] [một miếng bánh].",
                        hints: [
                            {
                                "en": "sweets",
                                "vi": "đồ ngọt, bánh kẹo",
                                "hintForm": "sweets",
                                "lemma": "sweet",
                                "hintVi": "đồ ngọt, bánh kẹo",
                                "lemmaVi": "ngọt, dễ thương"
                            },
                            {
                                "en": "a piece of cake",
                                "vi": "một miếng bánh",
                                "hintForm": "a piece of cake",
                                "lemma": "a piece of cake",
                                "hintVi": "một miếng bánh",
                                "lemmaVi": "một miếng bánh"
                            }
                        ],
                        alternatives: [
                            { label: "Dùng eat", en: "I don't usually eat sweets, but today I'm eating a piece of cake.", speakable: "I don't usually eat sweets, but today I'm eating a piece of cake." },
                            { label: "Dùng slice", en: "I don't normally eat sweets, but I'm having a slice of cake today.", speakable: "I don't normally eat sweets, but I'm having a slice of cake today." }
                        ],
                        keywords: ["don't", "usually", "eat", "sweets", "having", "cake"],
                        aiExplanation: {
                            "context_summary": "Câu nói vui vẻ, tự nhiên trong tiệc sinh nhật hoặc khi đi quán cà phê cùng bạn bè.",
                            "grammar_points": [
                                "Vị trí chuẩn của trạng từ tần suất trong câu phủ định: 'don't + usually + V nguyên mẫu'.",
                                "'have' khi mang nghĩa 'ăn/uống' là động từ hành động nên chia được Hiện tại tiếp diễn ('I'm having a piece of cake')."
                            ],
                            "native_alternatives": [
                                { "en": "I rarely eat dessert, but I'm treating myself to a slice of cake today.", "note_vi": "'treat myself to sth' = tự thưởng cho mình món gì đó, rất bản xứ." }
                            ],
                            "pro_tip": "Lưu ý: 'have' nghĩa là 'sở hữu' KHÔNG dùng '-ing' (I have a car), nhưng 'have' nghĩa là 'ăn/uống/họp' DÙNG được '-ing' (I'm having cake)."
                        }
                    },
                    {
                        id: "st3_03_08",
                        context: "Tình huống 8/15 • Lịch làm việc văn phòng vs. Làm việc từ xa tuần này",
                        stageTag: "Chặng 3: Thói quen vs. Lúc này",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng chủ ngữ số nhiều 'They' đối chiếu lịch cố định với lịch làm việc từ xa tạm thời.",
                        vi: "Bình thường họ làm việc ở văn phòng, nhưng tuần này họ đang làm việc tại nhà.",
                        sampleCasual: "They normally work at the office, but this week they're working from home.",
                        sampleFormal: "They normally work in the office, but this week they are working from home.",
                        ipa: "/ðeɪ ˈnɔːrməli wɜːrk æt ði ˈɔːfɪs bʌt ðɪs wiːk ðer ˈwɜːrkɪŋ frʌm hoʊm/",
                        grammarHint: "Vế 1 có 'normally' -> Hiện tại đơn ('They normally work'). Vế 2 có 'this week' -> 'they're working from home' (chú ý giới từ 'from').",
                        buildSteps: [
                            "Bình thường họ làm ở văn phòng",
                            "nhưng tuần này",
                            "họ đang làm việc tại nhà"
                        ],
                        sentenceFrame: "They [bình thường] [làm việc] [ở văn phòng], but [tuần này] they're [đang làm việc tại nhà].",
                        hints: [
                            {
                                "en": "normally",
                                "vi": "bình thường, thông thường",
                                "hintForm": "normally",
                                "lemma": "normally",
                                "hintVi": "bình thường, thông thường",
                                "lemmaVi": "bình thường, thông thường"
                            },
                            {
                                "en": "at the office",
                                "vi": "ở văn phòng",
                                "hintForm": "at the office",
                                "lemma": "at the office",
                                "hintVi": "ở văn phòng",
                                "lemmaVi": "ở văn phòng"
                            },
                            {
                                "en": "work from home",
                                "vi": "làm việc tại nhà",
                                "hintForm": "work from home",
                                "lemma": "work from home",
                                "hintVi": "làm việc tại nhà",
                                "lemmaVi": "làm việc tại nhà"
                            }
                        ],
                        alternatives: [
                            { label: "Dùng usually", en: "They usually work at the office, but this week they're working from home.", speakable: "They usually work at the office, but this week they're working from home." },
                            { label: "Dùng in the office", en: "They normally work in the office, but they're working from home this week.", speakable: "They normally work in the office, but they're working from home this week." }
                        ],
                        keywords: ["normally", "work", "office", "week", "working", "home"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu công sở cực kỳ thời sự về chế độ làm việc kết hợp (hybrid / WFH).",
                            "grammar_points": [
                                "Cụm chuẩn là 'work from home' (dùng 'from', không dùng 'work at home' trong ngữ cảnh WFH hiện đại).",
                                "'They are' rút gọn thành 'they're' trước 'working'."
                            ],
                            "native_alternatives": [
                                { "en": "They're usually in the office, but they're working remotely this week.", "note_vi": "'work remotely' = làm việc từ xa, rất thông dụng trong giới văn phòng." }
                            ],
                            "pro_tip": "Ghi nhớ cụm 'work from home' (WFH) như một khối cố định luôn đi với giới từ 'from'."
                        }
                    },
                    {
                        id: "st3_03_09",
                        context: "Tình huống 9/15 • Thói quen cuối tuần vs. Khoảnh khắc đi du lịch",
                        stageTag: "Chặng 3: Thói quen vs. Lúc này",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Đối chiếu thói quen ngủ nướng cuối tuần với trải nghiệm đặc biệt sáng nay khi đi biển.",
                        vi: "Cuối tuần mình hay ngủ nướng, nhưng sáng nay mình đang ngắm bình minh bên biển.",
                        sampleCasual: "I usually sleep in on weekends, but this morning I'm watching the sunrise by the sea.",
                        sampleFormal: "I usually sleep in on weekends, but this morning I am watching the sunrise by the sea.",
                        ipa: "/aɪ ˈjuːʒuəli sliːp ɪn ɑːn ˈwiːkendz bʌt ðɪs ˈmɔːrnɪŋ aɪm ˈwɑːtʃɪŋ ðə ˈsʌnraɪz baɪ ðə siː/",
                        grammarHint: "Dùng cụm động từ 'sleep in' (ngủ nướng) ở Hiện tại đơn, và 'I'm watching the sunrise' cho khoảnh khắc đang diễn ra sáng nay.",
                        buildSteps: [
                            "Mình hay ngủ nướng vào cuối tuần",
                            "nhưng sáng nay",
                            "mình đang ngắm bình minh bên biển"
                        ],
                        sentenceFrame: "I usually [ngủ nướng] [vào cuối tuần], but this morning I'm [đang ngắm bình minh] by the sea.",
                        hints: [
                            {
                                "en": "sleep in",
                                "vi": "ngủ nướng",
                                "hintForm": "sleep in",
                                "lemma": "sleep in",
                                "hintVi": "ngủ nướng",
                                "lemmaVi": "ngủ nướng"
                            },
                            {
                                "en": "on weekends",
                                "vi": "vào các ngày cuối tuần",
                                "hintForm": "on weekends",
                                "lemma": "on weekends",
                                "hintVi": "vào các ngày cuối tuần",
                                "lemmaVi": "vào các ngày cuối tuần"
                            },
                            {
                                "en": "watch the sunrise",
                                "vi": "ngắm bình minh",
                                "hintForm": "watch the sunrise",
                                "lemma": "watch the sunrise",
                                "hintVi": "ngắm bình minh",
                                "lemmaVi": "ngắm bình minh"
                            }
                        ],
                        alternatives: [
                            { label: "Dùng beach", en: "I usually sleep in on weekends, but this morning I'm watching the sunrise at the beach.", speakable: "I usually sleep in on weekends, but this morning I'm watching the sunrise at the beach." },
                            { label: "Dùng late", en: "I usually sleep late on weekends, but this morning I'm watching the sunrise by the sea.", speakable: "I usually sleep late on weekends, but this morning I'm watching the sunrise by the sea." }
                        ],
                        keywords: ["usually", "sleep", "weekends", "morning", "watching", "sunrise"],
                        aiExplanation: {
                            "context_summary": "Câu kể chuyện du lịch giàu hình ảnh, giúp luyện thêm cụm động từ cực hay 'sleep in'.",
                            "grammar_points": [
                                "'sleep in' = cố tình ngủ muộn hơn bình thường (ngủ nướng).",
                                "'on weekends' (Anh-Mỹ) hoặc 'at weekends' (Anh-Anh) đều chỉ thói quen lặp lại mỗi cuối tuần -> chia Hiện tại đơn."
                            ],
                            "native_alternatives": [
                                { "en": "I normally sleep in on weekends, but today I'm up early watching the sunrise.", "note_vi": "Cụm 'be up early' = thức dậy sớm, nghe rất tự nhiên." }
                            ],
                            "pro_tip": "Phân biệt 'sleep in' (chủ động ngủ nướng cho đã) với 'oversleep' (ngủ quên quá giờ hẹn)."
                        }
                    },
                    {
                        id: "st3_03_10",
                        context: "Tình huống 10/15 • Phân biệt hai câu hỏi kinh điển dễ nhầm nhất",
                        stageTag: "Chặng 3: Thói quen vs. Lúc này",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "question",
                        explanation: "Phân biệt rõ 'What do you do?' (hỏi nghề nghiệp) với 'What are you doing?' (hỏi đang làm gì).",
                        vi: "Bạn làm nghề gì, và ngay lúc này bạn đang làm gì thế?",
                        sampleCasual: "What do you do, and what are you doing right now?",
                        sampleFormal: "What do you do for a living, and what are you doing at the moment?",
                        ipa: "/wʌt duː juː duː ænd wʌt ɑːr juː ˈduːɪŋ raɪt naʊ/",
                        grammarHint: "Hỏi nghề nghiệp cố định dùng Hiện tại đơn: 'What do you do?'. Hỏi việc đang làm ngay lúc này dùng Hiện tại tiếp diễn: 'What are you doing right now?'.",
                        buildSteps: [
                            "Bạn làm nghề gì",
                            "và ngay lúc này",
                            "bạn đang làm gì thế"
                        ],
                        sentenceFrame: "[Bạn làm nghề gì], and what are you [đang làm] [ngay lúc này]?",
                        hints: [
                            {
                                "en": "What do you do?",
                                "vi": "Bạn làm nghề gì?",
                                "hintForm": "What do you do?",
                                "lemma": "what do you do",
                                "hintVi": "Bạn làm nghề gì?",
                                "lemmaVi": "Bạn làm nghề gì?"
                            },
                            {
                                "en": "right now",
                                "vi": "ngay lúc này",
                                "hintForm": "right now",
                                "lemma": "right now",
                                "hintVi": "ngay lúc này",
                                "lemmaVi": "ngay lúc này"
                            }
                        ],
                        alternatives: [
                            { label: "Trang trọng hơn", en: "What do you do for a living, and what are you doing right now?", speakable: "What do you do for a living, and what are you doing right now?" },
                            { label: "Dùng at the moment", en: "What do you do, and what are you doing at the moment?", speakable: "What do you do, and what are you doing at the moment?" }
                        ],
                        keywords: ["what", "do", "you", "doing", "right", "now"],
                        aiExplanation: {
                            "context_summary": "Cặp câu hỏi quan trọng bậc nhất cần phân biệt rạch ròi ở trình độ A1–A2 để không trả lời lệch ý khi giao tiếp.",
                            "grammar_points": [
                                "'What do you do?' (Hiện tại đơn) KHÔNG hỏi bạn đang làm gì, mà hỏi về nghề nghiệp của bạn.",
                                "'What are you doing?' (Hiện tại tiếp diễn) hỏi hành động bạn đang thực hiện ngay lúc này."
                            ],
                            "native_alternatives": [
                                { "en": "What do you do for work, and what are you up to right now?", "note_vi": "Rất tự nhiên khi trò chuyện làm quen qua tin nhắn." }
                            ],
                            "pro_tip": "Nếu người nước ngoài hỏi 'What do you do?', hãy trả lời nghề nghiệp (VD: 'I'm a designer'), đừng trả lời 'I'm sitting here' nhé!"
                        }
                    },
                    {
                        id: "st3_03_11",
                        context: "Tình huống 11/15 • Hỏi xác nhận thói quen hay chỉ là hôm nay",
                        stageTag: "Chặng 3: Thói quen vs. Lúc này",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "question",
                        explanation: "Luyện đặt câu hỏi lựa chọn ghép cả trợ động từ 'Do you...' và 'are you...'.",
                        vi: "Bình thường bạn có lái xe đi làm không, hay hôm nay bạn đang đi taxi?",
                        sampleCasual: "Do you usually drive to work, or are you taking a taxi today?",
                        sampleFormal: "Do you usually drive to work, or are you taking a taxi today?",
                        ipa: "/duː juː ˈjuːʒuəli draɪv tə wɜːrk ɔːr ɑːr juː ˈteɪkɪŋ ə ˈtæksi təˈdeɪ/",
                        grammarHint: "Vế 1 hỏi thói quen dùng trợ động từ 'Do you usually + V nguyên mẫu'. Vế 2 hỏi riêng hôm nay đảo 'are you + V-ing'.",
                        buildSteps: [
                            "Bình thường bạn có lái xe đi làm không",
                            "hay hôm nay",
                            "bạn đang đi taxi"
                        ],
                        sentenceFrame: "Do you usually [lái xe đi làm], or are you [đang đi taxi] today?",
                        hints: [
                            {
                                "en": "drive to work",
                                "vi": "lái xe đi làm",
                                "hintForm": "drive to work",
                                "lemma": "drive to work",
                                "hintVi": "lái xe đi làm",
                                "lemmaVi": "lái xe đi làm"
                            },
                            {
                                "en": "take a taxi",
                                "vi": "đi taxi, bắt taxi",
                                "hintForm": "take a taxi",
                                "lemma": "take a taxi",
                                "hintVi": "đi taxi, bắt taxi",
                                "lemmaVi": "đi taxi, bắt taxi"
                            }
                        ],
                        alternatives: [
                            { label: "Dùng cab", en: "Do you usually drive to work, or are you taking a cab today?", speakable: "Do you usually drive to work, or are you taking a cab today?" },
                            { label: "Dùng normally", en: "Do you normally drive to work, or are you taking a taxi today?", speakable: "Do you normally drive to work, or are you taking a taxi today." }
                        ],
                        keywords: ["usually", "drive", "work", "taking", "taxi", "today"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi giao tiếp tự nhiên khi bắt gặp đồng nghiệp ở sảnh hoặc ngoài đường.",
                            "grammar_points": [
                                "Hỏi thói quen với động từ thường ('drive') -> mượn trợ động từ 'Do' ('Do you usually drive...?').",
                                "Hỏi tình huống tạm thời hôm nay -> đảo 'are' lên trước 'you' + 'taking'."
                            ],
                            "native_alternatives": [
                                { "en": "Do you usually drive in, or are you taking a taxi today?", "note_vi": "'drive in' = lái xe vào công ty, rất ngắn gọn." }
                            ],
                            "pro_tip": "Nhớ bỏ chữ 'e' câm ở cuối 'take' trước khi thêm '-ing': take -> taking."
                        }
                    },
                    {
                        id: "st3_03_12",
                        context: "Tình huống 12/15 • Bẫy động từ trạng thái 'understand'",
                        stageTag: "Chặng 3: Thói quen vs. Lúc này",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Nắm quy tắc động từ chỉ nhận thức ('understand') luôn chia Hiện tại đơn kể cả khi có chữ 'now'.",
                        vi: "Mình đang học phần ngữ pháp này và bây giờ mình hiểu quy tắc rồi.",
                        sampleCasual: "I'm studying this grammar and now I understand the rule.",
                        sampleFormal: "I am studying this grammar point, and now I understand the rule.",
                        ipa: "/aɪm ˈstʌdiɪŋ ðɪs ˈɡræmər ænd naʊ aɪ ˌʌndərˈstænd ðə ruːl/",
                        grammarHint: "Vế 1 là hành động đang học -> 'I'm studying'. Vế 2 có 'now' NHƯNG 'understand' là động từ trạng thái -> bắt buộc chia Hiện tại đơn ('I understand'), KHÔNG dùng 'I'm understanding'.",
                        buildSteps: [
                            "Mình đang học phần ngữ pháp này",
                            "và bây giờ",
                            "mình hiểu quy tắc rồi"
                        ],
                        sentenceFrame: "I'm [đang học] this [ngữ pháp] and now I [hiểu] the [quy tắc].",
                        hints: [
                            {
                                "en": "grammar",
                                "vi": "ngữ pháp",
                                "hintForm": "grammar",
                                "lemma": "grammar",
                                "hintVi": "ngữ pháp",
                                "lemmaVi": "ngữ pháp"
                            },
                            {
                                "en": "understand",
                                "vi": "hiểu",
                                "hintForm": "understand",
                                "lemma": "understand",
                                "hintVi": "hiểu",
                                "lemmaVi": "hiểu"
                            },
                            {
                                "en": "rule",
                                "vi": "quy tắc",
                                "hintForm": "rule",
                                "lemma": "rule",
                                "hintVi": "quy tắc",
                                "lemmaVi": "quy tắc"
                            }
                        ],
                        alternatives: [
                            { label: "Dùng learning", en: "I'm learning this grammar and now I understand the rule.", speakable: "I'm learning this grammar and now I understand the rule." },
                            { label: "Đổi vị trí now", en: "I'm studying this grammar and I understand the rule now.", speakable: "I'm studying this grammar and I understand the rule now." }
                        ],
                        keywords: ["studying", "grammar", "now", "understand", "rule"],
                        aiExplanation: {
                            "context_summary": "Tình huống cực kỳ đắt giá để trị dứt điểm lỗi chia '-ing' cho nhóm động từ trạng thái (Stative Verbs).",
                            "grammar_points": [
                                "'study' là hành động có quá trình -> dùng 'I'm studying'.",
                                "'understand' (hiểu) là trạng thái nhận thức trong đầu -> KHÔNG chia tiếp diễn dù có từ 'now' đứng ngay trước."
                            ],
                            "native_alternatives": [
                                { "en": "I'm reviewing this grammar, and it finally makes sense now.", "note_vi": "Cụm 'make sense' (hợp lý, dễ hiểu) cực kỳ tự nhiên." }
                            ],
                            "pro_tip": "Ghi nhớ nhóm 5 động từ trạng thái phổ biến nhất KHÔNG thêm '-ing': know (biết), understand (hiểu), want (muốn), need (cần), like (thích)."
                        }
                    },
                    {
                        id: "st3_03_13",
                        context: "Tình huống 13/15 • Mua sắm & Bẫy động từ trạng thái 'need'",
                        stageTag: "Chặng 3: Thói quen vs. Lúc này",
                        level: "A2",
                        topic: "food_shop",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Phân biệt hành động đang tìm đồ ('looking for') với nhu cầu ('need' — không thêm '-ing').",
                        vi: "Mình đang tìm một chiếc áo khoác mới vì mình cần nó cho mùa đông.",
                        sampleCasual: "I'm looking for a new jacket because I need it for winter.",
                        sampleFormal: "I am looking for a new jacket because I need it for the winter.",
                        ipa: "/aɪm ˈlʊkɪŋ fɔːr ə nuː ˈdʒækɪt bɪˈkɔːz aɪ niːd ɪt fɔːr ˈwɪntər/",
                        grammarHint: "Vế 1 là hành động đang tìm mua -> 'I'm looking for...'. Vế 2 dùng 'need' (động từ trạng thái) -> luôn chia Hiện tại đơn ('I need it'), không nói 'I'm needing'.",
                        buildSteps: [
                            "Mình đang tìm một chiếc áo khoác mới",
                            "vì mình cần nó",
                            "cho mùa đông"
                        ],
                        sentenceFrame: "I'm [đang tìm] a new [áo khoác] because I [cần] it for [mùa đông].",
                        hints: [
                            {
                                "en": "look for",
                                "vi": "tìm kiếm",
                                "hintForm": "look for",
                                "lemma": "look for",
                                "hintVi": "tìm kiếm",
                                "lemmaVi": "tìm kiếm"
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
                                "en": "winter",
                                "vi": "mùa đông",
                                "hintForm": "winter",
                                "lemma": "winter",
                                "hintVi": "mùa đông",
                                "lemmaVi": "mùa đông"
                            }
                        ],
                        alternatives: [
                            { label: "Dùng coat", en: "I'm looking for a new coat because I need it for winter.", speakable: "I'm looking for a new coat because I need it for winter." },
                            { label: "Dùng for the winter", en: "I'm looking for a new jacket because I need one for the winter.", speakable: "I'm looking for a new jacket because I need one for the winter." }
                        ],
                        keywords: ["looking", "for", "jacket", "because", "need", "winter"],
                        aiExplanation: {
                            "context_summary": "Câu giao tiếp thực tế khi nói chuyện với nhân viên cửa hàng quần áo hoặc bạn bè đi mua sắm cùng.",
                            "grammar_points": [
                                "'look for' = tìm kiếm (quá trình đang diễn ra -> Hiện tại tiếp diễn).",
                                "'need' diễn tả nhu cầu -> thuộc nhóm Stative Verbs, chỉ chia Hiện tại đơn ('I need it')."
                            ],
                            "native_alternatives": [
                                { "en": "I'm shopping for a new jacket since I need one for winter.", "note_vi": "'shop for sth' = đi mua sắm món gì đó, rất bản xứ." }
                            ],
                            "pro_tip": "Phân biệt: 'jacket' là áo khoác ngắn ngang hông, còn 'coat' là áo khoác dáng dài mặc trời rất lạnh."
                        }
                    },
                    {
                        id: "st3_03_14",
                        context: "Tình huống 14/15 • Thời tiết đang diễn ra vs. Cảm xúc 'don't like'",
                        stageTag: "Chặng 3: Thói quen vs. Lúc này",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "negative",
                        explanation: "Kết hợp thời tiết đang xảy ra (HTTD) với sở thích/cảm xúc cá nhân ('don't like' ở HTĐ).",
                        vi: "Trời đang mưa, nhưng mình không thích mang theo ô.",
                        sampleCasual: "It's raining right now, but I don't like carrying an umbrella.",
                        sampleFormal: "It is raining at the moment, but I do not like carrying an umbrella.",
                        ipa: "/ɪts ˈreɪnɪŋ raɪt naʊ bʌt aɪ doʊnt laɪk ˈkeriɪŋ ən ʌmˈbrelə/",
                        grammarHint: "Vế 1 chỉ thời tiết lúc này dùng 'It's raining'. Vế 2 dùng 'I don't like + V-ing' ('carrying') — KHÔNG dùng 'I'm not liking'. Nhớ mạo từ 'an' trước 'umbrella'.",
                        buildSteps: [
                            "Trời đang mưa ngay lúc này",
                            "nhưng mình không thích",
                            "mang theo một chiếc ô"
                        ],
                        sentenceFrame: "It's [đang mưa] right now, but I don't like [mang theo + ing] an [chiếc ô].",
                        hints: [
                            {
                                "en": "rain",
                                "vi": "mưa",
                                "hintForm": "rain",
                                "lemma": "rain",
                                "hintVi": "mưa",
                                "lemmaVi": "mưa"
                            },
                            {
                                "en": "carry",
                                "vi": "mang theo, cầm theo",
                                "hintForm": "carry",
                                "lemma": "carry",
                                "hintVi": "mang theo, cầm theo",
                                "lemmaVi": "mang theo, cầm theo"
                            },
                            {
                                "en": "umbrella",
                                "vi": "cái ô, cây dù",
                                "hintForm": "umbrella",
                                "lemma": "umbrella",
                                "hintVi": "cái ô, cây dù",
                                "lemmaVi": "cái ô, cây dù"
                            }
                        ],
                        alternatives: [
                            { label: "Dùng to carry", en: "It's raining right now, but I don't like to carry an umbrella.", speakable: "It's raining right now, but I don't like to carry an umbrella." },
                            { label: "Bỏ right now", en: "It's raining, but I don't like carrying an umbrella.", speakable: "It's raining, but I don't like carrying an umbrella." }
                        ],
                        keywords: ["raining", "now", "don't", "like", "carrying", "umbrella"],
                        aiExplanation: {
                            "context_summary": "Câu hội thoại đời thường quen thuộc khi đi ra ngoài hoặc du lịch gặp trời mưa.",
                            "grammar_points": [
                                "'like' là động từ trạng thái chỉ sở thích -> phủ định luôn dùng Hiện tại đơn ('I don't like'), theo sau là V-ing ('carrying') hoặc 'to V'.",
                                "'umbrella' bắt đầu bằng âm nguyên âm /ʌ/ nên dùng mạo từ 'an'."
                            ],
                            "native_alternatives": [
                                { "en": "It's raining, but I hate carrying an umbrella around.", "note_vi": "Thêm 'around' sau 'carry' tạo cảm giác mang vác theo khắp nơi rất tự nhiên." }
                            ],
                            "pro_tip": "Khi thêm '-ing' vào 'carry', giữ nguyên chữ 'y' thành 'carrying' (không đổi 'y' thành 'i')."
                        }
                    },
                    {
                        id: "st3_03_15",
                        context: "Tình huống 15/15 • Phỏng vấn: Công việc chính vs. Kỹ năng đang trau dồi",
                        stageTag: "Chặng 3: Thói quen vs. Lúc này",
                        level: "A2",
                        topic: "interview",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Ứng dụng cặp thì HTĐ vs. HTTD để giới thiệu công việc hằng ngày và mục tiêu phát triển gần đây.",
                        vi: "Bình thường mình chỉnh sửa ảnh sản phẩm, nhưng dạo này mình đang học thêm kỹ năng giao tiếp.",
                        sampleCasual: "I usually edit product photos, but these days I'm learning communication skills.",
                        sampleFormal: "I usually edit product photos, but these days I am learning communication skills.",
                        ipa: "/aɪ ˈjuːʒuəli ˈedɪt ˈprɑːdʌkt ˈfoʊtoʊz bʌt ðiːz deɪz aɪm ˈlɜːrnɪŋ kəˌmjuːnɪˈkeɪʃən skɪlz/",
                        grammarHint: "Vế 1 mô tả công việc chính hằng ngày ('usually') -> Hiện tại đơn ('edit'). Vế 2 mô tả kế hoạch đang theo đuổi dạo này ('these days') -> Hiện tại tiếp diễn ('I'm learning').",
                        buildSteps: [
                            "Bình thường mình chỉnh sửa ảnh sản phẩm",
                            "nhưng dạo này",
                            "mình đang học kỹ năng giao tiếp"
                        ],
                        sentenceFrame: "I usually [chỉnh sửa] [ảnh sản phẩm], but [dạo này] I'm [đang học] [kỹ năng giao tiếp].",
                        hints: [
                            {
                                "en": "edit photos",
                                "vi": "chỉnh sửa ảnh",
                                "hintForm": "edit photos",
                                "lemma": "edit photos",
                                "hintVi": "chỉnh sửa ảnh",
                                "lemmaVi": "chỉnh sửa ảnh"
                            },
                            {
                                "en": "these days",
                                "vi": "dạo này, gần đây",
                                "hintForm": "these days",
                                "lemma": "these days",
                                "hintVi": "dạo này, gần đây",
                                "lemmaVi": "dạo này, gần đây"
                            },
                            {
                                "en": "communication skills",
                                "vi": "kỹ năng giao tiếp",
                                "hintForm": "communication skills",
                                "lemma": "communication skills",
                                "hintVi": "kỹ năng giao tiếp",
                                "lemmaVi": "kỹ năng giao tiếp"
                            }
                        ],
                        alternatives: [
                            { label: "Dùng practicing", en: "I usually edit product photos, but these days I'm practicing communication skills.", speakable: "I usually edit product photos, but these days I'm practicing communication skills." },
                            { label: "Dùng improving", en: "I normally edit product photos, but these days I'm improving my communication skills.", speakable: "I normally edit product photos, but these days I'm improving my communication skills." }
                        ],
                        keywords: ["usually", "edit", "product", "photos", "these", "days", "learning", "communication", "skills"],
                        aiExplanation: {
                            "context_summary": "Câu chia sẻ cực kỳ ấn tượng trong buổi phỏng vấn hoặc trò chuyện nghề nghiệp, thể hiện rõ tinh thần chủ động phát triển bản thân.",
                            "grammar_points": [
                                "'product photos' là cụm danh từ ghép (danh từ đứng trước 'product' giữ nguyên số ít, chỉ thêm '-s' ở danh từ chính 'photos').",
                                "'these days' đi với Hiện tại tiếp diễn để diễn tả việc bạn đang đều đặn theo đuổi trong giai đoạn gần đây."
                            ],
                            "native_alternatives": [
                                { "en": "My main job is editing product photos, and lately I'm working on my communication skills.", "note_vi": "Cụm 'work on my skills' (trau dồi kỹ năng) rất được nhà tuyển dụng yêu thích." }
                            ],
                            "pro_tip": "Trong danh từ ghép tiếng Anh, danh từ bổ nghĩa đứng trước luôn để số ít: 'product photos' (không viết 'products photos'), 'communication skills' (không viết 'communications skills')."
                        }
                    }
                ]
            },
            // =========================================================================
            // TRẠM 4: MÔ TẢ NGOẠI HÌNH, TÍNH CÁCH & ĐỒ VẬT
            // =========================================================================
            {
                id: "struct_describing_appearance_personality_objects",
                number: 16,
                stageId: "stage_3",
                stage: "Chặng 3: Hành động đang diễn ra & Mô tả",
                orderInStage: 4,
                level: "A2",
                topics: ["daily", "office", "food_shop", "travel", "interview"],
                title: "Mô tả ngoại hình, tính cách & đồ vật — What... like? & Look like",
                shortName: "Mô tả người & vật",
                formula: "Ngoại hình: What + do/does + S + look like?  |  Tính cách/Đặc điểm: What + am/is/are + S + like?  |  Mô tả: S + be + Adj  /  S + have/has + (Adj) + N",
                description: "Hỏi và mô tả diện mạo, tính cách con người, không gian (thời tiết, đồ ăn, khách sạn) và đặc điểm đồ vật (kích thước, màu sắc, chất liệu).",
                tips: [
                    "Phân biệt 3 câu hỏi dễ nhầm: 'What does he look like?' (trông ngoại hình thế nào?) ≠ 'What is he like?' (tính cách/con người thế nào?) ≠ 'What does he like?' (anh ấy thích gì?).",
                    "Mô tả người: dùng 'be + tính từ' (She's tall and friendly) và 'have/has + danh từ' cho tóc/mắt/nụ cười (She has long black hair — không dùng 'a hair').",
                    "Mô tả đồ vật nhiều tính từ: xếp theo thứ tự Kích thước -> Màu sắc -> Chất liệu + Danh từ (VD: a small brown leather bag)."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st3_04_01",
                        context: "Tình huống 1/15 • Hỏi ngoại hình người bạn mới sắp gặp",
                        stageTag: "Chặng 3: Mô tả người & vật",
                        level: "A1",
                        topic: "daily",
                        tense: "present",
                        form: "question",
                        explanation: "Hỏi diện mạo bên ngoài của một người bằng cấu trúc chuẩn 'What does ... look like?'.",
                        vi: "Người bạn mới của bạn trông như thế nào?",
                        sampleCasual: "What does your new friend look like?",
                        sampleFormal: "What does your new friend look like?",
                        ipa: "/wʌt dʌz jʊr nuː frend lʊk laɪk/",
                        grammarHint: "Hỏi ngoại hình dùng trợ động từ 'does' (vì 'your new friend' là số ít) + 'look like' nguyên mẫu ở cuối câu. Không thêm '-s' vào 'look'.",
                        buildSteps: [
                            "Hỏi với 'What does'",
                            "người bạn mới của bạn",
                            "trông như thế nào ('look like')"
                        ],
                        sentenceFrame: "What does your [bạn mới] [trông như thế nào]?",
                        hints: [
                            {
                                "en": "new friend",
                                "vi": "người bạn mới",
                                "hintForm": "new friend",
                                "lemma": "new friend",
                                "hintVi": "người bạn mới",
                                "lemmaVi": "người bạn mới"
                            },
                            {
                                "en": "look like",
                                "vi": "trông như thế nào, trông giống",
                                "hintForm": "look like",
                                "lemma": "look like",
                                "hintVi": "trông như thế nào, trông giống",
                                "lemmaVi": "trông như thế nào, trông giống"
                            }
                        ],
                        alternatives: [
                            { label: "Hỏi trực tiếp", en: "What does he look like?", speakable: "What does he look like?" },
                            { label: "Hỏi về nữ", en: "What does she look like?", speakable: "What does she look like?" }
                        ],
                        keywords: ["what", "does", "new", "friend", "look", "like"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi cơ bản nhất khi bạn chuẩn bị đi đón hoặc gặp một người chưa biết mặt.",
                            "grammar_points": [
                                "Vì đã mượn trợ động từ 'does' cho ngôi thứ 3 số ít ('your new friend'), động từ 'look' giữ nguyên mẫu.",
                                "Trong cấu trúc này, 'like' là giới từ (như, giống), KHÔNG phải động từ 'thích'."
                            ],
                            "native_alternatives": [
                                { "en": "How will I recognize your new friend?", "note_vi": "Dùng khi chuẩn bị ra đón ai đó ở sân bay hoặc quán cà phê." }
                            ],
                            "pro_tip": "Người Việt hay hỏi nhầm thành 'How does he look like?'. Ghi nhớ cứng: luôn dùng 'WHAT ... look like?', tuyệt đối không dùng 'How' đi với 'like'."
                        }
                    },
                    {
                        id: "st3_04_02",
                        context: "Tình huống 2/15 • Mô tả vóc dáng và mái tóc",
                        stageTag: "Chặng 3: Mô tả người & vật",
                        level: "A1",
                        topic: "daily",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Kết hợp 'be + tính từ' (vóc dáng) và 'has + tính từ + hair' (mái tóc).",
                        vi: "Cô ấy cao, mảnh khảnh và có mái tóc đen dài.",
                        sampleCasual: "She's tall, slim, and has long black hair.",
                        sampleFormal: "She is tall, slim, and has long black hair.",
                        ipa: "/ʃiːz tɔːl slɪm ænd hæz lɔːŋ blæk her/",
                        grammarHint: "Vóc dáng dùng 'She's + tính từ' ('tall, slim'). Tóc dùng 'has' + độ dài trước màu sắc ('long black hair'). Lưu ý: 'hair' không đếm được nên KHÔNG thêm 'a'.",
                        buildSteps: [
                            "Cô ấy cao, mảnh khảnh",
                            "và có",
                            "mái tóc đen dài"
                        ],
                        sentenceFrame: "She's [cao], [mảnh khảnh], and has [mái tóc đen dài].",
                        hints: [
                            {
                                "en": "slim",
                                "vi": "mảnh khảnh, thon gọn",
                                "hintForm": "slim",
                                "lemma": "slim",
                                "hintVi": "mảnh khảnh, thon gọn",
                                "lemmaVi": "mảnh khảnh, thon gọn"
                            },
                            {
                                "en": "long black hair",
                                "vi": "mái tóc đen dài",
                                "hintForm": "long black hair",
                                "lemma": "long black hair",
                                "hintVi": "mái tóc đen dài",
                                "lemmaVi": "mái tóc đen dài"
                            }
                        ],
                        alternatives: [
                            { label: "Đầy đủ", en: "She is tall, slim, and has long black hair.", speakable: "She is tall, slim, and has long black hair." },
                            { label: "Tách chủ ngữ", en: "She's tall and slim, and she has long black hair.", speakable: "She's tall and slim, and she has long black hair." }
                        ],
                        keywords: ["tall", "slim", "has", "long", "black", "hair"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu chuẩn để miêu tả nhanh ngoại hình của một người trong giao tiếp hằng ngày.",
                            "grammar_points": [
                                "Vóc dáng (tall, short, slim) luôn đi với động từ to be ('She's').",
                                "Mái tóc luôn đi với 'have/has', đặt độ dài trước màu sắc ('long black hair') và không có mạo từ 'a'."
                            ],
                            "native_alternatives": [
                                { "en": "She's tall and slender with long black hair.", "note_vi": "Dùng giới từ 'with' để nối đặc điểm tóc cực gọn." }
                            ],
                            "pro_tip": "Ưu tiên dùng 'slim' (mảnh khảnh — mang nghĩa khen lịch sự) thay vì 'thin' hay 'skinny' (dễ mang sắc thái gầy gò)."
                        }
                    },
                    {
                        id: "st3_04_03",
                        context: "Tình huống 3/15 • Mô tả đồng nghiệp tại văn phòng",
                        stageTag: "Chặng 3: Mô tả người & vật",
                        level: "A1",
                        topic: "office",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Kết hợp 'has' (tóc), 'wears' (đeo kính) và 'looks + tính từ' (trông có vẻ).",
                        vi: "Anh ấy có mái tóc ngắn, đeo kính và trông rất chuyên nghiệp.",
                        sampleCasual: "He has short hair, wears glasses, and looks very professional.",
                        sampleFormal: "He has short hair, wears glasses, and looks very professional.",
                        ipa: "/hiː hæz ʃɔːrt her werz ˈɡlæsɪz ænd lʊks ˈveri prəˈfeʃənl/",
                        grammarHint: "Chủ ngữ 'He' chia số ít cả 3 động từ: 'has' (có), 'wears' (đeo — không dùng 'use'), 'looks' (trông). 'glasses' (kính mắt) luôn ở dạng số nhiều.",
                        buildSteps: [
                            "Anh ấy có mái tóc ngắn",
                            "đeo kính",
                            "và trông rất chuyên nghiệp"
                        ],
                        sentenceFrame: "He has [tóc ngắn], [đeo kính], and looks very [chuyên nghiệp].",
                        hints: [
                            {
                                "en": "wear glasses",
                                "vi": "đeo kính",
                                "hintForm": "wear glasses",
                                "lemma": "wear glasses",
                                "hintVi": "đeo kính",
                                "lemmaVi": "đeo kính"
                            },
                            {
                                "en": "professional",
                                "vi": "chuyên nghiệp",
                                "hintForm": "professional",
                                "lemma": "professional",
                                "hintVi": "chuyên nghiệp",
                                "lemmaVi": "chuyên nghiệp"
                            }
                        ],
                        alternatives: [
                            { label: "Dùng rút gọn có with", en: "He has short hair and wears glasses. He looks very professional.", speakable: "He has short hair and wears glasses. He looks very professional." },
                            { label: "Dùng really", en: "He has short hair, wears glasses, and looks really professional.", speakable: "He has short hair, wears glasses, and looks really professional." }
                        ],
                        keywords: ["has", "short", "hair", "wears", "glasses", "looks", "professional"],
                        aiExplanation: {
                            "context_summary": "Câu mô tả rất thực tế khi giới thiệu hoặc nhận diện đồng nghiệp, đối tác ở công ty.",
                            "grammar_points": [
                                "Đeo kính luôn dùng động từ 'wear' ('wears glasses'), không dịch từng chữ từ tiếng Việt thành 'use glasses'.",
                                "Động từ 'look + tính từ' = trông có vẻ như thế nào ('looks very professional')."
                            ],
                            "native_alternatives": [
                                { "en": "He's got short hair and glasses, and he looks super professional.", "note_vi": "Cách nói thân thiện, tự nhiên trong văn nói." }
                            ],
                            "pro_tip": "Phân biệt: 'look + tính từ' (He looks professional) KHÔNG có 'like', còn 'look like + danh từ' (He looks like a manager) mới có 'like'."
                        }
                    },
                    {
                        id: "st3_04_04",
                        context: "Tình huống 4/15 • Hỏi tính cách sếp mới ở công ty",
                        stageTag: "Chặng 3: Mô tả người & vật",
                        level: "A1",
                        topic: "office",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng cấu trúc 'What + is + S + like?' để hỏi về tính cách và con người của ai đó.",
                        vi: "Sếp mới của chúng ta là người như thế nào?",
                        sampleCasual: "What's our new manager like?",
                        sampleFormal: "What is our new manager like?",
                        ipa: "/wʌts ˈaʊər nuː ˈmænɪdʒər laɪk/",
                        grammarHint: "Hỏi tính cách dùng động từ to be: 'What's + chủ ngữ + like?'. KHÔNG dùng trợ động từ 'does' (vì 'What does he like?' lại có nghĩa là anh ấy thích cái gì).",
                        buildSteps: [
                            "Hỏi với 'What's'",
                            "sếp mới của chúng ta",
                            "như thế nào ('like')"
                        ],
                        sentenceFrame: "What's our [sếp mới] [như thế nào]?",
                        hints: [
                            {
                                "en": "new manager",
                                "vi": "sếp mới, quản lý mới",
                                "hintForm": "new manager",
                                "lemma": "new manager",
                                "hintVi": "sếp mới, quản lý mới",
                                "lemmaVi": "sếp mới, quản lý mới"
                            },
                            {
                                "en": "What ... like?",
                                "vi": "... như thế nào? (hỏi tính cách/đặc điểm)",
                                "hintForm": "What ... like?",
                                "lemma": "what ... like",
                                "hintVi": "... như thế nào? (hỏi tính cách/đặc điểm)",
                                "lemmaVi": "... như thế nào? (hỏi tính cách/đặc điểm)"
                            }
                        ],
                        alternatives: [
                            { label: "Đầy đủ", en: "What is our new manager like?", speakable: "What is our new manager like?" },
                            { label: "Dùng boss", en: "What's our new boss like?", speakable: "What's our new boss like?" }
                        ],
                        keywords: ["what", "our", "new", "manager", "like"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi kinh điển nơi công sở khi phòng ban vừa đón quản lý hoặc đồng nghiệp mới.",
                            "grammar_points": [
                                "'What is [ai đó] like?' hỏi tổng quan về tính cách, thái độ làm việc (không có từ 'look').",
                                "'What is' thường rút gọn thành 'What's' trong văn nói."
                            ],
                            "native_alternatives": [
                                { "en": "How is our new manager to work with?", "note_vi": "Hỏi cụ thể hơn: 'Làm việc với sếp mới thấy thế nào?'." }
                            ],
                            "pro_tip": "Khi trả lời câu hỏi 'What's ... like?', KHÔNG lặp lại từ 'like' trong câu trả lời (nói 'She's very friendly', không nói 'She's like friendly')."
                        }
                    },
                    {
                        id: "st3_04_05",
                        context: "Tình huống 5/15 • Khen tính cách đồng nghiệp",
                        stageTag: "Chặng 3: Mô tả người & vật",
                        level: "A1",
                        topic: "office",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Liệt kê 3 tính từ tích cực miêu tả tính cách với 'She's very...'.",
                        vi: "Cô ấy rất thân thiện, kiên nhẫn và dễ gần.",
                        sampleCasual: "She's very friendly, patient, and easy-going.",
                        sampleFormal: "She is very friendly, patient, and easy-going.",
                        ipa: "/ʃiːz ˈveri ˈfrendli ˈpeɪʃənt ænd ˌiːziˈɡoʊɪŋ/",
                        grammarHint: "Dùng 'She's very + danh sách tính từ'. Nhớ 'friendly' tuy có đuôi '-ly' nhưng là TÍNH TỪ (thân thiện), không phải trạng từ.",
                        buildSteps: [
                            "Cô ấy rất thân thiện",
                            "kiên nhẫn",
                            "và dễ gần"
                        ],
                        sentenceFrame: "She's very [thân thiện], [kiên nhẫn], and [dễ gần].",
                        hints: [
                            {
                                "en": "friendly",
                                "vi": "thân thiện",
                                "hintForm": "friendly",
                                "lemma": "friendly",
                                "hintVi": "thân thiện",
                                "lemmaVi": "thân thiện"
                            },
                            {
                                "en": "patient",
                                "vi": "kiên nhẫn",
                                "hintForm": "patient",
                                "lemma": "patient",
                                "hintVi": "kiên nhẫn",
                                "lemmaVi": "kiên nhẫn"
                            },
                            {
                                "en": "easy-going",
                                "vi": "dễ tính, dễ gần, thoải mái",
                                "hintForm": "easy-going",
                                "lemma": "easy-going",
                                "hintVi": "dễ tính, dễ gần, thoải mái",
                                "lemmaVi": "dễ tính, dễ gần, thoải mái"
                            }
                        ],
                        alternatives: [
                            { label: "Đầy đủ", en: "She is very friendly, patient, and easy-going.", speakable: "She is very friendly, patient, and easy-going." },
                            { label: "Dùng really", en: "She's really friendly, patient, and easy-going.", speakable: "She's really friendly, patient, and easy-going." }
                        ],
                        keywords: ["friendly", "patient", "easy-going"],
                        aiExplanation: {
                            "context_summary": "Câu trả lời hoàn hảo cho câu hỏi 'What's she like?' khi giới thiệu bạn bè hoặc đồng nghiệp.",
                            "grammar_points": [
                                "Tính từ ghép 'easy-going' mô tả người thoải mái, không hay cáu gắt hay làm khó người khác.",
                                "Phát âm 'patient' là /ˈpeɪʃənt/ (trọng âm rơi vào âm tiết đầu)."
                            ],
                            "native_alternatives": [
                                { "en": "She's super friendly, patient, and easy to get along with.", "note_vi": "'easy to get along with' = rất dễ hòa hợp." }
                            ],
                            "pro_tip": "Lưu ý 'patient' vừa là tính từ (kiên nhẫn) vừa là danh từ (bệnh nhân) — đặt sau 'be very' thì chắc chắn là tính từ."
                        }
                    },
                    {
                        id: "st3_04_06",
                        context: "Tình huống 6/15 • Mô tả hai mặt tính cách của người thân",
                        stageTag: "Chặng 3: Mô tả người & vật",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'a bit' để làm mềm nhận xét, nối với vế khen tích cực bằng 'but'.",
                        vi: "Anh trai mình hơi trầm tính, nhưng anh ấy cực kỳ tốt bụng và đáng tin cậy.",
                        sampleCasual: "My older brother is a bit quiet, but he's really kind and reliable.",
                        sampleFormal: "My older brother is a bit quiet, but he is very kind and reliable.",
                        ipa: "/maɪ ˈoʊldər ˈbrʌðər ɪz ə bɪt ˈkwaɪət bʌt hiːz ˈrɪəli kaɪnd ænd rɪˈlaɪəbl/",
                        grammarHint: "Dùng 'a bit + tính từ' (hơi...) để miêu tả khéo léo, sau đó nối bằng 'but he's really + tính từ'.",
                        buildSteps: [
                            "Anh trai mình hơi trầm tính",
                            "nhưng anh ấy",
                            "cực kỳ tốt bụng và đáng tin cậy"
                        ],
                        sentenceFrame: "My older brother is [hơi trầm tính], but he's really [tốt bụng] and [đáng tin cậy].",
                        hints: [
                            {
                                "en": "quiet",
                                "vi": "trầm tính, ít nói",
                                "hintForm": "quiet",
                                "lemma": "quiet",
                                "hintVi": "trầm tính, ít nói",
                                "lemmaVi": "trầm tính, ít nói"
                            },
                            {
                                "en": "kind",
                                "vi": "tốt bụng",
                                "hintForm": "kind",
                                "lemma": "kind",
                                "hintVi": "tốt bụng",
                                "lemmaVi": "tốt bụng"
                            },
                            {
                                "en": "reliable",
                                "vi": "đáng tin cậy",
                                "hintForm": "reliable",
                                "lemma": "reliable",
                                "hintVi": "đáng tin cậy",
                                "lemmaVi": "đáng tin cậy"
                            }
                        ],
                        alternatives: [
                            { label: "Dùng shy", en: "My older brother is a bit shy, but he's really kind and reliable.", speakable: "My older brother is a bit shy, but he's really kind and reliable." },
                            { label: "Dùng a little", en: "My older brother is a little quiet, but he's very kind and reliable.", speakable: "My older brother is a little quiet, but he's very kind and reliable." }
                        ],
                        keywords: ["older", "brother", "quiet", "kind", "reliable"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu kể về gia đình hoặc bạn bè rất tự nhiên và tinh tế (tránh nhận xét quá cứng nhắc).",
                            "grammar_points": [
                                "'a bit + tính từ' (hơi một chút) giúp giảm nhẹ các tính từ dễ nhạy cảm như quiet, shy, strict.",
                                "'reliable' (đáng tin cậy, luôn giữ lời và làm việc chắc chắn) là tính từ cực hay cho cả đời sống lẫn công việc."
                            ],
                            "native_alternatives": [
                                { "en": "My older brother is a bit reserved, but he's super kind and dependable.", "note_vi": "'reserved' (kín đáo) và 'dependable' (đáng tin cậy) nghe rất mượt." }
                            ],
                            "pro_tip": "Phân biệt chính tả và phát âm 2 từ hay bị viết nhầm: 'quiet' /ˈkwaɪət/ (yên tĩnh, ít nói) ≠ 'quite' /kwaɪt/ (khá là)."
                        }
                    },
                    {
                        id: "st3_04_07",
                        context: "Tình huống 7/15 • Hỏi thời tiết trước chuyến du lịch",
                        stageTag: "Chặng 3: Mô tả người & vật",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "question",
                        explanation: "Mở rộng cấu trúc 'What's ... like?' để hỏi đặc điểm thời tiết theo mùa.",
                        vi: "Thời tiết ở Đà Lạt vào tháng Mười hai như thế nào?",
                        sampleCasual: "What's the weather like in Da Lat in December?",
                        sampleFormal: "What is the weather like in Da Lat in December?",
                        ipa: "/wʌts ðə ˈweðər laɪk ɪn dɑː lɑːt ɪn dɪˈsembər/",
                        grammarHint: "Hỏi thời tiết luôn dùng 'What's the weather like...?' (không bỏ 'the' trước 'weather'). Dùng giới từ 'in' cho cả tên thành phố ('in Da Lat') và tháng ('in December').",
                        buildSteps: [
                            "Thời tiết như thế nào",
                            "ở Đà Lạt",
                            "vào tháng Mười hai"
                        ],
                        sentenceFrame: "What's the [thời tiết] like in Da Lat in [tháng 12]?",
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
                                "en": "December",
                                "vi": "tháng Mười hai",
                                "hintForm": "December",
                                "lemma": "December",
                                "hintVi": "tháng Mười hai",
                                "lemmaVi": "tháng Mười hai"
                            }
                        ],
                        alternatives: [
                            { label: "Đầy đủ", en: "What is the weather like in Da Lat in December?", speakable: "What is the weather like in Da Lat in December?" },
                            { label: "Đổi vị trí thời gian", en: "In December, what's the weather like in Da Lat?", speakable: "In December, what's the weather like in Da Lat?" }
                        ],
                        keywords: ["what", "weather", "like", "da", "lat", "december"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi cực kỳ thiết thực khi lên kế hoạch du lịch để biết cần mang quần áo gì.",
                            "grammar_points": [
                                "'What's ... like?' không chỉ dùng cho người mà còn dùng rất phổ biến cho thời tiết, thành phố, khách sạn, đồ ăn.",
                                "Tháng trong tiếng Anh luôn viết hoa chữ cái đầu ('December') và đi với giới từ 'in'."
                            ],
                            "native_alternatives": [
                                { "en": "How's the weather in Da Lat in December?", "note_vi": "Nếu dùng 'How's' thì KHÔNG có 'like' ở cuối câu." }
                            ],
                            "pro_tip": "Nhớ quy tắc vàng: 'What's the weather LIKE?' (có like) = 'How's the weather?' (không có like). Đừng trộn hai câu thành 'How's the weather like?'."
                        }
                    },
                    {
                        id: "st3_04_08",
                        context: "Tình huống 8/15 • Hỏi review đồ ăn ở quán mới",
                        stageTag: "Chặng 3: Mô tả người & vật",
                        level: "A2",
                        topic: "food_shop",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'What's the food like...?' để hỏi cảm nhận chung về chất lượng món ăn.",
                        vi: "Đồ ăn ở nhà hàng mới đó thế nào?",
                        sampleCasual: "What's the food like at that new restaurant?",
                        sampleFormal: "What is the food like at that new restaurant?",
                        ipa: "/wʌts ðə fuːd laɪk æt ðæt nuː ˈrestrɑːnt/",
                        grammarHint: "'food' không đếm được -> dùng động từ số ít 'What's the food like'. Dùng giới từ 'at' trước địa điểm ăn uống cụ thể ('at that new restaurant').",
                        buildSteps: [
                            "Đồ ăn như thế nào",
                            "tại nhà hàng mới đó"
                        ],
                        sentenceFrame: "What's the [đồ ăn] like at that new [nhà hàng]?",
                        hints: [
                            {
                                "en": "food",
                                "vi": "đồ ăn, thức ăn",
                                "hintForm": "food",
                                "lemma": "food",
                                "hintVi": "đồ ăn, thức ăn",
                                "lemmaVi": "đồ ăn, thức ăn"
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
                            { label: "Đầy đủ", en: "What is the food like at that new restaurant?", speakable: "What is the food like at that new restaurant?" },
                            { label: "Dùng How", en: "How's the food at that new restaurant?", speakable: "How's the food at that new restaurant?" }
                        ],
                        keywords: ["what", "food", "like", "new", "restaurant"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi cực quen thuộc khi xin đánh giá từ bạn bè đã đi ăn thử ở một quán mới mở.",
                            "grammar_points": [
                                "'the food' chỉ đồ ăn cụ thể tại nhà hàng đó nên có mạo từ 'the'.",
                                "Giới từ 'at' dùng tự nhiên cho nhà hàng, quán cà phê ('at that new restaurant')."
                            ],
                            "native_alternatives": [
                                { "en": "Is the food any good at that new restaurant?", "note_vi": "Cách hỏi thân mật kiểu bản xứ: 'Đồ ăn quán mới đó có ra gì không?'." }
                            ],
                            "pro_tip": "Phát âm 'restaurant' chuẩn giọng Mỹ chỉ có 2 âm tiết gọn gàng: /ˈrestrɑːnt/ (như 'rét-troăng'), không cần đọc nặng thành 3 âm tiết."
                        }
                    },
                    {
                        id: "st3_04_09",
                        context: "Tình huống 9/15 • Nhận xét về khách sạn đang ở",
                        stageTag: "Chặng 3: Mô tả người & vật",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Mô tả đặc điểm không gian lưu trú bằng chuỗi tính từ đối lập nhẹ qua 'but'.",
                        vi: "Khách sạn nhỏ nhưng sạch sẽ, yên tĩnh và rất ấm cúng.",
                        sampleCasual: "The hotel is small, but it's clean, quiet, and very cozy.",
                        sampleFormal: "The hotel is small, but it is clean, quiet, and very cozy.",
                        ipa: "/ðə hoʊˈtel ɪz smɔːl bʌt ɪts kliːn ˈkwaɪət ænd ˈveri ˈkoʊzi/",
                        grammarHint: "Vế 1 giới thiệu 'The hotel is small', vế 2 thay bằng đại từ 'it's' nối 3 tính từ mô tả không gian: 'clean, quiet, and very cozy'.",
                        buildSteps: [
                            "Khách sạn thì nhỏ",
                            "nhưng nó sạch sẽ, yên tĩnh",
                            "và rất ấm cúng"
                        ],
                        sentenceFrame: "The hotel is small, but it's [sạch sẽ], [yên tĩnh], and very [ấm cúng].",
                        hints: [
                            {
                                "en": "clean",
                                "vi": "sạch sẽ",
                                "hintForm": "clean",
                                "lemma": "clean",
                                "hintVi": "sạch sẽ",
                                "lemmaVi": "sạch sẽ"
                            },
                            {
                                "en": "quiet",
                                "vi": "yên tĩnh",
                                "hintForm": "quiet",
                                "lemma": "quiet",
                                "hintVi": "yên tĩnh",
                                "lemmaVi": "yên tĩnh"
                            },
                            {
                                "en": "cozy",
                                "vi": "ấm cúng, dễ chịu",
                                "hintForm": "cozy",
                                "lemma": "cozy",
                                "hintVi": "ấm cúng, dễ chịu",
                                "lemmaVi": "ấm cúng, dễ chịu"
                            }
                        ],
                        alternatives: [
                            { label: "Rút gọn chủ ngữ", en: "The hotel is small, but clean, quiet, and very cozy.", speakable: "The hotel is small, but clean, quiet, and very cozy." },
                            { label: "Đầy đủ", en: "The hotel is small, but it is clean, quiet, and very cozy.", speakable: "The hotel is small, but it is clean, quiet, and very cozy." }
                        ],
                        keywords: ["hotel", "small", "clean", "quiet", "cozy"],
                        aiExplanation: {
                            "context_summary": "Câu nhận xét cực kỳ tự nhiên khi chia sẻ trải nghiệm phòng khách sạn hoặc homestay với bạn bè.",
                            "grammar_points": [
                                "'cozy' (Anh-Anh viết 'cosy') là tính từ đắt giá chỉ không gian nhỏ gọn nhưng ấm áp, thoải mái.",
                                "Tránh lặp lại 'The hotel' ở vế 2 bằng cách dùng đại từ 'it's'."
                            ],
                            "native_alternatives": [
                                { "en": "The hotel is a bit small, but it's spotless and super cozy.", "note_vi": "'spotless' = sạch bong không một vết bụi." }
                            ],
                            "pro_tip": "Khi viết review hoặc kể chuyện du lịch, bộ 3 tính từ 'clean, quiet, and cozy' áp dụng được cho hầu hết khách sạn, quán cà phê và homestay."
                        }
                    },
                    {
                        id: "st3_04_10",
                        context: "Tình huống 10/15 • Mô tả chất liệu và tính năng của chiếc ba lô",
                        stageTag: "Chặng 3: Mô tả người & vật",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Mô tả đồ vật kết hợp màu sắc, trọng lượng và cấu trúc chất liệu 'made of + chất liệu'.",
                        vi: "Chiếc ba lô của mình màu đen, gọn nhẹ và làm bằng chất liệu chống nước.",
                        sampleCasual: "My backpack is black, lightweight, and made of waterproof material.",
                        sampleFormal: "My backpack is black, lightweight, and made of waterproof material.",
                        ipa: "/maɪ ˈbækpæk ɪz blæk ˈlaɪtweɪt ænd meɪd əv ˈwɔːtərpruːf məˈtɪriəl/",
                        grammarHint: "Dùng cụm 'be made of + chất liệu' (được làm bằng...) để nói chất liệu đồ vật. 'lightweight' là tính từ ghép nghĩa là gọn nhẹ.",
                        buildSteps: [
                            "Chiếc ba lô của mình màu đen",
                            "gọn nhẹ",
                            "và làm bằng chất liệu chống nước"
                        ],
                        sentenceFrame: "My [ba lô] is black, [gọn nhẹ], and [làm bằng] [chống nước] material.",
                        hints: [
                            {
                                "en": "backpack",
                                "vi": "ba lô",
                                "hintForm": "backpack",
                                "lemma": "backpack",
                                "hintVi": "ba lô",
                                "lemmaVi": "ba lô"
                            },
                            {
                                "en": "lightweight",
                                "vi": "gọn nhẹ, trọng lượng nhẹ",
                                "hintForm": "lightweight",
                                "lemma": "lightweight",
                                "hintVi": "gọn nhẹ, trọng lượng nhẹ",
                                "lemmaVi": "gọn nhẹ, trọng lượng nhẹ"
                            },
                            {
                                "en": "made of",
                                "vi": "được làm bằng (chất liệu)",
                                "hintForm": "made of",
                                "lemma": "made of",
                                "hintVi": "được làm bằng (chất liệu)",
                                "lemmaVi": "được làm bằng (chất liệu)"
                            },
                            {
                                "en": "waterproof",
                                "vi": "chống nước",
                                "hintForm": "waterproof",
                                "lemma": "waterproof",
                                "hintVi": "chống nước",
                                "lemmaVi": "chống nước"
                            }
                        ],
                        alternatives: [
                            { label: "Dùng light", en: "My backpack is black, light, and made of waterproof material.", speakable: "My backpack is black, light, and made of waterproof material." },
                            { label: "Dùng fabric", en: "My backpack is black, lightweight, and made of waterproof fabric.", speakable: "My backpack is black, lightweight, and made of waterproof fabric." }
                        ],
                        keywords: ["backpack", "black", "lightweight", "made", "waterproof", "material"],
                        aiExplanation: {
                            "context_summary": "Rất hữu ích khi mô tả hành lý bị thất lạc ở sân bay hoặc review sản phẩm mua sắm.",
                            "grammar_points": [
                                "Cấu trúc 'be made of + chất liệu' dùng khi chất liệu gốc vẫn nhìn thấy rõ (leather, cotton, plastic, waterproof material).",
                                "Trong chuỗi liệt kê chung động từ 'is', chỉ cần dùng một lần 'is' ở đầu: 'is black, lightweight, and made of...'."
                            ],
                            "native_alternatives": [
                                { "en": "My backpack is black, super light, and completely waterproof.", "note_vi": "Gọn hơn khi dùng thẳng 'waterproof' làm tính từ." }
                            ],
                            "pro_tip": "Hậu tố '-proof' ghép sau danh từ tạo tính từ chống lại thứ đó cực tiện: 'waterproof' (chống nước), 'windproof' (chắn gió), 'soundproof' (cách âm)."
                        }
                    },
                    {
                        id: "st3_04_11",
                        context: "Tình huống 11/15 • Mô tả món đồ muốn mua tại cửa hàng",
                        stageTag: "Chặng 3: Mô tả người & vật",
                        level: "A2",
                        topic: "food_shop",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Luyện trật tự chuẩn khi ghép 3 tính từ mô tả một đồ vật: Kích thước -> Màu sắc -> Chất liệu + Danh từ.",
                        vi: "Mình đang tìm một chiếc túi da nhỏ màu nâu.",
                        sampleCasual: "I'm looking for a small brown leather bag.",
                        sampleFormal: "I am looking for a small brown leather bag.",
                        ipa: "/aɪm ˈlʊkɪŋ fɔːr ə smɔːl braʊn ˈleðər bæɡ/",
                        grammarHint: "Chú ý trật tự tính từ trong tiếng Anh ngược với tiếng Việt: đặt kích thước ('small') -> màu sắc ('brown') -> chất liệu ('leather') ngay trước danh từ chính ('bag').",
                        buildSteps: [
                            "Mình đang tìm kiếm",
                            "một chiếc (nhỏ -> màu nâu -> bằng da)",
                            "túi"
                        ],
                        sentenceFrame: "I'm [đang tìm] a [nhỏ] [màu nâu] [túi da].",
                        hints: [
                            {
                                "en": "look for",
                                "vi": "tìm kiếm",
                                "hintForm": "look for",
                                "lemma": "look for",
                                "hintVi": "tìm kiếm",
                                "lemmaVi": "tìm kiếm"
                            },
                            {
                                "en": "brown",
                                "vi": "màu nâu",
                                "hintForm": "brown",
                                "lemma": "brown",
                                "hintVi": "màu nâu",
                                "lemmaVi": "màu nâu"
                            },
                            {
                                "en": "leather bag",
                                "vi": "túi da",
                                "hintForm": "leather bag",
                                "lemma": "leather bag",
                                "hintVi": "túi da",
                                "lemmaVi": "túi da"
                            }
                        ],
                        alternatives: [
                            { label: "Đầy đủ", en: "I am looking for a small brown leather bag.", speakable: "I am looking for a small brown leather bag." },
                            { label: "Dùng handbag", en: "I'm looking for a small brown leather handbag.", speakable: "I'm looking for a small brown leather handbag." }
                        ],
                        keywords: ["looking", "for", "small", "brown", "leather", "bag"],
                        aiExplanation: {
                            "context_summary": "Tình huống mua sắm và mô tả sản phẩm kinh điển để luyện đúng trật tự tính từ (Adjective Order).",
                            "grammar_points": [
                                "Tiếng Việt nói 'túi -> da -> nhỏ -> màu nâu', nhưng tiếng Anh xếp ngược lại: 'small (cỡ) + brown (màu) + leather (chất liệu) + bag (vật)'.",
                                "Cụm 'look for' ở Hiện tại tiếp diễn ('I'm looking for') diễn tả nhu cầu đang tìm mua ngay tại cửa hàng."
                            ],
                            "native_alternatives": [
                                { "en": "I'm looking for a compact brown leather bag.", "note_vi": "'compact' = nhỏ gọn, rất hay dùng trong mua sắm." }
                            ],
                            "pro_tip": "Mẹo nhớ nhanh thứ tự tính từ cho đồ vật: Cỡ -> Màu -> Chất liệu -> Tên vật (VD: a big white cotton shirt, a small brown leather bag)."
                        }
                    },
                    {
                        id: "st3_04_12",
                        context: "Tình huống 12/15 • Nhận xét thiết bị mới tại văn phòng",
                        stageTag: "Chặng 3: Mô tả người & vật",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Kết hợp 'looks + tính từ' (diện mạo bên ngoài) và 'has + tính từ + danh từ' (đặc điểm cấu tạo) cho đồ vật.",
                        vi: "Chiếc điện thoại mới này trông rất hiện đại và có màn hình lớn.",
                        sampleCasual: "This new phone looks very modern and has a large screen.",
                        sampleFormal: "This new phone looks very modern and has a large screen.",
                        ipa: "/ðɪs nuː foʊn lʊks ˈveri ˈmɑːdərn ænd hæz ə lɑːrdʒ skriːn/",
                        grammarHint: "Chủ ngữ số ít 'This new phone' -> chia 'looks' (không có 'like' vì 'modern' là tính từ) và 'has a large screen' (nhớ mạo từ 'a' trước danh từ đếm được số ít 'screen').",
                        buildSteps: [
                            "Chiếc điện thoại mới này",
                            "trông rất hiện đại",
                            "và có một màn hình lớn"
                        ],
                        sentenceFrame: "This new phone looks very [hiện đại] and has a [màn hình lớn].",
                        hints: [
                            {
                                "en": "modern",
                                "vi": "hiện đại",
                                "hintForm": "modern",
                                "lemma": "modern",
                                "hintVi": "hiện đại",
                                "lemmaVi": "hiện đại"
                            },
                            {
                                "en": "large screen",
                                "vi": "màn hình lớn",
                                "hintForm": "large screen",
                                "lemma": "large screen",
                                "hintVi": "màn hình lớn",
                                "lemmaVi": "màn hình lớn"
                            }
                        ],
                        alternatives: [
                            { label: "Dùng big", en: "This new phone looks very modern and has a big screen.", speakable: "This new phone looks very modern and has a big screen." },
                            { label: "Dùng really", en: "This new phone looks really modern and has a large screen.", speakable: "This new phone looks really modern and has a large screen." }
                        ],
                        keywords: ["new", "phone", "looks", "modern", "has", "large", "screen"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu mô tả đồ công nghệ và sản phẩm rất thông dụng khi nói chuyện với bạn bè, đồng nghiệp.",
                            "grammar_points": [
                                "'looks + tính từ' diễn tả ấn tượng thị giác bên ngoài ('looks very modern').",
                                "Danh từ số ít đếm được 'screen' cần có mạo từ 'a' đi kèm ('a large screen')."
                            ],
                            "native_alternatives": [
                                { "en": "This new phone has a sleek design and a big screen.", "note_vi": "'sleek design' = thiết kế bóng bẩy, tinh tế — rất hay dùng cho đồ công nghệ." }
                            ],
                            "pro_tip": "Cẩn thận: không nói 'looks like modern' (sai vì 'modern' là tính từ). Chỉ dùng 'looks modern'."
                        }
                    },
                    {
                        id: "st3_04_13",
                        context: "Tình huống 13/15 • Khen nét giống nhau trong gia đình",
                        stageTag: "Chặng 3: Mô tả người & vật",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Dùng 'look like + danh từ' (nhấn mạnh mức độ với 'a lot') để nói ai đó trông giống ai.",
                        vi: "Con gái bạn trông rất giống mẹ của bé.",
                        sampleCasual: "Your daughter looks a lot like her mother.",
                        sampleFormal: "Your daughter looks very much like her mother.",
                        ipa: "/jʊr ˈdɔːtər lʊks ə lɑːt laɪk hɜːr ˈmʌðər/",
                        grammarHint: "Cấu trúc nói ai giống ai: 'S + look(s) + (a lot) + like + người/vật'. Đặt 'a lot' vào giữa 'looks' và 'like' (KHÔNG nói 'very like').",
                        buildSteps: [
                            "Con gái bạn",
                            "trông rất giống ('looks a lot like')",
                            "mẹ của bé"
                        ],
                        sentenceFrame: "Your [con gái] [trông rất giống] her [mẹ].",
                        hints: [
                            {
                                "en": "daughter",
                                "vi": "con gái",
                                "hintForm": "daughter",
                                "lemma": "daughter",
                                "hintVi": "con gái",
                                "lemmaVi": "con gái"
                            },
                            {
                                "en": "look a lot like",
                                "vi": "trông rất giống",
                                "hintForm": "look a lot like",
                                "lemma": "look a lot like",
                                "hintVi": "trông rất giống",
                                "lemmaVi": "trông rất giống"
                            }
                        ],
                        alternatives: [
                            { label: "Dùng mom", en: "Your daughter looks a lot like her mom.", speakable: "Your daughter looks a lot like her mom." },
                            { label: "Dùng just like", en: "Your daughter looks just like her mother.", speakable: "Your daughter looks just like her mother." }
                        ],
                        keywords: ["daughter", "looks", "lot", "like", "mother"],
                        aiExplanation: {
                            "context_summary": "Câu khen ngợi cực kỳ thân thiện và ấm áp khi gặp gia đình bạn bè hoặc xem ảnh con cái của đồng nghiệp.",
                            "grammar_points": [
                                "Muốn nhấn mạnh 'rất giống', đặt 'a lot' hoặc 'just' ngay trước 'like': 'looks a lot like' / 'looks just like'.",
                                "KHÔNG dùng 'very like' trong tiếng Anh."
                            ],
                            "native_alternatives": [
                                { "en": "Your daughter takes after her mom.", "note_vi": "Cụm động từ 'take after' = thừa hưởng nét giống (ngoại hình hoặc tính cách) từ bố mẹ." }
                            ],
                            "pro_tip": "Chú ý phát âm 'daughter' là /ˈdɔːtər/ — cụm chữ 'gh' hoàn toàn câm."
                        }
                    },
                    {
                        id: "st3_04_14",
                        context: "Tình huống 14/15 • Mô tả kết hợp phủ định ngoại hình và điểm nổi bật",
                        stageTag: "Chặng 3: Mô tả người & vật",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "negative",
                        explanation: "Luyện câu phủ định với 'isn't very + tính từ' kết hợp vế khen dùng 'has a + tính từ + danh từ'.",
                        vi: "Anh ấy không cao lắm, nhưng anh ấy có một nụ cười rất ấm áp.",
                        sampleCasual: "He isn't very tall, but he has a very warm smile.",
                        sampleFormal: "He is not very tall, but he has a very warm smile.",
                        ipa: "/hiː ˈɪznt ˈveri tɔːl bʌt hiː hæz ə ˈveri wɔːrm smaɪl/",
                        grammarHint: "Phủ định đặc điểm vóc dáng dùng 'He isn't very tall' (không cao lắm). Vế sau dùng 'has a very warm smile' (nhớ mạo từ 'a' trước 'warm smile').",
                        buildSteps: [
                            "Anh ấy không cao lắm",
                            "nhưng anh ấy có",
                            "một nụ cười rất ấm áp"
                        ],
                        sentenceFrame: "He isn't very [cao], but he has a very [nụ cười ấm áp].",
                        hints: [
                            {
                                "en": "tall",
                                "vi": "cao",
                                "hintForm": "tall",
                                "lemma": "tall",
                                "hintVi": "cao",
                                "lemmaVi": "cao"
                            },
                            {
                                "en": "warm smile",
                                "vi": "nụ cười ấm áp",
                                "hintForm": "warm smile",
                                "lemma": "warm smile",
                                "hintVi": "nụ cười ấm áp",
                                "lemmaVi": "nụ cười ấm áp"
                            }
                        ],
                        alternatives: [
                            { label: "Dùng He's not", en: "He's not very tall, but he has a very warm smile.", speakable: "He's not very tall, but he has a very warm smile." },
                            { label: "Dùng really", en: "He isn't very tall, but he has a really warm smile.", speakable: "He isn't very tall, but he has a really warm smile." }
                        ],
                        keywords: ["isn't", "very", "tall", "has", "warm", "smile"],
                        aiExplanation: {
                            "context_summary": "Cách mô tả ngoại hình vừa chân thực vừa lịch sự, nhấn vào nét duyên của đối phương.",
                            "grammar_points": [
                                "'isn't very tall' (không cao lắm) nghe mềm mại và lịch sự hơn nhiều so với nói thẳng 'is short'.",
                                "'smile' là danh từ đếm được số ít nên cần mạo từ 'a' ('a very warm smile')."
                            ],
                            "native_alternatives": [
                                { "en": "He's not super tall, but he has such a warm smile.", "note_vi": "Cụm 'such a warm smile' giúp lời khen thêm cảm xúc." }
                            ],
                            "pro_tip": "Mẹo giao tiếp lịch sự: thay vì dùng từ mang sắc thái chê thẳng (short, old, noisy), hãy dùng 'not very + từ trái nghĩa' (not very tall, not very young, not very quiet)."
                        }
                    },
                    {
                        id: "st3_04_15",
                        context: "Tình huống 15/15 • Phỏng vấn: Tự mô tả điểm mạnh tính cách của bản thân",
                        stageTag: "Chặng 3: Mô tả người & vật",
                        level: "A2",
                        topic: "interview",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Ứng dụng tính từ mô tả tính cách chuyên nghiệp và cấu trúc 'easy to + V' trong phỏng vấn.",
                        vi: "Mình là người tỉ mỉ, bình tĩnh và rất dễ làm việc cùng.",
                        sampleCasual: "I'm detail-oriented, calm, and easy to work with.",
                        sampleFormal: "I am detail-oriented, calm, and easy to work with.",
                        ipa: "/aɪm ˈdiːteɪl ˈɔːrientɪd kɑːm ænd ˈiːzi tə wɜːrk wɪð/",
                        grammarHint: "Dùng 'I'm + chuỗi tính từ'. Cụm 'easy to work with' (dễ làm việc cùng) luôn giữ giới từ 'with' ở cuối câu.",
                        buildSteps: [
                            "Mình là người tỉ mỉ",
                            "bình tĩnh",
                            "và dễ làm việc cùng"
                        ],
                        sentenceFrame: "I'm [tỉ mỉ], [bình tĩnh], and [dễ làm việc cùng].",
                        hints: [
                            {
                                "en": "detail-oriented",
                                "vi": "tỉ mỉ, chú trọng chi tiết",
                                "hintForm": "detail-oriented",
                                "lemma": "detail-oriented",
                                "hintVi": "tỉ mỉ, chú trọng chi tiết",
                                "lemmaVi": "tỉ mỉ, chú trọng chi tiết"
                            },
                            {
                                "en": "calm",
                                "vi": "bình tĩnh, điềm tĩnh",
                                "hintForm": "calm",
                                "lemma": "calm",
                                "hintVi": "bình tĩnh, điềm tĩnh",
                                "lemmaVi": "bình tĩnh, điềm tĩnh"
                            },
                            {
                                "en": "easy to work with",
                                "vi": "dễ làm việc cùng",
                                "hintForm": "easy to work with",
                                "lemma": "easy to work with",
                                "hintVi": "dễ làm việc cùng",
                                "lemmaVi": "dễ làm việc cùng"
                            }
                        ],
                        alternatives: [
                            { label: "Dùng careful", en: "I'm careful, calm, and easy to work with.", speakable: "I'm careful, calm, and easy to work with." },
                            { label: "Thêm very", en: "I'm detail-oriented, calm, and very easy to work with.", speakable: "I'm detail-oriented, calm, and very easy to work with." }
                        ],
                        keywords: ["detail-oriented", "calm", "easy", "work", "with"],
                        aiExplanation: {
                            "context_summary": "Câu trả lời cực kỳ đắt giá khi nhà tuyển dụng hỏi 'How would you describe yourself?' (Bạn mô tả bản thân mình như thế nào?).",
                            "grammar_points": [
                                "'detail-oriented' là tính từ ghép chuẩn mực trong CV và phỏng vấn, chỉ người làm việc cẩn thận, soi kỹ từng chi tiết nhỏ.",
                                "Cấu trúc 'easy to + V + giới từ': 'easy to work with' (dễ làm việc cùng), 'easy to talk to' (dễ nói chuyện cùng)."
                            ],
                            "native_alternatives": [
                                { "en": "I'm very detail-oriented, stay calm under pressure, and am easy to work with.", "note_vi": "Mở rộng thêm 'stay calm under pressure' (giữ bình tĩnh dưới áp lực) cực ghi điểm." }
                            ],
                            "pro_tip": "Phát âm 'calm' là /kɑːm/ — chữ 'l' hoàn toàn câm, không đọc là 'cam-lơ'."
                        }
                    }
                ]
            },
            // =========================================================================
            // TRẠM 5: SO SÁNH HƠN & SO SÁNH NHẤT
            // =========================================================================
            {
                id: "struct_comparatives_superlatives",
                number: 17,
                stageId: "stage_3",
                stage: "Chặng 3: Hành động đang diễn ra & Mô tả",
                orderInStage: 5,
                level: "A2",
                topics: ["daily", "office", "food_shop", "travel", "interview"],
                title: "So sánh hơn & So sánh nhất — -er/more... than & the -est/most...",
                shortName: "So sánh hơn & nhất",
                formula: "So sánh hơn: Adj-er / more + Adj + than  |  So sánh nhất: the + Adj-est / the most + Adj",
                description: "So sánh hai người, đồ vật, địa điểm hoặc phương án lựa chọn (So sánh hơn) và nêu ra đối tượng nổi bật nhất trong một nhóm từ 3 trở lên (So sánh nhất).",
                tips: [
                    "Tính từ ngắn (1 âm tiết, hoặc 2 âm tiết tận cùng bằng '-y'): thêm '-er / -est' (fast -> faster / the fastest, easy -> easier / the easiest, hot -> hotter / the hottest).",
                    "Tính từ dài (từ 2 âm tiết trở lên): dùng 'more + Adj + than' và 'the most + Adj' (more expensive than / the most beautiful) — KHÔNG gộp cả hai kiểu (tránh 'more faster').",
                    "Nhớ 2 cặp bất quy tắc dùng nhiều nhất: good -> better -> the best  |  bad -> worse -> the worst. Với So sánh nhất luôn có 'the' phía trước và dùng 'in' trước nơi chốn (in Vietnam, in the office)."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st3_05_01",
                        context: "Tình huống 1/15 • So sánh hai chiếc máy tính với tính từ ngắn",
                        stageTag: "Chặng 3: So sánh hơn & nhất",
                        level: "A1",
                        topic: "office",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Luyện so sánh hơn với tính từ 1 âm tiết ('fast' -> 'faster than') và đại từ 'one' để tránh lặp danh từ.",
                        vi: "Chiếc máy tính xách tay mới của mình nhanh hơn chiếc cũ.",
                        sampleCasual: "My new laptop is faster than my old one.",
                        sampleFormal: "My new laptop is faster than my old one.",
                        ipa: "/maɪ nuː ˈlæptɑːp ɪz ˈfæstər ðæn maɪ oʊld wʌn/",
                        grammarHint: "Tính từ ngắn 1 âm tiết 'fast' -> thêm '-er' thành 'faster' + 'than' (không dùng 'more faster'). Dùng 'my old one' thay cho 'my old laptop' để câu gọn tự nhiên.",
                        buildSteps: [
                            "Chiếc laptop mới của mình",
                            "nhanh hơn ('is faster than')",
                            "chiếc cũ của mình"
                        ],
                        sentenceFrame: "My new [máy tính xách tay] is [nhanh hơn] than my [chiếc cũ].",
                        hints: [
                            {
                                "en": "laptop",
                                "vi": "máy tính xách tay",
                                "hintForm": "laptop",
                                "lemma": "laptop",
                                "hintVi": "máy tính xách tay",
                                "lemmaVi": "máy tính xách tay"
                            },
                            {
                                "en": "faster",
                                "vi": "nhanh hơn",
                                "hintForm": "faster",
                                "lemma": "faster",
                                "hintVi": "nhanh hơn",
                                "lemmaVi": "nhanh hơn"
                            },
                            {
                                "en": "old one",
                                "vi": "chiếc cũ",
                                "hintForm": "old one",
                                "lemma": "old one",
                                "hintVi": "chiếc cũ",
                                "lemmaVi": "chiếc cũ"
                            }
                        ],
                        alternatives: [
                            { label: "Dùng the old one", en: "My new laptop is faster than the old one.", speakable: "My new laptop is faster than the old one." },
                            { label: "Lặp danh từ", en: "My new laptop is faster than my old laptop.", speakable: "My new laptop is faster than my old laptop." }
                        ],
                        keywords: ["new", "laptop", "faster", "than", "old", "one"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu chuẩn mực để so sánh thiết bị, đồ dùng hằng ngày bằng tính từ ngắn.",
                            "grammar_points": [
                                "'fast' là tính từ 1 âm tiết -> thêm '-er' ('faster') và theo sau luôn là 'than' (hơn).",
                                "Người bản xứ dùng đại từ 'one' ('my old one') thay cho danh từ số ít đã nhắc trước đó ('laptop') để tránh lặp từ."
                            ],
                            "native_alternatives": [
                                { "en": "My new laptop is way faster than my old one.", "note_vi": "Thêm 'way' hoặc 'much' trước 'faster' để nhấn mạnh 'nhanh hơn hẳn'." }
                            ],
                            "pro_tip": "Cẩn thận chính tả: 'than' (so sánh hơn) khác hoàn toàn với 'then' (sau đó, rồi thì)."
                        }
                    },
                    {
                        id: "st3_05_02",
                        context: "Tình huống 2/15 • So sánh thời tiết hai thành phố (gấp đôi phụ âm)",
                        stageTag: "Chặng 3: So sánh hơn & nhất",
                        level: "A1",
                        topic: "travel",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Luyện quy tắc gấp đôi phụ âm cuối với tính từ ngắn dạng CVC ('hot' -> 'hotter').",
                        vi: "Vào mùa hè, Hà Nội nóng hơn Đà Lạt.",
                        sampleCasual: "Hanoi is hotter than Da Lat in summer.",
                        sampleFormal: "Hanoi is hotter than Da Lat in the summer.",
                        ipa: "/hæˈnɔɪ ɪz ˈhɑːtər ðæn dɑː lɑːt ɪn ˈsʌmər/",
                        grammarHint: "'hot' là tính từ ngắn kết thúc bằng phụ âm - nguyên âm - phụ âm (CVC) -> gấp đôi chữ 't' trước khi thêm '-er' thành 'hotter'.",
                        buildSteps: [
                            "Hà Nội nóng hơn",
                            "Đà Lạt",
                            "vào mùa hè"
                        ],
                        sentenceFrame: "Hanoi is [nóng hơn] than Da Lat in [mùa hè].",
                        hints: [
                            {
                                "en": "hotter",
                                "vi": "nóng hơn",
                                "hintForm": "hotter",
                                "lemma": "hotter",
                                "hintVi": "nóng hơn",
                                "lemmaVi": "nóng hơn"
                            },
                            {
                                "en": "summer",
                                "vi": "mùa hè",
                                "hintForm": "summer",
                                "lemma": "summer",
                                "hintVi": "mùa hè",
                                "lemmaVi": "mùa hè"
                            }
                        ],
                        alternatives: [
                            { label: "Thêm the", en: "Hanoi is hotter than Da Lat in the summer.", speakable: "Hanoi is hotter than Da Lat in the summer." },
                            { label: "Đảo trạng ngữ", en: "In summer, Hanoi is hotter than Da Lat.", speakable: "In summer, Hanoi is hotter than Da Lat." }
                        ],
                        keywords: ["hanoi", "hotter", "than", "da", "lat", "summer"],
                        aiExplanation: {
                            "context_summary": "Câu so sánh khí hậu, thời tiết rất hay dùng khi trò chuyện du lịch với bạn bè nước ngoài.",
                            "grammar_points": [
                                "Quy tắc gấp đôi phụ âm cuối cho tính từ 1 âm tiết dạng phụ âm-nguyên âm-phụ âm: hot -> hotter, big -> bigger, thin -> thinner.",
                                "Dùng giới từ 'in' trước các mùa ('in summer' hoặc 'in the summer')."
                            ],
                            "native_alternatives": [
                                { "en": "Summer in Hanoi is much hotter than in Da Lat.", "note_vi": "Nhấn mạnh trực tiếp vào mùa hè của hai nơi." }
                            ],
                            "pro_tip": "Phát âm 'hotter' giọng Mỹ thường làm mềm chữ 'tt' nghe gần giống âm /d/ nhẹ: /ˈhɑːdər/."
                        }
                    },
                    {
                        id: "st3_05_03",
                        context: "Tình huống 3/15 • So sánh độ khó bài học (đuôi -y -> -ier)",
                        stageTag: "Chặng 3: So sánh hơn & nhất",
                        level: "A1",
                        topic: "daily",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Luyện quy tắc đổi '-y' thành '-ier' với tính từ 2 âm tiết tận cùng là 'y' ('easy' -> 'easier').",
                        vi: "Bài học này dễ hơn bài học trước.",
                        sampleCasual: "This lesson is easier than the last one.",
                        sampleFormal: "This lesson is easier than the previous one.",
                        ipa: "/ðɪs ˈlesən ɪz ˈiːziər ðæn ðə læst wʌn/",
                        grammarHint: "Tính từ 2 âm tiết tận cùng bằng phụ âm + 'y' ('easy') được xử lý như tính từ ngắn: đổi 'y' thành 'i' rồi thêm '-er' -> 'easier' (KHÔNG nói 'more easy').",
                        buildSteps: [
                            "Bài học này",
                            "dễ hơn ('is easier than')",
                            "bài trước đó"
                        ],
                        sentenceFrame: "This [bài học] is [dễ hơn] than the [bài trước].",
                        hints: [
                            {
                                "en": "lesson",
                                "vi": "bài học",
                                "hintForm": "lesson",
                                "lemma": "lesson",
                                "hintVi": "bài học",
                                "lemmaVi": "bài học"
                            },
                            {
                                "en": "easier",
                                "vi": "dễ hơn",
                                "hintForm": "easier",
                                "lemma": "easier",
                                "hintVi": "dễ hơn",
                                "lemmaVi": "dễ hơn"
                            },
                            {
                                "en": "last one",
                                "vi": "cái trước / bài trước",
                                "hintForm": "last one",
                                "lemma": "last one",
                                "hintVi": "cái trước / bài trước",
                                "lemmaVi": "cái trước / bài trước"
                            }
                        ],
                        alternatives: [
                            { label: "Trang trọng hơn", en: "This lesson is easier than the previous one.", speakable: "This lesson is easier than the previous one." },
                            { label: "Lặp danh từ", en: "This lesson is easier than the last lesson.", speakable: "This lesson is easier than the last lesson." }
                        ],
                        keywords: ["lesson", "easier", "than", "last", "one"],
                        aiExplanation: {
                            "context_summary": "Câu nhận xét quen thuộc trong quá trình học tập hoặc trao đổi với bạn cùng lớp.",
                            "grammar_points": [
                                "Nhóm tính từ 2 âm tiết đuôi '-y' luôn đổi sang '-ier': easy -> easier, busy -> busier, happy -> happier, heavy -> heavier.",
                                "Cụm 'the last one' ở đây nghĩa là 'bài ngay trước đó' (không phải bài cuối cùng)."
                            ],
                            "native_alternatives": [
                                { "en": "This lesson is a lot easier than the previous one.", "note_vi": "Thêm 'a lot' để nhấn mạnh dễ hơn nhiều." }
                            ],
                            "pro_tip": "Đừng thấy 'easy' có 2 âm tiết mà dùng 'more easy' — hễ tính từ 2 âm tiết kết thúc bằng '-y' thì cứ đổi thẳng sang '-ier'."
                        }
                    },
                    {
                        id: "st3_05_04",
                        context: "Tình huống 4/15 • So sánh giá khi mua sắm (tính từ dài)",
                        stageTag: "Chặng 3: So sánh hơn & nhất",
                        level: "A1",
                        topic: "food_shop",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Luyện so sánh hơn với tính từ dài nhiều âm tiết: 'more + Adj + than'.",
                        vi: "Chiếc áo khoác này đắt hơn chiếc màu đen.",
                        sampleCasual: "This jacket is more expensive than the black one.",
                        sampleFormal: "This jacket is more expensive than the black one.",
                        ipa: "/ðɪs ˈdʒækɪt ɪz mɔːr ɪkˈspensɪv ðæn ðə blæk wʌn/",
                        grammarHint: "'expensive' có 3 âm tiết (tính từ dài) -> đặt 'more' phía trước và giữ nguyên từ gốc: 'more expensive than' (KHÔNG thêm '-er').",
                        buildSteps: [
                            "Chiếc áo khoác này",
                            "đắt hơn ('is more expensive than')",
                            "chiếc màu đen"
                        ],
                        sentenceFrame: "This [áo khoác] is more [đắt] than the [chiếc màu đen].",
                        hints: [
                            {
                                "en": "jacket",
                                "vi": "áo khoác",
                                "hintForm": "jacket",
                                "lemma": "jacket",
                                "hintVi": "áo khoác",
                                "lemmaVi": "áo khoác"
                            },
                            {
                                "en": "expensive",
                                "vi": "đắt tiền",
                                "hintForm": "expensive",
                                "lemma": "expensive",
                                "hintVi": "đắt tiền",
                                "lemmaVi": "đắt tiền"
                            }
                        ],
                        alternatives: [
                            { label: "Dùng cost", en: "This jacket costs more than the black one.", speakable: "This jacket costs more than the black one." },
                            { label: "Lặp danh từ", en: "This jacket is more expensive than the black jacket.", speakable: "This jacket is more expensive than the black jacket." }
                        ],
                        keywords: ["jacket", "more", "expensive", "than", "black", "one"],
                        aiExplanation: {
                            "context_summary": "Câu giao tiếp mua sắm cơ bản khi cân nhắc giá giữa hai sản phẩm cùng loại.",
                            "grammar_points": [
                                "Tính từ dài (từ 2 âm tiết trở lên, trừ đuôi '-y') dùng công thức 'more + tính từ + than'.",
                                "Dùng 'the black one' thay cho 'the black jacket' nghe rất gọn và tự nhiên."
                            ],
                            "native_alternatives": [
                                { "en": "This jacket is pricier than the black one.", "note_vi": "'pricey -> pricier' là cách nói rất bản xứ cho 'đắt hơn chút'." }
                            ],
                            "pro_tip": "Nhớ trọng âm của 'expensive' rơi vào âm tiết thứ 2: /ɪkˈspensɪv/."
                        }
                    },
                    {
                        id: "st3_05_05",
                        context: "Tình huống 5/15 • So sánh phương tiện di chuyển (tính từ dài)",
                        stageTag: "Chặng 3: So sánh hơn & nhất",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Luyện 'more comfortable than' khi so sánh trải nghiệm di chuyển giữa tàu hỏa và xe buýt.",
                        vi: "Đi tàu hỏa thoải mái hơn đi xe buýt.",
                        sampleCasual: "The train is more comfortable than the bus.",
                        sampleFormal: "Traveling by train is more comfortable than taking the bus.",
                        ipa: "/ðə treɪn ɪz mɔːr ˈkʌmftəbl ðæn ðə bʌs/",
                        grammarHint: "Dùng 'more comfortable than' cho tính từ dài 'comfortable'. Khi so sánh chung hai loại phương tiện, dùng mạo từ 'the' ('The train ... the bus').",
                        buildSteps: [
                            "Tàu hỏa",
                            "thoải mái hơn ('is more comfortable than')",
                            "xe buýt"
                        ],
                        sentenceFrame: "The [tàu hỏa] is more [thoải mái] than the [xe buýt].",
                        hints: [
                            {
                                "en": "train",
                                "vi": "tàu hỏa",
                                "hintForm": "train",
                                "lemma": "train",
                                "hintVi": "tàu hỏa",
                                "lemmaVi": "tàu hỏa"
                            },
                            {
                                "en": "comfortable",
                                "vi": "thoải mái, dễ chịu",
                                "hintForm": "comfortable",
                                "lemma": "comfortable",
                                "hintVi": "thoải mái, dễ chịu",
                                "lemmaVi": "thoải mái, dễ chịu"
                            },
                            {
                                "en": "bus",
                                "vi": "xe buýt",
                                "hintForm": "bus",
                                "lemma": "bus",
                                "hintVi": "xe buýt",
                                "lemmaVi": "xe buýt"
                            }
                        ],
                        alternatives: [
                            { label: "Dùng V-ing", en: "Taking the train is more comfortable than taking the bus.", speakable: "Taking the train is more comfortable than taking the bus." },
                            { label: "Dùng traveling", en: "Traveling by train is more comfortable than traveling by bus.", speakable: "Traveling by train is more comfortable than traveling by bus." }
                        ],
                        keywords: ["train", "more", "comfortable", "than", "bus"],
                        aiExplanation: {
                            "context_summary": "Câu đưa ra lời khuyên hoặc so sánh lựa chọn phương tiện khi lên kế hoạch du lịch, công tác.",
                            "grammar_points": [
                                "'comfortable' là tính từ dài -> dùng 'more comfortable than'.",
                                "Đặt 'the' trước tên phương tiện công cộng khi nói chung về loại phương tiện đó ('The train', 'the bus')."
                            ],
                            "native_alternatives": [
                                { "en": "Taking the train is way more comfortable than riding the bus.", "note_vi": "Tự nhiên hơn trong văn nói khi bạn muốn thuyết phục bạn bè chọn tàu hỏa." }
                            ],
                            "pro_tip": "Phát âm chuẩn của 'comfortable' chỉ có 3 âm tiết gọn gàng: /ˈkʌmftəbl/ ('cămf-tơ-bồ'), không đọc thành 4 âm tiết 'com-pho-tây-bồ'."
                        }
                    },
                    {
                        id: "st3_05_06",
                        context: "Tình huống 6/15 • So sánh bất quy tắc 'better' kèm mức độ 'much'",
                        stageTag: "Chặng 3: So sánh hơn & nhất",
                        level: "A2",
                        topic: "food_shop",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Luyện dạng so sánh hơn bất quy tắc của 'good' là 'better' và dùng 'much' để nhấn mạnh (không dùng 'very').",
                        vi: "Cà phê ở đây ngon hơn nhiều so với ở văn phòng.",
                        sampleCasual: "The coffee here is much better than at the office.",
                        sampleFormal: "The coffee here is much better than the coffee at the office.",
                        ipa: "/ðə ˈkɔːfi hɪr ɪz mʌtʃ ˈbetər ðæn æt ði ˈɔːfɪs/",
                        grammarHint: "So sánh hơn của 'good' là 'better' (KHÔNG nói 'gooder' hay 'more better'). Muốn nhấn mạnh 'hơn nhiều', dùng 'much better' hoặc 'a lot better' — tuyệt đối KHÔNG dùng 'very better'.",
                        buildSteps: [
                            "Cà phê ở đây",
                            "ngon hơn nhiều ('is much better than')",
                            "ở văn phòng"
                        ],
                        sentenceFrame: "The coffee here is [ngon hơn nhiều] than at the [văn phòng].",
                        hints: [
                            {
                                "en": "much better",
                                "vi": "tốt hơn nhiều, ngon hơn nhiều",
                                "hintForm": "much better",
                                "lemma": "much better",
                                "hintVi": "tốt hơn nhiều, ngon hơn nhiều",
                                "lemmaVi": "tốt hơn nhiều, ngon hơn nhiều"
                            },
                            {
                                "en": "office",
                                "vi": "văn phòng",
                                "hintForm": "office",
                                "lemma": "office",
                                "hintVi": "văn phòng",
                                "lemmaVi": "văn phòng"
                            }
                        ],
                        alternatives: [
                            { label: "Đầy đủ", en: "The coffee here is much better than the coffee at the office.", speakable: "The coffee here is much better than the coffee at the office." },
                            { label: "Dùng a lot", en: "The coffee here is a lot better than at the office.", speakable: "The coffee here is a lot better than at the office." }
                        ],
                        keywords: ["coffee", "here", "much", "better", "than", "office"],
                        aiExplanation: {
                            "context_summary": "Câu khen đồ ăn thức uống cực kỳ tự nhiên khi rủ đồng nghiệp đi quán cà phê mới.",
                            "grammar_points": [
                                "'good' biến đổi bất quy tắc thành 'better' (so sánh hơn) và 'the best' (so sánh nhất).",
                                "Để nhấn mạnh mức độ trước từ so sánh hơn, dùng 'much' hoặc 'a lot' (không bao giờ dùng 'very')."
                            ],
                            "native_alternatives": [
                                { "en": "The coffee here is way better than our office coffee.", "note_vi": "Gọn và cực kỳ gần gũi kiểu bản xứ." }
                            ],
                            "pro_tip": "Khắc cốt ghi tâm lỗi kinh điển: KHÔNG nói 'very better' hay 'more better' -> luôn dùng 'much better' hoặc 'a lot better'."
                        }
                    },
                    {
                        id: "st3_05_07",
                        context: "Tình huống 7/15 • So sánh bất quy tắc 'worse' khi gặp tắc đường",
                        stageTag: "Chặng 3: So sánh hơn & nhất",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Luyện dạng so sánh hơn bất quy tắc của 'bad' là 'worse' đi cùng danh từ không đếm được 'traffic'.",
                        vi: "Hôm nay giao thông tệ hơn hôm qua nhiều.",
                        sampleCasual: "The traffic today is much worse than yesterday.",
                        sampleFormal: "The traffic today is much worse than it was yesterday.",
                        ipa: "/ðə ˈtræfɪk təˈdeɪ ɪz mʌtʃ wɜːrs ðæn ˈjestərdeɪ/",
                        grammarHint: "So sánh hơn của 'bad' là 'worse' (KHÔNG nói 'badder' hay 'more bad'). 'traffic' không đếm được nên chia động từ số ít 'is'.",
                        buildSteps: [
                            "Giao thông hôm nay",
                            "tệ hơn nhiều ('is much worse than')",
                            "hôm qua"
                        ],
                        sentenceFrame: "The [giao thông] today is much [tệ hơn] than [hôm qua].",
                        hints: [
                            {
                                "en": "traffic",
                                "vi": "giao thông, xe cộ",
                                "hintForm": "traffic",
                                "lemma": "traffic",
                                "hintVi": "giao thông, xe cộ",
                                "lemmaVi": "giao thông, xe cộ"
                            },
                            {
                                "en": "worse",
                                "vi": "tệ hơn, xấu hơn",
                                "hintForm": "worse",
                                "lemma": "worse",
                                "hintVi": "tệ hơn, xấu hơn",
                                "lemmaVi": "tệ hơn, xấu hơn"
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
                            { label: "Dùng a lot", en: "The traffic today is a lot worse than yesterday.", speakable: "The traffic today is a lot worse than yesterday." },
                            { label: "Dùng Today's traffic", en: "Today's traffic is much worse than yesterday.", speakable: "Today's traffic is much worse than yesterday." }
                        ],
                        keywords: ["traffic", "today", "much", "worse", "than", "yesterday"],
                        aiExplanation: {
                            "context_summary": "Câu mở chuyện cực phổ biến khi vừa đến văn phòng sau giờ cao điểm.",
                            "grammar_points": [
                                "'bad' -> 'worse' (so sánh hơn) -> 'the worst' (so sánh nhất).",
                                "'traffic' là danh từ không đếm được, không thêm '-s' và luôn đi với động từ số ít 'is'."
                            ],
                            "native_alternatives": [
                                { "en": "Traffic is so much worse today than yesterday.", "note_vi": "Thêm 'so much' để nhấn mạnh cảm xúc ngán ngẩm vì kẹt xe." }
                            ],
                            "pro_tip": "Phân biệt kỹ hai từ dễ viết nhầm: 'worse' /wɜːrs/ (tệ hơn — kết thúc bằng 'se') và 'worst' /wɜːrst/ (tệ nhất — kết thúc bằng 'st')."
                        }
                    },
                    {
                        id: "st3_05_08",
                        context: "Tình huống 8/15 • Đặt câu hỏi so sánh lựa chọn khi mua đồ",
                        stageTag: "Chặng 3: So sánh hơn & nhất",
                        level: "A2",
                        topic: "food_shop",
                        tense: "present",
                        form: "question",
                        explanation: "Luyện đặt câu hỏi lựa chọn giữa hai đồ vật với 'Which + N + is + Adj-er, this one or that one?'.",
                        vi: "Chiếc máy tính xách tay nào nhẹ hơn, chiếc này hay chiếc kia?",
                        sampleCasual: "Which laptop is lighter, this one or that one?",
                        sampleFormal: "Which laptop is lighter, this one or that one?",
                        ipa: "/wɪtʃ ˈlæptɑːp ɪz ˈlaɪtər ðɪs wʌn ɔːr ðæt wʌn/",
                        grammarHint: "Khi lựa chọn giữa một số lượng cụ thể (2 chiếc trước mặt), dùng 'Which' (nào) thay vì 'What'. Tính từ ngắn 'light' -> 'lighter'.",
                        buildSteps: [
                            "Chiếc laptop nào",
                            "nhẹ hơn ('is lighter')",
                            "chiếc này hay chiếc kia"
                        ],
                        sentenceFrame: "Which [máy tính xách tay] is [nhẹ hơn], this one or that one?",
                        hints: [
                            {
                                "en": "laptop",
                                "vi": "máy tính xách tay",
                                "hintForm": "laptop",
                                "lemma": "laptop",
                                "hintVi": "máy tính xách tay",
                                "lemmaVi": "máy tính xách tay"
                            },
                            {
                                "en": "lighter",
                                "vi": "nhẹ hơn",
                                "hintForm": "lighter",
                                "lemma": "lighter",
                                "hintVi": "nhẹ hơn",
                                "lemmaVi": "nhẹ hơn"
                            }
                        ],
                        alternatives: [
                            { label: "Dùng bỏ laptop", en: "Which one is lighter, this one or that one?", speakable: "Which one is lighter, this one or that one?" },
                            { label: "Dùng rút gọn", en: "Which laptop is lighter, this or that?", speakable: "Which laptop is lighter, this or that?" }
                        ],
                        keywords: ["which", "laptop", "lighter", "this", "one", "that"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi thực tế cực kỳ hữu ích khi nhờ nhân viên bán hàng tư vấn giữa hai món đồ.",
                            "grammar_points": [
                                "'Which' dùng khi phạm vi lựa chọn hẹp và rõ ràng (chỉ có 2–3 món trước mặt).",
                                "Trong câu hỏi lựa chọn kết thúc bằng 'A or B?', KHÔNG cần từ 'than' sau 'lighter'."
                            ],
                            "native_alternatives": [
                                { "en": "Between these two laptops, which one is lighter?", "note_vi": "Thêm 'Between these two' ở đầu câu để khoanh vùng rõ ràng." }
                            ],
                            "pro_tip": "Chú ý: chỉ dùng 'than' khi có vế so sánh đi ngay sau ('A is lighter than B'). Trong câu hỏi 'Which is lighter, A or B?' thì không có 'than'."
                        }
                    },
                    {
                        id: "st3_05_09",
                        context: "Tình huống 9/15 • Phủ định so sánh hơn khi nói về công việc",
                        stageTag: "Chặng 3: So sánh hơn & nhất",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "negative",
                        explanation: "Luyện câu phủ định với so sánh hơn tính từ dài ('isn't more stressful than').",
                        vi: "Công việc mới của mình không căng thẳng hơn công việc cũ.",
                        sampleCasual: "My new job isn't more stressful than my old one.",
                        sampleFormal: "My new job is not more stressful than my old one.",
                        ipa: "/maɪ nuː dʒɑːb ˈɪznt mɔːr ˈstresfl ðæn maɪ oʊld wʌn/",
                        grammarHint: "Dùng phủ định to be 'isn't' trước 'more stressful than' ('stressful' có 2 âm tiết không tận cùng bằng '-y' nên dùng 'more').",
                        buildSteps: [
                            "Công việc mới của mình",
                            "không căng thẳng hơn ('isn't more stressful than')",
                            "công việc cũ của mình"
                        ],
                        sentenceFrame: "My new job isn't more [căng thẳng] than my [công việc cũ].",
                        hints: [
                            {
                                "en": "stressful",
                                "vi": "căng thẳng, áp lực",
                                "hintForm": "stressful",
                                "lemma": "stressful",
                                "hintVi": "căng thẳng, áp lực",
                                "lemmaVi": "căng thẳng, áp lực"
                            },
                            {
                                "en": "old one",
                                "vi": "cái cũ / công việc cũ",
                                "hintForm": "old one",
                                "lemma": "old one",
                                "hintVi": "cái cũ / công việc cũ",
                                "lemmaVi": "cái cũ / công việc cũ"
                            }
                        ],
                        alternatives: [
                            { label: "Đầy đủ", en: "My new job is not more stressful than my old one.", speakable: "My new job is not more stressful than my old one." },
                            { label: "Dùng less", en: "My new job is less stressful than my old one.", speakable: "My new job is less stressful than my old one." }
                        ],
                        keywords: ["new", "job", "isn't", "more", "stressful", "than", "old"],
                        aiExplanation: {
                            "context_summary": "Câu chia sẻ thực tế khi bạn bè hoặc người thân hỏi thăm công việc mới có vất vả hơn trước không.",
                            "grammar_points": [
                                "'stressful' mô tả tính chất gây áp lực của công việc (khác với 'stressed' dùng để tả cảm giác của con người).",
                                "Phủ định đơn giản chỉ cần thêm 'not' sau 'is' ('isn't more stressful than')."
                            ],
                            "native_alternatives": [
                                { "en": "My new job isn't any more stressful than my old one.", "note_vi": "Thêm 'any' giúp phủ định tự nhiên hơn: 'chẳng căng thẳng hơn chút nào'." }
                            ],
                            "pro_tip": "Phân biệt rõ: 'My job is stressful' (công việc gây căng thẳng) ≠ 'I feel stressed' (tôi cảm thấy căng thẳng)."
                        }
                    },
                    {
                        id: "st3_05_10",
                        context: "Tình huống 10/15 • So sánh nhất tính từ đuôi -y về lịch làm việc",
                        stageTag: "Chặng 3: So sánh hơn & nhất",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Luyện so sánh nhất với tính từ 2 âm tiết đuôi '-y' ('busy' -> 'the busiest') và cụm thời gian 'of the week'.",
                        vi: "Thứ Hai thường là ngày bận rộn nhất trong tuần.",
                        sampleCasual: "Monday is usually the busiest day of the week.",
                        sampleFormal: "Monday is usually the busiest day of the week.",
                        ipa: "/ˈmʌndeɪ ɪz ˈjuːʒuəli ðə ˈbɪziəst deɪ əv ðə wiːk/",
                        grammarHint: "Đổi 'y' thành 'i' rồi thêm '-est' và luôn có 'the' đứng trước: 'the busiest'. Với khoảng thời gian (tuần, năm), dùng giới từ 'of' ('of the week', 'of the year').",
                        buildSteps: [
                            "Thứ Hai thường là",
                            "ngày bận rộn nhất ('the busiest day')",
                            "trong tuần ('of the week')"
                        ],
                        sentenceFrame: "[Thứ Hai] is usually the [bận rộn nhất] day [trong tuần].",
                        hints: [
                            {
                                "en": "Monday",
                                "vi": "Thứ Hai",
                                "hintForm": "Monday",
                                "lemma": "Monday",
                                "hintVi": "Thứ Hai",
                                "lemmaVi": "Thứ Hai"
                            },
                            {
                                "en": "busiest",
                                "vi": "bận rộn nhất",
                                "hintForm": "busiest",
                                "lemma": "busiest",
                                "hintVi": "bận rộn nhất",
                                "lemmaVi": "bận rộn nhất"
                            },
                            {
                                "en": "of the week",
                                "vi": "trong tuần",
                                "hintForm": "of the week",
                                "lemma": "of the week",
                                "hintVi": "trong tuần",
                                "lemmaVi": "trong tuần"
                            }
                        ],
                        alternatives: [
                            { label: "Dùng normally", en: "Monday is normally the busiest day of the week.", speakable: "Monday is normally the busiest day of the week." },
                            { label: "Cá nhân hóa", en: "Monday is usually my busiest day of the week.", speakable: "Monday is usually my busiest day of the week." }
                        ],
                        keywords: ["monday", "usually", "the", "busiest", "day", "week"],
                        aiExplanation: {
                            "context_summary": "Câu nói công sở quen thuộc khi sắp xếp lịch họp hoặc giải thích nhịp làm việc trong tuần.",
                            "grammar_points": [
                                "Trạng từ tần suất 'usually' đứng ngay sau động từ to be ('is usually').",
                                "Lưu ý quy tắc giới từ sau so sánh nhất: dùng 'of' cho khoảng thời gian ('of the week', 'of the year'), dùng 'in' cho địa điểm/nhóm người ('in the office', 'in Vietnam')."
                            ],
                            "native_alternatives": [
                                { "en": "Mondays are usually our busiest days of the week.", "note_vi": "Dùng 'Mondays' số nhiều để chỉ mọi ngày Thứ Hai nói chung." }
                            ],
                            "pro_tip": "Phát âm 'busy' và 'busiest' bắt đầu bằng âm /bɪz/ (như 'bi-di'), không đọc là 'bu-di'."
                        }
                    },
                    {
                        id: "st3_05_11",
                        context: "Tình huống 11/15 • So sánh nhất về địa lý (gấp đôi phụ âm + in)",
                        stageTag: "Chặng 3: So sánh hơn & nhất",
                        level: "A1",
                        topic: "travel",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Luyện 'the biggest' (gấp đôi chữ 'g') và giới từ 'in' trước tên quốc gia.",
                        vi: "Thành phố Hồ Chí Minh là thành phố lớn nhất ở Việt Nam.",
                        sampleCasual: "Ho Chi Minh City is the biggest city in Vietnam.",
                        sampleFormal: "Ho Chi Minh City is the largest city in Vietnam.",
                        ipa: "/hoʊ tʃiː mɪn ˈsɪti ɪz ðə ˈbɪɡɪst ˈsɪti ɪn ˌvjetˈnæm/",
                        grammarHint: "'big' gấp đôi chữ 'g' trước khi thêm '-est' -> 'the biggest'. Trước tên địa điểm/quốc gia trong so sánh nhất luôn dùng 'in' ('in Vietnam'), không dùng 'of Vietnam'.",
                        buildSteps: [
                            "Thành phố Hồ Chí Minh là",
                            "thành phố lớn nhất ('the biggest city')",
                            "ở Việt Nam ('in Vietnam')"
                        ],
                        sentenceFrame: "Ho Chi Minh City is the [lớn nhất] [thành phố] in Vietnam.",
                        hints: [
                            {
                                "en": "city",
                                "vi": "thành phố",
                                "hintForm": "city",
                                "lemma": "city",
                                "hintVi": "thành phố",
                                "lemmaVi": "thành phố"
                            },
                            {
                                "en": "biggest",
                                "vi": "lớn nhất",
                                "hintForm": "biggest",
                                "lemma": "biggest",
                                "hintVi": "lớn nhất",
                                "lemmaVi": "lớn nhất"
                            }
                        ],
                        alternatives: [
                            { label: "Trang trọng hơn", en: "Ho Chi Minh City is the largest city in Vietnam.", speakable: "Ho Chi Minh City is the largest city in Vietnam." }
                        ],
                        keywords: ["ho", "chi", "minh", "city", "biggest", "vietnam"],
                        aiExplanation: {
                            "context_summary": "Câu giới thiệu cơ bản về Việt Nam khi trò chuyện với bạn bè quốc tế.",
                            "grammar_points": [
                                "'big' (CVC) -> 'bigger' -> 'the biggest' (luôn giữ mạo từ 'the').",
                                "Với địa điểm, tổ chức (city, country, world, class, team), so sánh nhất đi với giới từ 'in'."
                            ],
                            "native_alternatives": [
                                { "en": "Ho Chi Minh City is Vietnam's largest city.", "note_vi": "Dùng sở hữu cách 'Vietnam's' thì bỏ 'the' phía trước 'largest'." }
                            ],
                            "pro_tip": "Người Việt hay dịch nhầm 'lớn nhất của Việt Nam' thành 'the biggest city of Vietnam'. Hãy nhớ: địa điểm luôn dùng 'IN' ('in Vietnam', 'in the world')."
                        }
                    },
                    {
                        id: "st3_05_12",
                        context: "Tình huống 12/15 • So sánh nhất tính từ dài khi giới thiệu điểm du lịch",
                        stageTag: "Chặng 3: So sánh hơn & nhất",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Luyện công thức so sánh nhất với tính từ dài: 'the most + Adj + N + in...'.",
                        vi: "Đây là bãi biển đẹp nhất trong khu vực này.",
                        sampleCasual: "This is the most beautiful beach in this area.",
                        sampleFormal: "This is the most beautiful beach in this area.",
                        ipa: "/ðɪs ɪz ðə moʊst ˈbjuːtɪfl biːtʃ ɪn ðɪs ˈeriə/",
                        grammarHint: "'beautiful' có 3 âm tiết (tính từ dài) -> dùng 'the most beautiful' (nhớ đủ cả 'the' và 'most'). Dùng 'in this area' cho phạm vi khu vực.",
                        buildSteps: [
                            "Đây là",
                            "bãi biển đẹp nhất ('the most beautiful beach')",
                            "trong khu vực này"
                        ],
                        sentenceFrame: "This is the most [đẹp] [bãi biển] in this [khu vực].",
                        hints: [
                            {
                                "en": "beautiful",
                                "vi": "đẹp, xinh đẹp",
                                "hintForm": "beautiful",
                                "lemma": "beautiful",
                                "hintVi": "đẹp, xinh đẹp",
                                "lemmaVi": "đẹp, xinh đẹp"
                            },
                            {
                                "en": "beach",
                                "vi": "bãi biển",
                                "hintForm": "beach",
                                "lemma": "beach",
                                "hintVi": "bãi biển",
                                "lemmaVi": "bãi biển"
                            },
                            {
                                "en": "area",
                                "vi": "khu vực, vùng",
                                "hintForm": "area",
                                "lemma": "area",
                                "hintVi": "khu vực, vùng",
                                "lemmaVi": "khu vực, vùng"
                            }
                        ],
                        alternatives: [
                            { label: "Dùng the area", en: "This is the most beautiful beach in the area.", speakable: "This is the most beautiful beach in the area." },
                            { label: "Dùng around here", en: "This is the most beautiful beach around here.", speakable: "This is the most beautiful beach around here." }
                        ],
                        keywords: ["this", "the", "most", "beautiful", "beach", "area"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu khen ngợi cảnh đẹp rất hay dùng khi giới thiệu địa điểm du lịch cho bạn bè.",
                            "grammar_points": [
                                "So sánh nhất tính từ dài: 'the most + tính từ + danh từ' ('the most beautiful beach').",
                                "Phân biệt phát âm 'beach' /biːtʃ/ (âm /iː/ kéo dài) để tránh nhầm sang từ nhạy cảm."
                            ],
                            "native_alternatives": [
                                { "en": "This is easily the prettiest beach around here.", "note_vi": "Thêm 'easily' trước so sánh nhất nghĩa là 'chắc chắn/không cần bàn cãi là... nhất'." }
                            ],
                            "pro_tip": "Đừng bao giờ quên mạo từ 'the' trước 'most': luôn nói 'the most beautiful', không nói 'most beautiful beach'."
                        }
                    },
                    {
                        id: "st3_05_13",
                        context: "Tình huống 13/15 • Nêu quan điểm sống với so sánh nhất",
                        stageTag: "Chặng 3: So sánh hơn & nhất",
                        level: "A2",
                        topic: "daily",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Luyện cụm 'the most important thing' để bày tỏ quan điểm cá nhân mạch lạc.",
                        vi: "Sức khỏe là điều quan trọng nhất trong cuộc sống.",
                        sampleCasual: "Health is the most important thing in life.",
                        sampleFormal: "Health is the most important thing in life.",
                        ipa: "/helθ ɪz ðə moʊst ɪmˈpɔːrtnt θɪŋ ɪn laɪf/",
                        grammarHint: "Danh từ trừu tượng nói chung 'Health' và 'life' KHÔNG cần 'the'. Dùng 'the most important thing' (điều quan trọng nhất).",
                        buildSteps: [
                            "Sức khỏe là",
                            "điều quan trọng nhất ('the most important thing')",
                            "trong cuộc sống ('in life')"
                        ],
                        sentenceFrame: "[Sức khỏe] is the most [quan trọng] thing [trong cuộc sống].",
                        hints: [
                            {
                                "en": "health",
                                "vi": "sức khỏe",
                                "hintForm": "health",
                                "lemma": "health",
                                "hintVi": "sức khỏe",
                                "lemmaVi": "sức khỏe"
                            },
                            {
                                "en": "important",
                                "vi": "quan trọng",
                                "hintForm": "important",
                                "lemma": "important",
                                "hintVi": "quan trọng",
                                "lemmaVi": "quan trọng"
                            },
                            {
                                "en": "in life",
                                "vi": "trong cuộc sống",
                                "hintForm": "in life",
                                "lemma": "in life",
                                "hintVi": "trong cuộc sống",
                                "lemmaVi": "trong cuộc sống"
                            }
                        ],
                        alternatives: [
                            { label: "Thêm good", en: "Good health is the most important thing in life.", speakable: "Good health is the most important thing in life." }
                        ],
                        keywords: ["health", "the", "most", "important", "thing", "life"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu cực kỳ hữu ích khi trò chuyện sâu về cuộc sống, gia đình hoặc trả lời câu hỏi quan điểm.",
                            "grammar_points": [
                                "'Health' (sức khỏe nói chung) và 'in life' (trong cuộc sống nói chung) không dùng mạo từ 'the'.",
                                "'the most important thing' là cụm xương sống giúp bạn bày tỏ ưu tiên trong mọi chủ đề."
                            ],
                            "native_alternatives": [
                                { "en": "Nothing is more important than your health.", "note_vi": "Cách diễn đạt cùng ý bằng so sánh hơn nghe rất có sức nặng." }
                            ],
                            "pro_tip": "Phát âm âm cuối /θ/ của 'health' bằng cách đặt nhẹ đầu lưỡi giữa hai hàm răng rồi thổi hơi nhẹ."
                        }
                    },
                    {
                        id: "st3_05_14",
                        context: "Tình huống 14/15 • Hỏi gợi ý quán ăn ngon nhất với 'the best'",
                        stageTag: "Chặng 3: So sánh hơn & nhất",
                        level: "A2",
                        topic: "food_shop",
                        tense: "present",
                        form: "question",
                        explanation: "Luyện đặt câu hỏi bằng so sánh nhất bất quy tắc 'What's the best ... in ...?'.",
                        vi: "Quán phở ngon nhất ở khu phố này là quán nào?",
                        sampleCasual: "What's the best pho restaurant in this neighborhood?",
                        sampleFormal: "What is the best pho restaurant in this neighborhood?",
                        ipa: "/wʌts ðə best fʌ ˈrestrɑːnt ɪn ðɪs ˈneɪbərhʊd/",
                        grammarHint: "Dùng 'What's the best + danh từ + in + địa điểm?' để hỏi gợi ý quán ăn/dịch vụ tốt nhất (KHÔNG dùng 'the most good').",
                        buildSteps: [
                            "Quán nào là ngon nhất ('What's the best')",
                            "quán phở ('pho restaurant')",
                            "ở khu phố này"
                        ],
                        sentenceFrame: "What's the [ngon nhất] pho [nhà hàng] in this [khu phố]?",
                        hints: [
                            {
                                "en": "best",
                                "vi": "tốt nhất, ngon nhất",
                                "hintForm": "best",
                                "lemma": "best",
                                "hintVi": "tốt nhất, ngon nhất",
                                "lemmaVi": "tốt nhất, ngon nhất"
                            },
                            {
                                "en": "restaurant",
                                "vi": "nhà hàng, quán ăn",
                                "hintForm": "restaurant",
                                "lemma": "restaurant",
                                "hintVi": "nhà hàng, quán ăn",
                                "lemmaVi": "nhà hàng, quán ăn"
                            },
                            {
                                "en": "neighborhood",
                                "vi": "khu phố, khu dân cư",
                                "hintForm": "neighborhood",
                                "lemma": "neighborhood",
                                "hintVi": "khu phố, khu dân cư",
                                "lemmaVi": "khu phố, khu dân cư"
                            }
                        ],
                        alternatives: [
                            { label: "Đầy đủ", en: "What is the best pho restaurant in this neighborhood?", speakable: "What is the best pho restaurant in this neighborhood?" },
                            { label: "Dùng around here", en: "What's the best pho place around here?", speakable: "What's the best pho place around here?" }
                        ],
                        keywords: ["what", "best", "pho", "restaurant", "neighborhood"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi vàng khi đi du lịch hoặc chuyển đến chỗ ở mới muốn nhờ người địa phương chỉ quán ngon.",
                            "grammar_points": [
                                "'good' -> 'better' -> 'the best' (luôn có 'the').",
                                "Trong tiếng Anh-Mỹ, 'neighborhood' chỉ khu phố xung quanh nơi bạn đang đứng hoặc sinh sống."
                            ],
                            "native_alternatives": [
                                { "en": "Where can I get the best pho around here?", "note_vi": "Câu hỏi cực kỳ tự nhiên của người bản xứ khi đi tìm đồ ăn ngon." }
                            ],
                            "pro_tip": "Chỉ cần đổi danh từ sau 'What's the best ...?' bạn có thể hỏi mọi thứ: 'What's the best coffee shop / hotel / beach around here?'."
                        }
                    },
                    {
                        id: "st3_05_15",
                        context: "Tình huống 15/15 • Phỏng vấn: Kết hợp so sánh nhất tính từ ngắn và dài",
                        stageTag: "Chặng 3: So sánh hơn & nhất",
                        level: "A2",
                        topic: "interview",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Ghép mượt cả hai dạng so sánh nhất ('the biggest' + 'most exciting') trong một câu trả lời phỏng vấn chuyên nghiệp.",
                        vi: "Dự án này là thử thách lớn nhất và thú vị nhất trong sự nghiệp của mình.",
                        sampleCasual: "This project is the biggest and most exciting challenge in my career.",
                        sampleFormal: "This project is the biggest and most exciting challenge in my career.",
                        ipa: "/ðɪs ˈprɑːdʒekt ɪz ðə ˈbɪɡɪst ænd moʊst ɪkˈsaɪtɪŋ ˈtʃælɪndʒ ɪn maɪ kəˈrɪr/",
                        grammarHint: "Khi nối hai tính từ so sánh nhất cùng bổ nghĩa cho 1 danh từ ('challenge'), chỉ cần dùng MỘT mạo từ 'the' ở đầu: 'the biggest and most exciting challenge'.",
                        buildSteps: [
                            "Dự án này là",
                            "thử thách lớn nhất và thú vị nhất",
                            "trong sự nghiệp của mình"
                        ],
                        sentenceFrame: "This [dự án] is the [lớn nhất] and most [thú vị] [thử thách] in my [sự nghiệp].",
                        hints: [
                            {
                                "en": "project",
                                "vi": "dự án",
                                "hintForm": "project",
                                "lemma": "project",
                                "hintVi": "dự án",
                                "lemmaVi": "dự án"
                            },
                            {
                                "en": "exciting",
                                "vi": "thú vị, hào hứng",
                                "hintForm": "exciting",
                                "lemma": "exciting",
                                "hintVi": "thú vị, hào hứng",
                                "lemmaVi": "thú vị, hào hứng"
                            },
                            {
                                "en": "challenge",
                                "vi": "thử thách",
                                "hintForm": "challenge",
                                "lemma": "challenge",
                                "hintVi": "thử thách",
                                "lemmaVi": "thử thách"
                            },
                            {
                                "en": "career",
                                "vi": "sự nghiệp",
                                "hintForm": "career",
                                "lemma": "career",
                                "hintVi": "sự nghiệp",
                                "lemmaVi": "sự nghiệp"
                            }
                        ],
                        alternatives: [
                            { label: "Dùng of my career", en: "This project is the biggest and most exciting challenge of my career.", speakable: "This project is the biggest and most exciting challenge of my career." },
                            { label: "Dùng interesting", en: "This project is the biggest and most interesting challenge in my career.", speakable: "This project is the biggest and most interesting challenge in my career." }
                        ],
                        keywords: ["project", "biggest", "most", "exciting", "challenge", "career"],
                        aiExplanation: {
                            "context_summary": "Câu chốt ấn tượng cho buổi phỏng vấn hoặc buổi đánh giá cuối năm để thể hiện tinh thần đón nhận thử thách.",
                            "grammar_points": [
                                "'biggest' (ngắn) và 'most exciting' (dài) dùng chung 1 mạo từ 'the' ở đầu cụm danh từ.",
                                "'exciting' (đuôi '-ing') mô tả tính chất hấp dẫn của dự án/thử thách, khác với 'excited' (cảm xúc của người)."
                            ],
                            "native_alternatives": [
                                { "en": "This project has been the biggest and most rewarding challenge of my career.", "note_vi": "'rewarding' = xứng đáng, mang lại nhiều giá trị — từ cực đắt giá khi phỏng vấn." }
                            ],
                            "pro_tip": "Trọng âm của 'career' rơi vào âm tiết thứ 2: /kəˈrɪr/ (cơ-ria), tránh nhấn sai vào âm đầu."
                        }
                    }
                ]
            },
            // =========================================================================
            // TRẠM 6: CÂU HỎI WH- & HOW (HỎI ĐƯỜNG, GIAO THÔNG & SỐ LỚN)
            // =========================================================================
            {
                id: "struct_wh_how_questions_directions_numbers",
                number: 18,
                stageId: "stage_3",
                stage: "Chặng 3: Hành động đang diễn ra & Mô tả",
                orderInStage: 6,
                level: "A2",
                topics: ["daily", "office", "food_shop", "travel", "interview"],
                title: "Câu hỏi với Wh- & How — Hỏi đường, giao thông, khoảng cách & số lớn",
                shortName: "Hỏi đường & Số lớn",
                formula: "Đường đi: How do I get to + nơi?  |  Khoảng cách: How far is it...?  |  Thời gian: How long does it take to + V?  |  Số lớn: hundred / thousand / million (không thêm -s)",
                description: "Đặt câu hỏi chính xác với Wh- và cụm từ How (How far, How long, How often, How much, How many) khi hỏi đường, đi lại, mua vé và nói các con số lớn.",
                tips: [
                    "Phân biệt cặp dễ nhầm: 'How far is it...?' hỏi KHOẢNG CÁCH (luôn có chủ ngữ giả 'it'), còn 'How long does it take to + V?' hỏi THỜI GIAN MẤT BAO LÂU.",
                    "Khi có số đếm đứng trước các đơn vị lớn, KHÔNG thêm '-s': two hundred (200), five thousand (5.000), one million (1.000.000).",
                    "Với câu hỏi chủ ngữ là 'Which bus' (Which bus goes to...?), không cần mượn trợ động từ 'does' mà chia trực tiếp động từ ngôi thứ 3 số ít."
                ],
                requiredPatterns: [],
                situations: [
                    {
                        id: "st3_06_01",
                        context: "Tình huống 1/15 • Hỏi nhanh địa điểm gần nhất khi đi ngoài đường",
                        stageTag: "Chặng 3: Hỏi đường & Số lớn",
                        level: "A1",
                        topic: "travel",
                        tense: "present",
                        form: "question",
                        explanation: "Mở đầu lịch sự bằng 'Excuse me' và hỏi vị trí với 'Where's the nearest + địa điểm?'.",
                        vi: "Xin lỗi, nhà vệ sinh gần nhất ở đâu vậy ạ?",
                        sampleCasual: "Excuse me, where's the nearest restroom?",
                        sampleFormal: "Excuse me, where is the nearest restroom?",
                        ipa: "/ɪkˈskjuːz miː werz ðə ˈnɪrɪst ˈrestruːm/",
                        grammarHint: "Dùng 'Excuse me,' ở đầu câu để hỏi người lạ thật lịch sự, sau đó dùng 'where's the nearest + danh từ số ít?'. Luôn có 'the' trước 'nearest'.",
                        buildSteps: [
                            "Xin lỗi (mở lời lịch sự)",
                            "ở đâu ('where's')",
                            "nhà vệ sinh gần nhất"
                        ],
                        sentenceFrame: "[Xin lỗi], where's the [gần nhất] [nhà vệ sinh]?",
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
                                "en": "restroom",
                                "vi": "nhà vệ sinh (công cộng)",
                                "hintForm": "restroom",
                                "lemma": "restroom",
                                "hintVi": "nhà vệ sinh (công cộng)",
                                "lemmaVi": "nhà vệ sinh (công cộng)"
                            }
                        ],
                        alternatives: [
                            { label: "Đầy đủ", en: "Excuse me, where is the nearest restroom?", speakable: "Excuse me, where is the nearest restroom?" },
                            { label: "Dùng toilet (Anh-Anh)", en: "Excuse me, where's the nearest toilet?", speakable: "Excuse me, where's the nearest toilet?" },
                            { label: "Dùng bathroom", en: "Excuse me, where's the nearest bathroom?", speakable: "Excuse me, where's the nearest bathroom?" }
                        ],
                        keywords: ["excuse", "where", "nearest", "restroom"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi sinh tồn số 1 khi đi du lịch, ở sân bay, trung tâm thương mại hoặc nhà hàng.",
                            "grammar_points": [
                                "'nearest' là dạng so sánh nhất của 'near' (gần) nên bắt buộc có mạo từ 'the' đứng trước.",
                                "'Excuse me' dùng để thu hút sự chú ý lịch sự trước khi hỏi đường (không dùng 'Sorry' để mở đầu câu hỏi đường)."
                            ],
                            "native_alternatives": [
                                { "en": "Excuse me, could you tell me where the restroom is?", "note_vi": "Cách hỏi gián tiếp cực kỳ lịch sự ở khách sạn hay nhà hàng sang trọng." }
                            ],
                            "pro_tip": "Ở Mỹ, dùng 'restroom' ở nơi công cộng nghe lịch sự và tự nhiên hơn nhiều so với 'toilet'."
                        }
                    },
                    {
                        id: "st3_06_02",
                        context: "Tình huống 2/15 • Hỏi đường đến nhà ga",
                        stageTag: "Chặng 3: Hỏi đường & Số lớn",
                        level: "A1",
                        topic: "travel",
                        tense: "present",
                        form: "question",
                        explanation: "Luyện mẫu câu hỏi đường chuẩn nhất trong tiếng Anh: 'How do I get to + địa điểm?'.",
                        vi: "Mình đến ga tàu bằng cách nào vậy?",
                        sampleCasual: "How do I get to the train station?",
                        sampleFormal: "How do I get to the train station?",
                        ipa: "/haʊ duː aɪ ɡet tə ðə treɪn ˈsteɪʃən/",
                        grammarHint: "Cấu trúc hỏi đường: 'How do I get to + the + địa điểm?'. Dùng động từ 'get to' (đến nơi) thay vì dịch sát từng chữ là 'go to'.",
                        buildSteps: [
                            "Mình đến bằng cách nào ('How do I get to')",
                            "ga tàu"
                        ],
                        sentenceFrame: "How do I [đến] the [ga tàu]?",
                        hints: [
                            {
                                "en": "get to",
                                "vi": "đến (một địa điểm)",
                                "hintForm": "get to",
                                "lemma": "get to",
                                "hintVi": "đến (một địa điểm)",
                                "lemmaVi": "đến (một địa điểm)"
                            },
                            {
                                "en": "train station",
                                "vi": "ga tàu hỏa",
                                "hintForm": "train station",
                                "lemma": "train station",
                                "hintVi": "ga tàu hỏa",
                                "lemmaVi": "ga tàu hỏa"
                            }
                        ],
                        alternatives: [
                            { label: "Hỏi lịch sự hơn", en: "Can you tell me how to get to the train station?", speakable: "Can you tell me how to get to the train station?" },
                            { label: "Dùng from here", en: "How do I get to the train station from here?", speakable: "How do I get to the train station from here?" }
                        ],
                        keywords: ["how", "get", "to", "train", "station"],
                        aiExplanation: {
                            "context_summary": "Mẫu câu hỏi đường thông dụng nhất bạn có thể lắp mọi địa điểm vào phía sau.",
                            "grammar_points": [
                                "'get to + địa điểm' mang nghĩa 'đi đến được nơi đó', rất tự nhiên trong câu hỏi đường.",
                                "Các địa điểm công cộng quen thuộc trong thành phố thường đi với 'the' ('the train station', 'the airport', 'the post office')."
                            ],
                            "native_alternatives": [
                                { "en": "What's the best way to get to the train station?", "note_vi": "Hỏi cách đi thuận tiện/nhanh nhất." }
                            ],
                            "pro_tip": "Chỉ cần đổi cụm cuối sau 'How do I get to...', bạn hỏi được mọi nơi: 'the airport', 'the subway station', 'the city center'."
                        }
                    },
                    {
                        id: "st3_06_03",
                        context: "Tình huống 3/15 • Chỉ đường đơn giản cho khách du lịch",
                        stageTag: "Chặng 3: Hỏi đường & Số lớn",
                        level: "A1",
                        topic: "travel",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Luyện câu mệnh lệnh chỉ đường (bắt đầu bằng động từ nguyên mẫu) kèm các mốc giao thông cơ bản.",
                        vi: "Đi thẳng hai dãy nhà rồi rẽ trái ở ngã tư.",
                        sampleCasual: "Go straight for two blocks and turn left at the intersection.",
                        sampleFormal: "Go straight for two blocks and turn left at the intersection.",
                        ipa: "/ɡoʊ streɪt fɔːr tuː blɑːks ænd tɜːrn left æt ði ˌɪntərˈsekʃən/",
                        grammarHint: "Khi chỉ đường, bắt đầu thẳng bằng động từ nguyên mẫu không cần 'You': 'Go straight...' và 'turn left...'. Dùng 'for' trước số dãy nhà và 'at' trước ngã tư.",
                        buildSteps: [
                            "Đi thẳng hai dãy nhà",
                            "và rẽ trái",
                            "ở ngã tư"
                        ],
                        sentenceFrame: "[Đi thẳng] for two [dãy nhà] and [rẽ trái] at the [ngã tư].",
                        hints: [
                            {
                                "en": "go straight",
                                "vi": "đi thẳng",
                                "hintForm": "go straight",
                                "lemma": "go straight",
                                "hintVi": "đi thẳng",
                                "lemmaVi": "đi thẳng"
                            },
                            {
                                "en": "block",
                                "vi": "dãy nhà, khu phố",
                                "hintForm": "block",
                                "lemma": "block",
                                "hintVi": "dãy nhà, khu phố",
                                "lemmaVi": "dãy nhà, khu phố"
                            },
                            {
                                "en": "turn left",
                                "vi": "rẽ trái",
                                "hintForm": "turn left",
                                "lemma": "turn left",
                                "hintVi": "rẽ trái",
                                "lemmaVi": "rẽ trái"
                            },
                            {
                                "en": "intersection",
                                "vi": "ngã tư, giao lộ",
                                "hintForm": "intersection",
                                "lemma": "intersection",
                                "hintVi": "ngã tư, giao lộ",
                                "lemmaVi": "ngã tư, giao lộ"
                            }
                        ],
                        alternatives: [
                            { label: "Dùng then", en: "Go straight for two blocks, then turn left at the intersection.", speakable: "Go straight for two blocks, then turn left at the intersection." },
                            { label: "Dùng traffic lights", en: "Go straight for two blocks and turn left at the crossroads.", speakable: "Go straight for two blocks and turn left at the crossroads." }
                        ],
                        keywords: ["go", "straight", "two", "blocks", "turn", "left", "intersection"],
                        aiExplanation: {
                            "context_summary": "Câu chỉ đường rõ ràng, ngắn gọn để giúp khách nước ngoài tìm đường tại Việt Nam.",
                            "grammar_points": [
                                "Câu mệnh lệnh chỉ đường dùng động từ nguyên mẫu ở đầu: 'Go straight', 'Turn left', 'Turn right'.",
                                "Phát âm 'straight' là /streɪt/ (chữ 'gh' câm)."
                            ],
                            "native_alternatives": [
                                { "en": "Head straight for two blocks, then take a left at the intersection.", "note_vi": "'take a left' = 'turn left', rất phổ biến trong văn nói Mỹ." }
                            ],
                            "pro_tip": "Phân biệt vùng miền: người Mỹ hay dùng 'intersection' (ngã tư), còn người Anh hay dùng 'crossroads'."
                        }
                    },
                    {
                        id: "st3_06_04",
                        context: "Tình huống 4/15 • Hỏi phương tiện đi làm của đồng nghiệp",
                        stageTag: "Chặng 3: Hỏi đường & Số lớn",
                        level: "A1",
                        topic: "office",
                        tense: "present",
                        form: "question",
                        explanation: "Dùng 'How do you get to...?' để hỏi về phương tiện di chuyển hằng ngày.",
                        vi: "Hằng ngày bạn đi làm bằng phương tiện gì?",
                        sampleCasual: "How do you get to work every day?",
                        sampleFormal: "How do you commute to work every day?",
                        ipa: "/haʊ duː juː ɡet tə wɜːrk ˈevri deɪ/",
                        grammarHint: "Dùng 'How do you get to work...?' (KHÔNG thêm 'the' trước 'work' trong cụm 'get to work' / 'go to work').",
                        buildSteps: [
                            "Bạn đến bằng cách nào ('How do you get to')",
                            "chỗ làm ('work')",
                            "mỗi ngày"
                        ],
                        sentenceFrame: "How do you [đến chỗ làm] [mỗi ngày]?",
                        hints: [
                            {
                                "en": "get to work",
                                "vi": "đi đến chỗ làm",
                                "hintForm": "get to work",
                                "lemma": "get to work",
                                "hintVi": "đi đến chỗ làm",
                                "lemmaVi": "đi đến chỗ làm"
                            },
                            {
                                "en": "every day",
                                "vi": "mỗi ngày, hằng ngày",
                                "hintForm": "every day",
                                "lemma": "every day",
                                "hintVi": "mỗi ngày, hằng ngày",
                                "lemmaVi": "mỗi ngày, hằng ngày"
                            }
                        ],
                        alternatives: [
                            { label: "Dùng go to work", en: "How do you go to work every day?", speakable: "How do you go to work every day?" },
                            { label: "Dùng commute", en: "How do you commute to work every day?", speakable: "How do you commute to work every day?" }
                        ],
                        keywords: ["how", "get", "to", "work", "every", "day"],
                        aiExplanation: {
                            "context_summary": "Câu bắt chuyện thân thiện với đồng nghiệp mới hoặc bạn học cùng lớp tiếng Anh.",
                            "grammar_points": [
                                "Trong tiếng Anh không cần dịch chữ 'bằng phương tiện gì' dài dòng — chỉ cần hỏi ngắn 'How do you get to work?' là người nghe hiểu ngay.",
                                "Không dùng 'the' trước 'work' hay 'home' ('get to work', 'get home')."
                            ],
                            "native_alternatives": [
                                { "en": "How do you usually get to work?", "note_vi": "Thêm 'usually' để hỏi thói quen đi lại thường ngày." }
                            ],
                            "pro_tip": "Khi trả lời câu hỏi này, dùng 'by + phương tiện' (by motorbike, by bus, by train), riêng đi bộ là 'on foot' (không nói 'by foot')."
                        }
                    },
                    {
                        id: "st3_06_05",
                        context: "Tình huống 5/15 • Hỏi khoảng cách đến sân bay",
                        stageTag: "Chặng 3: Hỏi đường & Số lớn",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "question",
                        explanation: "Luyện cấu trúc hỏi khoảng cách chuẩn: 'How far is it from A to B?'.",
                        vi: "Từ khách sạn này đến sân bay bao xa?",
                        sampleCasual: "How far is it from this hotel to the airport?",
                        sampleFormal: "How far is it from this hotel to the airport?",
                        ipa: "/haʊ fɑːr ɪz ɪt frʌm ðɪs hoʊˈtel tə ði ˈerpɔːrt/",
                        grammarHint: "Hỏi khoảng cách bắt buộc có chủ ngữ giả 'it': 'How far is it from A to B?' (KHÔNG bỏ quên 'it' thành 'How far from...').",
                        buildSteps: [
                            "Bao xa ('How far is it')",
                            "từ khách sạn này",
                            "đến sân bay"
                        ],
                        sentenceFrame: "[Bao xa] is it from this [khách sạn] to the [sân bay]?",
                        hints: [
                            {
                                "en": "how far",
                                "vi": "bao xa (hỏi khoảng cách)",
                                "hintForm": "how far",
                                "lemma": "how far",
                                "hintVi": "bao xa (hỏi khoảng cách)",
                                "lemmaVi": "bao xa (hỏi khoảng cách)"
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
                            { label: "Dùng the hotel", en: "How far is it from the hotel to the airport?", speakable: "How far is it from the hotel to the airport?" },
                            { label: "Đổi cấu trúc", en: "How far is the airport from this hotel?", speakable: "How far is the airport from this hotel?" }
                        ],
                        keywords: ["how", "far", "from", "hotel", "to", "airport"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi cực kỳ thiết thực ở quầy lễ tân khách sạn để ước lượng giờ đặt xe ra sân bay.",
                            "grammar_points": [
                                "Cấu trúc cố định: 'How far is it from [điểm A] to [điểm B]?'.",
                                "Luôn có chủ ngữ giả 'it' để chỉ khoảng cách (giống như khi nói thời tiết hay giờ giấc)."
                            ],
                            "native_alternatives": [
                                { "en": "How far away is the airport from here?", "note_vi": "Gọn hơn khi bạn đang đứng sẵn ngay tại khách sạn." }
                            ],
                            "pro_tip": "Người Việt hay dịch sát thành 'How far from this hotel to the airport?' (thiếu động từ 'is' và chủ ngữ 'it'). Hãy tập nói liền thành một cụm 'How far is it...'."
                        }
                    },
                    {
                        id: "st3_06_06",
                        context: "Tình huống 6/15 • Hỏi thời gian di chuyển bằng taxi",
                        stageTag: "Chặng 3: Hỏi đường & Số lớn",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "question",
                        explanation: "Luyện cấu trúc vàng hỏi thời gian di chuyển: 'How long does it take to + V...?'.",
                        vi: "Đi taxi vào trung tâm thành phố mất bao lâu?",
                        sampleCasual: "How long does it take to get downtown by taxi?",
                        sampleFormal: "How long does it take to get to the city center by taxi?",
                        ipa: "/haʊ lɔːŋ dʌz ɪt teɪk tə ɡet ˌdaʊnˈtaʊn baɪ ˈtæksi/",
                        grammarHint: "Dùng cấu trúc 'How long does it take to + V nguyên mẫu?'. Lưu ý: 'downtown' là trạng từ nên KHÔNG dùng 'to' trước nó ('get downtown', khác với 'get to the city center').",
                        buildSteps: [
                            "Mất bao lâu ('How long does it take')",
                            "để vào trung tâm thành phố ('to get downtown')",
                            "bằng taxi ('by taxi')"
                        ],
                        sentenceFrame: "[Bao lâu] does it take to get [trung tâm thành phố] [bằng taxi]?",
                        hints: [
                            {
                                "en": "how long",
                                "vi": "bao lâu (hỏi thời lượng)",
                                "hintForm": "how long",
                                "lemma": "how long",
                                "hintVi": "bao lâu (hỏi thời lượng)",
                                "lemmaVi": "bao lâu (hỏi thời lượng)"
                            },
                            {
                                "en": "downtown",
                                "vi": "trung tâm thành phố",
                                "hintForm": "downtown",
                                "lemma": "downtown",
                                "hintVi": "trung tâm thành phố",
                                "lemmaVi": "trung tâm thành phố"
                            },
                            {
                                "en": "by taxi",
                                "vi": "bằng taxi",
                                "hintForm": "by taxi",
                                "lemma": "by taxi",
                                "hintVi": "bằng taxi",
                                "lemmaVi": "bằng taxi"
                            }
                        ],
                        alternatives: [
                            { label: "Dùng city center", en: "How long does it take to get to the city center by taxi?", speakable: "How long does it take to get to the city center by taxi?" },
                            { label: "Dùng cab", en: "How long does it take to get downtown by cab?", speakable: "How long does it take to get downtown by cab?" }
                        ],
                        keywords: ["how", "long", "does", "take", "get", "downtown", "taxi"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi cực kỳ phổ biến khi vừa xuống sân bay hoặc khi hỏi đường ở thành phố mới.",
                            "grammar_points": [
                                "'How long does it take to + V?' dùng để hỏi thời lượng cần thiết cho một hành động (vì đã có 'does' nên 'take' giữ nguyên mẫu).",
                                "Không đặt giới từ 'to' trước 'downtown' và 'home' ('get downtown', 'get home')."
                            ],
                            "native_alternatives": [
                                { "en": "How long is the taxi ride downtown?", "note_vi": "Dùng danh từ 'taxi ride' (chuyến đi taxi) nghe rất ngắn gọn và bản xứ." }
                            ],
                            "pro_tip": "Phân biệt nhanh: 'How far' -> trả lời bằng mét/km (5 kilometers); 'How long' -> trả lời bằng phút/giờ (20 minutes)."
                        }
                    },
                    {
                        id: "st3_06_07",
                        context: "Tình huống 7/15 • Trả lời khoảng cách & thời gian đi bộ (số hàng trăm)",
                        stageTag: "Chặng 3: Hỏi đường & Số lớn",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Luyện đọc số hàng trăm ('five hundred' không thêm '-s') và tính từ ghép chỉ thời gian ('a five-minute walk').",
                        vi: "Từ đây đến bãi biển khoảng 500 mét, đi bộ mất năm phút.",
                        sampleCasual: "It's about five hundred meters from here, a five-minute walk.",
                        sampleFormal: "It is about five hundred meters from here, about a five-minute walk.",
                        ipa: "/ɪts əˈbaʊt faɪv ˈhʌndrəd ˈmiːtərz frʌm hɪr ə faɪv ˈmɪnɪt wɔːk/",
                        grammarHint: "Sau số đếm ('five'), 'hundred' KHÔNG thêm '-s', còn đơn vị đo ('meters') thêm '-s'. Trong tính từ ghép có dấu gạch nối 'a five-minute walk', chữ 'minute' để SỐ ÍT.",
                        buildSteps: [
                            "Khoảng năm trăm mét từ đây",
                            "một quãng đi bộ năm phút"
                        ],
                        sentenceFrame: "It's about [năm trăm] [mét] from here, a [quãng đi bộ năm phút].",
                        hints: [
                            {
                                "en": "five hundred",
                                "vi": "năm trăm (500)",
                                "hintForm": "five hundred",
                                "lemma": "five hundred",
                                "hintVi": "năm trăm (500)",
                                "lemmaVi": "năm trăm (500)"
                            },
                            {
                                "en": "meter",
                                "vi": "mét (đơn vị đo)",
                                "hintForm": "meter",
                                "lemma": "meter",
                                "hintVi": "mét (đơn vị đo)",
                                "lemmaVi": "mét (đơn vị đo)"
                            },
                            {
                                "en": "five-minute walk",
                                "vi": "quãng đi bộ 5 phút",
                                "hintForm": "five-minute walk",
                                "lemma": "five-minute walk",
                                "hintVi": "quãng đi bộ 5 phút",
                                "lemmaVi": "quãng đi bộ 5 phút"
                            }
                        ],
                        alternatives: [
                            { label: "Viết bằng chữ số", en: "It's about 500 meters from here, a five-minute walk.", speakable: "It's about five hundred meters from here, a five-minute walk." },
                            { label: "Dùng takes", en: "It's about five hundred meters from here, and it takes five minutes on foot.", speakable: "It's about five hundred meters from here, and it takes five minutes on foot." }
                        ],
                        keywords: ["about", "five", "hundred", "meters", "minute", "walk"],
                        aiExplanation: {
                            "context_summary": "Cách trả lời chuẩn bản xứ vừa gọn vừa đủ thông tin cho cả khoảng cách lẫn thời gian đi bộ.",
                            "grammar_points": [
                                "Quy tắc số lớn: 'five hundred' (KHÔNG viết 'five hundreds'), chỉ thêm '-s' ở danh từ đi sau ('meters').",
                                "Cụm tính từ ghép 'a five-minute walk' / 'a ten-minute drive' luôn giữ 'minute' ở dạng số ít."
                            ],
                            "native_alternatives": [
                                { "en": "The beach is about 500 meters away — just a five-minute walk.", "note_vi": "Thêm 'just' tạo cảm giác rất gần, đi bộ thoải mái." }
                            ],
                            "pro_tip": "Ghi nhớ quy tắc gạch nối cực hay bị sai: 'five minutes' (có 's') nhưng 'a five-minute walk' (KHÔNG có 's')."
                        }
                    },
                    {
                        id: "st3_06_08",
                        context: "Tình huống 8/15 • Hỏi tuyến xe buýt ở trạm chờ",
                        stageTag: "Chặng 3: Hỏi đường & Số lớn",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "question",
                        explanation: "Luyện câu hỏi chủ ngữ với 'Which + danh từ + V(s/es)' (không mượn trợ động từ).",
                        vi: "Xe buýt số mấy đi đến bảo tàng vậy?",
                        sampleCasual: "Which bus goes to the museum?",
                        sampleFormal: "Which bus goes to the museum?",
                        ipa: "/wɪtʃ bʌs ɡoʊz tə ðə mjuˈziːəm/",
                        grammarHint: "Vì cụm 'Which bus' đóng vai trò CHỦ NGỮ của câu hỏi, KHÔNG mượn trợ động từ 'does' — chia thẳng động từ 'go' ngôi thứ 3 số ít thành 'goes'.",
                        buildSteps: [
                            "Xe buýt nào ('Which bus')",
                            "đi đến ('goes to')",
                            "bảo tàng"
                        ],
                        sentenceFrame: "[Xe buýt nào] [đi đến] the [bảo tàng]?",
                        hints: [
                            {
                                "en": "which bus",
                                "vi": "xe buýt nào, xe buýt số mấy",
                                "hintForm": "which bus",
                                "lemma": "which bus",
                                "hintVi": "xe buýt nào, xe buýt số mấy",
                                "lemmaVi": "xe buýt nào, xe buýt số mấy"
                            },
                            {
                                "en": "museum",
                                "vi": "bảo tàng",
                                "hintForm": "museum",
                                "lemma": "museum",
                                "hintVi": "bảo tàng",
                                "lemmaVi": "bảo tàng"
                            }
                        ],
                        alternatives: [
                            { label: "Dùng number", en: "Which bus number goes to the museum?", speakable: "Which bus number goes to the museum?" },
                            { label: "Dùng should I take", en: "Which bus should I take to the museum?", speakable: "Which bus should I take to the museum?" }
                        ],
                        keywords: ["which", "bus", "goes", "to", "museum"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi ngắn gọn và thiết thực nhất khi đi phương tiện công cộng ở nước ngoài.",
                            "grammar_points": [
                                "Câu hỏi chủ ngữ (Subject Question): 'Which bus' chính là chủ ngữ thực hiện hành động 'go' -> viết thẳng 'Which bus goes...?' (không viết 'Which bus does go?').",
                                "Dùng 'Which' vì số tuyến xe buýt dừng ở trạm là hữu hạn."
                            ],
                            "native_alternatives": [
                                { "en": "Does this bus go to the museum?", "note_vi": "Dùng khi xe đã tới và bạn muốn hỏi xác nhận bác tài trước khi bước lên." }
                            ],
                            "pro_tip": "Phát âm chuẩn của 'museum' là /mjuˈziːəm/ — nhấn mạnh vào âm tiết thứ 2 ('di'), có âm /z/ rõ."
                        }
                    },
                    {
                        id: "st3_06_09",
                        context: "Tình huống 9/15 • Hỏi giá vé khứ hồi tại quầy vé",
                        stageTag: "Chặng 3: Hỏi đường & Số lớn",
                        level: "A2",
                        topic: "food_shop",
                        tense: "present",
                        form: "question",
                        explanation: "Luyện 'How much is...?' với cụm từ vựng du lịch thiết yếu 'round-trip ticket'.",
                        vi: "Một vé khứ hồi đi Đà Nẵng giá bao nhiêu?",
                        sampleCasual: "How much is a round-trip ticket to Da Nang?",
                        sampleFormal: "How much does a round-trip ticket to Da Nang cost?",
                        ipa: "/haʊ mʌtʃ ɪz ə ˌraʊndˈtrɪp ˈtɪkɪt tə dɑː næŋ/",
                        grammarHint: "Hỏi giá 1 chiếc vé dùng 'How much is a...?' (hoặc 'How much does a ... cost?'). Dùng giới từ 'to' trước điểm đến ('ticket to Da Nang').",
                        buildSteps: [
                            "Giá bao nhiêu ('How much is')",
                            "một vé khứ hồi",
                            "đi Đà Nẵng"
                        ],
                        sentenceFrame: "[Bao nhiêu tiền] is a [vé khứ hồi] to Da Nang?",
                        hints: [
                            {
                                "en": "how much",
                                "vi": "bao nhiêu (hỏi giá tiền)",
                                "hintForm": "how much",
                                "lemma": "how much",
                                "hintVi": "bao nhiêu (hỏi giá tiền)",
                                "lemmaVi": "bao nhiêu (hỏi giá tiền)"
                            },
                            {
                                "en": "round-trip ticket",
                                "vi": "vé khứ hồi",
                                "hintForm": "round-trip ticket",
                                "lemma": "round-trip ticket",
                                "hintVi": "vé khứ hồi",
                                "lemmaVi": "vé khứ hồi"
                            }
                        ],
                        alternatives: [
                            { label: "Dùng cost", en: "How much does a round-trip ticket to Da Nang cost?", speakable: "How much does a round-trip ticket to Da Nang cost?" },
                            { label: "Dùng return ticket (Anh-Anh)", en: "How much is a return ticket to Da Nang?", speakable: "How much is a return ticket to Da Nang?" }
                        ],
                        keywords: ["how", "much", "round-trip", "ticket", "da", "nang"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi mua vé tàu, vé xe hoặc vé máy bay cực kỳ phổ biến.",
                            "grammar_points": [
                                "'round-trip ticket' (Anh-Mỹ) hoặc 'return ticket' (Anh-Anh) = vé khứ hồi; ngược lại là 'one-way ticket' (vé một chiều).",
                                "Cấu trúc 'ticket to + địa điểm' luôn dùng giới từ 'to'."
                            ],
                            "native_alternatives": [
                                { "en": "What's the price of a round-trip ticket to Da Nang?", "note_vi": "Cách hỏi trang trọng hơn một chút khi nhắn tin hoặc gọi tổng đài." }
                            ],
                            "pro_tip": "Ghi nhớ cặp vé du lịch: 'one-way ticket' (vé một chiều) vs. 'round-trip ticket' (vé khứ hồi)."
                        }
                    },
                    {
                        id: "st3_06_10",
                        context: "Tình huống 10/15 • Đọc số tiền lớn (hàng trăm nghìn) khi thanh toán",
                        stageTag: "Chặng 3: Hỏi đường & Số lớn",
                        level: "A2",
                        topic: "food_shop",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Luyện đọc số tiền hàng trăm nghìn bằng tiếng Anh chuẩn xác: ghép phần trăm ('two hundred and fifty') + 'thousand'.",
                        vi: "Tổng cộng là hai trăm năm mươi nghìn đồng.",
                        sampleCasual: "The total is two hundred and fifty thousand dong.",
                        sampleFormal: "The total comes to two hundred and fifty thousand dong.",
                        ipa: "/ðə ˈtoʊtl ɪz tuː ˈhʌndrəd ænd ˈfɪfti ˈθaʊznd dɒŋ/",
                        grammarHint: "Đọc số 250.000 theo nhóm 3 chữ số: 'two hundred (and) fifty' + 'thousand'. Lưu ý: cả 'hundred', 'thousand' và 'dong' đều KHÔNG thêm '-s'.",
                        buildSteps: [
                            "Tổng cộng là ('The total is')",
                            "hai trăm năm mươi nghìn",
                            "đồng"
                        ],
                        sentenceFrame: "The [tổng cộng] is two hundred and fifty [nghìn] dong.",
                        hints: [
                            {
                                "en": "total",
                                "vi": "tổng cộng, tổng số tiền",
                                "hintForm": "total",
                                "lemma": "total",
                                "hintVi": "tổng cộng, tổng số tiền",
                                "lemmaVi": "tổng cộng, tổng số tiền"
                            },
                            {
                                "en": "thousand",
                                "vi": "nghìn (1.000)",
                                "hintForm": "thousand",
                                "lemma": "thousand",
                                "hintVi": "nghìn (1.000)",
                                "lemmaVi": "nghìn (1.000)"
                            }
                        ],
                        alternatives: [
                            { label: "Bỏ and (giọng Mỹ)", en: "The total is two hundred fifty thousand dong.", speakable: "The total is two hundred fifty thousand dong." },
                            { label: "Viết bằng chữ số", en: "The total is 250,000 dong.", speakable: "The total is two hundred and fifty thousand dong." },
                            { label: "Nói ngắn", en: "It's two hundred and fifty thousand dong.", speakable: "It's two hundred and fifty thousand dong." }
                        ],
                        keywords: ["total", "two", "hundred", "fifty", "thousand", "dong"],
                        aiExplanation: {
                            "context_summary": "Kỹ năng cực kỳ thực tế cho người Việt vì tiền Việt Nam thường xuyên rơi vào hàng chục nghìn và trăm nghìn.",
                            "grammar_points": [
                                "Tách số 250,000 ngay dấu phẩy: đọc phần trước dấu phẩy ('two hundred and fifty') rồi gắn đuôi 'thousand'.",
                                "Tiền tệ Việt Nam ('dong') không thêm '-s' ở số nhiều (giống 'yen' của Nhật)."
                            ],
                            "native_alternatives": [
                                { "en": "That'll be two hundred fifty thousand dong in total.", "note_vi": "Câu nhân viên thu ngân rất hay nói khi tính tiền cho khách." }
                            ],
                            "pro_tip": "Mẹo đọc nhanh tiền Việt sang tiếng Anh: che 3 số 0 cuối, đọc phần còn lại như số bình thường rồi ghép thêm chữ 'thousand' vào sau (VD: 350.000 -> three hundred fifty + thousand)."
                        }
                    },
                    {
                        id: "st3_06_11",
                        context: "Tình huống 11/15 • Hỏi tần suất chuyến xe buýt sân bay",
                        stageTag: "Chặng 3: Hỏi đường & Số lớn",
                        level: "A2",
                        topic: "travel",
                        tense: "present",
                        form: "question",
                        explanation: "Luyện 'How often' kết hợp động từ 'run' (chạy/hoạt động theo lịch trình) cho phương tiện công cộng.",
                        vi: "Xe buýt ra sân bay bao lâu có một chuyến?",
                        sampleCasual: "How often does the airport bus run?",
                        sampleFormal: "How often does the airport bus run?",
                        ipa: "/haʊ ˈɔːfn dʌz ði ˈerpɔːrt bʌs rʌn/",
                        grammarHint: "Hỏi tần suất lặp lại theo lịch trình dùng 'How often does + chủ ngữ số ít + run?'. Dùng động từ 'run' (chạy chuyến) nghe tự nhiên hơn dịch sát từ 'have'.",
                        buildSteps: [
                            "Bao lâu một lần ('How often')",
                            "xe buýt sân bay ('does the airport bus')",
                            "chạy chuyến ('run')"
                        ],
                        sentenceFrame: "[Bao lâu một lần] does the [xe buýt sân bay] [chạy chuyến]?",
                        hints: [
                            {
                                "en": "how often",
                                "vi": "bao lâu một lần, thường xuyên cỡ nào",
                                "hintForm": "how often",
                                "lemma": "how often",
                                "hintVi": "bao lâu một lần, thường xuyên cỡ nào",
                                "lemmaVi": "bao lâu một lần, thường xuyên cỡ nào"
                            },
                            {
                                "en": "airport bus",
                                "vi": "xe buýt sân bay",
                                "hintForm": "airport bus",
                                "lemma": "airport bus",
                                "hintVi": "xe buýt sân bay",
                                "lemmaVi": "xe buýt sân bay"
                            },
                            {
                                "en": "run",
                                "vi": "chạy, hoạt động (xe buýt/tàu)",
                                "hintForm": "run",
                                "lemma": "run",
                                "hintVi": "chạy, hoạt động (xe buýt/tàu)",
                                "lemmaVi": "chạy, hoạt động (xe buýt/tàu)"
                            }
                        ],
                        alternatives: [
                            { label: "Dùng come", en: "How often does the airport bus come?", speakable: "How often does the airport bus come?" },
                            { label: "Dùng số nhiều", en: "How often do the airport buses run?", speakable: "How often do the airport buses run?" }
                        ],
                        keywords: ["how", "often", "does", "airport", "bus", "run"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi cực kỳ hữu ích khi bạn vừa lỡ một chuyến xe buýt hoặc tàu điện và muốn biết phải chờ thêm bao lâu.",
                            "grammar_points": [
                                "Động từ 'run' dùng cho tàu xe mang nghĩa 'chạy theo lịch trình định kỳ' (VD: 'It runs every 15 minutes').",
                                "Chủ ngữ số ít 'the airport bus' mượn trợ động từ 'does' và giữ 'run' nguyên mẫu."
                            ],
                            "native_alternatives": [
                                { "en": "How frequently does the airport shuttle run?", "note_vi": "'airport shuttle' là xe trung chuyển sân bay, rất hay gặp ở khách sạn." }
                            ],
                            "pro_tip": "Phát âm 'often' có hai cách đều chuẩn: /ˈɔːfn/ (chữ 't' câm — phổ biến nhất) hoặc /ˈɔːftən/."
                        }
                    },
                    {
                        id: "st3_06_12",
                        context: "Tình huống 12/15 • Hỏi giờ khởi hành chuyến tàu tiếp theo",
                        stageTag: "Chặng 3: Hỏi đường & Số lớn",
                        level: "A1",
                        topic: "travel",
                        tense: "present",
                        form: "question",
                        explanation: "Luyện 'What time does + lịch trình + leave?' (dùng Hiện tại đơn cho giờ tàu xe cố định).",
                        vi: "Chuyến tàu tiếp theo đi Huế khởi hành lúc mấy giờ?",
                        sampleCasual: "What time does the next train to Hue leave?",
                        sampleFormal: "What time does the next train to Hue depart?",
                        ipa: "/wʌt taɪm dʌz ðə nekst treɪn tə hweɪ liːv/",
                        grammarHint: "Hỏi giờ tàu xe cố định dùng Hiện tại đơn: 'What time does + chủ ngữ số ít + leave?'. Lưu ý: động từ 'leave' đứng ở cuối câu và giữ nguyên mẫu.",
                        buildSteps: [
                            "Mấy giờ ('What time')",
                            "chuyến tàu tiếp theo đi Huế ('does the next train to Hue')",
                            "khởi hành ('leave')"
                        ],
                        sentenceFrame: "[Mấy giờ] does the [chuyến tàu tiếp theo] to Hue [khởi hành]?",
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
                            { label: "Trang trọng hơn", en: "What time does the next train to Hue depart?", speakable: "What time does the next train to Hue depart?" },
                            { label: "Dùng When", en: "When does the next train to Hue leave?", speakable: "When does the next train to Hue leave?" }
                        ],
                        keywords: ["what", "time", "next", "train", "hue", "leave"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi chuẩn mực tại nhà ga, bến xe hoặc quầy bán vé.",
                            "grammar_points": [
                                "Lịch trình tàu xe, chuyến bay, giờ mở cửa luôn dùng thì Hiện tại đơn dù nói về chuyến sắp chạy ('What time does ... leave?').",
                                "'leave' thông dụng trong văn nói, còn 'depart' thường xuất hiện trên bảng điện tử sân bay/nhà ga."
                            ],
                            "native_alternatives": [
                                { "en": "When is the next train to Hue?", "note_vi": "Cách hỏi cực gọn trong giao tiếp nhanh ở nhà ga." }
                            ],
                            "pro_tip": "Phân biệt phát âm: 'leave' /liːv/ (âm /iː/ dài — rời đi) khác với 'live' /lɪv/ (âm /ɪ/ ngắn — sống)."
                        }
                    },
                    {
                        id: "st3_06_13",
                        context: "Tình huống 13/15 • Hỏi về dân số của một thành phố",
                        stageTag: "Chặng 3: Hỏi đường & Số lớn",
                        level: "A1",
                        topic: "daily",
                        tense: "present",
                        form: "question",
                        explanation: "Luyện câu hỏi chủ ngữ với 'How many + danh từ số nhiều + V nguyên mẫu' (không mượn 'do').",
                        vi: "Có bao nhiêu người sống ở Hà Nội?",
                        sampleCasual: "How many people live in Hanoi?",
                        sampleFormal: "How many people live in Hanoi?",
                        ipa: "/haʊ ˈmeni ˈpiːpl lɪv ɪn hæˈnɔɪ/",
                        grammarHint: "Vì 'How many people' đóng vai trò CHỦ NGỮ số nhiều, đặt thẳng động từ 'live' phía sau mà KHÔNG mượn trợ động từ 'do' (tránh viết 'How many people do live?').",
                        buildSteps: [
                            "Bao nhiêu người ('How many people')",
                            "sống ở ('live in')",
                            "Hà Nội"
                        ],
                        sentenceFrame: "[Bao nhiêu] people [sống ở] Hanoi?",
                        hints: [
                            {
                                "en": "how many",
                                "vi": "bao nhiêu (cho danh từ đếm được)",
                                "hintForm": "how many",
                                "lemma": "how many",
                                "hintVi": "bao nhiêu (cho danh từ đếm được)",
                                "lemmaVi": "bao nhiêu (cho danh từ đếm được)"
                            },
                            {
                                "en": "live in",
                                "vi": "sống ở",
                                "hintForm": "live in",
                                "lemma": "live in",
                                "hintVi": "sống ở",
                                "lemmaVi": "sống ở"
                            }
                        ],
                        alternatives: [
                            { label: "Dùng about", en: "About how many people live in Hanoi?", speakable: "About how many people live in Hanoi?" },
                            { label: "Dùng population", en: "What's the population of Hanoi?", speakable: "What's the population of Hanoi?" }
                        ],
                        keywords: ["how", "many", "people", "live", "hanoi"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi mở rất tự nhiên khi trò chuyện tìm hiểu về thành phố, quê hương của nhau.",
                            "grammar_points": [
                                "'people' đã là danh từ đếm được số nhiều nên đi với 'How many' (không thêm '-s' thành 'peoples').",
                                "Vì 'How many people' là chủ ngữ của 'live', câu hỏi đi thẳng 'How many people live in...?'."
                            ],
                            "native_alternatives": [
                                { "en": "What's the population of Hanoi?", "note_vi": "Cách hỏi trực tiếp về dân số nghe rất gọn và chuyên nghiệp." }
                            ],
                            "pro_tip": "Phân biệt: 'How many people live in Hanoi?' (chủ ngữ -> không có 'do') vs. 'How many languages do you speak?' (tân ngữ -> cần 'do')."
                        }
                    },
                    {
                        id: "st3_06_14",
                        context: "Tình huống 14/15 • Nói về quy mô công ty với số hàng nghìn và hàng triệu",
                        stageTag: "Chặng 3: Hỏi đường & Số lớn",
                        level: "A2",
                        topic: "office",
                        tense: "present",
                        form: "affirmative",
                        explanation: "Luyện đọc số hàng nghìn ('two thousand') và hàng triệu ('one million') không thêm '-s' trong bối cảnh công sở.",
                        vi: "Công ty mình có hơn hai nghìn nhân viên và phục vụ một triệu khách hàng.",
                        sampleCasual: "Our company has over two thousand employees and serves one million customers.",
                        sampleFormal: "Our company has over two thousand employees and serves one million customers.",
                        ipa: "/ˈaʊər ˈkʌmpəni hæz ˈoʊvər tuː ˈθaʊznd ɪmˈplɔɪiːz ænd sɜːrvz wʌn ˈmɪljən ˈkʌstəmərz/",
                        grammarHint: "Chủ ngữ số ít 'Our company' -> chia 'has' và 'serves'. Trước danh từ số nhiều ('employees', 'customers'), 'two thousand' và 'one million' tuyệt đối KHÔNG thêm '-s'.",
                        buildSteps: [
                            "Công ty mình có hơn hai nghìn nhân viên",
                            "và phục vụ",
                            "một triệu khách hàng"
                        ],
                        sentenceFrame: "Our company has [hơn] two [nghìn] [nhân viên] and [phục vụ] one [triệu] customers.",
                        hints: [
                            {
                                "en": "over",
                                "vi": "hơn, trên (một con số)",
                                "hintForm": "over",
                                "lemma": "over",
                                "hintVi": "hơn, trên (một con số)",
                                "lemmaVi": "hơn, trên (một con số)"
                            },
                            {
                                "en": "employee",
                                "vi": "nhân viên",
                                "hintForm": "employee",
                                "lemma": "employee",
                                "hintVi": "nhân viên",
                                "lemmaVi": "nhân viên"
                            },
                            {
                                "en": "serve",
                                "vi": "phục vụ",
                                "hintForm": "serve",
                                "lemma": "serve",
                                "hintVi": "phục vụ",
                                "lemmaVi": "phục vụ"
                            },
                            {
                                "en": "million",
                                "vi": "triệu (1.000.000)",
                                "hintForm": "million",
                                "lemma": "million",
                                "hintVi": "triệu (1.000.000)",
                                "lemmaVi": "triệu (1.000.000)"
                            }
                        ],
                        alternatives: [
                            { label: "Viết bằng chữ số", en: "Our company has over 2,000 employees and serves 1 million customers.", speakable: "Our company has over two thousand employees and serves one million customers." },
                            { label: "Dùng more than", en: "Our company has more than two thousand employees and serves a million customers.", speakable: "Our company has more than two thousand employees and serves a million customers." }
                        ],
                        keywords: ["company", "over", "two", "thousand", "employees", "serves", "million", "customers"],
                        aiExplanation: {
                            "context_summary": "Câu giới thiệu công ty chuyên nghiệp và ấn tượng khi nói chuyện với đối tác hoặc khách hàng nước ngoài.",
                            "grammar_points": [
                                "'over + con số' = 'more than + con số' (hơn...), ngắn gọn và rất hay dùng trong tiếng Anh kinh doanh.",
                                "Chỉ thêm '-s' ở 'thousands of / millions of' khi KHÔNG có số cụ thể phía trước (VD: 'millions of customers'), còn có số cụ thể thì giữ nguyên ('one million customers')."
                            ],
                            "native_alternatives": [
                                { "en": "We have over two thousand staff members serving a million customers.", "note_vi": "Cách nói mượt và tự nhiên hơn trong bài thuyết trình giới thiệu doanh nghiệp." }
                            ],
                            "pro_tip": "Trọng âm của 'employee' rơi vào âm tiết cuối: /ɪmˈplɔɪiː/ hoặc /ˌemplɔɪˈiː/."
                        }
                    },
                    {
                        id: "st3_06_15",
                        context: "Tình huống 15/15 • Phỏng vấn: Hỏi ngược nhà tuyển dụng về quy mô nhóm và thời gian dự án",
                        stageTag: "Chặng 3: Hỏi đường & Số lớn",
                        level: "A2",
                        topic: "interview",
                        tense: "present",
                        form: "question",
                        explanation: "Kết hợp cả hai mẫu hỏi 'How many ... are on the team?' và 'How long does ... take?' trong một câu hỏi phỏng vấn thông minh.",
                        vi: "Có bao nhiêu người trong nhóm và một dự án thông thường mất bao lâu?",
                        sampleCasual: "How many people are on the team, and how long does a typical project take?",
                        sampleFormal: "How many people are on the team, and how long does a typical project take?",
                        ipa: "/haʊ ˈmeni ˈpiːpl ɑːr ɑːn ðə tiːm ænd haʊ lɔːŋ dʌz ə ˈtɪpɪkl ˈprɑːdʒekt teɪk/",
                        grammarHint: "Vế 1 dùng 'How many people are on the team?' (dùng giới từ 'on' cho 'team'). Vế 2 dùng 'how long does + chủ ngữ số ít ('a typical project') + take?'.",
                        buildSteps: [
                            "Có bao nhiêu người trong nhóm",
                            "và một dự án thông thường",
                            "mất bao lâu"
                        ],
                        sentenceFrame: "How many people are [trong nhóm], and [bao lâu] does a [thông thường] [dự án] take?",
                        hints: [
                            {
                                "en": "on the team",
                                "vi": "trong nhóm, thuộc đội ngũ",
                                "hintForm": "on the team",
                                "lemma": "on the team",
                                "hintVi": "trong nhóm, thuộc đội ngũ",
                                "lemmaVi": "trong nhóm, thuộc đội ngũ"
                            },
                            {
                                "en": "typical",
                                "vi": "thông thường, điển hình",
                                "hintForm": "typical",
                                "lemma": "typical",
                                "hintVi": "thông thường, điển hình",
                                "lemmaVi": "thông thường, điển hình"
                            },
                            {
                                "en": "project",
                                "vi": "dự án",
                                "hintForm": "project",
                                "lemma": "project",
                                "hintVi": "dự án",
                                "lemmaVi": "dự án"
                            }
                        ],
                        alternatives: [
                            { label: "Dùng in the team", en: "How many people are in the team, and how long does a typical project take?", speakable: "How many people are in the team, and how long does a typical project take?" },
                            { label: "Dùng usually take", en: "How many people are on the team, and how long does a project usually take?", speakable: "How many people are on the team, and how long does a project usually take?" }
                        ],
                        keywords: ["how", "many", "people", "team", "long", "typical", "project", "take"],
                        aiExplanation: {
                            "context_summary": "Câu hỏi chốt cực kỳ ghi điểm ở cuối buổi phỏng vấn khi nhà tuyển dụng hỏi 'Do you have any questions for us?'.",
                            "grammar_points": [
                                "Trong tiếng Anh-Mỹ, thành viên thuộc một nhóm luôn dùng giới từ 'on' ('on the team').",
                                "Ở vế sau, 'a typical project' đóng vai trò chủ ngữ số ít nên đi với trợ động từ 'does' + 'take' nguyên mẫu."
                            ],
                            "native_alternatives": [
                                { "en": "How big is the team, and what's the usual timeline for a project?", "note_vi": "Cách hỏi rất tự nhiên và giàu kinh nghiệm khi phỏng vấn vị trí chuyên môn." }
                            ],
                            "pro_tip": "Phát âm 'typical' là /ˈtɪpɪkl/ — nhấn mạnh âm tiết đầu ('ti'), tránh nhấn sai sang âm giữa."
                        }
                    }
                ]
            }
        ],
        vocab: [
            // --- TỪ VỰNG TRẠM 1: HIỆN TẠI TIẾP DIỄN (+ / -) ---
            {
                "id": "v_s3_t1_01",
                "stageId": "stage_3",
                "structId": "struct_present_continuous_pos_neg",
                "topic": "daily",
                "level": "A1",
                "term": "right now",
                "pos": "phr",
                "ipa": "/raɪt naʊ/",
                "vi": "ngay lúc này",
                "exampleEn": "I'm cooking dinner right now.",
                "exampleVi": "Mình đang nấu bữa tối ngay lúc này."
            },
            {
                "id": "v_s3_t1_02",
                "stageId": "stage_3",
                "structId": "struct_present_continuous_pos_neg",
                "topic": "office",
                "level": "A1",
                "term": "client",
                "pos": "n",
                "ipa": "/ˈklaɪənt/",
                "vi": "khách hàng (dịch vụ)",
                "exampleEn": "She's sending an email to the client.",
                "exampleVi": "Cô ấy đang gửi một email cho khách hàng."
            },
            {
                "id": "v_s3_t1_03",
                "stageId": "stage_3",
                "structId": "struct_present_continuous_pos_neg",
                "topic": "food_shop",
                "level": "A1",
                "term": "wait for",
                "pos": "phr",
                "ipa": "/weɪt fɔːr/",
                "vi": "đợi ai / cái gì",
                "exampleEn": "I'm waiting for you at the coffee shop.",
                "exampleVi": "Mình đang đợi bạn ở quán cà phê."
            },
            {
                "id": "v_s3_t1_04",
                "stageId": "stage_3",
                "structId": "struct_present_continuous_pos_neg",
                "topic": "daily",
                "level": "A1",
                "term": "heavily",
                "pos": "adv",
                "ipa": "/ˈhevɪli/",
                "vi": "nặng hạt, rất to (mưa)",
                "exampleEn": "It's raining heavily outside.",
                "exampleVi": "Bên ngoài trời đang mưa rất to."
            },
            {
                "id": "v_s3_t1_05",
                "stageId": "stage_3",
                "structId": "struct_present_continuous_pos_neg",
                "topic": "travel",
                "level": "A2",
                "term": "stay at",
                "pos": "phr",
                "ipa": "/steɪ æt/",
                "vi": "ở tạm tại (khách sạn)",
                "exampleEn": "We're staying at a small hotel near the beach.",
                "exampleVi": "Chúng mình đang ở một khách sạn nhỏ gần bãi biển."
            },
            {
                "id": "v_s3_t1_06",
                "stageId": "stage_3",
                "structId": "struct_present_continuous_pos_neg",
                "topic": "daily",
                "level": "A2",
                "term": "these days",
                "pos": "phr",
                "ipa": "/ðiːz deɪz/",
                "vi": "dạo này, gần đây",
                "exampleEn": "I'm learning English for my job these days.",
                "exampleVi": "Dạo này mình đang học tiếng Anh để phục vụ công việc."
            },
            {
                "id": "v_s3_t1_07",
                "stageId": "stage_3",
                "structId": "struct_present_continuous_pos_neg",
                "topic": "travel",
                "level": "A2",
                "term": "check in",
                "pos": "phr.v",
                "ipa": "/tʃek ɪn/",
                "vi": "làm thủ tục (sân bay, khách sạn)",
                "exampleEn": "I'm waiting in line to check in at the airport.",
                "exampleVi": "Mình đang xếp hàng chờ làm thủ tục ở sân bay."
            },
            {
                "id": "v_s3_t1_08",
                "stageId": "stage_3",
                "structId": "struct_present_continuous_pos_neg",
                "topic": "office",
                "level": "A2",
                "term": "properly",
                "pos": "adv",
                "ipa": "/ˈprɒpərli/",
                "vi": "đúng cách, bình thường",
                "exampleEn": "My computer isn't working properly today.",
                "exampleVi": "Hôm nay máy tính của mình không hoạt động bình thường."
            },
            {
                "id": "v_s3_t1_09",
                "stageId": "stage_3",
                "structId": "struct_present_continuous_pos_neg",
                "topic": "daily",
                "level": "A2",
                "term": "get better",
                "pos": "phr",
                "ipa": "/ɡet ˈbetər/",
                "vi": "tiến bộ, tốt hơn",
                "exampleEn": "Your English is getting better really fast.",
                "exampleVi": "Tiếng Anh của bạn đang tiến bộ rất nhanh đấy."
            },
            {
                "id": "v_s3_t1_10",
                "stageId": "stage_3",
                "structId": "struct_present_continuous_pos_neg",
                "topic": "interview",
                "level": "A2",
                "term": "opportunity",
                "pos": "n",
                "ipa": "/ˌɒpərˈtjuːnəti/",
                "vi": "cơ hội",
                "exampleEn": "I'm currently looking for a new opportunity in design.",
                "exampleVi": "Hiện tại mình đang tìm kiếm một cơ hội mới trong ngành thiết kế."
            },

            // --- TỪ VỰNG TRẠM 2: HIỆN TẠI TIẾP DIỄN (?) ---
            {
                "id": "v_s3_t2_01",
                "stageId": "stage_3",
                "structId": "struct_present_continuous_question",
                "topic": "office",
                "level": "A1",
                "term": "on the phone",
                "pos": "phr",
                "ipa": "/ɒn ðə foʊn/",
                "vi": "đang nghe điện thoại",
                "exampleEn": "Is he talking on the phone?",
                "exampleVi": "Anh ấy có đang nói chuyện điện thoại không?"
            },
            {
                "id": "v_s3_t2_02",
                "stageId": "stage_3",
                "structId": "struct_present_continuous_question",
                "topic": "daily",
                "level": "A2",
                "term": "look for",
                "pos": "phr",
                "ipa": "/lʊk fɔːr/",
                "vi": "tìm kiếm",
                "exampleEn": "What are you looking for?",
                "exampleVi": "Bạn đang tìm cái gì vậy?"
            },
            {
                "id": "v_s3_t2_03",
                "stageId": "stage_3",
                "structId": "struct_present_continuous_question",
                "topic": "daily",
                "level": "A1",
                "term": "smile",
                "pos": "v",
                "ipa": "/smaɪl/",
                "vi": "mỉm cười",
                "exampleEn": "Why are you smiling?",
                "exampleVi": "Sao bạn lại cười thế?"
            },
            {
                "id": "v_s3_t2_04",
                "stageId": "stage_3",
                "structId": "struct_present_continuous_question",
                "topic": "office",
                "level": "A2",
                "term": "work on",
                "pos": "phr",
                "ipa": "/wɜːrk ɒn/",
                "vi": "làm, phụ trách (dự án)",
                "exampleEn": "What project are you working on these days?",
                "exampleVi": "Dạo này bạn đang làm dự án nào thế?"
            },
            {
                "id": "v_s3_t2_05",
                "stageId": "stage_3",
                "structId": "struct_present_continuous_question",
                "topic": "food_shop",
                "level": "A1",
                "term": "look good",
                "pos": "phr",
                "ipa": "/lʊk ɡʊd/",
                "vi": "trông ngon, trông đẹp",
                "exampleEn": "What are you drinking? It looks good.",
                "exampleVi": "Bạn đang uống gì trông ngon thế?"
            },
            {
                "id": "v_s3_t2_06",
                "stageId": "stage_3",
                "structId": "struct_present_continuous_question",
                "topic": "office",
                "level": "A2",
                "term": "talk to",
                "pos": "phr",
                "ipa": "/tɔːk tuː/",
                "vi": "nói chuyện với",
                "exampleEn": "Who are you talking to?",
                "exampleVi": "Bạn đang nói chuyện với ai thế?"
            },
            {
                "id": "v_s3_t2_07",
                "stageId": "stage_3",
                "structId": "struct_present_continuous_question",
                "topic": "office",
                "level": "A2",
                "term": "project",
                "pos": "n",
                "ipa": "/ˈprɒdʒekt/",
                "vi": "dự án",
                "exampleEn": "What project are you working on these days?",
                "exampleVi": "Dạo này bạn đang làm dự án nào thế?"
            },
            {
                "id": "v_s3_t2_08",
                "stageId": "stage_3",
                "structId": "struct_present_continuous_question",
                "topic": "office",
                "level": "A2",
                "term": "lead",
                "pos": "v",
                "ipa": "/liːd/",
                "vi": "dẫn dắt, phụ trách",
                "exampleEn": "Who's leading the meeting this afternoon?",
                "exampleVi": "Chiều nay ai phụ trách buổi họp thế?"
            },
            {
                "id": "v_s3_t2_09",
                "stageId": "stage_3",
                "structId": "struct_present_continuous_question",
                "topic": "interview",
                "level": "A2",
                "term": "skill",
                "pos": "n",
                "ipa": "/skɪl/",
                "vi": "kỹ năng",
                "exampleEn": "Are you learning any new skills at the moment?",
                "exampleVi": "Hiện tại bạn có đang học thêm kỹ năng mới nào không?"
            },
            {
                "id": "v_s3_t2_10",
                "stageId": "stage_3",
                "structId": "struct_present_continuous_question",
                "topic": "interview",
                "level": "A2",
                "term": "at the moment",
                "pos": "phr",
                "ipa": "/æt ðə ˈmoʊmənt/",
                "vi": "hiện tại, ngay lúc này",
                "exampleEn": "Are you learning any new skills at the moment?",
                "exampleVi": "Hiện tại bạn có đang học thêm kỹ năng mới nào không?"
            },
            // --- TỪ VỰNG TRẠM 3: HIỆN TẠI ĐƠN VS. HIỆN TẠI TIẾP DIỄN ---
            {
                "id": "v_s3_t3_01",
                "stageId": "stage_3",
                "structId": "struct_present_simple_vs_continuous",
                "topic": "food_shop",
                "level": "A1",
                "term": "usually",
                "pos": "adv",
                "ipa": "/ˈjuːʒuəli/",
                "vi": "thường, bình thường",
                "exampleEn": "I usually drink tea, but today I'm drinking coffee.",
                "exampleVi": "Bình thường mình uống trà, nhưng hôm nay mình đang uống cà phê."
            },
            {
                "id": "v_s3_t3_02",
                "stageId": "stage_3",
                "structId": "struct_present_simple_vs_continuous",
                "topic": "office",
                "level": "A1",
                "term": "casual clothes",
                "pos": "n.phr",
                "ipa": "/ˈkæʒuəl kloʊðz/",
                "vi": "đồ mặc thường ngày, thoải mái",
                "exampleEn": "He usually wears casual clothes, but today he's wearing a suit.",
                "exampleVi": "Bình thường anh ấy mặc đồ thoải mái, nhưng hôm nay anh ấy đang mặc vest."
            },
            {
                "id": "v_s3_t3_03",
                "stageId": "stage_3",
                "structId": "struct_present_simple_vs_continuous",
                "topic": "office",
                "level": "A1",
                "term": "suit",
                "pos": "n",
                "ipa": "/suːt/",
                "vi": "bộ vest, com-lê",
                "exampleEn": "He usually wears casual clothes, but today he's wearing a suit.",
                "exampleVi": "Bình thường anh ấy mặc đồ thoải mái, nhưng hôm nay anh ấy đang mặc vest."
            },
            {
                "id": "v_s3_t3_04",
                "stageId": "stage_3",
                "structId": "struct_present_simple_vs_continuous",
                "topic": "office",
                "level": "A2",
                "term": "work from home",
                "pos": "phr",
                "ipa": "/wɜːrk frʌm hoʊm/",
                "vi": "làm việc tại nhà",
                "exampleEn": "They normally work at the office, but this week they're working from home.",
                "exampleVi": "Bình thường họ làm việc ở văn phòng, nhưng tuần này họ đang làm việc tại nhà."
            },
            {
                "id": "v_s3_t3_05",
                "stageId": "stage_3",
                "structId": "struct_present_simple_vs_continuous",
                "topic": "travel",
                "level": "A2",
                "term": "sleep in",
                "pos": "phr.v",
                "ipa": "/sliːp ɪn/",
                "vi": "ngủ nướng",
                "exampleEn": "I usually sleep in on weekends, but this morning I'm watching the sunrise by the sea.",
                "exampleVi": "Cuối tuần mình hay ngủ nướng, nhưng sáng nay mình đang ngắm bình minh bên biển."
            },
            {
                "id": "v_s3_t3_06",
                "stageId": "stage_3",
                "structId": "struct_present_simple_vs_continuous",
                "topic": "travel",
                "level": "A2",
                "term": "sunrise",
                "pos": "n",
                "ipa": "/ˈsʌnraɪz/",
                "vi": "bình minh",
                "exampleEn": "I usually sleep in on weekends, but this morning I'm watching the sunrise by the sea.",
                "exampleVi": "Cuối tuần mình hay ngủ nướng, nhưng sáng nay mình đang ngắm bình minh bên biển."
            },
            {
                "id": "v_s3_t3_07",
                "stageId": "stage_3",
                "structId": "struct_present_simple_vs_continuous",
                "topic": "daily",
                "level": "A1",
                "term": "understand",
                "pos": "v",
                "ipa": "/ˌʌndərˈstænd/",
                "vi": "hiểu",
                "exampleEn": "I'm studying this grammar and now I understand the rule.",
                "exampleVi": "Mình đang học phần ngữ pháp này và bây giờ mình hiểu quy tắc rồi."
            },
            {
                "id": "v_s3_t3_08",
                "stageId": "stage_3",
                "structId": "struct_present_simple_vs_continuous",
                "topic": "food_shop",
                "level": "A1",
                "term": "jacket",
                "pos": "n",
                "ipa": "/ˈdʒækɪt/",
                "vi": "áo khoác",
                "exampleEn": "I'm looking for a new jacket because I need it for winter.",
                "exampleVi": "Mình đang tìm một chiếc áo khoác mới vì mình cần nó cho mùa đông."
            },
            {
                "id": "v_s3_t3_09",
                "stageId": "stage_3",
                "structId": "struct_present_simple_vs_continuous",
                "topic": "travel",
                "level": "A1",
                "term": "umbrella",
                "pos": "n",
                "ipa": "/ʌmˈbrelə/",
                "vi": "cái ô, cây dù",
                "exampleEn": "It's raining right now, but I don't like carrying an umbrella.",
                "exampleVi": "Trời đang mưa, nhưng mình không thích mang theo ô."
            },
            {
                "id": "v_s3_t3_10",
                "stageId": "stage_3",
                "structId": "struct_present_simple_vs_continuous",
                "topic": "interview",
                "level": "A2",
                "term": "communication skills",
                "pos": "n.phr",
                "ipa": "/kəˌmjuːnɪˈkeɪʃən skɪlz/",
                "vi": "kỹ năng giao tiếp",
                "exampleEn": "I usually edit product photos, but these days I'm learning communication skills.",
                "exampleVi": "Bình thường mình chỉnh sửa ảnh sản phẩm, nhưng dạo này mình đang học thêm kỹ năng giao tiếp."
            },
            // --- TỪ VỰNG TRẠM 4: MÔ TẢ NGOẠI HÌNH, TÍNH CÁCH & ĐỒ VẬT ---
            {
                "id": "v_s3_t4_01",
                "stageId": "stage_3",
                "structId": "struct_describing_appearance_personality_objects",
                "topic": "daily",
                "level": "A1",
                "term": "look like",
                "pos": "phr",
                "ipa": "/lʊk laɪk/",
                "vi": "trông như thế nào, trông giống",
                "exampleEn": "What does your new friend look like?",
                "exampleVi": "Người bạn mới của bạn trông như thế nào?"
            },
            {
                "id": "v_s3_t4_02",
                "stageId": "stage_3",
                "structId": "struct_describing_appearance_personality_objects",
                "topic": "daily",
                "level": "A1",
                "term": "slim",
                "pos": "adj",
                "ipa": "/slɪm/",
                "vi": "mảnh khảnh, thon gọn",
                "exampleEn": "She's tall, slim, and has long black hair.",
                "exampleVi": "Cô ấy cao, mảnh khảnh và có mái tóc đen dài."
            },
            {
                "id": "v_s3_t4_03",
                "stageId": "stage_3",
                "structId": "struct_describing_appearance_personality_objects",
                "topic": "office",
                "level": "A2",
                "term": "patient",
                "pos": "adj",
                "ipa": "/ˈpeɪʃənt/",
                "vi": "kiên nhẫn",
                "exampleEn": "She's very friendly, patient, and easy-going.",
                "exampleVi": "Cô ấy rất thân thiện, kiên nhẫn và dễ gần."
            },
            {
                "id": "v_s3_t4_04",
                "stageId": "stage_3",
                "structId": "struct_describing_appearance_personality_objects",
                "topic": "office",
                "level": "A2",
                "term": "easy-going",
                "pos": "adj",
                "ipa": "/ˌiːziˈɡoʊɪŋ/",
                "vi": "dễ tính, dễ gần, thoải mái",
                "exampleEn": "She's very friendly, patient, and easy-going.",
                "exampleVi": "Cô ấy rất thân thiện, kiên nhẫn và dễ gần."
            },
            {
                "id": "v_s3_t4_05",
                "stageId": "stage_3",
                "structId": "struct_describing_appearance_personality_objects",
                "topic": "daily",
                "level": "A2",
                "term": "reliable",
                "pos": "adj",
                "ipa": "/rɪˈlaɪəbl/",
                "vi": "đáng tin cậy",
                "exampleEn": "My older brother is a bit quiet, but he's really kind and reliable.",
                "exampleVi": "Anh trai mình hơi trầm tính, nhưng anh ấy cực kỳ tốt bụng và đáng tin cậy."
            },
            {
                "id": "v_s3_t4_06",
                "stageId": "stage_3",
                "structId": "struct_describing_appearance_personality_objects",
                "topic": "travel",
                "level": "A2",
                "term": "cozy",
                "pos": "adj",
                "ipa": "/ˈkoʊzi/",
                "vi": "ấm cúng, dễ chịu",
                "exampleEn": "The hotel is small, but it's clean, quiet, and very cozy.",
                "exampleVi": "Khách sạn nhỏ nhưng sạch sẽ, yên tĩnh và rất ấm cúng."
            },
            {
                "id": "v_s3_t4_07",
                "stageId": "stage_3",
                "structId": "struct_describing_appearance_personality_objects",
                "topic": "travel",
                "level": "A2",
                "term": "lightweight",
                "pos": "adj",
                "ipa": "/ˈlaɪtweɪt/",
                "vi": "gọn nhẹ, trọng lượng nhẹ",
                "exampleEn": "My backpack is black, lightweight, and made of waterproof material.",
                "exampleVi": "Chiếc ba lô của mình màu đen, gọn nhẹ và làm bằng chất liệu chống nước."
            },
            {
                "id": "v_s3_t4_08",
                "stageId": "stage_3",
                "structId": "struct_describing_appearance_personality_objects",
                "topic": "travel",
                "level": "A2",
                "term": "waterproof",
                "pos": "adj",
                "ipa": "/ˈwɔːtərpruːf/",
                "vi": "chống nước",
                "exampleEn": "My backpack is black, lightweight, and made of waterproof material.",
                "exampleVi": "Chiếc ba lô của mình màu đen, gọn nhẹ và làm bằng chất liệu chống nước."
            },
            {
                "id": "v_s3_t4_09",
                "stageId": "stage_3",
                "structId": "struct_describing_appearance_personality_objects",
                "topic": "food_shop",
                "level": "A2",
                "term": "leather",
                "pos": "n",
                "ipa": "/ˈleðər/",
                "vi": "da (chất liệu)",
                "exampleEn": "I'm looking for a small brown leather bag.",
                "exampleVi": "Mình đang tìm một chiếc túi da nhỏ màu nâu."
            },
            {
                "id": "v_s3_t4_10",
                "stageId": "stage_3",
                "structId": "struct_describing_appearance_personality_objects",
                "topic": "interview",
                "level": "A2",
                "term": "detail-oriented",
                "pos": "adj",
                "ipa": "/ˈdiːteɪl ˈɔːrientɪd/",
                "vi": "tỉ mỉ, chú trọng chi tiết",
                "exampleEn": "I'm detail-oriented, calm, and easy to work with.",
                "exampleVi": "Mình là người tỉ mỉ, bình tĩnh và rất dễ làm việc cùng."
            },
            // --- TỪ VỰNG TRẠM 5: SO SÁNH HƠN & SO SÁNH NHẤT ---
            {
                "id": "v_s3_t5_01",
                "stageId": "stage_3",
                "structId": "struct_comparatives_superlatives",
                "topic": "office",
                "level": "A1",
                "term": "laptop",
                "pos": "n",
                "ipa": "/ˈlæptɑːp/",
                "vi": "máy tính xách tay",
                "exampleEn": "My new laptop is faster than my old one.",
                "exampleVi": "Chiếc máy tính xách tay mới của mình nhanh hơn chiếc cũ."
            },
            {
                "id": "v_s3_t5_02",
                "stageId": "stage_3",
                "structId": "struct_comparatives_superlatives",
                "topic": "food_shop",
                "level": "A1",
                "term": "expensive",
                "pos": "adj",
                "ipa": "/ɪkˈspensɪv/",
                "vi": "đắt tiền",
                "exampleEn": "This jacket is more expensive than the black one.",
                "exampleVi": "Chiếc áo khoác này đắt hơn chiếc màu đen."
            },
            {
                "id": "v_s3_t5_03",
                "stageId": "stage_3",
                "structId": "struct_comparatives_superlatives",
                "topic": "travel",
                "level": "A2",
                "term": "comfortable",
                "pos": "adj",
                "ipa": "/ˈkʌmftəbl/",
                "vi": "thoải mái, dễ chịu",
                "exampleEn": "The train is more comfortable than the bus.",
                "exampleVi": "Đi tàu hỏa thoải mái hơn đi xe buýt."
            },
            {
                "id": "v_s3_t5_04",
                "stageId": "stage_3",
                "structId": "struct_comparatives_superlatives",
                "topic": "office",
                "level": "A1",
                "term": "traffic",
                "pos": "n",
                "ipa": "/ˈtræfɪk/",
                "vi": "giao thông, xe cộ",
                "exampleEn": "The traffic today is much worse than yesterday.",
                "exampleVi": "Hôm nay giao thông tệ hơn hôm qua nhiều."
            },
            {
                "id": "v_s3_t5_05",
                "stageId": "stage_3",
                "structId": "struct_comparatives_superlatives",
                "topic": "office",
                "level": "A2",
                "term": "worse",
                "pos": "adj",
                "ipa": "/wɜːrs/",
                "vi": "tệ hơn, xấu hơn (so sánh hơn của bad)",
                "exampleEn": "The traffic today is much worse than yesterday.",
                "exampleVi": "Hôm nay giao thông tệ hơn hôm qua nhiều."
            },
            {
                "id": "v_s3_t5_06",
                "stageId": "stage_3",
                "structId": "struct_comparatives_superlatives",
                "topic": "office",
                "level": "A2",
                "term": "stressful",
                "pos": "adj",
                "ipa": "/ˈstresfl/",
                "vi": "căng thẳng, áp lực",
                "exampleEn": "My new job isn't more stressful than my old one.",
                "exampleVi": "Công việc mới của mình không căng thẳng hơn công việc cũ."
            },
            {
                "id": "v_s3_t5_07",
                "stageId": "stage_3",
                "structId": "struct_comparatives_superlatives",
                "topic": "daily",
                "level": "A1",
                "term": "health",
                "pos": "n",
                "ipa": "/helθ/",
                "vi": "sức khỏe",
                "exampleEn": "Health is the most important thing in life.",
                "exampleVi": "Sức khỏe là điều quan trọng nhất trong cuộc sống."
            },
            {
                "id": "v_s3_t5_08",
                "stageId": "stage_3",
                "structId": "struct_comparatives_superlatives",
                "topic": "food_shop",
                "level": "A2",
                "term": "neighborhood",
                "pos": "n",
                "ipa": "/ˈneɪbərhʊd/",
                "vi": "khu phố, khu dân cư",
                "exampleEn": "What's the best pho restaurant in this neighborhood?",
                "exampleVi": "Quán phở ngon nhất ở khu phố này là quán nào?"
            },
            {
                "id": "v_s3_t5_09",
                "stageId": "stage_3",
                "structId": "struct_comparatives_superlatives",
                "topic": "interview",
                "level": "A2",
                "term": "challenge",
                "pos": "n",
                "ipa": "/ˈtʃælɪndʒ/",
                "vi": "thử thách",
                "exampleEn": "This project is the biggest and most exciting challenge in my career.",
                "exampleVi": "Dự án này là thử thách lớn nhất và thú vị nhất trong sự nghiệp của mình."
            },
            {
                "id": "v_s3_t5_10",
                "stageId": "stage_3",
                "structId": "struct_comparatives_superlatives",
                "topic": "interview",
                "level": "A2",
                "term": "career",
                "pos": "n",
                "ipa": "/kəˈrɪr/",
                "vi": "sự nghiệp",
                "exampleEn": "This project is the biggest and most exciting challenge in my career.",
                "exampleVi": "Dự án này là thử thách lớn nhất và thú vị nhất trong sự nghiệp của mình."
            },
            // --- TỪ VỰNG TRẠM 6: CÂU HỎI WH- & HOW (HỎI ĐƯỜNG & SỐ LỚN) ---
            {
                "id": "v_s3_t6_01",
                "stageId": "stage_3",
                "structId": "struct_wh_how_questions_directions_numbers",
                "topic": "travel",
                "level": "A1",
                "term": "nearest",
                "pos": "adj",
                "ipa": "/ˈnɪrɪst/",
                "vi": "gần nhất",
                "exampleEn": "Excuse me, where's the nearest restroom?",
                "exampleVi": "Xin lỗi, nhà vệ sinh gần nhất ở đâu vậy ạ?"
            },
            {
                "id": "v_s3_t6_02",
                "stageId": "stage_3",
                "structId": "struct_wh_how_questions_directions_numbers",
                "topic": "travel",
                "level": "A1",
                "term": "restroom",
                "pos": "n",
                "ipa": "/ˈrestruːm/",
                "vi": "nhà vệ sinh (công cộng)",
                "exampleEn": "Excuse me, where's the nearest restroom?",
                "exampleVi": "Xin lỗi, nhà vệ sinh gần nhất ở đâu vậy ạ?"
            },
            {
                "id": "v_s3_t6_03",
                "stageId": "stage_3",
                "structId": "struct_wh_how_questions_directions_numbers",
                "topic": "travel",
                "level": "A2",
                "term": "intersection",
                "pos": "n",
                "ipa": "/ˌɪntərˈsekʃən/",
                "vi": "ngã tư, giao lộ",
                "exampleEn": "Go straight for two blocks and turn left at the intersection.",
                "exampleVi": "Đi thẳng hai dãy nhà rồi rẽ trái ở ngã tư."
            },
            {
                "id": "v_s3_t6_04",
                "stageId": "stage_3",
                "structId": "struct_wh_how_questions_directions_numbers",
                "topic": "travel",
                "level": "A1",
                "term": "turn left",
                "pos": "phr",
                "ipa": "/tɜːrn left/",
                "vi": "rẽ trái",
                "exampleEn": "Go straight for two blocks and turn left at the intersection.",
                "exampleVi": "Đi thẳng hai dãy nhà rồi rẽ trái ở ngã tư."
            },
            {
                "id": "v_s3_t6_05",
                "stageId": "stage_3",
                "structId": "struct_wh_how_questions_directions_numbers",
                "topic": "travel",
                "level": "A2",
                "term": "how far",
                "pos": "phr",
                "ipa": "/haʊ fɑːr/",
                "vi": "bao xa (hỏi khoảng cách)",
                "exampleEn": "How far is it from this hotel to the airport?",
                "exampleVi": "Từ khách sạn này đến sân bay bao xa?"
            },
            {
                "id": "v_s3_t6_06",
                "stageId": "stage_3",
                "structId": "struct_wh_how_questions_directions_numbers",
                "topic": "travel",
                "level": "A2",
                "term": "downtown",
                "pos": "adv",
                "ipa": "/ˌdaʊnˈtaʊn/",
                "vi": "trung tâm thành phố",
                "exampleEn": "How long does it take to get downtown by taxi?",
                "exampleVi": "Đi taxi vào trung tâm thành phố mất bao lâu?"
            },
            {
                "id": "v_s3_t6_07",
                "stageId": "stage_3",
                "structId": "struct_wh_how_questions_directions_numbers",
                "topic": "food_shop",
                "level": "A2",
                "term": "round-trip ticket",
                "pos": "n.phr",
                "ipa": "/ˌraʊndˈtrɪp ˈtɪkɪt/",
                "vi": "vé khứ hồi",
                "exampleEn": "How much is a round-trip ticket to Da Nang?",
                "exampleVi": "Một vé khứ hồi đi Đà Nẵng giá bao nhiêu?"
            },
            {
                "id": "v_s3_t6_08",
                "stageId": "stage_3",
                "structId": "struct_wh_how_questions_directions_numbers",
                "topic": "food_shop",
                "level": "A1",
                "term": "thousand",
                "pos": "num",
                "ipa": "/ˈθaʊznd/",
                "vi": "nghìn (1.000)",
                "exampleEn": "The total is two hundred and fifty thousand dong.",
                "exampleVi": "Tổng cộng là hai trăm năm mươi nghìn đồng."
            },
            {
                "id": "v_s3_t6_09",
                "stageId": "stage_3",
                "structId": "struct_wh_how_questions_directions_numbers",
                "topic": "office",
                "level": "A2",
                "term": "million",
                "pos": "num",
                "ipa": "/ˈmɪljən/",
                "vi": "triệu (1.000.000)",
                "exampleEn": "Our company has over two thousand employees and serves one million customers.",
                "exampleVi": "Công ty mình có hơn hai nghìn nhân viên và phục vụ một triệu khách hàng."
            },
            {
                "id": "v_s3_t6_10",
                "stageId": "stage_3",
                "structId": "struct_wh_how_questions_directions_numbers",
                "topic": "interview",
                "level": "A2",
                "term": "typical",
                "pos": "adj",
                "ipa": "/ˈtɪpɪkl/",
                "vi": "thông thường, điển hình",
                "exampleEn": "How many people are on the team, and how long does a typical project take?",
                "exampleVi": "Có bao nhiêu người trong nhóm và một dự án thông thường mất bao lâu?"
            }
        ]
    });
}