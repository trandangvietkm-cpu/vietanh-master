/**
 * DỮ LIỆU CHẶNG 2: NHỊP SỐNG, ĂN UỐNG & MUA SẮM (data/stage_2.js)
 * - Gồm 6 Trạm ngữ pháp chuẩn A1 (đang triển khai Trạm 1: Hiện tại đơn + / -)
 * - Đăng ký tự động qua window.VA_DATA_REGISTRY.registerStage('stage_2', ...)
 * - Cấu trúc thuần dữ liệu (JSON-safe) sẵn sàng chuyển đổi sang Next.js / Database.
 */

if (window.VA_DATA_REGISTRY && typeof window.VA_DATA_REGISTRY.registerStage === 'function') {
    window.VA_DATA_REGISTRY.registerStage('stage_2', {
        title: 'Chặng 2: Nhịp sống, Ăn uống & Mua sắm',
        structures: [
    {
        "id": "struct_present_simple",
        "number": 7,
        "stageId": "stage_2",
        "stage": "Chặng 2: Nhịp sống, Ăn uống & Mua sắm",
        "orderInStage": 1,
        "level": "A1",
        "topics": [
            "daily",
            "office",
            "food_shop"
        ],
        "title": "Thì Hiện tại đơn (+ / -) — Thói quen & Lịch trình hàng ngày",
        "shortName": "Hiện tại đơn (+ / -)",
        "formula": "(+) S + V(s/es)  |  (-) S + don't / doesn't + V",
        "description": "Diễn tả thói quen lặp lại hàng ngày, lịch trình cố định và sở thích cá nhân ở hiện tại.",
        "tips": [
            "I, You, We, They + động từ nguyên mẫu (phủ định: don't + V).",
            "He, She, It, Danh từ số ít + động từ thêm -s/-es (phủ định: doesn't + V nguyên mẫu, KHÔNG thêm -s/-es nữa).",
            "Động từ tận cùng bằng o, s, ch, sh, x thêm -es (go → goes, watch → watches)."
        ],
        "requiredPatterns": [],
        "situations": [
            {
                "id": "st2_01_01",
                "context": "Tình huống 1/15 • Thói quen buổi sáng",
                "stageTag": "Chặng 2: Nhịp sống",
                "level": "A1",
                "topic": "daily",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Nói về giờ thức dậy hàng ngày với chủ ngữ I.",
                "vi": "Mình thức dậy lúc 6 giờ sáng mỗi ngày.",
                "sampleCasual": "I wake up at 6 AM every day.",
                "sampleFormal": "I wake up at 6:00 AM every morning.",
                "ipa": "/aɪ weɪk ʌp æt sɪks eɪ ɛm ˈɛvri deɪ/",
                "grammarHint": "Chủ ngữ 'I' dùng động từ nguyên mẫu 'wake up'; dùng giới từ 'at' trước giờ cụ thể.",
                "hints": [
                    {
                        "en": "wake up",
                        "vi": "thức dậy",
                        "hintForm": "wake up",
                        "lemma": "wake up",
                        "hintVi": "thức dậy",
                        "lemmaVi": "thức dậy"
                    },
                    {
                        "en": "at 6 AM",
                        "vi": "lúc 6 giờ sáng",
                        "hintForm": "at 6 AM",
                        "lemma": "at 6 AM",
                        "hintVi": "lúc 6 giờ sáng",
                        "lemmaVi": "lúc 6 giờ sáng"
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
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "I get up at 6 AM every day."
                    }
                ],
                "keywords": [
                    "wake",
                    "up",
                    "6",
                    "every",
                    "day"
                ],
                "aiExplanation": {
                    "context_summary": "Câu này dùng để chia sẻ thói quen thức dậy mỗi sáng trong giao tiếp hàng ngày.",
                    "grammar_points": [
                        "Chủ ngữ 'I' đi với động từ nguyên mẫu 'wake up' ở thì Hiện tại đơn.",
                        "Dùng giới từ 'at' trước giờ cụ thể (at 6 AM) và 'every day' (tách 2 từ) ở cuối câu."
                    ],
                    "native_alternatives": [
                        {
                            "en": "I get up at 6 AM every day.",
                            "note_vi": "Nhấn mạnh việc ra khỏi giường, rất phổ biến trong đời sống."
                        },
                        {
                            "en": "I'm up at 6 every morning.",
                            "note_vi": "Cách nói ngắn gọn, thân mật của người bản xứ."
                        }
                    ],
                    "pro_tip": "Phân biệt 'wake up' (tỉnh giấc, mở mắt) và 'get up' (bước ra khỏi giường). Ngoài ra, nhớ tách 'every day' làm 2 từ khi chỉ tần suất mỗi ngày."
                }
            },
            {
                "id": "st2_01_02",
                "context": "Tình huống 2/15 • Đồ uống buổi sáng",
                "stageTag": "Chặng 2: Nhịp sống",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Nói về thói quen uống cà phê vào buổi sáng.",
                "vi": "Mình uống một tách cà phê vào buổi sáng.",
                "sampleCasual": "I drink a cup of coffee in the morning.",
                "sampleFormal": "I have a cup of coffee every morning.",
                "ipa": "/aɪ drɪŋk ə kʌp ʌv ˈkɔːfi ɪn ðə ˈmɔːrnɪŋ/",
                "grammarHint": "Dùng 'in the morning' cho buổi sáng; 'a cup of coffee' là một tách cà phê.",
                "hints": [
                    {
                        "en": "drink",
                        "vi": "uống",
                        "hintForm": "drink",
                        "lemma": "drink",
                        "hintVi": "uống",
                        "lemmaVi": "uống"
                    },
                    {
                        "en": "a cup of coffee",
                        "vi": "một tách cà phê",
                        "hintForm": "a cup of coffee",
                        "lemma": "a cup of coffee",
                        "hintVi": "một tách cà phê",
                        "lemmaVi": "một tách cà phê"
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
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "I have a cup of coffee in the morning."
                    }
                ],
                "keywords": [
                    "drink",
                    "cup",
                    "coffee",
                    "morning"
                ],
                "aiExplanation": {
                    "context_summary": "Dùng để kể về thói quen uống cà phê buổi sáng một cách tự nhiên, gần gũi.",
                    "grammar_points": [
                        "Thì Hiện tại đơn với chủ ngữ 'I' dùng động từ nguyên mẫu 'drink'.",
                        "Dùng 'in the morning' cho buổi sáng; 'a cup of coffee' dùng để đếm lượng cà phê (vì coffee không đếm được)."
                    ],
                    "native_alternatives": [
                        {
                            "en": "I have a cup of coffee every morning.",
                            "note_vi": "Người bản xứ rất hay dùng 'have' thay cho 'drink' khi nói về đồ uống."
                        },
                        {
                            "en": "I start my day with a cup of coffee.",
                            "note_vi": "Diễn đạt tự nhiên hơn: 'Mình bắt đầu ngày mới bằng một tách cà phê'."
                        }
                    ],
                    "pro_tip": "Tránh nói 'I drink a coffee morning'. Luôn có giới từ 'in the' trước 'morning' (in the morning)."
                }
            },
            {
                "id": "st2_01_03",
                "context": "Tình huống 3/15 • Phương tiện đi làm",
                "stageTag": "Chặng 2: Nhịp sống",
                "level": "A1",
                "topic": "office",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Chia động từ tận cùng bằng -o (go → goes) với chủ ngữ He.",
                "vi": "Anh ấy đi làm bằng xe máy.",
                "sampleCasual": "He goes to work by motorbike.",
                "sampleFormal": "He commutes to work by motorbike.",
                "ipa": "/hiː ɡoʊz tuː wɜːrk baɪ ˈmoʊtərbaɪk/",
                "grammarHint": "Chủ ngữ 'He' (ngôi thứ 3 số ít) nên 'go' thêm '-es' thành 'goes'; dùng 'by + phương tiện'.",
                "hints": [
                    {
                        "en": "go to work",
                        "vi": "đi làm",
                        "hintForm": "go to work",
                        "lemma": "go to work",
                        "hintVi": "đi làm",
                        "lemmaVi": "đi làm"
                    },
                    {
                        "en": "by motorbike",
                        "vi": "bằng xe máy",
                        "hintForm": "by motorbike",
                        "lemma": "by motorbike",
                        "hintVi": "bằng xe máy",
                        "lemmaVi": "bằng xe máy"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Cách nói khác",
                        "en": "He rides a motorbike to work."
                    }
                ],
                "keywords": [
                    "he",
                    "goes",
                    "work",
                    "motorbike"
                ],
                "aiExplanation": {
                    "context_summary": "Dùng để nói về phương tiện đi làm hàng ngày của một người nam.",
                    "grammar_points": [
                        "Chủ ngữ ngôi thứ 3 số ít 'He' nên động từ tận cùng bằng '-o' (go) phải thêm '-es' thành 'goes'.",
                        "Cấu trúc chỉ phương tiện: 'by + tên phương tiện' (by motorbike), không dùng mạo từ 'a/the' ở giữa."
                    ],
                    "native_alternatives": [
                        {
                            "en": "He rides a motorbike to work.",
                            "note_vi": "Nhấn mạnh hành động tự lái xe máy đi làm."
                        },
                        {
                            "en": "He commutes to work by motorbike.",
                            "note_vi": "Trang trọng hơn một chút, 'commute' nghĩa là đi lại giữa nhà và chỗ làm."
                        }
                    ],
                    "pro_tip": "Đừng viết 'by a motorbike' hay 'He go to work'. Nhớ thêm '-es' thành 'goes' và bỏ 'a' sau 'by'."
                }
            },
            {
                "id": "st2_01_04",
                "context": "Tình huống 4/15 • Nơi làm việc",
                "stageTag": "Chặng 2: Công việc",
                "level": "A1",
                "topic": "office",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Chia động từ thêm -s (work → works) với chủ ngữ She.",
                "vi": "Cô ấy làm việc ở một công ty nhỏ tại Hà Nội.",
                "sampleCasual": "She works at a small company in Hanoi.",
                "sampleFormal": "She is employed at a small company in Hanoi.",
                "ipa": "/ʃiː wɜːrks æt ə smɔːl ˈkʌmpəni ɪn həˈnɔɪ/",
                "grammarHint": "Chủ ngữ 'She' nên 'work' thêm '-s' thành 'works'; dùng 'at/for a company'.",
                "hints": [
                    {
                        "en": "work at",
                        "vi": "làm việc ở",
                        "hintForm": "work at",
                        "lemma": "work at",
                        "hintVi": "làm việc ở",
                        "lemmaVi": "làm việc ở"
                    },
                    {
                        "en": "a small company",
                        "vi": "một công ty nhỏ",
                        "hintForm": "a small company",
                        "lemma": "a small company",
                        "hintVi": "một công ty nhỏ",
                        "lemmaVi": "một công ty nhỏ"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "She works for a small company in Hanoi."
                    }
                ],
                "keywords": [
                    "she",
                    "works",
                    "small",
                    "company",
                    "hanoi"
                ],
                "aiExplanation": {
                    "context_summary": "Dùng khi giới thiệu nơi làm việc của một người nữ trong giao tiếp hoặc công sở.",
                    "grammar_points": [
                        "Chủ ngữ 'She' (ngôi thứ 3 số ít) nên động từ 'work' phải thêm '-s' thành 'works'.",
                        "Dùng 'at/for a company' (làm việc ở/cho công ty) và giới từ 'in' trước tên thành phố (in Hanoi)."
                    ],
                    "native_alternatives": [
                        {
                            "en": "She works for a small company in Hanoi.",
                            "note_vi": "'work for' nhấn mạnh làm việc cho một tổ chức/doanh nghiệp cụ thể."
                        },
                        {
                            "en": "She has a job at a small company in Hanoi.",
                            "note_vi": "Cách nói khác tự nhiên khi giới thiệu công việc."
                        }
                    ],
                    "pro_tip": "Người Việt hay quên âm /s/ ở cuối 'works' khi nói về 'He/She'. Hãy tập bật nhẹ âm /s/ ngay từ trình độ A1."
                }
            },
            {
                "id": "st2_01_05",
                "context": "Tình huống 5/15 • Bữa tối gia đình",
                "stageTag": "Chặng 2: Nhịp sống",
                "level": "A1",
                "topic": "daily",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Dùng 'have dinner' với chủ ngữ số nhiều We.",
                "vi": "Chúng tôi ăn tối cùng nhau lúc 7 giờ tối.",
                "sampleCasual": "We have dinner together at 7 PM.",
                "sampleFormal": "We eat dinner together at 7:00 PM.",
                "ipa": "/wiː hæv ˈdɪnər təˈɡɛðər æt ˈsɛvən piː ɛm/",
                "grammarHint": "Chủ ngữ 'We' giữ nguyên động từ 'have/eat'; 'together' đứng sau 'dinner'.",
                "hints": [
                    {
                        "en": "have dinner",
                        "vi": "ăn tối",
                        "hintForm": "have dinner",
                        "lemma": "have dinner",
                        "hintVi": "ăn tối",
                        "lemmaVi": "ăn tối"
                    },
                    {
                        "en": "together",
                        "vi": "cùng nhau",
                        "hintForm": "together",
                        "lemma": "together",
                        "hintVi": "cùng nhau",
                        "lemmaVi": "cùng nhau"
                    },
                    {
                        "en": "at 7 PM",
                        "vi": "lúc 7 giờ tối",
                        "hintForm": "at 7 PM",
                        "lemma": "at 7 PM",
                        "hintVi": "lúc 7 giờ tối",
                        "lemmaVi": "lúc 7 giờ tối"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "We eat dinner together at 7 PM."
                    }
                ],
                "keywords": [
                    "we",
                    "have",
                    "dinner",
                    "together",
                    "7"
                ],
                "aiExplanation": {
                    "context_summary": "Diễn tả thói quen sinh hoạt ấm cúng của gia đình hoặc nhóm bạn vào buổi tối.",
                    "grammar_points": [
                        "Chủ ngữ số nhiều 'We' đi với động từ nguyên mẫu 'have'.",
                        "Cụm 'have dinner' (ăn tối) không dùng mạo từ 'the' trước tên bữa ăn; dùng 'at' trước giờ (at 7 PM)."
                    ],
                    "native_alternatives": [
                        {
                            "en": "We eat dinner together at 7 PM.",
                            "note_vi": "Dùng 'eat dinner' mang nghĩa tương đương, rất phổ biến ở Mỹ."
                        },
                        {
                            "en": "We usually have dinner together at seven.",
                            "note_vi": "Cách nói đời thường, có thể bỏ 'PM' khi ngữ cảnh đã rõ là bữa tối."
                        }
                    ],
                    "pro_tip": "Tránh nói 'have a dinner' hay 'have the dinner'. Với bữa ăn hàng ngày, chỉ cần nói 'have breakfast / lunch / dinner'."
                }
            },
            {
                "id": "st2_01_06",
                "context": "Tình huống 6/15 • Giải trí cuối tuần",
                "stageTag": "Chặng 2: Nhịp sống",
                "level": "A1",
                "topic": "daily",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Nói về hoạt động cuối tuần với chủ ngữ They.",
                "vi": "Họ xem phim vào cuối tuần.",
                "sampleCasual": "They watch movies on weekends.",
                "sampleFormal": "They enjoy watching movies on the weekend.",
                "ipa": "/ðeɪ wɑːtʃ ˈmuːviz ɑːn ˈwiːkɛndz/",
                "grammarHint": "Chủ ngữ 'They' dùng 'watch' nguyên mẫu; 'on weekends' (Anh–Mỹ) hoặc 'at the weekend' (Anh–Anh).",
                "hints": [
                    {
                        "en": "watch movies",
                        "vi": "xem phim",
                        "hintForm": "watch movies",
                        "lemma": "watch movies",
                        "hintVi": "xem phim",
                        "lemmaVi": "xem phim"
                    },
                    {
                        "en": "on weekends",
                        "vi": "vào cuối tuần",
                        "hintForm": "on weekends",
                        "lemma": "on weekends",
                        "hintVi": "vào cuối tuần",
                        "lemmaVi": "vào cuối tuần"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Anh–Anh (UK)",
                        "en": "They watch films at the weekend."
                    }
                ],
                "keywords": [
                    "they",
                    "watch",
                    "movies",
                    "weekends"
                ],
                "aiExplanation": {
                    "context_summary": "Dùng để kể về hoạt động giải trí quen thuộc của một nhóm người vào dịp cuối tuần.",
                    "grammar_points": [
                        "Chủ ngữ số nhiều 'They' giữ nguyên động từ 'watch' (không thêm -es).",
                        "Dùng 'on weekends' (Anh-Mỹ) hoặc 'at the weekend' (Anh-Anh) để chỉ thói quen lặp lại mỗi cuối tuần."
                    ],
                    "native_alternatives": [
                        {
                            "en": "They watch films at the weekend.",
                            "note_vi": "Cách nói chuẩn Anh-Anh (UK)."
                        },
                        {
                            "en": "They like to watch movies on weekends.",
                            "note_vi": "Nhấn mạnh sở thích xem phim cuối tuần."
                        }
                    ],
                    "pro_tip": "Không dùng 'in weekends'. Hãy nhớ cụm cố định 'on weekends' (Mỹ) hoặc 'at the weekend' (Anh)."
                }
            },
            {
                "id": "st2_01_07",
                "context": "Tình huống 7/15 • Giờ mở cửa cửa hàng",
                "stageTag": "Chặng 2: Mua sắm",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Dùng Hiện tại đơn cho lịch trình cố định của danh từ số ít (The shop).",
                "vi": "Cửa hàng mở cửa lúc 8 giờ sáng.",
                "sampleCasual": "The shop opens at 8 AM.",
                "sampleFormal": "The store opens at 8:00 AM.",
                "ipa": "/ðə ʃɑːp ˈoʊpənz æt eɪt eɪ ɛm/",
                "grammarHint": "'The shop' là danh từ số ít (tương đương It) nên 'open' thêm '-s' thành 'opens'.",
                "hints": [
                    {
                        "en": "the shop",
                        "vi": "cửa hàng",
                        "hintForm": "the shop",
                        "lemma": "shop",
                        "hintVi": "cửa hàng",
                        "lemmaVi": "cửa hàng"
                    },
                    {
                        "en": "open",
                        "vi": "mở cửa",
                        "hintForm": "open",
                        "lemma": "open",
                        "hintVi": "mở cửa",
                        "lemmaVi": "mở cửa"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "The store opens at 8 AM."
                    }
                ],
                "keywords": [
                    "shop",
                    "opens",
                    "8"
                ],
                "aiExplanation": {
                    "context_summary": "Dùng để thông báo giờ mở cửa cố định của cửa hàng, siêu thị hoặc quán cà phê.",
                    "grammar_points": [
                        "Thì Hiện tại đơn dùng cho lịch trình cố định (giờ mở cửa, giờ tàu chạy).",
                        "'The shop' là danh từ số ít (tương đương 'It') nên động từ 'open' phải thêm '-s' thành 'opens'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "The store opens at 8 AM.",
                            "note_vi": "Người Mỹ thường dùng 'store' nhiều hơn 'shop'."
                        },
                        {
                            "en": "The shop is open from 8 AM.",
                            "note_vi": "Dùng tính từ 'open' để nói cửa hàng mở cửa từ 8 giờ."
                        }
                    ],
                    "pro_tip": "Phân biệt 'The shop opens at 8 AM' (hành động mở cửa lúc 8h) và 'The shop is open' (trạng thái đang mở cửa)."
                }
            },
            {
                "id": "st2_01_08",
                "context": "Tình huống 8/15 • Thói quen học tập",
                "stageTag": "Chặng 2: Nhịp sống",
                "level": "A1",
                "topic": "daily",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Nói về thời lượng học tiếng Anh mỗi tối.",
                "vi": "Mình học tiếng Anh 30 phút mỗi tối.",
                "sampleCasual": "I study English for 30 minutes every night.",
                "sampleFormal": "I practice English for thirty minutes each evening.",
                "ipa": "/aɪ ˈstʌdi ˈɪŋɡlɪʃ fɔːr ˈθɜːrti ˈmɪnɪts ˈɛvri naɪt/",
                "grammarHint": "Dùng 'for + khoảng thời gian' (for 30 minutes) để chỉ thời lượng.",
                "hints": [
                    {
                        "en": "study English",
                        "vi": "học tiếng Anh",
                        "hintForm": "study English",
                        "lemma": "study English",
                        "hintVi": "học tiếng Anh",
                        "lemmaVi": "học tiếng Anh"
                    },
                    {
                        "en": "for 30 minutes",
                        "vi": "trong 30 phút",
                        "hintForm": "for 30 minutes",
                        "lemma": "for 30 minutes",
                        "hintVi": "trong 30 phút",
                        "lemmaVi": "trong 30 phút"
                    },
                    {
                        "en": "every night",
                        "vi": "mỗi tối",
                        "hintForm": "every night",
                        "lemma": "every night",
                        "hintVi": "mỗi tối",
                        "lemmaVi": "mỗi tối"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "I learn English for 30 minutes every evening."
                    }
                ],
                "keywords": [
                    "study",
                    "english",
                    "30",
                    "minutes",
                    "night"
                ],
                "aiExplanation": {
                    "context_summary": "Dùng để chia sẻ thói quen tự học tiếng Anh đều đặn mỗi ngày.",
                    "grammar_points": [
                        "Chủ ngữ 'I' dùng động từ nguyên mẫu 'study'.",
                        "Dùng 'for + khoảng thời gian' (for 30 minutes) để diễn tả thời lượng kéo dài của hành động."
                    ],
                    "native_alternatives": [
                        {
                            "en": "I practice English for 30 minutes every evening.",
                            "note_vi": "'practice' nhấn mạnh việc thực hành, luyện tập."
                        },
                        {
                            "en": "I spend 30 minutes studying English every night.",
                            "note_vi": "Cách nói tự nhiên hơn ở trình độ cao hơn một chút."
                        }
                    ],
                    "pro_tip": "Đừng dịch sát từng chữ thành 'I study English 30 minutes' thiếu 'for' (dù văn nói đôi khi lược bỏ, nhưng dùng 'for 30 minutes' luôn chuẩn ngữ pháp hơn)."
                }
            },
            {
                "id": "st2_01_09",
                "context": "Tình huống 9/15 • Khẩu vị ăn uống (Phủ định)",
                "stageTag": "Chặng 2: Ăn uống",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "negative",
                "explanation": "Câu phủ định Hiện tại đơn với I + don't + V.",
                "vi": "Mình không ăn đồ cay.",
                "sampleCasual": "I don't eat spicy food.",
                "sampleFormal": "I do not eat spicy food.",
                "ipa": "/aɪ doʊnt iːt ˈspaɪsi fuːd/",
                "grammarHint": "Phủ định của động từ thường với 'I' dùng 'don't + V nguyên mẫu' (không dùng 'I am not eat').",
                "hints": [
                    {
                        "en": "don't eat",
                        "vi": "không ăn",
                        "hintForm": "don't eat",
                        "lemma": "don't eat",
                        "hintVi": "không ăn",
                        "lemmaVi": "không ăn"
                    },
                    {
                        "en": "spicy food",
                        "vi": "đồ ăn cay",
                        "hintForm": "spicy food",
                        "lemma": "spicy food",
                        "hintVi": "đồ ăn cay",
                        "lemmaVi": "đồ ăn cay"
                    }
                ],
                "alternatives": [],
                "keywords": [
                    "don't",
                    "eat",
                    "spicy",
                    "food"
                ],
                "aiExplanation": {
                    "context_summary": "Câu cực kỳ hữu ích khi đi ăn nhà hàng hoặc trò chuyện về khẩu vị cá nhân.",
                    "grammar_points": [
                        "Câu phủ định thì Hiện tại đơn với động từ thường và chủ ngữ 'I' dùng 'don't + V nguyên mẫu'.",
                        "Tính từ 'spicy' đứng trước danh từ 'food' để tạo cụm danh từ 'spicy food'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "I can't eat spicy food.",
                            "note_vi": "Nghĩa là 'Mình không ăn được đồ cay' (nhấn mạnh khả năng chịu cay)."
                        },
                        {
                            "en": "I'm not a fan of spicy food.",
                            "note_vi": "Cách nói lịch sự, tự nhiên của người bản xứ."
                        }
                    ],
                    "pro_tip": "Lỗi kinh điển của người mới học là viết 'I am not eat spicy food'. Khi đã có động từ thường 'eat', bắt buộc mượn trợ động từ 'don't'."
                }
            },
            {
                "id": "st2_01_10",
                "context": "Tình huống 10/15 • Thói quen buổi sáng (Phủ định)",
                "stageTag": "Chặng 2: Nhịp sống",
                "level": "A1",
                "topic": "daily",
                "tense": "present",
                "form": "negative",
                "explanation": "Câu phủ định với chủ ngữ số nhiều We + don't.",
                "vi": "Chúng tôi không xem tivi vào buổi sáng.",
                "sampleCasual": "We don't watch TV in the morning.",
                "sampleFormal": "We do not watch television in the morning.",
                "ipa": "/wiː doʊnt wɑːtʃ ˌtiːˈviː ɪn ðə ˈmɔːrnɪŋ/",
                "grammarHint": "Dùng 'We don't watch TV' và cụm chỉ buổi 'in the morning'.",
                "hints": [
                    {
                        "en": "don't watch TV",
                        "vi": "không xem tivi",
                        "hintForm": "don't watch TV",
                        "lemma": "don't watch TV",
                        "hintVi": "không xem tivi",
                        "lemmaVi": "không xem tivi"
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
                "alternatives": [],
                "keywords": [
                    "we",
                    "don't",
                    "watch",
                    "tv",
                    "morning"
                ],
                "aiExplanation": {
                    "context_summary": "Dùng để nói về thói quen sinh hoạt không làm gì đó của gia đình vào buổi sáng.",
                    "grammar_points": [
                        "Chủ ngữ số nhiều 'We' dùng 'don't + V nguyên mẫu' (don't watch).",
                        "Cụm từ cố định 'watch TV' không có 'the' ở giữa (không nói 'watch the TV' khi nói thói quen chung)."
                    ],
                    "native_alternatives": [
                        {
                            "en": "We never watch TV in the morning.",
                            "note_vi": "Nhấn mạnh hơn: 'Chúng tôi không bao giờ xem tivi buổi sáng'."
                        },
                        {
                            "en": "We don't turn on the TV in the morning.",
                            "note_vi": "Tự nhiên trong đời sống: 'Chúng tôi không bật tivi vào buổi sáng'."
                        }
                    ],
                    "pro_tip": "Nhớ không dùng 'the' trong 'watch TV', nhưng lại bắt buộc có 'the' trong 'in the morning'."
                }
            },
            {
                "id": "st2_01_11",
                "context": "Tình huống 11/15 • Sở thích đồ uống (Phủ định)",
                "stageTag": "Chặng 2: Ăn uống",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "negative",
                "explanation": "Câu phủ định ngôi thứ 3 số ít với He + doesn't + V nguyên mẫu.",
                "vi": "Anh ấy không uống trà.",
                "sampleCasual": "He doesn't drink tea.",
                "sampleFormal": "He does not drink tea.",
                "ipa": "/hiː ˈdʌzənt drɪŋk tiː/",
                "grammarHint": "Sau 'doesn't', động từ 'drink' phải giữ nguyên mẫu (KHÔNG viết 'doesn't drinks').",
                "hints": [
                    {
                        "en": "doesn't drink",
                        "vi": "không uống",
                        "hintForm": "doesn't drink",
                        "lemma": "doesn't drink",
                        "hintVi": "không uống",
                        "lemmaVi": "không uống"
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
                "alternatives": [],
                "keywords": [
                    "he",
                    "doesn't",
                    "drink",
                    "tea"
                ],
                "aiExplanation": {
                    "context_summary": "Câu ngắn gọn dùng để nói về sở thích đồ uống của một người nam.",
                    "grammar_points": [
                        "Chủ ngữ ngôi thứ 3 số ít 'He' dùng trợ động từ phủ định 'doesn't'.",
                        "Quy tắc vàng: Sau 'doesn't', động từ chính 'drink' phải trả về NGUYÊN MẪU (không thêm '-s')."
                    ],
                    "native_alternatives": [
                        {
                            "en": "He isn't a tea drinker.",
                            "note_vi": "Cách nói rất tự nhiên của người bản xứ ('Anh ấy không phải người uống trà')."
                        },
                        {
                            "en": "He doesn't like tea.",
                            "note_vi": "Nhấn mạnh việc anh ấy không thích trà."
                        }
                    ],
                    "pro_tip": "Tuyệt đối tránh viết 'He doesn't drinks tea'. Đuôi '-s' đã được 'doesn't' gánh hộ rồi nên động từ phía sau phải để nguyên mẫu."
                }
            },
            {
                "id": "st2_01_12",
                "context": "Tình huống 12/15 • Lịch làm việc cuối tuần (Phủ định)",
                "stageTag": "Chặng 2: Công việc",
                "level": "A1",
                "topic": "office",
                "tense": "present",
                "form": "negative",
                "explanation": "Câu phủ định với She + doesn't + V và giới từ 'on' trước thứ.",
                "vi": "Cô ấy không làm việc vào Chủ nhật.",
                "sampleCasual": "She doesn't work on Sundays.",
                "sampleFormal": "She does not work on Sundays.",
                "ipa": "/ʃiː ˈdʌzənt wɜːrk ɑːn ˈsʌndeɪz/",
                "grammarHint": "Dùng 'doesn't work' (không thêm -s vào work) và giới từ 'on' trước các thứ trong tuần.",
                "hints": [
                    {
                        "en": "doesn't work",
                        "vi": "không làm việc",
                        "hintForm": "doesn't work",
                        "lemma": "doesn't work",
                        "hintVi": "không làm việc",
                        "lemmaVi": "không làm việc"
                    },
                    {
                        "en": "on Sundays",
                        "vi": "vào các ngày Chủ nhật",
                        "hintForm": "on Sundays",
                        "lemma": "on Sundays",
                        "hintVi": "vào các ngày Chủ nhật",
                        "lemmaVi": "vào các ngày Chủ nhật"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "She doesn't work on Sunday."
                    }
                ],
                "keywords": [
                    "she",
                    "doesn't",
                    "work",
                    "sundays"
                ],
                "aiExplanation": {
                    "context_summary": "Dùng để nói về lịch nghỉ cố định hàng tuần của ai đó.",
                    "grammar_points": [
                        "Chủ ngữ 'She' dùng 'doesn't + work' (nguyên mẫu).",
                        "Dùng giới từ 'on' trước các thứ trong tuần; thêm '-s' vào 'Sundays' để chỉ tất cả các ngày Chủ nhật nói chung."
                    ],
                    "native_alternatives": [
                        {
                            "en": "She has Sundays off.",
                            "note_vi": "Cách nói cực kỳ tự nhiên trong công sở ('Cô ấy được nghỉ các ngày Chủ nhật')."
                        },
                        {
                            "en": "She doesn't work on Sunday.",
                            "note_vi": "Dùng số ít 'on Sunday' cũng rất phổ biến."
                        }
                    ],
                    "pro_tip": "Luôn dùng giới từ 'on' trước thứ trong tuần (on Monday, on Sundays), không dùng 'in' hay 'at'."
                }
            },
            {
                "id": "st2_01_13",
                "context": "Tình huống 13/15 • Nơi sinh sống (Phủ định)",
                "stageTag": "Chặng 2: Nhịp sống",
                "level": "A1",
                "topic": "daily",
                "tense": "present",
                "form": "negative",
                "explanation": "Câu phủ định với They + don't live.",
                "vi": "Họ không sống gần trung tâm thành phố.",
                "sampleCasual": "They don't live near the city center.",
                "sampleFormal": "They do not live near the city center.",
                "ipa": "/ðeɪ doʊnt lɪv nɪr ðə ˈsɪti ˈsɛntər/",
                "grammarHint": "Dùng 'They don't live' và cụm 'near the city center' (không có 'to' sau 'near').",
                "hints": [
                    {
                        "en": "don't live",
                        "vi": "không sống",
                        "hintForm": "don't live",
                        "lemma": "don't live",
                        "hintVi": "không sống",
                        "lemmaVi": "không sống"
                    },
                    {
                        "en": "near the city center",
                        "vi": "gần trung tâm thành phố",
                        "hintForm": "near the city center",
                        "lemma": "near the city center",
                        "hintVi": "gần trung tâm thành phố",
                        "lemmaVi": "gần trung tâm thành phố"
                    }
                ],
                "alternatives": [],
                "keywords": [
                    "they",
                    "don't",
                    "live",
                    "near",
                    "city",
                    "center"
                ],
                "aiExplanation": {
                    "context_summary": "Dùng khi mô tả vị trí nhà ở của một gia đình hoặc nhóm bạn.",
                    "grammar_points": [
                        "Chủ ngữ số nhiều 'They' dùng 'don't + live'.",
                        "'near' là giới từ trực tiếp đi với địa điểm ('near the city center'), không cần thêm 'to'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "They live far from the city center.",
                            "note_vi": "Cách nói khẳng định tương đương ('Họ sống xa trung tâm thành phố')."
                        },
                        {
                            "en": "They don't live downtown.",
                            "note_vi": "Người Mỹ rất hay dùng 'downtown' thay cho 'the city center'."
                        }
                    ],
                    "pro_tip": "Người Việt hay bị nhầm giữa 'near' (không có 'to') và 'close to' (có 'to'). Hãy nhớ: 'near the city center' hoặc 'close to the city center'."
                }
            },
            {
                "id": "st2_01_14",
                "context": "Tình huống 14/15 • Giờ đi ngủ (Phủ định)",
                "stageTag": "Chặng 2: Nhịp sống",
                "level": "A1",
                "topic": "daily",
                "tense": "present",
                "form": "negative",
                "explanation": "Nói về thói quen đi ngủ vào các ngày trong tuần.",
                "vi": "Mình không đi ngủ muộn vào các ngày trong tuần.",
                "sampleCasual": "I don't go to bed late on weekdays.",
                "sampleFormal": "I do not stay up late on weekdays.",
                "ipa": "/aɪ doʊnt ɡoʊ tuː bɛd leɪt ɑːn ˈwiːkdeɪz/",
                "grammarHint": "Cụm 'go to bed late' (đi ngủ muộn) và 'on weekdays' (vào các ngày trong tuần, thứ 2–6).",
                "hints": [
                    {
                        "en": "go to bed late",
                        "vi": "đi ngủ muộn",
                        "hintForm": "go to bed late",
                        "lemma": "go to bed late",
                        "hintVi": "đi ngủ muộn",
                        "lemmaVi": "đi ngủ muộn"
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
                "alternatives": [],
                "keywords": [
                    "don't",
                    "go",
                    "bed",
                    "late",
                    "weekdays"
                ],
                "aiExplanation": {
                    "context_summary": "Chia sẻ thói quen sinh hoạt lành mạnh vào các ngày đi làm trong tuần.",
                    "grammar_points": [
                        "Phủ định với 'I' dùng 'don't + go to bed late'.",
                        "'on weekdays' chỉ các ngày làm việc từ thứ Hai đến thứ Sáu (trái ngược với 'on weekends')."
                    ],
                    "native_alternatives": [
                        {
                            "en": "I don't stay up late on weekdays.",
                            "note_vi": "'stay up late' (thức khuya) rất tự nhiên và thông dụng."
                        },
                        {
                            "en": "I usually go to bed early during the week.",
                            "note_vi": "'during the week' là cách nói khác rất hay của 'on weekdays'."
                        }
                    ],
                    "pro_tip": "Không dùng mạo từ 'the' trong cụm 'go to bed' (để chỉ việc đi ngủ)."
                }
            },
            {
                "id": "st2_01_15",
                "context": "Tình huống 15/15 • Thói quen trước khi ngủ",
                "stageTag": "Chặng 2: Nhịp sống",
                "level": "A1",
                "topic": "daily",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Tổng hợp chia động từ thêm -s với She (reads).",
                "vi": "Cô ấy đọc sách trước khi đi ngủ.",
                "sampleCasual": "She reads books before bed.",
                "sampleFormal": "She reads a book before going to sleep.",
                "ipa": "/ʃiː riːdz bʊks bɪˈfɔːr bɛd/",
                "grammarHint": "Chủ ngữ 'She' nên 'read' thêm '-s' thành 'reads'; cụm ngắn gọn 'before bed' rất tự nhiên.",
                "hints": [
                    {
                        "en": "read books",
                        "vi": "đọc sách",
                        "hintForm": "read books",
                        "lemma": "read books",
                        "hintVi": "đọc sách",
                        "lemmaVi": "đọc sách"
                    },
                    {
                        "en": "before bed",
                        "vi": "trước khi đi ngủ",
                        "hintForm": "before bed",
                        "lemma": "before bed",
                        "hintVi": "trước khi đi ngủ",
                        "lemmaVi": "trước khi đi ngủ"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "She reads a book before bed."
                    }
                ],
                "keywords": [
                    "she",
                    "reads",
                    "books",
                    "before",
                    "bed"
                ],
                "aiExplanation": {
                    "context_summary": "Diễn tả một thói quen thư giãn buổi tối trước khi đi ngủ.",
                    "grammar_points": [
                        "Chủ ngữ 'She' nên động từ 'read' thêm '-s' thành 'reads'.",
                        "Cụm ngắn gọn 'before bed' rất phổ biến trong tiếng Anh giao tiếp thay cho 'before going to bed'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "She reads a book before going to sleep.",
                            "note_vi": "Đầy đủ và rõ nghĩa hơn một chút."
                        },
                        {
                            "en": "She likes to read before bed.",
                            "note_vi": "Nhấn mạnh sở thích đọc sách trước khi ngủ."
                        }
                    ],
                    "pro_tip": "Chú ý phát âm 'reads' ở hiện tại là /riːdz/ (vần 'i' dài), khác với quá khứ 'read' đọc là /rɛd/."
                }
            }
        ]
    },
    {
        "id": "struct_present_simple_q",
        "number": 8,
        "stageId": "stage_2",
        "stage": "Chặng 2: Nhịp sống, Ăn uống & Mua sắm",
        "orderInStage": 2,
        "level": "A1",
        "topics": [
            "daily",
            "office",
            "food_shop"
        ],
        "title": "Câu hỏi Hiện tại đơn & Trạng từ tần suất",
        "shortName": "Câu hỏi HTĐ & Tần suất",
        "formula": "(?) Do / Does + S + V?  |  S + always / usually / often / sometimes / never + V",
        "description": "Đặt câu hỏi về thói quen, sở thích, lịch trình hàng ngày và diễn tả mức độ thường xuyên của hành động.",
        "tips": [
            "Câu hỏi Yes/No: Dùng 'Do' với I/You/We/They và 'Does' với He/She/It + động từ NGUYÊN MẪU (không thêm -s/-es).",
            "Câu hỏi có từ để hỏi (What, Where, When, What time, How often): Từ để hỏi + do/does + S + V?",
            "Trạng từ tần suất (always, usually, often, sometimes, never) đứng TRƯỚC động từ thường và SAU động từ To be."
        ],
        "requiredPatterns": [],
        "situations": [
            {
                "id": "st2_02_01",
                "context": "Tình huống 1/15 • Hỏi sở thích đồ uống (Yes/No)",
                "stageTag": "Chặng 2: Ăn uống",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "question",
                "explanation": "Đặt câu hỏi Yes/No với 'Do you + V?'.",
                "vi": "Bạn có thích cà phê không?",
                "sampleCasual": "Do you like coffee?",
                "sampleFormal": "Do you enjoy drinking coffee?",
                "ipa": "/duː juː laɪk ˈkɔːfi/",
                "grammarHint": "Đảo trợ động từ 'Do' lên đầu câu trước 'you', giữ nguyên động từ 'like'.",
                "hints": [
                    {
                        "en": "Do you like...",
                        "vi": "Bạn có thích...",
                        "hintForm": "Do you like...",
                        "lemma": "do you like",
                        "hintVi": "Bạn có thích...",
                        "lemmaVi": "Bạn có thích..."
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
                "alternatives": [],
                "keywords": [
                    "do",
                    "you",
                    "like",
                    "coffee"
                ],
                "aiExplanation": {
                    "context_summary": "Câu hỏi giao tiếp cực kỳ phổ biến khi mời đồ uống hoặc làm quen.",
                    "grammar_points": [
                        "Câu hỏi Yes/No với động từ thường ở Hiện tại đơn: 'Do + you + V nguyên mẫu?'.",
                        "'coffee' là danh từ không đếm được nói chung nên không dùng 'a/the'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "Are you a coffee person?",
                            "note_vi": "Cách hỏi rất tự nhiên, thân mật của người bản xứ."
                        },
                        {
                            "en": "Would you like some coffee?",
                            "note_vi": "Dùng khi muốn mời ai đó uống cà phê ngay lúc đó."
                        }
                    ],
                    "pro_tip": "Tránh hỏi 'You like coffee?' thiếu trợ động từ 'Do' trong văn phong chuẩn. Luôn bắt đầu bằng 'Do you...'."
                }
            },
            {
                "id": "st2_02_02",
                "context": "Tình huống 2/15 • Hỏi nơi ở (Yes/No)",
                "stageTag": "Chặng 2: Nhịp sống",
                "level": "A1",
                "topic": "daily",
                "tense": "present",
                "form": "question",
                "explanation": "Hỏi xem ai đó có sống gần đây không.",
                "vi": "Bạn có sống gần đây không?",
                "sampleCasual": "Do you live near here?",
                "sampleFormal": "Do you live around this area?",
                "ipa": "/duː juː lɪv nɪr hɪr/",
                "grammarHint": "Dùng 'Do you live' + 'near here' (không thêm 'to' sau 'near').",
                "hints": [
                    {
                        "en": "live",
                        "vi": "sống",
                        "hintForm": "live",
                        "lemma": "live",
                        "hintVi": "sống",
                        "lemmaVi": "sống"
                    },
                    {
                        "en": "near here",
                        "vi": "gần đây",
                        "hintForm": "near here",
                        "lemma": "near here",
                        "hintVi": "gần đây",
                        "lemmaVi": "gần đây"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "Do you live around here?"
                    }
                ],
                "keywords": [
                    "do",
                    "you",
                    "live",
                    "near",
                    "here"
                ],
                "aiExplanation": {
                    "context_summary": "Câu hỏi xã giao thân thiện khi mới gặp ai đó ở quán cà phê, phòng gym hoặc khu dân cư.",
                    "grammar_points": [
                        "Cấu trúc câu hỏi Yes/No: 'Do + you + live...?'.",
                        "Cụm 'near here' (gần đây) không có giới từ 'to' ở giữa."
                    ],
                    "native_alternatives": [
                        {
                            "en": "Do you live around here?",
                            "note_vi": "Cách nói cực kỳ tự nhiên của người bản xứ ('Bạn sống quanh đây à?')."
                        },
                        {
                            "en": "Are you from around here?",
                            "note_vi": "Hỏi xem đối phương có phải người khu vực này không."
                        }
                    ],
                    "pro_tip": "Nhớ phát âm 'live' là /lɪv/ (âm 'i' ngắn), tránh nhầm với 'leave' /liːv/ (rời đi)."
                }
            },
            {
                "id": "st2_02_03",
                "context": "Tình huống 3/15 • Hỏi lịch làm việc ngôi thứ 3 (Does)",
                "stageTag": "Chặng 2: Công việc",
                "level": "A1",
                "topic": "office",
                "tense": "present",
                "form": "question",
                "explanation": "Đặt câu hỏi Yes/No với 'Does he + V nguyên mẫu?'.",
                "vi": "Anh ấy có làm việc vào thứ Bảy không?",
                "sampleCasual": "Does he work on Saturdays?",
                "sampleFormal": "Does he work on Saturday?",
                "ipa": "/dʌz hiː wɜːrk ɑːn ˈsætərdeɪz/",
                "grammarHint": "Đã mượn 'Does' ở đầu câu nên động từ 'work' giữ nguyên mẫu (KHÔNG viết 'Does he works').",
                "hints": [
                    {
                        "en": "Does he work",
                        "vi": "Anh ấy có làm việc",
                        "hintForm": "Does he work",
                        "lemma": "does he work",
                        "hintVi": "Anh ấy có làm việc",
                        "lemmaVi": "Anh ấy có làm việc"
                    },
                    {
                        "en": "on Saturdays",
                        "vi": "vào các ngày thứ Bảy",
                        "hintForm": "on Saturdays",
                        "lemma": "on Saturdays",
                        "hintVi": "vào các ngày thứ Bảy",
                        "lemmaVi": "vào các ngày thứ Bảy"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "Does he work on Saturday?"
                    }
                ],
                "keywords": [
                    "does",
                    "he",
                    "work",
                    "saturdays"
                ],
                "aiExplanation": {
                    "context_summary": "Dùng để hỏi về lịch làm việc cuối tuần của một người nam.",
                    "grammar_points": [
                        "Chủ ngữ ngôi thứ 3 số ít 'he' bắt buộc mượn trợ động từ 'Does' ở đầu câu hỏi.",
                        "Động từ chính 'work' giữ nguyên mẫu (KHÔNG thêm '-s' vì đã có 'Does')."
                    ],
                    "native_alternatives": [
                        {
                            "en": "Does he work on Saturday?",
                            "note_vi": "Dùng số ít khi hỏi về thứ Bảy nói chung hoặc thứ Bảy tuần này."
                        },
                        {
                            "en": "Does he have to work on Saturdays?",
                            "note_vi": "Hỏi xem anh ấy có phải đi làm vào thứ Bảy không."
                        }
                    ],
                    "pro_tip": "Kiểm tra lại câu hỏi ngôi thứ 3: đã có 'Does' ở đầu thì tuyệt đối không thêm '-s' vào động từ phía sau."
                }
            },
            {
                "id": "st2_02_04",
                "context": "Tình huống 4/15 • Hỏi khả năng ngôn ngữ (Does)",
                "stageTag": "Chặng 2: Công việc",
                "level": "A1",
                "topic": "office",
                "tense": "present",
                "form": "question",
                "explanation": "Đặt câu hỏi với 'Does she speak...?'.",
                "vi": "Cô ấy có nói tiếng Anh không?",
                "sampleCasual": "Does she speak English?",
                "sampleFormal": "Does she speak English well?",
                "ipa": "/dʌz ʃiː spiːk ˈɪŋɡlɪʃ/",
                "grammarHint": "Chủ ngữ 'she' đi với trợ động từ 'Does' và động từ nguyên mẫu 'speak'.",
                "hints": [
                    {
                        "en": "speak English",
                        "vi": "nói tiếng Anh",
                        "hintForm": "speak English",
                        "lemma": "speak English",
                        "hintVi": "nói tiếng Anh",
                        "lemmaVi": "nói tiếng Anh"
                    }
                ],
                "alternatives": [],
                "keywords": [
                    "does",
                    "she",
                    "speak",
                    "english"
                ],
                "aiExplanation": {
                    "context_summary": "Câu hỏi thông dụng trong công việc hoặc giao tiếp để hỏi khả năng nói một ngôn ngữ.",
                    "grammar_points": [
                        "Câu hỏi Yes/No với chủ ngữ 'she': 'Does + she + speak (nguyên mẫu)?'.",
                        "Tên ngôn ngữ (English) luôn viết hoa chữ cái đầu và không có 'the' phía trước."
                    ],
                    "native_alternatives": [
                        {
                            "en": "Can she speak English?",
                            "note_vi": "Nhấn mạnh vào khả năng nói tiếng Anh của cô ấy."
                        },
                        {
                            "en": "Does she speak English well?",
                            "note_vi": "Hỏi xem cô ấy có nói tiếng Anh tốt không."
                        }
                    ],
                    "pro_tip": "Dùng động từ 'speak' cho ngôn ngữ (speak English), không dùng 'talk English' hay 'say English'."
                }
            },
            {
                "id": "st2_02_05",
                "context": "Tình huống 5/15 • Hỏi giờ giấc (What time)",
                "stageTag": "Chặng 2: Nhịp sống",
                "level": "A1",
                "topic": "daily",
                "tense": "present",
                "form": "question",
                "explanation": "Dùng 'What time do you + V?' để hỏi giờ sinh hoạt.",
                "vi": "Bạn thường thức dậy lúc mấy giờ?",
                "sampleCasual": "What time do you usually wake up?",
                "sampleFormal": "What time do you usually get up in the morning?",
                "ipa": "/wʌt taɪm duː juː ˈjuːʒuəli weɪk ʌp/",
                "grammarHint": "Cấu trúc: 'What time + do you + usually + V?'. Trạng từ 'usually' đứng ngay trước 'wake up'.",
                "hints": [
                    {
                        "en": "What time",
                        "vi": "Mấy giờ",
                        "hintForm": "What time",
                        "lemma": "what time",
                        "hintVi": "Mấy giờ",
                        "lemmaVi": "Mấy giờ"
                    },
                    {
                        "en": "usually",
                        "vi": "thường",
                        "hintForm": "usually",
                        "lemma": "usually",
                        "hintVi": "thường",
                        "lemmaVi": "thường"
                    },
                    {
                        "en": "wake up",
                        "vi": "thức dậy",
                        "hintForm": "wake up",
                        "lemma": "wake up",
                        "hintVi": "thức dậy",
                        "lemmaVi": "thức dậy"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "What time do you usually get up?"
                    }
                ],
                "keywords": [
                    "what",
                    "time",
                    "do",
                    "you",
                    "usually",
                    "wake",
                    "up"
                ],
                "aiExplanation": {
                    "context_summary": "Câu hỏi quen thuộc khi trò chuyện về nhịp sống và giờ giấc sinh hoạt hàng ngày.",
                    "grammar_points": [
                        "Cấu trúc hỏi giờ: 'What time + do + you + usually + V nguyên mẫu?'.",
                        "Trạng từ tần suất 'usually' đứng ngay trước động từ thường 'wake up'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "What time do you usually get up?",
                            "note_vi": "Tương đương nghĩa, rất phổ biến trong hội thoại."
                        },
                        {
                            "en": "When do you usually wake up?",
                            "note_vi": "Dùng 'When' cũng đúng, nhưng 'What time' hỏi chính xác giờ hơn."
                        }
                    ],
                    "pro_tip": "Tránh hỏi 'What time you usually wake up?' (thiếu trợ động từ 'do'). Trong tiếng Anh, câu hỏi Wh- với động từ thường luôn cần 'do/does'."
                }
            },
            {
                "id": "st2_02_06",
                "context": "Tình huống 6/15 • Hỏi nơi làm việc (Where)",
                "stageTag": "Chặng 2: Công việc",
                "level": "A1",
                "topic": "office",
                "tense": "present",
                "form": "question",
                "explanation": "Dùng 'Where do you work?' để hỏi công ty/nơi làm việc.",
                "vi": "Bạn làm việc ở đâu?",
                "sampleCasual": "Where do you work?",
                "sampleFormal": "Where are you currently working?",
                "ipa": "/wɛr duː juː wɜːrk/",
                "grammarHint": "Câu hỏi Wh- cơ bản: 'Where + do + you + work?'.",
                "hints": [
                    {
                        "en": "Where",
                        "vi": "Ở đâu",
                        "hintForm": "Where",
                        "lemma": "where",
                        "hintVi": "Ở đâu",
                        "lemmaVi": "Ở đâu"
                    },
                    {
                        "en": "work",
                        "vi": "làm việc",
                        "hintForm": "work",
                        "lemma": "work",
                        "hintVi": "làm việc",
                        "lemmaVi": "làm việc"
                    }
                ],
                "alternatives": [],
                "keywords": [
                    "where",
                    "do",
                    "you",
                    "work"
                ],
                "aiExplanation": {
                    "context_summary": "Câu hỏi cơ bản nhất khi làm quen và hỏi thăm về công việc của đối phương.",
                    "grammar_points": [
                        "Cấu trúc câu hỏi Wh- ở Hiện tại đơn: 'Where + do + you + work?'.",
                        "Dùng Hiện tại đơn vì hỏi về công việc ổn định, lâu dài."
                    ],
                    "native_alternatives": [
                        {
                            "en": "Where are you working these days?",
                            "note_vi": "Thân mật, hỏi xem dạo này bạn đang làm ở đâu."
                        },
                        {
                            "en": "What company do you work for?",
                            "note_vi": "Hỏi cụ thể hơn về tên công ty đối phương đang làm."
                        }
                    ],
                    "pro_tip": "Khi trả lời câu này, dùng 'I work at [tên công ty]' hoặc 'I work in [ngành nghề/địa điểm]'."
                }
            },
            {
                "id": "st2_02_07",
                "context": "Tình huống 7/15 • Hỏi hoạt động cuối tuần (What)",
                "stageTag": "Chặng 2: Nhịp sống",
                "level": "A1",
                "topic": "daily",
                "tense": "present",
                "form": "question",
                "explanation": "Phân biệt trợ động từ 'do' và động từ chính 'do' (làm).",
                "vi": "Bạn thường làm gì vào cuối tuần?",
                "sampleCasual": "What do you usually do on weekends?",
                "sampleFormal": "What do you normally do on the weekend?",
                "ipa": "/wʌt duː juː ˈjuːʒuəli duː ɑːn ˈwiːkɛndz/",
                "grammarHint": "'do' thứ nhất là trợ động từ hỏi, 'do' thứ hai là động từ chính mang nghĩa 'làm'.",
                "hints": [
                    {
                        "en": "What do you usually do",
                        "vi": "Bạn thường làm gì",
                        "hintForm": "What do you usually do",
                        "lemma": "what do you usually do",
                        "hintVi": "Bạn thường làm gì",
                        "lemmaVi": "Bạn thường làm gì"
                    },
                    {
                        "en": "on weekends",
                        "vi": "vào cuối tuần",
                        "hintForm": "on weekends",
                        "lemma": "on weekends",
                        "hintVi": "vào cuối tuần",
                        "lemmaVi": "vào cuối tuần"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Anh–Anh (UK)",
                        "en": "What do you usually do at the weekend?"
                    }
                ],
                "keywords": [
                    "what",
                    "do",
                    "you",
                    "usually",
                    "weekends"
                ],
                "aiExplanation": {
                    "context_summary": "Câu hỏi mở rất hay dùng để bắt chuyện với đồng nghiệp hoặc bạn bè mới.",
                    "grammar_points": [
                        "Trong 'What do you usually do...', từ 'do' thứ nhất là trợ động từ hỏi, từ 'do' thứ hai là động từ chính mang nghĩa 'làm'.",
                        "Trạng từ 'usually' đứng giữa chủ ngữ 'you' và động từ chính 'do'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "What do you usually do at the weekend?",
                            "note_vi": "Cách nói chuẩn Anh-Anh (UK)."
                        },
                        {
                            "en": "What do you like to do on weekends?",
                            "note_vi": "Hỏi về sở thích hoạt động cuối tuần."
                        }
                    ],
                    "pro_tip": "Nhiều người mới học hay bỏ mất chữ 'do' thứ hai thành 'What do you usually on weekends?'. Hãy nhớ luôn phải có đủ 2 chữ 'do' trong câu này."
                }
            },
            {
                "id": "st2_02_08",
                "context": "Tình huống 8/15 • Hỏi mức độ thường xuyên (How often)",
                "stageTag": "Chặng 2: Nhịp sống",
                "level": "A1",
                "topic": "daily",
                "tense": "present",
                "form": "question",
                "explanation": "Dùng 'How often do you + V?' để hỏi tần suất.",
                "vi": "Bạn có hay đi tập thể dục không?",
                "sampleCasual": "How often do you exercise?",
                "sampleFormal": "How often do you work out?",
                "ipa": "/haʊ ˈɔːfən duː juː ˈɛksərsaɪz/",
                "grammarHint": "Dùng 'How often' (Thường xuyên cỡ nào) + 'do you' + động từ 'exercise / work out'.",
                "hints": [
                    {
                        "en": "How often",
                        "vi": "Thường xuyên như thế nào / có hay... không",
                        "hintForm": "How often",
                        "lemma": "how often",
                        "hintVi": "Thường xuyên như thế nào / có hay... không",
                        "lemmaVi": "Thường xuyên như thế nào / có hay... không"
                    },
                    {
                        "en": "exercise",
                        "vi": "tập thể dục",
                        "hintForm": "exercise",
                        "lemma": "exercise",
                        "hintVi": "tập thể dục",
                        "lemmaVi": "tập thể dục"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "How often do you work out?"
                    }
                ],
                "keywords": [
                    "how",
                    "often",
                    "do",
                    "you",
                    "exercise"
                ],
                "aiExplanation": {
                    "context_summary": "Dùng để hỏi mức độ thường xuyên của một thói quen (tập thể dục, đọc sách, đi du lịch).",
                    "grammar_points": [
                        "Cụm từ để hỏi tần suất: 'How often + do/does + S + V nguyên mẫu?'.",
                        "'exercise' trong câu này đóng vai trò là động từ (tập thể dục)."
                    ],
                    "native_alternatives": [
                        {
                            "en": "How often do you work out?",
                            "note_vi": "'work out' rất phổ biến khi nói về tập gym hoặc tập thể dục."
                        },
                        {
                            "en": "Do you exercise often?",
                            "note_vi": "Dạng câu hỏi Yes/No tương đương."
                        }
                    ],
                    "pro_tip": "Trả lời câu hỏi 'How often', bạn có thể dùng trạng từ tần suất (usually, sometimes) hoặc cụm số lần (twice a week, every day)."
                }
            },
            {
                "id": "st2_02_09",
                "context": "Tình huống 9/15 • Hỏi giờ đóng cửa (What time does)",
                "stageTag": "Chặng 2: Mua sắm",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "question",
                "explanation": "Dùng 'What time does + danh từ số ít + V?'.",
                "vi": "Cửa hàng đóng cửa lúc mấy giờ?",
                "sampleCasual": "What time does the shop close?",
                "sampleFormal": "What time does the store close?",
                "ipa": "/wʌt taɪm dʌz ðə ʃɑːp kloʊz/",
                "grammarHint": "'The shop' là số ít nên mượn 'does', động từ 'close' giữ nguyên mẫu.",
                "hints": [
                    {
                        "en": "the shop",
                        "vi": "cửa hàng",
                        "hintForm": "the shop",
                        "lemma": "shop",
                        "hintVi": "cửa hàng",
                        "lemmaVi": "cửa hàng"
                    },
                    {
                        "en": "close",
                        "vi": "đóng cửa",
                        "hintForm": "close",
                        "lemma": "close",
                        "hintVi": "đóng cửa",
                        "lemmaVi": "đóng cửa"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "What time does the store close?"
                    }
                ],
                "keywords": [
                    "what",
                    "time",
                    "does",
                    "shop",
                    "close"
                ],
                "aiExplanation": {
                    "context_summary": "Câu hỏi thiết thực khi đi mua sắm hoặc gọi điện hỏi thông tin cửa hàng.",
                    "grammar_points": [
                        "'The shop' là danh từ số ít nên câu hỏi phải mượn trợ động từ 'does'.",
                        "Động từ 'close' đứng sau 'does' giữ nguyên mẫu (không thêm '-s')."
                    ],
                    "native_alternatives": [
                        {
                            "en": "What time does the store close?",
                            "note_vi": "Cách nói phổ biến ở Mỹ."
                        },
                        {
                            "en": "When do you close?",
                            "note_vi": "Dùng khi hỏi trực tiếp nhân viên bán hàng tại quán."
                        }
                    ],
                    "pro_tip": "Chú ý phát âm động từ 'close' (đóng cửa) kết thúc bằng âm /z/ (/kloʊz/), khác với tính từ 'close' (gần) kết thúc bằng âm /s/."
                }
            },
            {
                "id": "st2_02_10",
                "context": "Tình huống 10/15 • Trạng từ tần suất: always (100%)",
                "stageTag": "Chặng 2: Nhịp sống",
                "level": "A1",
                "topic": "daily",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Đặt 'always' trước động từ thường 'eat/have'.",
                "vi": "Mình luôn ăn sáng ở nhà.",
                "sampleCasual": "I always have breakfast at home.",
                "sampleFormal": "I always eat breakfast at home.",
                "ipa": "/aɪ ˈɔːlweɪz hæv ˈbrɛkfəst æt hoʊm/",
                "grammarHint": "'always' đứng trước động từ thường 'have/eat'; 'at home' là ở nhà.",
                "hints": [
                    {
                        "en": "always",
                        "vi": "luôn luôn",
                        "hintForm": "always",
                        "lemma": "always",
                        "hintVi": "luôn luôn",
                        "lemmaVi": "luôn luôn"
                    },
                    {
                        "en": "have breakfast",
                        "vi": "ăn sáng",
                        "hintForm": "have breakfast",
                        "lemma": "have breakfast",
                        "hintVi": "ăn sáng",
                        "lemmaVi": "ăn sáng"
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
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "I always eat breakfast at home."
                    }
                ],
                "keywords": [
                    "always",
                    "have",
                    "breakfast",
                    "home"
                ],
                "aiExplanation": {
                    "context_summary": "Diễn tả một thói quen cố định 100% mỗi sáng.",
                    "grammar_points": [
                        "Trạng từ tần suất 'always' đứng TRƯỚC động từ thường 'have'.",
                        "Cụm 'at home' (ở nhà) không dùng 'the' hay 'my' ở giữa."
                    ],
                    "native_alternatives": [
                        {
                            "en": "I always eat breakfast at home.",
                            "note_vi": "Dùng 'eat' thay cho 'have', nghĩa hoàn toàn tương đương."
                        },
                        {
                            "en": "I never skip breakfast at home.",
                            "note_vi": "Nhấn mạnh hơn: 'Mình không bao giờ bỏ bữa sáng ở nhà'."
                        }
                    ],
                    "pro_tip": "Nhớ vị trí: Trạng từ tần suất (always, usually, often...) luôn đứng TRƯỚC động từ thường (I always have), không đặt sau (I have always)."
                }
            },
            {
                "id": "st2_02_11",
                "context": "Tình huống 11/15 • Trạng từ tần suất: usually (80%)",
                "stageTag": "Chặng 2: Nhịp sống",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Dùng 'usually' với chủ ngữ ngôi thứ 3 số ít 'She'.",
                "vi": "Cô ấy thường nấu ăn vào buổi tối.",
                "sampleCasual": "She usually cooks in the evening.",
                "sampleFormal": "She usually cooks dinner in the evening.",
                "ipa": "/ʃiː ˈjuːʒuəli kʊks ɪn ðə ˈiːvnɪŋ/",
                "grammarHint": "'usually' đứng trước 'cooks', và đừng quên thêm '-s' vào 'cook' vì chủ ngữ là 'She'.",
                "hints": [
                    {
                        "en": "usually",
                        "vi": "thường",
                        "hintForm": "usually",
                        "lemma": "usually",
                        "hintVi": "thường",
                        "lemmaVi": "thường"
                    },
                    {
                        "en": "cook",
                        "vi": "nấu ăn",
                        "hintForm": "cook",
                        "lemma": "cook",
                        "hintVi": "nấu ăn",
                        "lemmaVi": "nấu ăn"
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
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "She usually cooks dinner in the evening."
                    }
                ],
                "keywords": [
                    "she",
                    "usually",
                    "cooks",
                    "evening"
                ],
                "aiExplanation": {
                    "context_summary": "Nói về thói quen nấu ăn buổi tối với tần suất cao (khoảng 80%).",
                    "grammar_points": [
                        "Trạng từ 'usually' đứng trước động từ 'cooks'.",
                        "Vì chủ ngữ là 'She' nên động từ 'cook' vẫn phải chia thêm '-s' thành 'cooks'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "She usually cooks dinner in the evening.",
                            "note_vi": "Rõ nghĩa hơn khi chỉ đích danh bữa tối."
                        },
                        {
                            "en": "She usually makes dinner at night.",
                            "note_vi": "'make dinner' là cụm rất tự nhiên của người bản xứ."
                        }
                    ],
                    "pro_tip": "Đừng để trạng từ 'usually' làm bạn quên chia '-s' cho động từ 'cooks' khi chủ ngữ là 'He/She/It'."
                }
            },
            {
                "id": "st2_02_12",
                "context": "Tình huống 12/15 • Trạng từ tần suất: often (60%)",
                "stageTag": "Chặng 2: Ăn uống",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Dùng 'often' nói về thói quen đi ăn ngoài.",
                "vi": "Chúng tôi hay đi ăn ngoài vào tối thứ Sáu.",
                "sampleCasual": "We often eat out on Friday nights.",
                "sampleFormal": "We often dine out on Friday evenings.",
                "ipa": "/wiː ˈɔːfən iːt aʊt ɑːn ˈfraɪdeɪ naɪts/",
                "grammarHint": "Cụm 'eat out' nghĩa là đi ăn ngoài hàng; 'on Friday nights' là vào các tối thứ Sáu.",
                "hints": [
                    {
                        "en": "often",
                        "vi": "thường / hay",
                        "hintForm": "often",
                        "lemma": "often",
                        "hintVi": "thường / hay",
                        "lemmaVi": "thường / hay"
                    },
                    {
                        "en": "eat out",
                        "vi": "đi ăn ngoài",
                        "hintForm": "eat out",
                        "lemma": "eat out",
                        "hintVi": "đi ăn ngoài",
                        "lemmaVi": "đi ăn ngoài"
                    },
                    {
                        "en": "on Friday nights",
                        "vi": "vào tối thứ Sáu",
                        "hintForm": "on Friday nights",
                        "lemma": "on Friday nights",
                        "hintVi": "vào tối thứ Sáu",
                        "lemmaVi": "vào tối thứ Sáu"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "We often eat out on Friday evening."
                    }
                ],
                "keywords": [
                    "we",
                    "often",
                    "eat",
                    "out",
                    "friday"
                ],
                "aiExplanation": {
                    "context_summary": "Nói về thói quen đi ăn nhà hàng cùng gia đình hoặc bạn bè vào cuối tuần.",
                    "grammar_points": [
                        "Trạng từ 'often' đứng trước cụm động từ 'eat out' (đi ăn ngoài).",
                        "Dùng 'on Friday nights' (có '-s') để chỉ các tối thứ Sáu lặp lại thường xuyên."
                    ],
                    "native_alternatives": [
                        {
                            "en": "We often go out for dinner on Friday nights.",
                            "note_vi": "Cách nói đầy đủ và rất tự nhiên."
                        },
                        {
                            "en": "We frequently dine out on Friday evenings.",
                            "note_vi": "Trang trọng hơn."
                        }
                    ],
                    "pro_tip": "Cụm động từ 'eat out' đã mang sẵn nghĩa 'ăn ở ngoài hàng/quán', không cần nói dài dòng là 'eat outside the house'."
                }
            },
            {
                "id": "st2_02_13",
                "context": "Tình huống 13/15 • Trạng từ tần suất: sometimes (40%)",
                "stageTag": "Chặng 2: Mua sắm",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Dùng 'sometimes' với hoạt động mua sắm trực tuyến.",
                "vi": "Mình thỉnh thoảng mua quần áo trên mạng.",
                "sampleCasual": "I sometimes buy clothes online.",
                "sampleFormal": "Sometimes I shop for clothes online.",
                "ipa": "/aɪ ˈsʌmtaɪmz baɪ kloʊðz ˈɑːnlaɪn/",
                "grammarHint": "'sometimes' có thể đặt trước động từ 'buy' hoặc đặt ngay đầu câu đều đúng.",
                "hints": [
                    {
                        "en": "sometimes",
                        "vi": "thỉnh thoảng",
                        "hintForm": "sometimes",
                        "lemma": "sometimes",
                        "hintVi": "thỉnh thoảng",
                        "lemmaVi": "thỉnh thoảng"
                    },
                    {
                        "en": "buy clothes",
                        "vi": "mua quần áo",
                        "hintForm": "buy clothes",
                        "lemma": "buy clothes",
                        "hintVi": "mua quần áo",
                        "lemmaVi": "mua quần áo"
                    },
                    {
                        "en": "online",
                        "vi": "trên mạng / trực tuyến",
                        "hintForm": "online",
                        "lemma": "online",
                        "hintVi": "trên mạng / trực tuyến",
                        "lemmaVi": "trên mạng / trực tuyến"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "Sometimes I buy clothes online."
                    }
                ],
                "keywords": [
                    "sometimes",
                    "buy",
                    "clothes",
                    "online"
                ],
                "aiExplanation": {
                    "context_summary": "Chia sẻ thói quen mua sắm trực tuyến thỉnh thoảng (khoảng 30–40%).",
                    "grammar_points": [
                        "Trạng từ 'sometimes' có thể đặt trước động từ thường ('I sometimes buy') hoặc đặt đầu câu ('Sometimes I buy').",
                        "'online' là trạng từ nên không cần giới từ 'in/on' phía trước."
                    ],
                    "native_alternatives": [
                        {
                            "en": "Sometimes I shop for clothes online.",
                            "note_vi": "'shop for clothes' mang sắc thái đi dạo/lựa chọn quần áo."
                        },
                        {
                            "en": "I buy clothes online from time to time.",
                            "note_vi": "'from time to time' là cụm đồng nghĩa rất hay với 'sometimes'."
                        }
                    ],
                    "pro_tip": "Tránh viết 'buy clothes on online' hay 'in online'. Chỉ cần dùng gọn một từ 'online'."
                }
            },
            {
                "id": "st2_02_14",
                "context": "Tình huống 14/15 • Trạng từ tần suất: never (0%)",
                "stageTag": "Chặng 2: Công việc",
                "level": "A1",
                "topic": "office",
                "tense": "present",
                "form": "negative",
                "explanation": "Vị trí của 'never' khi đi với động từ To be (đứng SAU is/am/are).",
                "vi": "Anh ấy không bao giờ đi làm muộn.",
                "sampleCasual": "He is never late for work.",
                "sampleFormal": "He is never late to work.",
                "ipa": "/hiː ɪz ˈnɛvər leɪt fɔːr wɜːrk/",
                "grammarHint": "Lưu ý quan trọng: 'never' đứng SAU động từ To be ('He is never late', KHÔNG viết 'He never is late').",
                "hints": [
                    {
                        "en": "never",
                        "vi": "không bao giờ",
                        "hintForm": "never",
                        "lemma": "never",
                        "hintVi": "không bao giờ",
                        "lemmaVi": "không bao giờ"
                    },
                    {
                        "en": "late for work",
                        "vi": "đi làm muộn",
                        "hintForm": "late for work",
                        "lemma": "late for work",
                        "hintVi": "đi làm muộn",
                        "lemmaVi": "đi làm muộn"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Dạng rút gọn",
                        "en": "He's never late for work."
                    }
                ],
                "keywords": [
                    "he",
                    "never",
                    "late",
                    "work"
                ],
                "aiExplanation": {
                    "context_summary": "Khen ngợi tác phong đúng giờ của một đồng nghiệp nam.",
                    "grammar_points": [
                        "Quy tắc đặc biệt: Trạng từ tần suất ('never') phải đứng SAU động từ To be ('is').",
                        "Cụm tính từ cố định: 'be late for + việc gì đó' (late for work / late for class)."
                    ],
                    "native_alternatives": [
                        {
                            "en": "He's never late for work.",
                            "note_vi": "Dạng rút gọn tự nhiên nhất khi nói chuyện."
                        },
                        {
                            "en": "He is always on time for work.",
                            "note_vi": "Diễn đạt theo hướng khẳng định ('Anh ấy luôn đi làm đúng giờ')."
                        }
                    ],
                    "pro_tip": "Lỗi rất hay gặp là viết 'He never is late' hoặc 'He doesn't never late'. Nhớ: 'never' đã mang nghĩa phủ định nên không dùng 'not', và luôn đứng sau 'am/is/are'."
                }
            },
            {
                "id": "st2_02_15",
                "context": "Tình huống 15/15 • Trả lời tần suất cụ thể (twice a week)",
                "stageTag": "Chặng 2: Nhịp sống",
                "level": "A1",
                "topic": "daily",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Dùng cụm chỉ tần suất ở cuối câu (twice a week).",
                "vi": "Mình đi siêu thị hai lần một tuần.",
                "sampleCasual": "I go to the supermarket twice a week.",
                "sampleFormal": "I visit the supermarket twice per week.",
                "ipa": "/aɪ ɡoʊ tuː ðə ˈsuːpərmɑːrkɪt twaɪs ə wiːk/",
                "grammarHint": "Cụm tần suất cụ thể (once a day, twice a week, three times a month) luôn đặt ở cuối câu.",
                "hints": [
                    {
                        "en": "supermarket",
                        "vi": "siêu thị",
                        "hintForm": "supermarket",
                        "lemma": "supermarket",
                        "hintVi": "siêu thị",
                        "lemmaVi": "siêu thị"
                    },
                    {
                        "en": "twice a week",
                        "vi": "hai lần một tuần",
                        "hintForm": "twice a week",
                        "lemma": "twice a week",
                        "hintVi": "hai lần một tuần",
                        "lemmaVi": "hai lần một tuần"
                    }
                ],
                "alternatives": [],
                "keywords": [
                    "go",
                    "supermarket",
                    "twice",
                    "week"
                ],
                "aiExplanation": {
                    "context_summary": "Trả lời cụ thể số lần thực hiện một hoạt động mua sắm trong tuần.",
                    "grammar_points": [
                        "Các cụm chỉ tần suất cụ thể (once a day, twice a week, three times a month) luôn đặt ở CUỐI câu.",
                        "Dùng 'the supermarket' vì chỉ địa điểm đi mua sắm quen thuộc."
                    ],
                    "native_alternatives": [
                        {
                            "en": "I go grocery shopping twice a week.",
                            "note_vi": "Người bản xứ rất hay dùng 'go grocery shopping' (đi mua đồ tạp hóa/thực phẩm)."
                        },
                        {
                            "en": "I go to the supermarket two times a week.",
                            "note_vi": "'two times' cũng đúng nhưng 'twice' tự nhiên hơn nhiều."
                        }
                    ],
                    "pro_tip": "Trong tiếng Anh, 1 lần dùng 'once', 2 lần dùng 'twice', từ 3 lần trở lên mới dùng 'three times, four times...'."
                }
            }
        ]
    },
    {
        "id": "struct_articles",
        "number": 9,
        "stageId": "stage_2",
        "stage": "Chặng 2: Nhịp sống, Ăn uống & Mua sắm",
        "orderInStage": 3,
        "level": "A1",
        "topics": [
            "daily",
            "food_shop"
        ],
        "title": "Mạo từ (a / an / the) — Danh từ xác định & không xác định",
        "shortName": "Mạo từ (a / an / the)",
        "formula": "a + phụ âm  |  an + nguyên âm (u, e, o, a, i)  |  the + vật đã xác định / duy nhất",
        "description": "Phân biệt khi nào dùng a/an (nhắc lần đầu, chưa xác định), khi nào dùng the (cả hai cùng biết, nhắc lại lần 2) và khi nào không dùng mạo từ.",
        "tips": [
            "Dùng 'a' trước âm phụ âm (a book, a university) và 'an' trước âm nguyên âm (an apple, an hour).",
            "Dùng 'the' khi cả người nói và người nghe đều biết rõ vật đang nói tới, hoặc khi nhắc lại vật đó lần thứ 2.",
            "Không dùng 'a/an' trước danh từ số nhiều hoặc danh từ không đếm được (coffee, water, music)."
        ],
        "requiredPatterns": [],
        "situations": [
            {
                "id": "st2_03_01",
                "context": "Tình huống 1/15 • Dùng 'a' trước âm phụ âm",
                "stageTag": "Chặng 2: Nhịp sống",
                "level": "A1",
                "topic": "daily",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Dùng 'a' trước danh từ số ít bắt đầu bằng phụ âm (phone).",
                "vi": "Mình có một chiếc điện thoại mới.",
                "sampleCasual": "I have a new phone.",
                "sampleFormal": "I own a new phone.",
                "ipa": "/aɪ hæv ə nuː foʊn/",
                "grammarHint": "'new' bắt đầu bằng phụ âm /n/ nên dùng mạo từ 'a' (a new phone).",
                "hints": [
                    {
                        "en": "a new phone",
                        "vi": "một chiếc điện thoại mới",
                        "hintForm": "a new phone",
                        "lemma": "a new phone",
                        "hintVi": "một chiếc điện thoại mới",
                        "lemmaVi": "một chiếc điện thoại mới"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Anh–Anh (UK)",
                        "en": "I've got a new phone."
                    }
                ],
                "keywords": [
                    "have",
                    "a",
                    "new",
                    "phone"
                ],
                "aiExplanation": {
                    "context_summary": "Giới thiệu một món đồ mới mua lần đầu tiên nhắc tới trong cuộc trò chuyện.",
                    "grammar_points": [
                        "Dùng mạo từ 'a' trước danh từ đếm được số ít được nhắc đến lần đầu.",
                        "Từ đứng ngay sau mạo từ là 'new' (bắt đầu bằng âm phụ âm /n/) nên chọn 'a'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "I've got a new phone.",
                            "note_vi": "Cách nói phổ biến ở Anh-Anh (UK)."
                        },
                        {
                            "en": "I just got a new phone.",
                            "note_vi": "Nhấn mạnh việc mình vừa mới có/mua chiếc điện thoại mới."
                        }
                    ],
                    "pro_tip": "Trong tiếng Anh, danh từ đếm được số ít (như 'phone') không bao giờ đứng trơ trọi một mình — luôn cần 'a/an/the' hoặc 'my/this...' phía trước."
                }
            },
            {
                "id": "st2_03_02",
                "context": "Tình huống 2/15 • Dùng 'an' trước âm nguyên âm",
                "stageTag": "Chặng 2: Ăn uống",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Dùng 'an' trước danh từ bắt đầu bằng nguyên âm (apple).",
                "vi": "Cô ấy ăn một quả táo mỗi ngày.",
                "sampleCasual": "She eats an apple every day.",
                "sampleFormal": "She eats an apple each day.",
                "ipa": "/ʃiː iːts æn ˈæpəl ˈɛvri deɪ/",
                "grammarHint": "'apple' bắt đầu bằng nguyên âm /æ/ nên bắt buộc dùng 'an' (an apple).",
                "hints": [
                    {
                        "en": "an apple",
                        "vi": "một quả táo",
                        "hintForm": "an apple",
                        "lemma": "apple",
                        "hintVi": "một quả táo",
                        "lemmaVi": "quả táo"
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
                "alternatives": [],
                "keywords": [
                    "she",
                    "eats",
                    "an",
                    "apple",
                    "every",
                    "day"
                ],
                "aiExplanation": {
                    "context_summary": "Nói về thói quen ăn trái cây tốt cho sức khỏe mỗi ngày.",
                    "grammar_points": [
                        "Dùng 'an' trước danh từ bắt đầu bằng âm nguyên âm ('apple' đọc là /ˈæpəl/).",
                        "Chủ ngữ 'She' nên động từ 'eat' chia thêm '-s' thành 'eats'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "She has an apple every day.",
                            "note_vi": "Dùng 'have' thay cho 'eat' nghe rất nhẹ nhàng, tự nhiên."
                        },
                        {
                            "en": "She eats an apple a day.",
                            "note_vi": "Cụm 'a day' (mỗi ngày) rất gọn, như trong câu tục ngữ 'An apple a day keeps the doctor away'."
                        }
                    ],
                    "pro_tip": "Khi nói nhanh, người bản xứ thường nối âm 'an apple' thành /ænˈnæpəl/ nghe rất mượt."
                }
            },
            {
                "id": "st2_03_03",
                "context": "Tình huống 3/15 • Dùng 'an' trước tính từ bắt đầu bằng nguyên âm",
                "stageTag": "Chặng 2: Mua sắm",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Mạo từ a/an đi theo âm của từ đứng ngay sau nó (old).",
                "vi": "Đó là một chiếc xe đạp cũ.",
                "sampleCasual": "That is an old bicycle.",
                "sampleFormal": "That is an old bike.",
                "ipa": "/ðæt ɪz æn oʊld ˈbaɪsɪkəl/",
                "grammarHint": "Dù 'bicycle' bắt đầu bằng phụ âm, nhưng đứng ngay sau mạo từ là 'old' (nguyên âm) nên dùng 'an old bicycle'.",
                "hints": [
                    {
                        "en": "an old bicycle",
                        "vi": "một chiếc xe đạp cũ",
                        "hintForm": "an old bicycle",
                        "lemma": "an old bicycle",
                        "hintVi": "một chiếc xe đạp cũ",
                        "lemmaVi": "một chiếc xe đạp cũ"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Dạng rút gọn",
                        "en": "That's an old bike."
                    }
                ],
                "keywords": [
                    "that",
                    "an",
                    "old",
                    "bicycle"
                ],
                "aiExplanation": {
                    "context_summary": "Chỉ vào một đồ vật ở xa và mô tả đặc điểm của nó.",
                    "grammar_points": [
                        "Chọn 'a' hay 'an' dựa vào âm đầu tiên của TỪ ĐỨNG NGAY SAU NÓ.",
                        "Vì 'old' bắt đầu bằng âm nguyên âm /oʊ/ nên phải dùng 'an old bicycle' (dù 'bicycle' bắt đầu bằng phụ âm)."
                    ],
                    "native_alternatives": [
                        {
                            "en": "That's an old bike.",
                            "note_vi": "Trong giao tiếp hàng ngày, người bản xứ dùng 'bike' nhiều hơn 'bicycle'."
                        },
                        {
                            "en": "That bicycle is old.",
                            "note_vi": "Đưa tính từ 'old' ra sau động từ To be."
                        }
                    ],
                    "pro_tip": "Đừng chỉ nhìn vào danh từ chính! Nếu có tính từ đứng trước danh từ, mạo từ 'a/an' phải khớp với âm của tính từ đó (a bike → an old bike)."
                }
            },
            {
                "id": "st2_03_04",
                "context": "Tình huống 4/15 • Dùng 'an' trước âm câm 'h' (hour)",
                "stageTag": "Chặng 2: Nhịp sống",
                "level": "A1",
                "topic": "daily",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Chữ 'h' trong 'hour' là âm câm nên dùng 'an hour'.",
                "vi": "Mình đọc sách một tiếng mỗi tối.",
                "sampleCasual": "I read books for an hour every night.",
                "sampleFormal": "I read for an hour each evening.",
                "ipa": "/aɪ riːd bʊks fɔːr æn ˈaʊər ˈɛvri naɪt/",
                "grammarHint": "'hour' đọc là /ˈaʊər/ (bắt đầu bằng nguyên âm) nên phải dùng 'an hour', không dùng 'a hour'.",
                "hints": [
                    {
                        "en": "for an hour",
                        "vi": "trong một tiếng",
                        "hintForm": "for an hour",
                        "lemma": "for an hour",
                        "hintVi": "trong một tiếng",
                        "lemmaVi": "trong một tiếng"
                    },
                    {
                        "en": "every night",
                        "vi": "mỗi tối",
                        "hintForm": "every night",
                        "lemma": "every night",
                        "hintVi": "mỗi tối",
                        "lemmaVi": "mỗi tối"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "I read for an hour every night."
                    }
                ],
                "keywords": [
                    "read",
                    "an",
                    "hour",
                    "every",
                    "night"
                ],
                "aiExplanation": {
                    "context_summary": "Chia sẻ thói quen đọc sách hàng tối với thời lượng cụ thể.",
                    "grammar_points": [
                        "Chữ 'h' trong 'hour' là âm câm, từ này phát âm là /ˈaʊər/ (bắt đầu bằng nguyên âm) nên BẮT BUỘC dùng 'an hour'.",
                        "Dùng 'for an hour' để chỉ khoảng thời gian kéo dài một tiếng."
                    ],
                    "native_alternatives": [
                        {
                            "en": "I read for an hour every night.",
                            "note_vi": "Rất tự nhiên, không cần lặp lại từ 'books' nếu ngữ cảnh đã rõ."
                        },
                        {
                            "en": "I spend an hour reading every night.",
                            "note_vi": "Cách diễn đạt linh hoạt hơn với động từ 'spend'."
                        }
                    ],
                    "pro_tip": "Quy tắc chọn 'a/an' dựa vào ÂM ĐỌC chứ không phải CHỮ VIẾT. Vì 'hour' câm chữ 'h' nên dùng 'an hour', 'an honest person'."
                }
            },
            {
                "id": "st2_03_05",
                "context": "Tình huống 5/15 • Dùng 'the' cho vật đã xác định",
                "stageTag": "Chặng 2: Ăn uống",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Dùng 'the' khi cả hai đều biết rõ ly cà phê đang nói tới.",
                "vi": "Cà phê ở đây rất ngon.",
                "sampleCasual": "The coffee here is very good.",
                "sampleFormal": "The coffee here is delicious.",
                "ipa": "/ðə ˈkɔːfi hɪr ɪz ˈvɛri ɡʊd/",
                "grammarHint": "Nói về cà phê nói chung thì không dùng 'the', nhưng nói về cà phê 'ở quán này' (đã xác định) thì dùng 'The coffee here'.",
                "hints": [
                    {
                        "en": "The coffee here",
                        "vi": "Cà phê ở đây",
                        "hintForm": "The coffee here",
                        "lemma": "the coffee here",
                        "hintVi": "Cà phê ở đây",
                        "lemmaVi": "Cà phê ở đây"
                    },
                    {
                        "en": "very good",
                        "vi": "rất ngon",
                        "hintForm": "very good",
                        "lemma": "very good",
                        "hintVi": "rất ngon",
                        "lemmaVi": "rất ngon"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "The coffee here is really good."
                    }
                ],
                "keywords": [
                    "the",
                    "coffee",
                    "here",
                    "good"
                ],
                "aiExplanation": {
                    "context_summary": "Khen đồ uống ngon khi đang ngồi tại một quán cà phê cụ thể.",
                    "grammar_points": [
                        "Bình thường 'coffee' không đếm được và không dùng 'the' khi nói chung (I like coffee).",
                        "Nhưng khi đã xác định rõ là cà phê 'ở quán này' ('here'), bắt buộc dùng 'The coffee here'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "The coffee here is really good.",
                            "note_vi": "'really good' nghe tự nhiên và thân mật hơn 'very good'."
                        },
                        {
                            "en": "They make great coffee here.",
                            "note_vi": "Cách khen quán cà phê rất chuẩn bản xứ."
                        }
                    ],
                    "pro_tip": "So sánh để nhớ lâu: 'Coffee is good.' (Cà phê nói chung) vs. 'The coffee here is good.' (Cà phê ở quán này)."
                }
            },
            {
                "id": "st2_03_06",
                "context": "Tình huống 6/15 • Dùng 'the' cho đồ vật quen thuộc trong phòng",
                "stageTag": "Chặng 2: Nhịp sống",
                "level": "A1",
                "topic": "daily",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Dùng 'the door' vì người nghe biết rõ cánh cửa nào.",
                "vi": "Làm ơn đóng cửa lại nhé.",
                "sampleCasual": "Please close the door.",
                "sampleFormal": "Could you please close the door?",
                "ipa": "/pliːz kloʊz ðə dɔːr/",
                "grammarHint": "Dùng 'the door' (cánh cửa xác định trong phòng), không dùng 'a door'.",
                "hints": [
                    {
                        "en": "Please",
                        "vi": "Làm ơn",
                        "hintForm": "Please",
                        "lemma": "please",
                        "hintVi": "Làm ơn",
                        "lemmaVi": "Làm ơn"
                    },
                    {
                        "en": "close the door",
                        "vi": "đóng cửa lại",
                        "hintForm": "close the door",
                        "lemma": "close the door",
                        "hintVi": "đóng cửa lại",
                        "lemmaVi": "đóng cửa lại"
                    }
                ],
                "alternatives": [],
                "keywords": [
                    "please",
                    "close",
                    "the",
                    "door"
                ],
                "aiExplanation": {
                    "context_summary": "Câu nhờ vả lịch sự trong phòng học, văn phòng hoặc ở nhà.",
                    "grammar_points": [
                        "Dùng 'the door' vì cả người nói và người nghe đều thấy rõ cánh cửa đang mở trong phòng.",
                        "Câu mệnh lệnh lịch sự: 'Please + V nguyên mẫu'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "Could you please close the door?",
                            "note_vi": "Lịch sự và mềm mại hơn nhiều khi nhờ người lạ hoặc đồng nghiệp."
                        },
                        {
                            "en": "Close the door, please.",
                            "note_vi": "Đặt 'please' ở cuối câu cũng rất tự nhiên."
                        }
                    ],
                    "pro_tip": "Các đồ vật quen thuộc trong phòng mà ai cũng hiểu là cái nào (the door, the window, the light) luôn đi với 'the'."
                }
            },
            {
                "id": "st2_03_07",
                "context": "Tình huống 7/15 • Nhắc lần 1 dùng 'a', nhắc lần 2 dùng 'the'",
                "stageTag": "Chặng 2: Ăn uống",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Kết hợp 'a restaurant' (lần 1) và 'The food' (xác định theo nhà hàng đó).",
                "vi": "Gần đây có một nhà hàng nhỏ. Đồ ăn ở đó rất rẻ.",
                "sampleCasual": "There is a small restaurant near here. The food is very cheap.",
                "sampleFormal": "There is a small restaurant nearby. The food there is quite affordable.",
                "ipa": "/ðɛr ɪz ə smɔːl ˈrɛstərɑːnt nɪr hɪr ðə fuːd ɪz ˈvɛri tʃiːp/",
                "grammarHint": "Nhắc nhà hàng lần đầu dùng 'a small restaurant'; câu sau đồ ăn đã xác định nên dùng 'The food'.",
                "hints": [
                    {
                        "en": "a small restaurant",
                        "vi": "một nhà hàng nhỏ",
                        "hintForm": "a small restaurant",
                        "lemma": "a small restaurant",
                        "hintVi": "một nhà hàng nhỏ",
                        "lemmaVi": "một nhà hàng nhỏ"
                    },
                    {
                        "en": "The food",
                        "vi": "Đồ ăn (ở đó)",
                        "hintForm": "The food",
                        "lemma": "food",
                        "hintVi": "Đồ ăn (ở đó)",
                        "lemmaVi": "đồ ăn, thực phẩm"
                    },
                    {
                        "en": "very cheap",
                        "vi": "rất rẻ",
                        "hintForm": "very cheap",
                        "lemma": "very cheap",
                        "hintVi": "rất rẻ",
                        "lemmaVi": "rất rẻ"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Dạng rút gọn",
                        "en": "There's a small restaurant near here. The food is very cheap."
                    }
                ],
                "keywords": [
                    "a",
                    "small",
                    "restaurant",
                    "the",
                    "food",
                    "cheap"
                ],
                "aiExplanation": {
                    "context_summary": "Giới thiệu một quán ăn ngon-bổ-rẻ gần nhà cho bạn bè.",
                    "grammar_points": [
                        "Quy tắc vàng của mạo từ: Nhắc lần 1 (người nghe chưa biết) dùng 'a' ('a small restaurant').",
                        "Sang câu 2, đồ ăn thuộc về nhà hàng vừa nhắc (đã xác định) nên dùng 'The food'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "There's a small restaurant near here. The food is really cheap.",
                            "note_vi": "Rút gọn 'There's' giúp câu nói trôi chảy hơn."
                        },
                        {
                            "en": "There's a little restaurant nearby with very affordable food.",
                            "note_vi": "Gộp thành 1 câu mượt mà hơn ở trình độ cao hơn."
                        }
                    ],
                    "pro_tip": "Hãy luyện phản xạ cặp đôi 'a → the': 'I bought a book. The book is interesting.' (Lần đầu dùng 'a', nhắc lại dùng 'the')."
                }
            },
            {
                "id": "st2_03_08",
                "context": "Tình huống 8/15 • Dùng 'the' với vật duy nhất (the sun / the sky)",
                "stageTag": "Chặng 2: Nhịp sống",
                "level": "A1",
                "topic": "daily",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Các vật duy nhất trong tự nhiên luôn đi với 'the'.",
                "vi": "Hôm nay bầu trời rất xanh.",
                "sampleCasual": "The sky is very blue today.",
                "sampleFormal": "The sky is very clear and blue today.",
                "ipa": "/ðə skaɪ ɪz ˈvɛri bluː təˈdeɪ/",
                "grammarHint": "'The sky' (bầu trời), 'the sun' (mặt trời), 'the moon' (mặt trăng) luôn đi với 'the'.",
                "hints": [
                    {
                        "en": "The sky",
                        "vi": "Bầu trời",
                        "hintForm": "The sky",
                        "lemma": "sky",
                        "hintVi": "Bầu trời",
                        "lemmaVi": "bầu trời"
                    },
                    {
                        "en": "very blue",
                        "vi": "rất xanh",
                        "hintForm": "very blue",
                        "lemma": "very blue",
                        "hintVi": "rất xanh",
                        "lemmaVi": "rất xanh"
                    }
                ],
                "alternatives": [],
                "keywords": [
                    "the",
                    "sky",
                    "blue",
                    "today"
                ],
                "aiExplanation": {
                    "context_summary": "Nhận xét về thời tiết đẹp ngoài trời để mở đầu cuộc trò chuyện.",
                    "grammar_points": [
                        "Những sự vật là DUY NHẤT trong tự nhiên luôn đi với 'the': the sky, the sun, the moon, the earth.",
                        "Cấu trúc mô tả đơn giản: S + is + very + tính từ."
                    ],
                    "native_alternatives": [
                        {
                            "en": "The sky is so blue today!",
                            "note_vi": "Dùng 'so' thể hiện cảm xúc trầm trồ tự nhiên hơn."
                        },
                        {
                            "en": "It's a beautiful clear day today.",
                            "note_vi": "Cách khen trời đẹp phổ biến của người bản xứ."
                        }
                    ],
                    "pro_tip": "Không bao giờ nói 'a sky' trong câu tả thời tiết thông thường; luôn dùng 'the sky'."
                }
            },
            {
                "id": "st2_03_09",
                "context": "Tình huống 9/15 • Không dùng mạo từ khi nói sở thích chung",
                "stageTag": "Chặng 2: Nhịp sống",
                "level": "A1",
                "topic": "daily",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Danh từ không đếm được nói chung (music) không dùng a/an/the.",
                "vi": "Mình thích nghe nhạc.",
                "sampleCasual": "I like listening to music.",
                "sampleFormal": "I enjoy listening to music.",
                "ipa": "/aɪ laɪk ˈlɪsənɪŋ tuː ˈmjuːzɪk/",
                "grammarHint": "Nói về âm nhạc nói chung thì dùng 'music' (KHÔNG viết 'the music' hay 'a music').",
                "hints": [
                    {
                        "en": "listening to music",
                        "vi": "nghe nhạc",
                        "hintForm": "listening to music",
                        "lemma": "listening to music",
                        "hintVi": "nghe nhạc",
                        "lemmaVi": "nghe nhạc"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "I love music."
                    }
                ],
                "keywords": [
                    "like",
                    "listening",
                    "music"
                ],
                "aiExplanation": {
                    "context_summary": "Chia sẻ sở thích cá nhân phổ biến khi giới thiệu bản thân.",
                    "grammar_points": [
                        "Không dùng mạo từ (Zero article) trước danh từ không đếm được nói chung ('music').",
                        "Cụm động từ cố định: 'listen to + danh từ' (luôn có giới từ 'to' sau 'listen')."
                    ],
                    "native_alternatives": [
                        {
                            "en": "I enjoy listening to music.",
                            "note_vi": "'enjoy + V-ing' lịch sự và nhấn mạnh sự tận hưởng."
                        },
                        {
                            "en": "I love music.",
                            "note_vi": "Ngắn gọn, tự nhiên."
                        }
                    ],
                    "pro_tip": "Tránh 2 lỗi phổ biến: thiếu 'to' ('listening music') hoặc thừa 'the' ('listening to the music' khi nói sở thích chung)."
                }
            },
            {
                "id": "st2_03_10",
                "context": "Tình huống 10/15 • Dùng 'the' với địa điểm quen thuộc trong nhà",
                "stageTag": "Chặng 2: Nhịp sống",
                "level": "A1",
                "topic": "daily",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Các phòng trong nhà (the kitchen, the living room) đi với 'the'.",
                "vi": "Mẹ mình đang ở trong bếp.",
                "sampleCasual": "My mom is in the kitchen.",
                "sampleFormal": "My mother is in the kitchen.",
                "ipa": "/maɪ mɑːm ɪz ɪn ðə ˈkɪtʃən/",
                "grammarHint": "Dùng 'in the kitchen' (trong bếp) vì cả hai đều biết là căn bếp của nhà mình.",
                "hints": [
                    {
                        "en": "My mom",
                        "vi": "Mẹ mình",
                        "hintForm": "My mom",
                        "lemma": "my mom",
                        "hintVi": "Mẹ mình",
                        "lemmaVi": "Mẹ mình"
                    },
                    {
                        "en": "in the kitchen",
                        "vi": "ở trong bếp",
                        "hintForm": "in the kitchen",
                        "lemma": "in the kitchen",
                        "hintVi": "ở trong bếp",
                        "lemmaVi": "ở trong bếp"
                    }
                ],
                "alternatives": [],
                "keywords": [
                    "mom",
                    "in",
                    "the",
                    "kitchen"
                ],
                "aiExplanation": {
                    "context_summary": "Trả lời ngắn gọn khi có người hỏi mẹ bạn đang ở đâu trong nhà.",
                    "grammar_points": [
                        "Các căn phòng quen thuộc trong nhà (the kitchen, the living room, the bathroom) luôn dùng 'the'.",
                        "Dùng giới từ 'in' khi ở bên trong một căn phòng."
                    ],
                    "native_alternatives": [
                        {
                            "en": "My mother is in the kitchen.",
                            "note_vi": "'mother' trang trọng hơn 'mom' (Anh-Mỹ) hoặc 'mum' (Anh-Anh)."
                        },
                        {
                            "en": "Mom's in the kitchen.",
                            "note_vi": "Khi nói chuyện với người trong gia đình, có thể bỏ 'My'."
                        }
                    ],
                    "pro_tip": "Trong tiếng Anh, dù ở nhà mình có thể nói 'in my bedroom', nhưng với bếp hay phòng khách chung của cả nhà, người bản xứ luôn nói 'in the kitchen / in the living room'."
                }
            },
            {
                "id": "st2_03_11",
                "context": "Tình huống 11/15 • Dùng 'a' khi hỏi mua một món đồ bất kỳ",
                "stageTag": "Chặng 2: Mua sắm",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Dùng 'a' trước danh từ số ít chưa xác định (a jacket).",
                "vi": "Mình muốn mua một chiếc áo khoác.",
                "sampleCasual": "I want to buy a jacket.",
                "sampleFormal": "I would like to buy a jacket.",
                "ipa": "/aɪ wɑːnt tuː baɪ ə ˈdʒækɪt/",
                "grammarHint": "Chưa chỉ rõ chiếc áo khoác cụ thể nào nên dùng 'a jacket'.",
                "hints": [
                    {
                        "en": "want to buy",
                        "vi": "muốn mua",
                        "hintForm": "want to buy",
                        "lemma": "want to buy",
                        "hintVi": "muốn mua",
                        "lemmaVi": "muốn mua"
                    },
                    {
                        "en": "a jacket",
                        "vi": "một chiếc áo khoác",
                        "hintForm": "a jacket",
                        "lemma": "jacket",
                        "hintVi": "một chiếc áo khoác",
                        "lemmaVi": "áo khoác ngắn"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Lịch sự hơn",
                        "en": "I'd like to buy a jacket."
                    }
                ],
                "keywords": [
                    "want",
                    "buy",
                    "a",
                    "jacket"
                ],
                "aiExplanation": {
                    "context_summary": "Nói với nhân viên bán hàng hoặc bạn bè về món đồ bạn đang định đi mua.",
                    "grammar_points": [
                        "Dùng 'a jacket' vì bạn mới chỉ có ý định mua một chiếc áo khoác bất kỳ, chưa chỉ định chiếc nào cụ thể.",
                        "Cấu trúc diễn tả mong muốn: 'want to + V nguyên mẫu'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "I'd like to buy a jacket.",
                            "note_vi": "Lịch sự hơn hẳn khi nói với nhân viên bán hàng."
                        },
                        {
                            "en": "I'm looking for a jacket.",
                            "note_vi": "Câu cửa miệng cực chuẩn khi bước vào cửa hàng quần áo."
                        }
                    ],
                    "pro_tip": "Khi đi mua sắm, thay vì 'I want...', dùng 'I'd like...' hoặc 'I'm looking for...' sẽ giúp bạn nghe lịch sự như người bản xứ."
                }
            },
            {
                "id": "st2_03_12",
                "context": "Tình huống 12/15 • Dùng 'the' khi chỉ rõ món đồ đang nhìn thấy",
                "stageTag": "Chặng 2: Mua sắm",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Dùng 'the black jacket' khi đã xác định rõ chiếc áo màu đen đó.",
                "vi": "Mình thích chiếc áo khoác màu đen đó.",
                "sampleCasual": "I like the black jacket.",
                "sampleFormal": "I prefer the black jacket.",
                "ipa": "/aɪ laɪk ðə blæk ˈdʒækɪt/",
                "grammarHint": "Đã xác định cụ thể là chiếc áo màu đen (the black jacket) nên dùng 'the'.",
                "hints": [
                    {
                        "en": "the black jacket",
                        "vi": "chiếc áo khoác màu đen đó",
                        "hintForm": "the black jacket",
                        "lemma": "the black jacket",
                        "hintVi": "chiếc áo khoác màu đen đó",
                        "lemmaVi": "chiếc áo khoác màu đen đó"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "I like that black jacket."
                    }
                ],
                "keywords": [
                    "like",
                    "the",
                    "black",
                    "jacket"
                ],
                "aiExplanation": {
                    "context_summary": "Chỉ đích danh một món đồ cụ thể bạn ưng ý trong cửa hàng.",
                    "grammar_points": [
                        "Dùng 'the black jacket' vì cả bạn và người nghe đều đang nhìn thấy rõ chiếc áo khoác màu đen cụ thể đó.",
                        "Tính từ chỉ màu sắc ('black') đứng trước danh từ ('jacket')."
                    ],
                    "native_alternatives": [
                        {
                            "en": "I like that black jacket.",
                            "note_vi": "Dùng 'that' khi muốn chỉ tay vào chiếc áo ở hơi xa một chút."
                        },
                        {
                            "en": "I prefer the black one.",
                            "note_vi": "Dùng 'one' để tránh lặp lại từ 'jacket' nếu đã nhắc trước đó."
                        }
                    ],
                    "pro_tip": "So sánh câu 11 và 12: 'buy a jacket' (chiếc nào cũng được) → 'like the black jacket' (chính xác chiếc màu đen đó)."
                }
            },
            {
                "id": "st2_03_13",
                "context": "Tình huống 13/15 • Ngoại lệ: Dùng 'a' trước chữ 'u' đọc là /juː/",
                "stageTag": "Chặng 2: Nhịp sống",
                "level": "A1",
                "topic": "daily",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Dùng 'a' trước 'university' vì âm đầu là phụ âm /j/ (không phải nguyên âm).",
                "vi": "Cô ấy học ở một trường đại học tại Hà Nội.",
                "sampleCasual": "She studies at a university in Hanoi.",
                "sampleFormal": "She attends a university in Hanoi.",
                "ipa": "/ʃiː ˈstʌdiz æt ə ˌjuːnəˈvɜːrsəti ɪn həˈnɔɪ/",
                "grammarHint": "'university' viết bằng chữ 'u' nhưng phát âm bắt đầu bằng âm phụ âm /juː/ nên dùng 'a university', KHÔNG dùng 'an'.",
                "hints": [
                    {
                        "en": "study at",
                        "vi": "học tại",
                        "hintForm": "study at",
                        "lemma": "study at",
                        "hintVi": "học tại",
                        "lemmaVi": "học tại"
                    },
                    {
                        "en": "a university",
                        "vi": "một trường đại học",
                        "hintForm": "a university",
                        "lemma": "university",
                        "hintVi": "một trường đại học",
                        "lemmaVi": "trường đại học"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "She goes to a university in Hanoi."
                    }
                ],
                "keywords": [
                    "she",
                    "studies",
                    "a",
                    "university",
                    "hanoi"
                ],
                "aiExplanation": {
                    "context_summary": "Giới thiệu nơi học tập của một sinh viên đại học.",
                    "grammar_points": [
                        "Ngoại lệ kinh điển: 'university' viết bằng chữ 'u', nhưng phát âm là /ˌjuːnəˈvɜːrsəti/ (bắt đầu bằng âm phụ âm /j/) nên phải dùng 'a university'.",
                        "Chủ ngữ 'She' nên 'study' đổi 'y' thành 'ies' → 'studies'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "She goes to a university in Hanoi.",
                            "note_vi": "Cách nói đời thường rất phổ biến của người bản xứ."
                        },
                        {
                            "en": "She is a university student in Hanoi.",
                            "note_vi": "Nhấn mạnh vai trò là sinh viên đại học."
                        }
                    ],
                    "pro_tip": "Ghi nhớ nhóm ngoại lệ dùng 'a' dù viết bằng chữ 'u': a university, a uniform, a useful book (vì đều đọc là /juː/)."
                }
            },
            {
                "id": "st2_03_14",
                "context": "Tình huống 14/15 • Dùng 'an' trước chữ 'u' đọc là nguyên âm /ʌ/",
                "stageTag": "Chặng 2: Nhịp sống",
                "level": "A1",
                "topic": "daily",
                "tense": "present",
                "form": "question",
                "explanation": "So sánh với 'a university': từ 'umbrella' đọc là /ʌmˈbrɛlə/ (nguyên âm) nên dùng 'an'.",
                "vi": "Bạn có một chiếc ô không?",
                "sampleCasual": "Do you have an umbrella?",
                "sampleFormal": "Do you have an umbrella with you?",
                "ipa": "/duː juː hæv æn ʌmˈbrɛlə/",
                "grammarHint": "'umbrella' bắt đầu bằng âm nguyên âm /ʌ/ nên dùng 'an umbrella' (khác với 'a university').",
                "hints": [
                    {
                        "en": "Do you have...",
                        "vi": "Bạn có...",
                        "hintForm": "Do you have...",
                        "lemma": "do you have",
                        "hintVi": "Bạn có...",
                        "lemmaVi": "Bạn có..."
                    },
                    {
                        "en": "an umbrella",
                        "vi": "một chiếc ô",
                        "hintForm": "an umbrella",
                        "lemma": "umbrella",
                        "hintVi": "một chiếc ô",
                        "lemmaVi": "cái ô, cái dù"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Anh–Anh (UK)",
                        "en": "Have you got an umbrella?"
                    }
                ],
                "keywords": [
                    "do",
                    "you",
                    "have",
                    "an",
                    "umbrella"
                ],
                "aiExplanation": {
                    "context_summary": "Câu hỏi thực tế khi trời sắp mưa hoặc đang đi ngoài đường cùng bạn.",
                    "grammar_points": [
                        "Khác với 'university' (/juː/), từ 'umbrella' phát âm là /ʌmˈbrɛlə/ (bắt đầu bằng âm nguyên âm /ʌ/) nên bắt buộc dùng 'an umbrella'.",
                        "Câu hỏi Yes/No với 'have': 'Do you have + danh từ?'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "Do you have an umbrella with you?",
                            "note_vi": "Hỏi xem bạn có mang theo ô bên người không."
                        },
                        {
                            "en": "Have you got an umbrella?",
                            "note_vi": "Cách hỏi rất thông dụng trong tiếng Anh-Anh (UK)."
                        }
                    ],
                    "pro_tip": "Đặt cặp đôi 'a university' và 'an umbrella' cạnh nhau để luôn nhớ quy tắc: chọn 'a/an' theo ÂM ĐỌC, không theo chữ cái."
                }
            },
            {
                "id": "st2_03_15",
                "context": "Tình huống 15/15 • Không dùng mạo từ trước danh từ số nhiều nói chung",
                "stageTag": "Chặng 2: Ăn uống",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Nói về sở thích chung với danh từ số nhiều (vegetables) không dùng a/an/the.",
                "vi": "Mình thích ăn rau củ tươi.",
                "sampleCasual": "I like eating fresh vegetables.",
                "sampleFormal": "I enjoy eating fresh vegetables.",
                "ipa": "/aɪ laɪk ˈiːtɪŋ frɛʃ ˈvɛdʒtəbəlz/",
                "grammarHint": "'vegetables' là danh từ số nhiều nói chung nên KHÔNG dùng 'a/an' hay 'the' phía trước.",
                "hints": [
                    {
                        "en": "fresh vegetables",
                        "vi": "rau củ tươi",
                        "hintForm": "fresh vegetables",
                        "lemma": "fresh vegetables",
                        "hintVi": "rau củ tươi",
                        "lemmaVi": "rau củ tươi"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Gọn hơn",
                        "en": "I like fresh vegetables."
                    }
                ],
                "keywords": [
                    "like",
                    "eating",
                    "fresh",
                    "vegetables"
                ],
                "aiExplanation": {
                    "context_summary": "Chia sẻ thói quen ăn uống lành mạnh trong giao tiếp hàng ngày.",
                    "grammar_points": [
                        "Không dùng mạo từ (Zero article) trước danh từ đếm được số nhiều khi nói về sở thích chung ('fresh vegetables').",
                        "Sau 'like' có thể dùng 'V-ing' (like eating) để nói về sở thích."
                    ],
                    "native_alternatives": [
                        {
                            "en": "I like fresh vegetables.",
                            "note_vi": "Ngắn gọn hơn, không cần lặp lại động từ 'eating'."
                        },
                        {
                            "en": "I enjoy eating fresh veggies.",
                            "note_vi": "'veggies' là cách gọi thân mật của 'vegetables' trong văn nói."
                        }
                    ],
                    "pro_tip": "Chú ý phát âm 'vegetables' chỉ có 3 âm tiết /ˈvɛdʒ.tə.bəlz/, không đọc tách thành 4 âm tiết 've-ge-ta-bles'."
                }
            }
        ]
    },
    {
        "id": "struct_countable_how_much_many",
        "number": 10,
        "stageId": "stage_2",
        "stage": "Chặng 2: Nhịp sống, Ăn uống & Mua sắm",
        "orderInStage": 4,
        "level": "A1",
        "topics": [
            "food_shop",
            "daily",
            "office",
            "travel"
        ],
        "title": "Danh từ đếm được / không đếm được & How much / How many",
        "shortName": "How much / How many",
        "formula": "How many + N (số nhiều)...?  |  How much + N (không đếm được)...?  |  How much is/are...?",
        "description": "Phân biệt danh từ đếm được và không đếm được trong ăn uống, mua sắm và đời sống; hỏi số lượng và hỏi giá tiền tự nhiên.",
        "tips": [
            "Danh từ đếm được có dạng số nhiều (eggs, oranges, emails) và đi với 'How many + N số nhiều'.",
            "Danh từ không đếm được KHÔNG dùng 'a/an' và KHÔNG thêm '-s' (bread, rice, sugar, water, money, time, information), đi với 'How much'.",
            "Hỏi giá tiền: dùng 'How much is + N số ít?' và 'How much are + N số nhiều?'."
        ],
        "requiredPatterns": [],
        "situations": [
            {
                "id": "st2_04_01",
                "context": "Tình huống 1/15 • Bữa sáng quen thuộc (Danh từ không đếm được)",
                "stageTag": "Chặng 2: Ăn uống",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Dùng danh từ không đếm được 'bread' và 'butter' không có 'a/an' hay '-s'.",
                "vi": "Mình thường ăn bánh mì với bơ vào bữa sáng.",
                "sampleCasual": "I usually eat bread and butter for breakfast.",
                "sampleFormal": "I usually have bread with butter for breakfast.",
                "ipa": "/aɪ ˈjuːʒuəli iːt brɛd ænd ˈbʌtər fɔːr ˈbrɛkfəst/",
                "grammarHint": "'bread' (bánh mì) và 'butter' (bơ) đều không đếm được nên không dùng 'a' và không thêm '-s'; dùng 'for breakfast'.",
                "hints": [
                    {
                        "en": "bread and butter",
                        "vi": "bánh mì với bơ",
                        "hintForm": "bread and butter",
                        "lemma": "bread and butter",
                        "hintVi": "bánh mì với bơ",
                        "lemmaVi": "bánh mì với bơ"
                    },
                    {
                        "en": "for breakfast",
                        "vi": "cho bữa sáng / vào bữa sáng",
                        "hintForm": "for breakfast",
                        "lemma": "for breakfast",
                        "hintVi": "cho bữa sáng / vào bữa sáng",
                        "lemmaVi": "cho bữa sáng / vào bữa sáng"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "I usually have bread and butter for breakfast."
                    },
                    {
                        "label": "Cách nói khác",
                        "en": "I usually eat bread with butter for breakfast."
                    }
                ],
                "keywords": [
                    "usually",
                    "eat",
                    "bread",
                    "butter",
                    "breakfast"
                ],
                "aiExplanation": {
                    "context_summary": "Chia sẻ món ăn sáng đơn giản, quen thuộc trong đời sống hàng ngày.",
                    "grammar_points": [
                        "'bread' và 'butter' là danh từ KHÔNG đếm được nên không dùng 'a bread' hay 'breads'.",
                        "Cụm tự nhiên khi nói ăn món gì vào bữa nào: 'eat/have + món ăn + for breakfast/lunch/dinner'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "I usually have bread and butter for breakfast.",
                            "note_vi": "Người bản xứ rất hay dùng 'have' thay cho 'eat' khi nói về bữa ăn."
                        },
                        {
                            "en": "I normally have toast and butter in the morning.",
                            "note_vi": "Nếu là bánh mì nướng lát, người bản xứ thường gọi là 'toast'."
                        }
                    ],
                    "pro_tip": "Nếu muốn đếm bánh mì trong tiếng Anh, hãy dùng đơn vị đo: 'a slice of bread' (một lát bánh mì) hoặc 'a loaf of bread' (một ổ bánh mì)."
                }
            },
            {
                "id": "st2_04_02",
                "context": "Tình huống 2/15 • Đi siêu thị (Kết hợp không đếm được & đếm được)",
                "stageTag": "Chặng 2: Mua sắm",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Phân biệt 'rice' (không đếm được, không -s) và 'eggs' (đếm được, có -s) sau 'some'.",
                "vi": "Chúng mình cần mua một ít gạo và trứng.",
                "sampleCasual": "We need to buy some rice and eggs.",
                "sampleFormal": "We need to buy some rice and some eggs.",
                "ipa": "/wiː niːd tuː baɪ sʌm raɪs ænd ɛɡz/",
                "grammarHint": "'some' đi được với cả danh từ không đếm được ('rice') lẫn danh từ đếm được số nhiều ('eggs').",
                "hints": [
                    {
                        "en": "need to buy",
                        "vi": "cần mua",
                        "hintForm": "need to buy",
                        "lemma": "need to buy",
                        "hintVi": "cần mua",
                        "lemmaVi": "cần mua"
                    },
                    {
                        "en": "some rice",
                        "vi": "một ít gạo",
                        "hintForm": "some rice",
                        "lemma": "some rice",
                        "hintVi": "một ít gạo",
                        "lemmaVi": "một ít gạo"
                    },
                    {
                        "en": "eggs",
                        "vi": "trứng",
                        "hintForm": "eggs",
                        "lemma": "egg",
                        "hintVi": "trứng",
                        "lemmaVi": "trứng"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "We need to get some rice and eggs."
                    }
                ],
                "keywords": [
                    "need",
                    "buy",
                    "some",
                    "rice",
                    "eggs"
                ],
                "aiExplanation": {
                    "context_summary": "Câu nói rất quen thuộc khi hai người bàn nhau mua đồ ăn ở chợ hoặc siêu thị.",
                    "grammar_points": [
                        "'rice' (gạo/cơm) không đếm được nên giữ nguyên, KHÔNG thêm '-s' thành 'rices'.",
                        "'egg' đếm được nên khi đi với 'some' bắt buộc dùng số nhiều 'eggs'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "We need to get some rice and eggs.",
                            "note_vi": "Trong văn nói đi chợ/siêu thị, 'get' cực kỳ tự nhiên thay cho 'buy'."
                        },
                        {
                            "en": "We need to pick up some rice and eggs.",
                            "note_vi": "'pick up' mang nghĩa ghé qua mua nhanh trên đường về."
                        }
                    ],
                    "pro_tip": "Ghi nhớ nhanh: 'some' dùng được cho cả 2 nhóm — nhưng phía sau phải chia đúng (không đếm được giữ nguyên: some rice; đếm được thêm -s: some eggs)."
                }
            },
            {
                "id": "st2_04_03",
                "context": "Tình huống 3/15 • Hỏi quầy lễ tân sân bay (Danh từ không đếm được hay nhầm)",
                "stageTag": "Chặng 2: Di chuyển",
                "level": "A1",
                "topic": "travel",
                "tense": "present",
                "form": "affirmative",
                "explanation": "'information' là danh từ không đếm được, không bao giờ thêm '-s' hay dùng 'an'.",
                "vi": "Mình cần một ít thông tin về chuyến bay.",
                "sampleCasual": "I need some information about the flight.",
                "sampleFormal": "I would like some information about the flight.",
                "ipa": "/aɪ niːd sʌm ˌɪnfərˈmeɪʃən əˈbaʊt ðə flaɪt/",
                "grammarHint": "'information' luôn ở dạng không đếm được (dùng 'some information', KHÔNG viết 'an information' hay 'informations').",
                "hints": [
                    {
                        "en": "some information",
                        "vi": "một ít thông tin",
                        "hintForm": "some information",
                        "lemma": "some information",
                        "hintVi": "một ít thông tin",
                        "lemmaVi": "một ít thông tin"
                    },
                    {
                        "en": "about the flight",
                        "vi": "về chuyến bay",
                        "hintForm": "about the flight",
                        "lemma": "about the flight",
                        "hintVi": "về chuyến bay",
                        "lemmaVi": "về chuyến bay"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Lịch sự hơn",
                        "en": "I'd like some information about the flight."
                    }
                ],
                "keywords": [
                    "need",
                    "some",
                    "information",
                    "about",
                    "flight"
                ],
                "aiExplanation": {
                    "context_summary": "Câu rất hữu ích khi hỏi nhân viên hàng không, lễ tân khách sạn hoặc tổng đài.",
                    "grammar_points": [
                        "'information' là một trong những danh từ không đếm được hay bị dùng sai nhất: tuyệt đối KHÔNG viết 'an information' hay 'informations'.",
                        "Dùng giới từ 'about' khi muốn nói 'về điều gì đó' ('about the flight')."
                    ],
                    "native_alternatives": [
                        {
                            "en": "I'd like some information about the flight.",
                            "note_vi": "Lịch sự, nhẹ nhàng hơn khi nói với nhân viên hỗ trợ."
                        },
                        {
                            "en": "Could you give me some information about the flight?",
                            "note_vi": "Dạng câu hỏi nhờ giúp đỡ rất lịch sự."
                        }
                    ],
                    "pro_tip": "Nhóm danh từ hay bị tưởng nhầm là đếm được nhưng thực chất KHÔNG đếm được: information, advice (lời khuyên), luggage (hành lý), furniture (nội thất)."
                }
            },
            {
                "id": "st2_04_04",
                "context": "Tình huống 4/15 • Báo lịch bận với đồng nghiệp (Phủ định với 'any')",
                "stageTag": "Chặng 2: Công việc",
                "level": "A1",
                "topic": "office",
                "tense": "present",
                "form": "negative",
                "explanation": "Dùng 'any' trong câu phủ định với danh từ không đếm được 'free time'.",
                "vi": "Sáng nay mình không có chút thời gian rảnh nào.",
                "sampleCasual": "I don't have any free time this morning.",
                "sampleFormal": "I do not have any free time this morning.",
                "ipa": "/aɪ doʊnt hæv ˈɛni friː taɪm ðɪs ˈmɔːrnɪŋ/",
                "grammarHint": "Trong câu phủ định, đổi 'some' thành 'any' trước danh từ không đếm được 'free time'; không dùng giới từ trước 'this morning'.",
                "hints": [
                    {
                        "en": "any free time",
                        "vi": "chút thời gian rảnh nào",
                        "hintForm": "any free time",
                        "lemma": "any free time",
                        "hintVi": "chút thời gian rảnh nào",
                        "lemmaVi": "chút thời gian rảnh nào"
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
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "I have no free time this morning."
                    }
                ],
                "keywords": [
                    "don't",
                    "have",
                    "any",
                    "free",
                    "time",
                    "morning"
                ],
                "aiExplanation": {
                    "context_summary": "Cách nói lịch sự và rõ ràng khi bạn kín lịch họp hoặc việc gấp trong buổi sáng.",
                    "grammar_points": [
                        "'time' (thời gian) là danh từ không đếm được, không dùng 'a free time'.",
                        "Trong câu phủ định, dùng 'don't have any + N' để nhấn mạnh không còn chút nào."
                    ],
                    "native_alternatives": [
                        {
                            "en": "I have no free time this morning.",
                            "note_vi": "Ngắn gọn, nhấn mạnh lịch rất kín."
                        },
                        {
                            "en": "I'm completely booked this morning.",
                            "note_vi": "Cách nói công sở cực kỳ tự nhiên ('Sáng nay lịch mình kín mít rồi')."
                        }
                    ],
                    "pro_tip": "Không dùng 'in' trước 'this morning' (tránh viết 'in this morning'). Chỉ cần nói gọn 'this morning'."
                }
            },
            {
                "id": "st2_04_05",
                "context": "Tình huống 5/15 • Trò chuyện làm quen (How many + people)",
                "stageTag": "Chặng 2: Nhịp sống",
                "level": "A1",
                "topic": "daily",
                "tense": "present",
                "form": "question",
                "explanation": "Dùng 'How many + people' vì 'people' là danh từ đếm được số nhiều.",
                "vi": "Gia đình bạn có bao nhiêu người?",
                "sampleCasual": "How many people are in your family?",
                "sampleFormal": "How many people are there in your family?",
                "ipa": "/haʊ ˈmɛni ˈpiːpəl ɑːr ɪn jʊr ˈfæməli/",
                "grammarHint": "Dùng 'How many' trước 'people' (số nhiều) và chia động từ To be số nhiều 'are'.",
                "hints": [
                    {
                        "en": "How many people",
                        "vi": "Bao nhiêu người",
                        "hintForm": "How many people",
                        "lemma": "how many people",
                        "hintVi": "Bao nhiêu người",
                        "lemmaVi": "Bao nhiêu người"
                    },
                    {
                        "en": "in your family",
                        "vi": "trong gia đình bạn",
                        "hintForm": "in your family",
                        "lemma": "in your family",
                        "hintVi": "trong gia đình bạn",
                        "lemmaVi": "trong gia đình bạn"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Đầy đủ chuẩn ngữ pháp",
                        "en": "How many people are there in your family?"
                    }
                ],
                "keywords": [
                    "how",
                    "many",
                    "people",
                    "are",
                    "family"
                ],
                "aiExplanation": {
                    "context_summary": "Câu hỏi giao tiếp cực kỳ phổ biến khi làm quen và hỏi thăm về gia đình nhau.",
                    "grammar_points": [
                        "'people' là danh từ đếm được số nhiều (số ít là 'person') nên dùng 'How many people' và động từ 'are'.",
                        "Trong văn nói tự nhiên có thể bỏ 'there' ('How many people are in your family?'), còn đầy đủ là 'are there'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "How many people are there in your family?",
                            "note_vi": "Đầy đủ cấu trúc 'How many ... are there?', rất chuẩn trong bài thi và văn viết."
                        },
                        {
                            "en": "How big is your family?",
                            "note_vi": "Cách hỏi thân mật khác của người bản xứ."
                        }
                    ],
                    "pro_tip": "Tránh nói 'How many peoples' hoặc 'How much people'. Luôn là 'How many people are...'."
                }
            },
            {
                "id": "st2_04_06",
                "context": "Tình huống 6/15 • Hỏi thói quen uống cà phê (Đếm qua đơn vị đo)",
                "stageTag": "Chặng 2: Ăn uống",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "question",
                "explanation": "'coffee' không đếm được nhưng 'cups of coffee' đếm được nên dùng 'How many'.",
                "vi": "Mỗi ngày bạn uống mấy tách cà phê?",
                "sampleCasual": "How many cups of coffee do you drink every day?",
                "sampleFormal": "How many cups of coffee do you have each day?",
                "ipa": "/haʊ ˈmɛni kʌps ʌv ˈkɔːfi duː juː drɪŋk ˈɛvri deɪ/",
                "grammarHint": "Hỏi số tách dùng 'How many cups of coffee' + 'do you drink' + 'every day'.",
                "hints": [
                    {
                        "en": "cups of coffee",
                        "vi": "tách cà phê",
                        "hintForm": "cups of coffee",
                        "lemma": "cups of coffee",
                        "hintVi": "tách cà phê",
                        "lemmaVi": "tách cà phê"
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
                "alternatives": [
                    {
                        "label": "Gọn hơn",
                        "en": "How many cups of coffee do you drink a day?"
                    },
                    {
                        "label": "Tự nhiên khác",
                        "en": "How many cups of coffee do you have every day?"
                    }
                ],
                "keywords": [
                    "how",
                    "many",
                    "cups",
                    "coffee",
                    "drink",
                    "day"
                ],
                "aiExplanation": {
                    "context_summary": "Câu hỏi mở chuyện rất tự nhiên giữa đồng nghiệp văn phòng hoặc bạn bè thích cà phê.",
                    "grammar_points": [
                        "Bình thường 'coffee' không đếm được, nhưng khi gắn đơn vị chứa 'cups of' thì danh từ chính là 'cups' (đếm được số nhiều) → dùng 'How many cups of coffee'.",
                        "Đảo trợ động từ 'do' trước chủ ngữ 'you': 'do you drink'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "How many cups of coffee do you drink a day?",
                            "note_vi": "'a day' ngắn gọn và cực kỳ phổ biến trong văn nói thay cho 'every day'."
                        },
                        {
                            "en": "How much coffee do you drink a day?",
                            "note_vi": "Nếu hỏi lượng cà phê nói chung (không hỏi số tách) thì dùng 'How much coffee'."
                        }
                    ],
                    "pro_tip": "Mẹo đếm chất lỏng cực dễ: a glass of water (1 ly nước), a bottle of milk (1 chai sữa), two cups of coffee (2 tách cà phê)."
                }
            },
            {
                "id": "st2_04_07",
                "context": "Tình huống 7/15 • Mua trái cây ngoài chợ (How many + oranges)",
                "stageTag": "Chặng 2: Mua sắm",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "question",
                "explanation": "Hỏi số lượng trái cây đếm được bằng 'How many + N-s/es'.",
                "vi": "Bạn muốn mua mấy quả cam?",
                "sampleCasual": "How many oranges do you want to buy?",
                "sampleFormal": "How many oranges would you like to buy?",
                "ipa": "/haʊ ˈmɛni ˈɔːrɪndʒɪz duː juː wɑːnt tuː baɪ/",
                "grammarHint": "'orange' là danh từ đếm được nên phải thêm '-s' thành 'oranges' sau 'How many'.",
                "hints": [
                    {
                        "en": "How many oranges",
                        "vi": "Mấy quả cam",
                        "hintForm": "How many oranges",
                        "lemma": "how many oranges",
                        "hintVi": "Mấy quả cam",
                        "lemmaVi": "Mấy quả cam"
                    },
                    {
                        "en": "want to buy",
                        "vi": "muốn mua",
                        "hintForm": "want to buy",
                        "lemma": "want to buy",
                        "hintVi": "muốn mua",
                        "lemmaVi": "muốn mua"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Ngắn gọn hơn",
                        "en": "How many oranges do you want?"
                    },
                    {
                        "label": "Lịch sự hơn",
                        "en": "How many oranges would you like?"
                    }
                ],
                "keywords": [
                    "how",
                    "many",
                    "oranges",
                    "want",
                    "buy"
                ],
                "aiExplanation": {
                    "context_summary": "Câu hỏi thực tế khi đi chợ/siêu thị cùng bạn hoặc khi nhân viên bán hàng hỏi khách.",
                    "grammar_points": [
                        "Sau 'How many', danh từ đếm được LUÔN ở dạng số nhiều ('oranges').",
                        "Cấu trúc câu hỏi với động từ thường: 'How many + N(s/es) + do you want to buy?'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "How many oranges do you want?",
                            "note_vi": "Trong cửa hàng thì không nhất thiết phải nói thêm 'to buy', rất gọn."
                        },
                        {
                            "en": "How many oranges would you like?",
                            "note_vi": "Câu nhân viên bán hàng hay dùng để hỏi khách một cách lịch sự."
                        }
                    ],
                    "pro_tip": "Chú ý phát âm số nhiều của 'orange': thêm 1 âm tiết thành /ˈɔːrɪndʒɪz/ (o-rin-jiz)."
                }
            },
            {
                "id": "st2_04_08",
                "context": "Tình huống 8/15 • Trò chuyện công sở (How many + emails)",
                "stageTag": "Chặng 2: Công việc",
                "level": "A1",
                "topic": "office",
                "tense": "present",
                "form": "question",
                "explanation": "Hỏi số lượng thư điện tử nhận được mỗi ngày với 'How many emails'.",
                "vi": "Mỗi ngày bạn nhận được bao nhiêu email?",
                "sampleCasual": "How many emails do you get every day?",
                "sampleFormal": "How many emails do you receive every day?",
                "ipa": "/haʊ ˈmɛni ˈiːmeɪlz duː juː ɡɛt ˈɛvri deɪ/",
                "grammarHint": "'email' đếm được nên dùng 'How many emails' + 'do you get / receive'.",
                "hints": [
                    {
                        "en": "emails",
                        "vi": "các email / thư điện tử",
                        "hintForm": "emails",
                        "lemma": "email",
                        "hintVi": "các email / thư điện tử",
                        "lemmaVi": "thư điện tử, email"
                    },
                    {
                        "en": "get / receive",
                        "vi": "nhận được",
                        "hintForm": "get / receive",
                        "lemma": "get / receive",
                        "hintVi": "nhận được",
                        "lemmaVi": "nhận được"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Gọn hơn",
                        "en": "How many emails do you get a day?"
                    }
                ],
                "keywords": [
                    "how",
                    "many",
                    "emails",
                    "get",
                    "every",
                    "day"
                ],
                "aiExplanation": {
                    "context_summary": "Câu hỏi thăm khối lượng công việc quen thuộc của dân văn phòng.",
                    "grammar_points": [
                        "'email' là danh từ đếm được khi chỉ từng bức thư cụ thể → 'How many emails'.",
                        "Trong giao tiếp đời thường, 'get' rất tự nhiên; trong văn phong lịch sự có thể dùng 'receive'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "How many emails do you get a day?",
                            "note_vi": "Ngắn gọn, tự nhiên nhất khi nói chuyện với đồng nghiệp."
                        },
                        {
                            "en": "How many emails do you usually get in a day?",
                            "note_vi": "Thêm 'usually' để hỏi mức trung bình hàng ngày."
                        }
                    ],
                    "pro_tip": "Người Việt hay quên thêm '-s' vào 'emails' sau 'How many'. Hãy nhớ: sau 'How many' là số nhiều 100%."
                }
            },
            {
                "id": "st2_04_09",
                "context": "Tình huống 9/15 • Hỏi lịch làm việc (How many + days)",
                "stageTag": "Chặng 2: Công việc",
                "level": "A1",
                "topic": "office",
                "tense": "present",
                "form": "question",
                "explanation": "Dùng 'How many days a week' để hỏi số ngày làm việc trong tuần.",
                "vi": "Một tuần bạn làm việc mấy ngày?",
                "sampleCasual": "How many days a week do you work?",
                "sampleFormal": "How many days per week do you work?",
                "ipa": "/haʊ ˈmɛni deɪz ə wiːk duː juː wɜːrk/",
                "grammarHint": "Cụm rất tự nhiên: 'How many days a week + do you + V?' (hoặc đặt 'a week' ở cuối câu).",
                "hints": [
                    {
                        "en": "How many days a week",
                        "vi": "Mấy ngày một tuần",
                        "hintForm": "How many days a week",
                        "lemma": "how many days a week",
                        "hintVi": "Mấy ngày một tuần",
                        "lemmaVi": "Mấy ngày một tuần"
                    },
                    {
                        "en": "work",
                        "vi": "làm việc",
                        "hintForm": "work",
                        "lemma": "work",
                        "hintVi": "làm việc",
                        "lemmaVi": "làm việc"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Đặt cuối câu",
                        "en": "How many days do you work a week?"
                    },
                    {
                        "label": "Cách nói khác",
                        "en": "How many days do you work every week?"
                    }
                ],
                "keywords": [
                    "how",
                    "many",
                    "days",
                    "week",
                    "work"
                ],
                "aiExplanation": {
                    "context_summary": "Câu hỏi tự nhiên khi tìm hiểu lịch làm việc hoặc lịch học của bạn bè, đồng nghiệp.",
                    "grammar_points": [
                        "'day' là danh từ đếm được → dùng 'How many days'.",
                        "Cụm 'a week' (một tuần) có thể đi liền sau 'days' ('How many days a week do you work?') hoặc đặt cuối câu ('How many days do you work a week?')."
                    ],
                    "native_alternatives": [
                        {
                            "en": "How many days do you work a week?",
                            "note_vi": "Trật tự quen thuộc với người mới học, hoàn toàn chuẩn xác."
                        },
                        {
                            "en": "How many days a week do you go to the office?",
                            "note_vi": "Rất hay dùng để hỏi lịch làm việc tại văn phòng (hybrid/WFH)."
                        }
                    ],
                    "pro_tip": "Cụm 'How many days a week...?' và 'How many hours a day...?' là 2 mẫu hỏi cực kỳ thông dụng nên học thuộc nguyên cụm."
                }
            },
            {
                "id": "st2_04_10",
                "context": "Tình huống 10/15 • Hỏi thói quen sức khỏe (How much + water)",
                "stageTag": "Chặng 2: Nhịp sống",
                "level": "A1",
                "topic": "daily",
                "tense": "present",
                "form": "question",
                "explanation": "Dùng 'How much' trước danh từ chất lỏng không đếm được 'water'.",
                "vi": "Mỗi ngày bạn uống bao nhiêu nước?",
                "sampleCasual": "How much water do you drink every day?",
                "sampleFormal": "How much water do you drink per day?",
                "ipa": "/haʊ mʌtʃ ˈwɔːtər duː juː drɪŋk ˈɛvri deɪ/",
                "grammarHint": "'water' không đếm được nên bắt buộc dùng 'How much water' (KHÔNG dùng 'How many').",
                "hints": [
                    {
                        "en": "How much water",
                        "vi": "Bao nhiêu nước",
                        "hintForm": "How much water",
                        "lemma": "how much water",
                        "hintVi": "Bao nhiêu nước",
                        "lemmaVi": "Bao nhiêu nước"
                    },
                    {
                        "en": "drink",
                        "vi": "uống",
                        "hintForm": "drink",
                        "lemma": "drink",
                        "hintVi": "uống",
                        "lemmaVi": "uống"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Gọn hơn",
                        "en": "How much water do you drink a day?"
                    }
                ],
                "keywords": [
                    "how",
                    "much",
                    "water",
                    "drink",
                    "day"
                ],
                "aiExplanation": {
                    "context_summary": "Câu hỏi quan tâm sức khỏe quen thuộc giữa bạn bè và đồng nghiệp.",
                    "grammar_points": [
                        "'water' (nước) là chất lỏng không đếm được → bắt buộc dùng 'How much water'.",
                        "Câu hỏi Hiện tại đơn với chủ ngữ 'you': 'How much + N + do you + V?'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "How much water do you drink a day?",
                            "note_vi": "Ngắn gọn, tự nhiên trong văn nói."
                        },
                        {
                            "en": "How many glasses of water do you drink a day?",
                            "note_vi": "Nếu đổi sang hỏi 'mấy ly nước' thì lại dùng 'How many glasses of water'."
                        }
                    ],
                    "pro_tip": "Đặt câu 6 và câu 10 cạnh nhau để nhớ chắc quy tắc: 'How many cups of coffee...' (đếm tách) vs. 'How much water...' (hỏi lượng chất lỏng)."
                }
            },
            {
                "id": "st2_04_11",
                "context": "Tình huống 11/15 • Pha đồ uống cho bạn (How much + sugar)",
                "stageTag": "Chặng 2: Ăn uống",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "question",
                "explanation": "Dùng 'How much sugar' vì 'sugar' (đường) là danh từ không đếm được.",
                "vi": "Bạn muốn bao nhiêu đường trong cà phê?",
                "sampleCasual": "How much sugar do you want in your coffee?",
                "sampleFormal": "How much sugar would you like in your coffee?",
                "ipa": "/haʊ mʌtʃ ˈʃʊɡər duː juː wɑːnt ɪn jʊr ˈkɔːfi/",
                "grammarHint": "'sugar' không đếm được nên dùng 'How much sugar'; 'trong cà phê của bạn' là 'in your coffee'.",
                "hints": [
                    {
                        "en": "How much sugar",
                        "vi": "Bao nhiêu đường",
                        "hintForm": "How much sugar",
                        "lemma": "how much sugar",
                        "hintVi": "Bao nhiêu đường",
                        "lemmaVi": "Bao nhiêu đường"
                    },
                    {
                        "en": "in your coffee",
                        "vi": "trong cà phê của bạn",
                        "hintForm": "in your coffee",
                        "lemma": "in your coffee",
                        "hintVi": "trong cà phê của bạn",
                        "lemmaVi": "trong cà phê của bạn"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Chuẩn bản xứ",
                        "en": "How much sugar do you take in your coffee?"
                    }
                ],
                "keywords": [
                    "how",
                    "much",
                    "sugar",
                    "want",
                    "coffee"
                ],
                "aiExplanation": {
                    "context_summary": "Câu hỏi rất lịch sự và tự nhiên khi pha cà phê hoặc gọi đồ uống hộ bạn bè.",
                    "grammar_points": [
                        "'sugar' (đường) là chất hạt mịn không đếm được → dùng 'How much sugar'.",
                        "Giới từ 'in' dùng cho thứ pha trộn bên trong đồ uống ('in your coffee')."
                    ],
                    "native_alternatives": [
                        {
                            "en": "How much sugar would you like in your coffee?",
                            "note_vi": "Lịch sự hơn khi mời khách hoặc đồng nghiệp."
                        },
                        {
                            "en": "How much sugar do you take in your coffee?",
                            "note_vi": "Người bản xứ rất hay dùng động từ 'take' khi hỏi thói quen thêm đường/sữa vào trà, cà phê."
                        }
                    ],
                    "pro_tip": "Chú ý phát âm 'sugar' là /ˈʃʊɡər/ (âm đầu 'sh' nặng, không đọc là 'su-gơ')."
                }
            },
            {
                "id": "st2_04_12",
                "context": "Tình huống 12/15 • Kiểm tra giờ trước khi đi (How much + time)",
                "stageTag": "Chặng 2: Nhịp sống",
                "level": "A1",
                "topic": "daily",
                "tense": "present",
                "form": "question",
                "explanation": "Dùng 'How much time' với cụm 'have left' (còn lại).",
                "vi": "Chúng ta còn bao nhiêu thời gian?",
                "sampleCasual": "How much time do we have left?",
                "sampleFormal": "How much time do we have?",
                "ipa": "/haʊ mʌtʃ taɪm duː wiː hæv lɛft/",
                "grammarHint": "'time' không đếm được nên dùng 'How much time'; thêm 'left' ở cuối mang nghĩa 'còn lại'.",
                "hints": [
                    {
                        "en": "How much time",
                        "vi": "Bao nhiêu thời gian",
                        "hintForm": "How much time",
                        "lemma": "how much time",
                        "hintVi": "Bao nhiêu thời gian",
                        "lemmaVi": "Bao nhiêu thời gian"
                    },
                    {
                        "en": "have left",
                        "vi": "còn lại",
                        "hintForm": "have left",
                        "lemma": "have left",
                        "hintVi": "còn lại",
                        "lemmaVi": "còn lại"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Ngắn gọn hơn",
                        "en": "How much time do we have?"
                    }
                ],
                "keywords": [
                    "how",
                    "much",
                    "time",
                    "have",
                    "left"
                ],
                "aiExplanation": {
                    "context_summary": "Câu cửa miệng cực kỳ thông dụng khi sắp tới giờ họp, giờ ra sân bay hoặc giờ làm bài.",
                    "grammar_points": [
                        "'time' (thời gian) không đếm được → dùng 'How much time' (KHÔNG dùng 'How many time').",
                        "Thêm 'left' ở cuối câu ('do we have left?') để diễn tả nghĩa 'còn lại bao nhiêu'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "How much time do we have?",
                            "note_vi": "Ngắn gọn, bỏ 'left' vẫn hiểu rõ trong ngữ cảnh."
                        },
                        {
                            "en": "How much time is left?",
                            "note_vi": "Nhấn mạnh 'Còn lại bao nhiêu thời gian nữa?'."
                        }
                    ],
                    "pro_tip": "Phân biệt: 'How much time?' (bao nhiêu thời gian — không đếm được) vs. 'How many times?' (mấy lần — đếm được)."
                }
            },
            {
                "id": "st2_04_13",
                "context": "Tình huống 13/15 • Hỏi về chi tiêu hàng tuần (How much + money)",
                "stageTag": "Chặng 2: Nhịp sống",
                "level": "A1",
                "topic": "daily",
                "tense": "present",
                "form": "question",
                "explanation": "'money' không đếm được nên dùng 'How much money'; cấu trúc 'spend money on sth'.",
                "vi": "Mỗi tuần bạn tiêu bao nhiêu tiền cho đồ ăn?",
                "sampleCasual": "How much money do you spend on food every week?",
                "sampleFormal": "How much money do you spend on food per week?",
                "ipa": "/haʊ mʌtʃ ˈmʌni duː juː spɛnd ɑːn fuːd ˈɛvri wiːk/",
                "grammarHint": "'money' là danh từ không đếm được → 'How much money'; nhớ giới từ 'on' trong 'spend ... on food'.",
                "hints": [
                    {
                        "en": "How much money",
                        "vi": "Bao nhiêu tiền",
                        "hintForm": "How much money",
                        "lemma": "how much money",
                        "hintVi": "Bao nhiêu tiền",
                        "lemmaVi": "Bao nhiêu tiền"
                    },
                    {
                        "en": "spend ... on food",
                        "vi": "tiêu ... cho đồ ăn",
                        "hintForm": "spend ... on food",
                        "lemma": "spend ... on food",
                        "hintVi": "tiêu ... cho đồ ăn",
                        "lemmaVi": "tiêu ... cho đồ ăn"
                    },
                    {
                        "en": "every week",
                        "vi": "mỗi tuần",
                        "hintForm": "every week",
                        "lemma": "every week",
                        "hintVi": "mỗi tuần",
                        "lemmaVi": "mỗi tuần"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "How much do you spend on food every week?"
                    },
                    {
                        "label": "Gọn hơn",
                        "en": "How much money do you spend on food a week?"
                    }
                ],
                "keywords": [
                    "how",
                    "much",
                    "money",
                    "spend",
                    "food",
                    "week"
                ],
                "aiExplanation": {
                    "context_summary": "Câu hỏi quen thuộc khi trò chuyện với bạn bè về chi phí sinh hoạt hàng tuần.",
                    "grammar_points": [
                        "'money' (tiền bạc nói chung) luôn là danh từ KHÔNG đếm được → bắt buộc dùng 'How much money' (chỉ đơn vị tiền tệ như 'dollars' mới đếm được).",
                        "Cấu trúc cố định: 'spend (money/time) ON + danh từ' (chi tiêu cho cái gì)."
                    ],
                    "native_alternatives": [
                        {
                            "en": "How much do you spend on food every week?",
                            "note_vi": "Trong văn nói, có thể bỏ chữ 'money' vì động từ 'spend' đã ngầm hiểu là tiêu tiền."
                        },
                        {
                            "en": "How much do you usually spend on food a week?",
                            "note_vi": "Thêm 'usually' để hỏi mức chi tiêu trung bình."
                        }
                    ],
                    "pro_tip": "Nhớ dùng giới từ 'on' sau 'spend' ('spend money on food'), không dùng 'for'."
                }
            },
            {
                "id": "st2_04_14",
                "context": "Tình huống 14/15 • Hỏi giá 1 món đồ (How much is...?)",
                "stageTag": "Chặng 2: Mua sắm",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "question",
                "explanation": "Hỏi giá của 1 món đồ số ít bằng 'How much is + N (số ít)?'.",
                "vi": "Chiếc áo sơ mi này giá bao nhiêu?",
                "sampleCasual": "How much is this shirt?",
                "sampleFormal": "How much does this shirt cost?",
                "ipa": "/haʊ mʌtʃ ɪz ðɪs ʃɜːrt/",
                "grammarHint": "Hỏi giá 1 món đồ số ít: 'How much is this + N?' (hoặc 'How much does this + N + cost?').",
                "hints": [
                    {
                        "en": "How much is...",
                        "vi": "... giá bao nhiêu?",
                        "hintForm": "How much is...",
                        "lemma": "how much is",
                        "hintVi": "... giá bao nhiêu?",
                        "lemmaVi": "... giá bao nhiêu?"
                    },
                    {
                        "en": "this shirt",
                        "vi": "chiếc áo sơ mi này",
                        "hintForm": "this shirt",
                        "lemma": "this shirt",
                        "hintVi": "chiếc áo sơ mi này",
                        "lemmaVi": "chiếc áo sơ mi này"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Cách hỏi khác",
                        "en": "How much does this shirt cost?"
                    }
                ],
                "keywords": [
                    "how",
                    "much",
                    "is",
                    "this",
                    "shirt"
                ],
                "aiExplanation": {
                    "context_summary": "Câu hỏi mua sắm thiết yếu nhất mọi người học tiếng Anh đều cần dùng.",
                    "grammar_points": [
                        "Hỏi giá 1 món đồ số ít ('this shirt') dùng 'How much IS + danh từ số ít?'.",
                        "Cấu trúc tương đương dùng động từ thường: 'How much does this shirt cost?'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "How much does this shirt cost?",
                            "note_vi": "Đầy đủ và rõ nghĩa hơn một chút."
                        },
                        {
                            "en": "Excuse me, how much is this shirt?",
                            "note_vi": "Thêm 'Excuse me' ở đầu để hỏi nhân viên bán hàng thật lịch sự."
                        }
                    ],
                    "pro_tip": "Tránh nói 'How much is this shirt cost?' (bị dư 'is'). Hãy chọn 1 trong 2: 'How much IS this shirt?' HOẶC 'How much DOES this shirt cost?'."
                }
            },
            {
                "id": "st2_04_15",
                "context": "Tình huống 15/15 • Hỏi giá đồ số nhiều (How much are...?)",
                "stageTag": "Chặng 2: Mua sắm",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "question",
                "explanation": "Hỏi giá đồ số nhiều (như đôi giày 'shoes') bằng 'How much are + N (số nhiều)?'.",
                "vi": "Đôi giày này giá bao nhiêu?",
                "sampleCasual": "How much are these shoes?",
                "sampleFormal": "How much do these shoes cost?",
                "ipa": "/haʊ mʌtʃ ɑːr ðiːz ʃuːz/",
                "grammarHint": "'shoes' là danh từ số nhiều nên phải dùng 'How much ARE these shoes?' (KHÔNG dùng 'is').",
                "hints": [
                    {
                        "en": "How much are...",
                        "vi": "... giá bao nhiêu? (số nhiều)",
                        "hintForm": "How much are...",
                        "lemma": "how much are",
                        "hintVi": "... giá bao nhiêu? (số nhiều)",
                        "lemmaVi": "... giá bao nhiêu? (số nhiều)"
                    },
                    {
                        "en": "these shoes",
                        "vi": "đôi giày này",
                        "hintForm": "these shoes",
                        "lemma": "these shoes",
                        "hintVi": "đôi giày này",
                        "lemmaVi": "đôi giày này"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Cách hỏi khác",
                        "en": "How much do these shoes cost?"
                    },
                    {
                        "label": "Dùng 'pair of'",
                        "en": "How much is this pair of shoes?"
                    }
                ],
                "keywords": [
                    "how",
                    "much",
                    "are",
                    "these",
                    "shoes"
                ],
                "aiExplanation": {
                    "context_summary": "Câu hỏi giá cực kỳ thông dụng khi mua giày dép, quần áo, kính mắt hoặc nhiều món đồ cùng lúc.",
                    "grammar_points": [
                        "Với đồ vật số nhiều ('these shoes', 'these apples', 'these pants'), phải chia động từ số nhiều 'ARE' → 'How much are these shoes?'.",
                        "Nếu dùng động từ 'cost', chia số nhiều với 'do': 'How much do these shoes cost?'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "How much do these shoes cost?",
                            "note_vi": "Dùng động từ 'cost', hoàn toàn tương đương."
                        },
                        {
                            "en": "How much is this pair of shoes?",
                            "note_vi": "Khi thêm 'pair of' (một đôi), chủ ngữ là 'pair' (số ít) nên dùng 'is'."
                        }
                    ],
                    "pro_tip": "Phân biệt nhanh câu 14 & 15: 1 cái dùng 'How much IS this...?' — từ 2 cái hoặc đồ đi theo đôi (shoes, glasses, pants) dùng 'How much ARE these...?'."
                }
            }
        ]
    },
    {
        "id": "struct_quantifiers_a1",
        "number": 11,
        "stageId": "stage_2",
        "stage": "Chặng 2: Nhịp sống, Ăn uống & Mua sắm",
        "orderInStage": 5,
        "level": "A1",
        "topics": [
            "food_shop",
            "daily",
            "office",
            "travel"
        ],
        "title": "Lượng từ (a lot of / a little / a few / not much / not many)",
        "shortName": "Lượng từ (Quantifiers)",
        "formula": "a lot of + N  |  a few + N (đếm được)  |  a little + N (không đếm được)  |  not many / not much / not any",
        "description": "Diễn tả số lượng nhiều, một ít hay không có chút nào trong ăn uống, mua sắm và sinh hoạt hằng ngày một cách tự nhiên.",
        "tips": [
            "'a lot of' (hoặc 'lots of') dùng được cho cả danh từ đếm được số nhiều lẫn danh từ không đếm được trong câu khẳng định.",
            "'a few' (một vài) đi với danh từ đếm được số nhiều; 'a little' (một ít, một chút) đi với danh từ không đếm được.",
            "Trong câu phủ định, dùng 'not many + N số nhiều' và 'not much + N không đếm được' (hoặc 'not any' cho cả hai)."
        ],
        "requiredPatterns": [],
        "situations": [
            {
                "id": "st2_05_01",
                "context": "Tình huống 1/15 • Nhận xét quán xá đông khách (a lot of + đếm được)",
                "stageTag": "Chặng 2: Ăn uống",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Dùng 'a lot of' trước danh từ đếm được số nhiều 'customers'.",
                "vi": "Quán cà phê này lúc nào cũng có rất nhiều khách.",
                "sampleCasual": "This coffee shop always has a lot of customers.",
                "sampleFormal": "This cafe always has many customers.",
                "ipa": "/ðɪs ˈkɔːfi ʃɑːp ˈɔːlweɪz hæz ə lɑːt ʌv ˈkʌstəmərz/",
                "grammarHint": "'always' đứng trước 'has'; dùng 'a lot of customers' (nhớ thêm '-s' vào 'customers').",
                "hints": [
                    {
                        "en": "always has",
                        "vi": "lúc nào cũng có",
                        "hintForm": "always has",
                        "lemma": "always has",
                        "hintVi": "lúc nào cũng có",
                        "lemmaVi": "lúc nào cũng có"
                    },
                    {
                        "en": "a lot of customers",
                        "vi": "rất nhiều khách hàng",
                        "hintForm": "a lot of customers",
                        "lemma": "a lot of customers",
                        "hintVi": "rất nhiều khách hàng",
                        "lemmaVi": "rất nhiều khách hàng"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "This cafe always has lots of customers."
                    },
                    {
                        "label": "Cách nói khác",
                        "en": "This coffee shop always has many customers."
                    }
                ],
                "keywords": [
                    "coffee",
                    "shop",
                    "always",
                    "has",
                    "lot",
                    "customers"
                ],
                "aiExplanation": {
                    "context_summary": "Nhận xét về một quán cà phê đông khách, nổi tiếng trong khu vực.",
                    "grammar_points": [
                        "'a lot of' rất tự nhiên trong câu khẳng định văn nói và đi được với danh từ đếm được số nhiều ('customers').",
                        "Trạng từ tần suất 'always' đứng trước động từ 'has'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "This cafe always has lots of customers.",
                            "note_vi": "'lots of' mang nghĩa tương đương 'a lot of', nghe thân mật và tự nhiên."
                        },
                        {
                            "en": "This coffee shop is always packed.",
                            "note_vi": "Cách nói cực kỳ bản xứ ('Quán này lúc nào cũng đông nghịt khách')."
                        }
                    ],
                    "pro_tip": "Trong giao tiếp khẳng định hàng ngày, người bản xứ thích dùng 'a lot of' hơn 'many' (This shop has a lot of customers)."
                }
            },
            {
                "id": "st2_05_02",
                "context": "Tình huống 2/15 • Thói quen tốt cho sức khỏe (a lot of + không đếm được)",
                "stageTag": "Chặng 2: Nhịp sống",
                "level": "A1",
                "topic": "daily",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Dùng 'a lot of' trước danh từ không đếm được 'water'.",
                "vi": "Mỗi ngày mình uống rất nhiều nước.",
                "sampleCasual": "I drink a lot of water every day.",
                "sampleFormal": "I drink a lot of water each day.",
                "ipa": "/aɪ drɪŋk ə lɑːt ʌv ˈwɔːtər ˈɛvri deɪ/",
                "grammarHint": "'water' không đếm được nên không thêm '-s'; dùng 'a lot of water' (KHÔNG dùng 'many water').",
                "hints": [
                    {
                        "en": "a lot of water",
                        "vi": "rất nhiều nước",
                        "hintForm": "a lot of water",
                        "lemma": "a lot of water",
                        "hintVi": "rất nhiều nước",
                        "lemmaVi": "rất nhiều nước"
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
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "I drink lots of water every day."
                    }
                ],
                "keywords": [
                    "drink",
                    "lot",
                    "water",
                    "every",
                    "day"
                ],
                "aiExplanation": {
                    "context_summary": "Chia sẻ thói quen uống đủ nước mỗi ngày.",
                    "grammar_points": [
                        "'a lot of' dùng tốt cho cả danh từ không đếm được như 'water', 'coffee', 'time', 'money'.",
                        "Tuyệt đối không dùng 'many water' hay 'waters'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "I drink lots of water every day.",
                            "note_vi": "'lots of' ngắn gọn, rất hay dùng trong văn nói."
                        },
                        {
                            "en": "I drink plenty of water every day.",
                            "note_vi": "'plenty of' mang sắc thái tích cực ('uống dư dả/đủ nhiều nước')."
                        }
                    ],
                    "pro_tip": "Mẹo an toàn: Trong câu khẳng định, nếu phân vân chưa kịp nhớ danh từ đó đếm được hay không, dùng 'a lot of' luôn đúng!"
                }
            },
            {
                "id": "st2_05_03",
                "context": "Tình huống 3/15 • Báo tình hình công việc (a lot of + work)",
                "stageTag": "Chặng 2: Công việc",
                "level": "A1",
                "topic": "office",
                "tense": "present",
                "form": "affirmative",
                "explanation": "'work' (công việc nói chung) là danh từ không đếm được nên đi với 'a lot of'.",
                "vi": "Hôm nay cô ấy có rất nhiều việc phải làm.",
                "sampleCasual": "She has a lot of work to do today.",
                "sampleFormal": "She has a great deal of work to do today.",
                "ipa": "/ʃiː hæz ə lɑːt ʌv wɜːrk tuː duː təˈdeɪ/",
                "grammarHint": "'work' không đếm được (không thêm '-s'); dùng cụm 'a lot of work to do' (rất nhiều việc để làm).",
                "hints": [
                    {
                        "en": "a lot of work",
                        "vi": "rất nhiều công việc",
                        "hintForm": "a lot of work",
                        "lemma": "a lot of work",
                        "hintVi": "rất nhiều công việc",
                        "lemmaVi": "rất nhiều công việc"
                    },
                    {
                        "en": "to do today",
                        "vi": "phải làm hôm nay",
                        "hintForm": "to do today",
                        "lemma": "to do today",
                        "hintVi": "phải làm hôm nay",
                        "lemmaVi": "phải làm hôm nay"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "She has lots of work to do today."
                    }
                ],
                "keywords": [
                    "she",
                    "has",
                    "lot",
                    "work",
                    "today"
                ],
                "aiExplanation": {
                    "context_summary": "Giải thích với đồng nghiệp rằng ai đó đang rất bận rộn trong ngày.",
                    "grammar_points": [
                        "'work' (công việc) là danh từ không đếm được → dùng 'a lot of work' (KHÔNG viết 'many works').",
                        "Cấu trúc 'have + danh từ + to do' diễn tả việc cần làm."
                    ],
                    "native_alternatives": [
                        {
                            "en": "She has lots of work to do today.",
                            "note_vi": "Thân mật, tự nhiên trong văn phòng."
                        },
                        {
                            "en": "She has a lot on her plate today.",
                            "note_vi": "Thành ngữ công sở cực kỳ tự nhiên ('Hôm nay cô ấy ngập đầu trong việc')."
                        }
                    ],
                    "pro_tip": "Phân biệt 'job' (đếm được: a job, many jobs) và 'work' (không đếm được: a lot of work, much work)."
                }
            },
            {
                "id": "st2_05_04",
                "context": "Tình huống 4/15 • Kể về mối quan hệ bạn bè (a few + đếm được)",
                "stageTag": "Chặng 2: Nhịp sống",
                "level": "A1",
                "topic": "daily",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Dùng 'a few' (một vài) trước danh từ đếm được số nhiều 'close friends'.",
                "vi": "Mình có vài người bạn thân ở Hà Nội.",
                "sampleCasual": "I have a few close friends in Hanoi.",
                "sampleFormal": "I have several close friends in Hanoi.",
                "ipa": "/aɪ hæv ə fjuː kloʊz frɛndz ɪn həˈnɔɪ/",
                "grammarHint": "'a few' luôn đi với danh từ đếm được số nhiều ('close friends', nhớ thêm '-s').",
                "hints": [
                    {
                        "en": "a few",
                        "vi": "một vài (đếm được)",
                        "hintForm": "a few",
                        "lemma": "few",
                        "hintVi": "một vài (đếm được)",
                        "lemmaVi": "ít, một vài"
                    },
                    {
                        "en": "close friends",
                        "vi": "bạn thân",
                        "hintForm": "close friends",
                        "lemma": "close friends",
                        "hintVi": "bạn thân",
                        "lemmaVi": "bạn thân"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "I have a few good friends in Hanoi."
                    }
                ],
                "keywords": [
                    "have",
                    "few",
                    "close",
                    "friends",
                    "hanoi"
                ],
                "aiExplanation": {
                    "context_summary": "Chia sẻ tự nhiên về vòng bạn bè thân thiết khi trò chuyện làm quen.",
                    "grammar_points": [
                        "'a few' dùng cho danh từ đếm được số nhiều ('friends'), mang nghĩa tích cực ('có một vài người bạn').",
                        "Cụm từ tự nhiên chỉ bạn thân: 'close friends' hoặc 'good friends'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "I have a few good friends in Hanoi.",
                            "note_vi": "'good friends' cũng rất hay dùng để chỉ bạn thân."
                        },
                        {
                            "en": "I've got a few close friends in Hanoi.",
                            "note_vi": "Cách nói phổ biến ở Anh-Anh (UK)."
                        }
                    ],
                    "pro_tip": "Nhớ phân biệt: 'a few' (có 'a' = có một vài, đủ dùng) vs. 'few' (không 'a' = rất ít, hầu như không có)."
                }
            },
            {
                "id": "st2_05_05",
                "context": "Tình huống 5/15 • Đi chợ nấu ăn (a few more + đếm được)",
                "stageTag": "Chặng 2: Mua sắm",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Dùng 'a few' trước danh từ số nhiều 'tomatoes' (tận cùng bằng -o thêm -es).",
                "vi": "Chúng mình cần mua vài quả cà chua.",
                "sampleCasual": "We need to buy a few tomatoes.",
                "sampleFormal": "We need to purchase a few tomatoes.",
                "ipa": "/wiː niːd tuː baɪ ə fjuː təˈmeɪtoʊz/",
                "grammarHint": "'tomato' đếm được nên sau 'a few' phải chuyển sang số nhiều 'tomatoes'.",
                "hints": [
                    {
                        "en": "a few",
                        "vi": "một vài",
                        "hintForm": "a few",
                        "lemma": "few",
                        "hintVi": "một vài",
                        "lemmaVi": "ít, một vài"
                    },
                    {
                        "en": "tomatoes",
                        "vi": "những quả cà chua",
                        "hintForm": "tomatoes",
                        "lemma": "tomato",
                        "hintVi": "những quả cà chua",
                        "lemmaVi": "cà chua"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "We need to get a few tomatoes."
                    }
                ],
                "keywords": [
                    "need",
                    "buy",
                    "few",
                    "tomatoes"
                ],
                "aiExplanation": {
                    "context_summary": "Câu trao đổi ngắn gọn khi mua rau củ quả ở siêu thị hoặc cửa hàng thực phẩm.",
                    "grammar_points": [
                        "'a few' + danh từ đếm được số nhiều ('tomatoes').",
                        "Danh từ 'tomato' và 'potato' khi chuyển sang số nhiều đều thêm '-es' (tomatoes, potatoes)."
                    ],
                    "native_alternatives": [
                        {
                            "en": "We need to get a few tomatoes.",
                            "note_vi": "'get' rất tự nhiên trong ngữ cảnh đi chợ/siêu thị."
                        },
                        {
                            "en": "Let's grab a few tomatoes.",
                            "note_vi": "Câu rủ ngắn gọn của người bản xứ khi đang đi dọc quầy hàng."
                        }
                    ],
                    "pro_tip": "Chú ý chính tả số nhiều: 'tomatoes' và 'potatoes' có chữ 'e' trước 's'."
                }
            },
            {
                "id": "st2_05_06",
                "context": "Tình huống 6/15 • Nhắn bạn đợi một lát (a few minutes)",
                "stageTag": "Chặng 2: Nhịp sống",
                "level": "A1",
                "topic": "daily",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Dùng cụm giao tiếp cố định 'a few minutes' (một vài phút).",
                "vi": "Làm ơn đợi mình một vài phút nhé.",
                "sampleCasual": "Please wait for me for a few minutes.",
                "sampleFormal": "Please wait a few minutes for me.",
                "ipa": "/pliːz weɪt fɔːr miː fɔːr ə fjuː ˈmɪnɪts/",
                "grammarHint": "'minute' đếm được nên dùng 'a few minutes' (có '-s'); 'wait for me' là đợi mình.",
                "hints": [
                    {
                        "en": "wait for me",
                        "vi": "đợi mình",
                        "hintForm": "wait for me",
                        "lemma": "wait for me",
                        "hintVi": "đợi mình",
                        "lemmaVi": "đợi mình"
                    },
                    {
                        "en": "a few minutes",
                        "vi": "một vài phút",
                        "hintForm": "a few minutes",
                        "lemma": "a few minutes",
                        "hintVi": "một vài phút",
                        "lemmaVi": "một vài phút"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Gọn tự nhiên",
                        "en": "Please wait a few minutes."
                    },
                    {
                        "label": "Thân mật",
                        "en": "Give me a few minutes, please."
                    }
                ],
                "keywords": [
                    "please",
                    "wait",
                    "few",
                    "minutes"
                ],
                "aiExplanation": {
                    "context_summary": "Câu nhắn tin hoặc nói chuyện cực kỳ phổ biến khi bạn sắp tới điểm hẹn và muốn bạn đợi thêm chút.",
                    "grammar_points": [
                        "'minute' là đơn vị thời gian đếm được nên dùng 'a few minutes' (KHÔNG dùng 'a little minutes')."
                    ],
                    "native_alternatives": [
                        {
                            "en": "Give me a few minutes, please.",
                            "note_vi": "Cách nói cực kỳ tự nhiên của người bản xứ ('Cho mình xin vài phút nhé')."
                        },
                        {
                            "en": "Please wait a few minutes.",
                            "note_vi": "Ngắn gọn, lịch sự."
                        }
                    ],
                    "pro_tip": "Phân biệt rõ: 'a little time' (một ít thời gian — không đếm được) nhưng 'a few minutes' (một vài phút — đếm được)."
                }
            },
            {
                "id": "st2_05_07",
                "context": "Tình huống 7/15 • Xin thêm gia vị/đường ở quán (a little + không đếm được)",
                "stageTag": "Chặng 2: Ăn uống",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "question",
                "explanation": "Dùng 'a little' trước danh từ không đếm được 'sugar' trong lời đề nghị lịch sự.",
                "vi": "Cho mình xin một chút đường vào trà được không?",
                "sampleCasual": "Can I have a little sugar in my tea?",
                "sampleFormal": "Could I have a little sugar in my tea, please?",
                "ipa": "/kæn aɪ hæv ə ˈlɪtəl ˈʃʊɡər ɪn maɪ tiː/",
                "grammarHint": "'sugar' không đếm được nên dùng 'a little sugar' (KHÔNG dùng 'a few sugar').",
                "hints": [
                    {
                        "en": "a little sugar",
                        "vi": "một chút đường",
                        "hintForm": "a little sugar",
                        "lemma": "a little sugar",
                        "hintVi": "một chút đường",
                        "lemmaVi": "một chút đường"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Lịch sự hơn",
                        "en": "Could I have a little sugar in my tea, please?"
                    },
                    {
                        "label": "Thêm 'some'",
                        "en": "Can I have a little bit of sugar in my tea?"
                    }
                ],
                "keywords": [
                    "can",
                    "have",
                    "little",
                    "sugar",
                    "tea"
                ],
                "aiExplanation": {
                    "context_summary": "Câu gọi đồ / xin thêm đường rất lịch sự và tự nhiên tại quán cà phê hoặc nhà hàng.",
                    "grammar_points": [
                        "'sugar' (đường) là danh từ không đếm được → dùng 'a little sugar' (một chút đường).",
                        "Mẫu câu xin phép lịch sự: 'Can I have + món đồ...?' hoặc 'Could I have...?'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "Could I have a little sugar in my tea, please?",
                            "note_vi": "'Could I have... please?' lịch sự và mềm mại hơn."
                        },
                        {
                            "en": "Can I get a little bit of sugar for my tea?",
                            "note_vi": "'a little bit of' nghe rất đời thường, thân thiện."
                        }
                    ],
                    "pro_tip": "Không dùng 'a few' cho đường, muối, sữa, nước. Với các chất này luôn dùng 'a little' (a little sugar, a little milk)."
                }
            },
            {
                "id": "st2_05_08",
                "context": "Tình huống 8/15 • Khiêm tốn nói về khả năng ngoại ngữ (a little + ngôn ngữ)",
                "stageTag": "Chặng 2: Du lịch",
                "level": "A1",
                "topic": "travel",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Tên ngôn ngữ (English) không đếm được nên đi với 'a little'.",
                "vi": "Anh ấy nói được một chút tiếng Anh.",
                "sampleCasual": "He speaks a little English.",
                "sampleFormal": "He can speak a little English.",
                "ipa": "/hiː spiːks ə ˈlɪtəl ˈɪŋɡlɪʃ/",
                "grammarHint": "Chủ ngữ 'He' chia 'speaks'; 'English' không đếm được nên dùng 'a little English'.",
                "hints": [
                    {
                        "en": "speaks",
                        "vi": "nói (chia với He)",
                        "hintForm": "speaks",
                        "lemma": "speak",
                        "hintVi": "nói (chia với He)",
                        "lemmaVi": "nói, trò chuyện"
                    },
                    {
                        "en": "a little English",
                        "vi": "một chút tiếng Anh",
                        "hintForm": "a little English",
                        "lemma": "a little English",
                        "hintVi": "một chút tiếng Anh",
                        "lemmaVi": "một chút tiếng Anh"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Dùng 'can'",
                        "en": "He can speak a little English."
                    },
                    {
                        "label": "Thân mật",
                        "en": "He speaks a little bit of English."
                    }
                ],
                "keywords": [
                    "he",
                    "speaks",
                    "little",
                    "english"
                ],
                "aiExplanation": {
                    "context_summary": "Câu giao tiếp cực kỳ hữu ích khi đi du lịch hoặc giới thiệu khả năng ngôn ngữ ở mức cơ bản.",
                    "grammar_points": [
                        "Chủ ngữ 'He' nên động từ 'speak' thêm '-s' thành 'speaks'.",
                        "Tên ngôn ngữ ('English', 'Vietnamese', 'French') là danh từ không đếm được → đi với 'a little'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "He can speak a little English.",
                            "note_vi": "Dùng 'can speak' nhấn mạnh vào khả năng giao tiếp."
                        },
                        {
                            "en": "He speaks a little bit of English.",
                            "note_vi": "Cách nói rất tự nhiên và khiêm tốn của người bản xứ."
                        }
                    ],
                    "pro_tip": "Bạn có thể áp dụng ngay cho bản thân: 'I speak a little English.' (Mình nói được một chút tiếng Anh)."
                }
            },
            {
                "id": "st2_05_09",
                "context": "Tình huống 9/15 • Kiểm tra đồ ăn còn lại trong bếp (There is + a little)",
                "stageTag": "Chặng 2: Ăn uống",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Dùng 'There is + a little' với danh từ không đếm được 'rice'.",
                "vi": "Vẫn còn một ít cơm trong nồi.",
                "sampleCasual": "There is still a little rice in the pot.",
                "sampleFormal": "There is still a small amount of rice in the pot.",
                "ipa": "/ðɛr ɪz stɪl ə ˈlɪtəl raɪs ɪn ðə pɑːt/",
                "grammarHint": "'rice' không đếm được nên dùng 'There is' (số ít) + 'a little rice'; 'still' đứng sau 'is'.",
                "hints": [
                    {
                        "en": "still",
                        "vi": "vẫn còn",
                        "hintForm": "still",
                        "lemma": "still",
                        "hintVi": "vẫn còn",
                        "lemmaVi": "vẫn còn"
                    },
                    {
                        "en": "a little rice",
                        "vi": "một ít cơm",
                        "hintForm": "a little rice",
                        "lemma": "a little rice",
                        "hintVi": "một ít cơm",
                        "lemmaVi": "một ít cơm"
                    },
                    {
                        "en": "in the pot",
                        "vi": "trong nồi",
                        "hintForm": "in the pot",
                        "lemma": "in the pot",
                        "hintVi": "trong nồi",
                        "lemmaVi": "trong nồi"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Dạng rút gọn",
                        "en": "There's still a little rice in the pot."
                    },
                    {
                        "label": "Gọn hơn",
                        "en": "There is a little rice left in the pot."
                    }
                ],
                "keywords": [
                    "there",
                    "still",
                    "little",
                    "rice",
                    "pot"
                ],
                "aiExplanation": {
                    "context_summary": "Câu nói đời thường quen thuộc trong bữa ăn gia đình ở Việt Nam.",
                    "grammar_points": [
                        "'rice' (cơm/gạo) không đếm được nên chia động từ số ít 'There is' và dùng lượng từ 'a little'.",
                        "Trạng từ 'still' (vẫn) đứng ngay sau động từ To be 'is'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "There's still a little rice in the pot.",
                            "note_vi": "Rút gọn 'There's' giúp câu nói mượt mà hơn."
                        },
                        {
                            "en": "There's a little rice left in the rice cooker.",
                            "note_vi": "Nếu là nồi cơm điện, người bản xứ gọi là 'rice cooker'."
                        }
                    ],
                    "pro_tip": "Phân biệt từ vựng bếp núc: 'pot' (nồi nấu thông thường), 'pan' (chảo), 'rice cooker' (nồi cơm điện)."
                }
            },
            {
                "id": "st2_05_10",
                "context": "Tình huống 10/15 • Nhận xét văn phòng vắng người (There aren't many)",
                "stageTag": "Chặng 2: Công việc",
                "level": "A1",
                "topic": "office",
                "tense": "present",
                "form": "negative",
                "explanation": "Dùng 'There aren't many' trước danh từ đếm được số nhiều 'people'.",
                "vi": "Hôm nay không có nhiều người trong văn phòng.",
                "sampleCasual": "There aren't many people in the office today.",
                "sampleFormal": "There are not many people in the office today.",
                "ipa": "/ðɛr ɑːrnt ˈmɛni ˈpiːpəl ɪn ði ˈɔːfɪs təˈdeɪ/",
                "grammarHint": "'people' là danh từ đếm được số nhiều nên dùng 'There aren't many people'.",
                "hints": [
                    {
                        "en": "There aren't many",
                        "vi": "Không có nhiều (số nhiều)",
                        "hintForm": "There aren't many",
                        "lemma": "there aren't many",
                        "hintVi": "Không có nhiều (số nhiều)",
                        "lemmaVi": "Không có nhiều (số nhiều)"
                    },
                    {
                        "en": "people",
                        "vi": "người",
                        "hintForm": "people",
                        "lemma": "people",
                        "hintVi": "người",
                        "lemmaVi": "người"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "There are not many people in the office today."
                    }
                ],
                "keywords": [
                    "there",
                    "aren't",
                    "many",
                    "people",
                    "office",
                    "today"
                ],
                "aiExplanation": {
                    "context_summary": "Nhận xét tự nhiên khi bước vào văn phòng vào ngày nghỉ lễ cận kề hoặc ngày làm việc từ xa.",
                    "grammar_points": [
                        "'people' là danh từ đếm được số nhiều nên đi với 'aren't many' (KHÔNG dùng 'isn't much people').",
                        "Trước 'office' (bắt đầu bằng nguyên âm), mạo từ 'the' đọc là /ðiː/."
                    ],
                    "native_alternatives": [
                        {
                            "en": "The office is pretty quiet today.",
                            "note_vi": "Cách nói gián tiếp tự nhiên ('Hôm nay văn phòng khá vắng vẻ')."
                        },
                        {
                            "en": "Not many people came into the office today.",
                            "note_vi": "Cách diễn đạt đời thường rất phổ biến."
                        }
                    ],
                    "pro_tip": "Ghi nhớ cặp phủ định chuẩn: 'not many + danh từ đếm được số nhiều' (aren't many people, don't have many friends)."
                }
            },
            {
                "id": "st2_05_11",
                "context": "Tình huống 11/15 • Trò chuyện mua sắm (don't have many + clothes)",
                "stageTag": "Chặng 2: Mua sắm",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "negative",
                "explanation": "'clothes' (quần áo) luôn ở dạng số nhiều nên đi với 'don't have many'.",
                "vi": "Mình không có nhiều quần áo mùa đông.",
                "sampleCasual": "I don't have many winter clothes.",
                "sampleFormal": "I do not have many winter clothes.",
                "ipa": "/aɪ doʊnt hæv ˈmɛni ˈwɪntər kloʊðz/",
                "grammarHint": "'clothes' luôn là danh từ số nhiều nên dùng 'many' ('don't have many winter clothes').",
                "hints": [
                    {
                        "en": "don't have many",
                        "vi": "không có nhiều",
                        "hintForm": "don't have many",
                        "lemma": "don't have many",
                        "hintVi": "không có nhiều",
                        "lemmaVi": "không có nhiều"
                    },
                    {
                        "en": "winter clothes",
                        "vi": "quần áo mùa đông",
                        "hintForm": "winter clothes",
                        "lemma": "winter clothes",
                        "hintVi": "quần áo mùa đông",
                        "lemmaVi": "quần áo mùa đông"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "I don't have a lot of winter clothes."
                    }
                ],
                "keywords": [
                    "don't",
                    "have",
                    "many",
                    "winter",
                    "clothes"
                ],
                "aiExplanation": {
                    "context_summary": "Câu nói quen thuộc khi thời tiết chuyển lạnh hoặc khi chuẩn bị đi du lịch xứ lạnh.",
                    "grammar_points": [
                        "Trong tiếng Anh, 'clothes' (quần áo) LUÔN là danh từ số nhiều (không có dạng số ít 'a clothe') nên đi với 'many' ('many winter clothes')."
                    ],
                    "native_alternatives": [
                        {
                            "en": "I don't have a lot of winter clothes.",
                            "note_vi": "Trong câu phủ định, 'a lot of' cũng dùng được và nghe rất tự nhiên."
                        },
                        {
                            "en": "I need to buy some winter clothes.",
                            "note_vi": "Diễn đạt tiếp theo tự nhiên khi đi mua sắm."
                        }
                    ],
                    "pro_tip": "Chú ý phát âm 'clothes' chỉ có 1 âm tiết: /kloʊðz/ (không đọc tách thành 2 âm tiết 'clo-thes')."
                }
            },
            {
                "id": "st2_05_12",
                "context": "Tình huống 12/15 • Nhắc giờ giấc (don't have much + time)",
                "stageTag": "Chặng 2: Nhịp sống",
                "level": "A1",
                "topic": "daily",
                "tense": "present",
                "form": "negative",
                "explanation": "'time' không đếm được nên trong câu phủ định dùng 'don't have much time'.",
                "vi": "Chúng ta không còn nhiều thời gian đâu.",
                "sampleCasual": "We don't have much time left.",
                "sampleFormal": "We do not have much time remaining.",
                "ipa": "/wiː doʊnt hæv mʌtʃ taɪm lɛft/",
                "grammarHint": "'time' không đếm được nên dùng 'much' ('don't have much time left', KHÔNG dùng 'many time').",
                "hints": [
                    {
                        "en": "don't have much time",
                        "vi": "không có nhiều thời gian",
                        "hintForm": "don't have much time",
                        "lemma": "don't have much time",
                        "hintVi": "không có nhiều thời gian",
                        "lemmaVi": "không có nhiều thời gian"
                    },
                    {
                        "en": "left",
                        "vi": "còn lại",
                        "hintForm": "left",
                        "lemma": "left",
                        "hintVi": "còn lại",
                        "lemmaVi": "còn lại"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Ngắn gọn hơn",
                        "en": "We don't have much time."
                    }
                ],
                "keywords": [
                    "we",
                    "don't",
                    "have",
                    "much",
                    "time",
                    "left"
                ],
                "aiExplanation": {
                    "context_summary": "Câu cửa miệng cực kỳ phổ biến khi nhắc bạn bè hoặc đồng nghiệp khẩn trương lên.",
                    "grammar_points": [
                        "'time' (thời gian) là danh từ không đếm được → dùng 'much' trong câu phủ định ('don't have much time').",
                        "Tính từ 'left' đặt sau danh từ mang nghĩa 'còn lại'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "We don't have much time.",
                            "note_vi": "Ngắn gọn, bỏ 'left' vẫn tự nhiên trong hội thoại."
                        },
                        {
                            "en": "We're running out of time.",
                            "note_vi": "Cụm bản xứ cực hay ('Chúng ta sắp hết giờ rồi')."
                        }
                    ],
                    "pro_tip": "Nhớ nguyên tắc đối xứng: 'not many + đếm được' vs. 'not much + không đếm được' (not much time, not much money)."
                }
            },
            {
                "id": "st2_05_13",
                "context": "Tình huống 13/15 • Kiểm tra tủ lạnh (There isn't much + milk)",
                "stageTag": "Chặng 2: Ăn uống",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "negative",
                "explanation": "Dùng 'There isn't much' với danh từ chất lỏng không đếm được 'milk'.",
                "vi": "Trong tủ lạnh không còn nhiều sữa.",
                "sampleCasual": "There isn't much milk left in the fridge.",
                "sampleFormal": "There is not much milk left in the refrigerator.",
                "ipa": "/ðɛr ˈɪzənt mʌtʃ mɪlk lɛft ɪn ðə frɪdʒ/",
                "grammarHint": "'milk' không đếm được nên dùng số ít 'There isn't much milk'.",
                "hints": [
                    {
                        "en": "There isn't much milk",
                        "vi": "Không có nhiều sữa",
                        "hintForm": "There isn't much milk",
                        "lemma": "there isn't much milk",
                        "hintVi": "Không có nhiều sữa",
                        "lemmaVi": "Không có nhiều sữa"
                    },
                    {
                        "en": "in the fridge",
                        "vi": "trong tủ lạnh",
                        "hintForm": "in the fridge",
                        "lemma": "in the fridge",
                        "hintVi": "trong tủ lạnh",
                        "lemmaVi": "trong tủ lạnh"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Gọn hơn",
                        "en": "There isn't much milk in the fridge."
                    },
                    {
                        "label": "Dùng 'We'",
                        "en": "We don't have much milk left."
                    }
                ],
                "keywords": [
                    "there",
                    "isn't",
                    "much",
                    "milk",
                    "fridge"
                ],
                "aiExplanation": {
                    "context_summary": "Nói khi mở tủ lạnh và thấy sữa sắp hết, cần ghi vào danh sách đi siêu thị.",
                    "grammar_points": [
                        "'milk' không đếm được → chia số ít phủ định 'There isn't' và dùng lượng từ 'much'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "There isn't much milk in the fridge.",
                            "note_vi": "Ngắn gọn, dễ nhớ."
                        },
                        {
                            "en": "We're running low on milk.",
                            "note_vi": "Cách nói rất tự nhiên của người bản xứ ('Nhà mình sắp hết sữa rồi')."
                        }
                    ],
                    "pro_tip": "So sánh câu 10 và câu 13 để nắm chắc: 'There aren't many people' (số nhiều) vs. 'There isn't much milk' (không đếm được)."
                }
            },
            {
                "id": "st2_05_14",
                "context": "Tình huống 14/15 • Thanh toán khi mua sắm (don't have any + không đếm được)",
                "stageTag": "Chặng 2: Mua sắm",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "negative",
                "explanation": "Dùng 'not any' với danh từ không đếm được 'cash' để nhấn mạnh bằng không.",
                "vi": "Mình không mang theo chút tiền mặt nào cả.",
                "sampleCasual": "I don't have any cash on me.",
                "sampleFormal": "I do not have any cash with me.",
                "ipa": "/aɪ doʊnt hæv ˈɛni kæʃ ɑːn miː/",
                "grammarHint": "Dùng 'don't have any + cash' (không đếm được); cụm 'on me' nghĩa là mang theo bên người.",
                "hints": [
                    {
                        "en": "don't have any cash",
                        "vi": "không có chút tiền mặt nào",
                        "hintForm": "don't have any cash",
                        "lemma": "don't have any cash",
                        "hintVi": "không có chút tiền mặt nào",
                        "lemmaVi": "không có chút tiền mặt nào"
                    },
                    {
                        "en": "on me",
                        "vi": "mang theo bên người",
                        "hintForm": "on me",
                        "lemma": "on me",
                        "hintVi": "mang theo bên người",
                        "lemmaVi": "mang theo bên người"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Cách nói khác",
                        "en": "I don't have any cash with me."
                    },
                    {
                        "label": "Ngắn gọn",
                        "en": "I don't have any cash."
                    }
                ],
                "keywords": [
                    "don't",
                    "have",
                    "any",
                    "cash"
                ],
                "aiExplanation": {
                    "context_summary": "Câu giao tiếp thực tế cực kỳ hay dùng ở quầy thu ngân hoặc khi đi ăn uống cùng bạn bè.",
                    "grammar_points": [
                        "'not any' dùng được cho cả danh từ không đếm được ('any cash') lẫn danh từ số nhiều để nhấn mạnh 'không có chút nào'.",
                        "Cụm giới từ cố định: 'have sth on me / with me' = mang theo thứ gì bên người."
                    ],
                    "native_alternatives": [
                        {
                            "en": "I don't have any cash with me.",
                            "note_vi": "Tương đương 'on me', rất dễ nhớ."
                        },
                        {
                            "en": "I have no cash on me.",
                            "note_vi": "Dùng 'have no + N' ngắn gọn và nhấn mạnh."
                        }
                    ],
                    "pro_tip": "Khi nói chuyện ở quầy thanh toán, thêm 'on me' vào cuối câu ('I don't have any cash on me') nghe tự nhiên như người bản xứ."
                }
            },
            {
                "id": "st2_05_15",
                "context": "Tình huống 15/15 • Lịch làm việc trống (don't have any + đếm được số nhiều)",
                "stageTag": "Chặng 2: Công việc",
                "level": "A1",
                "topic": "office",
                "tense": "present",
                "form": "negative",
                "explanation": "Dùng 'not any' với danh từ đếm được số nhiều 'meetings'.",
                "vi": "Hôm nay mình không có cuộc họp nào cả.",
                "sampleCasual": "I don't have any meetings today.",
                "sampleFormal": "I do not have any meetings scheduled today.",
                "ipa": "/aɪ doʊnt hæv ˈɛni ˈmiːtɪŋz təˈdeɪ/",
                "grammarHint": "Sau 'don't have any', danh từ đếm được phải để dạng số nhiều ('meetings').",
                "hints": [
                    {
                        "en": "don't have any",
                        "vi": "không có ... nào",
                        "hintForm": "don't have any",
                        "lemma": "don't have any",
                        "hintVi": "không có ... nào",
                        "lemmaVi": "không có ... nào"
                    },
                    {
                        "en": "meetings",
                        "vi": "các cuộc họp",
                        "hintForm": "meetings",
                        "lemma": "meeting",
                        "hintVi": "các cuộc họp",
                        "lemmaVi": "cuộc họp"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "I have no meetings today."
                    }
                ],
                "keywords": [
                    "don't",
                    "have",
                    "any",
                    "meetings",
                    "today"
                ],
                "aiExplanation": {
                    "context_summary": "Câu nói vui vẻ quen thuộc nơi công sở khi cả ngày không bị vướng lịch họp.",
                    "grammar_points": [
                        "Với danh từ đếm được, sau 'not any' luôn dùng SỐ NHIỀU ('any meetings', KHÔNG viết 'any meeting').",
                        "Không dùng giới từ trước 'today'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "I have no meetings today.",
                            "note_vi": "Ngắn gọn, dứt khoát hơn."
                        },
                        {
                            "en": "My calendar is completely free today.",
                            "note_vi": "Cách nói công sở tự nhiên ('Hôm nay lịch của mình trống hoàn toàn')."
                        }
                    ],
                    "pro_tip": "Tổng kết nhanh: 'not any' đi với không đếm được giữ nguyên ('any cash'), đi với đếm được luôn thêm '-s' ('any meetings')."
                }
            }
        ]
    },
    {
        "id": "struct_ordering_shopping_a1",
        "number": 12,
        "stageId": "stage_2",
        "stage": "Chặng 2: Nhịp sống, Ăn uống & Mua sắm",
        "orderInStage": 6,
        "level": "A1",
        "topics": [
            "food_shop",
            "travel",
            "daily"
        ],
        "title": "Gọi món, Mua sắm & Chọn quà lưu niệm (Can I have...? / I'd like...)",
        "shortName": "Gọi món & Mua sắm",
        "formula": "Can / Could I have + N, please?  |  I'd like + N / to V  |  Do you have this in...?",
        "description": "Giao tiếp thực tế khi gọi đồ ăn thức uống tại quán, thử đồ, hỏi cỡ/màu, chọn quà lưu niệm và thanh toán lịch sự.",
        "tips": [
            "Khi gọi món hoặc mua đồ, dùng 'I'd like...' (I would like) hoặc 'Can I have..., please?' sẽ lịch sự hơn nhiều so với 'I want...'.",
            "Hỏi cỡ và màu sắc: 'Do you have this in a medium / in black?' (dùng giới từ 'in' trước cỡ và màu).",
            "Cụm mua sắm thông dụng: 'try ... on' (thử đồ), 'pay by card' (trả bằng thẻ), 'I'll take this one' (mình lấy cái này)."
        ],
        "requiredPatterns": [],
        "situations": [
            {
                "id": "st2_06_01",
                "context": "Tình huống 1/15 • Gọi đồ uống ở quán cà phê (Can I have...?)",
                "stageTag": "Chặng 2: Gọi món",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "question",
                "explanation": "Dùng mẫu câu gọi đồ cực kỳ phổ biến 'Can I have + đồ uống, please?'.",
                "vi": "Cho mình một ly cà phê sữa đá nhé?",
                "sampleCasual": "Can I have an iced milk coffee, please?",
                "sampleFormal": "Could I have an iced coffee with milk, please?",
                "ipa": "/kæn aɪ hæv æn aɪst mɪlk ˈkɔːfi pliːz/",
                "grammarHint": "Dùng 'Can I have + an iced milk coffee, please?' ('iced' bắt đầu bằng nguyên âm /aɪ/ nên dùng 'an').",
                "hints": [
                    {
                        "en": "an iced milk coffee",
                        "vi": "một ly cà phê sữa đá",
                        "hintForm": "an iced milk coffee",
                        "lemma": "an iced milk coffee",
                        "hintVi": "một ly cà phê sữa đá",
                        "lemmaVi": "một ly cà phê sữa đá"
                    },
                    {
                        "en": "please",
                        "vi": "làm ơn / nhé",
                        "hintForm": "please",
                        "lemma": "please",
                        "hintVi": "làm ơn / nhé",
                        "lemmaVi": "làm ơn / nhé"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "Can I get an iced milk coffee, please?"
                    },
                    {
                        "label": "Lịch sự hơn",
                        "en": "Could I have an iced coffee with milk, please?"
                    }
                ],
                "keywords": [
                    "can",
                    "have",
                    "iced",
                    "milk",
                    "coffee",
                    "please"
                ],
                "aiExplanation": {
                    "context_summary": "Câu gọi đồ uống chuẩn bản xứ và thân thiện nhất khi đứng ở quầy cà phê.",
                    "grammar_points": [
                        "'Can I have + món, please?' là cách gọi món tự nhiên nhất ở quán cà phê và nhà hàng.",
                        "Từ 'iced' (có đá) phát âm là /aɪst/ (nguyên âm) nên phải dùng 'an iced...'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "Can I get an iced milk coffee, please?",
                            "note_vi": "Người Mỹ cực kỳ hay dùng 'Can I get...?' khi gọi đồ tại quầy."
                        },
                        {
                            "en": "I'd like an iced coffee with milk, please.",
                            "note_vi": "Cách gọi món lịch sự bằng câu khẳng định."
                        }
                    ],
                    "pro_tip": "Khi nói 'cà phê đá' hay 'trà đá', dùng tính từ 'iced' (iced coffee, iced tea) — không nói 'ice coffee'."
                }
            },
            {
                "id": "st2_06_02",
                "context": "Tình huống 2/15 • Gọi món ăn tại nhà hàng (I'd like...)",
                "stageTag": "Chặng 2: Gọi món",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Dùng 'I'd like + món ăn, please.' để gọi món lịch sự thay cho 'I want'.",
                "vi": "Mình muốn gọi một bát phở bò.",
                "sampleCasual": "I'd like a bowl of beef pho, please.",
                "sampleFormal": "I would like to order a bowl of beef pho, please.",
                "ipa": "/aɪd laɪk ə boʊl ʌv biːf fʌ pliːz/",
                "grammarHint": "Dùng 'I'd like' (rút gọn của I would like) + 'a bowl of' (một bát) + tên món ăn.",
                "hints": [
                    {
                        "en": "I'd like...",
                        "vi": "Mình muốn gọi...",
                        "hintForm": "I'd like...",
                        "lemma": "I'd like",
                        "hintVi": "Mình muốn gọi...",
                        "lemmaVi": "Mình muốn gọi..."
                    },
                    {
                        "en": "a bowl of",
                        "vi": "một bát",
                        "hintForm": "a bowl of",
                        "lemma": "a bowl of",
                        "hintVi": "một bát",
                        "lemmaVi": "một bát"
                    },
                    {
                        "en": "beef pho",
                        "vi": "phở bò",
                        "hintForm": "beef pho",
                        "lemma": "beef pho",
                        "hintVi": "phở bò",
                        "lemmaVi": "phở bò"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Cách nói khác",
                        "en": "I'd like to order a bowl of beef pho."
                    },
                    {
                        "label": "Dạng câu hỏi",
                        "en": "Can I have a bowl of beef pho, please?"
                    }
                ],
                "keywords": [
                    "like",
                    "bowl",
                    "beef",
                    "pho",
                    "please"
                ],
                "aiExplanation": {
                    "context_summary": "Câu gọi món ăn lịch sự, ngắn gọn tại nhà hàng hoặc quán ăn.",
                    "grammar_points": [
                        "'I'd like' (I would like) là cách nói lịch sự của 'I want' khi giao tiếp với nhân viên phục vụ.",
                        "Cụm đơn vị đựng thức ăn: 'a bowl of...' (một bát), 'a plate of...' (một đĩa)."
                    ],
                    "native_alternatives": [
                        {
                            "en": "I'll have a bowl of beef pho, please.",
                            "note_vi": "'I'll have...' là cách nói cực kỳ tự nhiên khi đã quyết định chọn món từ thực đơn."
                        },
                        {
                            "en": "I'd like to order a bowl of beef pho.",
                            "note_vi": "Dùng kèm động từ 'order' (gọi món)."
                        }
                    ],
                    "pro_tip": "Tránh nói 'Give me a bowl of pho' vì nghe như ra lệnh, khá bất lịch sự. Chỉ cần đổi thành 'I'd like...' hoặc 'Can I have...' + 'please' là ghi điểm ngay."
                }
            },
            {
                "id": "st2_06_03",
                "context": "Tình huống 3/15 • Yêu cầu điều chỉnh đồ uống (ít đá)",
                "stageTag": "Chặng 2: Gọi món",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "question",
                "explanation": "Thêm yêu cầu tùy chỉnh đồ uống bằng 'with less ice' hoặc 'without ice'.",
                "vi": "Cho mình ly này ít đá được không?",
                "sampleCasual": "Can I have it with less ice, please?",
                "sampleFormal": "Could I have this with less ice, please?",
                "ipa": "/kæn aɪ hæv ɪt wɪð lɛs aɪs pliːz/",
                "grammarHint": "'ice' (đá) không đếm được nên dùng 'less ice' (ít đá hơn), nối bằng giới từ 'with'.",
                "hints": [
                    {
                        "en": "with less ice",
                        "vi": "với ít đá hơn",
                        "hintForm": "with less ice",
                        "lemma": "with less ice",
                        "hintVi": "với ít đá hơn",
                        "lemmaVi": "với ít đá hơn"
                    },
                    {
                        "en": "please",
                        "vi": "làm ơn / nhé",
                        "hintForm": "please",
                        "lemma": "please",
                        "hintVi": "làm ơn / nhé",
                        "lemmaVi": "làm ơn / nhé"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Lịch sự hơn",
                        "en": "Could I have it with less ice, please?"
                    },
                    {
                        "label": "Dùng 'this'",
                        "en": "Can I have this with less ice, please?"
                    }
                ],
                "keywords": [
                    "can",
                    "have",
                    "with",
                    "less",
                    "ice",
                    "please"
                ],
                "aiExplanation": {
                    "context_summary": "Câu yêu cầu rất thiết thực khi gọi trà sữa, cà phê hoặc nước ép.",
                    "grammar_points": [
                        "'ice' (đá lạnh) là danh từ không đếm được nên dùng 'less ice' (ít đá hơn), không dùng 'fewer ice'.",
                        "Dùng 'with + tùy chỉnh' để nói yêu cầu pha chế: 'with less ice', 'with less sugar', 'with no ice'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "Could I get that with light ice, please?",
                            "note_vi": "Ở Mỹ, người bản xứ rất hay gọi 'ít đá' là 'light ice'."
                        },
                        {
                            "en": "Less ice, please.",
                            "note_vi": "Cách nói cực gọn ngay sau khi vừa đọc tên đồ uống."
                        }
                    ],
                    "pro_tip": "Mở rộng nhanh cho quán cà phê: 'less ice' (ít đá), 'no ice' (không đá), 'less sugar' (ít đường), 'no sugar' (không đường)."
                }
            },
            {
                "id": "st2_06_04",
                "context": "Tình huống 4/15 • Chọn mang đi thay vì uống tại quán",
                "stageTag": "Chặng 2: Gọi món",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Dùng 'to go' (Anh–Mỹ) hoặc 'to take away' (Anh–Anh) để nói mua mang về.",
                "vi": "Mình muốn mang về nhé.",
                "sampleCasual": "I'd like it to go, please.",
                "sampleFormal": "I would like this to take away, please.",
                "ipa": "/aɪd laɪk ɪt tuː ɡoʊ pliːz/",
                "grammarHint": "Cụm 'to go' (Mỹ) và 'to take away' (Anh) đều mang nghĩa 'mang đi / mang về'.",
                "hints": [
                    {
                        "en": "I'd like it",
                        "vi": "Mình muốn nó",
                        "hintForm": "I'd like it",
                        "lemma": "I'd like it",
                        "hintVi": "Mình muốn nó",
                        "lemmaVi": "Mình muốn nó"
                    },
                    {
                        "en": "to go",
                        "vi": "mang về (Anh–Mỹ)",
                        "hintForm": "to go",
                        "lemma": "to go",
                        "hintVi": "mang về (Anh–Mỹ)",
                        "lemmaVi": "mang về (Anh–Mỹ)"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Anh–Anh (UK)",
                        "en": "I'd like it to take away, please."
                    },
                    {
                        "label": "Dạng câu hỏi",
                        "en": "Can I have it to go, please?"
                    }
                ],
                "keywords": [
                    "like",
                    "to",
                    "go",
                    "please"
                ],
                "aiExplanation": {
                    "context_summary": "Câu trả lời quen thuộc khi nhân viên quán hỏi bạn 'For here or to go?' (Dùng tại quán hay mang về?).",
                    "grammar_points": [
                        "Cấu trúc 'I'd like + it/this + to go, please.' dùng để báo nhân viên đóng gói mang đi.",
                        "Trong tiếng Anh-Mỹ dùng 'to go', còn tiếng Anh-Anh/Úc dùng 'to take away'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "Can I get it to go, please?",
                            "note_vi": "Dạng câu hỏi rất tự nhiên tại quầy."
                        },
                        {
                            "en": "To go, please.",
                            "note_vi": "Trả lời ngắn gọn khi nhân viên hỏi 'For here or to go?'."
                        }
                    ],
                    "pro_tip": "Nhớ cặp đối lập khi vào quán: 'For here' / 'Eat in' (dùng tại chỗ) vs. 'To go' / 'Take away' (mang về)."
                }
            },
            {
                "id": "st2_06_05",
                "context": "Tình huống 5/15 • Xin thêm nước lọc ở bàn ăn",
                "stageTag": "Chặng 2: Gọi món",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "question",
                "explanation": "Xin thêm đồ miễn phí hoặc nước uống lịch sự bằng 'Could I have...?'.",
                "vi": "Cho mình xin thêm một ly nước lọc được không?",
                "sampleCasual": "Can I have a glass of water, please?",
                "sampleFormal": "Could I have a glass of water, please?",
                "ipa": "/kæn aɪ hæv ə ɡlæs ʌv ˈwɔːtər pliːz/",
                "grammarHint": "Dùng đơn vị đo 'a glass of water' (một ly nước) kèm 'please' ở cuối câu.",
                "hints": [
                    {
                        "en": "a glass of water",
                        "vi": "một ly nước",
                        "hintForm": "a glass of water",
                        "lemma": "a glass of water",
                        "hintVi": "một ly nước",
                        "lemmaVi": "một ly nước"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Tự nhiên khác",
                        "en": "Can I have some water, please?"
                    },
                    {
                        "label": "Lịch sự hơn",
                        "en": "Could I get a glass of water, please?"
                    }
                ],
                "keywords": [
                    "can",
                    "have",
                    "glass",
                    "water",
                    "please"
                ],
                "aiExplanation": {
                    "context_summary": "Câu hỏi cơ bản và lịch sự tại nhà hàng, quán ăn hoặc trên máy bay.",
                    "grammar_points": [
                        "Dùng 'a glass of water' (1 ly nước) hoặc 'a bottle of water' (1 chai nước) để nói rõ lượng cần gọi.",
                        "'Could I have...?' lịch sự và nhẹ nhàng hơn một bậc so với 'Can I have...?'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "Could I get some water, please?",
                            "note_vi": "Rất tự nhiên trong nhà hàng."
                        },
                        {
                            "en": "Could we get some water for the table?",
                            "note_vi": "Dùng khi đi theo nhóm và xin nước cho cả bàn."
                        }
                    ],
                    "pro_tip": "Khi đi nhà hàng nước ngoài, nhân viên có thể hỏi 'Still or sparkling?' — 'still water' là nước lọc thường, 'sparkling water' là nước có ga."
                }
            },
            {
                "id": "st2_06_06",
                "context": "Tình huống 6/15 • Gọi tính tiền sau khi ăn xong",
                "stageTag": "Chặng 2: Gọi món",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "question",
                "explanation": "Gọi hóa đơn tính tiền bằng 'Can I have the bill/check, please?'.",
                "vi": "Cho mình xin hóa đơn tính tiền nhé?",
                "sampleCasual": "Can I have the bill, please?",
                "sampleFormal": "Could we have the check, please?",
                "ipa": "/kæn aɪ hæv ðə bɪl pliːz/",
                "grammarHint": "Dùng 'the bill' (Anh–Anh, phổ biến toàn cầu) hoặc 'the check' (Anh–Mỹ), luôn có mạo từ 'the'.",
                "hints": [
                    {
                        "en": "the bill / the check",
                        "vi": "hóa đơn tính tiền",
                        "hintForm": "the bill / the check",
                        "lemma": "the bill / the check",
                        "hintVi": "hóa đơn tính tiền",
                        "lemmaVi": "hóa đơn tính tiền"
                    },
                    {
                        "en": "Can I have...",
                        "vi": "Cho mình xin...",
                        "hintForm": "Can I have...",
                        "lemma": "can I have",
                        "hintVi": "Cho mình xin...",
                        "lemmaVi": "Cho mình xin..."
                    }
                ],
                "alternatives": [
                    {
                        "label": "Anh–Mỹ (US)",
                        "en": "Can I have the check, please?"
                    },
                    {
                        "label": "Đi theo nhóm",
                        "en": "Can we have the bill, please?"
                    }
                ],
                "keywords": [
                    "can",
                    "have",
                    "the",
                    "bill",
                    "please"
                ],
                "aiExplanation": {
                    "context_summary": "Câu không thể thiếu khi kết thúc bữa ăn và muốn gọi nhân viên tính tiền.",
                    "grammar_points": [
                        "Luôn dùng mạo từ xác định 'the' trước 'bill' hoặc 'check' ('the bill', 'the check') vì chỉ đích danh hóa đơn của bàn mình.",
                        "Nếu đi cùng bạn bè, bạn có thể đổi 'I' thành 'we': 'Can we have the bill, please?'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "Could we get the check, please?",
                            "note_vi": "Cách nói cực kỳ phổ biến ở nhà hàng tại Mỹ."
                        },
                        {
                            "en": "Excuse me, can we pay?",
                            "note_vi": "Ngắn gọn, dễ nhớ khi vẫy gọi nhân viên."
                        }
                    ],
                    "pro_tip": "Phân biệt: 'bill / check' là phiếu tính tiền trước khi trả ở nhà hàng; 'receipt' là biên lai nhận lại sau khi đã thanh toán xong."
                }
            },
            {
                "id": "st2_06_07",
                "context": "Tình huống 7/15 • Từ chối lịch sự khi nhân viên shop hỏi thăm",
                "stageTag": "Chặng 2: Mua sắm",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Câu cửa miệng lịch sự khi muốn tự xem đồ trong cửa hàng.",
                "vi": "Không, cảm ơn bạn. Mình chỉ đang xem qua thôi.",
                "sampleCasual": "No, thank you. I'm just looking.",
                "sampleFormal": "No, thank you. I am just browsing.",
                "ipa": "/noʊ θæŋk juː aɪm dʒʌst ˈlʊkɪŋ/",
                "grammarHint": "Dùng 'No, thank you.' (hoặc 'No, thanks.') + 'I'm just looking.' (Mình chỉ xem thôi).",
                "hints": [
                    {
                        "en": "No, thank you.",
                        "vi": "Không, cảm ơn bạn.",
                        "hintForm": "No, thank you.",
                        "lemma": "no, thank you",
                        "hintVi": "Không, cảm ơn bạn.",
                        "lemmaVi": "Không, cảm ơn bạn."
                    },
                    {
                        "en": "just looking",
                        "vi": "chỉ đang xem thôi",
                        "hintForm": "just looking",
                        "lemma": "just looking",
                        "hintVi": "chỉ đang xem thôi",
                        "lemmaVi": "chỉ đang xem thôi"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Gọn thân mật",
                        "en": "No, thanks. I'm just looking."
                    },
                    {
                        "label": "Tự nhiên khác",
                        "en": "I'm just looking, thank you."
                    }
                ],
                "keywords": [
                    "no",
                    "thank",
                    "you",
                    "just",
                    "looking"
                ],
                "aiExplanation": {
                    "context_summary": "Câu trả lời tự nhiên nhất khi bước vào shop và nhân viên hỏi 'Can I help you?'.",
                    "grammar_points": [
                        "Khi từ chối sự giúp đỡ, luôn kèm 'thank you / thanks' để giữ phép lịch sự ('No, thank you.').",
                        "Cụm 'I'm just looking.' (hoặc 'I'm just browsing.') là câu chuẩn bản xứ báo rằng bạn muốn tự do xem đồ trước."
                    ],
                    "native_alternatives": [
                        {
                            "en": "I'm just looking around, thanks.",
                            "note_vi": "Thêm 'around' nghe rất nhẹ nhàng, thân thiện."
                        },
                        {
                            "en": "I'm good for now, thank you.",
                            "note_vi": "Cách nói đời thường ở Mỹ ('Hiện tại mình ổn rồi, cảm ơn bạn')."
                        }
                    ],
                    "pro_tip": "Chỉ cần nhớ đúng 3 từ 'I'm just looking, thanks.' là bạn hoàn toàn tự tin đi dạo bất kỳ cửa hàng nào ở nước ngoài."
                }
            },
            {
                "id": "st2_06_08",
                "context": "Tình huống 8/15 • Chọn quà lưu niệm khi đi du lịch (I'd like to buy...)",
                "stageTag": "Chặng 2: Chọn quà",
                "level": "A1",
                "topic": "travel",
                "tense": "present",
                "form": "affirmative",
                "explanation": "Dùng 'I'd like to buy + món quà + for + người nhận'.",
                "vi": "Mình muốn mua một món quà lưu niệm cho gia đình.",
                "sampleCasual": "I'd like to buy a souvenir for my family.",
                "sampleFormal": "I would like to purchase a souvenir for my family.",
                "ipa": "/aɪd laɪk tuː baɪ ə ˌsuːvəˈnɪr fɔːr maɪ ˈfæməli/",
                "grammarHint": "Sau 'I'd like' đi với động từ phải có 'to' ('I'd like to buy'); dùng giới từ 'for' trước người nhận.",
                "hints": [
                    {
                        "en": "I'd like to buy",
                        "vi": "Mình muốn mua",
                        "hintForm": "I'd like to buy",
                        "lemma": "I'd like to buy",
                        "hintVi": "Mình muốn mua",
                        "lemmaVi": "Mình muốn mua"
                    },
                    {
                        "en": "a souvenir",
                        "vi": "một món quà lưu niệm",
                        "hintForm": "a souvenir",
                        "lemma": "a souvenir",
                        "hintVi": "một món quà lưu niệm",
                        "lemmaVi": "một món quà lưu niệm"
                    },
                    {
                        "en": "for my family",
                        "vi": "cho gia đình mình",
                        "hintForm": "for my family",
                        "lemma": "for my family",
                        "hintVi": "cho gia đình mình",
                        "lemmaVi": "cho gia đình mình"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Dùng 'gift'",
                        "en": "I'd like to buy a gift for my family."
                    },
                    {
                        "label": "Tự nhiên khác",
                        "en": "I'm looking for a souvenir for my family."
                    }
                ],
                "keywords": [
                    "like",
                    "buy",
                    "souvenir",
                    "for",
                    "family"
                ],
                "aiExplanation": {
                    "context_summary": "Câu mở lời rất hay khi vào cửa hàng lưu niệm và muốn nhờ nhân viên gợi ý quà tặng.",
                    "grammar_points": [
                        "Cấu trúc 'I'd like + to + V nguyên mẫu' ('I'd like to buy...') dùng để diễn tả mong muốn một cách lịch sự.",
                        "Cấu trúc mua cái gì cho ai: 'buy + sth + for + sb'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "I'm looking for a souvenir for my family.",
                            "note_vi": "Dùng khi bạn muốn nhân viên tư vấn thêm lựa chọn."
                        },
                        {
                            "en": "I want to get some souvenirs for my family.",
                            "note_vi": "Dùng số nhiều 'souvenirs' nếu định mua nhiều món nhỏ."
                        }
                    ],
                    "pro_tip": "Chú ý phát âm 'souvenir': trọng âm rơi vào âm tiết cuối /ˌsuːvəˈnɪr/ (su-vơ-nia)."
                }
            },
            {
                "id": "st2_06_09",
                "context": "Tình huống 9/15 • Hỏi xin mặc thử quần áo (try on)",
                "stageTag": "Chặng 2: Mua sắm",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "question",
                "explanation": "Dùng cụm động từ 'try ... on' (mặc thử) với 'Can I...?'.",
                "vi": "Mình có thể thử chiếc áo khoác này không?",
                "sampleCasual": "Can I try this jacket on?",
                "sampleFormal": "Could I try on this jacket, please?",
                "ipa": "/kæn aɪ traɪ ðɪs ˈdʒækɪt ɑːn/",
                "grammarHint": "Cụm động từ 'try on' có thể tách ('try this jacket on') hoặc liền ('try on this jacket') đều đúng.",
                "hints": [
                    {
                        "en": "try ... on",
                        "vi": "mặc thử",
                        "hintForm": "try ... on",
                        "lemma": "try ... on",
                        "hintVi": "mặc thử",
                        "lemmaVi": "mặc thử"
                    },
                    {
                        "en": "this jacket",
                        "vi": "chiếc áo khoác này",
                        "hintForm": "this jacket",
                        "lemma": "this jacket",
                        "hintVi": "chiếc áo khoác này",
                        "lemmaVi": "chiếc áo khoác này"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Viết liền 'try on'",
                        "en": "Can I try on this jacket?"
                    },
                    {
                        "label": "Gọn khi cầm trên tay",
                        "en": "Can I try this on?"
                    }
                ],
                "keywords": [
                    "can",
                    "try",
                    "this",
                    "jacket",
                    "on"
                ],
                "aiExplanation": {
                    "context_summary": "Câu hỏi thiết yếu nhất khi mua quần áo hoặc giày dép tại cửa hàng.",
                    "grammar_points": [
                        "Cụm động từ 'try on' nghĩa là mặc thử (quần áo) hoặc đi thử (giày dép).",
                        "Với danh từ ('this jacket'), đặt giữa hay sau 'on' đều đúng: 'try this jacket on' = 'try on this jacket'. Nhưng với đại từ ('it/them') BẮT BUỘC đặt ở giữa: 'try it on'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "Can I try this on?",
                            "note_vi": "Khi tay đang cầm sẵn chiếc áo, không cần nhắc lại chữ 'jacket'."
                        },
                        {
                            "en": "Could I try this jacket on, please?",
                            "note_vi": "Lịch sự hơn với 'Could' và 'please'."
                        }
                    ],
                    "pro_tip": "Nhớ quy tắc vàng của đại từ: luôn nói 'try it on' (thử nó) / 'try them on' (thử chúng), KHÔNG nói 'try on it'."
                }
            },
            {
                "id": "st2_06_10",
                "context": "Tình huống 10/15 • Hỏi vị trí phòng thử đồ",
                "stageTag": "Chặng 2: Mua sắm",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "question",
                "explanation": "Hỏi đường tìm phòng thử đồ bằng 'Where is the fitting room?'.",
                "vi": "Xin lỗi, phòng thử đồ ở đâu vậy ạ?",
                "sampleCasual": "Excuse me, where is the fitting room?",
                "sampleFormal": "Excuse me, where are the fitting rooms?",
                "ipa": "/ɪkˈskjuːz miː wɛr ɪz ðə ˈfɪtɪŋ ruːm/",
                "grammarHint": "Mở đầu bằng 'Excuse me,' cho lịch sự; phòng thử đồ là 'the fitting room' hoặc 'the changing room'.",
                "hints": [
                    {
                        "en": "Excuse me",
                        "vi": "Xin lỗi (để hỏi)",
                        "hintForm": "Excuse me",
                        "lemma": "excuse me",
                        "hintVi": "Xin lỗi (để hỏi)",
                        "lemmaVi": "Xin lỗi (để hỏi)"
                    },
                    {
                        "en": "the fitting room",
                        "vi": "phòng thử đồ",
                        "hintForm": "the fitting room",
                        "lemma": "the fitting room",
                        "hintVi": "phòng thử đồ",
                        "lemmaVi": "phòng thử đồ"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Dạng rút gọn",
                        "en": "Excuse me, where's the fitting room?"
                    },
                    {
                        "label": "Anh–Anh (UK)",
                        "en": "Excuse me, where is the changing room?"
                    }
                ],
                "keywords": [
                    "excuse",
                    "me",
                    "where",
                    "fitting",
                    "room"
                ],
                "aiExplanation": {
                    "context_summary": "Câu hỏi ngắn gọn, lịch sự để tìm phòng thử đồ trong shop thời trang hoặc trung tâm thương mại.",
                    "grammar_points": [
                        "Mở đầu bằng 'Excuse me,' khi muốn thu hút sự chú ý của nhân viên bán hàng.",
                        "Phòng thử đồ có 2 cách gọi phổ biến nhất: 'fitting room' (Mỹ) và 'changing room' (Anh)."
                    ],
                    "native_alternatives": [
                        {
                            "en": "Excuse me, where's the changing room?",
                            "note_vi": "Rất phổ biến ở Anh và châu Âu."
                        },
                        {
                            "en": "Where can I try this on?",
                            "note_vi": "Cách hỏi rất tự nhiên ('Mình có thể thử cái này ở đâu?')."
                        }
                    ],
                    "pro_tip": "Đừng dịch sát 'phòng thử đồ' thành 'try room'. Luôn dùng 'fitting room' hoặc 'changing room'."
                }
            },
            {
                "id": "st2_06_11",
                "context": "Tình huống 11/15 • Hỏi cỡ quần áo (Do you have this in...?)",
                "stageTag": "Chặng 2: Mua sắm",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "question",
                "explanation": "Dùng mẫu câu 'Do you have this in + cỡ?' khi cần đổi size.",
                "vi": "Bạn có chiếc này cỡ vừa không?",
                "sampleCasual": "Do you have this in a medium?",
                "sampleFormal": "Do you have this in medium size?",
                "ipa": "/duː juː hæv ðɪs ɪn ə ˈmiːdiəm/",
                "grammarHint": "Dùng giới từ 'in' trước cỡ quần áo: 'in a small / in a medium / in a large'.",
                "hints": [
                    {
                        "en": "Do you have this...",
                        "vi": "Bạn có chiếc này...",
                        "hintForm": "Do you have this...",
                        "lemma": "do you have this",
                        "hintVi": "Bạn có chiếc này...",
                        "lemmaVi": "Bạn có chiếc này..."
                    },
                    {
                        "en": "in a medium",
                        "vi": "cỡ vừa (size M)",
                        "hintForm": "in a medium",
                        "lemma": "in a medium",
                        "hintVi": "cỡ vừa (size M)",
                        "lemmaVi": "cỡ vừa (size M)"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Cách nói khác",
                        "en": "Do you have this in size M?"
                    },
                    {
                        "label": "Hỏi cỡ lớn hơn",
                        "en": "Do you have this in a bigger size?"
                    }
                ],
                "keywords": [
                    "do",
                    "you",
                    "have",
                    "this",
                    "in",
                    "medium"
                ],
                "aiExplanation": {
                    "context_summary": "Câu hỏi cực kỳ quen thuộc khi món đồ bạn thích trên kệ hết cỡ phù hợp với mình.",
                    "grammar_points": [
                        "Cấu trúc chuẩn khi hỏi cỡ: 'Do you have this + IN + a small / a medium / a large?'.",
                        "Luôn dùng giới từ 'in' trước kích cỡ và màu sắc."
                    ],
                    "native_alternatives": [
                        {
                            "en": "Do you have this in a size medium?",
                            "note_vi": "Rất rõ ràng và thông dụng."
                        },
                        {
                            "en": "Do you have a bigger size?",
                            "note_vi": "Dùng khi muốn hỏi cỡ lớn hơn (hoặc 'a smaller size' cho cỡ nhỏ hơn)."
                        }
                    ],
                    "pro_tip": "Thuộc nhanh bộ 3 cỡ cơ bản: small (S), medium (M), large (L) — chỉ cần thay vào sau 'Do you have this in a...'."
                }
            },
            {
                "id": "st2_06_12",
                "context": "Tình huống 12/15 • Hỏi màu sắc khác cho đôi giày",
                "stageTag": "Chặng 2: Mua sắm",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "question",
                "explanation": "Dùng 'Do you have these shoes in + màu sắc?' cho đồ vật số nhiều.",
                "vi": "Bạn có đôi giày này màu đen không?",
                "sampleCasual": "Do you have these shoes in black?",
                "sampleFormal": "Do you have this pair of shoes in black?",
                "ipa": "/duː juː hæv ðiːz ʃuːz ɪn blæk/",
                "grammarHint": "'shoes' là số nhiều nên dùng 'these shoes'; dùng giới từ 'in' trước màu sắc ('in black', không thêm 'color').",
                "hints": [
                    {
                        "en": "these shoes",
                        "vi": "đôi giày này",
                        "hintForm": "these shoes",
                        "lemma": "these shoes",
                        "hintVi": "đôi giày này",
                        "lemmaVi": "đôi giày này"
                    },
                    {
                        "en": "in black",
                        "vi": "màu đen",
                        "hintForm": "in black",
                        "lemma": "in black",
                        "hintVi": "màu đen",
                        "lemmaVi": "màu đen"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Gọn khi đang cầm giày",
                        "en": "Do you have these in black?"
                    }
                ],
                "keywords": [
                    "do",
                    "you",
                    "have",
                    "these",
                    "shoes",
                    "in",
                    "black"
                ],
                "aiExplanation": {
                    "context_summary": "Hỏi nhân viên cửa hàng xem sản phẩm có phiên bản màu sắc khác hay không.",
                    "grammar_points": [
                        "Vì 'shoes' là danh từ số nhiều nên dùng 'these shoes' (không dùng 'this shoes').",
                        "Dùng 'in + tên màu' ('in black', 'in blue', 'in white') — KHÔNG thêm chữ 'color'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "Do you have these in black?",
                            "note_vi": "Khi đang cầm đôi giày trên tay, bỏ chữ 'shoes' nghe cực kỳ gọn."
                        },
                        {
                            "en": "Do these come in black?",
                            "note_vi": "Cách hỏi rất chuẩn bản xứ ('Mẫu này có bản màu đen không?')."
                        }
                    ],
                    "pro_tip": "Nhớ không nói 'in black color' — trong tiếng Anh chỉ cần nói gọn 'in black'."
                }
            },
            {
                "id": "st2_06_13",
                "context": "Tình huống 13/15 • Quyết định chốt mua sản phẩm",
                "stageTag": "Chặng 2: Mua sắm",
                "level": "A1",
                "topic": "travel",
                "tense": "future",
                "form": "affirmative",
                "explanation": "Dùng câu cửa miệng mua sắm 'I'll take this one, please.' khi quyết định mua.",
                "vi": "Mình lấy cái này nhé.",
                "sampleCasual": "I'll take this one, please.",
                "sampleFormal": "I will take this one, please.",
                "ipa": "/aɪl teɪk ðɪs wʌn pliːz/",
                "grammarHint": "Dùng 'I'll take' (quyết định ngay lúc nói) + 'this one' (cái này) để tránh lặp tên đồ vật.",
                "hints": [
                    {
                        "en": "I'll take...",
                        "vi": "Mình sẽ lấy...",
                        "hintForm": "I'll take...",
                        "lemma": "I'll take",
                        "hintVi": "Mình sẽ lấy...",
                        "lemmaVi": "Mình sẽ lấy..."
                    },
                    {
                        "en": "this one",
                        "vi": "cái này",
                        "hintForm": "this one",
                        "lemma": "this one",
                        "hintVi": "cái này",
                        "lemmaVi": "cái này"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Dùng 'I'd like'",
                        "en": "I'd like this one, please."
                    },
                    {
                        "label": "Ngắn gọn",
                        "en": "I'll take it."
                    }
                ],
                "keywords": [
                    "take",
                    "this",
                    "one",
                    "please"
                ],
                "aiExplanation": {
                    "context_summary": "Câu chốt đơn tự nhiên và thông dụng nhất tại cửa hàng quần áo, quà lưu niệm hoặc chợ.",
                    "grammar_points": [
                        "Khi quyết định mua ngay tại thời điểm nói, người bản xứ luôn dùng 'I'll take...' (thay vì 'I buy...').",
                        "Dùng 'this one' (cái này — số ít) hoặc 'these ones' (những cái này — số nhiều) để thay thế cho danh từ đã biết."
                    ],
                    "native_alternatives": [
                        {
                            "en": "I'll take it.",
                            "note_vi": "Ngắn gọn khi chỉ đang xem duy nhất 1 món đồ."
                        },
                        {
                            "en": "I'd like to buy this one, please.",
                            "note_vi": "Cách nói đầy đủ và lịch sự."
                        }
                    ],
                    "pro_tip": "Tránh nói 'I buy this' ở quầy tính tiền. Chỉ cần nói 'I'll take this one, please.' là chuẩn như người bản xứ."
                }
            },
            {
                "id": "st2_06_14",
                "context": "Tình huống 14/15 • Hỏi phương thức thanh toán ở quầy thu ngân",
                "stageTag": "Chặng 2: Thanh toán",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "question",
                "explanation": "Dùng giới từ 'by' với 'card' ('pay by card') và 'in' với 'cash' ('pay in cash').",
                "vi": "Mình có thể thanh toán bằng thẻ không?",
                "sampleCasual": "Can I pay by card?",
                "sampleFormal": "Could I pay by credit card, please?",
                "ipa": "/kæn aɪ peɪ baɪ kɑːrd/",
                "grammarHint": "Cụm cố định: 'pay by card' (trả bằng thẻ, không dùng 'a' giữa 'by' và 'card').",
                "hints": [
                    {
                        "en": "Can I pay...",
                        "vi": "Mình có thể thanh toán...",
                        "hintForm": "Can I pay...",
                        "lemma": "can I pay",
                        "hintVi": "Mình có thể thanh toán...",
                        "lemmaVi": "Mình có thể thanh toán..."
                    },
                    {
                        "en": "by card",
                        "vi": "bằng thẻ",
                        "hintForm": "by card",
                        "lemma": "by card",
                        "hintVi": "bằng thẻ",
                        "lemmaVi": "bằng thẻ"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Cách nói khác",
                        "en": "Can I pay with a card?"
                    },
                    {
                        "label": "Hỏi cửa hàng",
                        "en": "Do you take cards?"
                    }
                ],
                "keywords": [
                    "can",
                    "pay",
                    "by",
                    "card"
                ],
                "aiExplanation": {
                    "context_summary": "Câu hỏi cực kỳ phổ biến tại quầy thu ngân ở quán ăn, siêu thị hoặc cửa hàng khi đi du lịch.",
                    "grammar_points": [
                        "Cụm giới từ cố định: 'pay by card' (không có 'a/the' ở giữa), hoặc 'pay with a card'.",
                        "Nếu trả bằng tiền mặt, dùng 'pay in cash' hoặc 'pay with cash'."
                    ],
                    "native_alternatives": [
                        {
                            "en": "Do you take credit cards?",
                            "note_vi": "Cách hỏi cực tự nhiên của người bản xứ ('Quán mình có nhận thẻ không?')."
                        },
                        {
                            "en": "Can I pay with my card?",
                            "note_vi": "Cũng rất tự nhiên trong giao tiếp hàng ngày."
                        }
                    ],
                    "pro_tip": "Ghi nhớ cặp giới từ thanh toán: 'pay BY card' (không 'a') vs. 'pay IN cash'."
                }
            },
            {
                "id": "st2_06_15",
                "context": "Tình huống 15/15 • Xin túi đựng và hóa đơn sau khi thanh toán",
                "stageTag": "Chặng 2: Thanh toán",
                "level": "A1",
                "topic": "food_shop",
                "tense": "present",
                "form": "question",
                "explanation": "Yêu cầu túi đựng và biên lai thanh toán ('receipt' có âm 'p' câm).",
                "vi": "Cho mình xin một cái túi và hóa đơn được không?",
                "sampleCasual": "Can I have a bag and a receipt, please?",
                "sampleFormal": "Could I have a bag and the receipt, please?",
                "ipa": "/kæn aɪ hæv ə bæɡ ænd ə rɪˈsiːt pliːz/",
                "grammarHint": "Dùng 'Can I have a bag and a receipt, please?'; lưu ý chữ 'p' trong 'receipt' là âm câm.",
                "hints": [
                    {
                        "en": "a bag",
                        "vi": "một cái túi",
                        "hintForm": "a bag",
                        "lemma": "bag",
                        "hintVi": "một cái túi",
                        "lemmaVi": "cái túi, bao, bị"
                    },
                    {
                        "en": "a receipt",
                        "vi": "một tờ hóa đơn / biên lai",
                        "hintForm": "a receipt",
                        "lemma": "receipt",
                        "hintVi": "một tờ hóa đơn / biên lai",
                        "lemmaVi": "biên lai, hóa đơn"
                    }
                ],
                "alternatives": [
                    {
                        "label": "Dùng 'the receipt'",
                        "en": "Can I have a bag and the receipt, please?"
                    },
                    {
                        "label": "Lịch sự hơn",
                        "en": "Could I get a bag and a receipt, please?"
                    }
                ],
                "keywords": [
                    "can",
                    "have",
                    "bag",
                    "receipt",
                    "please"
                ],
                "aiExplanation": {
                    "context_summary": "Câu giao tiếp hoàn chỉnh ở bước cuối cùng khi mua đồ xong tại quầy thu ngân.",
                    "grammar_points": [
                        "'bag' và 'receipt' đều là danh từ đếm được số ít nên cần mạo từ 'a' hoặc 'the'.",
                        "'receipt' là biên lai thanh toán dùng để đối chiếu, đổi trả hoặc hoàn thuế khi đi du lịch."
                    ],
                    "native_alternatives": [
                        {
                            "en": "Could I get a bag and the receipt, please?",
                            "note_vi": "Rất tự nhiên, lịch sự tại quầy thu ngân."
                        },
                        {
                            "en": "I don't need a bag, just the receipt please.",
                            "note_vi": "Hữu ích khi bạn đã mang sẵn túi riêng và chỉ cần lấy biên lai."
                        }
                    ],
                    "pro_tip": "Chú ý phát âm 'receipt': chữ 'p' hoàn toàn CÂM, đọc là /rɪˈsiːt/ (ri-sít), tuyệt đối không đọc thành 'ri-síp'."
                }
            }
        ]
    }
],
        vocab: [
            {
                "id": "v_s2_t1_01",
                "stageId": "stage_2",
                "structId": "struct_present_simple",
                "topic": "daily",
                "level": "A1",
                "term": "wake up",
                "pos": "phr.v",
                "ipa": "/weɪk ʌp/",
                "vi": "thức dậy",
                "exampleEn": "I wake up at 6 AM every day.",
                "exampleVi": "Mình thức dậy lúc 6 giờ sáng mỗi ngày."
            },
            {
                "id": "v_s2_t1_02",
                "stageId": "stage_2",
                "structId": "struct_present_simple",
                "topic": "food_shop",
                "level": "A1",
                "term": "coffee",
                "pos": "n",
                "ipa": "/ˈkɔːfi/",
                "vi": "cà phê",
                "exampleEn": "I drink a cup of coffee in the morning.",
                "exampleVi": "Mình uống một tách cà phê vào buổi sáng."
            },
            {
                "id": "v_s2_t1_03",
                "stageId": "stage_2",
                "structId": "struct_present_simple",
                "topic": "daily",
                "level": "A1",
                "term": "motorbike",
                "pos": "n",
                "ipa": "/ˈmoʊtərbaɪk/",
                "vi": "xe máy",
                "exampleEn": "He goes to work by motorbike.",
                "exampleVi": "Anh ấy đi làm bằng xe máy."
            },
            {
                "id": "v_s2_t1_04",
                "stageId": "stage_2",
                "structId": "struct_present_simple",
                "topic": "office",
                "level": "A1",
                "term": "company",
                "pos": "n",
                "ipa": "/ˈkʌmpəni/",
                "vi": "công ty",
                "exampleEn": "She works at a small company in Hanoi.",
                "exampleVi": "Cô ấy làm việc ở một công ty nhỏ tại Hà Nội."
            },
            {
                "id": "v_s2_t1_05",
                "stageId": "stage_2",
                "structId": "struct_present_simple",
                "topic": "daily",
                "level": "A1",
                "term": "dinner",
                "pos": "n",
                "ipa": "/ˈdɪnər/",
                "vi": "bữa tối",
                "exampleEn": "We have dinner together at 7 PM.",
                "exampleVi": "Chúng tôi ăn tối cùng nhau lúc 7 giờ tối."
            },
            {
                "id": "v_s2_t1_06",
                "stageId": "stage_2",
                "structId": "struct_present_simple",
                "topic": "daily",
                "level": "A1",
                "term": "weekend",
                "pos": "n",
                "ipa": "/ˈwiːkɛnd/",
                "vi": "cuối tuần",
                "exampleEn": "They watch movies on weekends.",
                "exampleVi": "Họ xem phim vào cuối tuần."
            },
            {
                "id": "v_s2_t1_07",
                "stageId": "stage_2",
                "structId": "struct_present_simple",
                "topic": "food_shop",
                "level": "A1",
                "term": "shop",
                "pos": "n",
                "ipa": "/ʃɑːp/",
                "vi": "cửa hàng",
                "exampleEn": "The shop opens at 8 AM.",
                "exampleVi": "Cửa hàng mở cửa lúc 8 giờ sáng."
            },
            {
                "id": "v_s2_t1_08",
                "stageId": "stage_2",
                "structId": "struct_present_simple",
                "topic": "food_shop",
                "level": "A1",
                "term": "spicy",
                "pos": "adj",
                "ipa": "/ˈspaɪsi/",
                "vi": "cay",
                "exampleEn": "I don't eat spicy food.",
                "exampleVi": "Mình không ăn đồ cay."
            },
            {
                "id": "v_s2_t1_09",
                "stageId": "stage_2",
                "structId": "struct_present_simple",
                "topic": "daily",
                "level": "A1",
                "term": "weekday",
                "pos": "n",
                "ipa": "/ˈwiːkdeɪ/",
                "vi": "ngày trong tuần",
                "exampleEn": "I don't go to bed late on weekdays.",
                "exampleVi": "Mình không đi ngủ muộn vào các ngày trong tuần."
            },
            {
                "id": "v_s2_t1_10",
                "stageId": "stage_2",
                "structId": "struct_present_simple",
                "topic": "daily",
                "level": "A1",
                "term": "before bed",
                "pos": "phr",
                "ipa": "/bɪˈfɔːr bɛd/",
                "vi": "trước khi đi ngủ",
                "exampleEn": "She reads books before bed.",
                "exampleVi": "Cô ấy đọc sách trước khi đi ngủ."
            },
            {
                "id": "v_s2_t2_01",
                "stageId": "stage_2",
                "structId": "struct_present_simple_q",
                "topic": "daily",
                "level": "A1",
                "term": "always",
                "pos": "adv",
                "ipa": "/ˈɔːlweɪz/",
                "vi": "luôn luôn",
                "exampleEn": "I always have breakfast at home.",
                "exampleVi": "Mình luôn ăn sáng ở nhà."
            },
            {
                "id": "v_s2_t2_02",
                "stageId": "stage_2",
                "structId": "struct_present_simple_q",
                "topic": "daily",
                "level": "A1",
                "term": "usually",
                "pos": "adv",
                "ipa": "/ˈjuːʒuəli/",
                "vi": "thường xuyên",
                "exampleEn": "What time do you usually wake up?",
                "exampleVi": "Bạn thường thức dậy lúc mấy giờ?"
            },
            {
                "id": "v_s2_t2_03",
                "stageId": "stage_2",
                "structId": "struct_present_simple_q",
                "topic": "daily",
                "level": "A1",
                "term": "often",
                "pos": "adv",
                "ipa": "/ˈɔːfən/",
                "vi": "thường, hay",
                "exampleEn": "We often eat out on Friday nights.",
                "exampleVi": "Chúng tôi hay đi ăn ngoài vào tối thứ Sáu."
            },
            {
                "id": "v_s2_t2_04",
                "stageId": "stage_2",
                "structId": "struct_present_simple_q",
                "topic": "daily",
                "level": "A1",
                "term": "sometimes",
                "pos": "adv",
                "ipa": "/ˈsʌmtaɪmz/",
                "vi": "thỉnh thoảng",
                "exampleEn": "I sometimes buy clothes online.",
                "exampleVi": "Mình thỉnh thoảng mua quần áo trên mạng."
            },
            {
                "id": "v_s2_t2_05",
                "stageId": "stage_2",
                "structId": "struct_present_simple_q",
                "topic": "daily",
                "level": "A1",
                "term": "never",
                "pos": "adv",
                "ipa": "/ˈnɛvər/",
                "vi": "không bao giờ",
                "exampleEn": "He is never late for work.",
                "exampleVi": "Anh ấy không bao giờ đi làm muộn."
            },
            {
                "id": "v_s2_t2_06",
                "stageId": "stage_2",
                "structId": "struct_present_simple_q",
                "topic": "daily",
                "level": "A1",
                "term": "exercise",
                "pos": "v",
                "ipa": "/ˈɛksərsaɪz/",
                "vi": "tập thể dục",
                "exampleEn": "How often do you exercise?",
                "exampleVi": "Bạn có hay đi tập thể dục không?"
            },
            {
                "id": "v_s2_t2_07",
                "stageId": "stage_2",
                "structId": "struct_present_simple_q",
                "topic": "daily",
                "level": "A1",
                "term": "breakfast",
                "pos": "n",
                "ipa": "/ˈbrɛkfəst/",
                "vi": "bữa sáng",
                "exampleEn": "I always have breakfast at home.",
                "exampleVi": "Mình luôn ăn sáng ở nhà."
            },
            {
                "id": "v_s2_t2_08",
                "stageId": "stage_2",
                "structId": "struct_present_simple_q",
                "topic": "food_shop",
                "level": "A1",
                "term": "eat out",
                "pos": "phr.v",
                "ipa": "/iːt aʊt/",
                "vi": "đi ăn ngoài",
                "exampleEn": "We often eat out on Friday nights.",
                "exampleVi": "Chúng tôi hay đi ăn ngoài vào tối thứ Sáu."
            },
            {
                "id": "v_s2_t2_09",
                "stageId": "stage_2",
                "structId": "struct_present_simple_q",
                "topic": "food_shop",
                "level": "A1",
                "term": "supermarket",
                "pos": "n",
                "ipa": "/ˈsuːpərmɑːrkɪt/",
                "vi": "siêu thị",
                "exampleEn": "I go to the supermarket twice a week.",
                "exampleVi": "Mình đi siêu thị hai lần một tuần."
            },
            {
                "id": "v_s2_t2_10",
                "stageId": "stage_2",
                "structId": "struct_present_simple_q",
                "topic": "daily",
                "level": "A1",
                "term": "twice a week",
                "pos": "phr",
                "ipa": "/twaɪs ə wiːk/",
                "vi": "hai lần một tuần",
                "exampleEn": "I go to the supermarket twice a week.",
                "exampleVi": "Mình đi siêu thị hai lần một tuần."
            },
            {
                "id": "v_s2_t3_01",
                "stageId": "stage_2",
                "structId": "struct_articles",
                "topic": "food_shop",
                "level": "A1",
                "term": "apple",
                "pos": "n",
                "ipa": "/ˈæpəl/",
                "vi": "quả táo",
                "exampleEn": "She eats an apple every day.",
                "exampleVi": "Cô ấy ăn một quả táo mỗi ngày."
            },
            {
                "id": "v_s2_t3_02",
                "stageId": "stage_2",
                "structId": "struct_articles",
                "topic": "daily",
                "level": "A1",
                "term": "bicycle",
                "pos": "n",
                "ipa": "/ˈbaɪsɪkəl/",
                "vi": "xe đạp",
                "exampleEn": "That is an old bicycle.",
                "exampleVi": "Đó là một chiếc xe đạp cũ."
            },
            {
                "id": "v_s2_t3_03",
                "stageId": "stage_2",
                "structId": "struct_articles",
                "topic": "daily",
                "level": "A1",
                "term": "hour",
                "pos": "n",
                "ipa": "/ˈaʊər/",
                "vi": "giờ, tiếng đồng hồ",
                "exampleEn": "I read books for an hour every night.",
                "exampleVi": "Mình đọc sách một tiếng mỗi tối."
            },
            {
                "id": "v_s2_t3_04",
                "stageId": "stage_2",
                "structId": "struct_articles",
                "topic": "food_shop",
                "level": "A1",
                "term": "restaurant",
                "pos": "n",
                "ipa": "/ˈrɛstərɑːnt/",
                "vi": "nhà hàng",
                "exampleEn": "There is a small restaurant near here.",
                "exampleVi": "Gần đây có một nhà hàng nhỏ."
            },
            {
                "id": "v_s2_t3_05",
                "stageId": "stage_2",
                "structId": "struct_articles",
                "topic": "food_shop",
                "level": "A1",
                "term": "cheap",
                "pos": "adj",
                "ipa": "/tʃiːp/",
                "vi": "rẻ",
                "exampleEn": "The food is very cheap.",
                "exampleVi": "Đồ ăn ở đó rất rẻ."
            },
            {
                "id": "v_s2_t3_06",
                "stageId": "stage_2",
                "structId": "struct_articles",
                "topic": "daily",
                "level": "A1",
                "term": "sky",
                "pos": "n",
                "ipa": "/skaɪ/",
                "vi": "bầu trời",
                "exampleEn": "The sky is very blue today.",
                "exampleVi": "Hôm nay bầu trời rất xanh."
            },
            {
                "id": "v_s2_t3_07",
                "stageId": "stage_2",
                "structId": "struct_articles",
                "topic": "daily",
                "level": "A1",
                "term": "kitchen",
                "pos": "n",
                "ipa": "/ˈkɪtʃən/",
                "vi": "nhà bếp",
                "exampleEn": "My mom is in the kitchen.",
                "exampleVi": "Mẹ mình đang ở trong bếp."
            },
            {
                "id": "v_s2_t3_08",
                "stageId": "stage_2",
                "structId": "struct_articles",
                "topic": "food_shop",
                "level": "A1",
                "term": "jacket",
                "pos": "n",
                "ipa": "/ˈdʒækɪt/",
                "vi": "áo khoác",
                "exampleEn": "I want to buy a jacket.",
                "exampleVi": "Mình muốn mua một chiếc áo khoác."
            },
                {
                "id": "v_s2_t3_09",
                "stageId": "stage_2",
                "structId": "struct_articles",
                "topic": "daily",
                "level": "A1",
                "term": "university",
                "pos": "n",
                "ipa": "/ˌjuːnəˈvɜːrsəti/",
                "vi": "trường đại học",
                "exampleEn": "She studies at a university in Hanoi.",
                "exampleVi": "Cô ấy học ở một trường đại học tại Hà Nội."
            },
            {
                "id": "v_s2_t3_10",
                "stageId": "stage_2",
                "structId": "struct_articles",
                "topic": "daily",
                "level": "A1",
                "term": "umbrella",
                "pos": "n",
                "ipa": "/ʌmˈbrɛlə/",
                "vi": "cái ô / cây dù",
                "exampleEn": "Do you have an umbrella?",
                "exampleVi": "Bạn có một chiếc ô không?"
            },
            {
                "id": "v_s2_t4_01",
                "stageId": "stage_2",
                "structId": "struct_countable_how_much_many",
                "topic": "food_shop",
                "level": "A1",
                "term": "bread",
                "pos": "n",
                "ipa": "/brɛd/",
                "vi": "bánh mì (không đếm được)",
                "exampleEn": "I usually eat bread and butter for breakfast.",
                "exampleVi": "Mình thường ăn bánh mì với bơ vào bữa sáng."
            },
            {
                "id": "v_s2_t4_02",
                "stageId": "stage_2",
                "structId": "struct_countable_how_much_many",
                "topic": "food_shop",
                "level": "A1",
                "term": "butter",
                "pos": "n",
                "ipa": "/ˈbʌtər/",
                "vi": "bơ (không đếm được)",
                "exampleEn": "I usually eat bread and butter for breakfast.",
                "exampleVi": "Mình thường ăn bánh mì với bơ vào bữa sáng."
            },
            {
                "id": "v_s2_t4_03",
                "stageId": "stage_2",
                "structId": "struct_countable_how_much_many",
                "topic": "food_shop",
                "level": "A1",
                "term": "rice",
                "pos": "n",
                "ipa": "/raɪs/",
                "vi": "gạo, cơm (không đếm được)",
                "exampleEn": "We need to buy some rice and eggs.",
                "exampleVi": "Chúng mình cần mua một ít gạo và trứng."
            },
            {
                "id": "v_s2_t4_04",
                "stageId": "stage_2",
                "structId": "struct_countable_how_much_many",
                "topic": "food_shop",
                "level": "A1",
                "term": "egg",
                "pos": "n",
                "ipa": "/ɛɡ/",
                "vi": "quả trứng",
                "exampleEn": "We need to buy some rice and eggs.",
                "exampleVi": "Chúng mình cần mua một ít gạo và trứng."
            },
            {
                "id": "v_s2_t4_05",
                "stageId": "stage_2",
                "structId": "struct_countable_how_much_many",
                "topic": "travel",
                "level": "A1",
                "term": "information",
                "pos": "n",
                "ipa": "/ˌɪnfərˈmeɪʃən/",
                "vi": "thông tin (không đếm được)",
                "exampleEn": "I need some information about the flight.",
                "exampleVi": "Mình cần một ít thông tin về chuyến bay."
            },
            {
                "id": "v_s2_t4_06",
                "stageId": "stage_2",
                "structId": "struct_countable_how_much_many",
                "topic": "travel",
                "level": "A1",
                "term": "flight",
                "pos": "n",
                "ipa": "/flaɪt/",
                "vi": "chuyến bay",
                "exampleEn": "I need some information about the flight.",
                "exampleVi": "Mình cần một ít thông tin về chuyến bay."
            },
            {
                "id": "v_s2_t4_07",
                "stageId": "stage_2",
                "structId": "struct_countable_how_much_many",
                "topic": "food_shop",
                "level": "A1",
                "term": "orange",
                "pos": "n",
                "ipa": "/ˈɔːrɪndʒ/",
                "vi": "quả cam",
                "exampleEn": "How many oranges do you want to buy?",
                "exampleVi": "Bạn muốn mua mấy quả cam?"
            },
            {
                "id": "v_s2_t4_08",
                "stageId": "stage_2",
                "structId": "struct_countable_how_much_many",
                "topic": "food_shop",
                "level": "A1",
                "term": "sugar",
                "pos": "n",
                "ipa": "/ˈʃʊɡər/",
                "vi": "đường (không đếm được)",
                "exampleEn": "How much sugar do you want in your coffee?",
                "exampleVi": "Bạn muốn bao nhiêu đường trong cà phê?"
            },
            {
                "id": "v_s2_t4_09",
                "stageId": "stage_2",
                "structId": "struct_countable_how_much_many",
                "topic": "daily",
                "level": "A1",
                "term": "spend",
                "pos": "v",
                "ipa": "/spɛnd/",
                "vi": "tiêu (tiền), dành (thời gian)",
                "exampleEn": "How much money do you spend on food every week?",
                "exampleVi": "Mỗi tuần bạn tiêu bao nhiêu tiền cho đồ ăn?"
            },
            {
                "id": "v_s2_t4_10",
                "stageId": "stage_2",
                "structId": "struct_countable_how_much_many",
                "topic": "food_shop",
                "level": "A1",
                "term": "cost",
                "pos": "v",
                "ipa": "/kɔːst/",
                "vi": "có giá, tốn (tiền)",
                "exampleEn": "How much does this shirt cost?",
                "exampleVi": "Chiếc áo sơ mi này giá bao nhiêu?"
            },
            {
                "id": "v_s2_t5_01",
                "stageId": "stage_2",
                "structId": "struct_quantifiers_a1",
                "topic": "daily",
                "level": "A1",
                "term": "a lot of",
                "pos": "phr",
                "ipa": "/ə lɑːt ʌv/",
                "vi": "rất nhiều",
                "exampleEn": "I drink a lot of water every day.",
                "exampleVi": "Mình uống rất nhiều nước mỗi ngày."
            },
            {
                "id": "v_s2_t5_02",
                "stageId": "stage_2",
                "structId": "struct_quantifiers_a1",
                "topic": "daily",
                "level": "A1",
                "term": "a few",
                "pos": "phr",
                "ipa": "/ə fjuː/",
                "vi": "một vài (dùng với danh từ đếm được)",
                "exampleEn": "I have a few close friends in Hanoi.",
                "exampleVi": "Mình có vài người bạn thân ở Hà Nội."
            },
            {
                "id": "v_s2_t5_03",
                "stageId": "stage_2",
                "structId": "struct_quantifiers_a1",
                "topic": "food_shop",
                "level": "A1",
                "term": "a little",
                "pos": "phr",
                "ipa": "/ə ˈlɪtəl/",
                "vi": "một ít, một chút (không đếm được)",
                "exampleEn": "Can I have a little sugar in my tea?",
                "exampleVi": "Cho mình xin một chút đường vào trà được không?"
            },
            {
                "id": "v_s2_t5_04",
                "stageId": "stage_2",
                "structId": "struct_quantifiers_a1",
                "topic": "food_shop",
                "level": "A1",
                "term": "customer",
                "pos": "n",
                "ipa": "/ˈkʌstəmər/",
                "vi": "khách hàng",
                "exampleEn": "This coffee shop always has a lot of customers.",
                "exampleVi": "Quán cà phê này lúc nào cũng có rất nhiều khách."
            },
            {
                "id": "v_s2_t5_05",
                "stageId": "stage_2",
                "structId": "struct_quantifiers_a1",
                "topic": "daily",
                "level": "A1",
                "term": "close friend",
                "pos": "n",
                "ipa": "/kloʊz frɛnd/",
                "vi": "bạn thân",
                "exampleEn": "I have a few close friends in Hanoi.",
                "exampleVi": "Mình có vài người bạn thân ở Hà Nội."
            },
            {
                "id": "v_s2_t5_06",
                "stageId": "stage_2",
                "structId": "struct_quantifiers_a1",
                "topic": "food_shop",
                "level": "A1",
                "term": "tomato",
                "pos": "n",
                "ipa": "/təˈmeɪtoʊ/",
                "vi": "quả cà chua",
                "exampleEn": "We need to buy a few tomatoes.",
                "exampleVi": "Chúng mình cần mua vài quả cà chua."
            },
            {
                "id": "v_s2_t5_07",
                "stageId": "stage_2",
                "structId": "struct_quantifiers_a1",
                "topic": "daily",
                "level": "A1",
                "term": "minute",
                "pos": "n",
                "ipa": "/ˈmɪnɪt/",
                "vi": "phút",
                "exampleEn": "Please wait a few minutes.",
                "exampleVi": "Làm ơn đợi một vài phút nhé."
            },
            {
                "id": "v_s2_t5_08",
                "stageId": "stage_2",
                "structId": "struct_quantifiers_a1",
                "topic": "food_shop",
                "level": "A1",
                "term": "pot",
                "pos": "n",
                "ipa": "/pɑːt/",
                "vi": "cái nồi",
                "exampleEn": "There is still a little rice in the pot.",
                "exampleVi": "Vẫn còn một ít cơm trong nồi."
            },
            {
                "id": "v_s2_t5_09",
                "stageId": "stage_2",
                "structId": "struct_quantifiers_a1",
                "topic": "food_shop",
                "level": "A1",
                "term": "winter clothes",
                "pos": "n",
                "ipa": "/ˈwɪntər kloʊðz/",
                "vi": "quần áo mùa đông",
                "exampleEn": "I don't have many winter clothes.",
                "exampleVi": "Mình không có nhiều quần áo mùa đông."
            },
            {
                "id": "v_s2_t5_10",
                "stageId": "stage_2",
                "structId": "struct_quantifiers_a1",
                "topic": "food_shop",
                "level": "A1",
                "term": "cash",
                "pos": "n",
                "ipa": "/kæʃ/",
                "vi": "tiền mặt",
                "exampleEn": "I don't have any cash on me.",
                "exampleVi": "Mình không mang theo chút tiền mặt nào cả."
            },
            {
                "id": "v_s2_t6_01",
                "stageId": "stage_2",
                "structId": "struct_ordering_shopping_a1",
                "topic": "food_shop",
                "level": "A1",
                "term": "I'd like",
                "pos": "phr",
                "ipa": "/aɪd laɪk/",
                "vi": "tôi muốn (lịch sự khi gọi món/mua đồ)",
                "exampleEn": "I'd like a bowl of beef pho, please.",
                "exampleVi": "Mình muốn gọi một bát phở bò."
            },
            {
                "id": "v_s2_t6_02",
                "stageId": "stage_2",
                "structId": "struct_ordering_shopping_a1",
                "topic": "food_shop",
                "level": "A1",
                "term": "to go",
                "pos": "phr",
                "ipa": "/tuː ɡoʊ/",
                "vi": "mang về, mang đi (đồ ăn/uống)",
                "exampleEn": "I'd like it to go, please.",
                "exampleVi": "Mình muốn mang về nhé."
            },
            {
                "id": "v_s2_t6_03",
                "stageId": "stage_2",
                "structId": "struct_ordering_shopping_a1",
                "topic": "food_shop",
                "level": "A1",
                "term": "bill",
                "pos": "n",
                "ipa": "/bɪl/",
                "vi": "hóa đơn tính tiền (nhà hàng)",
                "exampleEn": "Can I have the bill, please?",
                "exampleVi": "Cho mình xin hóa đơn tính tiền nhé?"
            },
            {
                "id": "v_s2_t6_04",
                "stageId": "stage_2",
                "structId": "struct_ordering_shopping_a1",
                "topic": "food_shop",
                "level": "A1",
                "term": "just looking",
                "pos": "phr",
                "ipa": "/dʒʌst ˈlʊkɪŋ/",
                "vi": "chỉ xem qua thôi",
                "exampleEn": "No, thank you. I'm just looking.",
                "exampleVi": "Không, cảm ơn bạn. Mình chỉ đang xem qua thôi."
            },
            {
                "id": "v_s2_t6_05",
                "stageId": "stage_2",
                "structId": "struct_ordering_shopping_a1",
                "topic": "travel",
                "level": "A1",
                "term": "souvenir",
                "pos": "n",
                "ipa": "/ˌsuːvəˈnɪr/",
                "vi": "quà lưu niệm",
                "exampleEn": "I'd like to buy a souvenir for my family.",
                "exampleVi": "Mình muốn mua một món quà lưu niệm cho gia đình."
            },
            {
                "id": "v_s2_t6_06",
                "stageId": "stage_2",
                "structId": "struct_ordering_shopping_a1",
                "topic": "food_shop",
                "level": "A1",
                "term": "try on",
                "pos": "phr.v",
                "ipa": "/traɪ ɑːn/",
                "vi": "mặc thử, đi thử",
                "exampleEn": "Can I try this jacket on?",
                "exampleVi": "Mình có thể thử chiếc áo khoác này không?"
            },
            {
                "id": "v_s2_t6_07",
                "stageId": "stage_2",
                "structId": "struct_ordering_shopping_a1",
                "topic": "food_shop",
                "level": "A1",
                "term": "fitting room",
                "pos": "n",
                "ipa": "/ˈfɪtɪŋ ruːm/",
                "vi": "phòng thử đồ",
                "exampleEn": "Excuse me, where is the fitting room?",
                "exampleVi": "Xin lỗi, phòng thử đồ ở đâu vậy ạ?"
            },
            {
                "id": "v_s2_t6_08",
                "stageId": "stage_2",
                "structId": "struct_ordering_shopping_a1",
                "topic": "food_shop",
                "level": "A1",
                "term": "medium",
                "pos": "n",
                "ipa": "/ˈmiːdiəm/",
                "vi": "cỡ vừa (size M)",
                "exampleEn": "Do you have this in a medium?",
                "exampleVi": "Bạn có chiếc này cỡ vừa không?"
            },
            {
                "id": "v_s2_t6_09",
                "stageId": "stage_2",
                "structId": "struct_ordering_shopping_a1",
                "topic": "food_shop",
                "level": "A1",
                "term": "pay by card",
                "pos": "phr",
                "ipa": "/peɪ baɪ kɑːrd/",
                "vi": "thanh toán bằng thẻ",
                "exampleEn": "Can I pay by card?",
                "exampleVi": "Mình có thể thanh toán bằng thẻ không?"
            },
            {
                "id": "v_s2_t6_10",
                "stageId": "stage_2",
                "structId": "struct_ordering_shopping_a1",
                "topic": "food_shop",
                "level": "A1",
                "term": "receipt",
                "pos": "n",
                "ipa": "/rɪˈsiːt/",
                "vi": "biên lai, hóa đơn thanh toán",
                "exampleEn": "Can I have a bag and a receipt, please?",
                "exampleVi": "Cho mình xin một cái túi và hóa đơn được không?"
            }
        ]
    });
}