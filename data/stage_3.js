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
                            { en: "cook dinner", vi: "nấu bữa tối" },
                            { en: "right now", vi: "ngay lúc này" }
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
                            { en: "send an email", vi: "gửi một email" },
                            { en: "the client", vi: "khách hàng" }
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
                            { en: "wait for", vi: "đợi ai đó" },
                            { en: "at the coffee shop", vi: "ở quán cà phê" }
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
                            { en: "It's raining", vi: "trời đang mưa" },
                            { en: "heavily / hard", vi: "rất to, nặng hạt" },
                            { en: "outside", vi: "bên ngoài" }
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
                            { en: "have a meeting", vi: "họp" },
                            { en: "in the main room", vi: "trong phòng chính" }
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
                            { en: "I'm not working", vi: "mình không làm việc" },
                            { en: "today", vi: "hôm nay" }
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
                            { en: "isn't listening", vi: "không đang nghe" },
                            { en: "listen to me", vi: "nghe tôi nói" }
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
                            { en: "stay at a hotel", vi: "ở tại khách sạn" },
                            { en: "near the beach", vi: "gần bãi biển" }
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
                            { en: "learn English", vi: "học tiếng Anh" },
                            { en: "for my job", vi: "cho công việc của mình" },
                            { en: "these days", vi: "dạo này" }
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
                            { en: "aren't taking", vi: "không đang nhận" },
                            { en: "new orders", vi: "đơn hàng mới" }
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
                            { en: "wait in line", vi: "xếp hàng" },
                            { en: "check in", vi: "làm thủ tục" },
                            { en: "at the airport", vi: "ở sân bay" }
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
                            { en: "isn't working", vi: "không hoạt động" },
                            { en: "properly", vi: "bình thường, đúng cách" }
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
                            { en: "get better", vi: "tiến bộ, tốt hơn" },
                            { en: "really fast", vi: "rất nhanh" }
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
                            { en: "try to", vi: "cố gắng" },
                            { en: "less sugar", vi: "ít đường hơn" },
                            { en: "this month", vi: "tháng này" }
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
                            { en: "currently", vi: "hiện tại" },
                            { en: "look for", vi: "tìm kiếm" },
                            { en: "a new opportunity", vi: "một cơ hội mới" }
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
                            { en: "What are you doing", vi: "bạn đang làm gì" },
                            { en: "right now", vi: "ngay lúc này" }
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
                            { en: "Are you working", vi: "bạn có đang làm việc không" },
                            { en: "right now", vi: "bây giờ" }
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
                            { en: "Where", vi: "ở đâu / đi đâu" },
                            { en: "are you going", vi: "bạn đang đi" }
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
                            { en: "Is he talking", vi: "anh ấy có đang nói chuyện không" },
                            { en: "on the phone", vi: "trên điện thoại" }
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
                            { en: "What are you drinking?", vi: "bạn đang uống gì?" },
                            { en: "It looks good", vi: "trông ngon đấy" }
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
                            { en: "look for", vi: "tìm kiếm" },
                            { en: "What are you looking for?", vi: "bạn đang tìm gì vậy?" }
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
                            { en: "Why", vi: "tại sao" },
                            { en: "smiling", vi: "đang mỉm cười" }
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
                            { en: "Is it raining", vi: "trời có đang mưa không" },
                            { en: "in Hanoi", vi: "ở Hà Nội" }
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
                            { en: "Who", vi: "ai" },
                            { en: "talk to", vi: "nói chuyện với" }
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
                            { en: "What project", vi: "dự án nào" },
                            { en: "work on", vi: "làm việc trên (dự án)" },
                            { en: "these days", vi: "dạo này" }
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
                            { en: "What book", vi: "cuốn sách nào" },
                            { en: "are you reading", vi: "bạn đang đọc" }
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
                            { en: "Where are you staying", vi: "bạn đang ở đâu" },
                            { en: "on your trip", vi: "trong chuyến đi của bạn" }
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
                            { en: "Are you using", vi: "bạn có đang dùng không" },
                            { en: "this chair", vi: "chiếc ghế này" }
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
                            { en: "Who's leading", vi: "ai phụ trách / dẫn dắt" },
                            { en: "the meeting", vi: "buổi họp" },
                            { en: "this afternoon", vi: "chiều nay" }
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
                            { en: "Are you learning", vi: "bạn có đang học không" },
                            { en: "any new skills", vi: "kỹ năng mới nào" },
                            { en: "at the moment", vi: "hiện tại" }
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
            }
        ]
    });
}