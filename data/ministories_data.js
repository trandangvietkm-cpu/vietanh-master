/**
 * DỮ LIỆU CHUYỆN NGẮN PHẢN XẠ — MINI-STORY (data/ministories_data.js)
 * - Gắn vào cuối mỗi tuần của 1000 từ cốt lõi (warmup_week_1, warmup_week_2, ...) và cuối mỗi Chặng Sơ đồ học.
 * - Lưu ý: Không xóa 2 dòng đánh dấu VA_MINISTORIES_JSON_START / END vì script build_ministory_audio.py
 *   sẽ tự đọc kịch bản và ghi ngược timestamp chính xác (start / end / pauseEnd) vào đây sau khi xuất MP3.
 */
window.VA_MINISTORIES = /* VA_MINISTORIES_JSON_START */
[
    {
        "id": "ms_warmup_week_1",
        "attachTo": "warmup_week_1",
        "week": 1,
        "title": "Minh's Lazy Morning & Café Plan",
        "titleVi": "Buổi sáng lười biếng & Kế hoạch quán cà phê của Minh",
        "subtitle": "Tổng ôn phản xạ Ngày 1–7 • 27 từ cốt lõi & 12 Phrasal Verbs",
        "level": "A1",
        "isPro": false,
        "audioReady": true,
        "audioMainStory": "./audio/ministories/w1_story.mp3",
        "audioListenAnswer": "./audio/ministories/w1_qa.mp3",
        "pauseAfterQuestionSec": 3.0,
        "targetWords": [
            {
                "term": "morning",
                "vi": "buổi sáng",
                "ipa": "/ˈmɔːrnɪŋ/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "wake up",
                "vi": "tỉnh giấc, mở mắt",
                "ipa": "/weɪk ʌp/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "early",
                "vi": "sớm",
                "ipa": "/ˈɜːrli/",
                "pos": "adv",
                "type": "word"
            },
            {
                "term": "get up",
                "vi": "ra khỏi giường",
                "ipa": "/ɡet ʌp/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "turn off",
                "vi": "tắt (đèn/thiết bị)",
                "ipa": "/tɜːrn ɔːf/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "kitchen",
                "vi": "nhà bếp",
                "ipa": "/ˈkɪtʃɪn/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "light",
                "vi": "đèn, ánh sáng",
                "ipa": "/laɪt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "phone",
                "vi": "điện thoại",
                "ipa": "/foʊn/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "bag",
                "vi": "túi xách",
                "ipa": "/bæɡ/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "home",
                "vi": "nhà",
                "ipa": "/hoʊm/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "get on",
                "vi": "lên (xe buýt/tàu)",
                "ipa": "/ɡet ɑːn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "near",
                "vi": "gần",
                "ipa": "/nɪr/",
                "pos": "prep",
                "type": "word"
            },
            {
                "term": "street",
                "vi": "đường phố",
                "ipa": "/striːt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "get off",
                "vi": "xuống (xe buýt/tàu)",
                "ipa": "/ɡet ɔːf/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "quiet",
                "vi": "yên tĩnh",
                "ipa": "/ˈkwaɪət/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "hungry",
                "vi": "đói bụng",
                "ipa": "/ˈhʌŋɡri/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "eat out",
                "vi": "đi ăn ngoài",
                "ipa": "/iːt aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "check",
                "vi": "kiểm tra, xem",
                "ipa": "/tʃek/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "menu",
                "vi": "thực đơn",
                "ipa": "/ˈmenjuː/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "order",
                "vi": "gọi món",
                "ipa": "/ˈɔːrdər/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "cheap",
                "vi": "rẻ",
                "ipa": "/tʃiːp/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "coffee",
                "vi": "cà phê",
                "ipa": "/ˈkɔːfi/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "breakfast",
                "vi": "bữa sáng",
                "ipa": "/ˈbrekfəst/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "table",
                "vi": "cái bàn",
                "ipa": "/ˈteɪbl/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "practice",
                "vi": "luyện tập",
                "ipa": "/ˈpræktɪs/",
                "pos": "v/n",
                "type": "word"
            },
            {
                "term": "look up",
                "vi": "tra cứu",
                "ipa": "/lʊk ʌp/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "write down",
                "vi": "ghi chép lại",
                "ipa": "/raɪt daʊn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "note",
                "vi": "ghi chú",
                "ipa": "/noʊt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "later",
                "vi": "sau đó, lát nữa",
                "ipa": "/ˈleɪtər/",
                "pos": "adv",
                "type": "word"
            },
            {
                "term": "friend",
                "vi": "người bạn",
                "ipa": "/frend/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "hang out",
                "vi": "đi chơi, tụ tập",
                "ipa": "/hæŋ aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "pay for",
                "vi": "trả tiền cho",
                "ipa": "/peɪ fɔːr/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "bill",
                "vi": "hóa đơn",
                "ipa": "/bɪl/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "card",
                "vi": "thẻ ngân hàng",
                "ipa": "/kɑːrd/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "feel",
                "vi": "cảm thấy",
                "ipa": "/fiːl/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "tired",
                "vi": "mệt mỏi",
                "ipa": "/ˈtaɪərd/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "calm down",
                "vi": "bình tĩnh lại",
                "ipa": "/kɑːm daʊn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "smile",
                "vi": "mỉm cười",
                "ipa": "/smaɪl/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "give up",
                "vi": "bỏ cuộc",
                "ipa": "/ɡɪv ʌp/",
                "pos": "phr.v",
                "type": "pv"
            }
        ],
        "storySegments": [
            {
                "id": "s1",
                "role": "story",
                "en": "Every morning, Minh wakes up early at six a.m., but he gets up at nine a.m.!",
                "vi": "Mỗi buổi sáng, Minh tỉnh giấc sớm lúc 6 giờ, nhưng tận 9 giờ anh ấy mới ra khỏi giường!",
                "start": 0.0,
                "end": 6.27
            },
            {
                "id": "s2",
                "role": "story",
                "en": "He turns off the kitchen light, takes his phone and bag, and leaves home.",
                "vi": "Anh ấy tắt đèn nhà bếp, cầm điện thoại và túi xách, rồi rời khỏi nhà.",
                "start": 7.02,
                "end": 11.99
            },
            {
                "id": "s3",
                "role": "story",
                "en": "He gets on a bus near his street, and gets off at a quiet café.",
                "vi": "Anh ấy lên một chuyến xe buýt gần phố nhà mình, và xuống xe ở một quán cà phê yên tĩnh.",
                "start": 12.74,
                "end": 17.71
            },
            {
                "id": "s4",
                "role": "story",
                "en": "Minh is hungry, so he eats out. He checks the menu and orders cheap coffee and breakfast.",
                "vi": "Minh thấy đói nên anh ấy đi ăn ngoài. Anh ấy xem thực đơn rồi gọi cà phê giá rẻ và bữa sáng.",
                "start": 18.46,
                "end": 24.68
            },
            {
                "id": "s5",
                "role": "story",
                "en": "At a small table, he practices English. He looks up new words and writes down short notes.",
                "vi": "Tại một chiếc bàn nhỏ, anh ấy luyện tiếng Anh. Anh ấy tra cứu từ mới và ghi chép những ghi chú ngắn.",
                "start": 25.43,
                "end": 33.23
            },
            {
                "id": "s6",
                "role": "story",
                "en": "Later, his friend Lan comes to hang out, and Minh pays for the bill by card.",
                "vi": "Sau đó, bạn anh ấy là Lan đến đi chơi cùng, và Minh thanh toán hóa đơn bằng thẻ.",
                "start": 33.98,
                "end": 40.53
            },
            {
                "id": "s7",
                "role": "story",
                "en": "Minh feels a bit tired today, but he calms down, smiles, and never gives up!",
                "vi": "Hôm nay Minh cảm thấy hơi mệt một chút, nhưng anh ấy bình tĩnh lại, mỉm cười và không bao giờ bỏ cuộc!",
                "start": 41.28,
                "end": 47.69
            }
        ],
        "qaSegments": [
            {
                "id": "qa_01",
                "role": "story",
                "en": "Every morning, Minh wakes up early at six a.m., but he gets up at nine a.m.!",
                "vi": "Mỗi buổi sáng, Minh tỉnh giấc sớm lúc 6 giờ, nhưng tận 9 giờ anh ấy mới ra khỏi giường!",
                "start": 0.0,
                "end": 6.27
            },
            {
                "id": "qa_02",
                "role": "question",
                "en": "Does Minh wake up early at six a.m.?",
                "vi": "Minh có tỉnh giấc sớm lúc 6 giờ sáng không?",
                "pauseAfter": 3.0,
                "start": 7.02,
                "end": 9.95,
                "pauseEnd": 12.95
            },
            {
                "id": "qa_03",
                "role": "answer",
                "en": "Yes! He wakes up early at six a.m. every morning.",
                "vi": "Đúng rồi! Anh ấy tỉnh giấc sớm lúc 6 giờ mỗi sáng.",
                "start": 12.95,
                "end": 16.71
            },
            {
                "id": "qa_04",
                "role": "question",
                "en": "Does he get up at six a.m. too?",
                "vi": "Anh ấy có ra khỏi giường lúc 6 giờ luôn không?",
                "pauseAfter": 3.0,
                "start": 17.46,
                "end": 19.92,
                "pauseEnd": 22.92
            },
            {
                "id": "qa_05",
                "role": "answer",
                "en": "No! He wakes up at six, but he gets up at nine a.m.!",
                "vi": "Không! Anh ấy tỉnh lúc 6 giờ, nhưng tận 9 giờ sáng mới ra khỏi giường!",
                "start": 22.92,
                "end": 28.49
            },
            {
                "id": "qa_06",
                "role": "story",
                "en": "He turns off the kitchen light, takes his phone and bag, and leaves home.",
                "vi": "Anh ấy tắt đèn nhà bếp, cầm điện thoại và túi xách, rồi rời khỏi nhà.",
                "start": 29.49,
                "end": 34.46
            },
            {
                "id": "qa_07",
                "role": "question",
                "en": "Does Minh turn on the kitchen light?",
                "vi": "Minh có bật đèn nhà bếp lên không?",
                "pauseAfter": 3.0,
                "start": 35.21,
                "end": 37.53,
                "pauseEnd": 40.53
            },
            {
                "id": "qa_08",
                "role": "answer",
                "en": "No, he doesn't turn it on! He turns off the kitchen light.",
                "vi": "Không, anh ấy không bật đèn! Anh ấy tắt đèn nhà bếp.",
                "start": 40.53,
                "end": 44.71
            },
            {
                "id": "qa_09",
                "role": "question",
                "en": "What does he take before he leaves home?",
                "vi": "Anh ấy cầm theo gì trước khi rời khỏi nhà?",
                "pauseAfter": 3.0,
                "start": 45.46,
                "end": 47.97,
                "pauseEnd": 50.97
            },
            {
                "id": "qa_10",
                "role": "answer",
                "en": "His phone and his bag! He takes his phone and bag.",
                "vi": "Điện thoại và túi xách của anh ấy! Anh ấy cầm điện thoại và túi xách.",
                "start": 50.97,
                "end": 55.24
            },
            {
                "id": "qa_11",
                "role": "story",
                "en": "He gets on a bus near his street, and gets off at a quiet café.",
                "vi": "Anh ấy lên một chuyến xe buýt gần phố nhà mình, và xuống xe ở một quán cà phê yên tĩnh.",
                "start": 56.24,
                "end": 61.21
            },
            {
                "id": "qa_12",
                "role": "question",
                "en": "Does Minh get on an airplane?",
                "vi": "Minh có lên một chiếc máy bay không?",
                "pauseAfter": 3.0,
                "start": 61.96,
                "end": 63.86,
                "pauseEnd": 66.86
            },
            {
                "id": "qa_13",
                "role": "answer",
                "en": "Haha, no! Not an airplane! He gets on a bus near his street.",
                "vi": "Haha, không! Đâu phải máy bay! Anh ấy lên một chuyến xe buýt gần phố nhà mình.",
                "start": 66.86,
                "end": 72.43
            },
            {
                "id": "qa_14",
                "role": "question",
                "en": "Where does he get off?",
                "vi": "Anh ấy xuống xe ở đâu?",
                "pauseAfter": 3.0,
                "start": 73.18,
                "end": 74.67,
                "pauseEnd": 77.67
            },
            {
                "id": "qa_15",
                "role": "answer",
                "en": "At a quiet café! He gets off at a quiet café.",
                "vi": "Ở một quán cà phê yên tĩnh! Anh ấy xuống xe ở một quán cà phê yên tĩnh.",
                "start": 77.67,
                "end": 81.71
            },
            {
                "id": "qa_16",
                "role": "story",
                "en": "Minh is hungry, so he eats out. He checks the menu and orders cheap coffee and breakfast.",
                "vi": "Minh thấy đói nên anh ấy đi ăn ngoài. Anh ấy xem thực đơn rồi gọi cà phê giá rẻ và bữa sáng.",
                "start": 82.71,
                "end": 88.93
            },
            {
                "id": "qa_17",
                "role": "question",
                "en": "Is Minh hungry?",
                "vi": "Minh có đang đói bụng không?",
                "pauseAfter": 3.0,
                "start": 89.68,
                "end": 91.12,
                "pauseEnd": 94.12
            },
            {
                "id": "qa_18",
                "role": "answer",
                "en": "Yes, he is very hungry! So he eats out.",
                "vi": "Có, anh ấy rất đói! Nên anh ấy đi ăn ngoài.",
                "start": 94.12,
                "end": 97.28
            },
            {
                "id": "qa_19",
                "role": "question",
                "en": "Does he order fifty cups of coffee?",
                "vi": "Anh ấy có gọi năm mươi ly cà phê không?",
                "pauseAfter": 3.0,
                "start": 98.03,
                "end": 100.58,
                "pauseEnd": 103.58
            },
            {
                "id": "qa_20",
                "role": "answer",
                "en": "No, not fifty cups! He orders cheap coffee and breakfast.",
                "vi": "Không, đâu phải năm mươi ly! Anh ấy gọi cà phê giá rẻ và bữa sáng.",
                "start": 103.58,
                "end": 108.08
            },
            {
                "id": "qa_21",
                "role": "story",
                "en": "At a small table, he practices English. He looks up new words and writes down short notes.",
                "vi": "Tại một chiếc bàn nhỏ, anh ấy luyện tiếng Anh. Anh ấy tra cứu từ mới và ghi chép những ghi chú ngắn.",
                "start": 109.08,
                "end": 116.88
            },
            {
                "id": "qa_22",
                "role": "question",
                "en": "What does Minh practice at the table?",
                "vi": "Minh luyện tập gì tại bàn?",
                "pauseAfter": 3.0,
                "start": 117.63,
                "end": 120.0,
                "pauseEnd": 123.0
            },
            {
                "id": "qa_23",
                "role": "answer",
                "en": "English! He practices English at a small table.",
                "vi": "Tiếng Anh! Anh ấy luyện tiếng Anh tại một chiếc bàn nhỏ.",
                "start": 123.0,
                "end": 126.76
            },
            {
                "id": "qa_24",
                "role": "question",
                "en": "Does he look up new words and write down notes?",
                "vi": "Anh ấy có tra cứu từ mới và ghi chép ghi chú không?",
                "pauseAfter": 3.0,
                "start": 127.51,
                "end": 130.76,
                "pauseEnd": 133.76
            },
            {
                "id": "qa_25",
                "role": "answer",
                "en": "Yes! He looks up new words and writes down short notes.",
                "vi": "Đúng rồi! Anh ấy tra cứu từ mới và ghi chép những ghi chú ngắn.",
                "start": 133.76,
                "end": 137.89
            },
            {
                "id": "qa_26",
                "role": "story",
                "en": "Later, his friend Lan comes to hang out, and Minh pays for the bill by card.",
                "vi": "Sau đó, bạn anh ấy là Lan đến đi chơi cùng, và Minh thanh toán hóa đơn bằng thẻ.",
                "start": 138.89,
                "end": 145.44
            },
            {
                "id": "qa_27",
                "role": "question",
                "en": "Who comes to hang out with Minh?",
                "vi": "Ai đến đi chơi cùng Minh?",
                "pauseAfter": 3.0,
                "start": 146.19,
                "end": 148.14,
                "pauseEnd": 151.14
            },
            {
                "id": "qa_28",
                "role": "answer",
                "en": "His friend Lan! Lan comes to hang out with him.",
                "vi": "Bạn anh ấy là Lan! Lan đến đi chơi cùng anh ấy.",
                "start": 151.14,
                "end": 154.72
            },
            {
                "id": "qa_29",
                "role": "question",
                "en": "Does Minh pay for the bill with bananas?",
                "vi": "Minh có thanh toán hóa đơn bằng chuối không?",
                "pauseAfter": 3.0,
                "start": 155.47,
                "end": 158.12,
                "pauseEnd": 161.12
            },
            {
                "id": "qa_30",
                "role": "answer",
                "en": "Haha, no! Not with bananas! He pays for the bill by card.",
                "vi": "Haha, không! Đâu phải bằng chuối! Anh ấy thanh toán hóa đơn bằng thẻ.",
                "start": 161.12,
                "end": 166.83
            },
            {
                "id": "qa_31",
                "role": "story",
                "en": "Minh feels a bit tired today, but he calms down, smiles, and never gives up!",
                "vi": "Hôm nay Minh cảm thấy hơi mệt một chút, nhưng anh ấy bình tĩnh lại, mỉm cười và không bao giờ bỏ cuộc!",
                "start": 167.83,
                "end": 174.24
            },
            {
                "id": "qa_32",
                "role": "question",
                "en": "Does Minh give up because he feels tired?",
                "vi": "Minh có bỏ cuộc vì cảm thấy mệt không?",
                "pauseAfter": 3.0,
                "start": 174.99,
                "end": 177.64,
                "pauseEnd": 180.64
            },
            {
                "id": "qa_33",
                "role": "answer",
                "en": "No! He calms down, smiles, and never gives up! Great job!",
                "vi": "Không! Anh ấy bình tĩnh lại, mỉm cười và không bao giờ bỏ cuộc! Làm tốt lắm!",
                "start": 180.64,
                "end": 186.4
            }
        ],
        "storyDurationSec": 50.69,
        "qaDurationSec": 189.41,
        "povs": [
            {
                "key": "present",
                "label": "Hiện tại",
                "badge": "Thói quen",
                "timeMarker": "Every morning",
                "grammarNote": "Hiện tại đơn • Động từ thêm -s/-es với ngôi He/Minh",
                "useDefaultStory": true
            },
            {
                "key": "past",
                "label": "Quá khứ",
                "badge": "Hôm qua",
                "timeMarker": "Yesterday morning",
                "grammarNote": "Quá khứ đơn • Động từ chia V2/V-ed (woke, got, took, ate, paid...)",
                "audioReady": true,
                "audio": "./audio/ministories/w1_pov_past.mp3",
                "durationSec": 48.41,
                "segments": [
                    {
                        "id": "p1",
                        "role": "story",
                        "en": "Yesterday morning, Minh woke up early at six a.m., but he got up at nine a.m.!",
                        "vi": "Sáng hôm qua, Minh đã tỉnh giấc sớm lúc 6 giờ, nhưng tận 9 giờ anh ấy mới ra khỏi giường!",
                        "changes": [
                            "Yesterday morning",
                            "woke up",
                            "got up"
                        ],
                        "start": 0.0,
                        "end": 5.76
                    },
                    {
                        "id": "p2",
                        "role": "story",
                        "en": "He turned off the kitchen light, took his phone and bag, and left home.",
                        "vi": "Anh ấy đã tắt đèn nhà bếp, cầm điện thoại và túi xách, rồi rời khỏi nhà.",
                        "changes": [
                            "turned off",
                            "took",
                            "left"
                        ],
                        "start": 6.51,
                        "end": 11.43
                    },
                    {
                        "id": "p3",
                        "role": "story",
                        "en": "He got on a bus near his street, and got off at a quiet café.",
                        "vi": "Anh ấy đã lên một chuyến xe buýt gần phố nhà mình, và xuống xe ở một quán cà phê yên tĩnh.",
                        "changes": [
                            "got on",
                            "got off"
                        ],
                        "start": 12.18,
                        "end": 16.31
                    },
                    {
                        "id": "p4",
                        "role": "story",
                        "en": "Minh was hungry, so he ate out. He checked the menu and ordered cheap coffee and breakfast.",
                        "vi": "Minh đã thấy đói nên anh ấy đi ăn ngoài. Anh ấy đã xem thực đơn rồi gọi cà phê giá rẻ và bữa sáng.",
                        "changes": [
                            "was",
                            "ate out",
                            "checked",
                            "ordered"
                        ],
                        "start": 17.06,
                        "end": 23.7
                    },
                    {
                        "id": "p5",
                        "role": "story",
                        "en": "At a small table, he practiced English. He looked up new words and wrote down short notes.",
                        "vi": "Tại một chiếc bàn nhỏ, anh ấy đã luyện tiếng Anh. Anh ấy đã tra cứu từ mới và ghi chép những ghi chú ngắn.",
                        "changes": [
                            "practiced",
                            "looked up",
                            "wrote down"
                        ],
                        "start": 24.45,
                        "end": 31.51
                    },
                    {
                        "id": "p6",
                        "role": "story",
                        "en": "Later, his friend Lan came to hang out, and Minh paid for the bill by card.",
                        "vi": "Sau đó, bạn anh ấy là Lan đã đến đi chơi cùng, và Minh đã thanh toán hóa đơn bằng thẻ.",
                        "changes": [
                            "came",
                            "paid for"
                        ],
                        "start": 32.26,
                        "end": 38.44
                    },
                    {
                        "id": "p7",
                        "role": "story",
                        "en": "Minh felt a bit tired yesterday, but he calmed down, smiled, and never gave up!",
                        "vi": "Hôm qua Minh đã cảm thấy hơi mệt một chút, nhưng anh ấy đã bình tĩnh lại, mỉm cười và không bao giờ bỏ cuộc!",
                        "changes": [
                            "felt",
                            "yesterday",
                            "calmed down",
                            "smiled",
                            "gave up"
                        ],
                        "start": 39.19,
                        "end": 45.41
                    }
                ]
            },
            {
                "key": "future",
                "label": "Tương lai",
                "badge": "Ngày mai",
                "timeMarker": "Tomorrow morning",
                "grammarNote": "Tương lai đơn • will + động từ nguyên mẫu (không chia -s/-es)",
                "audioReady": true,
                "audio": "./audio/ministories/w1_pov_future.mp3",
                "durationSec": 51.53,
                "segments": [
                    {
                        "id": "f1",
                        "role": "story",
                        "en": "Tomorrow morning, Minh will wake up early at six a.m., but he will get up at nine a.m.!",
                        "vi": "Sáng mai, Minh sẽ tỉnh giấc sớm lúc 6 giờ, nhưng tận 9 giờ anh ấy mới ra khỏi giường!",
                        "changes": [
                            "Tomorrow morning",
                            "will wake up",
                            "will get up"
                        ],
                        "start": 0.0,
                        "end": 6.27
                    },
                    {
                        "id": "f2",
                        "role": "story",
                        "en": "He will turn off the kitchen light, take his phone and bag, and leave home.",
                        "vi": "Anh ấy sẽ tắt đèn nhà bếp, cầm điện thoại và túi xách, rồi rời khỏi nhà.",
                        "changes": [
                            "will turn off",
                            "take",
                            "leave"
                        ],
                        "start": 7.02,
                        "end": 12.04
                    },
                    {
                        "id": "f3",
                        "role": "story",
                        "en": "He will get on a bus near his street, and get off at a quiet café.",
                        "vi": "Anh ấy sẽ lên một chuyến xe buýt gần phố nhà mình, và xuống xe ở một quán cà phê yên tĩnh.",
                        "changes": [
                            "will get on",
                            "get off"
                        ],
                        "start": 12.79,
                        "end": 17.81
                    },
                    {
                        "id": "f4",
                        "role": "story",
                        "en": "Minh will be hungry, so he will eat out. He will check the menu and order cheap coffee and breakfast.",
                        "vi": "Minh sẽ thấy đói nên anh ấy sẽ đi ăn ngoài. Anh ấy sẽ xem thực đơn rồi gọi cà phê giá rẻ và bữa sáng.",
                        "changes": [
                            "will be",
                            "will eat out",
                            "will check",
                            "order"
                        ],
                        "start": 18.56,
                        "end": 26.13
                    },
                    {
                        "id": "f5",
                        "role": "story",
                        "en": "At a small table, he will practice English. He will look up new words and write down short notes.",
                        "vi": "Tại một chiếc bàn nhỏ, anh ấy sẽ luyện tiếng Anh. Anh ấy sẽ tra cứu từ mới và ghi chép những ghi chú ngắn.",
                        "changes": [
                            "will practice",
                            "will look up",
                            "write down"
                        ],
                        "start": 26.88,
                        "end": 34.08
                    },
                    {
                        "id": "f6",
                        "role": "story",
                        "en": "Later, his friend Lan will come to hang out, and Minh will pay for the bill by card.",
                        "vi": "Sau đó, bạn anh ấy là Lan sẽ đến đi chơi cùng, và Minh sẽ thanh toán hóa đơn bằng thẻ.",
                        "changes": [
                            "will come",
                            "will pay for"
                        ],
                        "start": 34.83,
                        "end": 40.73
                    },
                    {
                        "id": "f7",
                        "role": "story",
                        "en": "Minh will feel a bit tired tomorrow, but he will calm down, smile, and never give up!",
                        "vi": "Ngày mai Minh sẽ cảm thấy hơi mệt một chút, nhưng anh ấy sẽ bình tĩnh lại, mỉm cười và không bao giờ bỏ cuộc!",
                        "changes": [
                            "will feel",
                            "tomorrow",
                            "will calm down",
                            "smile",
                            "give up"
                        ],
                        "start": 41.48,
                        "end": 48.54
                    }
                ]
            }
        ]
    },
    {
        "id": "ms_warmup_week_2",
        "attachTo": "warmup_week_2",
        "week": 2,
        "title": "Lan's Busy Weekend: Shopping, Rain & a Tidy Room",
        "titleVi": "Cuối tuần bận rộn của Lan: Mua áo khoác, gặp mưa & Dọn phòng",
        "subtitle": "Tổng ôn phản xạ Ngày 8–14 • 27 từ cốt lõi & 13 Phrasal Verbs",
        "level": "A1",
        "isPro": false,
        "audioReady": true,
        "audioMainStory": "./audio/ministories/w2_story.mp3",
        "audioListenAnswer": "./audio/ministories/w2_qa.mp3",
        "pauseAfterQuestionSec": 3.0,
        "targetWords": [
            {
                "term": "visit",
                "vi": "đến thăm",
                "ipa": "/ˈvɪzɪt/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "close",
                "vi": "thân thiết, gần gũi",
                "ipa": "/kloʊs/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "family",
                "vi": "gia đình",
                "ipa": "/ˈfæməli/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "look after",
                "vi": "chăm sóc, trông nom",
                "ipa": "/lʊk ˈæftər/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "warm up",
                "vi": "khởi động (thể thao)",
                "ipa": "/wɔːrm ʌp/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "work out",
                "vi": "tập thể dục",
                "ipa": "/wɜːrk aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "park",
                "vi": "công viên",
                "ipa": "/pɑːrk/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "health",
                "vi": "sức khỏe",
                "ipa": "/helθ/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "energy",
                "vi": "năng lượng",
                "ipa": "/ˈenərdʒi/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "weather",
                "vi": "thời tiết",
                "ipa": "/ˈweðər/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "cold",
                "vi": "lạnh",
                "ipa": "/koʊld/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "put on",
                "vi": "mặc vào, đội vào",
                "ipa": "/pʊt ɑːn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "hat",
                "vi": "cái mũ, nón",
                "ipa": "/hæt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "go out",
                "vi": "ra ngoài đi chơi",
                "ipa": "/ɡoʊ aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "shop",
                "vi": "cửa hàng",
                "ipa": "/ʃɑːp/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "pick out",
                "vi": "chọn ra, lựa ra",
                "ipa": "/pɪk aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "warm",
                "vi": "ấm áp",
                "ipa": "/wɔːrm/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "jacket",
                "vi": "áo khoác",
                "ipa": "/ˈdʒækɪt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "try on",
                "vi": "thử (quần áo, giày dép)",
                "ipa": "/traɪ ɑːn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "size",
                "vi": "kích cỡ",
                "ipa": "/saɪz/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "mirror",
                "vi": "cái gương",
                "ipa": "/ˈmɪrər/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "find out",
                "vi": "tìm ra, phát hiện ra",
                "ipa": "/faɪnd aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "discount",
                "vi": "giảm giá, chiết khấu",
                "ipa": "/ˈdɪskaʊnt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "expensive",
                "vi": "đắt tiền",
                "ipa": "/ɪkˈspensɪv/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "buy",
                "vi": "mua",
                "ipa": "/baɪ/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "cash",
                "vi": "tiền mặt",
                "ipa": "/kæʃ/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "receipt",
                "vi": "biên lai, hóa đơn",
                "ipa": "/rɪˈsiːt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "pocket",
                "vi": "túi quần, túi áo",
                "ipa": "/ˈpɑːkɪt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "rain",
                "vi": "cơn mưa",
                "ipa": "/reɪn/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "stay in",
                "vi": "ở nhà",
                "ipa": "/steɪ ɪn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "take off",
                "vi": "cởi ra (quần áo, giày dép)",
                "ipa": "/teɪk ɔːf/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "clean up",
                "vi": "dọn dẹp sạch sẽ",
                "ipa": "/kliːn ʌp/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "mess",
                "vi": "sự bừa bộn",
                "ipa": "/mes/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "room",
                "vi": "căn phòng",
                "ipa": "/ruːm/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "put away",
                "vi": "cất đi (vào đúng chỗ)",
                "ipa": "/pʊt əˈweɪ/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "shelf",
                "vi": "cái kệ, giá sách",
                "ipa": "/ʃelf/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "tidy",
                "vi": "gọn gàng, ngăn nắp",
                "ipa": "/ˈtaɪdi/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "desk",
                "vi": "bàn làm việc, bàn học",
                "ipa": "/desk/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "keep on",
                "vi": "tiếp tục làm gì",
                "ipa": "/kiːp ɑːn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "habit",
                "vi": "thói quen",
                "ipa": "/ˈhæbɪt/",
                "pos": "n",
                "type": "word"
            }
        ],
        "storySegments": [
            {
                "id": "s1",
                "role": "story",
                "en": "Every weekend, Lan visits her close family. She loves to look after her young cousin and help her parents.",
                "vi": "Mỗi cuối tuần, Lan về thăm gia đình thân thiết của mình. Cô ấy rất thích trông nom em họ nhỏ và phụ giúp bố mẹ.",
                "start": 0.0,
                "end": 8.03
            },
            {
                "id": "s2",
                "role": "story",
                "en": "In the morning, she warms up and works out in the park for her health and energy.",
                "vi": "Vào buổi sáng, cô ấy khởi động rồi tập thể dục ở công viên để giữ sức khỏe và năng lượng.",
                "start": 8.78,
                "end": 13.84
            },
            {
                "id": "s3",
                "role": "story",
                "en": "When the weather turns cold outside, Lan puts on a hat and goes out to a shop to pick out a warm jacket.",
                "vi": "Khi thời tiết bên ngoài trở lạnh, Lan đội mũ rồi ra ngoài đến cửa hàng để chọn một chiếc áo khoác ấm.",
                "start": 14.59,
                "end": 22.62
            },
            {
                "id": "s4",
                "role": "story",
                "en": "She tries on a blue jacket in a medium size, checks the mirror, and finds out it has a big discount!",
                "vi": "Cô ấy thử một chiếc áo khoác xanh cỡ vừa, soi gương và phát hiện ra áo đang được giảm giá lớn!",
                "start": 23.37,
                "end": 31.36
            },
            {
                "id": "s5",
                "role": "story",
                "en": "It is not expensive, so she buys it with cash and puts the receipt into her pocket.",
                "vi": "Chiếc áo không hề đắt nên cô ấy mua bằng tiền mặt rồi cất biên lai vào túi áo.",
                "start": 32.11,
                "end": 37.54
            },
            {
                "id": "s6",
                "role": "story",
                "en": "When rain starts, Lan stays in, takes off her shoes, cleans up the mess in her room, and puts away every box on the shelf.",
                "vi": "Khi trời bắt đầu mưa, Lan ở nhà, cởi giày, dọn sạch đống bừa bộn trong phòng và cất gọn từng chiếc hộp lên kệ.",
                "start": 38.29,
                "end": 48.83
            },
            {
                "id": "s7",
                "role": "story",
                "en": "Finally, she relaxes at her tidy desk, reads a book, and keeps on building her daily study habit!",
                "vi": "Cuối cùng, cô ấy thư giãn bên bàn học gọn gàng, đọc sách và tiếp tục duy trì thói quen học mỗi ngày!",
                "start": 49.58,
                "end": 57.66
            }
        ],
        "qaSegments": [
            {
                "id": "qa_01",
                "role": "story",
                "en": "Every weekend, Lan visits her close family. She loves to look after her young cousin and help her parents.",
                "vi": "Mỗi cuối tuần, Lan về thăm gia đình thân thiết của mình. Cô ấy rất thích trông nom em họ nhỏ và phụ giúp bố mẹ.",
                "start": 0.0,
                "end": 8.03
            },
            {
                "id": "qa_02",
                "role": "question",
                "en": "Who does Lan visit every weekend?",
                "vi": "Mỗi cuối tuần Lan đến thăm ai?",
                "pauseAfter": 3.0,
                "start": 8.78,
                "end": 11.24,
                "pauseEnd": 14.24
            },
            {
                "id": "qa_03",
                "role": "answer",
                "en": "Her close family! Lan visits her close family every weekend.",
                "vi": "Gia đình thân thiết của cô ấy! Lan về thăm gia đình mỗi cuối tuần.",
                "start": 14.24,
                "end": 19.49
            },
            {
                "id": "qa_04",
                "role": "question",
                "en": "Does she look after a giant dinosaur?",
                "vi": "Cô ấy có trông nom một con khủng long khổng lồ không?",
                "pauseAfter": 3.0,
                "start": 20.24,
                "end": 22.79,
                "pauseEnd": 25.79
            },
            {
                "id": "qa_05",
                "role": "answer",
                "en": "Haha, no! Not a dinosaur! She looks after her young cousin.",
                "vi": "Haha, không! Đâu phải khủng long! Cô ấy trông nom em họ nhỏ của mình.",
                "start": 25.79,
                "end": 30.9
            },
            {
                "id": "qa_06",
                "role": "story",
                "en": "In the morning, she warms up and works out in the park for her health and energy.",
                "vi": "Vào buổi sáng, cô ấy khởi động rồi tập thể dục ở công viên để giữ sức khỏe và năng lượng.",
                "start": 31.9,
                "end": 36.96
            },
            {
                "id": "qa_07",
                "role": "question",
                "en": "Where does Lan warm up and work out?",
                "vi": "Lan khởi động và tập thể dục ở đâu?",
                "pauseAfter": 3.0,
                "start": 37.71,
                "end": 40.17,
                "pauseEnd": 43.17
            },
            {
                "id": "qa_08",
                "role": "answer",
                "en": "In the park! She warms up and works out in the park.",
                "vi": "Ở trong công viên! Cô ấy khởi động và tập thể dục ở công viên.",
                "start": 43.17,
                "end": 47.49
            },
            {
                "id": "qa_09",
                "role": "question",
                "en": "Does she work out for her health and energy?",
                "vi": "Cô ấy tập thể dục vì sức khỏe và năng lượng phải không?",
                "pauseAfter": 3.0,
                "start": 48.24,
                "end": 51.12,
                "pauseEnd": 54.12
            },
            {
                "id": "qa_10",
                "role": "answer",
                "en": "Yes! She works out in the morning for her health and energy.",
                "vi": "Đúng rồi! Cô ấy tập thể dục buổi sáng để giữ sức khỏe và năng lượng.",
                "start": 54.12,
                "end": 58.39
            },
            {
                "id": "qa_11",
                "role": "story",
                "en": "When the weather turns cold outside, Lan puts on a hat and goes out to a shop to pick out a warm jacket.",
                "vi": "Khi thời tiết bên ngoài trở lạnh, Lan đội mũ rồi ra ngoài đến cửa hàng để chọn một chiếc áo khoác ấm.",
                "start": 59.39,
                "end": 67.42
            },
            {
                "id": "qa_12",
                "role": "question",
                "en": "What does Lan put on when the weather turns cold?",
                "vi": "Lan đội gì vào khi thời tiết trở lạnh?",
                "pauseAfter": 3.0,
                "start": 68.17,
                "end": 71.65,
                "pauseEnd": 74.65
            },
            {
                "id": "qa_13",
                "role": "answer",
                "en": "A hat! She puts on a hat before she goes out.",
                "vi": "Một chiếc mũ! Cô ấy đội mũ vào trước khi ra ngoài.",
                "start": 74.65,
                "end": 78.41
            },
            {
                "id": "qa_14",
                "role": "question",
                "en": "Does she go to a shop to pick out a warm jacket?",
                "vi": "Cô ấy đến cửa hàng để chọn một chiếc áo khoác ấm phải không?",
                "pauseAfter": 3.0,
                "start": 79.16,
                "end": 82.46,
                "pauseEnd": 85.46
            },
            {
                "id": "qa_15",
                "role": "answer",
                "en": "Yes! She goes out to a shop to pick out a warm jacket.",
                "vi": "Đúng rồi! Cô ấy ra ngoài tới cửa hàng để chọn một chiếc áo khoác ấm.",
                "start": 85.46,
                "end": 90.01
            },
            {
                "id": "qa_16",
                "role": "story",
                "en": "She tries on a blue jacket in a medium size, checks the mirror, and finds out it has a big discount!",
                "vi": "Cô ấy thử một chiếc áo khoác xanh cỡ vừa, soi gương và phát hiện ra áo đang được giảm giá lớn!",
                "start": 91.01,
                "end": 99.0
            },
            {
                "id": "qa_17",
                "role": "question",
                "en": "What color jacket does Lan try on?",
                "vi": "Lan thử chiếc áo khoác màu gì?",
                "pauseAfter": 3.0,
                "start": 99.75,
                "end": 102.63,
                "pauseEnd": 105.63
            },
            {
                "id": "qa_18",
                "role": "answer",
                "en": "A blue jacket! She tries on a blue jacket in a medium size.",
                "vi": "Một chiếc áo khoác màu xanh dương! Cô ấy thử chiếc áo khoác xanh cỡ vừa.",
                "start": 105.63,
                "end": 110.27
            },
            {
                "id": "qa_19",
                "role": "question",
                "en": "What great news does she find out about the jacket?",
                "vi": "Cô ấy phát hiện ra tin vui gì về chiếc áo khoác?",
                "pauseAfter": 3.0,
                "start": 111.02,
                "end": 114.5,
                "pauseEnd": 117.5
            },
            {
                "id": "qa_20",
                "role": "answer",
                "en": "A big discount! She finds out the jacket has a big discount!",
                "vi": "Giảm giá lớn! Cô ấy phát hiện ra chiếc áo khoác đang có mức giảm giá lớn!",
                "start": 117.5,
                "end": 123.07
            },
            {
                "id": "qa_21",
                "role": "story",
                "en": "It is not expensive, so she buys it with cash and puts the receipt into her pocket.",
                "vi": "Chiếc áo không hề đắt nên cô ấy mua bằng tiền mặt rồi cất biên lai vào túi áo.",
                "start": 124.07,
                "end": 129.5
            },
            {
                "id": "qa_22",
                "role": "question",
                "en": "Is the blue jacket very expensive?",
                "vi": "Chiếc áo khoác xanh đó có rất đắt không?",
                "pauseAfter": 3.0,
                "start": 130.25,
                "end": 132.66,
                "pauseEnd": 135.66
            },
            {
                "id": "qa_23",
                "role": "answer",
                "en": "No, it is not expensive at all! She buys it with cash.",
                "vi": "Không, nó chẳng đắt chút nào! Cô ấy mua nó bằng tiền mặt.",
                "start": 135.66,
                "end": 140.12
            },
            {
                "id": "qa_24",
                "role": "question",
                "en": "Does she eat the receipt for lunch?",
                "vi": "Cô ấy có ăn tờ biên lai thay bữa trưa không?",
                "pauseAfter": 3.0,
                "start": 140.87,
                "end": 143.01,
                "pauseEnd": 146.01
            },
            {
                "id": "qa_25",
                "role": "answer",
                "en": "Haha, no! She puts the receipt right into her pocket!",
                "vi": "Haha, không! Cô ấy cất tờ biên lai ngay vào túi áo của mình!",
                "start": 146.01,
                "end": 150.98
            },
            {
                "id": "qa_26",
                "role": "story",
                "en": "When rain starts, Lan stays in, takes off her shoes, cleans up the mess in her room, and puts away every box on the shelf.",
                "vi": "Khi trời bắt đầu mưa, Lan ở nhà, cởi giày, dọn sạch đống bừa bộn trong phòng và cất gọn từng chiếc hộp lên kệ.",
                "start": 151.98,
                "end": 162.52
            },
            {
                "id": "qa_27",
                "role": "question",
                "en": "Does Lan go swimming in the rain?",
                "vi": "Lan có đi bơi dưới trời mưa không?",
                "pauseAfter": 3.0,
                "start": 163.27,
                "end": 165.64,
                "pauseEnd": 168.64
            },
            {
                "id": "qa_28",
                "role": "answer",
                "en": "No! She stays in and takes off her shoes.",
                "vi": "Không! Cô ấy ở trong nhà và cởi giày ra.",
                "start": 168.64,
                "end": 171.89
            },
            {
                "id": "qa_29",
                "role": "question",
                "en": "What does she do in her room?",
                "vi": "Cô ấy làm gì trong phòng của mình?",
                "pauseAfter": 3.0,
                "start": 172.64,
                "end": 174.31,
                "pauseEnd": 177.31
            },
            {
                "id": "qa_30",
                "role": "answer",
                "en": "She cleans up the mess and puts away every box on the shelf!",
                "vi": "Cô ấy dọn sạch đống bừa bộn và cất gọn từng chiếc hộp lên kệ!",
                "start": 177.31,
                "end": 181.03
            },
            {
                "id": "qa_31",
                "role": "story",
                "en": "Finally, she relaxes at her tidy desk, reads a book, and keeps on building her daily study habit!",
                "vi": "Cuối cùng, cô ấy thư giãn bên bàn học gọn gàng, đọc sách và tiếp tục duy trì thói quen học mỗi ngày!",
                "start": 182.03,
                "end": 190.11
            },
            {
                "id": "qa_32",
                "role": "question",
                "en": "Does Lan keep on building her daily study habit?",
                "vi": "Lan có tiếp tục duy trì thói quen học mỗi ngày không?",
                "pauseAfter": 3.0,
                "start": 190.86,
                "end": 194.34,
                "pauseEnd": 197.34
            },
            {
                "id": "qa_33",
                "role": "answer",
                "en": "Yes! She relaxes at her tidy desk, reads a book, and keeps on studying! Awesome!",
                "vi": "Đúng rồi! Cô ấy thư giãn bên bàn gọn gàng, đọc sách và tiếp tục học! Tuyệt vời!",
                "start": 197.34,
                "end": 205.1
            }
        ],
        "storyDurationSec": 60.67,
        "qaDurationSec": 208.12,
        "povs": [
            {
                "key": "present",
                "label": "Hiện tại",
                "badge": "Thói quen",
                "timeMarker": "Every weekend",
                "grammarNote": "Hiện tại đơn • Động từ thêm -s/-es với ngôi She/Lan",
                "useDefaultStory": true
            },
            {
                "key": "past",
                "label": "Quá khứ",
                "badge": "Cuối tuần trước",
                "timeMarker": "Last weekend",
                "grammarNote": "Quá khứ đơn • Động từ chia V2/V-ed (visited, put, went, tried, found, bought, took...)",
                "audioReady": true,
                "audio": "./audio/ministories/w2_pov_past.mp3",
                "durationSec": 60.95,
                "segments": [
                    {
                        "id": "p1",
                        "role": "story",
                        "en": "Last weekend, Lan visited her close family. She loved looking after her young cousin and helping her parents.",
                        "vi": "Cuối tuần trước, Lan đã về thăm gia đình thân thiết. Cô ấy rất thích trông nom em họ nhỏ và phụ giúp bố mẹ.",
                        "changes": [
                            "Last weekend",
                            "visited",
                            "loved"
                        ],
                        "start": 0.0,
                        "end": 8.31
                    },
                    {
                        "id": "p2",
                        "role": "story",
                        "en": "In the morning, she warmed up and worked out in the park for her health and energy.",
                        "vi": "Buổi sáng, cô ấy đã khởi động rồi tập thể dục trong công viên vì sức khỏe và năng lượng.",
                        "changes": [
                            "warmed up",
                            "worked out"
                        ],
                        "start": 9.06,
                        "end": 14.4
                    },
                    {
                        "id": "p3",
                        "role": "story",
                        "en": "When the weather turned cold outside, Lan put on a hat and went out to a shop to pick out a warm jacket.",
                        "vi": "Khi trời bên ngoài trở lạnh, Lan đã đội mũ và ra ngoài tới cửa hàng để chọn một chiếc áo khoác ấm.",
                        "changes": [
                            "turned",
                            "put on",
                            "went out"
                        ],
                        "start": 15.15,
                        "end": 22.72
                    },
                    {
                        "id": "p4",
                        "role": "story",
                        "en": "She tried on a blue jacket in a medium size, checked the mirror, and found out it had a big discount!",
                        "vi": "Cô ấy đã thử chiếc áo khoác xanh cỡ vừa, soi gương và phát hiện áo đang giảm giá lớn!",
                        "changes": [
                            "tried on",
                            "checked",
                            "found out",
                            "had"
                        ],
                        "start": 23.47,
                        "end": 31.5
                    },
                    {
                        "id": "p5",
                        "role": "story",
                        "en": "It was not expensive, so she bought it with cash and put the receipt into her pocket.",
                        "vi": "Chiếc áo đã không hề đắt nên cô ấy mua bằng tiền mặt rồi cất biên lai vào túi áo.",
                        "changes": [
                            "was",
                            "bought",
                            "put"
                        ],
                        "start": 32.25,
                        "end": 37.73
                    },
                    {
                        "id": "p6",
                        "role": "story",
                        "en": "When rain started, Lan stayed in, took off her shoes, cleaned up the mess in her room, and put away every box on the shelf.",
                        "vi": "Khi trời bắt đầu mưa, Lan đã ở nhà, cởi giày, dọn sạch phòng và cất gọn từng chiếc hộp lên kệ.",
                        "changes": [
                            "started",
                            "stayed in",
                            "took off",
                            "cleaned up",
                            "put away"
                        ],
                        "start": 38.48,
                        "end": 48.84
                    },
                    {
                        "id": "p7",
                        "role": "story",
                        "en": "Finally, she relaxed at her tidy desk, read a book, and kept on building her daily study habit!",
                        "vi": "Cuối cùng, cô ấy đã thư giãn bên bàn gọn gàng, đọc sách và tiếp tục duy trì thói quen học hằng ngày!",
                        "changes": [
                            "relaxed",
                            "read",
                            "kept on"
                        ],
                        "start": 49.59,
                        "end": 57.95
                    }
                ]
            },
            {
                "key": "future",
                "label": "Tương lai",
                "badge": "Cuối tuần sau",
                "timeMarker": "Next weekend",
                "grammarNote": "Tương lai đơn • will + động từ nguyên mẫu",
                "audioReady": true,
                "audio": "./audio/ministories/w2_pov_future.mp3",
                "durationSec": 59.98,
                "segments": [
                    {
                        "id": "f1",
                        "role": "story",
                        "en": "Next weekend, Lan will visit her close family. She will look after her young cousin and help her parents.",
                        "vi": "Cuối tuần sau, Lan sẽ về thăm gia đình thân thiết. Cô ấy sẽ trông nom em họ nhỏ và phụ giúp bố mẹ.",
                        "changes": [
                            "Next weekend",
                            "will visit",
                            "will look after"
                        ],
                        "start": 0.0,
                        "end": 8.17
                    },
                    {
                        "id": "f2",
                        "role": "story",
                        "en": "In the morning, she will warm up and work out in the park for her health and energy.",
                        "vi": "Buổi sáng, cô ấy sẽ khởi động rồi tập thể dục ở công viên vì sức khỏe và năng lượng.",
                        "changes": [
                            "will warm up",
                            "work out"
                        ],
                        "start": 8.92,
                        "end": 13.7
                    },
                    {
                        "id": "f3",
                        "role": "story",
                        "en": "When the weather turns cold outside, Lan will put on a hat and go out to a shop to pick out a warm jacket.",
                        "vi": "Khi trời bên ngoài trở lạnh, Lan sẽ đội mũ rồi ra ngoài tới cửa hàng để chọn một chiếc áo khoác ấm.",
                        "changes": [
                            "will put on",
                            "go out"
                        ],
                        "start": 14.45,
                        "end": 21.6
                    },
                    {
                        "id": "f4",
                        "role": "story",
                        "en": "She will try on a blue jacket in a medium size, check the mirror, and find out it has a big discount!",
                        "vi": "Cô ấy sẽ thử chiếc áo khoác xanh cỡ vừa, soi gương và phát hiện áo đang có giảm giá lớn!",
                        "changes": [
                            "will try on",
                            "check",
                            "find out"
                        ],
                        "start": 22.35,
                        "end": 30.11
                    },
                    {
                        "id": "f5",
                        "role": "story",
                        "en": "It will not be expensive, so she will buy it with cash and put the receipt into her pocket.",
                        "vi": "Chiếc áo sẽ không đắt nên cô ấy sẽ mua bằng tiền mặt rồi cất biên lai vào túi áo.",
                        "changes": [
                            "will not be",
                            "will buy",
                            "put"
                        ],
                        "start": 30.86,
                        "end": 36.43
                    },
                    {
                        "id": "f6",
                        "role": "story",
                        "en": "When rain starts, Lan will stay in, take off her shoes, clean up the mess in her room, and put away every box on the shelf.",
                        "vi": "Khi trời bắt đầu mưa, Lan sẽ ở nhà, cởi giày, dọn sạch phòng và cất gọn từng chiếc hộp lên kệ.",
                        "changes": [
                            "will stay in",
                            "take off",
                            "clean up",
                            "put away"
                        ],
                        "start": 37.18,
                        "end": 47.86
                    },
                    {
                        "id": "f7",
                        "role": "story",
                        "en": "Finally, she will relax at her tidy desk, read a book, and keep on building her daily study habit!",
                        "vi": "Cuối cùng, cô ấy sẽ thư giãn bên bàn gọn gàng, đọc sách và tiếp tục duy trì thói quen học mỗi ngày!",
                        "changes": [
                            "will relax",
                            "read",
                            "keep on"
                        ],
                        "start": 48.61,
                        "end": 56.97
                    }
                ]
            }
        ]
    },
    {
        "id": "ms_warmup_week_3",
        "attachTo": "warmup_week_3",
        "week": 3,
        "title": "Nam's Busy Workday & Beach Trip",
        "titleVi": "Ngày làm việc bận rộn & Chuyến đi biển của Nam",
        "subtitle": "Tổng ôn phản xạ Ngày 15–21 • 28 từ cốt lõi & 14 Phrasal Verbs",
        "level": "A1-A2",
        "isPro": false,
        "audioReady": true,
        "audioMainStory": "./audio/ministories/w3_story.mp3",
        "audioListenAnswer": "./audio/ministories/w3_qa.mp3",
        "pauseAfterQuestionSec": 3.0,
        "targetWords": [
            {
                "term": "busy",
                "vi": "bận rộn",
                "ipa": "/ˈbɪzi/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "schedule",
                "vi": "lịch trình, thời gian biểu",
                "ipa": "/ˈskedʒuːl/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "office",
                "vi": "văn phòng",
                "ipa": "/ˈɔːfɪs/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "log in",
                "vi": "đăng nhập",
                "ipa": "/lɔːɡ ɪn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "laptop",
                "vi": "máy tính xách tay",
                "ipa": "/ˈlæptɑːp/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "fill in",
                "vi": "điền vào (mẫu đơn)",
                "ipa": "/fɪl ɪn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "hand in",
                "vi": "nộp (bài tập, báo cáo)",
                "ipa": "/hænd ɪn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "report",
                "vi": "bản báo cáo",
                "ipa": "/rɪˈpɔːrt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "boss",
                "vi": "sếp, cấp trên",
                "ipa": "/bɔːs/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "save",
                "vi": "lưu lại",
                "ipa": "/seɪv/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "file",
                "vi": "tệp tin, hồ sơ",
                "ipa": "/faɪl/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "email",
                "vi": "thư điện tử",
                "ipa": "/ˈiːmeɪl/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "team",
                "vi": "đội, nhóm",
                "ipa": "/tiːm/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "log out",
                "vi": "đăng xuất",
                "ipa": "/lɔːɡ aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "meeting",
                "vi": "cuộc họp",
                "ipa": "/ˈmiːtɪŋ/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "cook",
                "vi": "nấu ăn",
                "ipa": "/kʊk/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "delicious",
                "vi": "ngon miệng",
                "ipa": "/dɪˈlɪʃəs/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "dinner",
                "vi": "bữa tối",
                "ipa": "/ˈdɪnər/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "cut up",
                "vi": "cắt nhỏ ra",
                "ipa": "/kʌt ʌp/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "vegetable",
                "vi": "rau củ",
                "ipa": "/ˈvedʒtəbl/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "run out of",
                "vi": "hết, cạn kiệt",
                "ipa": "/rʌn aʊt əv/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "salt",
                "vi": "muối",
                "ipa": "/sɔːlt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "hurry up",
                "vi": "nhanh lên",
                "ipa": "/ˈhɜːri ʌp/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "passport",
                "vi": "hộ chiếu",
                "ipa": "/ˈpæspɔːrt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "luggage",
                "vi": "hành lý",
                "ipa": "/ˈlʌɡɪdʒ/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "show up",
                "vi": "xuất hiện, có mặt",
                "ipa": "/ʃoʊ ʌp/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "late",
                "vi": "muộn, trễ",
                "ipa": "/leɪt/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "flight",
                "vi": "chuyến bay",
                "ipa": "/flaɪt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "road",
                "vi": "con đường",
                "ipa": "/roʊd/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "bridge",
                "vi": "cây cầu",
                "ipa": "/brɪdʒ/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "fast",
                "vi": "nhanh",
                "ipa": "/fæst/",
                "pos": "adv",
                "type": "word"
            },
            {
                "term": "slow down",
                "vi": "chậm lại, đi chậm lại",
                "ipa": "/sloʊ daʊn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "watch out",
                "vi": "coi chừng, cẩn thận",
                "ipa": "/wɑːtʃ aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "safe",
                "vi": "an toàn",
                "ipa": "/seɪf/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "check in",
                "vi": "làm thủ tục nhận phòng",
                "ipa": "/tʃek ɪn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "hotel",
                "vi": "khách sạn",
                "ipa": "/hoʊˈtel/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "beach",
                "vi": "bãi biển",
                "ipa": "/biːtʃ/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "check out",
                "vi": "trả phòng",
                "ipa": "/tʃek aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "headache",
                "vi": "cơn đau đầu",
                "ipa": "/ˈhedeɪk/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "medicine",
                "vi": "thuốc men",
                "ipa": "/ˈmedɪsn/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "take care of",
                "vi": "chăm sóc",
                "ipa": "/teɪk ker əv/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "get over",
                "vi": "khỏi bệnh, vượt qua",
                "ipa": "/ɡet ˈoʊvər/",
                "pos": "phr.v",
                "type": "pv"
            }
        ],
        "storySegments": [
            {
                "id": "s1",
                "role": "story",
                "en": "Every month, Nam has a busy schedule at the office. He logs in on his laptop, fills in a form, and hands in his report to his boss.",
                "vi": "Mỗi tháng, Nam đều có lịch trình bận rộn ở văn phòng. Anh ấy đăng nhập trên máy tính, điền vào mẫu đơn rồi nộp báo cáo cho sếp.",
                "start": 0.0,
                "end": 10.17
            },
            {
                "id": "s2",
                "role": "story",
                "en": "He saves the final file, sends a quick email to his team, and logs out after the meeting finishes.",
                "vi": "Anh ấy lưu tệp hoàn chỉnh, gửi một email nhanh cho cả nhóm rồi đăng xuất sau khi cuộc họp kết thúc.",
                "start": 10.92,
                "end": 17.89
            },
            {
                "id": "s3",
                "role": "story",
                "en": "Before his trip, Nam cooks a delicious dinner at home. He cuts up fresh vegetables, but he always runs out of salt!",
                "vi": "Trước chuyến đi, Nam tự nấu một bữa tối ngon miệng ở nhà. Anh ấy cắt nhỏ rau củ tươi, nhưng lúc nào cũng hết sạch muối!",
                "start": 18.64,
                "end": 28.11
            },
            {
                "id": "s4",
                "role": "story",
                "en": "The next morning, he hurries up with his passport and luggage so he never shows up late for his flight.",
                "vi": "Sáng hôm sau, anh ấy nhanh chóng chuẩn bị hộ chiếu và hành lý để không bao giờ có mặt trễ chuyến bay.",
                "start": 28.86,
                "end": 35.04
            },
            {
                "id": "s5",
                "role": "story",
                "en": "On the road across the long bridge, his taxi drives fast, so Nam tells the driver to slow down and watch out to stay safe.",
                "vi": "Trên con đường qua cây cầu dài, xe taxi chạy khá nhanh nên Nam bảo tài xế đi chậm lại và cẩn thận cho an toàn.",
                "start": 35.79,
                "end": 46.05
            },
            {
                "id": "s6",
                "role": "story",
                "en": "Nam checks in at a quiet hotel near the beach, takes happy photos, and checks out two days later.",
                "vi": "Nam nhận phòng ở một khách sạn yên tĩnh gần bãi biển, chụp vài bức ảnh vui vẻ rồi trả phòng hai ngày sau đó.",
                "start": 46.8,
                "end": 55.58
            },
            {
                "id": "s7",
                "role": "story",
                "en": "Sometimes a long trip gives him a mild headache, so Nam takes medicine, takes care of himself, and gets over it soon!",
                "vi": "Đôi khi chuyến đi dài làm anh ấy hơi đau đầu nhẹ, nên Nam uống thuốc, chăm sóc bản thân và sớm khỏe lại ngay!",
                "start": 56.33,
                "end": 65.39
            }
        ],
        "qaSegments": [
            {
                "id": "qa_01",
                "role": "story",
                "en": "Every month, Nam has a busy schedule at the office. He logs in on his laptop, fills in a form, and hands in his report to his boss.",
                "vi": "Mỗi tháng, Nam đều có lịch trình bận rộn ở văn phòng. Anh ấy đăng nhập trên máy tính, điền vào mẫu đơn rồi nộp báo cáo cho sếp.",
                "start": 0.0,
                "end": 10.17
            },
            {
                "id": "qa_02",
                "role": "question",
                "en": "Does Nam have a busy schedule at the office?",
                "vi": "Nam có lịch trình bận rộn ở văn phòng không?",
                "pauseAfter": 3.0,
                "start": 10.92,
                "end": 13.66,
                "pauseEnd": 16.66
            },
            {
                "id": "qa_03",
                "role": "answer",
                "en": "Yes! He has a busy schedule at the office every month.",
                "vi": "Có! Anh ấy có lịch trình bận rộn ở văn phòng mỗi tháng.",
                "start": 16.66,
                "end": 20.47
            },
            {
                "id": "qa_04",
                "role": "question",
                "en": "Who does he hand in his report to?",
                "vi": "Anh ấy nộp bản báo cáo cho ai?",
                "pauseAfter": 3.0,
                "start": 21.22,
                "end": 23.63,
                "pauseEnd": 26.63
            },
            {
                "id": "qa_05",
                "role": "answer",
                "en": "His boss! He fills in a form and hands in his report to his boss.",
                "vi": "Sếp của anh ấy! Anh ấy điền mẫu đơn và nộp báo cáo cho sếp.",
                "start": 26.63,
                "end": 32.85
            },
            {
                "id": "qa_06",
                "role": "story",
                "en": "He saves the final file, sends a quick email to his team, and logs out after the meeting finishes.",
                "vi": "Anh ấy lưu tệp hoàn chỉnh, gửi một email nhanh cho cả nhóm rồi đăng xuất sau khi cuộc họp kết thúc.",
                "start": 33.85,
                "end": 40.82
            },
            {
                "id": "qa_07",
                "role": "question",
                "en": "Does Nam forget to save the final file?",
                "vi": "Nam có quên lưu tệp hoàn chỉnh không?",
                "pauseAfter": 3.0,
                "start": 41.57,
                "end": 44.45,
                "pauseEnd": 47.45
            },
            {
                "id": "qa_08",
                "role": "answer",
                "en": "No! He saves the final file and sends a quick email to his team.",
                "vi": "Không! Anh ấy lưu tệp hoàn chỉnh và gửi email nhanh cho cả nhóm.",
                "start": 47.45,
                "end": 52.56
            },
            {
                "id": "qa_09",
                "role": "question",
                "en": "When does he log out of his laptop?",
                "vi": "Khi nào thì anh ấy đăng xuất khỏi máy tính?",
                "pauseAfter": 3.0,
                "start": 53.31,
                "end": 55.63,
                "pauseEnd": 58.63
            },
            {
                "id": "qa_10",
                "role": "answer",
                "en": "After the meeting finishes! He logs out after the meeting finishes.",
                "vi": "Sau khi cuộc họp kết thúc! Anh ấy đăng xuất sau khi cuộc họp kết thúc.",
                "start": 58.63,
                "end": 63.04
            },
            {
                "id": "qa_11",
                "role": "story",
                "en": "Before his trip, Nam cooks a delicious dinner at home. He cuts up fresh vegetables, but he always runs out of salt!",
                "vi": "Trước chuyến đi, Nam tự nấu một bữa tối ngon miệng ở nhà. Anh ấy cắt nhỏ rau củ tươi, nhưng lúc nào cũng hết sạch muối!",
                "start": 64.04,
                "end": 73.51
            },
            {
                "id": "qa_12",
                "role": "question",
                "en": "Does Nam cut up old shoes for dinner?",
                "vi": "Nam có cắt nhỏ giày cũ để nấu bữa tối không?",
                "pauseAfter": 3.0,
                "start": 74.26,
                "end": 76.81,
                "pauseEnd": 79.81
            },
            {
                "id": "qa_13",
                "role": "answer",
                "en": "Haha, no! Not old shoes! He cuts up fresh vegetables!",
                "vi": "Haha, không! Đâu phải giày cũ! Anh ấy cắt nhỏ rau củ tươi!",
                "start": 79.81,
                "end": 85.24
            },
            {
                "id": "qa_14",
                "role": "question",
                "en": "What does he always run out of?",
                "vi": "Anh ấy lúc nào cũng bị hết thứ gì?",
                "pauseAfter": 3.0,
                "start": 85.99,
                "end": 88.08,
                "pauseEnd": 91.08
            },
            {
                "id": "qa_15",
                "role": "answer",
                "en": "Salt! He always runs out of salt in the kitchen!",
                "vi": "Muối! Anh ấy lúc nào cũng hết muối trong bếp!",
                "start": 91.08,
                "end": 94.66
            },
            {
                "id": "qa_16",
                "role": "story",
                "en": "The next morning, he hurries up with his passport and luggage so he never shows up late for his flight.",
                "vi": "Sáng hôm sau, anh ấy nhanh chóng chuẩn bị hộ chiếu và hành lý để không bao giờ có mặt trễ chuyến bay.",
                "start": 95.66,
                "end": 101.84
            },
            {
                "id": "qa_17",
                "role": "question",
                "en": "What does Nam take with him to the airport?",
                "vi": "Nam mang theo gì ra sân bay?",
                "pauseAfter": 3.0,
                "start": 102.59,
                "end": 105.05,
                "pauseEnd": 108.05
            },
            {
                "id": "qa_18",
                "role": "answer",
                "en": "His passport and luggage! He hurries up with his passport and luggage.",
                "vi": "Hộ chiếu và hành lý của anh ấy! Anh ấy nhanh chóng mang theo hộ chiếu và hành lý.",
                "start": 108.05,
                "end": 114.55
            },
            {
                "id": "qa_19",
                "role": "question",
                "en": "Does he show up late for his flight?",
                "vi": "Anh ấy có đến muộn chuyến bay không?",
                "pauseAfter": 3.0,
                "start": 115.3,
                "end": 117.48,
                "pauseEnd": 120.48
            },
            {
                "id": "qa_20",
                "role": "answer",
                "en": "No, never! He hurries up so he never shows up late.",
                "vi": "Không, chẳng bao giờ! Anh ấy luôn nhanh lên để không bao giờ đến muộn.",
                "start": 120.48,
                "end": 124.57
            },
            {
                "id": "qa_21",
                "role": "story",
                "en": "On the road across the long bridge, his taxi drives fast, so Nam tells the driver to slow down and watch out to stay safe.",
                "vi": "Trên con đường qua cây cầu dài, xe taxi chạy khá nhanh nên Nam bảo tài xế đi chậm lại và cẩn thận cho an toàn.",
                "start": 125.57,
                "end": 135.83
            },
            {
                "id": "qa_22",
                "role": "question",
                "en": "Does his taxi drive slowly across the bridge?",
                "vi": "Chiếc taxi của anh ấy có chạy chậm qua cây cầu không?",
                "pauseAfter": 3.0,
                "start": 136.58,
                "end": 139.6,
                "pauseEnd": 142.6
            },
            {
                "id": "qa_23",
                "role": "answer",
                "en": "No! His taxi drives fast across the long bridge.",
                "vi": "Không! Chiếc taxi chạy rất nhanh qua cây cầu dài.",
                "start": 142.6,
                "end": 146.92
            },
            {
                "id": "qa_24",
                "role": "question",
                "en": "What does Nam tell the driver to do?",
                "vi": "Nam bảo bác tài làm gì?",
                "pauseAfter": 3.0,
                "start": 147.67,
                "end": 149.95,
                "pauseEnd": 152.95
            },
            {
                "id": "qa_25",
                "role": "answer",
                "en": "To slow down and watch out! He wants to stay safe on the road.",
                "vi": "Đi chậm lại và cẩn thận! Anh ấy muốn giữ an toàn trên đường.",
                "start": 152.95,
                "end": 157.22
            },
            {
                "id": "qa_26",
                "role": "story",
                "en": "Nam checks in at a quiet hotel near the beach, takes happy photos, and checks out two days later.",
                "vi": "Nam nhận phòng ở một khách sạn yên tĩnh gần bãi biển, chụp vài bức ảnh vui vẻ rồi trả phòng hai ngày sau đó.",
                "start": 158.22,
                "end": 167.0
            },
            {
                "id": "qa_27",
                "role": "question",
                "en": "Where does Nam check in?",
                "vi": "Nam làm thủ tục nhận phòng ở đâu?",
                "pauseAfter": 3.0,
                "start": 167.75,
                "end": 169.38,
                "pauseEnd": 172.38
            },
            {
                "id": "qa_28",
                "role": "answer",
                "en": "At a quiet hotel near the beach! He checks in near the beach.",
                "vi": "Ở một khách sạn yên tĩnh gần bãi biển! Anh ấy nhận phòng gần bãi biển.",
                "start": 172.38,
                "end": 177.07
            },
            {
                "id": "qa_29",
                "role": "question",
                "en": "Does he check out two years later?",
                "vi": "Anh ấy trả phòng sau hai năm luôn phải không?",
                "pauseAfter": 3.0,
                "start": 177.82,
                "end": 179.96,
                "pauseEnd": 182.96
            },
            {
                "id": "qa_30",
                "role": "answer",
                "en": "Haha, no! Not two years! He checks out two days later.",
                "vi": "Haha, không! Đâu phải hai năm! Anh ấy trả phòng hai ngày sau đó.",
                "start": 182.96,
                "end": 188.07
            },
            {
                "id": "qa_31",
                "role": "story",
                "en": "Sometimes a long trip gives him a mild headache, so Nam takes medicine, takes care of himself, and gets over it soon!",
                "vi": "Đôi khi chuyến đi dài làm anh ấy hơi đau đầu nhẹ, nên Nam uống thuốc, chăm sóc bản thân và sớm khỏe lại ngay!",
                "start": 189.07,
                "end": 198.13
            },
            {
                "id": "qa_32",
                "role": "question",
                "en": "How does Nam get over his mild headache?",
                "vi": "Nam làm cách nào để hết cơn đau đầu nhẹ?",
                "pauseAfter": 3.0,
                "start": 198.88,
                "end": 201.39,
                "pauseEnd": 204.39
            },
            {
                "id": "qa_33",
                "role": "answer",
                "en": "He takes medicine and takes care of himself, so he gets over it soon! Well done!",
                "vi": "Anh ấy uống thuốc và chăm sóc bản thân nên sớm khỏe lại ngay! Làm tốt lắm!",
                "start": 204.39,
                "end": 210.66
            }
        ],
        "storyDurationSec": 68.38,
        "qaDurationSec": 213.65,
        "povs": [
            {
                "key": "present",
                "label": "Hiện tại",
                "badge": "Thói quen",
                "timeMarker": "Every month",
                "grammarNote": "Hiện tại đơn • Động từ thêm -s/-es với ngôi He/Nam",
                "useDefaultStory": true
            },
            {
                "key": "past",
                "label": "Quá khứ",
                "badge": "Tháng trước",
                "timeMarker": "Last month",
                "grammarNote": "Quá khứ đơn • Động từ chia V2/V-ed (had, logged, sent, ran, drove, took, got...)",
                "audioReady": true,
                "audio": "./audio/ministories/w3_pov_past.mp3",
                "durationSec": 64.44,
                "segments": [
                    {
                        "id": "p1",
                        "role": "story",
                        "en": "Last month, Nam had a busy schedule at the office. He logged in on his laptop, filled in a form, and handed in his report to his boss.",
                        "vi": "Tháng trước, Nam đã có lịch trình bận rộn ở văn phòng. Anh ấy đăng nhập trên máy tính, điền đơn và nộp báo cáo cho sếp.",
                        "changes": [
                            "Last month",
                            "had",
                            "logged in",
                            "filled in",
                            "handed in"
                        ],
                        "start": 0.0,
                        "end": 9.85
                    },
                    {
                        "id": "p2",
                        "role": "story",
                        "en": "He saved the final file, sent a quick email to his team, and logged out after the meeting finished.",
                        "vi": "Anh ấy đã lưu tệp hoàn chỉnh, gửi email nhanh cho cả nhóm và đăng xuất sau khi cuộc họp kết thúc.",
                        "changes": [
                            "saved",
                            "sent",
                            "logged out",
                            "finished"
                        ],
                        "start": 10.6,
                        "end": 17.66
                    },
                    {
                        "id": "p3",
                        "role": "story",
                        "en": "Before his trip, Nam cooked a delicious dinner at home. He cut up fresh vegetables, but he ran out of salt!",
                        "vi": "Trước chuyến đi, Nam đã nấu một bữa tối ngon ở nhà. Anh ấy cắt nhỏ rau củ tươi, nhưng lại hết sạch muối!",
                        "changes": [
                            "cooked",
                            "cut up",
                            "ran out of"
                        ],
                        "start": 18.41,
                        "end": 26.86
                    },
                    {
                        "id": "p4",
                        "role": "story",
                        "en": "The next morning, he hurried up with his passport and luggage so he didn't show up late for his flight.",
                        "vi": "Sáng hôm sau, anh ấy đã vội vã mang theo hộ chiếu và hành lý để không đến trễ chuyến bay.",
                        "changes": [
                            "hurried up",
                            "didn't show up"
                        ],
                        "start": 27.61,
                        "end": 33.65
                    },
                    {
                        "id": "p5",
                        "role": "story",
                        "en": "On the road across the long bridge, his taxi drove fast, so Nam told the driver to slow down and watch out to stay safe.",
                        "vi": "Trên đường qua cây cầu dài, xe taxi chạy rất nhanh nên Nam đã bảo tài xế đi chậm lại và cẩn thận cho an toàn.",
                        "changes": [
                            "drove",
                            "told"
                        ],
                        "start": 34.4,
                        "end": 43.83
                    },
                    {
                        "id": "p6",
                        "role": "story",
                        "en": "Nam checked in at a quiet hotel near the beach, took happy photos, and checked out two days later.",
                        "vi": "Nam đã nhận phòng tại một khách sạn yên tĩnh gần biển, chụp ảnh vui vẻ rồi trả phòng hai ngày sau.",
                        "changes": [
                            "checked in",
                            "took",
                            "checked out"
                        ],
                        "start": 44.58,
                        "end": 52.71
                    },
                    {
                        "id": "p7",
                        "role": "story",
                        "en": "The long trip gave him a mild headache, so Nam took medicine, took care of himself, and got over it soon!",
                        "vi": "Chuyến đi dài đã làm anh ấy hơi đau đầu nhẹ, nên Nam uống thuốc, chăm sóc bản thân và sớm khỏe lại ngay!",
                        "changes": [
                            "gave",
                            "took",
                            "took care of",
                            "got over"
                        ],
                        "start": 53.46,
                        "end": 61.45
                    }
                ]
            },
            {
                "key": "future",
                "label": "Tương lai",
                "badge": "Tháng tới",
                "timeMarker": "Next month",
                "grammarNote": "Tương lai đơn • will + động từ nguyên mẫu",
                "audioReady": true,
                "audio": "./audio/ministories/w3_pov_future.mp3",
                "durationSec": 68.94,
                "segments": [
                    {
                        "id": "f1",
                        "role": "story",
                        "en": "Next month, Nam will have a busy schedule at the office. He will log in on his laptop, fill in a form, and hand in his report to his boss.",
                        "vi": "Tháng tới, Nam sẽ có lịch trình bận rộn ở văn phòng. Anh ấy sẽ đăng nhập máy tính, điền đơn và nộp báo cáo cho sếp.",
                        "changes": [
                            "Next month",
                            "will have",
                            "will log in",
                            "fill in",
                            "hand in"
                        ],
                        "start": 0.0,
                        "end": 10.68
                    },
                    {
                        "id": "f2",
                        "role": "story",
                        "en": "He will save the final file, send a quick email to his team, and log out after the meeting finishes.",
                        "vi": "Anh ấy sẽ lưu tệp hoàn chỉnh, gửi email nhanh cho cả nhóm rồi đăng xuất sau khi cuộc họp kết thúc.",
                        "changes": [
                            "will save",
                            "send",
                            "log out"
                        ],
                        "start": 11.43,
                        "end": 19.05
                    },
                    {
                        "id": "f3",
                        "role": "story",
                        "en": "Before his trip, Nam will cook a delicious dinner at home. He will cut up fresh vegetables, and he will probably run out of salt again!",
                        "vi": "Trước chuyến đi, Nam sẽ nấu bữa tối ngon ở nhà. Anh ấy sẽ cắt nhỏ rau củ tươi, và chắc lại hết muối nữa thôi!",
                        "changes": [
                            "will cook",
                            "will cut up",
                            "will probably run out of"
                        ],
                        "start": 19.8,
                        "end": 29.92
                    },
                    {
                        "id": "f4",
                        "role": "story",
                        "en": "The next morning, he will hurry up with his passport and luggage so he won't show up late for his flight.",
                        "vi": "Sáng hôm sau, anh ấy sẽ chuẩn bị thật nhanh hộ chiếu và hành lý để không bị đến trễ chuyến bay.",
                        "changes": [
                            "will hurry up",
                            "won't show up"
                        ],
                        "start": 30.67,
                        "end": 37.17
                    },
                    {
                        "id": "f5",
                        "role": "story",
                        "en": "On the road across the long bridge, his taxi will drive fast, so Nam will tell the driver to slow down and watch out to stay safe.",
                        "vi": "Trên đường qua cây cầu dài, xe taxi sẽ chạy nhanh nên Nam sẽ nhắc tài xế đi chậm lại và cẩn thận cho an toàn.",
                        "changes": [
                            "will drive",
                            "will tell"
                        ],
                        "start": 37.92,
                        "end": 48.18
                    },
                    {
                        "id": "f6",
                        "role": "story",
                        "en": "Nam will check in at a quiet hotel near the beach, take happy photos, and check out two days later.",
                        "vi": "Nam sẽ nhận phòng tại một khách sạn yên tĩnh gần biển, chụp ảnh vui vẻ rồi trả phòng hai ngày sau.",
                        "changes": [
                            "will check in",
                            "take",
                            "check out"
                        ],
                        "start": 48.93,
                        "end": 57.2
                    },
                    {
                        "id": "f7",
                        "role": "story",
                        "en": "If the long trip gives him a mild headache, Nam will take medicine, take care of himself, and get over it soon!",
                        "vi": "Nếu chuyến đi dài làm anh ấy hơi đau đầu nhẹ, Nam sẽ uống thuốc, chăm sóc bản thân và sớm khỏe lại ngay!",
                        "changes": [
                            "will take",
                            "take care of",
                            "get over"
                        ],
                        "start": 57.95,
                        "end": 65.94
                    }
                ]
            }
        ]
    },
    {
        "id": "ms_warmup_week_4",
        "attachTo": "warmup_week_4",
        "week": 4,
        "title": "Linh, Milo & the Missing House Key",
        "titleVi": "Linh, chú mèo Milo & Chiếc chìa khóa mất tích",
        "subtitle": "Tổng ôn phản xạ Ngày 22–28 • 28 từ cốt lõi & 14 Phrasal Verbs",
        "level": "A1-A2",
        "isPro": false,
        "audioReady": true,
        "audioMainStory": "./audio/ministories/w4_story.mp3",
        "audioListenAnswer": "./audio/ministories/w4_qa.mp3",
        "pauseAfterQuestionSec": 3.0,
        "targetWords": [
            {
                "term": "fold",
                "vi": "gấp, xếp (quần áo, chăn)",
                "ipa": "/foʊld/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "blanket",
                "vi": "cái chăn, mền",
                "ipa": "/ˈblæŋkɪt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "put down",
                "vi": "đặt xuống",
                "ipa": "/pʊt daʊn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "tea",
                "vi": "trà",
                "ipa": "/tiː/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "cup",
                "vi": "cái tách, cốc",
                "ipa": "/kʌp/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "clear up",
                "vi": "dọn dẹp sạch sẽ",
                "ipa": "/klɪr ʌp/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "neat",
                "vi": "gọn gàng, ngăn nắp",
                "ipa": "/niːt/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "throw away",
                "vi": "vứt bỏ",
                "ipa": "/θroʊ əˈweɪ/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "put back",
                "vi": "đặt lại chỗ cũ",
                "ipa": "/pʊt bæk/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "pen",
                "vi": "cây bút",
                "ipa": "/pen/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "drawer",
                "vi": "ngăn kéo",
                "ipa": "/drɔːr/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "clock",
                "vi": "đồng hồ treo tường",
                "ipa": "/klɑːk/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "forget",
                "vi": "quên",
                "ipa": "/fərˈɡet/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "key",
                "vi": "chìa khóa",
                "ipa": "/kiː/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "worried",
                "vi": "lo lắng",
                "ipa": "/ˈwɜːrid/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "look for",
                "vi": "tìm kiếm",
                "ipa": "/lʊk fɔːr/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "everywhere",
                "vi": "khắp mọi nơi",
                "ipa": "/ˈevriwer/",
                "pos": "adv",
                "type": "word"
            },
            {
                "term": "look around",
                "vi": "nhìn xung quanh",
                "ipa": "/lʊk əˈraʊnd/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "sofa",
                "vi": "ghế sô-pha",
                "ipa": "/ˈsoʊfə/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "pillow",
                "vi": "cái gối",
                "ipa": "/ˈpɪloʊ/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "missing",
                "vi": "bị mất tích, thất lạc",
                "ipa": "/ˈmɪsɪŋ/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "suddenly",
                "vi": "đột nhiên, bất ngờ",
                "ipa": "/ˈsʌdnli/",
                "pos": "adv",
                "type": "word"
            },
            {
                "term": "cute",
                "vi": "dễ thương",
                "ipa": "/kjuːt/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "cat",
                "vi": "con mèo",
                "ipa": "/kæt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "run away",
                "vi": "chạy đi, bỏ chạy",
                "ipa": "/rʌn əˈweɪ/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "carpet",
                "vi": "tấm thảm",
                "ipa": "/ˈkɑːrpɪt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "balcony",
                "vi": "ban công",
                "ipa": "/ˈbælkəni/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "come back",
                "vi": "quay trở lại",
                "ipa": "/kʌm bæk/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "corner",
                "vi": "góc (phòng, phố)",
                "ipa": "/ˈkɔːrnər/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "soft",
                "vi": "mềm mại, êm ái",
                "ipa": "/sɔːft/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "paw",
                "vi": "bàn chân (thú cưng)",
                "ipa": "/pɔː/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "look at",
                "vi": "nhìn vào",
                "ipa": "/lʊk æt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "come across",
                "vi": "tình cờ thấy",
                "ipa": "/kʌm əˈkrɔːs/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "pick up",
                "vi": "nhặt lên",
                "ipa": "/pɪk ʌp/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "relief",
                "vi": "cảm giác nhẹ nhõm",
                "ipa": "/rɪˈliːf/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "laugh",
                "vi": "cười lớn",
                "ipa": "/læf/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "funny",
                "vi": "hài hước, buồn cười",
                "ipa": "/ˈfʌni/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "get down",
                "vi": "làm buồn, làm nản lòng",
                "ipa": "/ɡet daʊn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "cheer up",
                "vi": "vui lên, phấn chấn lại",
                "ipa": "/tʃɪr ʌp/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "listen to",
                "vi": "lắng nghe",
                "ipa": "/ˈlɪsn tu/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "peaceful",
                "vi": "yên bình, thanh thản",
                "ipa": "/ˈpiːsfl/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "music",
                "vi": "âm nhạc",
                "ipa": "/ˈmjuːzɪk/",
                "pos": "n",
                "type": "word"
            }
        ],
        "storySegments": [
            {
                "id": "s1",
                "role": "story",
                "en": "Every Sunday morning, Linh folds her warm blanket, puts down her tea cup, and clears up her neat room.",
                "vi": "Mỗi sáng Chủ nhật, Linh gấp chiếc chăn ấm, đặt tách trà xuống và dọn sạch căn phòng gọn gàng của mình.",
                "start": 0.0,
                "end": 7.89
            },
            {
                "id": "s2",
                "role": "story",
                "en": "She throws away old paper, puts back her pen inside the desk drawer, and checks the clock on the wall.",
                "vi": "Cô ấy vứt bỏ giấy cũ, đặt lại cây bút vào trong ngăn kéo bàn và xem đồng hồ trên tường.",
                "start": 8.64,
                "end": 16.77
            },
            {
                "id": "s3",
                "role": "story",
                "en": "Before leaving, Linh forgets where her house key is, so she feels worried and looks for it everywhere!",
                "vi": "Trước khi ra ngoài, Linh quên mất chìa khóa nhà ở đâu, nên cô ấy thấy lo lắng và tìm khắp mọi nơi!",
                "start": 17.52,
                "end": 25.79
            },
            {
                "id": "s4",
                "role": "story",
                "en": "She looks around behind the sofa, under the pillow, and near the lamp, but the key is still missing.",
                "vi": "Cô ấy nhìn quanh phía sau ghế sô-pha, dưới gối và gần chiếc đèn, nhưng chìa khóa vẫn biệt tăm.",
                "start": 26.54,
                "end": 33.78
            },
            {
                "id": "s5",
                "role": "story",
                "en": "Suddenly, her cute cat Milo runs away across the carpet to the balcony, then comes back and taps the sofa corner with his soft paw.",
                "vi": "Đột nhiên, chú mèo dễ thương Milo chạy vụt qua tấm thảm ra ban công, rồi quay lại khều vào góc ghế sô-pha bằng bàn chân mềm.",
                "start": 34.53,
                "end": 45.44
            },
            {
                "id": "s6",
                "role": "story",
                "en": "Linh looks at the corner, comes across her silver key right there, and picks it up with huge relief!",
                "vi": "Linh nhìn vào góc ghế, tình cờ thấy ngay chiếc chìa khóa bạc ở đó và nhặt lên trong cảm giác nhẹ nhõm vô cùng!",
                "start": 46.19,
                "end": 53.3
            },
            {
                "id": "s7",
                "role": "story",
                "en": "She laughs at her funny pet, never lets small problems get her down, cheers up fast, and enjoys listening to peaceful music!",
                "vi": "Cô ấy bật cười trước chú thú cưng hài hước, không bao giờ để chuyện nhỏ làm mình nản lòng, nhanh chóng vui lên và tận hưởng bản nhạc yên bình!",
                "start": 54.05,
                "end": 64.82
            }
        ],
        "qaSegments": [
            {
                "id": "qa_01",
                "role": "story",
                "en": "Every Sunday morning, Linh folds her warm blanket, puts down her tea cup, and clears up her neat room.",
                "vi": "Mỗi sáng Chủ nhật, Linh gấp chiếc chăn ấm, đặt tách trà xuống và dọn sạch căn phòng gọn gàng của mình.",
                "start": 0.0,
                "end": 7.89
            },
            {
                "id": "qa_02",
                "role": "question",
                "en": "What does Linh fold every Sunday morning?",
                "vi": "Mỗi sáng Chủ nhật Linh gấp thứ gì?",
                "pauseAfter": 3.0,
                "start": 8.64,
                "end": 11.47,
                "pauseEnd": 14.47
            },
            {
                "id": "qa_03",
                "role": "answer",
                "en": "Her warm blanket! She folds her warm blanket every Sunday morning.",
                "vi": "Chiếc chăn ấm của cô ấy! Cô ấy gấp chiếc chăn ấm mỗi sáng Chủ nhật.",
                "start": 14.47,
                "end": 20.32
            },
            {
                "id": "qa_04",
                "role": "question",
                "en": "Does she clear up her neat room?",
                "vi": "Cô ấy có dọn dẹp sạch căn phòng gọn gàng của mình không?",
                "pauseAfter": 3.0,
                "start": 21.07,
                "end": 23.16,
                "pauseEnd": 26.16
            },
            {
                "id": "qa_05",
                "role": "answer",
                "en": "Yes! She puts down her tea cup and clears up her neat room.",
                "vi": "Có! Cô ấy đặt tách trà xuống và dọn sạch căn phòng gọn gàng của mình.",
                "start": 26.16,
                "end": 30.43
            },
            {
                "id": "qa_06",
                "role": "story",
                "en": "She throws away old paper, puts back her pen inside the desk drawer, and checks the clock on the wall.",
                "vi": "Cô ấy vứt bỏ giấy cũ, đặt lại cây bút vào trong ngăn kéo bàn và xem đồng hồ trên tường.",
                "start": 31.43,
                "end": 39.56
            },
            {
                "id": "qa_07",
                "role": "question",
                "en": "Does Linh throw away her laptop?",
                "vi": "Linh có vứt bỏ máy tính xách tay của mình không?",
                "pauseAfter": 3.0,
                "start": 40.31,
                "end": 42.54,
                "pauseEnd": 45.54
            },
            {
                "id": "qa_08",
                "role": "answer",
                "en": "Haha, no! Not her laptop! She only throws away old paper.",
                "vi": "Haha, không! Đâu phải máy tính! Cô ấy chỉ vứt bỏ giấy cũ thôi.",
                "start": 45.54,
                "end": 51.16
            },
            {
                "id": "qa_09",
                "role": "question",
                "en": "Where does she put back her pen?",
                "vi": "Cô ấy đặt lại cây bút ở đâu?",
                "pauseAfter": 3.0,
                "start": 51.91,
                "end": 53.95,
                "pauseEnd": 56.95
            },
            {
                "id": "qa_10",
                "role": "answer",
                "en": "Inside the desk drawer! She puts back her pen inside the desk drawer.",
                "vi": "Ở trong ngăn kéo bàn! Cô ấy đặt lại cây bút vào trong ngăn kéo bàn.",
                "start": 56.95,
                "end": 62.99
            },
            {
                "id": "qa_11",
                "role": "story",
                "en": "Before leaving, Linh forgets where her house key is, so she feels worried and looks for it everywhere!",
                "vi": "Trước khi ra ngoài, Linh quên mất chìa khóa nhà ở đâu, nên cô ấy thấy lo lắng và tìm khắp mọi nơi!",
                "start": 63.99,
                "end": 72.26
            },
            {
                "id": "qa_12",
                "role": "question",
                "en": "What does Linh forget before leaving?",
                "vi": "Trước khi ra ngoài Linh quên mất điều gì?",
                "pauseAfter": 3.0,
                "start": 73.01,
                "end": 75.29,
                "pauseEnd": 78.29
            },
            {
                "id": "qa_13",
                "role": "answer",
                "en": "Her house key! She forgets where her house key is.",
                "vi": "Chìa khóa nhà của cô ấy! Cô ấy quên mất chìa khóa nhà ở đâu.",
                "start": 78.29,
                "end": 82.28
            },
            {
                "id": "qa_14",
                "role": "question",
                "en": "Does she feel worried and look for it everywhere?",
                "vi": "Cô ấy có cảm thấy lo lắng và tìm khắp mọi nơi không?",
                "pauseAfter": 3.0,
                "start": 83.03,
                "end": 86.05,
                "pauseEnd": 89.05
            },
            {
                "id": "qa_15",
                "role": "answer",
                "en": "Yes! She feels worried and looks for the key everywhere!",
                "vi": "Có! Cô ấy thấy lo lắng và đi tìm chiếc chìa khóa khắp mọi nơi!",
                "start": 89.05,
                "end": 93.55
            },
            {
                "id": "qa_16",
                "role": "story",
                "en": "She looks around behind the sofa, under the pillow, and near the lamp, but the key is still missing.",
                "vi": "Cô ấy nhìn quanh phía sau ghế sô-pha, dưới gối và gần chiếc đèn, nhưng chìa khóa vẫn biệt tăm.",
                "start": 94.55,
                "end": 101.79
            },
            {
                "id": "qa_17",
                "role": "question",
                "en": "Does she look around behind the sofa and under the pillow?",
                "vi": "Cô ấy có nhìn quanh phía sau ghế sô-pha và dưới gối không?",
                "pauseAfter": 3.0,
                "start": 102.54,
                "end": 106.35,
                "pauseEnd": 109.35
            },
            {
                "id": "qa_18",
                "role": "answer",
                "en": "Yes! She looks behind the sofa, under the pillow, and near the lamp.",
                "vi": "Có! Cô ấy tìm sau ghế sô-pha, dưới gối và gần chiếc đèn.",
                "start": 109.35,
                "end": 115.25
            },
            {
                "id": "qa_19",
                "role": "question",
                "en": "Does she find the key under the pillow?",
                "vi": "Cô ấy có tìm thấy chìa khóa ở dưới gối không?",
                "pauseAfter": 3.0,
                "start": 116.0,
                "end": 118.51,
                "pauseEnd": 121.51
            },
            {
                "id": "qa_20",
                "role": "answer",
                "en": "No! The key is still missing!",
                "vi": "Không! Chiếc chìa khóa vẫn chưa thấy đâu cả!",
                "start": 121.51,
                "end": 123.92
            },
            {
                "id": "qa_21",
                "role": "story",
                "en": "Suddenly, her cute cat Milo runs away across the carpet to the balcony, then comes back and taps the sofa corner with his soft paw.",
                "vi": "Đột nhiên, chú mèo dễ thương Milo chạy vụt qua tấm thảm ra ban công, rồi quay lại khều vào góc ghế sô-pha bằng bàn chân mềm.",
                "start": 124.92,
                "end": 135.83
            },
            {
                "id": "qa_22",
                "role": "question",
                "en": "Is Milo a giant green elephant?",
                "vi": "Milo có phải là một con voi khổng lồ màu xanh không?",
                "pauseAfter": 3.0,
                "start": 136.58,
                "end": 139.13,
                "pauseEnd": 142.13
            },
            {
                "id": "qa_23",
                "role": "answer",
                "en": "Haha, no! Milo is Linh's cute cat!",
                "vi": "Haha, không! Milo là chú mèo dễ thương của Linh!",
                "start": 142.13,
                "end": 146.17
            },
            {
                "id": "qa_24",
                "role": "question",
                "en": "What does Milo tap when he comes back?",
                "vi": "Khi quay lại Milo khều vào chỗ nào?",
                "pauseAfter": 3.0,
                "start": 146.92,
                "end": 149.61,
                "pauseEnd": 152.61
            },
            {
                "id": "qa_25",
                "role": "answer",
                "en": "The sofa corner! He taps the sofa corner with his soft paw.",
                "vi": "Góc ghế sô-pha! Chú mèo khều vào góc ghế sô-pha bằng bàn chân mềm của mình.",
                "start": 152.61,
                "end": 157.35
            },
            {
                "id": "qa_26",
                "role": "story",
                "en": "Linh looks at the corner, comes across her silver key right there, and picks it up with huge relief!",
                "vi": "Linh nhìn vào góc ghế, tình cờ thấy ngay chiếc chìa khóa bạc ở đó và nhặt lên trong cảm giác nhẹ nhõm vô cùng!",
                "start": 158.35,
                "end": 165.46
            },
            {
                "id": "qa_27",
                "role": "question",
                "en": "What does Linh come across in the sofa corner?",
                "vi": "Linh tình cờ thấy thứ gì ở góc ghế sô-pha?",
                "pauseAfter": 3.0,
                "start": 166.21,
                "end": 169.18,
                "pauseEnd": 172.18
            },
            {
                "id": "qa_28",
                "role": "answer",
                "en": "Her silver key! She comes across her silver key right there!",
                "vi": "Chiếc chìa khóa bạc của cô ấy! Cô ấy thấy ngay chiếc chìa khóa bạc ở đó!",
                "start": 172.18,
                "end": 177.1
            },
            {
                "id": "qa_29",
                "role": "question",
                "en": "How does she feel when she picks it up?",
                "vi": "Cô ấy cảm thấy thế nào khi nhặt nó lên?",
                "pauseAfter": 3.0,
                "start": 177.85,
                "end": 180.17,
                "pauseEnd": 183.17
            },
            {
                "id": "qa_30",
                "role": "answer",
                "en": "Huge relief! She picks up her key with huge relief!",
                "vi": "Nhẹ nhõm vô cùng! Cô ấy nhặt chiếc chìa khóa lên trong sự nhẹ nhõm lớn!",
                "start": 183.17,
                "end": 187.72
            },
            {
                "id": "qa_31",
                "role": "story",
                "en": "She laughs at her funny pet, never lets small problems get her down, cheers up fast, and enjoys listening to peaceful music!",
                "vi": "Cô ấy bật cười trước chú thú cưng hài hước, không bao giờ để chuyện nhỏ làm mình nản lòng, nhanh chóng vui lên và tận hưởng bản nhạc yên bình!",
                "start": 188.72,
                "end": 199.49
            },
            {
                "id": "qa_32",
                "role": "question",
                "en": "Does Linh let small problems get her down?",
                "vi": "Linh có để những chuyện nhỏ nhặt làm mình nản lòng không?",
                "pauseAfter": 3.0,
                "start": 200.24,
                "end": 203.26,
                "pauseEnd": 206.26
            },
            {
                "id": "qa_33",
                "role": "answer",
                "en": "No, never! She cheers up fast and enjoys listening to peaceful music! Great job!",
                "vi": "Không, chẳng bao giờ! Cô ấy nhanh chóng vui lên và tận hưởng âm nhạc yên bình! Làm tốt lắm!",
                "start": 206.26,
                "end": 214.25
            }
        ],
        "storyDurationSec": 67.83,
        "qaDurationSec": 217.27,
        "povs": [
            {
                "key": "present",
                "label": "Hiện tại",
                "badge": "Thói quen",
                "timeMarker": "Every Sunday morning",
                "grammarNote": "Hiện tại đơn • Động từ thêm -s/-es với ngôi She/Linh và Milo",
                "useDefaultStory": true
            },
            {
                "key": "past",
                "label": "Quá khứ",
                "badge": "Chủ nhật trước",
                "timeMarker": "Last Sunday morning",
                "grammarNote": "Quá khứ đơn • Động từ chia V2/V-ed (folded, put, threw, forgot, felt, ran, came...)",
                "audioReady": true,
                "audio": "./audio/ministories/w4_pov_past.mp3",
                "durationSec": 64.39,
                "segments": [
                    {
                        "id": "p1",
                        "role": "story",
                        "en": "Last Sunday morning, Linh folded her warm blanket, put down her tea cup, and cleared up her neat room.",
                        "vi": "Sáng Chủ nhật trước, Linh đã gấp chiếc chăn ấm, đặt tách trà xuống và dọn sạch căn phòng gọn gàng của mình.",
                        "changes": [
                            "Last Sunday morning",
                            "folded",
                            "put down",
                            "cleared up"
                        ],
                        "start": 0.0,
                        "end": 7.71
                    },
                    {
                        "id": "p2",
                        "role": "story",
                        "en": "She threw away old paper, put back her pen inside the desk drawer, and checked the clock on the wall.",
                        "vi": "Cô ấy đã vứt giấy cũ, đặt lại cây bút vào ngăn kéo bàn và xem đồng hồ trên tường.",
                        "changes": [
                            "threw away",
                            "put back",
                            "checked"
                        ],
                        "start": 8.46,
                        "end": 15.66
                    },
                    {
                        "id": "p3",
                        "role": "story",
                        "en": "Before leaving, Linh forgot where her house key was, so she felt worried and looked for it everywhere!",
                        "vi": "Trước khi ra ngoài, Linh đã quên mất chìa khóa nhà ở đâu, nên cô ấy thấy lo lắng và tìm khắp mọi nơi!",
                        "changes": [
                            "forgot",
                            "was",
                            "felt",
                            "looked for"
                        ],
                        "start": 16.41,
                        "end": 22.68
                    },
                    {
                        "id": "p4",
                        "role": "story",
                        "en": "She looked around behind the sofa, under the pillow, and near the lamp, but the key was still missing.",
                        "vi": "Cô ấy đã nhìn quanh sau ghế sô-pha, dưới gối và gần chiếc đèn, nhưng chìa khóa vẫn biệt tăm.",
                        "changes": [
                            "looked around",
                            "was"
                        ],
                        "start": 23.43,
                        "end": 31.14
                    },
                    {
                        "id": "p5",
                        "role": "story",
                        "en": "Suddenly, her cute cat Milo ran away across the carpet to the balcony, then came back and tapped the sofa corner with his soft paw.",
                        "vi": "Đột nhiên, chú mèo dễ thương Milo chạy vụt qua tấm thảm ra ban công, rồi quay lại khều vào góc sô-pha bằng bàn chân mềm.",
                        "changes": [
                            "ran away",
                            "came back",
                            "tapped"
                        ],
                        "start": 31.89,
                        "end": 42.66
                    },
                    {
                        "id": "p6",
                        "role": "story",
                        "en": "Linh looked at the corner, came across her silver key right there, and picked it up with huge relief!",
                        "vi": "Linh đã nhìn vào góc ghế, tình cờ thấy ngay chiếc chìa khóa bạc ở đó và nhặt lên đầy nhẹ nhõm!",
                        "changes": [
                            "looked at",
                            "came across",
                            "picked it up"
                        ],
                        "start": 43.41,
                        "end": 51.03
                    },
                    {
                        "id": "p7",
                        "role": "story",
                        "en": "She laughed at her funny pet, didn't let small problems get her down, cheered up fast, and enjoyed listening to peaceful music!",
                        "vi": "Cô ấy đã bật cười trước chú thú cưng hài hước, không để chuyện nhỏ làm nản lòng, nhanh chóng vui lên và nghe nhạc yên bình!",
                        "changes": [
                            "laughed",
                            "didn't let",
                            "cheered up",
                            "enjoyed"
                        ],
                        "start": 51.78,
                        "end": 61.39
                    }
                ]
            },
            {
                "key": "future",
                "label": "Tương lai",
                "badge": "Chủ nhật sau",
                "timeMarker": "Next Sunday morning",
                "grammarNote": "Tương lai đơn • will + động từ nguyên mẫu",
                "audioReady": true,
                "audio": "./audio/ministories/w4_pov_future.mp3",
                "durationSec": 68.66,
                "segments": [
                    {
                        "id": "f1",
                        "role": "story",
                        "en": "Next Sunday morning, Linh will fold her warm blanket, put down her tea cup, and clear up her neat room.",
                        "vi": "Sáng Chủ nhật sau, Linh sẽ gấp chiếc chăn ấm, đặt tách trà xuống và dọn sạch căn phòng gọn gàng của mình.",
                        "changes": [
                            "Next Sunday morning",
                            "will fold",
                            "put down",
                            "clear up"
                        ],
                        "start": 0.0,
                        "end": 7.38
                    },
                    {
                        "id": "f2",
                        "role": "story",
                        "en": "She will throw away old paper, put back her pen inside the desk drawer, and check the clock on the wall.",
                        "vi": "Cô ấy sẽ vứt giấy cũ, đặt lại cây bút vào ngăn kéo bàn và xem đồng hồ trên tường.",
                        "changes": [
                            "will throw away",
                            "put back",
                            "check"
                        ],
                        "start": 8.13,
                        "end": 15.93
                    },
                    {
                        "id": "f3",
                        "role": "story",
                        "en": "Before leaving, Linh will forget where her house key is, so she will feel worried and look for it everywhere!",
                        "vi": "Trước khi ra ngoài, Linh sẽ quên mất chìa khóa nhà ở đâu, nên cô ấy sẽ thấy lo lắng và tìm khắp mọi nơi!",
                        "changes": [
                            "will forget",
                            "will feel",
                            "look for"
                        ],
                        "start": 16.68,
                        "end": 24.06
                    },
                    {
                        "id": "f4",
                        "role": "story",
                        "en": "She will look around behind the sofa, under the pillow, and near the lamp, and the key will still be missing.",
                        "vi": "Cô ấy sẽ nhìn quanh sau ghế sô-pha, dưới gối và gần chiếc đèn, và chìa khóa vẫn sẽ chưa thấy đâu.",
                        "changes": [
                            "will look around",
                            "will still be"
                        ],
                        "start": 24.81,
                        "end": 33.17
                    },
                    {
                        "id": "f5",
                        "role": "story",
                        "en": "Suddenly, her cute cat Milo will run away across the carpet to the balcony, then come back and tap the sofa corner with his soft paw.",
                        "vi": "Đột nhiên, chú mèo dễ thương Milo sẽ chạy qua tấm thảm ra ban công, rồi quay lại khều góc ghế sô-pha bằng bàn chân mềm.",
                        "changes": [
                            "will run away",
                            "come back",
                            "tap"
                        ],
                        "start": 33.92,
                        "end": 44.46
                    },
                    {
                        "id": "f6",
                        "role": "story",
                        "en": "Linh will look at the corner, come across her silver key right there, and pick it up with huge relief!",
                        "vi": "Linh sẽ nhìn vào góc ghế, tình cờ thấy ngay chiếc chìa khóa bạc ở đó và nhặt lên đầy nhẹ nhõm!",
                        "changes": [
                            "will look at",
                            "come across",
                            "pick it up"
                        ],
                        "start": 45.21,
                        "end": 53.01
                    },
                    {
                        "id": "f7",
                        "role": "story",
                        "en": "She will laugh at her funny pet, won't let small problems get her down, will cheer up fast, and will enjoy listening to peaceful music!",
                        "vi": "Cô ấy sẽ bật cười trước chú thú cưng hài hước, sẽ không để chuyện nhỏ làm nản lòng, vui lên ngay và tận hưởng âm nhạc yên bình!",
                        "changes": [
                            "will laugh",
                            "won't let",
                            "will cheer up",
                            "will enjoy"
                        ],
                        "start": 53.76,
                        "end": 65.65
                    }
                ]
            }
        ]
    },
    {
        "id": "ms_warmup_week_5",
        "attachTo": "warmup_week_5",
        "week": 5,
        "title": "A Sudden Summer Storm at Uncle Hung's Cafe",
        "titleVi": "Cơn mưa bất chợt ở quán cà phê chú Hùng",
        "subtitle": "Tổng ôn phản xạ Ngày 29–35 • 28 từ cốt lõi & 14 Phrasal Verbs",
        "level": "A2",
        "isPro": false,
        "audioReady": true,
        "audioMainStory": "./audio/ministories/w5_story.mp3",
        "audioListenAnswer": "./audio/ministories/w5_qa.mp3",
        "pauseAfterQuestionSec": 3.0,
        "targetWords": [
            {
                "term": "summer",
                "vi": "mùa hè",
                "ipa": "/ˈsʌmər/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "afternoon",
                "vi": "buổi chiều",
                "ipa": "/ˌæftərˈnuːn/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "dark",
                "vi": "tối, u ám",
                "ipa": "/dɑːrk/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "cloud",
                "vi": "đám mây",
                "ipa": "/klaʊd/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "sky",
                "vi": "bầu trời",
                "ipa": "/skaɪ/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "heavy",
                "vi": "nặng; nặng hạt (mưa)",
                "ipa": "/ˈhevi/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "pour",
                "vi": "mưa như trút; rót (nước)",
                "ipa": "/pɔːr/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "pass by",
                "vi": "đi ngang qua",
                "ipa": "/pæs baɪ/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "cafe",
                "vi": "quán cà phê",
                "ipa": "/kæˈfeɪ/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "raincoat",
                "vi": "áo mưa",
                "ipa": "/ˈreɪnkoʊt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "puddle",
                "vi": "vũng nước",
                "ipa": "/ˈpʌdl/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "go in",
                "vi": "bước vào trong",
                "ipa": "/ɡoʊ ɪn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "shelter",
                "vi": "nơi trú ẩn, chỗ trú mưa",
                "ipa": "/ˈʃeltər/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "roof",
                "vi": "mái nhà, mái hiên",
                "ipa": "/ruːf/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "owner",
                "vi": "chủ quán, người sở hữu",
                "ipa": "/ˈoʊnər/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "come in",
                "vi": "đi vào trong",
                "ipa": "/kʌm ɪn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "dry",
                "vi": "khô ráo",
                "ipa": "/draɪ/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "turn around",
                "vi": "quay lại, ngoảnh lại",
                "ipa": "/tɜːrn əˈraʊnd/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "run into",
                "vi": "tình cờ gặp",
                "ipa": "/rʌn ˈɪntuː/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "counter",
                "vi": "quầy (phục vụ, tính tiền)",
                "ipa": "/ˈkaʊntər/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "stop by",
                "vi": "ghé qua",
                "ipa": "/stɑːp baɪ/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "cozy",
                "vi": "ấm cúng",
                "ipa": "/ˈkoʊzi/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "smell",
                "vi": "mùi hương",
                "ipa": "/smel/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "seat",
                "vi": "chỗ ngồi",
                "ipa": "/siːt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "sit down",
                "vi": "ngồi xuống",
                "ipa": "/sɪt daʊn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "hang on",
                "vi": "chờ một chút",
                "ipa": "/hæŋ ɑːn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "serve",
                "vi": "phục vụ",
                "ipa": "/sɜːrv/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "honey",
                "vi": "mật ong",
                "ipa": "/ˈhʌni/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "lemon",
                "vi": "quả chanh",
                "ipa": "/ˈlemən/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "sip",
                "vi": "nhấp từng ngụm",
                "ipa": "/sɪp/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "storm",
                "vi": "cơn bão, mưa giông",
                "ipa": "/stɔːrm/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "go on",
                "vi": "tiếp tục diễn ra",
                "ipa": "/ɡoʊ ɑːn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "hold on",
                "vi": "giữ chặt, nắm lấy",
                "ipa": "/hoʊld ɑːn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "talk about",
                "vi": "nói về, bàn về",
                "ipa": "/tɔːk əˈbaʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "topic",
                "vi": "chủ đề",
                "ipa": "/ˈtɑːpɪk/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "share with",
                "vi": "chia sẻ với",
                "ipa": "/ʃer wɪð/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "clear",
                "vi": "trong xanh, quang đãng",
                "ipa": "/klɪr/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "shine",
                "vi": "chiếu sáng, tỏa nắng",
                "ipa": "/ʃaɪn/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "drop by",
                "vi": "ghé thăm bất chợt",
                "ipa": "/drɑːp baɪ/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "unexpected",
                "vi": "bất ngờ, không ngờ tới",
                "ipa": "/ˌʌnɪkˈspektɪd/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "bring back",
                "vi": "gợi nhớ lại",
                "ipa": "/brɪŋ bæk/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "memory",
                "vi": "kỷ niệm, ký ức",
                "ipa": "/ˈmeməri/",
                "pos": "n",
                "type": "word"
            }
        ],
        "storySegments": [
            {
                "id": "s1",
                "role": "story",
                "en": "Every summer afternoon, dark clouds often change the bright sky, a cool wind blows, and heavy rain starts to pour.",
                "vi": "Mỗi buổi chiều mùa hè, mây đen thường làm thay đổi bầu trời sáng, gió mát nổi lên và mưa nặng hạt bắt đầu trút xuống.",
                "start": 0.0,
                "end": 9.75
            },
            {
                "id": "s2",
                "role": "story",
                "en": "When Minh passes by Uncle Hung's old cafe without a raincoat, he jumps over a puddle and goes in for shelter under the roof.",
                "vi": "Khi Minh đi ngang qua quán cà phê cũ của chú Hùng mà không có áo mưa, anh nhảy qua vũng nước rồi bước vào trú dưới mái hiên.",
                "start": 10.5,
                "end": 19.37
            },
            {
                "id": "s3",
                "role": "story",
                "en": "The friendly owner smiles and says, 'Come in and stay dry!' Then Minh turns around and runs into Lan right near the counter!",
                "vi": "Ông chủ thân thiện mỉm cười bảo: 'Vào trong cho khỏi ướt đi cháu!' Rồi Minh quay lại và tình cờ gặp ngay Lan ở gần quầy!",
                "start": 20.12,
                "end": 29.97
            },
            {
                "id": "s4",
                "role": "story",
                "en": "Lan often stops by this cozy place for the smell of fresh bread and cake. They find two window seats and sit down.",
                "vi": "Lan thường ghé qua nơi ấm cúng này vì mùi thơm của bánh mì và bánh ngọt mới nướng. Họ tìm hai chỗ ngồi cạnh cửa sổ rồi ngồi xuống.",
                "start": 30.72,
                "end": 39.26
            },
            {
                "id": "s5",
                "role": "story",
                "en": "Uncle Hung says, 'Hang on a moment!' and serves sweet honey lemon tea and warm milk coffee. They sip their hot drinks happily.",
                "vi": "Chú Hùng bảo: 'Chờ chú một chút!' rồi mang ra trà chanh mật ong ngọt dịu và cà phê sữa nóng. Họ vui vẻ nhấp từng ngụm đồ uống ấm.",
                "start": 40.01,
                "end": 50.41
            },
            {
                "id": "s6",
                "role": "story",
                "en": "While the storm goes on outside, they hold on to their warm cups, talk about interesting topics, and share funny jokes and stories with each other.",
                "vi": "Trong lúc cơn mưa giông vẫn tiếp diễn ngoài trời, họ ôm lấy tách nước ấm, trò chuyện về nhiều chủ đề thú vị và chia sẻ cho nhau những chuyện vui.",
                "start": 51.16,
                "end": 61.93
            },
            {
                "id": "s7",
                "role": "story",
                "en": "Soon the sky turns clear and the sun shines again. Minh feels lucky to drop by, because an unexpected rainy afternoon always brings back lovely memories!",
                "vi": "Chẳng mấy chốc bầu trời quang đãng và nắng lại lên. Minh thấy thật may mắn khi ghé vào, vì một chiều mưa bất ngờ luôn gợi lại bao kỷ niệm đáng yêu!",
                "start": 62.68,
                "end": 76.94
            }
        ],
        "qaSegments": [
            {
                "id": "qa_01",
                "role": "story",
                "en": "Every summer afternoon, dark clouds often change the bright sky, a cool wind blows, and heavy rain starts to pour.",
                "vi": "Mỗi buổi chiều mùa hè, mây đen thường làm thay đổi bầu trời sáng, gió mát nổi lên và mưa nặng hạt bắt đầu trút xuống.",
                "start": 0.0,
                "end": 9.75
            },
            {
                "id": "qa_02",
                "role": "question",
                "en": "What often changes the bright sky every summer afternoon?",
                "vi": "Thứ gì thường làm thay đổi bầu trời sáng vào mỗi chiều hè?",
                "pauseAfter": 3.0,
                "start": 10.5,
                "end": 14.4,
                "pauseEnd": 17.4
            },
            {
                "id": "qa_03",
                "role": "answer",
                "en": "Dark clouds! Dark clouds change the bright sky and heavy rain starts to pour.",
                "vi": "Những đám mây đen! Mây đen làm đổi màu trời sáng và mưa nặng hạt bắt đầu trút xuống.",
                "start": 17.4,
                "end": 24.51
            },
            {
                "id": "qa_04",
                "role": "question",
                "en": "Does snow start to fall in the summer afternoon?",
                "vi": "Có phải tuyết bắt đầu rơi vào chiều mùa hè không?",
                "pauseAfter": 3.0,
                "start": 25.26,
                "end": 28.42,
                "pauseEnd": 31.42
            },
            {
                "id": "qa_05",
                "role": "answer",
                "en": "Haha, no! Not snow! Heavy rain starts to pour!",
                "vi": "Haha, không! Đâu phải tuyết! Mưa nặng hạt bắt đầu trút xuống!",
                "start": 31.42,
                "end": 35.97
            },
            {
                "id": "qa_06",
                "role": "story",
                "en": "When Minh passes by Uncle Hung's old cafe without a raincoat, he jumps over a puddle and goes in for shelter under the roof.",
                "vi": "Khi Minh đi ngang qua quán cà phê cũ của chú Hùng mà không có áo mưa, anh nhảy qua vũng nước rồi bước vào trú dưới mái hiên.",
                "start": 36.97,
                "end": 45.84
            },
            {
                "id": "qa_07",
                "role": "question",
                "en": "Does Minh have a raincoat with him?",
                "vi": "Minh có mang theo áo mưa bên mình không?",
                "pauseAfter": 3.0,
                "start": 46.59,
                "end": 48.73,
                "pauseEnd": 51.73
            },
            {
                "id": "qa_08",
                "role": "answer",
                "en": "No! He passes by Uncle Hung's cafe without a raincoat.",
                "vi": "Không! Anh ấy đi ngang qua quán chú Hùng mà không có áo mưa.",
                "start": 51.73,
                "end": 56.19
            },
            {
                "id": "qa_09",
                "role": "question",
                "en": "Why does he jump over a puddle and go in?",
                "vi": "Vì sao anh ấy nhảy qua vũng nước rồi bước vào trong?",
                "pauseAfter": 3.0,
                "start": 56.94,
                "end": 59.49,
                "pauseEnd": 62.49
            },
            {
                "id": "qa_10",
                "role": "answer",
                "en": "For shelter! He goes in for shelter under the roof.",
                "vi": "Để trú mưa! Anh ấy bước vào để tìm chỗ trú dưới mái hiên.",
                "start": 62.49,
                "end": 66.11
            },
            {
                "id": "qa_11",
                "role": "story",
                "en": "The friendly owner smiles and says, 'Come in and stay dry!' Then Minh turns around and runs into Lan right near the counter!",
                "vi": "Ông chủ thân thiện mỉm cười bảo: 'Vào trong cho khỏi ướt đi cháu!' Rồi Minh quay lại và tình cờ gặp ngay Lan ở gần quầy!",
                "start": 67.11,
                "end": 76.96
            },
            {
                "id": "qa_12",
                "role": "question",
                "en": "Is the owner angry when Minh walks inside?",
                "vi": "Ông chủ quán có tức giận khi Minh bước vào không?",
                "pauseAfter": 3.0,
                "start": 77.71,
                "end": 80.54,
                "pauseEnd": 83.54
            },
            {
                "id": "qa_13",
                "role": "answer",
                "en": "No! The friendly owner smiles and invites him to come in and stay dry!",
                "vi": "Không! Ông chủ thân thiện mỉm cười và mời anh vào trong cho khô ráo!",
                "start": 83.54,
                "end": 89.39
            },
            {
                "id": "qa_14",
                "role": "question",
                "en": "Who does Minh run into near the counter?",
                "vi": "Minh tình cờ gặp ai ở gần quầy?",
                "pauseAfter": 3.0,
                "start": 90.14,
                "end": 92.69,
                "pauseEnd": 95.69
            },
            {
                "id": "qa_15",
                "role": "answer",
                "en": "Lan! He turns around and runs into Lan right near the counter!",
                "vi": "Lan! Anh ấy quay lại và tình cờ gặp Lan ngay gần quầy!",
                "start": 95.69,
                "end": 100.1
            },
            {
                "id": "qa_16",
                "role": "story",
                "en": "Lan often stops by this cozy place for the smell of fresh bread and cake. They find two window seats and sit down.",
                "vi": "Lan thường ghé qua nơi ấm cúng này vì mùi thơm của bánh mì và bánh ngọt mới nướng. Họ tìm hai chỗ ngồi cạnh cửa sổ rồi ngồi xuống.",
                "start": 101.1,
                "end": 109.64
            },
            {
                "id": "qa_17",
                "role": "question",
                "en": "Why does Lan often stop by this cozy place?",
                "vi": "Vì sao Lan thường ghé qua nơi ấm cúng này?",
                "pauseAfter": 3.0,
                "start": 110.39,
                "end": 113.83,
                "pauseEnd": 116.83
            },
            {
                "id": "qa_18",
                "role": "answer",
                "en": "For the smell of fresh bread and cake! She loves this cozy cafe.",
                "vi": "Vì mùi thơm của bánh mì và bánh ngọt mới nướng! Cô ấy rất thích quán ấm cúng này.",
                "start": 116.83,
                "end": 122.5
            },
            {
                "id": "qa_19",
                "role": "question",
                "en": "Where do Minh and Lan sit down?",
                "vi": "Minh và Lan ngồi xuống ở đâu?",
                "pauseAfter": 3.0,
                "start": 123.25,
                "end": 125.43,
                "pauseEnd": 128.43
            },
            {
                "id": "qa_20",
                "role": "answer",
                "en": "At two window seats! They find two window seats and sit down.",
                "vi": "Ở hai chỗ ngồi cạnh cửa sổ! Họ tìm hai chỗ ngồi bên cửa sổ rồi ngồi xuống.",
                "start": 128.43,
                "end": 133.63
            },
            {
                "id": "qa_21",
                "role": "story",
                "en": "Uncle Hung says, 'Hang on a moment!' and serves sweet honey lemon tea and warm milk coffee. They sip their hot drinks happily.",
                "vi": "Chú Hùng bảo: 'Chờ chú một chút!' rồi mang ra trà chanh mật ong ngọt dịu và cà phê sữa nóng. Họ vui vẻ nhấp từng ngụm đồ uống ấm.",
                "start": 134.63,
                "end": 145.03
            },
            {
                "id": "qa_22",
                "role": "question",
                "en": "Does Uncle Hung serve cold ice cream in the storm?",
                "vi": "Chú Hùng có phục vụ kem lạnh giữa cơn mưa giông không?",
                "pauseAfter": 3.0,
                "start": 145.78,
                "end": 149.17,
                "pauseEnd": 152.17
            },
            {
                "id": "qa_23",
                "role": "answer",
                "en": "No! He serves sweet honey lemon tea and warm milk coffee!",
                "vi": "Không! Chú phục vụ trà chanh mật ong ngọt dịu và cà phê sữa nóng!",
                "start": 152.17,
                "end": 157.32
            },
            {
                "id": "qa_24",
                "role": "question",
                "en": "Do Minh and Lan sip their hot drinks happily?",
                "vi": "Minh và Lan có vui vẻ nhấp từng ngụm đồ uống nóng không?",
                "pauseAfter": 3.0,
                "start": 158.07,
                "end": 161.27,
                "pauseEnd": 164.27
            },
            {
                "id": "qa_25",
                "role": "answer",
                "en": "Yes! They sip their hot drinks happily while watching the rain.",
                "vi": "Có! Họ vui vẻ nhấp từng ngụm đồ uống nóng trong khi ngắm mưa.",
                "start": 164.27,
                "end": 168.91
            },
            {
                "id": "qa_26",
                "role": "story",
                "en": "While the storm goes on outside, they hold on to their warm cups, talk about interesting topics, and share funny jokes and stories with each other.",
                "vi": "Trong lúc cơn mưa giông vẫn tiếp diễn ngoài trời, họ ôm lấy tách nước ấm, trò chuyện về nhiều chủ đề thú vị và chia sẻ cho nhau những chuyện vui.",
                "start": 169.91,
                "end": 180.68
            },
            {
                "id": "qa_27",
                "role": "question",
                "en": "What do they do while the storm goes on outside?",
                "vi": "Họ làm gì trong lúc cơn mưa giông vẫn tiếp diễn bên ngoài?",
                "pauseAfter": 3.0,
                "start": 181.43,
                "end": 184.91,
                "pauseEnd": 187.91
            },
            {
                "id": "qa_28",
                "role": "answer",
                "en": "They talk about interesting topics and share funny jokes and stories!",
                "vi": "Họ trò chuyện về các chủ đề thú vị và chia sẻ những câu chuyện vui!",
                "start": 187.91,
                "end": 192.88
            },
            {
                "id": "qa_29",
                "role": "question",
                "en": "Are they bored inside the cozy cafe?",
                "vi": "Họ có thấy chán khi ở trong quán cà phê ấm cúng không?",
                "pauseAfter": 3.0,
                "start": 193.63,
                "end": 196.37,
                "pauseEnd": 199.37
            },
            {
                "id": "qa_30",
                "role": "answer",
                "en": "Not at all! They hold on to their warm cups and share funny stories with each other.",
                "vi": "Chẳng hề chán! Họ cầm tách nước ấm và kể nhau nghe đủ chuyện vui.",
                "start": 199.37,
                "end": 205.04
            },
            {
                "id": "qa_31",
                "role": "story",
                "en": "Soon the sky turns clear and the sun shines again. Minh feels lucky to drop by, because an unexpected rainy afternoon always brings back lovely memories!",
                "vi": "Chẳng mấy chốc bầu trời quang đãng và nắng lại lên. Minh thấy thật may mắn khi ghé vào, vì một chiều mưa bất ngờ luôn gợi lại bao kỷ niệm đáng yêu!",
                "start": 206.04,
                "end": 220.3
            },
            {
                "id": "qa_32",
                "role": "question",
                "en": "Why does Minh feel lucky to drop by the cafe?",
                "vi": "Vì sao Minh cảm thấy may mắn khi ghé qua quán cà phê?",
                "pauseAfter": 3.0,
                "start": 221.05,
                "end": 224.21,
                "pauseEnd": 227.21
            },
            {
                "id": "qa_33",
                "role": "answer",
                "en": "Because an unexpected rainy afternoon always brings back lovely memories! Fantastic!",
                "vi": "Vì một buổi chiều mưa bất ngờ luôn gợi lại những kỷ niệm đáng yêu! Tuyệt vời!",
                "start": 227.21,
                "end": 233.76
            }
        ],
        "storyDurationSec": 79.95,
        "qaDurationSec": 236.78,
        "povs": [
            {
                "key": "present",
                "label": "Hiện tại",
                "badge": "Thói quen",
                "timeMarker": "Every summer afternoon",
                "grammarNote": "Hiện tại đơn • Động từ thêm -s/-es với ngôi He/She/It",
                "useDefaultStory": true
            },
            {
                "key": "past",
                "label": "Quá khứ",
                "badge": "Chiều hôm qua",
                "timeMarker": "Yesterday afternoon",
                "grammarNote": "Quá khứ đơn • Động từ chia V2/V-ed (blew, went, ran, sat, held, shone, brought...)",
                "audioReady": true,
                "audio": "./audio/ministories/w5_pov_past.mp3",
                "durationSec": 77.76,
                "segments": [
                    {
                        "id": "p1",
                        "role": "story",
                        "en": "Yesterday afternoon, dark clouds changed the bright sky, a cool wind blew, and heavy rain started to pour.",
                        "vi": "Chiều hôm qua, mây đen đã làm đổi màu bầu trời sáng, gió mát nổi lên và mưa nặng hạt bắt đầu trút xuống.",
                        "changes": [
                            "Yesterday afternoon",
                            "changed",
                            "blew",
                            "started"
                        ],
                        "start": 0.0,
                        "end": 9.06
                    },
                    {
                        "id": "p2",
                        "role": "story",
                        "en": "When Minh passed by Uncle Hung's old cafe without a raincoat, he jumped over a puddle and went in for shelter under the roof.",
                        "vi": "Khi Minh đi ngang qua quán cà phê cũ của chú Hùng mà không có áo mưa, anh đã nhảy qua vũng nước rồi bước vào trú dưới mái hiên.",
                        "changes": [
                            "passed by",
                            "jumped",
                            "went in"
                        ],
                        "start": 9.81,
                        "end": 18.08
                    },
                    {
                        "id": "p3",
                        "role": "story",
                        "en": "The friendly owner smiled and said, 'Come in and stay dry!' Then Minh turned around and ran into Lan right near the counter!",
                        "vi": "Ông chủ thân thiện mỉm cười bảo: 'Vào trong cho khỏi ướt đi cháu!' Rồi Minh quay lại và tình cờ gặp ngay Lan ở gần quầy!",
                        "changes": [
                            "smiled",
                            "said",
                            "turned around",
                            "ran into"
                        ],
                        "start": 18.83,
                        "end": 29.42
                    },
                    {
                        "id": "p4",
                        "role": "story",
                        "en": "Lan stopped by this cozy place for the smell of fresh bread and cake. They found two window seats and sat down.",
                        "vi": "Lan đã ghé qua quán ấm cúng này vì mùi bánh mì và bánh ngọt mới nướng. Họ tìm hai chỗ ngồi bên cửa sổ rồi ngồi xuống.",
                        "changes": [
                            "stopped by",
                            "found",
                            "sat down"
                        ],
                        "start": 30.17,
                        "end": 39.09
                    },
                    {
                        "id": "p5",
                        "role": "story",
                        "en": "Uncle Hung said, 'Hang on a moment!' and served sweet honey lemon tea and warm milk coffee. They sipped their hot drinks happily.",
                        "vi": "Chú Hùng bảo: 'Chờ chú một chút!' rồi phục vụ trà chanh mật ong ngọt dịu và cà phê sữa nóng. Họ vui vẻ nhấp từng ngụm đồ uống ấm.",
                        "changes": [
                            "said",
                            "served",
                            "sipped"
                        ],
                        "start": 39.84,
                        "end": 50.43
                    },
                    {
                        "id": "p6",
                        "role": "story",
                        "en": "While the storm went on outside, they held on to their warm cups, talked about interesting topics, and shared funny jokes and stories with each other.",
                        "vi": "Trong lúc cơn mưa giông vẫn tiếp diễn bên ngoài, họ ôm lấy tách nước ấm, nói về nhiều chủ đề thú vị và kể cho nhau nghe chuyện vui.",
                        "changes": [
                            "went on",
                            "held on",
                            "talked about",
                            "shared"
                        ],
                        "start": 51.18,
                        "end": 61.72
                    },
                    {
                        "id": "p7",
                        "role": "story",
                        "en": "Soon the sky turned clear and the sun shone again. Minh felt lucky to drop by, because that unexpected rainy afternoon brought back lovely memories!",
                        "vi": "Chẳng mấy chốc trời quang mây tạnh và nắng lại lên. Minh thấy thật may mắn khi ghé vào, vì chiều mưa bất ngờ đó đã gợi lại bao kỷ niệm đẹp!",
                        "changes": [
                            "turned",
                            "shone",
                            "felt",
                            "brought back"
                        ],
                        "start": 62.47,
                        "end": 74.78
                    }
                ]
            },
            {
                "key": "future",
                "label": "Tương lai",
                "badge": "Chiều mai",
                "timeMarker": "Tomorrow afternoon",
                "grammarNote": "Tương lai đơn • will + động từ nguyên mẫu",
                "audioReady": true,
                "audio": "./audio/ministories/w5_pov_future.mp3",
                "durationSec": 84.13,
                "segments": [
                    {
                        "id": "f1",
                        "role": "story",
                        "en": "Tomorrow afternoon, dark clouds will change the bright sky, a cool wind will blow, and heavy rain will start to pour.",
                        "vi": "Chiều mai, mây đen sẽ làm đổi màu bầu trời sáng, gió mát sẽ nổi lên và mưa nặng hạt sẽ bắt đầu trút xuống.",
                        "changes": [
                            "Tomorrow afternoon",
                            "will change",
                            "will blow",
                            "will start"
                        ],
                        "start": 0.0,
                        "end": 9.89
                    },
                    {
                        "id": "f2",
                        "role": "story",
                        "en": "When Minh passes by Uncle Hung's old cafe without a raincoat, he will jump over a puddle and go in for shelter under the roof.",
                        "vi": "Khi Minh đi ngang qua quán cà phê cũ của chú Hùng mà không có áo mưa, anh sẽ nhảy qua vũng nước rồi vào trú dưới mái hiên.",
                        "changes": [
                            "will jump",
                            "go in"
                        ],
                        "start": 10.64,
                        "end": 19.93
                    },
                    {
                        "id": "f3",
                        "role": "story",
                        "en": "The friendly owner will smile and say, 'Come in and stay dry!' Then Minh will turn around and run into Lan right near the counter!",
                        "vi": "Ông chủ thân thiện sẽ mỉm cười bảo: 'Vào trong cho khỏi ướt đi cháu!' Rồi Minh sẽ quay lại và tình cờ gặp ngay Lan ở gần quầy!",
                        "changes": [
                            "will smile",
                            "say",
                            "will turn around",
                            "run into"
                        ],
                        "start": 20.68,
                        "end": 32.2
                    },
                    {
                        "id": "f4",
                        "role": "story",
                        "en": "Lan will stop by this cozy place for the smell of fresh bread and cake. They will find two window seats and sit down.",
                        "vi": "Lan sẽ ghé qua quán ấm cúng này vì mùi bánh mì và bánh ngọt mới nướng. Họ sẽ tìm hai chỗ ngồi bên cửa sổ rồi ngồi xuống.",
                        "changes": [
                            "will stop by",
                            "will find",
                            "sit down"
                        ],
                        "start": 32.95,
                        "end": 41.54
                    },
                    {
                        "id": "f5",
                        "role": "story",
                        "en": "Uncle Hung will say, 'Hang on a moment!' and serve sweet honey lemon tea and warm milk coffee. They will sip their hot drinks happily.",
                        "vi": "Chú Hùng sẽ bảo: 'Chờ chú một chút!' rồi phục vụ trà chanh mật ong ngọt dịu và cà phê sữa nóng. Họ sẽ vui vẻ nhấp từng ngụm đồ uống ấm.",
                        "changes": [
                            "will say",
                            "serve",
                            "will sip"
                        ],
                        "start": 42.29,
                        "end": 53.81
                    },
                    {
                        "id": "f6",
                        "role": "story",
                        "en": "While the storm goes on outside, they will hold on to their warm cups, talk about interesting topics, and share funny jokes and stories with each other.",
                        "vi": "Trong lúc cơn mưa giông vẫn tiếp diễn bên ngoài, họ sẽ ôm lấy tách nước ấm, trò chuyện về nhiều chủ đề thú vị và kể cho nhau nghe chuyện vui.",
                        "changes": [
                            "will hold on",
                            "talk about",
                            "share"
                        ],
                        "start": 54.56,
                        "end": 65.57
                    },
                    {
                        "id": "f7",
                        "role": "story",
                        "en": "Soon the sky will turn clear and the sun will shine again. Minh will feel lucky to drop by, because an unexpected rainy afternoon will bring back lovely memories!",
                        "vi": "Chẳng mấy chốc trời sẽ quang đãng và nắng sẽ lại lên. Minh sẽ thấy thật may mắn khi ghé vào, vì một chiều mưa bất ngờ sẽ gợi lại bao kỷ niệm đáng yêu!",
                        "changes": [
                            "will turn",
                            "will shine",
                            "will feel",
                            "will bring back"
                        ],
                        "start": 66.32,
                        "end": 81.13
                    }
                ]
            }
        ]
    },
    {
        "id": "ms_warmup_week_6",
        "attachTo": "warmup_week_6",
        "week": 6,
        "title": "Minh's First Morning Jog with Nam",
        "titleVi": "Buổi chạy bộ sáng đầu tiên của Minh cùng Nam",
        "subtitle": "Tổng ôn phản xạ Ngày 36–42 • 28 từ cốt lõi & 14 Phrasal Verbs",
        "level": "A2",
        "isPro": false,
        "audioReady": true,
        "audioMainStory": "./audio/ministories/w6_story.mp3",
        "audioListenAnswer": "./audio/ministories/w6_qa.mp3",
        "pauseAfterQuestionSec": 3.0,
        "targetWords": [
            {
                "term": "alarm",
                "vi": "chuông báo thức",
                "ipa": "/əˈlɑːrm/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "go off",
                "vi": "reo lên (chuông báo thức)",
                "ipa": "/ɡoʊ ɔːf/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "sneakers",
                "vi": "giày thể thao",
                "ipa": "/ˈsniːkərz/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "stretch",
                "vi": "giãn cơ, vươn vai",
                "ipa": "/stretʃ/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "kick off",
                "vi": "bắt đầu, khởi động",
                "ipa": "/kɪk ɔːf/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "exercise",
                "vi": "bài tập thể dục",
                "ipa": "/ˈeksərsaɪz/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "partner",
                "vi": "bạn đồng hành, cộng sự",
                "ipa": "/ˈpɑːrtnər/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "jog",
                "vi": "chạy bộ chậm",
                "ipa": "/dʒɑːɡ/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "track",
                "vi": "đường chạy",
                "ipa": "/træk/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "lake",
                "vi": "cái hồ",
                "ipa": "/leɪk/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "steady",
                "vi": "đều đặn, ổn định",
                "ipa": "/ˈstedi/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "pace",
                "vi": "nhịp độ, tốc độ bước chân",
                "ipa": "/peɪs/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "fall behind",
                "vi": "tụt lại phía sau",
                "ipa": "/fɔːl bɪˈhaɪnd/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "drop back",
                "vi": "chậm lại, lùi về sau",
                "ipa": "/drɑːp bæk/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "bench",
                "vi": "ghế đá, ghế dài",
                "ipa": "/bentʃ/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "heart",
                "vi": "trái tim",
                "ipa": "/hɑːrt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "sweat",
                "vi": "mồ hôi",
                "ipa": "/swet/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "breathe",
                "vi": "hít thở",
                "ipa": "/briːð/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "keep up",
                "vi": "theo kịp, giữ nhịp",
                "ipa": "/kiːp ʌp/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "catch up",
                "vi": "đuổi kịp",
                "ipa": "/kætʃ ʌp/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "path",
                "vi": "lối đi, đường mòn",
                "ipa": "/pæθ/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "look out",
                "vi": "coi chừng, cẩn thận",
                "ipa": "/lʊk aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "careful",
                "vi": "cẩn thận",
                "ipa": "/ˈkerfl/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "ankle",
                "vi": "mắt cá chân, cổ chân",
                "ipa": "/ˈæŋkl/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "fall down",
                "vi": "té ngã",
                "ipa": "/fɔːl daʊn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "challenge",
                "vi": "thử thách",
                "ipa": "/ˈtʃælɪndʒ/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "tough",
                "vi": "khó khăn, vất vả",
                "ipa": "/tʌf/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "exhausted",
                "vi": "kiệt sức, mệt lả",
                "ipa": "/ɪɡˈzɔːstɪd/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "encourage",
                "vi": "khuyến khích, động viên",
                "ipa": "/ɪnˈkɜːrɪdʒ/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "coach",
                "vi": "huấn luyện viên, người hướng dẫn",
                "ipa": "/koʊtʃ/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "hold out",
                "vi": "cầm cự, cố gắng giữ vững",
                "ipa": "/hoʊld aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "quit",
                "vi": "bỏ cuộc, dừng hẳn",
                "ipa": "/kwɪt/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "carry on",
                "vi": "tiếp tục làm gì",
                "ipa": "/ˈkæri ɑːn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "use up",
                "vi": "dùng hết, cạn kiệt",
                "ipa": "/juːz ʌp/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "thirsty",
                "vi": "khát nước",
                "ipa": "/ˈθɜːrsti/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "get back",
                "vi": "trở về",
                "ipa": "/ɡet bæk/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "shower",
                "vi": "vòi hoa sen; việc tắm gội",
                "ipa": "/ˈʃaʊər/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "recover",
                "vi": "hồi phục, lấy lại sức",
                "ipa": "/rɪˈkʌvər/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "refreshed",
                "vi": "sảng khoái, tươi tỉnh",
                "ipa": "/rɪˈfreʃt/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "go ahead",
                "vi": "cứ tiến lên, tiếp tục thực hiện",
                "ipa": "/ɡoʊ əˈhed/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "routine",
                "vi": "nếp sinh hoạt, thói quen hằng ngày",
                "ipa": "/ruːˈtiːn/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "move on",
                "vi": "bước tiếp, chuyển sang bước mới",
                "ipa": "/muːv ɑːn/",
                "pos": "phr.v",
                "type": "pv"
            }
        ],
        "storySegments": [
            {
                "id": "s1",
                "role": "story",
                "en": "Every Saturday morning, Minh's alarm goes off at five thirty. He puts on his shorts and sneakers, stretches his legs, and kicks off his morning exercise with his partner Nam.",
                "vi": "Mỗi sáng thứ Bảy, chuông báo thức của Minh reo lúc năm giờ rưỡi. Anh ấy mặc quần đùi, đi giày thể thao, giãn cơ chân rồi bắt đầu buổi tập sáng cùng bạn đồng hành Nam.",
                "start": 0.0,
                "end": 13.42
            },
            {
                "id": "s2",
                "role": "story",
                "en": "They jog along the quiet track beside the lake. Nam keeps a steady pace, but Minh falls behind after ten minutes and drops back near a stone bench.",
                "vi": "Họ chạy bộ dọc theo đường chạy yên tĩnh ven hồ. Nam giữ nhịp độ rất đều đặn, nhưng Minh bị tụt lại sau mười phút và chậm hẳn xuống gần một chiếc ghế đá.",
                "start": 14.17,
                "end": 25.78
            },
            {
                "id": "s3",
                "role": "story",
                "en": "Minh's heart beats fast, his knees feel weak, and he wipes sweat from his face. He breathes deeply, tries to keep up, and catches up with Nam.",
                "vi": "Tim Minh đập nhanh, đầu gối thấy hơi yếu và anh lau mồ hôi trên mặt. Anh hít thở thật sâu, cố giữ nhịp rồi đuổi kịp Nam.",
                "start": 26.53,
                "end": 37.58
            },
            {
                "id": "s4",
                "role": "story",
                "en": "On the shady path, Nam shouts, 'Look out for that tree root!' Minh stays careful so he doesn't hurt his ankle or fall down.",
                "vi": "Trên lối đi rợp bóng cây, Nam hô to: 'Coi chừng cái rễ cây kia!' Minh chạy thật cẩn thận để không bị đau cổ chân hay té ngã.",
                "start": 38.33,
                "end": 47.06
            },
            {
                "id": "s5",
                "role": "story",
                "en": "The challenge feels tough and Minh looks exhausted, yet Nam encourages him like a kind coach. Minh holds out, refuses to quit, and carries on to the end.",
                "vi": "Thử thách thật vất vả và Minh trông kiệt sức, nhưng Nam vẫn động viên anh như một huấn luyện viên tận tâm. Minh cố cầm cự, không chịu bỏ cuộc và tiếp tục đến cuối chặng.",
                "start": 47.81,
                "end": 61.83
            },
            {
                "id": "s6",
                "role": "story",
                "en": "After using up all his energy, Minh feels thirsty and sore. He gets back home, takes a warm shower, and recovers quickly.",
                "vi": "Sau khi dùng cạn hết năng lượng, Minh thấy khát nước và hơi ê ẩm. Anh trở về nhà, tắm vòi sen nước ấm rồi nhanh chóng hồi phục.",
                "start": 62.58,
                "end": 72.52
            },
            {
                "id": "s7",
                "role": "story",
                "en": "Now Minh feels wide awake and refreshed! He smiles at his real progress, goes ahead with a healthy routine, and moves on to improve his fitness!",
                "vi": "Giờ đây Minh thấy tỉnh táo và sảng khoái hoàn toàn! Anh mỉm cười trước sự tiến bộ thật sự của mình, tiếp tục duy trì thói quen lành mạnh và bước tiếp để nâng cao thể lực!",
                "start": 73.27,
                "end": 85.76
            }
        ],
        "qaSegments": [
            {
                "id": "qa_01",
                "role": "story",
                "en": "Every Saturday morning, Minh's alarm goes off at five thirty. He puts on his shorts and sneakers, stretches his legs, and kicks off his morning exercise with his partner Nam.",
                "vi": "Mỗi sáng thứ Bảy, chuông báo thức của Minh reo lúc năm giờ rưỡi. Anh ấy mặc quần đùi, đi giày thể thao, giãn cơ chân rồi bắt đầu buổi tập sáng cùng bạn đồng hành Nam.",
                "start": 0.0,
                "end": 13.42
            },
            {
                "id": "qa_02",
                "role": "question",
                "en": "What time does Minh's alarm go off every Saturday morning?",
                "vi": "Chuông báo thức của Minh reo lúc mấy giờ mỗi sáng thứ Bảy?",
                "pauseAfter": 3.0,
                "start": 14.17,
                "end": 17.33,
                "pauseEnd": 20.33
            },
            {
                "id": "qa_03",
                "role": "answer",
                "en": "At five thirty! His alarm goes off at five thirty every Saturday morning.",
                "vi": "Lúc năm giờ rưỡi! Chuông báo thức của anh ấy reo lúc năm giờ rưỡi mỗi sáng thứ Bảy.",
                "start": 20.33,
                "end": 25.86
            },
            {
                "id": "qa_04",
                "role": "question",
                "en": "Does he wear heavy winter boots for his morning exercise?",
                "vi": "Anh ấy có đi giày bốt mùa đông nặng cho buổi tập sáng không?",
                "pauseAfter": 3.0,
                "start": 26.61,
                "end": 30.19,
                "pauseEnd": 33.19
            },
            {
                "id": "qa_05",
                "role": "answer",
                "en": "Haha, no! Not winter boots! He puts on his shorts and sneakers.",
                "vi": "Haha, không! Đâu phải bốt mùa đông! Anh ấy mặc quần đùi và đi giày thể thao.",
                "start": 33.19,
                "end": 38.21
            },
            {
                "id": "qa_06",
                "role": "story",
                "en": "They jog along the quiet track beside the lake. Nam keeps a steady pace, but Minh falls behind after ten minutes and drops back near a stone bench.",
                "vi": "Họ chạy bộ dọc theo đường chạy yên tĩnh ven hồ. Nam giữ nhịp độ rất đều đặn, nhưng Minh bị tụt lại sau mười phút và chậm hẳn xuống gần một chiếc ghế đá.",
                "start": 39.21,
                "end": 50.82
            },
            {
                "id": "qa_07",
                "role": "question",
                "en": "Where do Nam and Minh jog?",
                "vi": "Nam và Minh chạy bộ ở đâu?",
                "pauseAfter": 3.0,
                "start": 51.57,
                "end": 53.43,
                "pauseEnd": 56.43
            },
            {
                "id": "qa_08",
                "role": "answer",
                "en": "Along the quiet track beside the lake! They jog beside the lake.",
                "vi": "Dọc theo đường chạy yên tĩnh ven hồ! Họ chạy bộ bên cạnh hồ.",
                "start": 56.43,
                "end": 61.54
            },
            {
                "id": "qa_09",
                "role": "question",
                "en": "Who falls behind after ten minutes?",
                "vi": "Ai bị tụt lại phía sau sau mười phút?",
                "pauseAfter": 3.0,
                "start": 62.29,
                "end": 64.75,
                "pauseEnd": 67.75
            },
            {
                "id": "qa_10",
                "role": "answer",
                "en": "Minh! Nam keeps a steady pace, but Minh falls behind and drops back.",
                "vi": "Minh! Nam giữ nhịp đều đặn, còn Minh bị tụt lại và chậm hẳn xuống.",
                "start": 67.75,
                "end": 73.88
            },
            {
                "id": "qa_11",
                "role": "story",
                "en": "Minh's heart beats fast, his knees feel weak, and he wipes sweat from his face. He breathes deeply, tries to keep up, and catches up with Nam.",
                "vi": "Tim Minh đập nhanh, đầu gối thấy hơi yếu và anh lau mồ hôi trên mặt. Anh hít thở thật sâu, cố giữ nhịp rồi đuổi kịp Nam.",
                "start": 74.88,
                "end": 85.93
            },
            {
                "id": "qa_12",
                "role": "question",
                "en": "Does Minh's heart beat slowly?",
                "vi": "Tim của Minh có đập chậm không?",
                "pauseAfter": 3.0,
                "start": 86.68,
                "end": 88.91,
                "pauseEnd": 91.91
            },
            {
                "id": "qa_13",
                "role": "answer",
                "en": "No! His heart beats fast and his knees feel weak.",
                "vi": "Không! Tim anh ấy đập rất nhanh và đầu gối thấy hơi yếu.",
                "start": 91.91,
                "end": 95.9
            },
            {
                "id": "qa_14",
                "role": "question",
                "en": "Does he manage to catch up with Nam?",
                "vi": "Anh ấy có đuổi kịp được Nam không?",
                "pauseAfter": 3.0,
                "start": 96.65,
                "end": 99.16,
                "pauseEnd": 102.16
            },
            {
                "id": "qa_15",
                "role": "answer",
                "en": "Yes! He breathes deeply, tries to keep up, and catches up with Nam!",
                "vi": "Có! Anh ấy hít thở sâu, cố theo kịp rồi đuổi kịp Nam!",
                "start": 102.16,
                "end": 109.36
            },
            {
                "id": "qa_16",
                "role": "story",
                "en": "On the shady path, Nam shouts, 'Look out for that tree root!' Minh stays careful so he doesn't hurt his ankle or fall down.",
                "vi": "Trên lối đi rợp bóng cây, Nam hô to: 'Coi chừng cái rễ cây kia!' Minh chạy thật cẩn thận để không bị đau cổ chân hay té ngã.",
                "start": 110.36,
                "end": 119.09
            },
            {
                "id": "qa_17",
                "role": "question",
                "en": "What does Nam warn Minh to look out for?",
                "vi": "Nam nhắc Minh coi chừng thứ gì?",
                "pauseAfter": 3.0,
                "start": 119.84,
                "end": 122.39,
                "pauseEnd": 125.39
            },
            {
                "id": "qa_18",
                "role": "answer",
                "en": "A tree root! Nam shouts to look out for a tree root on the shady path.",
                "vi": "Một cái rễ cây! Nam hô lên nhắc coi chừng cái rễ cây trên lối đi.",
                "start": 125.39,
                "end": 132.82
            },
            {
                "id": "qa_19",
                "role": "question",
                "en": "Does Minh hurt his ankle and fall down?",
                "vi": "Minh có bị đau cổ chân và té ngã không?",
                "pauseAfter": 3.0,
                "start": 133.57,
                "end": 136.12,
                "pauseEnd": 139.12
            },
            {
                "id": "qa_20",
                "role": "answer",
                "en": "No! Minh stays careful so he doesn't hurt his ankle or fall down.",
                "vi": "Không! Minh chạy rất cẩn thận nên không bị đau cổ chân hay té ngã.",
                "start": 139.12,
                "end": 144.32
            },
            {
                "id": "qa_21",
                "role": "story",
                "en": "The challenge feels tough and Minh looks exhausted, yet Nam encourages him like a kind coach. Minh holds out, refuses to quit, and carries on to the end.",
                "vi": "Thử thách thật vất vả và Minh trông kiệt sức, nhưng Nam vẫn động viên anh như một huấn luyện viên tận tâm. Minh cố cầm cự, không chịu bỏ cuộc và tiếp tục đến cuối chặng.",
                "start": 145.32,
                "end": 159.34
            },
            {
                "id": "qa_22",
                "role": "question",
                "en": "Does Nam laugh at Minh when he looks exhausted?",
                "vi": "Nam có cười nhạo Minh khi anh ấy trông kiệt sức không?",
                "pauseAfter": 3.0,
                "start": 160.09,
                "end": 163.39,
                "pauseEnd": 166.39
            },
            {
                "id": "qa_23",
                "role": "answer",
                "en": "No! Nam encourages him like a kind coach!",
                "vi": "Không! Nam động viên anh ấy như một huấn luyện viên tận tâm!",
                "start": 166.39,
                "end": 169.97
            },
            {
                "id": "qa_24",
                "role": "question",
                "en": "Does Minh quit before the end of the run?",
                "vi": "Minh có bỏ cuộc trước khi hết quãng chạy không?",
                "pauseAfter": 3.0,
                "start": 170.72,
                "end": 173.18,
                "pauseEnd": 176.18
            },
            {
                "id": "qa_25",
                "role": "answer",
                "en": "No! He holds out, refuses to quit, and carries on to the end!",
                "vi": "Không! Anh ấy cố cầm cự, không bỏ cuộc và chạy tiếp tới tận cuối!",
                "start": 176.18,
                "end": 181.98
            },
            {
                "id": "qa_26",
                "role": "story",
                "en": "After using up all his energy, Minh feels thirsty and sore. He gets back home, takes a warm shower, and recovers quickly.",
                "vi": "Sau khi dùng cạn hết năng lượng, Minh thấy khát nước và hơi ê ẩm. Anh trở về nhà, tắm vòi sen nước ấm rồi nhanh chóng hồi phục.",
                "start": 182.98,
                "end": 192.92
            },
            {
                "id": "qa_27",
                "role": "question",
                "en": "How does Minh feel after using up all his energy?",
                "vi": "Minh cảm thấy thế nào sau khi dùng cạn hết năng lượng?",
                "pauseAfter": 3.0,
                "start": 193.67,
                "end": 197.15,
                "pauseEnd": 200.15
            },
            {
                "id": "qa_28",
                "role": "answer",
                "en": "Thirsty and sore! He feels thirsty and sore after the jog.",
                "vi": "Khát nước và ê ẩm! Anh ấy thấy khát nước và hơi ê ẩm sau khi chạy.",
                "start": 200.15,
                "end": 204.75
            },
            {
                "id": "qa_29",
                "role": "question",
                "en": "What does he do when he gets back home?",
                "vi": "Anh ấy làm gì khi trở về nhà?",
                "pauseAfter": 3.0,
                "start": 205.5,
                "end": 207.87,
                "pauseEnd": 210.87
            },
            {
                "id": "qa_30",
                "role": "answer",
                "en": "He takes a warm shower and recovers quickly!",
                "vi": "Anh ấy tắm vòi sen nước ấm và hồi phục rất nhanh!",
                "start": 210.87,
                "end": 214.26
            },
            {
                "id": "qa_31",
                "role": "story",
                "en": "Now Minh feels wide awake and refreshed! He smiles at his real progress, goes ahead with a healthy routine, and moves on to improve his fitness!",
                "vi": "Giờ đây Minh thấy tỉnh táo và sảng khoái hoàn toàn! Anh mỉm cười trước sự tiến bộ thật sự của mình, tiếp tục duy trì thói quen lành mạnh và bước tiếp để nâng cao thể lực!",
                "start": 215.26,
                "end": 227.75
            },
            {
                "id": "qa_32",
                "role": "question",
                "en": "Does Minh feel sleepy or wide awake and refreshed?",
                "vi": "Minh cảm thấy buồn ngủ hay tỉnh táo và sảng khoái hoàn toàn?",
                "pauseAfter": 3.0,
                "start": 228.5,
                "end": 232.12,
                "pauseEnd": 235.12
            },
            {
                "id": "qa_33",
                "role": "answer",
                "en": "Wide awake and refreshed! He goes ahead with his healthy routine and moves on to improve his fitness! Awesome job!",
                "vi": "Tỉnh táo và sảng khoái hoàn toàn! Anh ấy tiếp tục thói quen lành mạnh và bước tiếp để nâng cao thể lực! Tuyệt vời lắm!",
                "start": 235.12,
                "end": 244.13
            }
        ],
        "storyDurationSec": 88.77,
        "qaDurationSec": 247.13,
        "povs": [
            {
                "key": "present",
                "label": "Hiện tại",
                "badge": "Thói quen",
                "timeMarker": "Every Saturday morning",
                "grammarNote": "Hiện tại đơn • Động từ thêm -s/-es với ngôi He/Minh và Nam",
                "useDefaultStory": true
            },
            {
                "key": "past",
                "label": "Quá khứ",
                "badge": "Thứ Bảy trước",
                "timeMarker": "Last Saturday morning",
                "grammarNote": "Quá khứ đơn • Động từ chia V2/V-ed (went, put, kept, fell, caught, held, got, took...)",
                "audioReady": true,
                "audio": "./audio/ministories/w6_pov_past.mp3",
                "durationSec": 86.4,
                "segments": [
                    {
                        "id": "p1",
                        "role": "story",
                        "en": "Last Saturday morning, Minh's alarm went off at five thirty. He put on his shorts and sneakers, stretched his legs, and kicked off his morning exercise with his partner Nam.",
                        "vi": "Sáng thứ Bảy trước, chuông báo thức của Minh đã reo lúc năm giờ rưỡi. Anh mặc quần đùi, đi giày thể thao, giãn cơ chân và bắt đầu buổi tập sáng cùng Nam.",
                        "changes": [
                            "Last Saturday morning",
                            "went off",
                            "put on",
                            "stretched",
                            "kicked off"
                        ],
                        "start": 0.0,
                        "end": 13.24
                    },
                    {
                        "id": "p2",
                        "role": "story",
                        "en": "They jogged along the quiet track beside the lake. Nam kept a steady pace, but Minh fell behind after ten minutes and dropped back near a stone bench.",
                        "vi": "Họ đã chạy bộ dọc đường chạy yên tĩnh ven hồ. Nam giữ nhịp rất đều, nhưng Minh bị tụt lại sau mười phút và chậm hẳn xuống gần một chiếc ghế đá.",
                        "changes": [
                            "jogged",
                            "kept",
                            "fell behind",
                            "dropped back"
                        ],
                        "start": 13.99,
                        "end": 25.14
                    },
                    {
                        "id": "p3",
                        "role": "story",
                        "en": "Minh's heart beat fast, his knees felt weak, and he wiped sweat from his face. He breathed deeply, tried to keep up, and caught up with Nam.",
                        "vi": "Tim Minh đập nhanh, đầu gối thấy hơi yếu và anh lau mồ hôi trên mặt. Anh đã hít thở sâu, cố theo kịp rồi đuổi kịp Nam.",
                        "changes": [
                            "beat",
                            "felt",
                            "wiped",
                            "breathed",
                            "tried",
                            "caught up"
                        ],
                        "start": 25.89,
                        "end": 36.94
                    },
                    {
                        "id": "p4",
                        "role": "story",
                        "en": "On the shady path, Nam shouted, 'Look out for that tree root!' Minh stayed careful so he didn't hurt his ankle or fall down.",
                        "vi": "Trên lối đi rợp bóng cây, Nam hô to: 'Coi chừng cái rễ cây kia!' Minh đã chạy cẩn thận để không bị đau cổ chân hay té ngã.",
                        "changes": [
                            "shouted",
                            "stayed",
                            "didn't hurt"
                        ],
                        "start": 37.69,
                        "end": 47.58
                    },
                    {
                        "id": "p5",
                        "role": "story",
                        "en": "The challenge felt tough and Minh looked exhausted, yet Nam encouraged him like a kind coach. Minh held out, refused to quit, and carried on to the end.",
                        "vi": "Thử thách thật vất vả và Minh trông kiệt sức, nhưng Nam vẫn động viên anh như một huấn luyện viên tận tâm. Minh đã cầm cự, không bỏ cuộc và tiếp tục tới cuối.",
                        "changes": [
                            "felt",
                            "looked",
                            "encouraged",
                            "held out",
                            "refused",
                            "carried on"
                        ],
                        "start": 48.33,
                        "end": 61.24
                    },
                    {
                        "id": "p6",
                        "role": "story",
                        "en": "After using up all his energy, Minh felt thirsty and sore. He got back home, took a warm shower, and recovered quickly.",
                        "vi": "Sau khi dùng cạn năng lượng, Minh thấy khát và ê ẩm. Anh đã trở về nhà, tắm nước ấm và nhanh chóng hồi phục.",
                        "changes": [
                            "felt",
                            "got back",
                            "took",
                            "recovered"
                        ],
                        "start": 61.99,
                        "end": 71.37
                    },
                    {
                        "id": "p7",
                        "role": "story",
                        "en": "Then Minh felt wide awake and refreshed! He smiled at his real progress, went ahead with a healthy routine, and moved on to improve his fitness!",
                        "vi": "Sau đó Minh thấy tỉnh táo và sảng khoái hoàn toàn! Anh đã mỉm cười trước sự tiến bộ của mình, tiếp tục thói quen lành mạnh và bước tiếp cải thiện thể lực!",
                        "changes": [
                            "Then",
                            "felt",
                            "smiled",
                            "went ahead",
                            "moved on"
                        ],
                        "start": 72.12,
                        "end": 83.4
                    }
                ]
            },
            {
                "key": "future",
                "label": "Tương lai",
                "badge": "Thứ Bảy tới",
                "timeMarker": "Next Saturday morning",
                "grammarNote": "Tương lai đơn • will + động từ nguyên mẫu",
                "audioReady": true,
                "audio": "./audio/ministories/w6_pov_future.mp3",
                "durationSec": 92.21,
                "segments": [
                    {
                        "id": "f1",
                        "role": "story",
                        "en": "Next Saturday morning, Minh's alarm will go off at five thirty. He will put on his shorts and sneakers, stretch his legs, and kick off his morning exercise with his partner Nam.",
                        "vi": "Sáng thứ Bảy tới, chuông báo thức của Minh sẽ reo lúc năm giờ rưỡi. Anh sẽ mặc quần đùi, đi giày thể thao, giãn cơ chân và bắt đầu buổi tập sáng cùng Nam.",
                        "changes": [
                            "Next Saturday morning",
                            "will go off",
                            "will put on",
                            "stretch",
                            "kick off"
                        ],
                        "start": 0.0,
                        "end": 12.96
                    },
                    {
                        "id": "f2",
                        "role": "story",
                        "en": "They will jog along the quiet track beside the lake. Nam will keep a steady pace, and Minh will fall behind after ten minutes and drop back near a stone bench.",
                        "vi": "Họ sẽ chạy bộ dọc đường chạy yên tĩnh ven hồ. Nam sẽ giữ nhịp đều đặn, còn Minh sẽ tụt lại sau mười phút và chậm xuống gần chiếc ghế đá.",
                        "changes": [
                            "will jog",
                            "will keep",
                            "will fall behind",
                            "drop back"
                        ],
                        "start": 13.71,
                        "end": 26.39
                    },
                    {
                        "id": "f3",
                        "role": "story",
                        "en": "Minh's heart will beat fast, his knees will feel weak, and he will wipe sweat from his face. He will breathe deeply, try to keep up, and catch up with Nam.",
                        "vi": "Tim Minh sẽ đập nhanh, đầu gối sẽ thấy yếu và anh sẽ lau mồ hôi trên mặt. Anh sẽ hít thở sâu, cố theo kịp rồi đuổi kịp Nam.",
                        "changes": [
                            "will beat",
                            "will feel",
                            "will wipe",
                            "will breathe",
                            "catch up"
                        ],
                        "start": 27.14,
                        "end": 40.93
                    },
                    {
                        "id": "f4",
                        "role": "story",
                        "en": "On the shady path, Nam will shout, 'Look out for that tree root!' Minh will stay careful so he won't hurt his ankle or fall down.",
                        "vi": "Trên lối đi rợp bóng cây, Nam sẽ hô to: 'Coi chừng cái rễ cây kia!' Minh sẽ chạy cẩn thận để không bị đau cổ chân hay té ngã.",
                        "changes": [
                            "will shout",
                            "will stay",
                            "won't hurt"
                        ],
                        "start": 41.68,
                        "end": 51.15
                    },
                    {
                        "id": "f5",
                        "role": "story",
                        "en": "The challenge will feel tough and Minh will look exhausted, yet Nam will encourage him like a kind coach. Minh will hold out, refuse to quit, and carry on to the end.",
                        "vi": "Thử thách sẽ rất vất vả và Minh sẽ trông kiệt sức, nhưng Nam sẽ động viên anh như một huấn luyện viên tận tâm. Minh sẽ cầm cự, không bỏ cuộc và tiếp tục đến cuối.",
                        "changes": [
                            "will feel",
                            "will look",
                            "will encourage",
                            "will hold out",
                            "carry on"
                        ],
                        "start": 51.9,
                        "end": 65.41
                    },
                    {
                        "id": "f6",
                        "role": "story",
                        "en": "After using up all his energy, Minh will feel thirsty and sore. He will get back home, take a warm shower, and recover quickly.",
                        "vi": "Sau khi dùng cạn hết năng lượng, Minh sẽ thấy khát và hơi ê ẩm. Anh sẽ trở về nhà, tắm nước ấm và nhanh chóng hồi phục.",
                        "changes": [
                            "will feel",
                            "will get back",
                            "take",
                            "recover"
                        ],
                        "start": 66.16,
                        "end": 76.61
                    },
                    {
                        "id": "f7",
                        "role": "story",
                        "en": "Soon Minh will feel wide awake and refreshed! He will smile at his real progress, go ahead with a healthy routine, and move on to improve his fitness!",
                        "vi": "Chẳng mấy chốc Minh sẽ thấy tỉnh táo và sảng khoái hoàn toàn! Anh sẽ mỉm cười trước sự tiến bộ của mình, tiếp tục thói quen lành mạnh và bước tiếp cải thiện thể lực!",
                        "changes": [
                            "Soon",
                            "will feel",
                            "will smile",
                            "go ahead",
                            "move on"
                        ],
                        "start": 77.36,
                        "end": 89.2
                    }
                ]
            }
        ]
    },
    {
        "id": "ms_warmup_week_7",
        "attachTo": "warmup_week_7",
        "week": 7,
        "title": "The Wi-Fi Emergency Before Alex's Meeting",
        "titleVi": "Sự cố rớt Wi-Fi trước buổi thuyết trình với Alex",
        "subtitle": "Tổng ôn phản xạ Ngày 43–49 • 28 từ cốt lõi & 14 Phrasal Verbs",
        "level": "A2",
        "isPro": false,
        "audioReady": true,
        "audioMainStory": "./audio/ministories/w7_story.mp3",
        "audioListenAnswer": "./audio/ministories/w7_qa.mp3",
        "pauseAfterQuestionSec": 3.0,
        "targetWords": [
            {
                "term": "prepare",
                "vi": "chuẩn bị",
                "ipa": "/prɪˈper/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "design",
                "vi": "bản thiết kế",
                "ipa": "/dɪˈzaɪn/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "slide",
                "vi": "trang trình chiếu",
                "ipa": "/slaɪd/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "presentation",
                "vi": "bài thuyết trình",
                "ipa": "/ˌpreznˈteɪʃn/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "back up",
                "vi": "sao lưu (dữ liệu)",
                "ipa": "/bæk ʌp/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "document",
                "vi": "tài liệu, văn bản",
                "ipa": "/ˈdɑːkjumənt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "hand out",
                "vi": "phân phát, chia sẻ tài liệu",
                "ipa": "/hænd aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "set up",
                "vi": "thiết lập, chuẩn bị sẵn sàng",
                "ipa": "/set ʌp/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "headphones",
                "vi": "tai nghe chụp tai",
                "ipa": "/ˈhedfoʊnz/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "wifi",
                "vi": "mạng Wi-Fi",
                "ipa": "/ˈwaɪfaɪ/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "router",
                "vi": "bộ phát Wi-Fi",
                "ipa": "/ˈraʊtər/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "break down",
                "vi": "bị hỏng, ngừng hoạt động",
                "ipa": "/breɪk daʊn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "freeze",
                "vi": "bị đơ, đứng hình (màn hình)",
                "ipa": "/friːz/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "connection",
                "vi": "sự kết nối (mạng)",
                "ipa": "/kəˈnekʃn/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "cut off",
                "vi": "ngắt kết nối, cắt ngang",
                "ipa": "/kʌt ɔːf/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "shut down",
                "vi": "tắt máy, sập nguồn",
                "ipa": "/ʃʌt daʊn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "panic",
                "vi": "hoảng loạn, cuống lên",
                "ipa": "/ˈpænɪk/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "deal with",
                "vi": "xử lý, giải quyết",
                "ipa": "/diːl wɪð/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "urgent",
                "vi": "khẩn cấp, gấp rút",
                "ipa": "/ˈɜːrdʒənt/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "issue",
                "vi": "vấn đề, trục trặc",
                "ipa": "/ˈɪʃuː/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "figure out",
                "vi": "tìm ra cách, nghĩ ra",
                "ipa": "/ˈfɪɡjər aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "solution",
                "vi": "giải pháp, cách giải quyết",
                "ipa": "/səˈluːʃn/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "grab",
                "vi": "vớ lấy, cầm vội",
                "ipa": "/ɡræb/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "rush",
                "vi": "vội vã, chạy gấp",
                "ipa": "/rʌʃ/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "helpful",
                "vi": "hữu ích, nhiệt tình giúp đỡ",
                "ipa": "/ˈhelpfl/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "connect",
                "vi": "kết nối",
                "ipa": "/kəˈnekt/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "signal",
                "vi": "tín hiệu",
                "ipa": "/ˈsɪɡnəl/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "call up",
                "vi": "gọi điện cho",
                "ipa": "/kɔːl ʌp/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "colleague",
                "vi": "đồng nghiệp",
                "ipa": "/ˈkɑːliːɡ/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "join",
                "vi": "tham gia, vào cùng",
                "ipa": "/dʒɔɪn/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "explain",
                "vi": "giải thích",
                "ipa": "/ɪkˈspleɪn/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "make out",
                "vi": "nghe rõ, nhận ra rõ",
                "ipa": "/meɪk aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "feedback",
                "vi": "phản hồi, ý kiến đóng góp",
                "ipa": "/ˈfiːdbæk/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "suggestion",
                "vi": "lời gợi ý, đề xuất",
                "ipa": "/səɡˈdʒestʃən/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "take down",
                "vi": "ghi chép lại",
                "ipa": "/teɪk daʊn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "summary",
                "vi": "bản tóm tắt",
                "ipa": "/ˈsʌməri/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "check back",
                "vi": "kiểm tra lại, liên hệ lại sau",
                "ipa": "/tʃek bæk/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "deadline",
                "vi": "hạn chót",
                "ipa": "/ˈdedlaɪn/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "turn in",
                "vi": "nộp (bài, tài liệu)",
                "ipa": "/tɜːrn ɪn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "impress",
                "vi": "gây ấn tượng",
                "ipa": "/ɪmˈpres/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "take on",
                "vi": "đảm nhận (nhiệm vụ mới)",
                "ipa": "/teɪk ɑːn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "professional",
                "vi": "chuyên nghiệp",
                "ipa": "/prəˈfeʃənl/",
                "pos": "adj",
                "type": "word"
            }
        ],
        "storySegments": [
            {
                "id": "s1",
                "role": "story",
                "en": "Every Friday morning, Minh prepares his design slides for an online presentation. He backs up the project document, hands out clean charts in the shared folder, and sets up his headphones and camera.",
                "vi": "Mỗi sáng thứ Sáu, Minh chuẩn bị các trang thiết kế cho bài thuyết trình trực tuyến. Anh sao lưu tài liệu dự án, chia sẻ các biểu đồ gọn gàng trong thư mục chung rồi thiết lập tai nghe và camera.",
                "start": 0.0,
                "end": 15.33
            },
            {
                "id": "s2",
                "role": "story",
                "en": "But ten minutes before the call, his old wifi router always breaks down! His screen freezes, the connection cuts off, and his computer shuts down!",
                "vi": "Nhưng mười phút trước cuộc gọi, bộ phát Wi-Fi cũ nhà anh lúc nào cũng hỏng! Màn hình bị đứng hình, kết nối mạng bị ngắt và máy tính sập nguồn luôn!",
                "start": 16.08,
                "end": 28.9
            },
            {
                "id": "s3",
                "role": "story",
                "en": "Minh starts to panic, but he stays calm to deal with the urgent issue. He figures out a fast solution, grabs his bag immediately, and rushes to Uncle Hung's cafe!",
                "vi": "Minh bắt đầu hoảng lên, nhưng anh giữ bình tĩnh để xử lý trục trặc khẩn cấp này. Anh nghĩ ra giải pháp nhanh, lập tức vớ lấy túi xách rồi chạy vội ra quán cà phê chú Hùng!",
                "start": 29.65,
                "end": 42.56
            },
            {
                "id": "s4",
                "role": "story",
                "en": "At the cafe, Uncle Hung is so helpful. Minh plugs in his cable, connects to the strong signal, and calls up his foreign colleague Alex on the video link.",
                "vi": "Ở quán cà phê, chú Hùng vô cùng nhiệt tình giúp đỡ. Minh cắm dây cáp, kết nối với tín hiệu mạnh rồi gọi cho đồng nghiệp nước ngoài Alex qua đường dẫn video.",
                "start": 43.31,
                "end": 54.83
            },
            {
                "id": "s5",
                "role": "story",
                "en": "Minh joins the meeting on time, stays polite, introduces the new design, and explains every detail clearly. Even at the cafe, Alex can make out every word!",
                "vi": "Minh vào cuộc họp đúng giờ, giữ thái độ lịch sự, giới thiệu bản thiết kế mới và giải thích từng chi tiết thật rõ ràng. Dù ở quán cà phê, Alex vẫn nghe rõ từng chữ một!",
                "start": 55.58,
                "end": 69.33
            },
            {
                "id": "s6",
                "role": "story",
                "en": "Alex gives positive feedback and smart suggestions. Minh takes down clear notes, sends a short summary, and promises to check back soon.",
                "vi": "Alex đưa ra phản hồi tích cực cùng những gợi ý thông minh. Minh ghi chép lại rõ ràng, gửi một bản tóm tắt ngắn rồi hứa sẽ kiểm tra lại sớm.",
                "start": 70.08,
                "end": 80.99
            },
            {
                "id": "s7",
                "role": "story",
                "en": "Before the deadline, Minh turns in the complete file, impresses his manager, and happily takes on the next big task like a true professional!",
                "vi": "Trước hạn chót, Minh nộp tệp hoàn chỉnh, gây ấn tượng với quản lý và vui vẻ đảm nhận nhiệm vụ lớn tiếp theo đúng phong thái một người chuyên nghiệp!",
                "start": 81.74,
                "end": 92.7
            }
        ],
        "qaSegments": [
            {
                "id": "qa_01",
                "role": "story",
                "en": "Every Friday morning, Minh prepares his design slides for an online presentation. He backs up the project document, hands out clean charts in the shared folder, and sets up his headphones and camera.",
                "vi": "Mỗi sáng thứ Sáu, Minh chuẩn bị các trang thiết kế cho bài thuyết trình trực tuyến. Anh sao lưu tài liệu dự án, chia sẻ các biểu đồ gọn gàng trong thư mục chung rồi thiết lập tai nghe và camera.",
                "start": 0.0,
                "end": 15.33
            },
            {
                "id": "qa_02",
                "role": "question",
                "en": "What does Minh prepare every Friday morning?",
                "vi": "Mỗi sáng thứ Sáu Minh chuẩn bị gì?",
                "pauseAfter": 3.0,
                "start": 16.08,
                "end": 18.82,
                "pauseEnd": 21.82
            },
            {
                "id": "qa_03",
                "role": "answer",
                "en": "His design slides! He prepares his design slides for an online presentation.",
                "vi": "Các trang thiết kế của anh ấy! Anh ấy chuẩn bị các trang thiết kế cho bài thuyết trình trực tuyến.",
                "start": 21.82,
                "end": 28.32
            },
            {
                "id": "qa_04",
                "role": "question",
                "en": "Does he back up the project document and set up his headphones?",
                "vi": "Anh ấy có sao lưu tài liệu dự án và thiết lập tai nghe không?",
                "pauseAfter": 3.0,
                "start": 29.07,
                "end": 33.3,
                "pauseEnd": 36.3
            },
            {
                "id": "qa_05",
                "role": "answer",
                "en": "Yes! He backs up the project document and sets up his headphones and camera.",
                "vi": "Có! Anh ấy sao lưu tài liệu dự án và chuẩn bị sẵn tai nghe cùng camera.",
                "start": 36.3,
                "end": 41.87
            },
            {
                "id": "qa_06",
                "role": "story",
                "en": "But ten minutes before the call, his old wifi router always breaks down! His screen freezes, the connection cuts off, and his computer shuts down!",
                "vi": "Nhưng mười phút trước cuộc gọi, bộ phát Wi-Fi cũ nhà anh lúc nào cũng hỏng! Màn hình bị đứng hình, kết nối mạng bị ngắt và máy tính sập nguồn luôn!",
                "start": 42.87,
                "end": 55.69
            },
            {
                "id": "qa_07",
                "role": "question",
                "en": "What happens ten minutes before the call?",
                "vi": "Điều gì xảy ra mười phút trước cuộc gọi?",
                "pauseAfter": 3.0,
                "start": 56.44,
                "end": 58.95,
                "pauseEnd": 61.95
            },
            {
                "id": "qa_08",
                "role": "answer",
                "en": "His old wifi router breaks down! The connection cuts off and his screen freezes!",
                "vi": "Bộ phát Wi-Fi cũ nhà anh bị hỏng! Mạng bị ngắt và màn hình bị đứng hình!",
                "start": 61.95,
                "end": 68.41
            },
            {
                "id": "qa_09",
                "role": "question",
                "en": "Does his computer turn into a spaceship?",
                "vi": "Máy tính của anh ấy có biến thành tàu vũ trụ không?",
                "pauseAfter": 3.0,
                "start": 69.16,
                "end": 71.85,
                "pauseEnd": 74.85
            },
            {
                "id": "qa_10",
                "role": "answer",
                "en": "Haha, no! Not a spaceship! His computer just shuts down!",
                "vi": "Haha, không! Đâu phải tàu vũ trụ! Máy tính của anh ấy chỉ sập nguồn thôi!",
                "start": 74.85,
                "end": 79.63
            },
            {
                "id": "qa_11",
                "role": "story",
                "en": "Minh starts to panic, but he stays calm to deal with the urgent issue. He figures out a fast solution, grabs his bag immediately, and rushes to Uncle Hung's cafe!",
                "vi": "Minh bắt đầu hoảng lên, nhưng anh giữ bình tĩnh để xử lý trục trặc khẩn cấp này. Anh nghĩ ra giải pháp nhanh, lập tức vớ lấy túi xách rồi chạy vội ra quán cà phê chú Hùng!",
                "start": 80.63,
                "end": 93.54
            },
            {
                "id": "qa_12",
                "role": "question",
                "en": "Does Minh give up when he faces the urgent issue?",
                "vi": "Minh có bỏ cuộc khi gặp sự cố khẩn cấp không?",
                "pauseAfter": 3.0,
                "start": 94.29,
                "end": 97.59,
                "pauseEnd": 100.59
            },
            {
                "id": "qa_13",
                "role": "answer",
                "en": "No! He stays calm to deal with the urgent issue and figures out a fast solution.",
                "vi": "Không! Anh ấy giữ bình tĩnh xử lý trục trặc khẩn cấp và tìm ra giải pháp nhanh.",
                "start": 100.59,
                "end": 106.44
            },
            {
                "id": "qa_14",
                "role": "question",
                "en": "Where does he rush immediately with his bag?",
                "vi": "Anh ấy lập tức chạy vội tới đâu cùng chiếc túi của mình?",
                "pauseAfter": 3.0,
                "start": 107.19,
                "end": 109.79,
                "pauseEnd": 112.79
            },
            {
                "id": "qa_15",
                "role": "answer",
                "en": "To Uncle Hung's cafe! He grabs his bag immediately and rushes to Uncle Hung's cafe!",
                "vi": "Tới quán cà phê chú Hùng! Anh vớ vội túi xách và chạy ngay ra quán chú Hùng!",
                "start": 112.79,
                "end": 119.25
            },
            {
                "id": "qa_16",
                "role": "story",
                "en": "At the cafe, Uncle Hung is so helpful. Minh plugs in his cable, connects to the strong signal, and calls up his foreign colleague Alex on the video link.",
                "vi": "Ở quán cà phê, chú Hùng vô cùng nhiệt tình giúp đỡ. Minh cắm dây cáp, kết nối với tín hiệu mạnh rồi gọi cho đồng nghiệp nước ngoài Alex qua đường dẫn video.",
                "start": 120.25,
                "end": 131.77
            },
            {
                "id": "qa_17",
                "role": "question",
                "en": "Is the wifi signal weak at Uncle Hung's cafe?",
                "vi": "Tín hiệu Wi-Fi ở quán cà phê chú Hùng có bị yếu không?",
                "pauseAfter": 3.0,
                "start": 132.52,
                "end": 135.86,
                "pauseEnd": 138.86
            },
            {
                "id": "qa_18",
                "role": "answer",
                "en": "No! It has a strong signal, and Uncle Hung is very helpful.",
                "vi": "Không! Quán có tín hiệu rất mạnh và chú Hùng cực kỳ nhiệt tình giúp đỡ.",
                "start": 138.86,
                "end": 143.64
            },
            {
                "id": "qa_19",
                "role": "question",
                "en": "Who does Minh call up on the video link?",
                "vi": "Minh gọi điện cho ai qua đường dẫn video?",
                "pauseAfter": 3.0,
                "start": 144.39,
                "end": 146.85,
                "pauseEnd": 149.85
            },
            {
                "id": "qa_20",
                "role": "answer",
                "en": "His foreign colleague Alex! He calls up Alex on the video link.",
                "vi": "Đồng nghiệp nước ngoài Alex! Anh gọi cho Alex qua đường dẫn video.",
                "start": 149.85,
                "end": 154.77
            },
            {
                "id": "qa_21",
                "role": "story",
                "en": "Minh joins the meeting on time, stays polite, introduces the new design, and explains every detail clearly. Even at the cafe, Alex can make out every word!",
                "vi": "Minh vào cuộc họp đúng giờ, giữ thái độ lịch sự, giới thiệu bản thiết kế mới và giải thích từng chi tiết thật rõ ràng. Dù ở quán cà phê, Alex vẫn nghe rõ từng chữ một!",
                "start": 155.77,
                "end": 169.52
            },
            {
                "id": "qa_22",
                "role": "question",
                "en": "Does Minh join the meeting late?",
                "vi": "Minh có vào cuộc họp bị muộn không?",
                "pauseAfter": 3.0,
                "start": 170.27,
                "end": 172.22,
                "pauseEnd": 175.22
            },
            {
                "id": "qa_23",
                "role": "answer",
                "en": "No! He joins the meeting right on time and explains every detail clearly.",
                "vi": "Không! Anh vào họp đúng giờ và giải thích từng chi tiết thật rõ ràng.",
                "start": 175.22,
                "end": 180.84
            },
            {
                "id": "qa_24",
                "role": "question",
                "en": "Can Alex make out every word at the cafe?",
                "vi": "Alex có nghe rõ từng chữ dù Minh ở quán cà phê không?",
                "pauseAfter": 3.0,
                "start": 181.59,
                "end": 184.24,
                "pauseEnd": 187.24
            },
            {
                "id": "qa_25",
                "role": "answer",
                "en": "Yes! Even at the cafe, Alex can make out every word!",
                "vi": "Có! Dù ở quán cà phê, Alex vẫn nghe rõ từng chữ một!",
                "start": 187.24,
                "end": 192.07
            },
            {
                "id": "qa_26",
                "role": "story",
                "en": "Alex gives positive feedback and smart suggestions. Minh takes down clear notes, sends a short summary, and promises to check back soon.",
                "vi": "Alex đưa ra phản hồi tích cực cùng những gợi ý thông minh. Minh ghi chép lại rõ ràng, gửi một bản tóm tắt ngắn rồi hứa sẽ kiểm tra lại sớm.",
                "start": 193.07,
                "end": 203.98
            },
            {
                "id": "qa_27",
                "role": "question",
                "en": "What does Alex give Minh after the presentation?",
                "vi": "Alex đưa ra điều gì cho Minh sau bài thuyết trình?",
                "pauseAfter": 3.0,
                "start": 204.73,
                "end": 208.4,
                "pauseEnd": 211.4
            },
            {
                "id": "qa_28",
                "role": "answer",
                "en": "Positive feedback and smart suggestions! Alex loves the presentation.",
                "vi": "Phản hồi tích cực và những gợi ý thông minh! Alex rất thích bài thuyết trình.",
                "start": 211.4,
                "end": 217.11
            },
            {
                "id": "qa_29",
                "role": "question",
                "en": "Does Minh take down notes and send a short summary?",
                "vi": "Minh có ghi chép lại và gửi một bản tóm tắt ngắn không?",
                "pauseAfter": 3.0,
                "start": 217.86,
                "end": 221.44,
                "pauseEnd": 224.44
            },
            {
                "id": "qa_30",
                "role": "answer",
                "en": "Yes! He takes down clear notes, sends a short summary, and promises to check back soon.",
                "vi": "Đúng rồi! Anh ghi chép rõ ràng, gửi bản tóm tắt ngắn và hứa sẽ kiểm tra lại sớm.",
                "start": 224.44,
                "end": 230.8
            },
            {
                "id": "qa_31",
                "role": "story",
                "en": "Before the deadline, Minh turns in the complete file, impresses his manager, and happily takes on the next big task like a true professional!",
                "vi": "Trước hạn chót, Minh nộp tệp hoàn chỉnh, gây ấn tượng với quản lý và vui vẻ đảm nhận nhiệm vụ lớn tiếp theo đúng phong thái một người chuyên nghiệp!",
                "start": 231.8,
                "end": 242.76
            },
            {
                "id": "qa_32",
                "role": "question",
                "en": "Does Minh impress his manager and take on the next big task?",
                "vi": "Minh có gây ấn tượng với quản lý và đảm nhận nhiệm vụ lớn tiếp theo không?",
                "pauseAfter": 3.0,
                "start": 243.51,
                "end": 247.46,
                "pauseEnd": 250.46
            },
            {
                "id": "qa_33",
                "role": "answer",
                "en": "Yes! He turns in the complete file before the deadline and impresses his manager like a true professional! Brilliant work!",
                "vi": "Đúng rồi! Anh nộp tệp hoàn chỉnh trước hạn chót và gây ấn tượng với quản lý như một người chuyên nghiệp thực thụ! Xuất sắc lắm!",
                "start": 250.46,
                "end": 260.17
            }
        ],
        "storyDurationSec": 95.69,
        "qaDurationSec": 263.15,
        "povs": [
            {
                "key": "present",
                "label": "Hiện tại",
                "badge": "Thói quen",
                "timeMarker": "Every Friday morning",
                "grammarNote": "Hiện tại đơn • Động từ thêm -s/-es với ngôi He/Minh và Alex",
                "useDefaultStory": true
            },
            {
                "key": "past",
                "label": "Quá khứ",
                "badge": "Thứ Sáu trước",
                "timeMarker": "Last Friday morning",
                "grammarNote": "Quá khứ đơn • Động từ chia V2/V-ed (prepared, broke, froze, cut, shut, gave, took...)",
                "audioReady": true,
                "audio": "./audio/ministories/w7_pov_past.mp3",
                "durationSec": 93.55,
                "segments": [
                    {
                        "id": "p1",
                        "role": "story",
                        "en": "Last Friday morning, Minh prepared his design slides for an online presentation. He backed up the project document, handed out clean charts in the shared folder, and set up his headphones and camera.",
                        "vi": "Sáng thứ Sáu trước, Minh đã chuẩn bị các trang thiết kế cho bài thuyết trình trực tuyến. Anh sao lưu tài liệu dự án, chia sẻ biểu đồ gọn gàng trong thư mục chung và thiết lập tai nghe cùng camera.",
                        "changes": [
                            "Last Friday morning",
                            "prepared",
                            "backed up",
                            "handed out",
                            "set up"
                        ],
                        "start": 0.0,
                        "end": 14.81
                    },
                    {
                        "id": "p2",
                        "role": "story",
                        "en": "But ten minutes before the call, his old wifi router broke down! His screen froze, the connection cut off, and his computer shut down!",
                        "vi": "Nhưng mười phút trước cuộc gọi, bộ phát Wi-Fi cũ nhà anh bị hỏng! Màn hình đứng hình, kết nối bị ngắt và máy tính sập nguồn!",
                        "changes": [
                            "broke down",
                            "froze",
                            "cut off",
                            "shut down"
                        ],
                        "start": 15.56,
                        "end": 27.63
                    },
                    {
                        "id": "p3",
                        "role": "story",
                        "en": "Minh started to panic, but he stayed calm to deal with the urgent issue. He figured out a fast solution, grabbed his bag immediately, and rushed to Uncle Hung's cafe!",
                        "vi": "Minh đã bắt đầu hoảng lên, nhưng anh giữ bình tĩnh để xử lý trục trặc khẩn cấp. Anh nghĩ ra giải pháp nhanh, lập tức vớ túi xách rồi chạy vội ra quán chú Hùng!",
                        "changes": [
                            "started",
                            "stayed",
                            "figured out",
                            "grabbed",
                            "rushed"
                        ],
                        "start": 28.38,
                        "end": 40.92
                    },
                    {
                        "id": "p4",
                        "role": "story",
                        "en": "At the cafe, Uncle Hung was so helpful. Minh plugged in his cable, connected to the strong signal, and called up his foreign colleague Alex on the video link.",
                        "vi": "Ở quán cà phê, chú Hùng đã vô cùng nhiệt tình giúp đỡ. Minh cắm dây cáp, kết nối tín hiệu mạnh rồi gọi cho đồng nghiệp nước ngoài Alex qua đường dẫn video.",
                        "changes": [
                            "was",
                            "plugged in",
                            "connected",
                            "called up"
                        ],
                        "start": 41.67,
                        "end": 53.98
                    },
                    {
                        "id": "p5",
                        "role": "story",
                        "en": "Minh joined the meeting on time, stayed polite, introduced the new design, and explained every detail clearly. Even at the cafe, Alex could make out every word!",
                        "vi": "Minh đã vào cuộc họp đúng giờ, giữ thái độ lịch sự, giới thiệu thiết kế mới và giải thích từng chi tiết rõ ràng. Dù ở quán cà phê, Alex vẫn nghe rõ từng chữ!",
                        "changes": [
                            "joined",
                            "stayed",
                            "introduced",
                            "explained",
                            "could"
                        ],
                        "start": 54.73,
                        "end": 68.2
                    },
                    {
                        "id": "p6",
                        "role": "story",
                        "en": "Alex gave positive feedback and smart suggestions. Minh took down clear notes, sent a short summary, and promised to check back soon.",
                        "vi": "Alex đã đưa ra phản hồi tích cực cùng những gợi ý thông minh. Minh ghi chép lại rõ ràng, gửi bản tóm tắt ngắn và hứa sẽ kiểm tra lại sớm.",
                        "changes": [
                            "gave",
                            "took down",
                            "sent",
                            "promised"
                        ],
                        "start": 68.95,
                        "end": 79.63
                    },
                    {
                        "id": "p7",
                        "role": "story",
                        "en": "Before the deadline, Minh turned in the complete file, impressed his manager, and happily took on the next big task like a true professional!",
                        "vi": "Trước hạn chót, Minh đã nộp tệp hoàn chỉnh, gây ấn tượng với quản lý và vui vẻ đảm nhận nhiệm vụ lớn tiếp theo đúng phong thái người chuyên nghiệp!",
                        "changes": [
                            "turned in",
                            "impressed",
                            "took on"
                        ],
                        "start": 80.38,
                        "end": 90.55
                    }
                ]
            },
            {
                "key": "future",
                "label": "Tương lai",
                "badge": "Thứ Sáu tới",
                "timeMarker": "Next Friday morning",
                "grammarNote": "Tương lai đơn • will + động từ nguyên mẫu",
                "audioReady": true,
                "audio": "./audio/ministories/w7_pov_future.mp3",
                "durationSec": 97.04,
                "segments": [
                    {
                        "id": "f1",
                        "role": "story",
                        "en": "Next Friday morning, Minh will prepare his design slides for an online presentation. He will back up the project document, hand out clean charts in the shared folder, and set up his headphones and camera.",
                        "vi": "Sáng thứ Sáu tới, Minh sẽ chuẩn bị các trang thiết kế cho bài thuyết trình trực tuyến. Anh sẽ sao lưu tài liệu dự án, chia sẻ biểu đồ trong thư mục chung và thiết lập tai nghe cùng camera.",
                        "changes": [
                            "Next Friday morning",
                            "will prepare",
                            "will back up",
                            "hand out",
                            "set up"
                        ],
                        "start": 0.0,
                        "end": 16.07
                    },
                    {
                        "id": "f2",
                        "role": "story",
                        "en": "But ten minutes before the call, his old wifi router will break down again! His screen will freeze, the connection will cut off, and his computer will shut down!",
                        "vi": "Nhưng mười phút trước cuộc gọi, bộ phát Wi-Fi cũ nhà anh sẽ lại hỏng! Màn hình sẽ đứng hình, kết nối sẽ bị ngắt và máy tính sẽ sập nguồn!",
                        "changes": [
                            "will break down",
                            "will freeze",
                            "will cut off",
                            "will shut down"
                        ],
                        "start": 16.82,
                        "end": 29.45
                    },
                    {
                        "id": "f3",
                        "role": "story",
                        "en": "Minh will start to panic, but he will stay calm to deal with the urgent issue. He will figure out a fast solution, grab his bag immediately, and rush to Uncle Hung's cafe!",
                        "vi": "Minh sẽ bắt đầu hoảng lên, nhưng anh sẽ giữ bình tĩnh xử lý trục trặc khẩn cấp. Anh sẽ tìm ra giải pháp nhanh, lập tức vớ túi xách rồi chạy vội ra quán chú Hùng!",
                        "changes": [
                            "will start",
                            "will stay",
                            "will figure out",
                            "grab",
                            "rush"
                        ],
                        "start": 30.2,
                        "end": 42.92
                    },
                    {
                        "id": "f4",
                        "role": "story",
                        "en": "At the cafe, Uncle Hung will be so helpful. Minh will plug in his cable, connect to the strong signal, and call up his foreign colleague Alex on the video link.",
                        "vi": "Ở quán cà phê, chú Hùng sẽ vô cùng nhiệt tình giúp đỡ. Minh sẽ cắm dây cáp, kết nối tín hiệu mạnh rồi gọi cho đồng nghiệp nước ngoài Alex qua đường dẫn video.",
                        "changes": [
                            "will be",
                            "will plug in",
                            "connect",
                            "call up"
                        ],
                        "start": 43.67,
                        "end": 56.02
                    },
                    {
                        "id": "f5",
                        "role": "story",
                        "en": "Minh will join the meeting on time, stay polite, introduce the new design, and explain every detail clearly. Even at the cafe, Alex will make out every word!",
                        "vi": "Minh sẽ vào họp đúng giờ, giữ thái độ lịch sự, giới thiệu thiết kế mới và giải thích từng chi tiết rõ ràng. Dù ở quán cà phê, Alex vẫn sẽ nghe rõ từng chữ!",
                        "changes": [
                            "will join",
                            "stay",
                            "introduce",
                            "explain",
                            "will make out"
                        ],
                        "start": 56.77,
                        "end": 70.38
                    },
                    {
                        "id": "f6",
                        "role": "story",
                        "en": "Alex will give positive feedback and smart suggestions. Minh will take down clear notes, send a short summary, and promise to check back soon.",
                        "vi": "Alex sẽ đưa ra phản hồi tích cực cùng những gợi ý thông minh. Minh sẽ ghi chép rõ ràng, gửi bản tóm tắt ngắn và hứa sẽ kiểm tra lại sớm.",
                        "changes": [
                            "will give",
                            "will take down",
                            "send",
                            "promise"
                        ],
                        "start": 71.13,
                        "end": 82.28
                    },
                    {
                        "id": "f7",
                        "role": "story",
                        "en": "Before the deadline, Minh will turn in the complete file, impress his manager, and happily take on the next big task like a true professional!",
                        "vi": "Trước hạn chót, Minh sẽ nộp tệp hoàn chỉnh, gây ấn tượng với quản lý và vui vẻ đảm nhận nhiệm vụ lớn tiếp theo đúng phong thái người chuyên nghiệp!",
                        "changes": [
                            "will turn in",
                            "impress",
                            "take on"
                        ],
                        "start": 83.03,
                        "end": 94.04
                    }
                ]
            }
        ]
    },
    {
        "id": "ms_warmup_week_8",
        "attachTo": "warmup_week_8",
        "week": 8,
        "title": "Lan's Beach Trip & the Suitcase Mix-Up",
        "titleVi": "Chuyến đi biển nhận nhầm va-li của Lan",
        "subtitle": "Tổng ôn phản xạ Ngày 50–56 • 28 từ cốt lõi & 14 Phrasal Verbs",
        "level": "A2",
        "isPro": false,
        "audioReady": true,
        "audioMainStory": "./audio/ministories/w8_story.mp3",
        "audioListenAnswer": "./audio/ministories/w8_qa.mp3",
        "pauseAfterQuestionSec": 3.0,
        "targetWords": [
            {
                "term": "vacation",
                "vi": "kỳ nghỉ, chuyến du lịch",
                "ipa": "/veɪˈkeɪʃn/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "get away",
                "vi": "đi nghỉ, tạm rời công việc",
                "ipa": "/ɡet əˈweɪ/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "suitcase",
                "vi": "va-li hành lý",
                "ipa": "/ˈsuːtkeɪs/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "airport",
                "vi": "sân bay",
                "ipa": "/ˈerpɔːrt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "set off",
                "vi": "khởi hành, lên đường",
                "ipa": "/set ɔːf/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "seaside",
                "vi": "vùng ven biển, bờ biển",
                "ipa": "/ˈsiːsaɪd/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "destination",
                "vi": "điểm đến",
                "ipa": "/ˌdestɪˈneɪʃn/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "get in",
                "vi": "lên xe (ô tô, taxi)",
                "ipa": "/ɡet ɪn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "taxi",
                "vi": "xe taxi",
                "ipa": "/ˈtæksi/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "get out",
                "vi": "xuống xe (ô tô, taxi)",
                "ipa": "/ɡet aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "entrance",
                "vi": "lối vào, cổng chính",
                "ipa": "/ˈentrəns/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "lobby",
                "vi": "sảnh (khách sạn)",
                "ipa": "/ˈlɑːbi/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "receptionist",
                "vi": "nhân viên lễ tân",
                "ipa": "/rɪˈsepʃənɪst/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "drop off",
                "vi": "để xuống, thả xuống",
                "ipa": "/drɑːp ɔːf/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "zipper",
                "vi": "khóa kéo",
                "ipa": "/ˈzɪpər/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "unpack",
                "vi": "dỡ đồ ra khỏi va-li",
                "ipa": "/ˌʌnˈpæk/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "set out",
                "vi": "bày ra, sắp xếp ra",
                "ipa": "/set aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "sundress",
                "vi": "váy đi biển, váy mùa hè",
                "ipa": "/ˈsʌndres/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "swimsuit",
                "vi": "đồ bơi",
                "ipa": "/ˈswɪmsuːt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "tag",
                "vi": "thẻ tên, thẻ gắn hành lý",
                "ipa": "/tæɡ/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "handle",
                "vi": "tay cầm, quai kéo",
                "ipa": "/ˈhændl/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "go through",
                "vi": "lục tìm, kiểm tra kỹ",
                "ipa": "/ɡoʊ θruː/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "confused",
                "vi": "bối rối, ngơ ngác",
                "ipa": "/kənˈfjuːzd/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "turn out",
                "vi": "hóa ra, rốt cuộc lại là",
                "ipa": "/tɜːrn aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "boots",
                "vi": "giày bốt, giày leo núi",
                "ipa": "/buːts/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "rope",
                "vi": "dây thừng",
                "ipa": "/roʊp/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "tent",
                "vi": "cái lều (cắm trại)",
                "ipa": "/tent/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "end up",
                "vi": "rốt cuộc rơi vào tình huống",
                "ipa": "/end ʌp/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "identical",
                "vi": "giống hệt nhau",
                "ipa": "/aɪˈdentɪkl/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "ask for",
                "vi": "yêu cầu, nhờ giúp đỡ",
                "ipa": "/æsk fɔːr/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "staff",
                "vi": "nhân viên (tập thể)",
                "ipa": "/stæf/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "describe",
                "vi": "mô tả, tả lại",
                "ipa": "/dɪˈskraɪb/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "sticker",
                "vi": "miếng dán, hình dán",
                "ipa": "/ˈstɪkər/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "look into",
                "vi": "kiểm tra, xem xét kỹ",
                "ipa": "/lʊk ˈɪntuː/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "stranger",
                "vi": "người lạ",
                "ipa": "/ˈstreɪndʒər/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "point out",
                "vi": "chỉ ra, nêu rõ",
                "ipa": "/pɔɪnt aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "exchange",
                "vi": "trao đổi, đổi lại",
                "ipa": "/ɪksˈtʃeɪndʒ/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "take back",
                "vi": "lấy lại, nhận lại",
                "ipa": "/teɪk bæk/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "sort out",
                "vi": "giải quyết ổn thỏa",
                "ipa": "/sɔːrt aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "recognize",
                "vi": "nhận ra",
                "ipa": "/ˈrekəɡnaɪz/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "souvenir",
                "vi": "quà lưu niệm",
                "ipa": "/ˌsuːvəˈnɪr/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "unforgettable",
                "vi": "khó quên, đáng nhớ",
                "ipa": "/ˌʌnfərˈɡetəbl/",
                "pos": "adj",
                "type": "word"
            }
        ],
        "storySegments": [
            {
                "id": "s1",
                "role": "story",
                "en": "Every summer, Lan takes a short vacation to get away from work. She packs her bright yellow suitcase, heads to the airport, and sets off excited for her favorite seaside destination.",
                "vi": "Mỗi mùa hè, Lan đều đi nghỉ ngắn ngày để tạm rời công việc. Cô xếp chiếc va-li màu vàng tươi, ra sân bay và hào hứng khởi hành đến điểm du lịch biển yêu thích.",
                "start": 0.0,
                "end": 13.65
            },
            {
                "id": "s2",
                "role": "story",
                "en": "When she arrives, she gets in a green taxi and gets out right at the hotel entrance. In the busy lobby, the friendly receptionist welcomes her, and Lan rolls her bag into the elevator.",
                "vi": "Khi đến nơi, cô lên một chiếc taxi xanh và xuống xe ngay trước lối vào khách sạn. Tại sảnh đông đúc, lễ tân thân thiện chào đón cô và Lan kéo va-li vào thang máy.",
                "start": 14.4,
                "end": 27.77
            },
            {
                "id": "s3",
                "role": "story",
                "en": "In her room, she drops off the heavy suitcase and pulls the zipper to unpack and set out her colorful sundress, swimsuit, and sunglasses. She never notices the name tag on the handle!",
                "vi": "Về đến phòng, cô đặt chiếc va-li nặng xuống rồi kéo khóa để dỡ đồ và bày ra váy đi biển sặc sỡ, đồ bơi và kính râm. Cô chẳng hề để ý đến chiếc thẻ tên trên tay cầm!",
                "start": 28.52,
                "end": 43.38
            },
            {
                "id": "s4",
                "role": "story",
                "en": "As she goes through the bag, Lan feels shocked and totally confused. It turns out there are muddy hiking boots, a thick climbing rope, and a green mountain tent inside!",
                "vi": "Khi lục tìm trong va-li, Lan sững sờ và hoàn toàn ngơ ngác. Hóa ra bên trong toàn giày leo núi dính bùn, một cuộn dây thừng dày và cả một chiếc lều cắm trại màu xanh!",
                "start": 44.13,
                "end": 57.04
            },
            {
                "id": "s5",
                "role": "story",
                "en": "Lan laughs because she always ends up with an identical suitcase! She hurries downstairs to ask the front desk staff for help, describes her cute cat sticker, and they quickly look into which guest it belongs to.",
                "vi": "Lan bật cười vì rốt cuộc cô lúc nào cũng cầm nhầm một chiếc va-li giống hệt! Cô vội chạy xuống nhờ nhân viên lễ tân giúp, mô tả miếng dán hình mèo dễ thương của mình và họ nhanh chóng kiểm tra xem va-li thuộc về vị khách nào.",
                "start": 57.79,
                "end": 72.88
            },
            {
                "id": "s6",
                "role": "story",
                "en": "Soon, a smiling stranger walks into the lobby pulling Lan's exact bag and points out the funny mix-up. Both feel a bit embarrassed, apologize warmly, exchange bags to take back their own things, and sort everything out!",
                "vi": "Chẳng mấy chốc, một người lạ mỉm cười bước vào sảnh kéo đúng chiếc va-li của Lan và chỉ ra sự nhầm lẫn hài hước. Cả hai hơi ngại ngùng, vui vẻ xin lỗi nhau, đổi lại va-li để nhận lại đồ của mình và giải quyết mọi chuyện ổn thỏa!",
                "start": 73.63,
                "end": 92.07
            },
            {
                "id": "s7",
                "role": "story",
                "en": "Now Lan ties a bright red ribbon to recognize her suitcase easily. She feels thankful, buys seashell souvenirs for her friends, and loves every unforgettable seaside adventure!",
                "vi": "Giờ đây Lan buộc thêm dải ruy-băng đỏ tươi để nhận ra va-li thật dễ dàng. Cô cảm thấy biết ơn, mua quà lưu niệm vỏ sò cho bạn bè và yêu thích mọi chuyến phiêu lưu biển khó quên!",
                "start": 92.82,
                "end": 109.21
            }
        ],
        "qaSegments": [
            {
                "id": "qa_01",
                "role": "story",
                "en": "Every summer, Lan takes a short vacation to get away from work. She packs her bright yellow suitcase, heads to the airport, and sets off excited for her favorite seaside destination.",
                "vi": "Mỗi mùa hè, Lan đều đi nghỉ ngắn ngày để tạm rời công việc. Cô xếp chiếc va-li màu vàng tươi, ra sân bay và hào hứng khởi hành đến điểm du lịch biển yêu thích.",
                "start": 0.0,
                "end": 13.65
            },
            {
                "id": "qa_02",
                "role": "question",
                "en": "Why does Lan take a short vacation every summer?",
                "vi": "Tại sao mỗi mùa hè Lan lại có một kỳ nghỉ ngắn?",
                "pauseAfter": 3.0,
                "start": 14.4,
                "end": 17.84,
                "pauseEnd": 20.84
            },
            {
                "id": "qa_03",
                "role": "answer",
                "en": "To get away from work! She takes a short vacation to get away from work.",
                "vi": "Để tạm rời công việc! Cô ấy đi nghỉ ngắn ngày để tạm rời công việc.",
                "start": 20.84,
                "end": 25.86
            },
            {
                "id": "qa_04",
                "role": "question",
                "en": "What color is Lan's suitcase?",
                "vi": "Chiếc va-li của Lan có màu gì?",
                "pauseAfter": 3.0,
                "start": 26.61,
                "end": 28.65,
                "pauseEnd": 31.65
            },
            {
                "id": "qa_05",
                "role": "answer",
                "en": "Bright yellow! She packs her bright yellow suitcase and sets off for the seaside.",
                "vi": "Màu vàng tươi! Cô ấy xếp chiếc va-li màu vàng tươi và khởi hành ra biển.",
                "start": 31.65,
                "end": 37.32
            },
            {
                "id": "qa_06",
                "role": "story",
                "en": "When she arrives, she gets in a green taxi and gets out right at the hotel entrance. In the busy lobby, the friendly receptionist welcomes her, and Lan rolls her bag into the elevator.",
                "vi": "Khi đến nơi, cô lên một chiếc taxi xanh và xuống xe ngay trước lối vào khách sạn. Tại sảnh đông đúc, lễ tân thân thiện chào đón cô và Lan kéo va-li vào thang máy.",
                "start": 38.32,
                "end": 51.69
            },
            {
                "id": "qa_07",
                "role": "question",
                "en": "Does Lan ride a horse to the hotel entrance?",
                "vi": "Lan có cưỡi ngựa đến lối vào khách sạn không?",
                "pauseAfter": 3.0,
                "start": 52.44,
                "end": 55.23,
                "pauseEnd": 58.23
            },
            {
                "id": "qa_08",
                "role": "answer",
                "en": "Haha, no! Not a horse! She gets in a green taxi and gets out at the entrance.",
                "vi": "Haha, không! Đâu phải cưỡi ngựa! Cô ấy lên taxi xanh và xuống ngay lối vào.",
                "start": 58.23,
                "end": 64.45
            },
            {
                "id": "qa_09",
                "role": "question",
                "en": "Who welcomes Lan in the busy lobby?",
                "vi": "Ai chào đón Lan ở sảnh khách sạn đông đúc?",
                "pauseAfter": 3.0,
                "start": 65.2,
                "end": 67.85,
                "pauseEnd": 70.85
            },
            {
                "id": "qa_10",
                "role": "answer",
                "en": "The friendly receptionist! The receptionist welcomes her in the lobby.",
                "vi": "Nhân viên lễ tân thân thiện! Nhân viên lễ tân chào đón cô ở sảnh.",
                "start": 70.85,
                "end": 75.82
            },
            {
                "id": "qa_11",
                "role": "story",
                "en": "In her room, she drops off the heavy suitcase and pulls the zipper to unpack and set out her colorful sundress, swimsuit, and sunglasses. She never notices the name tag on the handle!",
                "vi": "Về đến phòng, cô đặt chiếc va-li nặng xuống rồi kéo khóa để dỡ đồ và bày ra váy đi biển sặc sỡ, đồ bơi và kính râm. Cô chẳng hề để ý đến chiếc thẻ tên trên tay cầm!",
                "start": 76.82,
                "end": 91.68
            },
            {
                "id": "qa_12",
                "role": "question",
                "en": "What does Lan expect to unpack and set out in her room?",
                "vi": "Lan mong đợi sẽ dỡ và bày ra những gì trong phòng?",
                "pauseAfter": 3.0,
                "start": 92.43,
                "end": 96.28,
                "pauseEnd": 99.28
            },
            {
                "id": "qa_13",
                "role": "answer",
                "en": "Her sundress, swimsuit, and sunglasses! She wants to set out her beach clothes.",
                "vi": "Váy đi biển, đồ bơi và kính râm! Cô muốn bày đồ đi biển của mình ra.",
                "start": 99.28,
                "end": 106.2
            },
            {
                "id": "qa_14",
                "role": "question",
                "en": "Does she notice the name tag on the handle?",
                "vi": "Cô ấy có để ý thấy thẻ tên trên tay cầm không?",
                "pauseAfter": 3.0,
                "start": 106.95,
                "end": 109.5,
                "pauseEnd": 112.5
            },
            {
                "id": "qa_15",
                "role": "answer",
                "en": "No! She never notices the name tag on the handle!",
                "vi": "Không! Cô ấy chẳng hề để ý đến chiếc thẻ tên trên tay cầm!",
                "start": 112.5,
                "end": 116.26
            },
            {
                "id": "qa_16",
                "role": "story",
                "en": "As she goes through the bag, Lan feels shocked and totally confused. It turns out there are muddy hiking boots, a thick climbing rope, and a green mountain tent inside!",
                "vi": "Khi lục tìm trong va-li, Lan sững sờ và hoàn toàn ngơ ngác. Hóa ra bên trong toàn giày leo núi dính bùn, một cuộn dây thừng dày và cả một chiếc lều cắm trại màu xanh!",
                "start": 117.26,
                "end": 130.17
            },
            {
                "id": "qa_17",
                "role": "question",
                "en": "Does Lan find her colorful sundress inside the suitcase?",
                "vi": "Lan có thấy chiếc váy đi biển rực rỡ của mình trong va-li không?",
                "pauseAfter": 3.0,
                "start": 130.92,
                "end": 134.91,
                "pauseEnd": 137.91
            },
            {
                "id": "qa_18",
                "role": "answer",
                "en": "No! It turns out there are muddy hiking boots, a climbing rope, and a tent inside!",
                "vi": "Không! Hóa ra bên trong toàn giày leo núi dính bùn, dây thừng và một chiếc lều!",
                "start": 137.91,
                "end": 144.92
            },
            {
                "id": "qa_19",
                "role": "question",
                "en": "How does Lan feel when she sees the mountain gear?",
                "vi": "Lan cảm thấy thế nào khi nhìn thấy đống đồ leo núi?",
                "pauseAfter": 3.0,
                "start": 145.67,
                "end": 148.92,
                "pauseEnd": 151.92
            },
            {
                "id": "qa_20",
                "role": "answer",
                "en": "Shocked and totally confused! She wanted to swim, not climb a mountain!",
                "vi": "Sững sờ và hoàn toàn ngơ ngác! Cô ấy muốn đi bơi chứ đâu có định leo núi!",
                "start": 151.92,
                "end": 158.24
            },
            {
                "id": "qa_21",
                "role": "story",
                "en": "Lan laughs because she always ends up with an identical suitcase! She hurries downstairs to ask the front desk staff for help, describes her cute cat sticker, and they quickly look into which guest it belongs to.",
                "vi": "Lan bật cười vì rốt cuộc cô lúc nào cũng cầm nhầm một chiếc va-li giống hệt! Cô vội chạy xuống nhờ nhân viên lễ tân giúp, mô tả miếng dán hình mèo dễ thương của mình và họ nhanh chóng kiểm tra xem va-li thuộc về vị khách nào.",
                "start": 159.24,
                "end": 174.33
            },
            {
                "id": "qa_22",
                "role": "question",
                "en": "Who does Lan ask for help downstairs?",
                "vi": "Lan chạy xuống tầng dưới nhờ ai giúp đỡ?",
                "pauseAfter": 3.0,
                "start": 175.08,
                "end": 177.73,
                "pauseEnd": 180.73
            },
            {
                "id": "qa_23",
                "role": "answer",
                "en": "The front desk staff! She hurries downstairs to ask the front desk staff for help.",
                "vi": "Nhân viên quầy lễ tân! Cô vội chạy xuống nhờ nhân viên lễ tân giúp đỡ.",
                "start": 180.73,
                "end": 186.67
            },
            {
                "id": "qa_24",
                "role": "question",
                "en": "What special sticker does Lan describe on her own bag?",
                "vi": "Lan mô tả miếng dán đặc biệt nào trên chiếc va-li của riêng mình?",
                "pauseAfter": 3.0,
                "start": 187.42,
                "end": 191.46,
                "pauseEnd": 194.46
            },
            {
                "id": "qa_25",
                "role": "answer",
                "en": "A cute cat sticker! She describes her cute cat sticker so the staff can look into it.",
                "vi": "Một miếng dán hình chú mèo dễ thương! Cô mô tả hình dán mèo để nhân viên kiểm tra.",
                "start": 194.46,
                "end": 201.38
            },
            {
                "id": "qa_26",
                "role": "story",
                "en": "Soon, a smiling stranger walks into the lobby pulling Lan's exact bag and points out the funny mix-up. Both feel a bit embarrassed, apologize warmly, exchange bags to take back their own things, and sort everything out!",
                "vi": "Chẳng mấy chốc, một người lạ mỉm cười bước vào sảnh kéo đúng chiếc va-li của Lan và chỉ ra sự nhầm lẫn hài hước. Cả hai hơi ngại ngùng, vui vẻ xin lỗi nhau, đổi lại va-li để nhận lại đồ của mình và giải quyết mọi chuyện ổn thỏa!",
                "start": 202.38,
                "end": 220.82
            },
            {
                "id": "qa_27",
                "role": "question",
                "en": "Is the stranger angry when walking into the lobby?",
                "vi": "Người lạ có tức giận khi bước vào sảnh không?",
                "pauseAfter": 3.0,
                "start": 221.57,
                "end": 224.77,
                "pauseEnd": 227.77
            },
            {
                "id": "qa_28",
                "role": "answer",
                "en": "No! The smiling stranger points out the funny mix-up and they both apologize warmly.",
                "vi": "Không! Người lạ mỉm cười chỉ ra sự nhầm lẫn buồn cười và cả hai vui vẻ xin lỗi nhau.",
                "start": 227.77,
                "end": 234.13
            },
            {
                "id": "qa_29",
                "role": "question",
                "en": "Do they exchange bags and sort everything out?",
                "vi": "Họ có đổi lại va-li và giải quyết mọi chuyện ổn thỏa không?",
                "pauseAfter": 3.0,
                "start": 234.88,
                "end": 238.04,
                "pauseEnd": 241.04
            },
            {
                "id": "qa_30",
                "role": "answer",
                "en": "Yes! They exchange bags to take back their own things and sort everything out!",
                "vi": "Đúng rồi! Họ đổi lại va-li để nhận lại đồ của mình và giải quyết mọi chuyện ổn thỏa!",
                "start": 241.04,
                "end": 246.33
            },
            {
                "id": "qa_31",
                "role": "story",
                "en": "Now Lan ties a bright red ribbon to recognize her suitcase easily. She feels thankful, buys seashell souvenirs for her friends, and loves every unforgettable seaside adventure!",
                "vi": "Giờ đây Lan buộc thêm dải ruy-băng đỏ tươi để nhận ra va-li thật dễ dàng. Cô cảm thấy biết ơn, mua quà lưu niệm vỏ sò cho bạn bè và yêu thích mọi chuyến phiêu lưu biển khó quên!",
                "start": 247.33,
                "end": 263.72
            },
            {
                "id": "qa_32",
                "role": "question",
                "en": "What does Lan tie on her suitcase now to recognize it easily?",
                "vi": "Bây giờ Lan buộc gì lên va-li để dễ nhận ra hơn?",
                "pauseAfter": 3.0,
                "start": 264.47,
                "end": 268.51,
                "pauseEnd": 271.51
            },
            {
                "id": "qa_33",
                "role": "answer",
                "en": "A bright red ribbon! She ties a bright red ribbon and loves every unforgettable adventure! Great work!",
                "vi": "Một dải ruy-băng đỏ tươi! Cô buộc dải ruy-băng đỏ và yêu thích mọi chuyến phiêu lưu khó quên! Làm tốt lắm!",
                "start": 271.51,
                "end": 281.08
            }
        ],
        "storyDurationSec": 112.22,
        "qaDurationSec": 284.1,
        "povs": [
            {
                "key": "present",
                "label": "Hiện tại",
                "badge": "Thói quen",
                "timeMarker": "Every summer",
                "grammarNote": "Hiện tại đơn • Động từ thêm -s/-es với ngôi She/Lan",
                "useDefaultStory": true
            },
            {
                "key": "past",
                "label": "Quá khứ",
                "badge": "Mùa hè trước",
                "timeMarker": "Last summer",
                "grammarNote": "Quá khứ đơn • Động từ chia V2/V-ed (took, set, got, went, felt, bought...)",
                "audioReady": true,
                "audio": "./audio/ministories/w8_pov_past.mp3",
                "durationSec": 107.81,
                "segments": [
                    {
                        "id": "p1",
                        "role": "story",
                        "en": "Last summer, Lan took a short vacation to get away from work. She packed her bright yellow suitcase, headed to the airport, and set off excited for her favorite seaside destination.",
                        "vi": "Mùa hè trước, Lan đã có kỳ nghỉ ngắn để tạm rời công việc. Cô xếp chiếc va-li vàng tươi, ra sân bay và hào hứng khởi hành đến điểm du lịch biển yêu thích.",
                        "changes": [
                            "Last summer",
                            "took",
                            "packed",
                            "headed",
                            "set off"
                        ],
                        "start": 0.0,
                        "end": 13.0
                    },
                    {
                        "id": "p2",
                        "role": "story",
                        "en": "When she arrived, she got in a green taxi and got out right at the hotel entrance. In the busy lobby, the friendly receptionist welcomed her, and Lan rolled her bag into the elevator.",
                        "vi": "Khi đến nơi, cô đã lên taxi xanh và xuống xe ngay trước lối vào khách sạn. Tại sảnh đông đúc, lễ tân thân thiện chào đón cô và Lan kéo va-li vào thang máy.",
                        "changes": [
                            "arrived",
                            "got in",
                            "got out",
                            "welcomed",
                            "rolled"
                        ],
                        "start": 13.75,
                        "end": 27.03
                    },
                    {
                        "id": "p3",
                        "role": "story",
                        "en": "In her room, she dropped off the heavy suitcase and pulled the zipper to unpack and set out her colorful sundress, swimsuit, and sunglasses. She didn't notice the name tag on the handle!",
                        "vi": "Trong phòng, cô đã đặt chiếc va-li nặng xuống và kéo khóa để dỡ đồ bày ra váy đi biển, đồ bơi và kính râm. Cô không hề để ý thẻ tên trên tay cầm!",
                        "changes": [
                            "dropped off",
                            "pulled",
                            "didn't notice"
                        ],
                        "start": 27.78,
                        "end": 41.76
                    },
                    {
                        "id": "p4",
                        "role": "story",
                        "en": "As she went through the bag, Lan felt shocked and totally confused. It turned out there were muddy hiking boots, a thick climbing rope, and a green mountain tent inside!",
                        "vi": "Khi lục tìm trong va-li, Lan đã sững sờ và hoàn toàn ngơ ngác. Hóa ra bên trong toàn giày leo núi dính bùn, cuộn dây thừng dày và chiếc lều màu xanh!",
                        "changes": [
                            "went through",
                            "felt",
                            "turned out",
                            "were"
                        ],
                        "start": 42.51,
                        "end": 55.19
                    },
                    {
                        "id": "p5",
                        "role": "story",
                        "en": "Lan laughed because she ended up with an identical suitcase! She hurried downstairs to ask the front desk staff for help, described her cute cat sticker, and they quickly looked into which guest it belonged to.",
                        "vi": "Lan đã bật cười vì rốt cuộc lại cầm nhầm chiếc va-li giống hệt! Cô vội chạy xuống nhờ lễ tân giúp, mô tả miếng dán hình mèo và họ nhanh chóng kiểm tra xem va-li của vị khách nào.",
                        "changes": [
                            "laughed",
                            "ended up",
                            "hurried",
                            "described",
                            "looked into",
                            "belonged"
                        ],
                        "start": 55.94,
                        "end": 70.99
                    },
                    {
                        "id": "p6",
                        "role": "story",
                        "en": "Soon, a smiling stranger walked into the lobby pulling Lan's exact bag and pointed out the funny mix-up. Both felt a bit embarrassed, apologized warmly, exchanged bags to take back their own things, and sorted everything out!",
                        "vi": "Chẳng mấy chốc, một người lạ mỉm cười bước vào sảnh kéo đúng va-li của Lan và chỉ ra sự nhầm lẫn buồn cười. Cả hai hơi ngại, vui vẻ xin lỗi, đổi lại va-li lấy đồ của mình và giải quyết ổn thỏa!",
                        "changes": [
                            "walked",
                            "pointed out",
                            "felt",
                            "apologized",
                            "exchanged",
                            "sorted"
                        ],
                        "start": 71.74,
                        "end": 89.67
                    },
                    {
                        "id": "p7",
                        "role": "story",
                        "en": "Then Lan tied a bright red ribbon to recognize her suitcase easily. She felt thankful, bought seashell souvenirs for her friends, and loved that unforgettable seaside adventure!",
                        "vi": "Sau đó Lan đã buộc dải ruy-băng đỏ tươi để dễ nhận ra va-li. Cô cảm thấy biết ơn, mua quà lưu niệm vỏ sò cho bạn bè và rất thích chuyến phiêu lưu biển khó quên đó!",
                        "changes": [
                            "Then",
                            "tied",
                            "felt",
                            "bought",
                            "loved"
                        ],
                        "start": 90.42,
                        "end": 104.82
                    }
                ]
            },
            {
                "key": "future",
                "label": "Tương lai",
                "badge": "Mùa hè tới",
                "timeMarker": "Next summer",
                "grammarNote": "Tương lai đơn • will + động từ nguyên mẫu",
                "audioReady": true,
                "audio": "./audio/ministories/w8_pov_future.mp3",
                "durationSec": 114.96,
                "segments": [
                    {
                        "id": "f1",
                        "role": "story",
                        "en": "Next summer, Lan will take a short vacation to get away from work. She will pack her bright yellow suitcase, head to the airport, and set off excited for her favorite seaside destination.",
                        "vi": "Mùa hè tới, Lan sẽ đi nghỉ ngắn ngày để tạm rời công việc. Cô sẽ xếp chiếc va-li vàng tươi, ra sân bay và hào hứng khởi hành đến điểm du lịch biển yêu thích.",
                        "changes": [
                            "Next summer",
                            "will take",
                            "will pack",
                            "head",
                            "set off"
                        ],
                        "start": 0.0,
                        "end": 13.05
                    },
                    {
                        "id": "f2",
                        "role": "story",
                        "en": "When she arrives, she will get in a green taxi and get out right at the hotel entrance. In the busy lobby, the friendly receptionist will welcome her, and Lan will roll her bag into the elevator.",
                        "vi": "Khi đến nơi, cô sẽ lên taxi xanh và xuống ngay trước lối vào khách sạn. Tại sảnh đông đúc, lễ tân thân thiện sẽ chào đón cô và Lan sẽ kéo va-li vào thang máy.",
                        "changes": [
                            "will get in",
                            "get out",
                            "will welcome",
                            "will roll"
                        ],
                        "start": 13.8,
                        "end": 27.73
                    },
                    {
                        "id": "f3",
                        "role": "story",
                        "en": "In her room, she will drop off the heavy suitcase and pull the zipper to unpack and set out her colorful sundress, swimsuit, and sunglasses. She won't notice the name tag on the handle!",
                        "vi": "Trong phòng, cô sẽ đặt chiếc va-li nặng xuống và kéo khóa để dỡ đồ bày ra váy đi biển, đồ bơi và kính râm. Cô sẽ chẳng để ý chiếc thẻ tên trên tay cầm đâu!",
                        "changes": [
                            "will drop off",
                            "pull",
                            "won't notice"
                        ],
                        "start": 28.48,
                        "end": 42.41
                    },
                    {
                        "id": "f4",
                        "role": "story",
                        "en": "As she goes through the bag, Lan will feel shocked and totally confused. It will turn out there are muddy hiking boots, a thick climbing rope, and a green mountain tent inside!",
                        "vi": "Khi lục tìm trong va-li, Lan sẽ sững sờ và hoàn toàn ngơ ngác. Hóa ra bên trong toàn giày leo núi dính bùn, cuộn dây thừng dày và chiếc lều cắm trại màu xanh!",
                        "changes": [
                            "will feel",
                            "will turn out"
                        ],
                        "start": 43.16,
                        "end": 58.16
                    },
                    {
                        "id": "f5",
                        "role": "story",
                        "en": "Lan will laugh because she will end up with an identical suitcase again! She will hurry downstairs to ask the front desk staff for help, describe her cute cat sticker, and they will quickly look into which guest it belongs to.",
                        "vi": "Lan sẽ bật cười vì lại cầm nhầm một chiếc va-li giống hệt nữa! Cô sẽ vội chạy xuống nhờ lễ tân giúp, mô tả miếng dán hình mèo và họ sẽ nhanh chóng kiểm tra xem của vị khách nào.",
                        "changes": [
                            "will laugh",
                            "will end up",
                            "will hurry",
                            "describe",
                            "will quickly look into"
                        ],
                        "start": 58.91,
                        "end": 75.35
                    },
                    {
                        "id": "f6",
                        "role": "story",
                        "en": "Soon, a smiling stranger will walk into the lobby pulling Lan's exact bag and point out the funny mix-up. Both will feel a bit embarrassed, apologize warmly, exchange bags to take back their own things, and sort everything out!",
                        "vi": "Chẳng mấy chốc, một người lạ mỉm cười sẽ bước vào sảnh kéo đúng va-li của Lan và chỉ ra sự nhầm lẫn buồn cười. Cả hai sẽ hơi ngại, vui vẻ xin lỗi, đổi lại va-li lấy đồ của mình và giải quyết ổn thỏa!",
                        "changes": [
                            "will walk",
                            "point out",
                            "will feel",
                            "apologize",
                            "exchange",
                            "sort"
                        ],
                        "start": 76.1,
                        "end": 94.82
                    },
                    {
                        "id": "f7",
                        "role": "story",
                        "en": "After that, Lan will tie a bright red ribbon to recognize her suitcase easily. She will feel thankful, buy seashell souvenirs for her friends, and love her unforgettable seaside adventure!",
                        "vi": "Sau đó, Lan sẽ buộc một dải ruy-băng đỏ tươi để dễ nhận ra va-li. Cô sẽ cảm thấy biết ơn, mua quà lưu niệm vỏ sò cho bạn bè và yêu thích chuyến phiêu lưu biển khó quên của mình!",
                        "changes": [
                            "After that",
                            "will tie",
                            "will feel",
                            "buy",
                            "love"
                        ],
                        "start": 95.57,
                        "end": 111.96
                    }
                ]
            }
        ]
    },
    {
        "id": "ms_warmup_week_9",
        "attachTo": "warmup_week_9",
        "week": 9,
        "title": "The Hotpot Disaster & Pizza Rescue",
        "titleVi": "Thảm họa tiệc lẩu & Cú cứu nguy gọi Pizza",
        "subtitle": "Tổng ôn phản xạ Ngày 57–63 • 28 từ cốt lõi & 14 Phrasal Verbs",
        "level": "A2",
        "isPro": false,
        "audioReady": true,
        "audioMainStory": "./audio/ministories/w9_story.mp3",
        "audioListenAnswer": "./audio/ministories/w9_qa.mp3",
        "pauseAfterQuestionSec": 3.0,
        "targetWords": [
            {
                "term": "invite",
                "vi": "mời",
                "ipa": "/ɪnˈvaɪt/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "come over",
                "vi": "ghé sang nhà chơi",
                "ipa": "/kʌm ˈoʊvər/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "apartment",
                "vi": "căn hộ",
                "ipa": "/əˈpɑːrtmənt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "hotpot",
                "vi": "món lẩu, nồi lẩu",
                "ipa": "/ˈhɑːtpɑːt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "doorbell",
                "vi": "chuông cửa",
                "ipa": "/ˈdɔːrbel/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "let in",
                "vi": "mở cửa cho vào",
                "ipa": "/let ɪn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "pick out",
                "vi": "chọn ra, lựa đồ",
                "ipa": "/pɪk aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "ingredient",
                "vi": "nguyên liệu nấu ăn",
                "ipa": "/ɪnˈɡriːdiənt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "fill up",
                "vi": "chất đầy, làm đầy",
                "ipa": "/fɪl ʌp/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "shrimp",
                "vi": "con tôm",
                "ipa": "/ʃrɪmp/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "mushroom",
                "vi": "nấm",
                "ipa": "/ˈmʌʃruːm/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "garlic",
                "vi": "tỏi",
                "ipa": "/ˈɡɑːrlɪk/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "apron",
                "vi": "chiếc tạp dề",
                "ipa": "/ˈeɪprən/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "join in",
                "vi": "tham gia cùng",
                "ipa": "/dʒɔɪn ɪn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "help out",
                "vi": "phụ giúp, hỗ trợ",
                "ipa": "/help aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "chop",
                "vi": "thái nhỏ, băm nhỏ",
                "ipa": "/tʃɑːp/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "peel",
                "vi": "gọt vỏ, bóc vỏ",
                "ipa": "/piːl/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "slice",
                "vi": "cắt lát, thái lát",
                "ipa": "/slaɪs/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "put together",
                "vi": "chuẩn bị chung, kết hợp lại",
                "ipa": "/pʊt təˈɡeðər/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "broth",
                "vi": "nước dùng, nước lẩu",
                "ipa": "/brɔːθ/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "warm up",
                "vi": "đun nóng, hâm nóng",
                "ipa": "/wɔːrm ʌp/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "pot",
                "vi": "cái nồi",
                "ipa": "/pɑːt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "turn up",
                "vi": "vặn lớn lên, tăng nhiệt",
                "ipa": "/tɜːrn ʌp/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "stove",
                "vi": "bếp nấu (bếp điện, bếp ga)",
                "ipa": "/stoʊv/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "steam",
                "vi": "hơi nước nóng",
                "ipa": "/stiːm/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "turn down",
                "vi": "vặn nhỏ xuống, giảm nhiệt",
                "ipa": "/tɜːrn daʊn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "taste",
                "vi": "nếm thử; có vị",
                "ipa": "/teɪst/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "jar",
                "vi": "cái lọ, cái hũ",
                "ipa": "/dʒɑːr/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "spill",
                "vi": "làm đổ, làm tràn ra",
                "ipa": "/spɪl/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "disaster",
                "vi": "thảm họa, sự cố tệ hại",
                "ipa": "/dɪˈzæstər/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "starving",
                "vi": "đói meo, đói cồn cào",
                "ipa": "/ˈstɑːrvɪŋ/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "rescue",
                "vi": "giải cứu, cứu nguy",
                "ipa": "/ˈreskjuː/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "delivery",
                "vi": "dịch vụ giao hàng",
                "ipa": "/dɪˈlɪvəri/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "give off",
                "vi": "tỏa ra (mùi hương, nhiệt)",
                "ipa": "/ɡɪv ɔːf/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "candle",
                "vi": "cây nến",
                "ipa": "/ˈkændl/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "blow out",
                "vi": "thổi tắt (nến)",
                "ipa": "/bloʊ aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "cushion",
                "vi": "đệm ngồi, gối tựa",
                "ipa": "/ˈkʊʃn/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "chopsticks",
                "vi": "đôi đũa",
                "ipa": "/ˈtʃɑːpstɪks/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "giggle",
                "vi": "cười khúc khích",
                "ipa": "/ˈɡɪɡl/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "get along",
                "vi": "hòa thuận, ăn ý",
                "ipa": "/ɡet əˈlɔːŋ/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "bond",
                "vi": "sự gắn kết, tình bạn gắn bó",
                "ipa": "/bɑːnd/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "take part in",
                "vi": "tham gia vào",
                "ipa": "/teɪk pɑːrt ɪn/",
                "pos": "phr.v",
                "type": "pv"
            }
        ],
        "storySegments": [
            {
                "id": "s1",
                "role": "story",
                "en": "Every month, Linh invites Minh, Lan, and Nam to come over to her cozy apartment for hotpot. When the doorbell rings, the cheerful host opens the door to let everyone in.",
                "vi": "Mỗi tháng, Linh mời Minh, Lan và Nam ghé sang căn hộ ấm cúng của mình ăn lẩu. Khi chuông cửa reo, cô chủ nhà vui vẻ mở cửa đón mọi người vào.",
                "start": 0.0,
                "end": 12.86
            },
            {
                "id": "s2",
                "role": "story",
                "en": "First, they pick out fresh ingredients at the market and fill up their basket with beef, shrimp, tofu, mushrooms, noodles, garlic, and green cabbage.",
                "vi": "Đầu tiên, họ chọn nguyên liệu tươi ở chợ và chất đầy giỏ nào thịt bò, tôm, đậu phụ, nấm, mì, tỏi và cải thảo xanh.",
                "start": 13.61,
                "end": 25.96
            },
            {
                "id": "s3",
                "role": "story",
                "en": "Back in the kitchen, Nam ties on his blue apron while everyone joins in to help out. Minh chops garlic and onions, Lan peels shrimp, and Linh slices mushrooms neatly on big plates.",
                "vi": "Về đến bếp, Nam thắt chiếc tạp dề xanh trong lúc mọi người cùng xúm vào phụ giúp. Minh băm tỏi hành, Lan bóc vỏ tôm còn Linh thái nấm gọn gàng lên những chiếc đĩa lớn.",
                "start": 26.71,
                "end": 41.34
            },
            {
                "id": "s4",
                "role": "story",
                "en": "They put together a rich broth with tasty spices and dipping sauce. Nam tries to warm up the big silver pot and turns up the stove, but there is no steam because Minh always forgets to flip the power switch!",
                "vi": "Họ cùng pha một nồi nước dùng đậm đà với gia vị thơm ngon và nước chấm. Nam cố đun nóng chiếc nồi bạc to rồi vặn bếp lớn lên, nhưng chẳng thấy chút hơi nóng nào vì Minh lúc nào cũng quên bật công tắc nguồn!",
                "start": 42.09,
                "end": 60.25
            },
            {
                "id": "s5",
                "role": "story",
                "en": "Right when they finally turn down the heat to taste the soup, Lan accidentally drops the whole salt jar! Salt spills everywhere, the broth turns super salty, and their hotpot becomes a hilarious disaster!",
                "vi": "Ngay khi họ cuối cùng cũng hạ nhỏ lửa để nếm thử nước lẩu, Lan lại lỡ tay đánh rơi cả lọ muối! Muối đổ tung tóe khắp nơi, nước dùng mặn chát và nồi lẩu biến thành một thảm họa cười ra nước mắt!",
                "start": 61.0,
                "end": 78.55
            },
            {
                "id": "s6",
                "role": "story",
                "en": "Everyone is starving, so Nam rescues the night by ordering crispy cheese pizza delivery. When the hot boxes arrive, they give off an amazing garlic smell, and Linh lights a scented candle while Lan makes a wish and blows it out!",
                "vi": "Ai nấy đều đói meo, nên Nam cứu nguy buổi tối bằng cách đặt giao pizza phô mai giòn rụm. Khi hai hộp bánh nóng tới nơi, chúng tỏa mùi tỏi thơm lừng, còn Linh thắp nến thơm để Lan ước một điều rồi thổi tắt!",
                "start": 79.3,
                "end": 97.5
            },
            {
                "id": "s7",
                "role": "story",
                "en": "They sit in a circle on soft cushions on the floor without chopsticks, giggle and tease Minh, toast their drinks, and get along so well that their friendship bond grows stronger every time they take part in these funny nights!",
                "vi": "Họ ngồi thành vòng tròn trên đệm êm dưới sàn chẳng cần dùng đũa, cười khúc khích trêu Minh, nâng ly chúc mừng và hòa hợp đến mức tình bạn thêm gắn bó sau mỗi buổi tối vui nhộn thế này!",
                "start": 98.25,
                "end": 115.25
            }
        ],
        "qaSegments": [
            {
                "id": "qa_01",
                "role": "story",
                "en": "Every month, Linh invites Minh, Lan, and Nam to come over to her cozy apartment for hotpot. When the doorbell rings, the cheerful host opens the door to let everyone in.",
                "vi": "Mỗi tháng, Linh mời Minh, Lan và Nam ghé sang căn hộ ấm cúng của mình ăn lẩu. Khi chuông cửa reo, cô chủ nhà vui vẻ mở cửa đón mọi người vào.",
                "start": 0.0,
                "end": 12.86
            },
            {
                "id": "qa_02",
                "role": "question",
                "en": "Who invites her friends to come over for hotpot every month?",
                "vi": "Ai mời bạn bè ghé sang nhà ăn lẩu mỗi tháng?",
                "pauseAfter": 3.0,
                "start": 13.61,
                "end": 17.51,
                "pauseEnd": 20.51
            },
            {
                "id": "qa_03",
                "role": "answer",
                "en": "Linh! Linh invites Minh, Lan, and Nam to come over to her apartment.",
                "vi": "Linh! Linh mời Minh, Lan và Nam ghé sang căn hộ của mình.",
                "start": 20.51,
                "end": 27.01
            },
            {
                "id": "qa_04",
                "role": "question",
                "en": "What does the cheerful host do when the doorbell rings?",
                "vi": "Cô chủ nhà vui vẻ làm gì khi chuông cửa reo?",
                "pauseAfter": 3.0,
                "start": 27.76,
                "end": 31.61,
                "pauseEnd": 34.61
            },
            {
                "id": "qa_05",
                "role": "answer",
                "en": "She opens the door to let everyone in!",
                "vi": "Cô ấy mở cửa đón mọi người vào!",
                "start": 34.61,
                "end": 37.54
            },
            {
                "id": "qa_06",
                "role": "story",
                "en": "First, they pick out fresh ingredients at the market and fill up their basket with beef, shrimp, tofu, mushrooms, noodles, garlic, and green cabbage.",
                "vi": "Đầu tiên, họ chọn nguyên liệu tươi ở chợ và chất đầy giỏ nào thịt bò, tôm, đậu phụ, nấm, mì, tỏi và cải thảo xanh.",
                "start": 38.54,
                "end": 50.89
            },
            {
                "id": "qa_07",
                "role": "question",
                "en": "Where do they pick out fresh ingredients?",
                "vi": "Họ chọn mua nguyên liệu tươi ở đâu?",
                "pauseAfter": 3.0,
                "start": 51.64,
                "end": 54.15,
                "pauseEnd": 57.15
            },
            {
                "id": "qa_08",
                "role": "answer",
                "en": "At the market! They pick out fresh ingredients at the market.",
                "vi": "Ở ngoài chợ! Họ chọn nguyên liệu tươi ở chợ.",
                "start": 57.15,
                "end": 61.47
            },
            {
                "id": "qa_09",
                "role": "question",
                "en": "Do they fill up their basket with shoes and books?",
                "vi": "Họ có chất đầy giỏ toàn giày và sách không?",
                "pauseAfter": 3.0,
                "start": 62.22,
                "end": 65.42,
                "pauseEnd": 68.42
            },
            {
                "id": "qa_10",
                "role": "answer",
                "en": "Haha, no! They fill up their basket with beef, shrimp, tofu, mushrooms, and cabbage!",
                "vi": "Haha, không! Họ chất đầy giỏ thịt bò, tôm, đậu phụ, nấm và cải thảo!",
                "start": 68.42,
                "end": 76.41
            },
            {
                "id": "qa_11",
                "role": "story",
                "en": "Back in the kitchen, Nam ties on his blue apron while everyone joins in to help out. Minh chops garlic and onions, Lan peels shrimp, and Linh slices mushrooms neatly on big plates.",
                "vi": "Về đến bếp, Nam thắt chiếc tạp dề xanh trong lúc mọi người cùng xúm vào phụ giúp. Minh băm tỏi hành, Lan bóc vỏ tôm còn Linh thái nấm gọn gàng lên những chiếc đĩa lớn.",
                "start": 77.41,
                "end": 92.04
            },
            {
                "id": "qa_12",
                "role": "question",
                "en": "Does everyone sit on the sofa and watch Nam cook alone?",
                "vi": "Mọi người có ngồi trên sô-pha xem một mình Nam nấu ăn không?",
                "pauseAfter": 3.0,
                "start": 92.79,
                "end": 96.88,
                "pauseEnd": 99.88
            },
            {
                "id": "qa_13",
                "role": "answer",
                "en": "No! Everyone joins in to help out in the kitchen!",
                "vi": "Không! Mọi người đều cùng tham gia phụ giúp trong bếp!",
                "start": 99.88,
                "end": 103.69
            },
            {
                "id": "qa_14",
                "role": "question",
                "en": "Who chops garlic and onions while Lan peels shrimp?",
                "vi": "Ai băm tỏi hành trong lúc Lan bóc vỏ tôm?",
                "pauseAfter": 3.0,
                "start": 104.44,
                "end": 108.57,
                "pauseEnd": 111.57
            },
            {
                "id": "qa_15",
                "role": "answer",
                "en": "Minh! Minh chops garlic and onions, and Linh slices mushrooms neatly.",
                "vi": "Minh! Minh băm tỏi hành, còn Linh thái nấm gọn gàng.",
                "start": 111.57,
                "end": 118.26
            },
            {
                "id": "qa_16",
                "role": "story",
                "en": "They put together a rich broth with tasty spices and dipping sauce. Nam tries to warm up the big silver pot and turns up the stove, but there is no steam because Minh always forgets to flip the power switch!",
                "vi": "Họ cùng pha một nồi nước dùng đậm đà với gia vị thơm ngon và nước chấm. Nam cố đun nóng chiếc nồi bạc to rồi vặn bếp lớn lên, nhưng chẳng thấy chút hơi nóng nào vì Minh lúc nào cũng quên bật công tắc nguồn!",
                "start": 119.26,
                "end": 137.42
            },
            {
                "id": "qa_17",
                "role": "question",
                "en": "Why is there no steam rising from the big silver pot?",
                "vi": "Tại sao không có chút hơi nóng nào bốc lên từ chiếc nồi bạc to?",
                "pauseAfter": 3.0,
                "start": 138.17,
                "end": 142.3,
                "pauseEnd": 145.3
            },
            {
                "id": "qa_18",
                "role": "answer",
                "en": "Because Minh always forgets to flip the power switch on the stove!",
                "vi": "Vì Minh lúc nào cũng quên bật công tắc nguồn của bếp!",
                "start": 145.3,
                "end": 149.67
            },
            {
                "id": "qa_19",
                "role": "question",
                "en": "Does Nam try to warm up the pot and turn up the stove?",
                "vi": "Nam có cố đun nóng nồi và vặn bếp lớn lên không?",
                "pauseAfter": 3.0,
                "start": 150.42,
                "end": 154.46,
                "pauseEnd": 157.46
            },
            {
                "id": "qa_20",
                "role": "answer",
                "en": "Yes! He turns up the stove, but the power switch is off!",
                "vi": "Có! Anh vặn bếp lớn lên, nhưng công tắc nguồn vẫn đang tắt!",
                "start": 157.46,
                "end": 161.96
            },
            {
                "id": "qa_21",
                "role": "story",
                "en": "Right when they finally turn down the heat to taste the soup, Lan accidentally drops the whole salt jar! Salt spills everywhere, the broth turns super salty, and their hotpot becomes a hilarious disaster!",
                "vi": "Ngay khi họ cuối cùng cũng hạ nhỏ lửa để nếm thử nước lẩu, Lan lại lỡ tay đánh rơi cả lọ muối! Muối đổ tung tóe khắp nơi, nước dùng mặn chát và nồi lẩu biến thành một thảm họa cười ra nước mắt!",
                "start": 162.96,
                "end": 180.51
            },
            {
                "id": "qa_22",
                "role": "question",
                "en": "What does Lan accidentally drop into the hotpot?",
                "vi": "Lan vô tình đánh rơi thứ gì vào nồi lẩu?",
                "pauseAfter": 3.0,
                "start": 181.26,
                "end": 184.56,
                "pauseEnd": 187.56
            },
            {
                "id": "qa_23",
                "role": "answer",
                "en": "The whole salt jar! Salt spills everywhere and the broth turns super salty!",
                "vi": "Cả lọ muối! Muối đổ tung tóe khắp nơi và nước dùng mặn chát!",
                "start": 187.56,
                "end": 194.2
            },
            {
                "id": "qa_24",
                "role": "question",
                "en": "Does the hotpot taste sweet like chocolate cake?",
                "vi": "Nồi lẩu có ngọt như bánh sô-cô-la không?",
                "pauseAfter": 3.0,
                "start": 194.95,
                "end": 198.15,
                "pauseEnd": 201.15
            },
            {
                "id": "qa_25",
                "role": "answer",
                "en": "Haha, no! It turns super salty and becomes a hilarious disaster!",
                "vi": "Haha, không! Nó mặn chát và trở thành một thảm họa cười ra nước mắt!",
                "start": 201.15,
                "end": 207.65
            },
            {
                "id": "qa_26",
                "role": "story",
                "en": "Everyone is starving, so Nam rescues the night by ordering crispy cheese pizza delivery. When the hot boxes arrive, they give off an amazing garlic smell, and Linh lights a scented candle while Lan makes a wish and blows it out!",
                "vi": "Ai nấy đều đói meo, nên Nam cứu nguy buổi tối bằng cách đặt giao pizza phô mai giòn rụm. Khi hai hộp bánh nóng tới nơi, chúng tỏa mùi tỏi thơm lừng, còn Linh thắp nến thơm để Lan ước một điều rồi thổi tắt!",
                "start": 208.65,
                "end": 226.85
            },
            {
                "id": "qa_27",
                "role": "question",
                "en": "How does Nam rescue the night when everyone is starving?",
                "vi": "Nam cứu nguy buổi tối bằng cách nào khi ai cũng đói meo?",
                "pauseAfter": 3.0,
                "start": 227.6,
                "end": 231.18,
                "pauseEnd": 234.18
            },
            {
                "id": "qa_28",
                "role": "answer",
                "en": "By ordering crispy cheese pizza delivery! The hot boxes give off an amazing garlic smell!",
                "vi": "Bằng cách đặt giao pizza phô mai giòn rụm! Những hộp bánh nóng tỏa mùi tỏi thơm lừng!",
                "start": 234.18,
                "end": 242.12
            },
            {
                "id": "qa_29",
                "role": "question",
                "en": "What does Lan do after Linh lights a scented candle?",
                "vi": "Lan làm gì sau khi Linh thắp một cây nến thơm?",
                "pauseAfter": 3.0,
                "start": 242.87,
                "end": 246.82,
                "pauseEnd": 249.82
            },
            {
                "id": "qa_30",
                "role": "answer",
                "en": "She makes a wish and blows it out!",
                "vi": "Cô ấy ước một điều rồi thổi tắt ngọn nến!",
                "start": 249.82,
                "end": 252.28
            },
            {
                "id": "qa_31",
                "role": "story",
                "en": "They sit in a circle on soft cushions on the floor without chopsticks, giggle and tease Minh, toast their drinks, and get along so well that their friendship bond grows stronger every time they take part in these funny nights!",
                "vi": "Họ ngồi thành vòng tròn trên đệm êm dưới sàn chẳng cần dùng đũa, cười khúc khích trêu Minh, nâng ly chúc mừng và hòa hợp đến mức tình bạn thêm gắn bó sau mỗi buổi tối vui nhộn thế này!",
                "start": 253.28,
                "end": 270.28
            },
            {
                "id": "qa_32",
                "role": "question",
                "en": "Do the four friends get along well even after the cooking disaster?",
                "vi": "Bốn người bạn có hòa thuận với nhau ngay cả sau thảm họa nấu nướng không?",
                "pauseAfter": 3.0,
                "start": 271.03,
                "end": 275.72,
                "pauseEnd": 278.72
            },
            {
                "id": "qa_33",
                "role": "answer",
                "en": "Yes! They giggle, toast their drinks, and their friendship bond grows stronger every time! Amazing job!",
                "vi": "Có! Họ cười khúc khích, nâng ly chúc mừng và tình bạn ngày càng gắn bó hơn! Tuyệt vời lắm!",
                "start": 278.72,
                "end": 288.8
            }
        ],
        "storyDurationSec": 118.26,
        "qaDurationSec": 291.81,
        "povs": [
            {
                "key": "present",
                "label": "Hiện tại",
                "badge": "Thói quen",
                "timeMarker": "Every month",
                "grammarNote": "Hiện tại đơn • Động từ thêm -s/-es với ngôi số ít (Linh, Nam, Minh, Lan)",
                "useDefaultStory": true
            },
            {
                "key": "past",
                "label": "Quá khứ",
                "badge": "Tối thứ Bảy trước",
                "timeMarker": "Last Saturday night",
                "grammarNote": "Quá khứ đơn • Động từ chia V2/V-ed (rang, forgot, became, gave, lit, blew, sat, grew...)",
                "audioReady": true,
                "audio": "./audio/ministories/w9_pov_past.mp3",
                "durationSec": 116.96,
                "segments": [
                    {
                        "id": "p1",
                        "role": "story",
                        "en": "Last Saturday night, Linh invited Minh, Lan, and Nam to come over to her cozy apartment for hotpot. When the doorbell rang, the cheerful host opened the door to let everyone in.",
                        "vi": "Tối thứ Bảy trước, Linh đã mời Minh, Lan và Nam ghé căn hộ ấm cúng của mình ăn lẩu. Khi chuông cửa reo, cô chủ nhà vui vẻ mở cửa đón mọi người vào.",
                        "changes": [
                            "Last Saturday night",
                            "invited",
                            "rang",
                            "opened"
                        ],
                        "start": 0.0,
                        "end": 14.16
                    },
                    {
                        "id": "p2",
                        "role": "story",
                        "en": "First, they picked out fresh ingredients at the market and filled up their basket with beef, shrimp, tofu, mushrooms, noodles, garlic, and green cabbage.",
                        "vi": "Đầu tiên, họ đã chọn nguyên liệu tươi ở chợ và chất đầy giỏ thịt bò, tôm, đậu phụ, nấm, mì, tỏi và cải thảo xanh.",
                        "changes": [
                            "picked out",
                            "filled up"
                        ],
                        "start": 14.91,
                        "end": 27.4
                    },
                    {
                        "id": "p3",
                        "role": "story",
                        "en": "Back in the kitchen, Nam tied on his blue apron while everyone joined in to help out. Minh chopped garlic and onions, Lan peeled shrimp, and Linh sliced mushrooms neatly on big plates.",
                        "vi": "Về bếp, Nam thắt tạp dề xanh trong lúc mọi người cùng xúm vào phụ giúp. Minh băm tỏi hành, Lan bóc vỏ tôm còn Linh thái nấm gọn gàng lên đĩa lớn.",
                        "changes": [
                            "tied",
                            "joined in",
                            "chopped",
                            "peeled",
                            "sliced"
                        ],
                        "start": 28.15,
                        "end": 42.78
                    },
                    {
                        "id": "p4",
                        "role": "story",
                        "en": "They put together a rich broth with tasty spices and dipping sauce. Nam tried to warm up the big silver pot and turned up the stove, but there was no steam because Minh forgot to flip the power switch!",
                        "vi": "Họ đã pha nồi nước dùng đậm đà với gia vị và nước chấm. Nam cố đun nóng chiếc nồi bạc to rồi vặn bếp lớn lên, nhưng chẳng thấy hơi nóng vì Minh quên bật công tắc nguồn!",
                        "changes": [
                            "tried",
                            "turned up",
                            "was",
                            "forgot"
                        ],
                        "start": 43.53,
                        "end": 58.3
                    },
                    {
                        "id": "p5",
                        "role": "story",
                        "en": "Right when they finally turned down the heat to taste the soup, Lan accidentally dropped the whole salt jar! Salt spilled everywhere, the broth turned super salty, and their hotpot became a hilarious disaster!",
                        "vi": "Ngay khi họ vừa hạ nhỏ lửa để nếm thử nước lẩu, Lan lại lỡ tay làm rơi cả lọ muối! Muối đổ tung tóe, nước dùng mặn chát và nồi lẩu trở thành một thảm họa cười ra nước mắt!",
                        "changes": [
                            "turned down",
                            "dropped",
                            "spilled",
                            "turned",
                            "became"
                        ],
                        "start": 59.05,
                        "end": 78.32
                    },
                    {
                        "id": "p6",
                        "role": "story",
                        "en": "Everyone was starving, so Nam rescued the night by ordering crispy cheese pizza delivery. When the hot boxes arrived, they gave off an amazing garlic smell, and Linh lit a scented candle while Lan made a wish and blew it out!",
                        "vi": "Ai cũng đói meo, nên Nam đã cứu nguy buổi tối bằng cách gọi pizza phô mai giòn. Khi hộp bánh nóng tới, chúng tỏa mùi tỏi thơm lừng, Linh thắp nến thơm để Lan ước rồi thổi tắt!",
                        "changes": [
                            "was",
                            "rescued",
                            "arrived",
                            "gave off",
                            "lit",
                            "made",
                            "blew it out"
                        ],
                        "start": 79.07,
                        "end": 96.95
                    },
                    {
                        "id": "p7",
                        "role": "story",
                        "en": "They sat in a circle on soft cushions on the floor without chopsticks, giggled and teased Minh, toasted their drinks, and got along so well that their friendship bond grew stronger after taking part in that funny night!",
                        "vi": "Họ đã ngồi thành vòng tròn trên đệm êm dưới sàn chẳng cần đũa, cười khúc khích trêu Minh, nâng ly chúc mừng và hòa hợp đến mức tình bạn thêm gắn bó sau buổi tối vui nhộn đó!",
                        "changes": [
                            "sat",
                            "giggled",
                            "teased",
                            "toasted",
                            "got along",
                            "grew"
                        ],
                        "start": 97.7,
                        "end": 113.95
                    }
                ]
            },
            {
                "key": "future",
                "label": "Tương lai",
                "badge": "Tối thứ Bảy tới",
                "timeMarker": "Next Saturday night",
                "grammarNote": "Tương lai đơn • will + động từ nguyên mẫu",
                "audioReady": true,
                "audio": "./audio/ministories/w9_pov_future.mp3",
                "durationSec": 120.67,
                "segments": [
                    {
                        "id": "f1",
                        "role": "story",
                        "en": "Next Saturday night, Linh will invite Minh, Lan, and Nam to come over to her cozy apartment for hotpot. When the doorbell rings, the cheerful host will open the door to let everyone in.",
                        "vi": "Tối thứ Bảy tới, Linh sẽ mời Minh, Lan và Nam ghé căn hộ ấm cúng của mình ăn lẩu. Khi chuông cửa reo, cô chủ nhà vui vẻ sẽ mở cửa đón mọi người vào.",
                        "changes": [
                            "Next Saturday night",
                            "will invite",
                            "will open"
                        ],
                        "start": 0.0,
                        "end": 14.44
                    },
                    {
                        "id": "f2",
                        "role": "story",
                        "en": "First, they will pick out fresh ingredients at the market and fill up their basket with beef, shrimp, tofu, mushrooms, noodles, garlic, and green cabbage.",
                        "vi": "Đầu tiên, họ sẽ chọn nguyên liệu tươi ở chợ và chất đầy giỏ thịt bò, tôm, đậu phụ, nấm, mì, tỏi và cải thảo xanh.",
                        "changes": [
                            "will pick out",
                            "fill up"
                        ],
                        "start": 15.19,
                        "end": 27.36
                    },
                    {
                        "id": "f3",
                        "role": "story",
                        "en": "Back in the kitchen, Nam will tie on his blue apron while everyone joins in to help out. Minh will chop garlic and onions, Lan will peel shrimp, and Linh will slice mushrooms neatly on big plates.",
                        "vi": "Về đến bếp, Nam sẽ thắt tạp dề xanh trong lúc mọi người cùng vào phụ giúp. Minh sẽ băm tỏi hành, Lan sẽ bóc vỏ tôm còn Linh sẽ thái nấm gọn gàng lên đĩa lớn.",
                        "changes": [
                            "will tie",
                            "will chop",
                            "will peel",
                            "will slice"
                        ],
                        "start": 28.11,
                        "end": 43.02
                    },
                    {
                        "id": "f4",
                        "role": "story",
                        "en": "They will put together a rich broth with tasty spices and dipping sauce. Nam will try to warm up the big silver pot and turn up the stove, but there will be no steam because Minh will forget to flip the power switch!",
                        "vi": "Họ sẽ pha nồi nước dùng đậm đà với gia vị và nước chấm. Nam sẽ cố đun nóng chiếc nồi bạc to rồi vặn bếp lớn lên, nhưng sẽ chẳng có hơi nóng vì Minh lại quên bật công tắc nguồn!",
                        "changes": [
                            "will put together",
                            "will try",
                            "turn up",
                            "will be",
                            "will forget"
                        ],
                        "start": 43.77,
                        "end": 60.35
                    },
                    {
                        "id": "f5",
                        "role": "story",
                        "en": "Right when they finally turn down the heat to taste the soup, Lan will accidentally drop the whole salt jar! Salt will spill everywhere, the broth will turn super salty, and their hotpot will become a hilarious disaster!",
                        "vi": "Ngay khi họ hạ nhỏ lửa để nếm nước lẩu, Lan sẽ vô tình đánh rơi cả lọ muối! Muối sẽ đổ tung tóe, nước dùng sẽ mặn chát và nồi lẩu sẽ thành một thảm họa cười ra nước mắt!",
                        "changes": [
                            "will accidentally drop",
                            "will spill",
                            "will turn",
                            "will become"
                        ],
                        "start": 61.1,
                        "end": 80.56
                    },
                    {
                        "id": "f6",
                        "role": "story",
                        "en": "Everyone will be starving, so Nam will rescue the night by ordering crispy cheese pizza delivery. When the hot boxes arrive, they will give off an amazing garlic smell, and Linh will light a scented candle while Lan makes a wish and blows it out!",
                        "vi": "Ai cũng sẽ đói meo, nên Nam sẽ cứu nguy buổi tối bằng cách gọi pizza phô mai giòn. Khi hộp bánh nóng tới, chúng sẽ tỏa mùi tỏi thơm lừng, còn Linh sẽ thắp nến thơm để Lan ước rồi thổi tắt!",
                        "changes": [
                            "will be",
                            "will rescue",
                            "will give off",
                            "will light"
                        ],
                        "start": 81.31,
                        "end": 100.58
                    },
                    {
                        "id": "f7",
                        "role": "story",
                        "en": "They will sit in a circle on soft cushions on the floor without chopsticks, giggle and tease Minh, toast their drinks, and get along so well that their friendship bond will grow stronger every time they take part in these funny nights!",
                        "vi": "Họ sẽ ngồi thành vòng tròn trên đệm êm dưới sàn chẳng cần đũa, cười khúc khích trêu Minh, nâng ly chúc mừng và hòa hợp đến mức tình bạn sẽ càng gắn bó hơn sau mỗi buổi tối vui nhộn thế này!",
                        "changes": [
                            "will sit",
                            "giggle",
                            "toast",
                            "get along",
                            "will grow"
                        ],
                        "start": 101.33,
                        "end": 117.68
                    }
                ]
            }
        ]
    },
    {
        "id": "ms_warmup_week_10",
        "attachTo": "warmup_week_10",
        "week": 10,
        "title": "Linh's Phone-Free Sunday in the Park",
        "titleVi": "Chủ nhật không điện thoại của Linh ngoài công viên",
        "subtitle": "Tổng ôn phản xạ Ngày 64–70 • 28 từ cốt lõi & 14 Phrasal Verbs",
        "level": "A2",
        "isPro": false,
        "audioReady": true,
        "audioMainStory": "./audio/ministories/w10_story.mp3",
        "audioListenAnswer": "./audio/ministories/w10_qa.mp3",
        "pauseAfterQuestionSec": 3.0,
        "targetWords": [
            {
                "term": "vibrate",
                "vi": "rung (điện thoại)",
                "ipa": "/ˈvaɪbreɪt/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "constant",
                "vi": "liên tục, không ngừng nghỉ",
                "ipa": "/ˈkɑːnstənt/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "notification",
                "vi": "thông báo (trên điện thoại)",
                "ipa": "/ˌnoʊtɪfɪˈkeɪʃn/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "annoying",
                "vi": "gây khó chịu, phiền toái",
                "ipa": "/əˈnɔɪɪŋ/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "inbox",
                "vi": "hộp thư đến",
                "ipa": "/ˈɪnbɑːks/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "put up with",
                "vi": "chịu đựng",
                "ipa": "/pʊt ʌp wɪð/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "stress",
                "vi": "căng thẳng, áp lực",
                "ipa": "/stres/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "scroll",
                "vi": "lướt, cuộn (màn hình)",
                "ipa": "/skroʊl/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "drained",
                "vi": "kiệt sức, cạn năng lượng",
                "ipa": "/dreɪnd/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "hang up",
                "vi": "cúp máy, gác máy",
                "ipa": "/hæŋ ʌp/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "put off",
                "vi": "trì hoãn, để sau",
                "ipa": "/pʊt ɔːf/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "power",
                "vi": "nguồn điện, năng lượng",
                "ipa": "/ˈpaʊər/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "switch off",
                "vi": "tắt đi (thiết bị)",
                "ipa": "/swɪtʃ ɔːf/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "device",
                "vi": "thiết bị (điện tử)",
                "ipa": "/dɪˈvaɪs/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "boundary",
                "vi": "ranh giới (công việc và nghỉ ngơi)",
                "ipa": "/ˈbaʊndri/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "privacy",
                "vi": "sự riêng tư",
                "ipa": "/ˈpraɪvəsi/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "unplug",
                "vi": "tạm rời thiết bị số",
                "ipa": "/ˌʌnˈplʌɡ/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "reduce",
                "vi": "giảm bớt, cắt giảm",
                "ipa": "/rɪˈduːs/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "depend on",
                "vi": "phụ thuộc vào",
                "ipa": "/dɪˈpend ɑːn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "stay in",
                "vi": "ở trong nhà",
                "ipa": "/steɪ ɪn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "stay away",
                "vi": "tránh xa",
                "ipa": "/steɪ əˈweɪ/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "crowd",
                "vi": "đám đông",
                "ipa": "/kraʊd/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "keep out",
                "vi": "ngăn bên ngoài, không để lọt vào",
                "ipa": "/kiːp aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "noise",
                "vi": "tiếng ồn",
                "ipa": "/nɔɪz/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "novel",
                "vi": "cuốn tiểu thuyết",
                "ipa": "/ˈnɑːvl/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "bookmark",
                "vi": "thẻ đánh dấu trang sách",
                "ipa": "/ˈbʊkmɑːrk/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "stroll",
                "vi": "đi dạo thong thả",
                "ipa": "/stroʊl/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "shade",
                "vi": "bóng râm, bóng mát",
                "ipa": "/ʃeɪd/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "freedom",
                "vi": "sự tự do",
                "ipa": "/ˈfriːdəm/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "come out",
                "vi": "ra mắt, xuất bản",
                "ipa": "/kʌm aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "author",
                "vi": "tác giả",
                "ipa": "/ˈɔːθər/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "chapter",
                "vi": "chương (sách)",
                "ipa": "/ˈtʃæptər/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "think about",
                "vi": "suy nghĩ về, ngẫm nghĩ về",
                "ipa": "/θɪŋk əˈbaʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "breeze",
                "vi": "làn gió nhẹ",
                "ipa": "/briːz/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "keep away",
                "vi": "tránh xa khỏi",
                "ipa": "/kiːp əˈweɪ/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "cut out",
                "vi": "cắt bỏ, loại bỏ",
                "ipa": "/kʌt aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "observe",
                "vi": "quan sát, ngắm nhìn",
                "ipa": "/əbˈzɜːrv/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "nature",
                "vi": "thiên nhiên",
                "ipa": "/ˈneɪtʃər/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "stay out",
                "vi": "ở bên ngoài (chưa về nhà)",
                "ipa": "/steɪ aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "realize",
                "vi": "nhận ra",
                "ipa": "/ˈriːəlaɪz/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "catch on",
                "vi": "hiểu ra, thấm thía ra",
                "ipa": "/kætʃ ɑːn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "recharge",
                "vi": "nạp lại năng lượng",
                "ipa": "/ˌriːˈtʃɑːrdʒ/",
                "pos": "v",
                "type": "word"
            }
        ],
        "storySegments": [
            {
                "id": "s1",
                "role": "story",
                "en": "Every Sunday morning, Linh's phone vibrates with constant notifications and annoying alerts in her inbox. She cannot put up with the weekend stress anymore, because scrolling social media always leaves her drained!",
                "vi": "Mỗi sáng Chủ nhật, điện thoại của Linh lại rung lên với những thông báo liên tục và tín hiệu khó chịu trong hộp thư đến. Cô không thể chịu nổi áp lực cuối tuần nữa, vì lướt mạng xã hội lúc nào cũng khiến cô cạn năng lượng!",
                "start": 0.0,
                "end": 16.67
            },
            {
                "id": "s2",
                "role": "story",
                "en": "So she hangs up after a short call, puts off work emails until Monday, presses the power button to switch off her device, and sets a clear boundary for her privacy.",
                "vi": "Vì thế cô gác máy sau một cuộc gọi ngắn, hoãn email công việc sang thứ Hai, bấm nút nguồn tắt hẳn thiết bị và đặt ra ranh giới rõ ràng cho sự riêng tư của mình.",
                "start": 17.42,
                "end": 29.68
            },
            {
                "id": "s3",
                "role": "story",
                "en": "Linh wants to unplug and reduce how much she depends on noisy apps. Instead of staying in to stare at screens, she decides to stay away from the city crowd and keep out all the loud noise.",
                "vi": "Linh muốn tạm rời thiết bị số và giảm bớt việc phụ thuộc vào các ứng dụng ồn ào. Thay vì ở trong nhà dán mắt vào màn hình, cô quyết định tránh xa đám đông thành phố và gạt hết tiếng ồn ra ngoài.",
                "start": 30.43,
                "end": 45.29
            },
            {
                "id": "s4",
                "role": "story",
                "en": "She packs a novel and a dried leaf bookmark, then strolls into a sunny park to escape weekly pressure. Under the cool shade of an old tree, she feels real freedom and enjoys the quiet space alone.",
                "vi": "Cô bỏ cuốn tiểu thuyết và thẻ đánh dấu lá khô vào túi, rồi thong thả đi dạo vào công viên ngập nắng để tạm rời áp lực cả tuần. Dưới bóng mát gốc cây cổ thụ, cô cảm nhận tự do thật sự và tận hưởng khoảng không yên tĩnh một mình.",
                "start": 46.04,
                "end": 62.48
            },
            {
                "id": "s5",
                "role": "story",
                "en": "Whenever a new book comes out from her favorite author, Linh loves to read three chapters, imagine every character, and think about each paragraph while a gentle breeze turns the pages.",
                "vi": "Mỗi khi tác giả yêu thích ra mắt sách mới, Linh thích đọc liền ba chương, tưởng tượng từng nhân vật và ngẫm nghĩ từng đoạn văn trong lúc làn gió dịu nhẹ khẽ lật trang giấy.",
                "start": 63.23,
                "end": 77.07
            },
            {
                "id": "s6",
                "role": "story",
                "en": "She keeps away from rushing, cuts out all distractions, and observes bright green grass, golden sunlight, and singing birds in nature. She stays out in the peaceful park until long tree shadows appear.",
                "vi": "Cô tránh xa sự vội vã, cắt bỏ mọi thứ gây xao nhãng và ngắm bãi cỏ xanh mướt, ánh nắng vàng cùng tiếng chim hót giữa thiên nhiên. Cô ở lại công viên yên bình cho đến khi những bóng cây đổ dài.",
                "start": 77.82,
                "end": 96.02
            },
            {
                "id": "s7",
                "role": "story",
                "en": "At night, Linh never feels anxious or guilty when she realizes no real emergency happened. She finally catches on that inner balance matters most, recharges her clear mind, and feels completely present for a meaningful Sunday!",
                "vi": "Đến tối, Linh chẳng hề thấy bồn chồn hay áy náy khi nhận ra không có chuyện khẩn cấp nào xảy ra cả. Cuối cùng cô hiểu ra sự cân bằng bên trong mới quan trọng nhất, nạp lại tâm trí sáng suốt và sống trọn vẹn cho một ngày Chủ nhật ý nghĩa!",
                "start": 96.77,
                "end": 114.32
            }
        ],
        "qaSegments": [
            {
                "id": "qa_01",
                "role": "story",
                "en": "Every Sunday morning, Linh's phone vibrates with constant notifications and annoying alerts in her inbox. She cannot put up with the weekend stress anymore, because scrolling social media always leaves her drained!",
                "vi": "Mỗi sáng Chủ nhật, điện thoại của Linh lại rung lên với những thông báo liên tục và tín hiệu khó chịu trong hộp thư đến. Cô không thể chịu nổi áp lực cuối tuần nữa, vì lướt mạng xã hội lúc nào cũng khiến cô cạn năng lượng!",
                "start": 0.0,
                "end": 16.67
            },
            {
                "id": "qa_02",
                "role": "question",
                "en": "What happens to Linh's phone every Sunday morning?",
                "vi": "Chuyện gì xảy ra với điện thoại của Linh mỗi sáng Chủ nhật?",
                "pauseAfter": 3.0,
                "start": 17.42,
                "end": 20.62,
                "pauseEnd": 23.62
            },
            {
                "id": "qa_03",
                "role": "answer",
                "en": "It vibrates with constant notifications and annoying alerts in her inbox!",
                "vi": "Nó rung lên với những thông báo liên tục và tín hiệu khó chịu trong hộp thư đến!",
                "start": 23.62,
                "end": 28.87
            },
            {
                "id": "qa_04",
                "role": "question",
                "en": "Does scrolling social media give Linh lots of energy?",
                "vi": "Lướt mạng xã hội có mang lại cho Linh thật nhiều năng lượng không?",
                "pauseAfter": 3.0,
                "start": 29.62,
                "end": 33.66,
                "pauseEnd": 36.66
            },
            {
                "id": "qa_05",
                "role": "answer",
                "en": "No! Scrolling social media always leaves her drained, so she cannot put up with the stress anymore.",
                "vi": "Không! Lướt mạng xã hội lúc nào cũng làm cô cạn năng lượng, nên cô không chịu nổi áp lực đó nữa.",
                "start": 36.66,
                "end": 44.32
            },
            {
                "id": "qa_06",
                "role": "story",
                "en": "So she hangs up after a short call, puts off work emails until Monday, presses the power button to switch off her device, and sets a clear boundary for her privacy.",
                "vi": "Vì thế cô gác máy sau một cuộc gọi ngắn, hoãn email công việc sang thứ Hai, bấm nút nguồn tắt hẳn thiết bị và đặt ra ranh giới rõ ràng cho sự riêng tư của mình.",
                "start": 45.32,
                "end": 57.58
            },
            {
                "id": "qa_07",
                "role": "question",
                "en": "When does Linh put off her work emails until?",
                "vi": "Linh hoãn các email công việc cho đến khi nào?",
                "pauseAfter": 3.0,
                "start": 58.33,
                "end": 61.35,
                "pauseEnd": 64.35
            },
            {
                "id": "qa_08",
                "role": "answer",
                "en": "Until Monday! She hangs up after a short call and puts off work emails until Monday.",
                "vi": "Cho đến thứ Hai! Cô gác máy sau cuộc gọi ngắn và hoãn email công việc sang thứ Hai.",
                "start": 64.35,
                "end": 70.62
            },
            {
                "id": "qa_09",
                "role": "question",
                "en": "Does she throw her phone into the river to switch it off?",
                "vi": "Cô ấy có ném điện thoại xuống sông để tắt máy không?",
                "pauseAfter": 3.0,
                "start": 71.37,
                "end": 74.95,
                "pauseEnd": 77.95
            },
            {
                "id": "qa_10",
                "role": "answer",
                "en": "Haha, no! She just presses the power button to switch off her device and sets a clear boundary!",
                "vi": "Haha, không! Cô chỉ bấm nút nguồn tắt máy và đặt ra ranh giới rõ ràng thôi!",
                "start": 77.95,
                "end": 85.57
            },
            {
                "id": "qa_11",
                "role": "story",
                "en": "Linh wants to unplug and reduce how much she depends on noisy apps. Instead of staying in to stare at screens, she decides to stay away from the city crowd and keep out all the loud noise.",
                "vi": "Linh muốn tạm rời thiết bị số và giảm bớt việc phụ thuộc vào các ứng dụng ồn ào. Thay vì ở trong nhà dán mắt vào màn hình, cô quyết định tránh xa đám đông thành phố và gạt hết tiếng ồn ra ngoài.",
                "start": 86.57,
                "end": 101.43
            },
            {
                "id": "qa_12",
                "role": "question",
                "en": "Does Linh stay in to stare at screens all Sunday?",
                "vi": "Linh có ở trong nhà dán mắt vào màn hình suốt Chủ nhật không?",
                "pauseAfter": 3.0,
                "start": 102.18,
                "end": 105.71,
                "pauseEnd": 108.71
            },
            {
                "id": "qa_13",
                "role": "answer",
                "en": "No! She wants to unplug and reduce how much she depends on noisy apps.",
                "vi": "Không! Cô muốn tạm rời thiết bị số và bớt phụ thuộc vào các ứng dụng ồn ào.",
                "start": 108.71,
                "end": 115.07
            },
            {
                "id": "qa_14",
                "role": "question",
                "en": "What does she decide to stay away from?",
                "vi": "Cô ấy quyết định tránh xa điều gì?",
                "pauseAfter": 3.0,
                "start": 115.82,
                "end": 118.47,
                "pauseEnd": 121.47
            },
            {
                "id": "qa_15",
                "role": "answer",
                "en": "The city crowd! She stays away from the city crowd and keeps out all the loud noise.",
                "vi": "Đám đông thành phố! Cô tránh xa đám đông thành phố và gạt hết tiếng ồn ra ngoài.",
                "start": 121.47,
                "end": 128.25
            },
            {
                "id": "qa_16",
                "role": "story",
                "en": "She packs a novel and a dried leaf bookmark, then strolls into a sunny park to escape weekly pressure. Under the cool shade of an old tree, she feels real freedom and enjoys the quiet space alone.",
                "vi": "Cô bỏ cuốn tiểu thuyết và thẻ đánh dấu lá khô vào túi, rồi thong thả đi dạo vào công viên ngập nắng để tạm rời áp lực cả tuần. Dưới bóng mát gốc cây cổ thụ, cô cảm nhận tự do thật sự và tận hưởng khoảng không yên tĩnh một mình.",
                "start": 129.25,
                "end": 145.69
            },
            {
                "id": "qa_17",
                "role": "question",
                "en": "What does Linh pack before she strolls into the sunny park?",
                "vi": "Linh bỏ thứ gì vào túi trước khi thong thả đi dạo vào công viên nắng?",
                "pauseAfter": 3.0,
                "start": 146.44,
                "end": 150.57,
                "pauseEnd": 153.57
            },
            {
                "id": "qa_18",
                "role": "answer",
                "en": "A novel and a dried leaf bookmark! She strolls into the park to escape weekly pressure.",
                "vi": "Một cuốn tiểu thuyết và thẻ đánh dấu lá khô! Cô đi dạo vào công viên để tạm rời áp lực tuần.",
                "start": 153.57,
                "end": 161.05
            },
            {
                "id": "qa_19",
                "role": "question",
                "en": "Does she feel lonely under the cool shade of the old tree?",
                "vi": "Cô ấy có thấy cô đơn dưới bóng mát gốc cây cổ thụ không?",
                "pauseAfter": 3.0,
                "start": 161.8,
                "end": 165.33,
                "pauseEnd": 168.33
            },
            {
                "id": "qa_20",
                "role": "answer",
                "en": "Not at all! She feels real freedom and enjoys the quiet space alone.",
                "vi": "Không hề! Cô cảm nhận sự tự do thật sự và tận hưởng không gian yên tĩnh một mình.",
                "start": 168.33,
                "end": 175.16
            },
            {
                "id": "qa_21",
                "role": "story",
                "en": "Whenever a new book comes out from her favorite author, Linh loves to read three chapters, imagine every character, and think about each paragraph while a gentle breeze turns the pages.",
                "vi": "Mỗi khi tác giả yêu thích ra mắt sách mới, Linh thích đọc liền ba chương, tưởng tượng từng nhân vật và ngẫm nghĩ từng đoạn văn trong lúc làn gió dịu nhẹ khẽ lật trang giấy.",
                "start": 176.16,
                "end": 190.0
            },
            {
                "id": "qa_22",
                "role": "question",
                "en": "How many chapters does Linh love to read when a new book comes out?",
                "vi": "Linh thích đọc mấy chương khi có sách mới ra mắt?",
                "pauseAfter": 3.0,
                "start": 190.75,
                "end": 195.72,
                "pauseEnd": 198.72
            },
            {
                "id": "qa_23",
                "role": "answer",
                "en": "Three chapters! She reads three chapters and imagines every character.",
                "vi": "Ba chương! Cô đọc ba chương và tưởng tượng từng nhân vật.",
                "start": 198.72,
                "end": 204.71
            },
            {
                "id": "qa_24",
                "role": "question",
                "en": "Does a noisy robot turn the pages for her?",
                "vi": "Có phải một con rô-bốt ồn ào lật trang sách giúp cô ấy không?",
                "pauseAfter": 3.0,
                "start": 205.46,
                "end": 208.48,
                "pauseEnd": 211.48
            },
            {
                "id": "qa_25",
                "role": "answer",
                "en": "Haha, no! A gentle breeze turns the pages while she thinks about each paragraph!",
                "vi": "Haha, không! Một làn gió nhẹ lật trang giấy trong lúc cô ngẫm nghĩ từng đoạn văn!",
                "start": 211.48,
                "end": 217.61
            },
            {
                "id": "qa_26",
                "role": "story",
                "en": "She keeps away from rushing, cuts out all distractions, and observes bright green grass, golden sunlight, and singing birds in nature. She stays out in the peaceful park until long tree shadows appear.",
                "vi": "Cô tránh xa sự vội vã, cắt bỏ mọi thứ gây xao nhãng và ngắm bãi cỏ xanh mướt, ánh nắng vàng cùng tiếng chim hót giữa thiên nhiên. Cô ở lại công viên yên bình cho đến khi những bóng cây đổ dài.",
                "start": 218.61,
                "end": 236.81
            },
            {
                "id": "qa_27",
                "role": "question",
                "en": "What does Linh observe in nature after she cuts out all distractions?",
                "vi": "Linh ngắm nhìn gì giữa thiên nhiên sau khi cắt bỏ mọi thứ gây xao nhãng?",
                "pauseAfter": 3.0,
                "start": 237.56,
                "end": 242.44,
                "pauseEnd": 245.44
            },
            {
                "id": "qa_28",
                "role": "answer",
                "en": "Bright green grass, golden sunlight, and singing birds in nature!",
                "vi": "Bãi cỏ xanh mướt, ánh nắng vàng và những chú chim hót giữa thiên nhiên!",
                "start": 245.44,
                "end": 251.15
            },
            {
                "id": "qa_29",
                "role": "question",
                "en": "How long does she stay out in the peaceful park?",
                "vi": "Cô ấy ở ngoài công viên yên bình cho tới khi nào?",
                "pauseAfter": 3.0,
                "start": 251.9,
                "end": 255.29,
                "pauseEnd": 258.29
            },
            {
                "id": "qa_30",
                "role": "answer",
                "en": "Until long tree shadows appear! She stays out in the park all afternoon.",
                "vi": "Cho đến khi những bóng cây đổ dài! Cô ở lại công viên trọn buổi chiều.",
                "start": 258.29,
                "end": 265.02
            },
            {
                "id": "qa_31",
                "role": "story",
                "en": "At night, Linh never feels anxious or guilty when she realizes no real emergency happened. She finally catches on that inner balance matters most, recharges her clear mind, and feels completely present for a meaningful Sunday!",
                "vi": "Đến tối, Linh chẳng hề thấy bồn chồn hay áy náy khi nhận ra không có chuyện khẩn cấp nào xảy ra cả. Cuối cùng cô hiểu ra sự cân bằng bên trong mới quan trọng nhất, nạp lại tâm trí sáng suốt và sống trọn vẹn cho một ngày Chủ nhật ý nghĩa!",
                "start": 266.02,
                "end": 283.57
            },
            {
                "id": "qa_32",
                "role": "question",
                "en": "What does Linh finally catch on to at night?",
                "vi": "Đến tối cuối cùng Linh hiểu ra điều gì?",
                "pauseAfter": 3.0,
                "start": 284.32,
                "end": 287.25,
                "pauseEnd": 290.25
            },
            {
                "id": "qa_33",
                "role": "answer",
                "en": "That inner balance matters most! She recharges her clear mind and enjoys a meaningful Sunday! Well done!",
                "vi": "Rằng sự cân bằng bên trong quan trọng nhất! Cô nạp lại tâm trí sáng suốt và tận hưởng một Chủ nhật ý nghĩa! Làm tốt lắm!",
                "start": 290.25,
                "end": 299.45
            }
        ],
        "storyDurationSec": 117.33,
        "qaDurationSec": 302.44,
        "povs": [
            {
                "key": "present",
                "label": "Hiện tại",
                "badge": "Thói quen",
                "timeMarker": "Every Sunday morning",
                "grammarNote": "Hiện tại đơn • Động từ thêm -s/-es với ngôi She/Linh",
                "useDefaultStory": true
            },
            {
                "key": "past",
                "label": "Quá khứ",
                "badge": "Chủ nhật trước",
                "timeMarker": "Last Sunday morning",
                "grammarNote": "Quá khứ đơn • Động từ chia V2/V-ed (left, hung, put, set, felt, came, thought, kept, caught...)",
                "audioReady": true,
                "audio": "./audio/ministories/w10_pov_past.mp3",
                "durationSec": 116.73,
                "segments": [
                    {
                        "id": "p1",
                        "role": "story",
                        "en": "Last Sunday morning, Linh's phone vibrated with constant notifications and annoying alerts in her inbox. She could not put up with the weekend stress anymore, because scrolling social media always left her drained!",
                        "vi": "Sáng Chủ nhật trước, điện thoại của Linh rung lên với những thông báo liên tục và tín hiệu khó chịu trong hộp thư. Cô đã không chịu nổi áp lực cuối tuần nữa, vì lướt mạng xã hội lúc nào cũng làm cô cạn năng lượng!",
                        "changes": [
                            "Last Sunday morning",
                            "vibrated",
                            "could not",
                            "left"
                        ],
                        "start": 0.0,
                        "end": 16.39
                    },
                    {
                        "id": "p2",
                        "role": "story",
                        "en": "So she hung up after a short call, put off work emails until Monday, pressed the power button to switch off her device, and set a clear boundary for her privacy.",
                        "vi": "Vì thế cô đã gác máy sau cuộc gọi ngắn, hoãn email công việc sang thứ Hai, bấm nút nguồn tắt hẳn thiết bị và đặt ra ranh giới rõ ràng cho sự riêng tư.",
                        "changes": [
                            "hung up",
                            "put off",
                            "pressed",
                            "set"
                        ],
                        "start": 17.14,
                        "end": 28.75
                    },
                    {
                        "id": "p3",
                        "role": "story",
                        "en": "Linh wanted to unplug and reduce how much she depended on noisy apps. Instead of staying in to stare at screens, she decided to stay away from the city crowd and keep out all the loud noise.",
                        "vi": "Linh đã muốn tạm rời thiết bị số và giảm bớt phụ thuộc vào ứng dụng ồn ào. Thay vì ở nhà nhìn màn hình, cô quyết định tránh xa đám đông thành phố và gạt hết tiếng ồn ra ngoài.",
                        "changes": [
                            "wanted",
                            "depended on",
                            "decided"
                        ],
                        "start": 29.5,
                        "end": 44.18
                    },
                    {
                        "id": "p4",
                        "role": "story",
                        "en": "She packed a novel and a dried leaf bookmark, then strolled into a sunny park to escape weekly pressure. Under the cool shade of an old tree, she felt real freedom and enjoyed the quiet space alone.",
                        "vi": "Cô đã bỏ cuốn tiểu thuyết và thẻ lá khô vào túi, rồi đi dạo vào công viên ngập nắng để rời áp lực cả tuần. Dưới bóng mát gốc cây cũ, cô cảm nhận tự do thật sự và tận hưởng không gian yên tĩnh một mình.",
                        "changes": [
                            "packed",
                            "strolled",
                            "felt",
                            "enjoyed"
                        ],
                        "start": 44.93,
                        "end": 61.37
                    },
                    {
                        "id": "p5",
                        "role": "story",
                        "en": "Because a new book came out from her favorite author, Linh read three chapters, imagined every character, and thought about each paragraph while a gentle breeze turned the pages.",
                        "vi": "Vì tác giả yêu thích vừa ra sách mới, Linh đã đọc liền ba chương, tưởng tượng từng nhân vật và ngẫm nghĩ từng đoạn văn trong lúc làn gió nhẹ khẽ lật trang giấy.",
                        "changes": [
                            "Because",
                            "came out",
                            "read",
                            "imagined",
                            "thought about",
                            "turned"
                        ],
                        "start": 62.12,
                        "end": 75.12
                    },
                    {
                        "id": "p6",
                        "role": "story",
                        "en": "She kept away from rushing, cut out all distractions, and observed bright green grass, golden sunlight, and singing birds in nature. She stayed out in the peaceful park until long tree shadows appeared.",
                        "vi": "Cô đã tránh xa sự vội vã, cắt bỏ mọi xao nhãng và ngắm bãi cỏ xanh mướt, nắng vàng cùng tiếng chim hót giữa thiên nhiên. Cô ở lại công viên yên bình tới khi những bóng cây đổ dài.",
                        "changes": [
                            "kept away",
                            "cut out",
                            "observed",
                            "stayed out",
                            "appeared"
                        ],
                        "start": 75.87,
                        "end": 94.63
                    },
                    {
                        "id": "p7",
                        "role": "story",
                        "en": "At night, Linh did not feel anxious or guilty when she realized no real emergency happened. She finally caught on that inner balance mattered most, recharged her clear mind, and felt completely present for a meaningful Sunday!",
                        "vi": "Đến tối, Linh đã không thấy bồn chồn hay áy náy khi nhận ra chẳng có chuyện khẩn cấp nào xảy ra. Cuối cùng cô hiểu ra sự cân bằng bên trong quan trọng nhất, nạp lại tâm trí sáng suốt và sống trọn vẹn cho một Chủ nhật ý nghĩa!",
                        "changes": [
                            "did not feel",
                            "realized",
                            "caught on",
                            "mattered",
                            "recharged",
                            "felt"
                        ],
                        "start": 95.38,
                        "end": 113.72
                    }
                ]
            },
            {
                "key": "future",
                "label": "Tương lai",
                "badge": "Chủ nhật tới",
                "timeMarker": "Next Sunday morning",
                "grammarNote": "Tương lai đơn • will + động từ nguyên mẫu",
                "audioReady": true,
                "audio": "./audio/ministories/w10_pov_future.mp3",
                "durationSec": 117.05,
                "segments": [
                    {
                        "id": "f1",
                        "role": "story",
                        "en": "Next Sunday morning, Linh's phone will vibrate with constant notifications and annoying alerts in her inbox. She will not put up with the weekend stress anymore, because scrolling social media will leave her drained!",
                        "vi": "Sáng Chủ nhật tới, điện thoại của Linh sẽ rung lên với những thông báo liên tục và tín hiệu khó chịu trong hộp thư. Cô sẽ không chịu đựng áp lực cuối tuần nữa, vì lướt mạng xã hội sẽ làm cô cạn năng lượng!",
                        "changes": [
                            "Next Sunday morning",
                            "will vibrate",
                            "will not put up with",
                            "will leave"
                        ],
                        "start": 0.0,
                        "end": 17.46
                    },
                    {
                        "id": "f2",
                        "role": "story",
                        "en": "So she will hang up after a short call, put off work emails until Monday, press the power button to switch off her device, and set a clear boundary for her privacy.",
                        "vi": "Vì thế cô sẽ gác máy sau cuộc gọi ngắn, hoãn email công việc sang thứ Hai, bấm nút nguồn tắt hẳn thiết bị và đặt ra ranh giới rõ ràng cho sự riêng tư.",
                        "changes": [
                            "will hang up",
                            "put off",
                            "press",
                            "set"
                        ],
                        "start": 18.21,
                        "end": 29.49
                    },
                    {
                        "id": "f3",
                        "role": "story",
                        "en": "Linh will unplug and reduce how much she depends on noisy apps. Instead of staying in to stare at screens, she will decide to stay away from the city crowd and keep out all the loud noise.",
                        "vi": "Linh sẽ tạm rời thiết bị số và giảm bớt việc phụ thuộc vào các ứng dụng ồn ào. Thay vì ở nhà nhìn màn hình, cô sẽ quyết định tránh xa đám đông thành phố và gạt hết tiếng ồn ra ngoài.",
                        "changes": [
                            "will unplug",
                            "reduce",
                            "will decide"
                        ],
                        "start": 30.24,
                        "end": 45.43
                    },
                    {
                        "id": "f4",
                        "role": "story",
                        "en": "She will pack a novel and a dried leaf bookmark, then stroll into a sunny park to escape weekly pressure. Under the cool shade of an old tree, she will feel real freedom and enjoy the quiet space alone.",
                        "vi": "Cô sẽ bỏ cuốn tiểu thuyết và thẻ lá khô vào túi, rồi đi dạo vào công viên nắng để rời áp lực cả tuần. Dưới bóng mát gốc cây cổ thụ, cô sẽ cảm nhận tự do thật sự và tận hưởng không gian yên tĩnh một mình.",
                        "changes": [
                            "will pack",
                            "stroll",
                            "will feel",
                            "enjoy"
                        ],
                        "start": 46.18,
                        "end": 61.92
                    },
                    {
                        "id": "f5",
                        "role": "story",
                        "en": "When a new book comes out from her favorite author, Linh will read three chapters, imagine every character, and think about each paragraph while a gentle breeze turns the pages.",
                        "vi": "Khi tác giả yêu thích ra mắt sách mới, Linh sẽ đọc ba chương, tưởng tượng từng nhân vật và ngẫm nghĩ từng đoạn văn trong lúc làn gió nhẹ khẽ lật trang giấy.",
                        "changes": [
                            "When",
                            "will read",
                            "imagine",
                            "think about"
                        ],
                        "start": 62.67,
                        "end": 75.39
                    },
                    {
                        "id": "f6",
                        "role": "story",
                        "en": "She will keep away from rushing, cut out all distractions, and observe bright green grass, golden sunlight, and singing birds in nature. She will stay out in the peaceful park until long tree shadows appear.",
                        "vi": "Cô sẽ tránh xa sự vội vã, cắt bỏ mọi xao nhãng và ngắm bãi cỏ xanh mướt, nắng vàng cùng tiếng chim hót giữa thiên nhiên. Cô sẽ ở lại công viên yên bình tới khi những bóng cây đổ dài.",
                        "changes": [
                            "will keep away",
                            "cut out",
                            "observe",
                            "will stay out"
                        ],
                        "start": 76.14,
                        "end": 95.09
                    },
                    {
                        "id": "f7",
                        "role": "story",
                        "en": "At night, Linh will not feel anxious or guilty when she realizes no real emergency happened. She will finally catch on that inner balance matters most, recharge her clear mind, and feel completely present for a meaningful Sunday!",
                        "vi": "Đến tối, Linh sẽ chẳng thấy bồn chồn hay áy náy khi nhận ra không có chuyện khẩn cấp nào xảy ra. Cuối cùng cô sẽ hiểu ra sự cân bằng bên trong quan trọng nhất, nạp lại tâm trí sáng suốt và sống trọn vẹn cho một Chủ nhật ý nghĩa!",
                        "changes": [
                            "will not feel",
                            "will finally catch on",
                            "recharge",
                            "feel"
                        ],
                        "start": 95.84,
                        "end": 114.04
                    }
                ]
            }
        ]
    },
    {
        "id": "ms_warmup_week_11",
        "attachTo": "warmup_week_11",
        "week": 11,
        "voiceId": "Xb7hH8MSUJpSbSDYk0k2",
        "voiceName": "Alice (British, Female)",
        "title": "Linh's First Public Speech & Warm Applause",
        "titleVi": "Bài thuyết trình đầu tiên & Tràng pháo tay dành cho Linh",
        "subtitle": "Tổng ôn phản xạ Ngày 71–77 • 28 từ cốt lõi & 14 Phrasal Verbs",
        "level": "B1",
        "isPro": false,
        "audioReady": true,
        "audioMainStory": "./audio/ministories/w11_story.mp3",
        "audioListenAnswer": "./audio/ministories/w11_qa.mp3",
        "pauseAfterQuestionSec": 3.0,
        "targetWords": [
            {
                "term": "speech",
                "vi": "bài phát biểu, bài nói",
                "ipa": "/spiːtʃ/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "outline",
                "vi": "dàn ý, bố cục chính",
                "ipa": "/ˈaʊtlaɪn/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "go over",
                "vi": "ôn kỹ lại, rà soát lại",
                "ipa": "/ɡoʊ ˈoʊvər/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "script",
                "vi": "kịch bản, bài viết mẫu",
                "ipa": "/skrɪpt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "aloud",
                "vi": "thành tiếng, đọc to",
                "ipa": "/əˈlaʊd/",
                "pos": "adv",
                "type": "word"
            },
            {
                "term": "dress up",
                "vi": "ăn mặc chỉnh tề, trang trọng",
                "ipa": "/dres ʌp/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "rehearse",
                "vi": "tập dượt, diễn tập",
                "ipa": "/rɪˈhɜːrs/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "polished",
                "vi": "chỉn chu, trau chuốt",
                "ipa": "/ˈpɑːlɪʃt/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "audience",
                "vi": "khán giả, người nghe",
                "ipa": "/ˈɔːdiəns/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "stage",
                "vi": "sân khấu, bục phát biểu",
                "ipa": "/steɪdʒ/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "pressure",
                "vi": "áp lực",
                "ipa": "/ˈpreʃər/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "tremble",
                "vi": "run rẩy (tay, giọng nói)",
                "ipa": "/ˈtrembl/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "hold back",
                "vi": "kìm nén lại",
                "ipa": "/hoʊld bæk/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "blank",
                "vi": "trống rỗng (đầu óc)",
                "ipa": "/blæŋk/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "drop out",
                "vi": "rút lui, bỏ cuộc giữa chừng",
                "ipa": "/drɑːp aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "rely on",
                "vi": "tin tưởng, dựa vào",
                "ipa": "/rɪˈlaɪ ɑːn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "advice",
                "vi": "lời khuyên",
                "ipa": "/ədˈvaɪs/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "figure on",
                "vi": "trông cậy vào, tin chắc vào",
                "ipa": "/ˈfɪɡjər ɑːn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "reassure",
                "vi": "trấn an, làm yên lòng",
                "ipa": "/ˌriːəˈʃʊr/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "inhale",
                "vi": "hít vào",
                "ipa": "/ɪnˈheɪl/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "courage",
                "vi": "lòng dũng cảm, sự can đảm",
                "ipa": "/ˈkɜːrɪdʒ/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "stand up",
                "vi": "đứng dậy, bước lên",
                "ipa": "/stænd ʌp/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "podium",
                "vi": "bục phát biểu",
                "ipa": "/ˈpoʊdiəm/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "spotlight",
                "vi": "ánh đèn sân khấu",
                "ipa": "/ˈspɑːtlaɪt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "speak up",
                "vi": "nói to rõ lên",
                "ipa": "/spiːk ʌp/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "distinct",
                "vi": "rành mạch, rõ ràng",
                "ipa": "/dɪˈstɪŋkt/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "posture",
                "vi": "tư thế (đứng, ngồi)",
                "ipa": "/ˈpɑːstʃər/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "hold up",
                "vi": "giơ lên (cho mọi người xem)",
                "ipa": "/hoʊld ʌp/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "gesture",
                "vi": "cử chỉ (tay)",
                "ipa": "/ˈdʒestʃər/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "bring out",
                "vi": "làm nổi bật, khơi dậy",
                "ipa": "/brɪŋ aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "engaging",
                "vi": "lôi cuốn, thu hút",
                "ipa": "/ɪnˈɡeɪdʒɪŋ/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "convey",
                "vi": "truyền đạt (thông điệp)",
                "ipa": "/kənˈveɪ/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "get through",
                "vi": "hoàn thành trọn vẹn, vượt qua",
                "ipa": "/ɡet θruː/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "smoothly",
                "vi": "trôi chảy, suôn sẻ",
                "ipa": "/ˈsmuːðli/",
                "pos": "adv",
                "type": "word"
            },
            {
                "term": "call out",
                "vi": "gọi tên, mời phát biểu",
                "ipa": "/kɔːl aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "clarify",
                "vi": "làm rõ, giải thích thêm",
                "ipa": "/ˈklærəfaɪ/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "applause",
                "vi": "tràng pháo tay",
                "ipa": "/əˈplɔːz/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "give out",
                "vi": "phát ra, phân phát",
                "ipa": "/ɡɪv aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "fill out",
                "vi": "điền vào (biểu mẫu)",
                "ipa": "/fɪl aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "compliment",
                "vi": "lời khen ngợi",
                "ipa": "/ˈkɑːmplɪmənt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "overcome",
                "vi": "vượt qua (nỗi sợ, trở ngại)",
                "ipa": "/ˌoʊvərˈkʌm/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "milestone",
                "vi": "cột mốc đáng nhớ",
                "ipa": "/ˈmaɪlstoʊn/",
                "pos": "n",
                "type": "word"
            }
        ],
        "storySegments": [
            {
                "id": "s1",
                "role": "story",
                "en": "Every quarter, Linh writes a short speech with a clear outline and goes over her script aloud in front of the mirror. She dresses up in a formal white shirt and rehearses until her slides look truly polished.",
                "vi": "Mỗi quý, Linh viết một bài phát biểu ngắn có dàn ý rõ ràng và ôn kỹ kịch bản thành tiếng trước gương. Cô ăn mặc chỉnh tề với chiếc áo sơ mi trắng trang trọng rồi tập dượt đến khi trang chiếu thật chỉn chu.",
                "start": 0.0,
                "end": 16.25
            },
            {
                "id": "s2",
                "role": "story",
                "en": "Because she is naturally shy, seeing a big audience near the bright stage makes her feel frightened under pressure. Her palms turn cold, her hands tremble, and she holds back worry, afraid her mind will go blank and make her drop out!",
                "vi": "Vì vốn tính nhút nhát, nhìn thấy đông khán giả quanh sân khấu sáng đèn khiến cô thấy sợ hãi dưới áp lực. Lòng bàn tay cô lạnh ngắt, đôi tay run rẩy và cô phải kìm nén nỗi lo, sợ đầu óc trống rỗng khiến mình rút lui!",
                "start": 17.0,
                "end": 35.95
            },
            {
                "id": "s3",
                "role": "story",
                "en": "Thankfully, Linh always relies on Nam for calm advice and figures on her friends' warm support in the front row. Nam reassures her with one simple tip: inhale slowly, exhale tension, find a familiar smile, and step forward with courage.",
                "vi": "May thay, Linh luôn tin tưởng lời khuyên điềm tĩnh của Nam và trông cậy vào sự ủng hộ ấm áp của bạn bè ở hàng ghế đầu. Nam trấn an cô bằng một mẹo nhỏ: hít vào thật chậm, thở ra căng thẳng, tìm một nụ cười thân quen và bước lên đầy can đảm.",
                "start": 36.7,
                "end": 59.27
            },
            {
                "id": "s4",
                "role": "story",
                "en": "When the host announces her name, Linh stands up and calmly approaches the wooden podium under the spotlight. She smiles to greet the hall, speaks up with clear volume, and pronounces every word in a steady, distinct tone.",
                "vi": "Khi người dẫn chương trình xướng tên, Linh đứng dậy và bình tĩnh tiến đến bục phát biểu gỗ dưới ánh đèn sân khấu. Cô mỉm cười chào cả hội trường, nói to rõ ràng và phát âm từng từ với giọng điệu vững vàng, rành mạch.",
                "start": 60.02,
                "end": 78.18
            },
            {
                "id": "s5",
                "role": "story",
                "en": "She keeps tall posture, holds up one clear photo to highlight her idea, and only glances briefly at her notes. Her natural gestures bring out an engaging story that conveys her message well, and listeners nod as her confident gaze sweeps the room.",
                "vi": "Cô giữ tư thế đứng thẳng, giơ lên một bức ảnh rõ nét để nhấn mạnh ý chính và chỉ liếc nhanh ghi chú. Cử chỉ tự nhiên của cô làm nổi bật câu chuyện lôi cuốn truyền đạt trọn thông điệp, khiến khán giả gật đầu khi ánh nhìn tự tin của cô lướt khắp phòng.",
                "start": 78.93,
                "end": 98.85
            },
            {
                "id": "s6",
                "role": "story",
                "en": "Linh gets through every section smoothly with a fluent flow and emphasizes her main takeaway. When curious guests raise their hands, she calls out each person warmly, clarifies one step, responds with helpful examples, and smiles to conclude her talk.",
                "vi": "Linh hoàn thành trọn vẹn từng phần một cách trôi chảy với mạch nói lưu loát và nhấn mạnh thông điệp cốt lõi. Khi những vị khách tò mò giơ tay, cô vui vẻ gọi tên từng người, làm rõ một bước, phản hồi bằng ví dụ hữu ích rồi mỉm cười khép lại bài nói.",
                "start": 99.6,
                "end": 119.48
            },
            {
                "id": "s7",
                "role": "story",
                "en": "Warm applause fills the hall while Lan claps the loudest! Afterwards, Linh gives out short summary cards for guests to fill out feedback, receives kind compliments and praise, and feels truly proud of overcoming her fear to reach a big personal growth milestone!",
                "vi": "Tràng pháo tay ấm áp vang khắp hội trường trong khi Lan vỗ tay to nhất! Sau đó, Linh phát những thẻ tóm tắt ngắn để khách điền góp ý, đón nhận bao lời khen chân thành và thấy thật tự hào vì đã vượt qua nỗi sợ để chạm cột mốc trưởng thành lớn!",
                "start": 120.23,
                "end": 142.2
            }
        ],
        "qaSegments": [
            {
                "id": "qa_01",
                "role": "story",
                "en": "Every quarter, Linh writes a short speech with a clear outline and goes over her script aloud in front of the mirror. She dresses up in a formal white shirt and rehearses until her slides look truly polished.",
                "vi": "Mỗi quý, Linh viết một bài phát biểu ngắn có dàn ý rõ ràng và ôn kỹ kịch bản thành tiếng trước gương. Cô ăn mặc chỉnh tề với chiếc áo sơ mi trắng trang trọng rồi tập dượt đến khi trang chiếu thật chỉn chu.",
                "start": 0.0,
                "end": 16.25
            },
            {
                "id": "qa_02",
                "role": "question",
                "en": "How does Linh go over her script before the company event?",
                "vi": "Linh ôn kỹ kịch bản bằng cách nào trước sự kiện công ty?",
                "pauseAfter": 3.0,
                "start": 17.0,
                "end": 20.62,
                "pauseEnd": 23.62
            },
            {
                "id": "qa_03",
                "role": "answer",
                "en": "Aloud in front of the mirror! She goes over her script aloud in front of the mirror.",
                "vi": "Đọc thành tiếng trước gương! Cô ôn kỹ kịch bản thành tiếng trước gương.",
                "start": 23.62,
                "end": 28.87
            },
            {
                "id": "qa_04",
                "role": "question",
                "en": "Does she dress up in soft cotton pajamas for her formal speech?",
                "vi": "Cô ấy có mặc đồ ngủ vải bông mềm cho bài phát biểu trang trọng không?",
                "pauseAfter": 3.0,
                "start": 29.62,
                "end": 33.85,
                "pauseEnd": 36.85
            },
            {
                "id": "qa_05",
                "role": "answer",
                "en": "Haha, no! Not pajamas! She dresses up in a formal white shirt.",
                "vi": "Haha, không! Đâu phải đồ ngủ! Cô mặc chiếc áo sơ mi trắng trang trọng.",
                "start": 36.85,
                "end": 42.75
            },
            {
                "id": "qa_06",
                "role": "story",
                "en": "Because she is naturally shy, seeing a big audience near the bright stage makes her feel frightened under pressure. Her palms turn cold, her hands tremble, and she holds back worry, afraid her mind will go blank and make her drop out!",
                "vi": "Vì vốn tính nhút nhát, nhìn thấy đông khán giả quanh sân khấu sáng đèn khiến cô thấy sợ hãi dưới áp lực. Lòng bàn tay cô lạnh ngắt, đôi tay run rẩy và cô phải kìm nén nỗi lo, sợ đầu óc trống rỗng khiến mình rút lui!",
                "start": 43.75,
                "end": 62.7
            },
            {
                "id": "qa_07",
                "role": "question",
                "en": "Why does seeing a big audience make Linh feel frightened?",
                "vi": "Vì sao nhìn thấy đông khán giả khiến Linh cảm thấy sợ hãi?",
                "pauseAfter": 3.0,
                "start": 63.45,
                "end": 67.12,
                "pauseEnd": 70.12
            },
            {
                "id": "qa_08",
                "role": "answer",
                "en": "Because she is naturally shy and feels a lot of pressure near the bright stage.",
                "vi": "Vì bản tính cô vốn nhút nhát và cảm thấy nhiều áp lực trước sân khấu sáng đèn.",
                "start": 70.12,
                "end": 75.55
            },
            {
                "id": "qa_09",
                "role": "question",
                "en": "What is she afraid might happen to her mind on stage?",
                "vi": "Cô ấy sợ điều gì có thể xảy ra với đầu óc mình trên sân khấu?",
                "pauseAfter": 3.0,
                "start": 76.3,
                "end": 79.92,
                "pauseEnd": 82.92
            },
            {
                "id": "qa_10",
                "role": "answer",
                "en": "She is afraid her mind will go blank and make her drop out!",
                "vi": "Cô sợ đầu óc mình sẽ trống rỗng và khiến cô phải rút lui!",
                "start": 82.92,
                "end": 86.5
            },
            {
                "id": "qa_11",
                "role": "story",
                "en": "Thankfully, Linh always relies on Nam for calm advice and figures on her friends' warm support in the front row. Nam reassures her with one simple tip: inhale slowly, exhale tension, find a familiar smile, and step forward with courage.",
                "vi": "May thay, Linh luôn tin tưởng lời khuyên điềm tĩnh của Nam và trông cậy vào sự ủng hộ ấm áp của bạn bè ở hàng ghế đầu. Nam trấn an cô bằng một mẹo nhỏ: hít vào thật chậm, thở ra căng thẳng, tìm một nụ cười thân quen và bước lên đầy can đảm.",
                "start": 87.5,
                "end": 110.07
            },
            {
                "id": "qa_12",
                "role": "question",
                "en": "Who does Linh always rely on for calm advice?",
                "vi": "Linh luôn tin tưởng ai để xin lời khuyên điềm tĩnh?",
                "pauseAfter": 3.0,
                "start": 110.82,
                "end": 114.26,
                "pauseEnd": 117.26
            },
            {
                "id": "qa_13",
                "role": "answer",
                "en": "Nam! She relies on Nam for calm advice and figures on her friends' support in the front row.",
                "vi": "Nam! Cô tin tưởng lời khuyên điềm tĩnh của Nam và trông cậy vào sự ủng hộ của bạn bè ở hàng đầu.",
                "start": 117.26,
                "end": 125.2
            },
            {
                "id": "qa_14",
                "role": "question",
                "en": "What simple tip does Nam use to reassure her?",
                "vi": "Nam dùng mẹo đơn giản nào để trấn an cô ấy?",
                "pauseAfter": 3.0,
                "start": 125.95,
                "end": 129.06,
                "pauseEnd": 132.06
            },
            {
                "id": "qa_15",
                "role": "answer",
                "en": "Inhale slowly, exhale tension, find a familiar smile, and step forward with courage!",
                "vi": "Hít vào chậm rãi, thở ra căng thẳng, tìm một nụ cười thân quen và bước lên đầy can đảm!",
                "start": 132.06,
                "end": 139.68
            },
            {
                "id": "qa_16",
                "role": "story",
                "en": "When the host announces her name, Linh stands up and calmly approaches the wooden podium under the spotlight. She smiles to greet the hall, speaks up with clear volume, and pronounces every word in a steady, distinct tone.",
                "vi": "Khi người dẫn chương trình xướng tên, Linh đứng dậy và bình tĩnh tiến đến bục phát biểu gỗ dưới ánh đèn sân khấu. Cô mỉm cười chào cả hội trường, nói to rõ ràng và phát âm từng từ với giọng điệu vững vàng, rành mạch.",
                "start": 140.68,
                "end": 158.84
            },
            {
                "id": "qa_17",
                "role": "question",
                "en": "Does Linh run away when the host announces her name?",
                "vi": "Linh có bỏ chạy khi người dẫn chương trình xướng tên mình không?",
                "pauseAfter": 3.0,
                "start": 159.59,
                "end": 163.17,
                "pauseEnd": 166.17
            },
            {
                "id": "qa_18",
                "role": "answer",
                "en": "No! She stands up and calmly approaches the wooden podium under the spotlight.",
                "vi": "Không! Cô đứng dậy và bình tĩnh tiến đến bục gỗ dưới ánh đèn sân khấu.",
                "start": 166.17,
                "end": 171.79
            },
            {
                "id": "qa_19",
                "role": "question",
                "en": "How does she speak and pronounce every word?",
                "vi": "Cô ấy nói và phát âm từng từ như thế nào?",
                "pauseAfter": 3.0,
                "start": 172.54,
                "end": 175.09,
                "pauseEnd": 178.09
            },
            {
                "id": "qa_20",
                "role": "answer",
                "en": "She speaks up with clear volume and pronounces every word in a steady, distinct tone!",
                "vi": "Cô nói to rõ âm lượng và phát âm từng từ với giọng vững vàng, rành mạch!",
                "start": 178.09,
                "end": 184.36
            },
            {
                "id": "qa_21",
                "role": "story",
                "en": "She keeps tall posture, holds up one clear photo to highlight her idea, and only glances briefly at her notes. Her natural gestures bring out an engaging story that conveys her message well, and listeners nod as her confident gaze sweeps the room.",
                "vi": "Cô giữ tư thế đứng thẳng, giơ lên một bức ảnh rõ nét để nhấn mạnh ý chính và chỉ liếc nhanh ghi chú. Cử chỉ tự nhiên của cô làm nổi bật câu chuyện lôi cuốn truyền đạt trọn thông điệp, khiến khán giả gật đầu khi ánh nhìn tự tin của cô lướt khắp phòng.",
                "start": 185.36,
                "end": 205.28
            },
            {
                "id": "qa_22",
                "role": "question",
                "en": "What does Linh hold up to highlight her idea?",
                "vi": "Linh giơ thứ gì lên để nhấn mạnh ý tưởng của mình?",
                "pauseAfter": 3.0,
                "start": 206.03,
                "end": 208.96,
                "pauseEnd": 211.96
            },
            {
                "id": "qa_23",
                "role": "answer",
                "en": "One clear photo! She holds up one clear photo and only glances briefly at her notes.",
                "vi": "Một bức ảnh rõ nét! Cô giơ một bức ảnh rõ nét lên và chỉ liếc nhanh ghi chú.",
                "start": 211.96,
                "end": 218.28
            },
            {
                "id": "qa_24",
                "role": "question",
                "en": "Do the listeners fall asleep during her engaging story?",
                "vi": "Khán giả có ngủ gật trong lúc cô kể câu chuyện lôi cuốn không?",
                "pauseAfter": 3.0,
                "start": 219.03,
                "end": 222.75,
                "pauseEnd": 225.75
            },
            {
                "id": "qa_25",
                "role": "answer",
                "en": "Not at all! Listeners nod in agreement because her natural gestures bring out an engaging story!",
                "vi": "Chẳng hề! Khán giả gật đầu đồng tình vì cử chỉ tự nhiên của cô làm câu chuyện thật lôi cuốn!",
                "start": 225.75,
                "end": 235.32
            },
            {
                "id": "qa_26",
                "role": "story",
                "en": "Linh gets through every section smoothly with a fluent flow and emphasizes her main takeaway. When curious guests raise their hands, she calls out each person warmly, clarifies one step, responds with helpful examples, and smiles to conclude her talk.",
                "vi": "Linh hoàn thành trọn vẹn từng phần một cách trôi chảy với mạch nói lưu loát và nhấn mạnh thông điệp cốt lõi. Khi những vị khách tò mò giơ tay, cô vui vẻ gọi tên từng người, làm rõ một bước, phản hồi bằng ví dụ hữu ích rồi mỉm cười khép lại bài nói.",
                "start": 236.32,
                "end": 256.2
            },
            {
                "id": "qa_27",
                "role": "question",
                "en": "Does Linh get through every section smoothly?",
                "vi": "Linh có hoàn thành trọn vẹn từng phần một cách suôn sẻ không?",
                "pauseAfter": 3.0,
                "start": 256.95,
                "end": 259.64,
                "pauseEnd": 262.64
            },
            {
                "id": "qa_28",
                "role": "answer",
                "en": "Yes! She gets through every section smoothly with a fluent flow.",
                "vi": "Có! Cô hoàn thành trọn vẹn từng phần rất suôn sẻ với mạch nói lưu loát.",
                "start": 262.64,
                "end": 267.66
            },
            {
                "id": "qa_29",
                "role": "question",
                "en": "What does she do when curious guests raise their hands?",
                "vi": "Cô ấy làm gì khi những vị khách tò mò giơ tay?",
                "pauseAfter": 3.0,
                "start": 268.41,
                "end": 272.22,
                "pauseEnd": 275.22
            },
            {
                "id": "qa_30",
                "role": "answer",
                "en": "She calls out each person warmly, clarifies one step, and responds with helpful examples!",
                "vi": "Cô vui vẻ gọi tên từng người, làm rõ một bước và phản hồi bằng những ví dụ hữu ích!",
                "start": 275.22,
                "end": 282.88
            },
            {
                "id": "qa_31",
                "role": "story",
                "en": "Warm applause fills the hall while Lan claps the loudest! Afterwards, Linh gives out short summary cards for guests to fill out feedback, receives kind compliments and praise, and feels truly proud of overcoming her fear to reach a big personal growth milestone!",
                "vi": "Tràng pháo tay ấm áp vang khắp hội trường trong khi Lan vỗ tay to nhất! Sau đó, Linh phát những thẻ tóm tắt ngắn để khách điền góp ý, đón nhận bao lời khen chân thành và thấy thật tự hào vì đã vượt qua nỗi sợ để chạm cột mốc trưởng thành lớn!",
                "start": 283.88,
                "end": 305.85
            },
            {
                "id": "qa_32",
                "role": "question",
                "en": "Why does Linh feel truly proud after receiving warm applause and compliments?",
                "vi": "Vì sao Linh cảm thấy thật tự hào sau khi nhận tràng pháo tay ấm áp và nhiều lời khen?",
                "pauseAfter": 3.0,
                "start": 306.6,
                "end": 312.96,
                "pauseEnd": 315.96
            },
            {
                "id": "qa_33",
                "role": "answer",
                "en": "Because she overcame her fear and reached a big personal growth milestone! Brilliant job!",
                "vi": "Vì cô ấy đã vượt qua nỗi sợ và chạm tới cột mốc trưởng thành lớn! Xuất sắc lắm!",
                "start": 315.96,
                "end": 323.11
            }
        ],
        "storyDurationSec": 145.19,
        "qaDurationSec": 326.08,
        "povs": [
            {
                "key": "present",
                "label": "Hiện tại",
                "badge": "Thói quen",
                "timeMarker": "Every quarter",
                "grammarNote": "Hiện tại đơn • Động từ thêm -s/-es với ngôi She/Linh và Nam",
                "useDefaultStory": true
            },
            {
                "key": "past",
                "label": "Quá khứ",
                "badge": "Thứ Sáu trước",
                "timeMarker": "Last Friday",
                "grammarNote": "Quá khứ đơn • Động từ chia V2/V-ed (wrote, went, held, stood, spoke, brought, got, gave...)",
                "audioReady": true,
                "audio": "./audio/ministories/w11_pov_past.mp3",
                "durationSec": 140.18,
                "segments": [
                    {
                        "id": "p1",
                        "role": "story",
                        "en": "Last Friday, Linh wrote a short speech with a clear outline and went over her script aloud in front of the mirror. She dressed up in a formal white shirt and rehearsed until her slides looked truly polished.",
                        "vi": "Thứ Sáu trước, Linh đã viết bài phát biểu ngắn có dàn ý rõ ràng và ôn kỹ kịch bản thành tiếng trước gương. Cô mặc áo sơ mi trắng trang trọng rồi tập dượt đến khi trang chiếu thật chỉn chu.",
                        "changes": [
                            "Last Friday",
                            "wrote",
                            "went over",
                            "dressed up",
                            "rehearsed",
                            "looked"
                        ],
                        "start": 0.0,
                        "end": 14.77
                    },
                    {
                        "id": "p2",
                        "role": "story",
                        "en": "Because she was naturally shy, seeing a big audience near the bright stage made her feel frightened under pressure. Her palms turned cold, her hands trembled, and she held back worry, afraid her mind would go blank and make her drop out!",
                        "vi": "Vì vốn tính nhút nhát, nhìn thấy đông khán giả quanh sân khấu khiến cô thấy sợ hãi dưới áp lực. Lòng bàn tay cô lạnh ngắt, đôi tay run rẩy và cô cố kìm nỗi lo, sợ đầu óc trống rỗng khiến mình rút lui!",
                        "changes": [
                            "was",
                            "made",
                            "turned",
                            "trembled",
                            "held back",
                            "would go"
                        ],
                        "start": 15.52,
                        "end": 34.14
                    },
                    {
                        "id": "p3",
                        "role": "story",
                        "en": "Thankfully, Linh relied on Nam for calm advice and figured on her friends' warm support in the front row. Nam reassured her with one simple tip: inhale slowly, exhale tension, find a familiar smile, and step forward with courage.",
                        "vi": "May thay, Linh đã tin tưởng lời khuyên điềm tĩnh của Nam và trông cậy vào sự ủng hộ ấm áp của bạn bè ở hàng đầu. Nam trấn an cô bằng một mẹo nhỏ: hít chậm, thở ra căng thẳng, tìm một nụ cười thân quen và bước lên đầy can đảm.",
                        "changes": [
                            "relied on",
                            "figured on",
                            "reassured"
                        ],
                        "start": 34.89,
                        "end": 56.67
                    },
                    {
                        "id": "p4",
                        "role": "story",
                        "en": "When the host announced her name, Linh stood up and calmly approached the wooden podium under the spotlight. She smiled to greet the hall, spoke up with clear volume, and pronounced every word in a steady, distinct tone.",
                        "vi": "Khi người dẫn chương trình xướng tên, Linh đã đứng dậy và bình tĩnh tiến đến bục gỗ dưới ánh đèn sân khấu. Cô mỉm cười chào hội trường, nói to rõ và phát âm từng từ với giọng điệu vững vàng, rành mạch.",
                        "changes": [
                            "announced",
                            "stood up",
                            "approached",
                            "smiled",
                            "spoke up",
                            "pronounced"
                        ],
                        "start": 57.42,
                        "end": 73.49
                    },
                    {
                        "id": "p5",
                        "role": "story",
                        "en": "She kept tall posture, held up one clear photo to highlight her idea, and only glanced briefly at her notes. Her natural gestures brought out an engaging story that conveyed her message well, and listeners nodded as her confident gaze swept the room.",
                        "vi": "Cô giữ tư thế thẳng, giơ một bức ảnh rõ nét để nhấn mạnh ý chính và chỉ liếc nhanh ghi chú. Cử chỉ tự nhiên của cô đã làm nổi bật câu chuyện lôi cuốn truyền đạt trọn thông điệp, khiến khán giả gật đầu theo ánh nhìn tự tin của cô.",
                        "changes": [
                            "kept",
                            "held up",
                            "glanced",
                            "brought out",
                            "conveyed",
                            "nodded",
                            "swept"
                        ],
                        "start": 74.24,
                        "end": 94.21
                    },
                    {
                        "id": "p6",
                        "role": "story",
                        "en": "Linh got through every section smoothly with a fluent flow and emphasized her main takeaway. When curious guests raised their hands, she called out each person warmly, clarified one step, responded with helpful examples, and smiled to conclude her talk.",
                        "vi": "Linh đã hoàn thành từng phần trôi chảy với mạch nói lưu loát và nhấn mạnh thông điệp chính. Khi khách tò mò giơ tay, cô vui vẻ gọi tên từng người, làm rõ một bước, phản hồi bằng ví dụ hữu ích rồi mỉm cười khép lại bài nói.",
                        "changes": [
                            "got through",
                            "emphasized",
                            "raised",
                            "called out",
                            "clarified",
                            "responded",
                            "smiled"
                        ],
                        "start": 94.96,
                        "end": 116.0
                    },
                    {
                        "id": "p7",
                        "role": "story",
                        "en": "Warm applause filled the hall while Lan clapped the loudest! Afterwards, Linh gave out short summary cards for guests to fill out feedback, received kind compliments and praise, and felt truly proud of overcoming her fear to reach a big personal growth milestone!",
                        "vi": "Tràng pháo tay ấm áp đã vang khắp hội trường trong khi Lan vỗ tay to nhất! Sau đó, Linh phát thẻ tóm tắt để khách điền góp ý, nhận bao lời khen chân thành và thấy thật tự hào khi vượt qua nỗi sợ để chạm cột mốc trưởng thành lớn!",
                        "changes": [
                            "filled",
                            "clapped",
                            "gave out",
                            "received",
                            "felt"
                        ],
                        "start": 116.75,
                        "end": 137.18
                    }
                ]
            },
            {
                "key": "future",
                "label": "Tương lai",
                "badge": "Tháng tới",
                "timeMarker": "Next month",
                "grammarNote": "Tương lai đơn • will + động từ nguyên mẫu",
                "audioReady": true,
                "audio": "./audio/ministories/w11_pov_future.mp3",
                "durationSec": 142.87,
                "segments": [
                    {
                        "id": "f1",
                        "role": "story",
                        "en": "Next month, Linh will write a short speech with a clear outline and go over her script aloud in front of the mirror. She will dress up in a formal white shirt and rehearse until her slides look truly polished.",
                        "vi": "Tháng tới, Linh sẽ viết bài phát biểu ngắn có dàn ý rõ ràng và ôn kỹ kịch bản thành tiếng trước gương. Cô sẽ mặc áo sơ mi trắng trang trọng rồi tập dượt đến khi trang chiếu thật chỉn chu.",
                        "changes": [
                            "Next month",
                            "will write",
                            "go over",
                            "will dress up",
                            "rehearse"
                        ],
                        "start": 0.0,
                        "end": 15.05
                    },
                    {
                        "id": "f2",
                        "role": "story",
                        "en": "Because she is naturally shy, seeing a big audience near the bright stage will make her feel frightened under pressure. Her palms will turn cold, her hands will tremble, and she will hold back worry, afraid her mind might go blank and make her drop out!",
                        "vi": "Vì vốn tính nhút nhát, nhìn thấy đông khán giả quanh sân khấu sẽ khiến cô thấy sợ hãi dưới áp lực. Lòng bàn tay cô sẽ lạnh ngắt, đôi tay sẽ run và cô sẽ cố kìm nỗi lo, sợ đầu óc trống rỗng khiến mình rút lui!",
                        "changes": [
                            "will make",
                            "will turn",
                            "will tremble",
                            "will hold back"
                        ],
                        "start": 15.8,
                        "end": 34.93
                    },
                    {
                        "id": "f3",
                        "role": "story",
                        "en": "Thankfully, Linh will rely on Nam for calm advice and figure on her friends' warm support in the front row. Nam will reassure her with one simple tip: inhale slowly, exhale tension, find a familiar smile, and step forward with courage.",
                        "vi": "May thay, Linh sẽ tin tưởng lời khuyên điềm tĩnh của Nam và trông cậy vào sự ủng hộ của bạn bè ở hàng đầu. Nam sẽ trấn an cô bằng một mẹo nhỏ: hít chậm, thở ra căng thẳng, tìm một nụ cười thân quen và bước lên đầy can đảm.",
                        "changes": [
                            "will rely on",
                            "figure on",
                            "will reassure"
                        ],
                        "start": 35.68,
                        "end": 55.7
                    },
                    {
                        "id": "f4",
                        "role": "story",
                        "en": "When the host announces her name, Linh will stand up and calmly approach the wooden podium under the spotlight. She will smile to greet the hall, speak up with clear volume, and pronounce every word in a steady, distinct tone.",
                        "vi": "Khi người dẫn chương trình xướng tên, Linh sẽ đứng dậy và bình tĩnh tiến đến bục gỗ dưới ánh đèn sân khấu. Cô sẽ mỉm cười chào hội trường, nói to rõ và phát âm từng từ với giọng điệu vững vàng, rành mạch.",
                        "changes": [
                            "will stand up",
                            "approach",
                            "will smile",
                            "speak up",
                            "pronounce"
                        ],
                        "start": 56.45,
                        "end": 73.96
                    },
                    {
                        "id": "f5",
                        "role": "story",
                        "en": "She will keep tall posture, hold up one clear photo to highlight her idea, and only glance briefly at her notes. Her natural gestures will bring out an engaging story that conveys her message well, and listeners will nod as her confident gaze sweeps the room.",
                        "vi": "Cô sẽ giữ tư thế thẳng, giơ một bức ảnh rõ nét để nhấn mạnh ý chính và chỉ liếc nhanh ghi chú. Cử chỉ tự nhiên sẽ làm nổi bật câu chuyện lôi cuốn truyền đạt trọn thông điệp, và khán giả sẽ gật đầu theo ánh nhìn tự tin của cô.",
                        "changes": [
                            "will keep",
                            "hold up",
                            "glance",
                            "will bring out",
                            "will nod"
                        ],
                        "start": 74.71,
                        "end": 95.98
                    },
                    {
                        "id": "f6",
                        "role": "story",
                        "en": "Linh will get through every section smoothly with a fluent flow and emphasize her main takeaway. When curious guests raise their hands, she will call out each person warmly, clarify one step, respond with helpful examples, and smile to conclude her talk.",
                        "vi": "Linh sẽ hoàn thành từng phần trôi chảy với mạch nói lưu loát và nhấn mạnh thông điệp chính. Khi khách tò mò giơ tay, cô sẽ vui vẻ gọi tên từng người, làm rõ một bước, phản hồi bằng ví dụ hữu ích rồi mỉm cười khép lại bài nói.",
                        "changes": [
                            "will get through",
                            "emphasize",
                            "will call out",
                            "clarify",
                            "respond",
                            "smile"
                        ],
                        "start": 96.73,
                        "end": 117.26
                    },
                    {
                        "id": "f7",
                        "role": "story",
                        "en": "Warm applause will fill the hall while Lan claps the loudest! Afterwards, Linh will give out short summary cards for guests to fill out feedback, receive kind compliments and praise, and feel truly proud of overcoming her fear to reach a big personal growth milestone!",
                        "vi": "Tràng pháo tay ấm áp sẽ vang khắp hội trường trong khi Lan vỗ tay to nhất! Sau đó, Linh sẽ phát thẻ tóm tắt để khách điền góp ý, nhận bao lời khen chân thành và thấy thật tự hào khi vượt qua nỗi sợ để chạm cột mốc trưởng thành lớn!",
                        "changes": [
                            "will fill",
                            "will give out",
                            "receive",
                            "feel"
                        ],
                        "start": 118.01,
                        "end": 139.88
                    }
                ]
            }
        ]
    },
    {
        "id": "ms_warmup_week_12",
        "attachTo": "warmup_week_12",
        "week": 12,
        "voiceId": "JBFqnCBsd6RMkjVDRZzb",
        "voiceName": "George (British, Male)",
        "title": "Alex's Hanoi Street Food & Egg Coffee Adventure",
        "titleVi": "Chuyến khám phá bún chả & Cà phê trứng Hà Nội của Alex",
        "subtitle": "Tổng ôn phản xạ Ngày 78–84 • 28 từ cốt lõi & 14 Phrasal Verbs",
        "level": "B1",
        "isPro": false,
        "audioReady": true,
        "audioMainStory": "./audio/ministories/w12_story.mp3",
        "audioListenAnswer": "./audio/ministories/w12_qa.mp3",
        "pauseAfterQuestionSec": 3.0,
        "targetWords": [
            {
                "term": "ask out",
                "vi": "mời đi ăn, rủ đi chơi",
                "ipa": "/æsk aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "authentic",
                "vi": "chuẩn vị, chính gốc",
                "ipa": "/ɔːˈθentɪk/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "cuisine",
                "vi": "ẩm thực",
                "ipa": "/kwɪˈziːn/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "come along",
                "vi": "đi cùng",
                "ipa": "/kʌm əˈlɔːŋ/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "take out",
                "vi": "dẫn đi ăn ngoài, mời đi chơi",
                "ipa": "/teɪk aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "alley",
                "vi": "con ngõ nhỏ, hẻm nhỏ",
                "ipa": "/ˈæli/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "specialty",
                "vi": "món đặc sản",
                "ipa": "/ˈspeʃəlti/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "stool",
                "vi": "ghế đẩu (ghế nhựa thấp)",
                "ipa": "/stuːl/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "vendor",
                "vi": "người bán hàng (quán nhỏ)",
                "ipa": "/ˈvendər/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "come from",
                "vi": "đến từ, xuất thân từ",
                "ipa": "/kʌm frʌm/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "grow up",
                "vi": "lớn lên, trưởng thành",
                "ipa": "/ɡroʊ ʌp/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "culture",
                "vi": "văn hóa",
                "ipa": "/ˈkʌltʃər/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "hospitality",
                "vi": "lòng hiếu khách",
                "ipa": "/ˌhɑːspɪˈtæləti/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "grill",
                "vi": "nướng (trên vỉ than)",
                "ipa": "/ɡrɪl/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "charcoal",
                "vi": "than hoa, than củi",
                "ipa": "/ˈtʃɑːrkoʊl/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "aroma",
                "vi": "hương thơm ngào ngạt",
                "ipa": "/əˈroʊmə/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "bring in",
                "vi": "bưng ra, mang vào phục vụ",
                "ipa": "/brɪŋ ɪn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "tender",
                "vi": "mềm (thịt chín mềm ngon)",
                "ipa": "/ˈtendər/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "dip",
                "vi": "chấm, nhúng (vào nước chấm)",
                "ipa": "/dɪp/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "show off",
                "vi": "trổ tài, thể hiện",
                "ipa": "/ʃoʊ ɔːf/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "utensil",
                "vi": "dụng cụ ăn uống",
                "ipa": "/juːˈtensl/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "clumsy",
                "vi": "vụng về, lóng ngóng",
                "ipa": "/ˈklʌmzi/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "slip",
                "vi": "trượt, tuột khỏi tay",
                "ipa": "/slɪp/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "demonstrate",
                "vi": "làm mẫu, hướng dẫn trực tiếp",
                "ipa": "/ˈdemənstreɪt/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "think of",
                "vi": "nghĩ về, cảm nhận về",
                "ipa": "/θɪŋk əv/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "mouthwatering",
                "vi": "ngon chảy nước miếng, cực hấp dẫn",
                "ipa": "/ˈmaʊθwɔːtərɪŋ/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "give away",
                "vi": "để lộ ra (cảm xúc, bí mật)",
                "ipa": "/ɡɪv əˈweɪ/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "savory",
                "vi": "đậm đà, mặn mà (món mặn)",
                "ipa": "/ˈseɪvəri/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "crunchy",
                "vi": "giòn rụm, giòn tan",
                "ipa": "/ˈkrʌntʃi/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "obsessed",
                "vi": "mê mẩn, phát cuồng vì",
                "ipa": "/əbˈsest/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "drip",
                "vi": "nhỏ giọt (cà phê phin)",
                "ipa": "/drɪp/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "foam",
                "vi": "lớp bọt kem",
                "ipa": "/foʊm/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "creamy",
                "vi": "béo ngậy, mịn như kem",
                "ipa": "/ˈkriːmi/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "savor",
                "vi": "thưởng thức chậm rãi, nhâm nhi",
                "ipa": "/ˈseɪvər/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "take away",
                "vi": "mua mang đi",
                "ipa": "/teɪk əˈweɪ/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "hurry back",
                "vi": "vội quay trở về",
                "ipa": "/ˈhɜːri bæk/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "take apart",
                "vi": "tháo rời, tách ra xem kỹ",
                "ipa": "/teɪk əˈpɑːrt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "filter",
                "vi": "phin lọc, bộ lọc",
                "ipa": "/ˈfɪltər/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "brew",
                "vi": "pha (cà phê, trà)",
                "ipa": "/bruː/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "take up",
                "vi": "bắt đầu (một sở thích mới)",
                "ipa": "/teɪk ʌp/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "passion",
                "vi": "niềm đam mê",
                "ipa": "/ˈpæʃn/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "give back",
                "vi": "đền đáp lại, chia sẻ lại",
                "ipa": "/ɡɪv bæk/",
                "pos": "phr.v",
                "type": "pv"
            }
        ],
        "storySegments": [
            {
                "id": "s1",
                "role": "story",
                "en": "Whenever Alex visits Hanoi, Lan and Nam ask him out to explore authentic local cuisine. He happily comes along as they take him out through a lively, bustling alley to recommend their favorite specialty: bun cha!",
                "vi": "Mỗi khi Alex ghé Hà Nội, Lan và Nam lại mời anh đi khám phá ẩm thực địa phương chuẩn vị. Anh vui vẻ đi cùng khi họ dẫn anh xuyên qua một con ngõ nhộn nhịp để giới thiệu món đặc sản yêu thích: bún chả!",
                "start": 0.0,
                "end": 18.81
            },
            {
                "id": "s2",
                "role": "story",
                "en": "Alex sits on a tiny blue plastic stool while the friendly vendor greets them warmly. He loves sharing where he comes from and how he grew up, and he truly appreciates the fascinating sidewalk culture, local customs, and warm hospitality.",
                "vi": "Alex ngồi xuống chiếc ghế nhựa thấp màu xanh trong lúc cô chủ quán thân thiện niềm nở chào đón. Anh thích kể về nơi mình xuất thân và tuổi thơ lớn lên, đồng thời vô cùng trân trọng văn hóa vỉa hè lôi cuốn, tập quán địa phương và lòng hiếu khách ấm áp.",
                "start": 19.56,
                "end": 39.9
            },
            {
                "id": "s3",
                "role": "story",
                "en": "Right by the entrance, cooks grill fresh pork over hot charcoal until a rich, smoky aroma fills the street. The staff brings in generous portions of tender meat, fresh herbs, and pickled papaya, and Lan shows Alex how to dip soft noodles into the broth.",
                "vi": "Ngay cạnh lối vào, đầu bếp nướng thịt heo tươi trên than hoa rực hồng tới khi mùi khói thơm ngào ngạt lan khắp phố. Nhân viên bưng ra những suất thịt mềm đầy đặn, rau thơm tươi cùng đu đủ muối chua ngọt, rồi Lan chỉ Alex cách nhúng bún mềm vào nước chấm.",
                "start": 40.65,
                "end": 62.34
            },
            {
                "id": "s4",
                "role": "story",
                "en": "Alex politely refuses a fork because he wants to show off his chopstick skills with the local utensil! At first his grip feels awkward, his clumsy fingers struggle to pinch the slippery noodles, and they slip right back into his bowl while Nam patiently demonstrates and Lan watches amused.",
                "vi": "Alex lịch sự từ chối dùng dĩa vì muốn trổ tài cầm đũa theo dụng cụ bản địa! Lúc đầu cách cầm hơi gượng gạo, mấy ngón tay lóng ngóng loay hoay gắp sợi bún trơn tuột rơi ngược lại vào bát trong khi Nam kiên nhẫn làm mẫu còn Lan nhìn cười thích thú.",
                "start": 63.09,
                "end": 86.22
            },
            {
                "id": "s5",
                "role": "story",
                "en": "When Nam asks what he thinks of the mouthwatering food, Alex's wide smile immediately gives away his pure delight! The savory, tangy, mildly spicy broth and crunchy spring rolls satisfy his hunger so well that he becomes obsessed and craves bun cha every weekend.",
                "vi": "Khi Nam hỏi anh cảm thấy món ăn hấp dẫn này thế nào, nụ cười tươi của Alex lập tức để lộ niềm thích thú trọn vẹn! Nước chấm đậm đà chua dịu hơi cay nhẹ cùng nem rán giòn rụm thỏa mãn cơn đói đến mức anh mê mẩn và cuối tuần nào cũng thèm bún chả.",
                "start": 86.97,
                "end": 110.65
            },
            {
                "id": "s6",
                "role": "story",
                "en": "Next, they visit Uncle Hung's cafe to try hot egg coffee, where strong dark coffee drips slowly beneath velvety, creamy foam made from whipped egg yolk. Alex gently swirls the rich layer, savors every sip like a warm dessert, and even buys a cup to take away before he hurries back home.",
                "vi": "Tiếp đó, họ ghé quán chú Hùng thử cà phê trứng nóng, nơi cà phê đen đậm nhỏ giọt chậm rãi bên dưới lớp bọt kem mịn béo đánh từ lòng đỏ trứng. Alex khẽ khuấy đều lớp kem đậm đà, nhâm nhi từng ngụm như món tráng miệng ấm áp rồi mua thêm một ly mang đi trước khi vội quay về nhà.",
                "start": 111.4,
                "end": 135.08
            },
            {
                "id": "s7",
                "role": "story",
                "en": "Inspired by the unique taste, Alex takes apart his new silver phin filter to study the brewing technique and smells freshly roasted beans with sweet condensed milk. He decides to take up Vietnamese coffee brewing as a new passion, determined to master egg coffee and give back by brewing a cup for his friends!",
                "vi": "Được truyền cảm hứng bởi hương vị độc đáo, Alex tháo rời chiếc phin bạc mới để tìm hiểu kỹ thuật pha và ngửi hạt cà phê mới rang cùng sữa đặc ngọt ngào. Anh quyết định bắt đầu niềm đam mê pha cà phê Việt, quyết tâm làm chủ món cà phê trứng để tự tay pha đáp lễ bạn bè!",
                "start": 135.83,
                "end": 161.6
            }
        ],
        "qaSegments": [
            {
                "id": "qa_01",
                "role": "story",
                "en": "Whenever Alex visits Hanoi, Lan and Nam ask him out to explore authentic local cuisine. He happily comes along as they take him out through a lively, bustling alley to recommend their favorite specialty: bun cha!",
                "vi": "Mỗi khi Alex ghé Hà Nội, Lan và Nam lại mời anh đi khám phá ẩm thực địa phương chuẩn vị. Anh vui vẻ đi cùng khi họ dẫn anh xuyên qua một con ngõ nhộn nhịp để giới thiệu món đặc sản yêu thích: bún chả!",
                "start": 0.0,
                "end": 18.81
            },
            {
                "id": "qa_02",
                "role": "question",
                "en": "What do Lan and Nam ask Alex out to explore in Hanoi?",
                "vi": "Lan và Nam mời Alex ra ngoài khám phá điều gì ở Hà Nội?",
                "pauseAfter": 3.0,
                "start": 19.56,
                "end": 23.37,
                "pauseEnd": 26.37
            },
            {
                "id": "qa_03",
                "role": "answer",
                "en": "Authentic local cuisine! They take him out through a lively alley to recommend bun cha.",
                "vi": "Ẩm thực địa phương chuẩn vị! Họ dẫn anh qua con ngõ nhộn nhịp để giới thiệu món bún chả.",
                "start": 26.37,
                "end": 33.01
            },
            {
                "id": "qa_04",
                "role": "question",
                "en": "Do they take him to a quiet space station on the moon?",
                "vi": "Họ có dẫn anh tới một trạm không gian yên tĩnh trên mặt trăng không?",
                "pauseAfter": 3.0,
                "start": 33.76,
                "end": 37.48,
                "pauseEnd": 40.48
            },
            {
                "id": "qa_05",
                "role": "answer",
                "en": "Haha, no! They take him through a lively, bustling alley for Hanoi's favorite specialty: bun cha!",
                "vi": "Haha, không! Họ dẫn anh xuyên qua một con ngõ nhộn nhịp để ăn món đặc sản bún chả Hà Nội!",
                "start": 40.48,
                "end": 49.72
            },
            {
                "id": "qa_06",
                "role": "story",
                "en": "Alex sits on a tiny blue plastic stool while the friendly vendor greets them warmly. He loves sharing where he comes from and how he grew up, and he truly appreciates the fascinating sidewalk culture, local customs, and warm hospitality.",
                "vi": "Alex ngồi xuống chiếc ghế nhựa thấp màu xanh trong lúc cô chủ quán thân thiện niềm nở chào đón. Anh thích kể về nơi mình xuất thân và tuổi thơ lớn lên, đồng thời vô cùng trân trọng văn hóa vỉa hè lôi cuốn, tập quán địa phương và lòng hiếu khách ấm áp.",
                "start": 50.72,
                "end": 71.06
            },
            {
                "id": "qa_07",
                "role": "question",
                "en": "What does Alex sit on at the street food shop?",
                "vi": "Alex ngồi lên cái gì tại quán ăn đường phố?",
                "pauseAfter": 3.0,
                "start": 71.81,
                "end": 74.69,
                "pauseEnd": 77.69
            },
            {
                "id": "qa_08",
                "role": "answer",
                "en": "A tiny blue plastic stool! And the friendly vendor greets them warmly.",
                "vi": "Một chiếc ghế nhựa thấp màu xanh! Và cô chủ quán thân thiện chào đón họ nồng nhiệt.",
                "start": 77.69,
                "end": 84.1
            },
            {
                "id": "qa_09",
                "role": "question",
                "en": "Does Alex appreciate the sidewalk culture and warm hospitality?",
                "vi": "Alex có trân trọng văn hóa vỉa hè và lòng hiếu khách ấm áp không?",
                "pauseAfter": 3.0,
                "start": 84.85,
                "end": 89.31,
                "pauseEnd": 92.31
            },
            {
                "id": "qa_10",
                "role": "answer",
                "en": "Yes! He truly appreciates the fascinating sidewalk culture, local customs, and warm hospitality.",
                "vi": "Có! Anh vô cùng trân trọng văn hóa vỉa hè lôi cuốn, tập quán địa phương và lòng hiếu khách ấm áp.",
                "start": 92.31,
                "end": 100.72
            },
            {
                "id": "qa_11",
                "role": "story",
                "en": "Right by the entrance, cooks grill fresh pork over hot charcoal until a rich, smoky aroma fills the street. The staff brings in generous portions of tender meat, fresh herbs, and pickled papaya, and Lan shows Alex how to dip soft noodles into the broth.",
                "vi": "Ngay cạnh lối vào, đầu bếp nướng thịt heo tươi trên than hoa rực hồng tới khi mùi khói thơm ngào ngạt lan khắp phố. Nhân viên bưng ra những suất thịt mềm đầy đặn, rau thơm tươi cùng đu đủ muối chua ngọt, rồi Lan chỉ Alex cách nhúng bún mềm vào nước chấm.",
                "start": 101.72,
                "end": 123.41
            },
            {
                "id": "qa_12",
                "role": "question",
                "en": "How do the cooks prepare the fresh pork by the entrance?",
                "vi": "Đầu bếp chế biến thịt heo tươi ngay lối vào bằng cách nào?",
                "pauseAfter": 3.0,
                "start": 124.16,
                "end": 127.83,
                "pauseEnd": 130.83
            },
            {
                "id": "qa_13",
                "role": "answer",
                "en": "They grill fresh pork over hot charcoal until a rich, smoky aroma fills the street!",
                "vi": "Họ nướng thịt heo tươi trên than hoa rực hồng tới khi hương khói thơm ngào ngạt lan khắp phố!",
                "start": 130.83,
                "end": 137.05
            },
            {
                "id": "qa_14",
                "role": "question",
                "en": "What does Lan show Alex how to do with the soft noodles?",
                "vi": "Lan chỉ cho Alex làm gì với những sợi bún mềm?",
                "pauseAfter": 3.0,
                "start": 137.8,
                "end": 141.7,
                "pauseEnd": 144.7
            },
            {
                "id": "qa_15",
                "role": "answer",
                "en": "How to dip them into the warm broth along with tender meat and fresh herbs!",
                "vi": "Cách nhúng bún vào bát nước chấm ấm cùng thịt mềm và rau thơm tươi!",
                "start": 144.7,
                "end": 151.2
            },
            {
                "id": "qa_16",
                "role": "story",
                "en": "Alex politely refuses a fork because he wants to show off his chopstick skills with the local utensil! At first his grip feels awkward, his clumsy fingers struggle to pinch the slippery noodles, and they slip right back into his bowl while Nam patiently demonstrates and Lan watches amused.",
                "vi": "Alex lịch sự từ chối dùng dĩa vì muốn trổ tài cầm đũa theo dụng cụ bản địa! Lúc đầu cách cầm hơi gượng gạo, mấy ngón tay lóng ngóng loay hoay gắp sợi bún trơn tuột rơi ngược lại vào bát trong khi Nam kiên nhẫn làm mẫu còn Lan nhìn cười thích thú.",
                "start": 152.2,
                "end": 175.33
            },
            {
                "id": "qa_17",
                "role": "question",
                "en": "Why does Alex politely refuse a fork?",
                "vi": "Tại sao Alex lịch sự từ chối dùng dĩa?",
                "pauseAfter": 3.0,
                "start": 176.08,
                "end": 179.19,
                "pauseEnd": 182.19
            },
            {
                "id": "qa_18",
                "role": "answer",
                "en": "Because he wants to show off his chopstick skills with the local utensil!",
                "vi": "Vì anh ấy muốn trổ tài cầm đũa theo dụng cụ ăn uống địa phương!",
                "start": 182.19,
                "end": 186.83
            },
            {
                "id": "qa_19",
                "role": "question",
                "en": "Do the slippery noodles stay easily on his chopsticks at first?",
                "vi": "Lúc đầu những sợi bún trơn có dễ nằm gọn trên đôi đũa của anh ấy không?",
                "pauseAfter": 3.0,
                "start": 187.58,
                "end": 191.85,
                "pauseEnd": 194.85
            },
            {
                "id": "qa_20",
                "role": "answer",
                "en": "Haha, no! They slip right back into his bowl while Nam patiently demonstrates!",
                "vi": "Haha, không! Chúng tuột rơi ngược lại vào bát trong lúc Nam kiên nhẫn làm mẫu!",
                "start": 194.85,
                "end": 201.96
            },
            {
                "id": "qa_21",
                "role": "story",
                "en": "When Nam asks what he thinks of the mouthwatering food, Alex's wide smile immediately gives away his pure delight! The savory, tangy, mildly spicy broth and crunchy spring rolls satisfy his hunger so well that he becomes obsessed and craves bun cha every weekend.",
                "vi": "Khi Nam hỏi anh cảm thấy món ăn hấp dẫn này thế nào, nụ cười tươi của Alex lập tức để lộ niềm thích thú trọn vẹn! Nước chấm đậm đà chua dịu hơi cay nhẹ cùng nem rán giòn rụm thỏa mãn cơn đói đến mức anh mê mẩn và cuối tuần nào cũng thèm bún chả.",
                "start": 202.96,
                "end": 226.64
            },
            {
                "id": "qa_22",
                "role": "question",
                "en": "What immediately gives away Alex's pure delight?",
                "vi": "Điều gì lập tức để lộ niềm thích thú trọn vẹn của Alex?",
                "pauseAfter": 3.0,
                "start": 227.39,
                "end": 231.38,
                "pauseEnd": 234.38
            },
            {
                "id": "qa_23",
                "role": "answer",
                "en": "His wide smile! Alex's wide smile immediately gives away his pure delight.",
                "vi": "Nụ cười rạng rỡ của anh! Nụ cười tươi lập tức để lộ niềm thích thú trọn vẹn của Alex.",
                "start": 234.38,
                "end": 241.3
            },
            {
                "id": "qa_24",
                "role": "question",
                "en": "Does he dislike the savory broth and crunchy spring rolls?",
                "vi": "Anh ấy có không thích nước chấm đậm đà và nem rán giòn rụm không?",
                "pauseAfter": 3.0,
                "start": 242.05,
                "end": 246.18,
                "pauseEnd": 249.18
            },
            {
                "id": "qa_25",
                "role": "answer",
                "en": "Not at all! He becomes obsessed and craves bun cha every weekend!",
                "vi": "Chẳng hề! Anh ấy mê mẩn và cuối tuần nào cũng thèm bún chả!",
                "start": 249.18,
                "end": 255.17
            },
            {
                "id": "qa_26",
                "role": "story",
                "en": "Next, they visit Uncle Hung's cafe to try hot egg coffee, where strong dark coffee drips slowly beneath velvety, creamy foam made from whipped egg yolk. Alex gently swirls the rich layer, savors every sip like a warm dessert, and even buys a cup to take away before he hurries back home.",
                "vi": "Tiếp đó, họ ghé quán chú Hùng thử cà phê trứng nóng, nơi cà phê đen đậm nhỏ giọt chậm rãi bên dưới lớp bọt kem mịn béo đánh từ lòng đỏ trứng. Alex khẽ khuấy đều lớp kem đậm đà, nhâm nhi từng ngụm như món tráng miệng ấm áp rồi mua thêm một ly mang đi trước khi vội quay về nhà.",
                "start": 256.17,
                "end": 279.85
            },
            {
                "id": "qa_27",
                "role": "question",
                "en": "What is the velvety, creamy foam on top of egg coffee made from?",
                "vi": "Lớp bọt kem mịn béo trên mặt cà phê trứng được làm từ gì?",
                "pauseAfter": 3.0,
                "start": 280.6,
                "end": 284.97,
                "pauseEnd": 287.97
            },
            {
                "id": "qa_28",
                "role": "answer",
                "en": "Whipped egg yolk! And Alex savors every sip like a warm dessert.",
                "vi": "Lòng đỏ trứng đánh bông! Và Alex nhâm nhi từng ngụm như một món tráng miệng ấm áp.",
                "start": 287.97,
                "end": 293.64
            },
            {
                "id": "qa_29",
                "role": "question",
                "en": "Does he buy an extra cup to take away before he hurries back home?",
                "vi": "Anh ấy có mua thêm một ly mang đi trước khi vội về nhà không?",
                "pauseAfter": 3.0,
                "start": 294.39,
                "end": 298.34,
                "pauseEnd": 301.34
            },
            {
                "id": "qa_30",
                "role": "answer",
                "en": "Yes! He loves it so much that he buys a cup to take away before hurrying back home!",
                "vi": "Có! Anh thích đến mức mua thêm một ly mang đi trước khi vội quay về nhà!",
                "start": 301.34,
                "end": 307.33
            },
            {
                "id": "qa_31",
                "role": "story",
                "en": "Inspired by the unique taste, Alex takes apart his new silver phin filter to study the brewing technique and smells freshly roasted beans with sweet condensed milk. He decides to take up Vietnamese coffee brewing as a new passion, determined to master egg coffee and give back by brewing a cup for his friends!",
                "vi": "Được truyền cảm hứng bởi hương vị độc đáo, Alex tháo rời chiếc phin bạc mới để tìm hiểu kỹ thuật pha và ngửi hạt cà phê mới rang cùng sữa đặc ngọt ngào. Anh quyết định bắt đầu niềm đam mê pha cà phê Việt, quyết tâm làm chủ món cà phê trứng để tự tay pha đáp lễ bạn bè!",
                "start": 308.33,
                "end": 334.1
            },
            {
                "id": "qa_32",
                "role": "question",
                "en": "What new passion does Alex decide to take up?",
                "vi": "Alex quyết định bắt đầu niềm đam mê mới nào?",
                "pauseAfter": 3.0,
                "start": 334.85,
                "end": 337.87,
                "pauseEnd": 340.87
            },
            {
                "id": "qa_33",
                "role": "answer",
                "en": "Vietnamese coffee brewing! He wants to master egg coffee and give back by brewing a cup for his friends! Wonderful job!",
                "vi": "Pha cà phê Việt Nam! Anh muốn làm chủ món cà phê trứng và tự tay pha đáp lễ bạn bè! Tuyệt vời lắm!",
                "start": 340.87,
                "end": 351.88
            }
        ],
        "storyDurationSec": 164.61,
        "qaDurationSec": 354.87,
        "povs": [
            {
                "key": "present",
                "label": "Hiện tại",
                "badge": "Thói quen",
                "timeMarker": "Whenever Alex visits Hanoi",
                "grammarNote": "Hiện tại đơn • Động từ thêm -s/-es với ngôi He/She (Alex, Lan, Nam)",
                "useDefaultStory": true
            },
            {
                "key": "past",
                "label": "Quá khứ",
                "badge": "Tối thứ Sáu trước",
                "timeMarker": "Last Friday evening",
                "grammarNote": "Quá khứ đơn • Động từ chia V2/V-ed (came, took, sat, brought, gave, became, bought...)",
                "audioReady": true,
                "audio": "./audio/ministories/w12_pov_past.mp3",
                "durationSec": 161.4,
                "segments": [
                    {
                        "id": "p1",
                        "role": "story",
                        "en": "Last Friday evening, Lan and Nam asked Alex out to explore authentic local cuisine. He happily came along as they took him out through a lively, bustling alley to recommend their favorite specialty: bun cha!",
                        "vi": "Tối thứ Sáu trước, Lan và Nam đã mời Alex đi khám phá ẩm thực địa phương chuẩn vị. Anh vui vẻ đi cùng khi họ dẫn anh xuyên qua con ngõ nhộn nhịp để giới thiệu món đặc sản yêu thích: bún chả!",
                        "changes": [
                            "Last Friday evening",
                            "asked",
                            "came along",
                            "took"
                        ],
                        "start": 0.0,
                        "end": 18.76
                    },
                    {
                        "id": "p2",
                        "role": "story",
                        "en": "Alex sat on a tiny blue plastic stool while the friendly vendor greeted them warmly. He loved sharing where he came from and how he grew up, and he truly appreciated the fascinating sidewalk culture, local customs, and warm hospitality.",
                        "vi": "Alex đã ngồi xuống chiếc ghế nhựa thấp màu xanh trong lúc cô chủ quán niềm nở chào đón. Anh thích kể về quê hương và tuổi thơ lớn lên, đồng thời vô cùng trân trọng văn hóa vỉa hè, tập quán địa phương và lòng hiếu khách ấm áp.",
                        "changes": [
                            "sat",
                            "greeted",
                            "loved",
                            "came from",
                            "appreciated"
                        ],
                        "start": 19.51,
                        "end": 38.88
                    },
                    {
                        "id": "p3",
                        "role": "story",
                        "en": "Right by the entrance, cooks grilled fresh pork over hot charcoal until a rich, smoky aroma filled the street. The staff brought in generous portions of tender meat, fresh herbs, and pickled papaya, and Lan showed Alex how to dip soft noodles into the broth.",
                        "vi": "Ngay lối vào, đầu bếp đã nướng thịt heo tươi trên than hoa rực hồng tới khi mùi khói thơm lan khắp phố. Nhân viên bưng ra những suất thịt mềm đầy đặn, rau thơm và đu đủ muối chua ngọt, rồi Lan chỉ Alex cách nhúng bún vào nước chấm.",
                        "changes": [
                            "grilled",
                            "filled",
                            "brought in",
                            "showed"
                        ],
                        "start": 39.63,
                        "end": 59.92
                    },
                    {
                        "id": "p4",
                        "role": "story",
                        "en": "Alex politely refused a fork because he wanted to show off his chopstick skills with the local utensil! At first his grip felt awkward, his clumsy fingers struggled to pinch the slippery noodles, and they slipped right back into his bowl while Nam patiently demonstrated and Lan watched amused.",
                        "vi": "Alex lịch sự từ chối dùng dĩa vì muốn trổ tài cầm đũa! Lúc đầu tay cầm hơi gượng gạo, mấy ngón tay lóng ngóng loay hoay gắp sợi bún trơn tuột rơi lại vào bát trong khi Nam kiên nhẫn làm mẫu còn Lan nhìn cười thích thú.",
                        "changes": [
                            "refused",
                            "wanted",
                            "felt",
                            "struggled",
                            "slipped",
                            "demonstrated",
                            "watched"
                        ],
                        "start": 60.67,
                        "end": 84.03
                    },
                    {
                        "id": "p5",
                        "role": "story",
                        "en": "When Nam asked what he thought of the mouthwatering food, Alex's wide smile immediately gave away his pure delight! The savory, tangy, mildly spicy broth and crunchy spring rolls satisfied his hunger so well that he became obsessed and craved bun cha every weekend.",
                        "vi": "Khi Nam hỏi anh thấy món ăn hấp dẫn này thế nào, nụ cười tươi của Alex lập tức để lộ niềm thích thú! Nước chấm đậm đà chua dịu hơi cay cùng nem rán giòn rụm thỏa mãn cơn đói đến mức anh mê mẩn và cuối tuần nào cũng thèm bún chả.",
                        "changes": [
                            "asked",
                            "thought of",
                            "gave away",
                            "satisfied",
                            "became",
                            "craved"
                        ],
                        "start": 84.78,
                        "end": 108.09
                    },
                    {
                        "id": "p6",
                        "role": "story",
                        "en": "Next, they visited Uncle Hung's cafe to try hot egg coffee, where strong dark coffee dripped slowly beneath velvety, creamy foam made from whipped egg yolk. Alex gently swirled the rich layer, savored every sip like a warm dessert, and even bought a cup to take away before he hurried back home.",
                        "vi": "Tiếp đó, họ ghé quán chú Hùng thử cà phê trứng nóng, nơi cà phê đen đậm nhỏ giọt chậm rãi dưới lớp bọt kem mịn béo từ lòng đỏ trứng. Alex khẽ khuấy đều, nhâm nhi từng ngụm như món tráng miệng ấm áp rồi mua thêm một ly mang đi trước khi vội về nhà.",
                        "changes": [
                            "visited",
                            "dripped",
                            "swirled",
                            "savored",
                            "bought",
                            "hurried back"
                        ],
                        "start": 108.84,
                        "end": 132.52
                    },
                    {
                        "id": "p7",
                        "role": "story",
                        "en": "Inspired by the unique taste, Alex took apart his new silver phin filter to study the brewing technique and smelled freshly roasted beans with sweet condensed milk. He decided to take up Vietnamese coffee brewing as a new passion, determined to master egg coffee and give back by brewing a cup for his friends!",
                        "vi": "Được truyền cảm hứng bởi hương vị độc đáo, Alex đã tháo rời chiếc phin bạc mới để học kỹ thuật pha và ngửi hạt cà phê mới rang cùng sữa đặc. Anh quyết định bắt đầu niềm đam mê pha cà phê Việt, quyết tâm làm chủ cà phê trứng để pha đáp lễ bạn bè!",
                        "changes": [
                            "took apart",
                            "smelled",
                            "decided"
                        ],
                        "start": 133.27,
                        "end": 158.39
                    }
                ]
            },
            {
                "key": "future",
                "label": "Tương lai",
                "badge": "Tối thứ Sáu tới",
                "timeMarker": "Next Friday evening",
                "grammarNote": "Tương lai đơn • will + động từ nguyên mẫu",
                "audioReady": true,
                "audio": "./audio/ministories/w12_pov_future.mp3",
                "durationSec": 162.7,
                "segments": [
                    {
                        "id": "f1",
                        "role": "story",
                        "en": "Next Friday evening, Lan and Nam will ask Alex out to explore authentic local cuisine. He will happily come along as they take him out through a lively, bustling alley to recommend their favorite specialty: bun cha!",
                        "vi": "Tối thứ Sáu tới, Lan và Nam sẽ mời Alex đi khám phá ẩm thực địa phương chuẩn vị. Anh sẽ vui vẻ đi cùng khi họ dẫn anh xuyên qua con ngõ nhộn nhịp để giới thiệu món đặc sản yêu thích: bún chả!",
                        "changes": [
                            "Next Friday evening",
                            "will ask",
                            "will happily come along"
                        ],
                        "start": 0.0,
                        "end": 17.18
                    },
                    {
                        "id": "f2",
                        "role": "story",
                        "en": "Alex will sit on a tiny blue plastic stool while the friendly vendor greets them warmly. He will love sharing where he comes from and how he grew up, and he will truly appreciate the fascinating sidewalk culture, local customs, and warm hospitality.",
                        "vi": "Alex sẽ ngồi xuống chiếc ghế nhựa thấp màu xanh trong lúc cô chủ quán niềm nở chào đón. Anh sẽ thích kể về quê hương và tuổi thơ lớn lên, đồng thời vô cùng trân trọng văn hóa vỉa hè, tập quán địa phương và lòng hiếu khách ấm áp.",
                        "changes": [
                            "will sit",
                            "will love",
                            "will truly appreciate"
                        ],
                        "start": 17.93,
                        "end": 38.92
                    },
                    {
                        "id": "f3",
                        "role": "story",
                        "en": "Right by the entrance, cooks will grill fresh pork over hot charcoal until a rich, smoky aroma fills the street. The staff will bring in generous portions of tender meat, fresh herbs, and pickled papaya, and Lan will show Alex how to dip soft noodles into the broth.",
                        "vi": "Ngay lối vào, đầu bếp sẽ nướng thịt heo tươi trên than hoa rực hồng tới khi mùi khói thơm lan khắp phố. Nhân viên sẽ bưng ra những suất thịt mềm đầy đặn, rau thơm và đu đủ muối chua ngọt, rồi Lan sẽ chỉ Alex cách nhúng bún vào nước chấm.",
                        "changes": [
                            "will grill",
                            "will bring in",
                            "will show"
                        ],
                        "start": 39.67,
                        "end": 61.5
                    },
                    {
                        "id": "f4",
                        "role": "story",
                        "en": "Alex will politely refuse a fork because he wants to show off his chopstick skills with the local utensil! At first his grip will feel awkward, his clumsy fingers will struggle to pinch the slippery noodles, and they will slip right back into his bowl while Nam patiently demonstrates and Lan watches amused.",
                        "vi": "Alex sẽ lịch sự từ chối dùng dĩa vì muốn trổ tài cầm đũa! Lúc đầu tay cầm sẽ hơi gượng gạo, mấy ngón tay lóng ngóng sẽ loay hoay gắp sợi bún trơn tuột rơi lại vào bát trong khi Nam kiên nhẫn làm mẫu còn Lan nhìn cười thích thú.",
                        "changes": [
                            "will politely refuse",
                            "will feel",
                            "will struggle",
                            "will slip"
                        ],
                        "start": 62.25,
                        "end": 85.05
                    },
                    {
                        "id": "f5",
                        "role": "story",
                        "en": "When Nam asks what he thinks of the mouthwatering food, Alex's wide smile will immediately give away his pure delight! The savory, tangy, mildly spicy broth and crunchy spring rolls will satisfy his hunger so well that he will become obsessed and crave bun cha every weekend.",
                        "vi": "Khi Nam hỏi anh thấy món ăn hấp dẫn này thế nào, nụ cười tươi của Alex sẽ lập tức để lộ niềm thích thú! Nước chấm đậm đà chua dịu hơi cay cùng nem rán giòn rụm sẽ thỏa mãn cơn đói đến mức anh sẽ mê mẩn và cuối tuần nào cũng thèm bún chả.",
                        "changes": [
                            "will immediately give away",
                            "will satisfy",
                            "will become",
                            "crave"
                        ],
                        "start": 85.8,
                        "end": 109.48
                    },
                    {
                        "id": "f6",
                        "role": "story",
                        "en": "Next, they will visit Uncle Hung's cafe to try hot egg coffee, where strong dark coffee drips slowly beneath velvety, creamy foam made from whipped egg yolk. Alex will gently swirl the rich layer, savor every sip like a warm dessert, and even buy a cup to take away before he hurries back home.",
                        "vi": "Tiếp đó, họ sẽ ghé quán chú Hùng thử cà phê trứng nóng, nơi cà phê đen đậm nhỏ giọt chậm rãi dưới lớp bọt kem mịn béo từ lòng đỏ trứng. Alex sẽ khẽ khuấy đều, nhâm nhi từng ngụm như món tráng miệng ấm áp rồi mua thêm một ly mang đi trước khi vội về nhà.",
                        "changes": [
                            "will visit",
                            "will gently swirl",
                            "savor",
                            "buy"
                        ],
                        "start": 110.23,
                        "end": 133.91
                    },
                    {
                        "id": "f7",
                        "role": "story",
                        "en": "Inspired by the unique taste, Alex will take apart his new silver phin filter to study the brewing technique and smell freshly roasted beans with sweet condensed milk. He will decide to take up Vietnamese coffee brewing as a new passion, determined to master egg coffee and give back by brewing a cup for his friends!",
                        "vi": "Được truyền cảm hứng bởi hương vị độc đáo, Alex sẽ tháo rời chiếc phin bạc mới để học kỹ thuật pha và ngửi hạt cà phê mới rang cùng sữa đặc. Anh sẽ quyết định bắt đầu niềm đam mê pha cà phê Việt, quyết tâm làm chủ cà phê trứng để pha đáp lễ bạn bè!",
                        "changes": [
                            "will take apart",
                            "smell",
                            "will decide"
                        ],
                        "start": 134.66,
                        "end": 159.69
                    }
                ]
            }
        ]
    },
    {
        "id": "ms_warmup_week_13",
        "attachTo": "warmup_week_13",
        "week": 13,
        "voiceId": "nf4MCGNSdM0hxM95ZBQR",
        "voiceName": "Sarah Eve (American, Female)",
        "title": "Lan's Midnight Flash Sale & Smart Pause",
        "titleVi": "Đêm săn sale 50% & Cú dừng tay sáng suốt của Lan",
        "subtitle": "Tổng ôn phản xạ Ngày 85–91 • 28 từ cốt lõi & 14 Phrasal Verbs",
        "level": "B1",
        "isPro": false,
        "audioReady": true,
        "audioMainStory": "./audio/ministories/w13_story.mp3",
        "audioListenAnswer": "./audio/ministories/w13_qa.mp3",
        "pauseAfterQuestionSec": 3.0,
        "targetWords": [
            {
                "term": "strict",
                "vi": "nghiêm ngặt, chặt chẽ",
                "ipa": "/strɪkt/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "budget",
                "vi": "ngân sách",
                "ipa": "/ˈbʌdʒɪt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "savings",
                "vi": "tiền tiết kiệm",
                "ipa": "/ˈseɪvɪŋz/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "expense",
                "vi": "khoản chi phí",
                "ipa": "/ɪkˈspens/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "cut back",
                "vi": "cắt giảm bớt (chi tiêu)",
                "ipa": "/kʌt bæk/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "cut down",
                "vi": "giảm bớt, hạn chế",
                "ipa": "/kʌt daʊn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "midnight",
                "vi": "nửa đêm (12 giờ đêm)",
                "ipa": "/ˈmɪdnaɪt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "browse",
                "vi": "lướt xem (sản phẩm, trang web)",
                "ipa": "/braʊz/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "voucher",
                "vi": "phiếu giảm giá",
                "ipa": "/ˈvaʊtʃər/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "go down",
                "vi": "giảm xuống (giá cả)",
                "ipa": "/ɡoʊ daʊn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "come down",
                "vi": "hạ xuống, giảm giá",
                "ipa": "/kʌm daʊn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "bargain",
                "vi": "món hời, đồ mua giá rẻ",
                "ipa": "/ˈbɑːrɡən/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "cart",
                "vi": "giỏ hàng",
                "ipa": "/kɑːrt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "temptation",
                "vi": "sự cám dỗ",
                "ipa": "/tempˈteɪʃn/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "resist",
                "vi": "cưỡng lại, kiềm chế",
                "ipa": "/rɪˈzɪst/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "checkout",
                "vi": "bước thanh toán",
                "ipa": "/ˈtʃekaʊt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "give in",
                "vi": "nhượng bộ, khuất phục (cám dỗ)",
                "ipa": "/ɡɪv ɪn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "go back on",
                "vi": "phá vỡ (lời hứa, cam kết)",
                "ipa": "/ɡoʊ bæk ɑːn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "add up",
                "vi": "cộng dồn lại, tăng dần lên",
                "ipa": "/æd ʌp/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "total",
                "vi": "tổng cộng, tổng số tiền",
                "ipa": "/ˈtoʊtl/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "trap",
                "vi": "cái bẫy",
                "ipa": "/træp/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "overspend",
                "vi": "chi tiêu quá tay",
                "ipa": "/ˌoʊvərˈspend/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "unnecessary",
                "vi": "không cần thiết",
                "ipa": "/ʌnˈnesəseri/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "watch out",
                "vi": "cẩn thận, cảnh giác",
                "ipa": "/wɑːtʃ aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "hesitate",
                "vi": "do dự, chần chừ",
                "ipa": "/ˈhezɪteɪt/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "reconsider",
                "vi": "cân nhắc lại, suy nghĩ lại",
                "ipa": "/ˌriːkənˈsɪdər/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "essential",
                "vi": "thiết yếu, thật sự cần",
                "ipa": "/ɪˈsenʃl/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "make up",
                "vi": "bịa ra (cái cớ, lý do)",
                "ipa": "/meɪk ʌp/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "excuse",
                "vi": "cái cớ, lời biện minh",
                "ipa": "/ɪkˈskjuːs/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "turn back",
                "vi": "quay đầu lại, dừng bước kịp lúc",
                "ipa": "/tɜːrn bæk/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "closet",
                "vi": "tủ quần áo",
                "ipa": "/ˈklɑːzɪt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "clutter",
                "vi": "đồ đạc bừa bộn, dư thừa",
                "ipa": "/ˈklʌtər/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "get rid of",
                "vi": "loại bỏ, dọn bỏ bớt",
                "ipa": "/ɡet rɪd əv/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "donate",
                "vi": "quyên góp, tặng lại",
                "ipa": "/ˈdoʊneɪt/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "go back",
                "vi": "quay trở lại",
                "ipa": "/ɡoʊ bæk/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "quality",
                "vi": "chất lượng",
                "ipa": "/ˈkwɑːləti/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "debt",
                "vi": "khoản nợ",
                "ipa": "/det/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "pay back",
                "vi": "trả lại tiền nợ",
                "ipa": "/peɪ bæk/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "deposit",
                "vi": "gửi tiền vào (tài khoản)",
                "ipa": "/dɪˈpɑːzɪt/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "check up on",
                "vi": "kiểm tra, theo sát lại",
                "ipa": "/tʃek ʌp ɑːn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "priority",
                "vi": "sự ưu tiên",
                "ipa": "/praɪˈɔːrəti/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "fulfilled",
                "vi": "trọn vẹn, mãn nguyện",
                "ipa": "/fʊlˈfɪld/",
                "pos": "adj",
                "type": "word"
            }
        ],
        "storySegments": [
            {
                "id": "s1",
                "role": "story",
                "en": "Every month, Lan sets a strict budget to grow her travel savings and track every daily expense. She tries to cut back on coffee deliveries and cut down on impulse spending so she can afford her dream Japan trip.",
                "vi": "Mỗi tháng, Lan lập một ngân sách nghiêm ngặt để tăng tiền tiết kiệm du lịch và theo dõi mọi khoản chi hằng ngày. Cô cố gắng cắt giảm đơn giao cà phê và hạn chế chi tiêu bốc đồng để đủ tiền cho chuyến đi Nhật mơ ước.",
                "start": 0.0,
                "end": 16.67
            },
            {
                "id": "s2",
                "role": "story",
                "en": "Still, whenever a huge flash promotion starts at midnight, Lan stays awake to browse online stores and collect free-shipping vouchers. She watches prices go down and waits for a fifty-percent jacket to come down into a tempting bargain!",
                "vi": "Thế nhưng, mỗi khi đợt khuyến mãi chớp nhoáng lớn bắt đầu lúc nửa đêm, Lan lại thức canh lướt xem cửa hàng trực tuyến và lưu phiếu miễn phí vận chuyển. Cô nhìn giá giảm xuống và chờ chiếc áo khoác giảm năm mươi phần trăm hạ giá thành món hời khó cưỡng!",
                "start": 17.42,
                "end": 38.18
            },
            {
                "id": "s3",
                "role": "story",
                "en": "Within twenty minutes, she fills her shopping cart with nine appealing items! Late-night temptation is hard to resist, and her thumb hovers right over the checkout button, nearly ready to give in and go back on her savings promise.",
                "vi": "Chỉ trong hai mươi phút, cô chất đầy giỏ hàng với chín món đồ bắt mắt! Cám dỗ lúc nửa đêm thật khó cưỡng lại, và ngón cái của cô lơ lửng ngay trên nút thanh toán, suýt chút nữa đã nhượng bộ và phá vỡ lời hứa tiết kiệm.",
                "start": 38.93,
                "end": 55.23
            },
            {
                "id": "s4",
                "role": "story",
                "en": "Suddenly, Lan notices how those small deals add up fast and push her cart total way too high! She realizes a big discount is a clever trap designed to make shoppers overspend on unnecessary things, so she tells herself to watch out.",
                "vi": "Bỗng nhiên, Lan nhận ra mấy món hời nho nhỏ đó cộng dồn rất nhanh và đẩy tổng giỏ hàng lên cao ngất! Cô hiểu ra mức giảm giá lớn là cái bẫy khéo léo khiến người mua chi tiêu quá tay vào những thứ không cần thiết, nên cô tự nhắc mình phải cảnh giác.",
                "start": 55.98,
                "end": 74.93
            },
            {
                "id": "s5",
                "role": "story",
                "en": "Lan hesitates and sends Nam a screenshot of her full cart. His practical text makes her reconsider whether each item is truly essential, so she stops making up silly excuses, chooses to turn back before checkout, and closes the app without regret!",
                "vi": "Lan chần chừ rồi gửi cho Nam ảnh chụp giỏ hàng đầy ắp. Tin nhắn thực tế của anh khiến cô cân nhắc lại xem từng món có thật sự thiết yếu không, nên cô ngừng bịa mấy cái cớ ngộ nghĩnh, chọn dừng bước kịp lúc trước khi thanh toán và đóng ứng dụng mà chẳng chút hối tiếc!",
                "start": 75.68,
                "end": 96.62
            },
            {
                "id": "s6",
                "role": "story",
                "en": "The next morning, Lan opens her packed closet to clear all the clutter and get rid of unused clothes with price tags still on. She packs two clean bags to donate to charity and decides to go back to a minimalist life focused on durable quality.",
                "vi": "Sáng hôm sau, Lan mở tủ quần áo chật kín để dọn sạch đồ dư thừa và bỏ bớt những bộ đồ chưa từng mặc vẫn còn nguyên mác giá. Cô xếp hai túi sạch sẽ để quyên góp từ thiện rồi quyết định quay lại lối sống tối giản chú trọng chất lượng bền bỉ.",
                "start": 97.37,
                "end": 117.29
            },
            {
                "id": "s7",
                "role": "story",
                "en": "Instead of falling into credit card debt and struggling to pay back a loan later, Lan deposits that saved money straight into her travel account! Every Sunday she checks up on her weekly spending, puts real memories as her top priority, and sleeps feeling light, wise, and truly fulfilled!",
                "vi": "Thay vì rơi vào nợ thẻ tín dụng rồi chật vật trả nợ về sau, Lan gửi thẳng số tiền tiết kiệm được vào tài khoản du lịch! Mỗi Chủ nhật cô kiểm tra lại chi tiêu trong tuần, đặt những kỷ niệm thật làm ưu tiên hàng đầu và ngủ thật ngon với cảm giác nhẹ nhõm, sáng suốt và mãn nguyện!",
                "start": 118.04,
                "end": 141.72
            }
        ],
        "qaSegments": [
            {
                "id": "qa_01",
                "role": "story",
                "en": "Every month, Lan sets a strict budget to grow her travel savings and track every daily expense. She tries to cut back on coffee deliveries and cut down on impulse spending so she can afford her dream Japan trip.",
                "vi": "Mỗi tháng, Lan lập một ngân sách nghiêm ngặt để tăng tiền tiết kiệm du lịch và theo dõi mọi khoản chi hằng ngày. Cô cố gắng cắt giảm đơn giao cà phê và hạn chế chi tiêu bốc đồng để đủ tiền cho chuyến đi Nhật mơ ước.",
                "start": 0.0,
                "end": 16.67
            },
            {
                "id": "qa_02",
                "role": "question",
                "en": "Why does Lan set a strict budget every month?",
                "vi": "Vì sao mỗi tháng Lan lại lập một ngân sách nghiêm ngặt?",
                "pauseAfter": 3.0,
                "start": 17.42,
                "end": 20.21,
                "pauseEnd": 23.21
            },
            {
                "id": "qa_03",
                "role": "answer",
                "en": "To grow her travel savings! She wants to afford her dream Japan trip.",
                "vi": "Để tăng tiền tiết kiệm du lịch! Cô ấy muốn đủ tiền cho chuyến đi Nhật mơ ước.",
                "start": 23.21,
                "end": 28.83
            },
            {
                "id": "qa_04",
                "role": "question",
                "en": "What does she try to cut back on and cut down on?",
                "vi": "Cô ấy cố gắng cắt giảm và hạn chế những gì?",
                "pauseAfter": 3.0,
                "start": 29.58,
                "end": 33.16,
                "pauseEnd": 36.16
            },
            {
                "id": "qa_05",
                "role": "answer",
                "en": "Coffee deliveries and impulse spending! She cuts back on coffee deliveries and cuts down on impulse spending.",
                "vi": "Đơn giao cà phê và chi tiêu bốc đồng! Cô cắt giảm giao cà phê và hạn chế mua sắm bốc đồng.",
                "start": 36.16,
                "end": 43.96
            },
            {
                "id": "qa_06",
                "role": "story",
                "en": "Still, whenever a huge flash promotion starts at midnight, Lan stays awake to browse online stores and collect free-shipping vouchers. She watches prices go down and waits for a fifty-percent jacket to come down into a tempting bargain!",
                "vi": "Thế nhưng, mỗi khi đợt khuyến mãi chớp nhoáng lớn bắt đầu lúc nửa đêm, Lan lại thức canh lướt xem cửa hàng trực tuyến và lưu phiếu miễn phí vận chuyển. Cô nhìn giá giảm xuống và chờ chiếc áo khoác giảm năm mươi phần trăm hạ giá thành món hời khó cưỡng!",
                "start": 44.96,
                "end": 65.72
            },
            {
                "id": "qa_07",
                "role": "question",
                "en": "What time does the huge flash promotion start?",
                "vi": "Đợt khuyến mãi chớp nhoáng lớn bắt đầu lúc mấy giờ?",
                "pauseAfter": 3.0,
                "start": 66.47,
                "end": 69.58,
                "pauseEnd": 72.58
            },
            {
                "id": "qa_08",
                "role": "answer",
                "en": "At midnight! Lan stays awake until midnight to browse online stores and collect vouchers.",
                "vi": "Lúc nửa đêm! Lan thức tận nửa đêm để lướt xem cửa hàng trực tuyến và lưu phiếu giảm giá.",
                "start": 72.58,
                "end": 80.38
            },
            {
                "id": "qa_09",
                "role": "question",
                "en": "Is she waiting for a giant yellow submarine to go down in price?",
                "vi": "Cô ấy có đang chờ một chiếc tàu ngầm vàng khổng lồ giảm giá không?",
                "pauseAfter": 3.0,
                "start": 81.13,
                "end": 86.05,
                "pauseEnd": 89.05
            },
            {
                "id": "qa_10",
                "role": "answer",
                "en": "Haha, no! She waits for a fifty-percent jacket to come down into a tempting bargain!",
                "vi": "Haha, không! Cô ấy chờ một chiếc áo khoác giảm năm mươi phần trăm thành món hời!",
                "start": 89.05,
                "end": 96.53
            },
            {
                "id": "qa_11",
                "role": "story",
                "en": "Within twenty minutes, she fills her shopping cart with nine appealing items! Late-night temptation is hard to resist, and her thumb hovers right over the checkout button, nearly ready to give in and go back on her savings promise.",
                "vi": "Chỉ trong hai mươi phút, cô chất đầy giỏ hàng với chín món đồ bắt mắt! Cám dỗ lúc nửa đêm thật khó cưỡng lại, và ngón cái của cô lơ lửng ngay trên nút thanh toán, suýt chút nữa đã nhượng bộ và phá vỡ lời hứa tiết kiệm.",
                "start": 97.53,
                "end": 113.83
            },
            {
                "id": "qa_12",
                "role": "question",
                "en": "How many appealing items does Lan add to her cart within twenty minutes?",
                "vi": "Lan thêm bao nhiêu món đồ bắt mắt vào giỏ hàng chỉ trong hai mươi phút?",
                "pauseAfter": 3.0,
                "start": 114.58,
                "end": 120.43,
                "pauseEnd": 123.43
            },
            {
                "id": "qa_13",
                "role": "answer",
                "en": "Nine items! She fills her shopping cart with nine appealing items!",
                "vi": "Chín món đồ! Cô chất đầy giỏ hàng với chín món đồ bắt mắt!",
                "start": 123.43,
                "end": 129.23
            },
            {
                "id": "qa_14",
                "role": "question",
                "en": "Is late-night temptation easy for her to resist?",
                "vi": "Cám dỗ lúc nửa đêm có dễ để cô ấy cưỡng lại không?",
                "pauseAfter": 3.0,
                "start": 129.98,
                "end": 133.42,
                "pauseEnd": 136.42
            },
            {
                "id": "qa_15",
                "role": "answer",
                "en": "No! It is hard to resist, and she nearly gives in and goes back on her promise!",
                "vi": "Không! Rất khó cưỡng lại, và cô suýt nữa đã nhượng bộ và phá vỡ lời hứa!",
                "start": 136.42,
                "end": 142.32
            },
            {
                "id": "qa_16",
                "role": "story",
                "en": "Suddenly, Lan notices how those small deals add up fast and push her cart total way too high! She realizes a big discount is a clever trap designed to make shoppers overspend on unnecessary things, so she tells herself to watch out.",
                "vi": "Bỗng nhiên, Lan nhận ra mấy món hời nho nhỏ đó cộng dồn rất nhanh và đẩy tổng giỏ hàng lên cao ngất! Cô hiểu ra mức giảm giá lớn là cái bẫy khéo léo khiến người mua chi tiêu quá tay vào những thứ không cần thiết, nên cô tự nhắc mình phải cảnh giác.",
                "start": 143.32,
                "end": 162.27
            },
            {
                "id": "qa_17",
                "role": "question",
                "en": "What happens to her cart total when those small deals add up?",
                "vi": "Điều gì xảy ra với tổng giỏ hàng khi những món hời nhỏ cộng dồn lại?",
                "pauseAfter": 3.0,
                "start": 163.02,
                "end": 166.97,
                "pauseEnd": 169.97
            },
            {
                "id": "qa_18",
                "role": "answer",
                "en": "They push her cart total way too high!",
                "vi": "Chúng đẩy tổng số tiền giỏ hàng của cô lên cao ngất!",
                "start": 169.97,
                "end": 172.71
            },
            {
                "id": "qa_19",
                "role": "question",
                "en": "What does Lan realize a big discount really is?",
                "vi": "Lan nhận ra mức giảm giá lớn thực chất là gì?",
                "pauseAfter": 3.0,
                "start": 173.46,
                "end": 176.94,
                "pauseEnd": 179.94
            },
            {
                "id": "qa_20",
                "role": "answer",
                "en": "A clever trap designed to make shoppers overspend on unnecessary things!",
                "vi": "Một cái bẫy khéo léo khiến người mua chi tiêu quá tay vào những thứ không cần thiết!",
                "start": 179.94,
                "end": 185.19
            },
            {
                "id": "qa_21",
                "role": "story",
                "en": "Lan hesitates and sends Nam a screenshot of her full cart. His practical text makes her reconsider whether each item is truly essential, so she stops making up silly excuses, chooses to turn back before checkout, and closes the app without regret!",
                "vi": "Lan chần chừ rồi gửi cho Nam ảnh chụp giỏ hàng đầy ắp. Tin nhắn thực tế của anh khiến cô cân nhắc lại xem từng món có thật sự thiết yếu không, nên cô ngừng bịa mấy cái cớ ngộ nghĩnh, chọn dừng bước kịp lúc trước khi thanh toán và đóng ứng dụng mà chẳng chút hối tiếc!",
                "start": 186.19,
                "end": 207.13
            },
            {
                "id": "qa_22",
                "role": "question",
                "en": "Who does Lan send a screenshot of her full cart to?",
                "vi": "Lan gửi ảnh chụp màn hình giỏ hàng đầy ắp cho ai?",
                "pauseAfter": 3.0,
                "start": 207.88,
                "end": 211.55,
                "pauseEnd": 214.55
            },
            {
                "id": "qa_23",
                "role": "answer",
                "en": "Nam! His practical text makes her reconsider whether each item is truly essential.",
                "vi": "Nam! Tin nhắn thực tế của anh khiến cô cân nhắc lại xem từng món có thật sự thiết yếu không.",
                "start": 214.55,
                "end": 221.14
            },
            {
                "id": "qa_24",
                "role": "question",
                "en": "Does Lan click checkout anyway, or does she turn back and close the app?",
                "vi": "Lan vẫn bấm thanh toán hay cô ấy dừng lại kịp lúc và đóng ứng dụng?",
                "pauseAfter": 3.0,
                "start": 221.89,
                "end": 227.14,
                "pauseEnd": 230.14
            },
            {
                "id": "qa_25",
                "role": "answer",
                "en": "She turns back before checkout and closes the app without regret!",
                "vi": "Cô ấy dừng bước kịp lúc trước khi thanh toán và đóng ứng dụng mà chẳng chút hối tiếc!",
                "start": 230.14,
                "end": 234.46
            },
            {
                "id": "qa_26",
                "role": "story",
                "en": "The next morning, Lan opens her packed closet to clear all the clutter and get rid of unused clothes with price tags still on. She packs two clean bags to donate to charity and decides to go back to a minimalist life focused on durable quality.",
                "vi": "Sáng hôm sau, Lan mở tủ quần áo chật kín để dọn sạch đồ dư thừa và bỏ bớt những bộ đồ chưa từng mặc vẫn còn nguyên mác giá. Cô xếp hai túi sạch sẽ để quyên góp từ thiện rồi quyết định quay lại lối sống tối giản chú trọng chất lượng bền bỉ.",
                "start": 235.46,
                "end": 255.38
            },
            {
                "id": "qa_27",
                "role": "question",
                "en": "What does Lan do with her packed closet the next morning?",
                "vi": "Sáng hôm sau Lan làm gì với tủ quần áo chật kín của mình?",
                "pauseAfter": 3.0,
                "start": 256.13,
                "end": 259.8,
                "pauseEnd": 262.8
            },
            {
                "id": "qa_28",
                "role": "answer",
                "en": "She clears all the clutter and gets rid of unused clothes with price tags still on!",
                "vi": "Cô dọn sạch đồ dư thừa và bỏ bớt những bộ đồ chưa mặc còn nguyên mác giá!",
                "start": 262.8,
                "end": 268.0
            },
            {
                "id": "qa_29",
                "role": "question",
                "en": "Where does she send two clean bags of clothes?",
                "vi": "Cô ấy gửi hai túi quần áo sạch sẽ đi đâu?",
                "pauseAfter": 3.0,
                "start": 268.75,
                "end": 271.91,
                "pauseEnd": 274.91
            },
            {
                "id": "qa_30",
                "role": "answer",
                "en": "To charity! She packs two clean bags to donate to charity.",
                "vi": "Cho từ thiện! Cô xếp hai túi sạch sẽ để quyên góp cho tổ chức từ thiện.",
                "start": 274.91,
                "end": 279.69
            },
            {
                "id": "qa_31",
                "role": "story",
                "en": "Instead of falling into credit card debt and struggling to pay back a loan later, Lan deposits that saved money straight into her travel account! Every Sunday she checks up on her weekly spending, puts real memories as her top priority, and sleeps feeling light, wise, and truly fulfilled!",
                "vi": "Thay vì rơi vào nợ thẻ tín dụng rồi chật vật trả nợ về sau, Lan gửi thẳng số tiền tiết kiệm được vào tài khoản du lịch! Mỗi Chủ nhật cô kiểm tra lại chi tiêu trong tuần, đặt những kỷ niệm thật làm ưu tiên hàng đầu và ngủ thật ngon với cảm giác nhẹ nhõm, sáng suốt và mãn nguyện!",
                "start": 280.69,
                "end": 304.37
            },
            {
                "id": "qa_32",
                "role": "question",
                "en": "Where does Lan deposit the money she saved from skipping the sale?",
                "vi": "Lan gửi số tiền tiết kiệm được nhờ bỏ qua đợt sale vào đâu?",
                "pauseAfter": 3.0,
                "start": 305.12,
                "end": 309.86,
                "pauseEnd": 312.86
            },
            {
                "id": "qa_33",
                "role": "answer",
                "en": "Straight into her travel account! She puts real memories as her top priority and feels truly fulfilled! Great job!",
                "vi": "Thẳng vào tài khoản du lịch của cô! Cô đặt những kỷ niệm thật làm ưu tiên hàng đầu và cảm thấy vô cùng mãn nguyện! Tuyệt vời lắm!",
                "start": 312.86,
                "end": 322.19
            }
        ],
        "storyDurationSec": 144.73,
        "qaDurationSec": 325.2,
        "povs": [
            {
                "key": "present",
                "label": "Hiện tại",
                "badge": "Thói quen",
                "timeMarker": "Every month",
                "grammarNote": "Hiện tại đơn • Động từ thêm -s/-es với ngôi She/Lan",
                "useDefaultStory": true
            },
            {
                "key": "past",
                "label": "Quá khứ",
                "badge": "Tháng trước",
                "timeMarker": "Last month",
                "grammarNote": "Quá khứ đơn • Động từ chia V2/V-ed (set, stayed, filled, told, sent, made, slept...)",
                "audioReady": true,
                "audio": "./audio/ministories/w13_pov_past.mp3",
                "durationSec": 140.78,
                "segments": [
                    {
                        "id": "p1",
                        "role": "story",
                        "en": "Last month, Lan set a strict budget to grow her travel savings and track every daily expense. She tried to cut back on coffee deliveries and cut down on impulse spending so she could afford her dream Japan trip.",
                        "vi": "Tháng trước, Lan đã lập một ngân sách nghiêm ngặt để tăng tiền tiết kiệm du lịch và theo dõi mọi khoản chi hằng ngày. Cô cố cắt giảm đơn giao cà phê và hạn chế chi tiêu bốc đồng để đủ tiền đi Nhật.",
                        "changes": [
                            "Last month",
                            "set",
                            "tried",
                            "could afford"
                        ],
                        "start": 0.0,
                        "end": 15.98
                    },
                    {
                        "id": "p2",
                        "role": "story",
                        "en": "Still, when a huge flash promotion started at midnight, Lan stayed awake to browse online stores and collect free-shipping vouchers. She watched prices go down and waited for a fifty-percent jacket to come down into a tempting bargain!",
                        "vi": "Thế nhưng, khi một đợt khuyến mãi lớn bắt đầu lúc nửa đêm, Lan đã thức canh lướt xem cửa hàng trực tuyến và lưu phiếu miễn phí vận chuyển. Cô nhìn giá giảm và chờ chiếc áo khoác giảm năm mươi phần trăm thành món hời!",
                        "changes": [
                            "started",
                            "stayed",
                            "watched",
                            "waited"
                        ],
                        "start": 16.73,
                        "end": 35.68
                    },
                    {
                        "id": "p3",
                        "role": "story",
                        "en": "Within twenty minutes, she filled her shopping cart with nine appealing items! Late-night temptation was hard to resist, and her thumb hovered right over the checkout button, nearly ready to give in and go back on her savings promise.",
                        "vi": "Chỉ trong hai mươi phút, cô đã chất đầy giỏ hàng với chín món đồ bắt mắt! Cám dỗ nửa đêm thật khó cưỡng, ngón cái cô lơ lửng ngay trên nút thanh toán, suýt chút nữa nhượng bộ và phá vỡ lời hứa tiết kiệm.",
                        "changes": [
                            "filled",
                            "was",
                            "hovered"
                        ],
                        "start": 36.43,
                        "end": 53.94
                    },
                    {
                        "id": "p4",
                        "role": "story",
                        "en": "Suddenly, Lan noticed how those small deals added up fast and pushed her cart total way too high! She realized a big discount was a clever trap designed to make shoppers overspend on unnecessary things, so she told herself to watch out.",
                        "vi": "Bỗng nhiên, Lan nhận ra những món hời nhỏ cộng dồn rất nhanh và đẩy tổng giỏ hàng lên quá cao! Cô hiểu mức giảm giá lớn là cái bẫy khiến người mua chi tiêu quá tay vào đồ không cần thiết, nên cô tự nhắc mình cảnh giác.",
                        "changes": [
                            "noticed",
                            "added up",
                            "pushed",
                            "realized",
                            "was",
                            "told"
                        ],
                        "start": 54.69,
                        "end": 74.8
                    },
                    {
                        "id": "p5",
                        "role": "story",
                        "en": "Lan hesitated and sent Nam a screenshot of her full cart. His practical text made her reconsider whether each item was truly essential, so she stopped making up silly excuses, chose to turn back before checkout, and closed the app without regret!",
                        "vi": "Lan chần chừ rồi gửi cho Nam ảnh chụp giỏ hàng đầy ắp. Tin nhắn thực tế của anh khiến cô cân nhắc lại xem từng món có thật sự thiết yếu không, nên cô ngừng bịa cớ, chọn dừng lại trước khi thanh toán và đóng ứng dụng không chút hối tiếc!",
                        "changes": [
                            "hesitated",
                            "sent",
                            "made",
                            "was",
                            "stopped",
                            "chose",
                            "closed"
                        ],
                        "start": 75.55,
                        "end": 94.82
                    },
                    {
                        "id": "p6",
                        "role": "story",
                        "en": "The next morning, Lan opened her packed closet to clear all the clutter and get rid of unused clothes with price tags still on. She packed two clean bags to donate to charity and decided to go back to a minimalist life focused on durable quality.",
                        "vi": "Sáng hôm sau, Lan đã mở tủ quần áo chật kín để dọn sạch đồ dư thừa và bỏ bớt quần áo chưa mặc còn nguyên mác. Cô xếp hai túi sạch để quyên góp từ thiện và quyết định quay lại lối sống tối giản chú trọng chất lượng bền bỉ.",
                        "changes": [
                            "opened",
                            "packed",
                            "decided"
                        ],
                        "start": 95.57,
                        "end": 113.59
                    },
                    {
                        "id": "p7",
                        "role": "story",
                        "en": "Instead of falling into credit card debt and struggling to pay back a loan later, Lan deposited that saved money straight into her travel account! That Sunday she checked up on her weekly spending, put real memories as her top priority, and slept feeling light, wise, and truly fulfilled!",
                        "vi": "Thay vì rơi vào nợ thẻ tín dụng rồi chật vật trả nợ, Lan đã gửi thẳng số tiền tiết kiệm vào tài khoản du lịch! Chủ nhật đó cô kiểm tra lại chi tiêu trong tuần, đặt kỷ niệm thật làm ưu tiên hàng đầu và ngủ thật ngon đầy mãn nguyện!",
                        "changes": [
                            "deposited",
                            "checked up on",
                            "put",
                            "slept"
                        ],
                        "start": 114.34,
                        "end": 137.79
                    }
                ]
            },
            {
                "key": "future",
                "label": "Tương lai",
                "badge": "Tháng tới",
                "timeMarker": "Next month",
                "grammarNote": "Tương lai đơn • will + động từ nguyên mẫu",
                "audioReady": true,
                "audio": "./audio/ministories/w13_pov_future.mp3",
                "durationSec": 144.92,
                "segments": [
                    {
                        "id": "f1",
                        "role": "story",
                        "en": "Next month, Lan will set a strict budget to grow her travel savings and track every daily expense. She will cut back on coffee deliveries and cut down on impulse spending so she can afford her dream Japan trip.",
                        "vi": "Tháng tới, Lan sẽ lập ngân sách nghiêm ngặt để tăng tiền tiết kiệm du lịch và theo dõi mọi khoản chi hằng ngày. Cô sẽ cắt giảm đơn giao cà phê và hạn chế chi tiêu bốc đồng để đủ tiền đi Nhật.",
                        "changes": [
                            "Next month",
                            "will set",
                            "will cut back",
                            "cut down"
                        ],
                        "start": 0.0,
                        "end": 15.23
                    },
                    {
                        "id": "f2",
                        "role": "story",
                        "en": "Still, when a huge flash promotion starts at midnight, Lan will stay awake to browse online stores and collect free-shipping vouchers. She will watch prices go down and wait for a fifty-percent jacket to come down into a tempting bargain!",
                        "vi": "Thế nhưng, khi một đợt khuyến mãi lớn bắt đầu lúc nửa đêm, Lan sẽ thức canh lướt xem cửa hàng trực tuyến và lưu phiếu miễn phí vận chuyển. Cô sẽ nhìn giá giảm và chờ chiếc áo khoác giảm năm mươi phần trăm thành món hời!",
                        "changes": [
                            "will stay",
                            "will watch",
                            "wait"
                        ],
                        "start": 15.98,
                        "end": 36.18
                    },
                    {
                        "id": "f3",
                        "role": "story",
                        "en": "Within twenty minutes, she will fill her shopping cart with nine appealing items! Late-night temptation will be hard to resist, and her thumb will hover right over the checkout button, nearly ready to give in and go back on her savings promise.",
                        "vi": "Chỉ trong hai mươi phút, cô sẽ chất đầy giỏ hàng với chín món đồ bắt mắt! Cám dỗ nửa đêm sẽ khó cưỡng, ngón cái cô sẽ lơ lửng ngay trên nút thanh toán, suýt nhượng bộ và phá vỡ lời hứa tiết kiệm.",
                        "changes": [
                            "will fill",
                            "will be",
                            "will hover"
                        ],
                        "start": 36.93,
                        "end": 54.21
                    },
                    {
                        "id": "f4",
                        "role": "story",
                        "en": "Suddenly, Lan will notice how those small deals add up fast and push her cart total way too high! She will realize a big discount is a clever trap designed to make shoppers overspend on unnecessary things, so she will tell herself to watch out.",
                        "vi": "Bỗng nhiên, Lan sẽ nhận ra mấy món hời nhỏ cộng dồn rất nhanh và đẩy tổng giỏ hàng lên quá cao! Cô sẽ hiểu giảm giá lớn là cái bẫy khiến người mua chi tiêu quá tay vào đồ không cần thiết, nên cô sẽ tự nhắc mình cảnh giác.",
                        "changes": [
                            "will notice",
                            "will realize",
                            "will tell"
                        ],
                        "start": 54.96,
                        "end": 75.21
                    },
                    {
                        "id": "f5",
                        "role": "story",
                        "en": "Lan will hesitate and send Nam a screenshot of her full cart. His practical text will make her reconsider whether each item is truly essential, so she will stop making up silly excuses, choose to turn back before checkout, and close the app without regret!",
                        "vi": "Lan sẽ chần chừ rồi gửi cho Nam ảnh chụp giỏ hàng đầy ắp. Tin nhắn thực tế của anh sẽ khiến cô cân nhắc lại từng món có thiết yếu không, nên cô sẽ ngừng bịa cớ, dừng lại trước khi thanh toán và đóng ứng dụng không chút hối tiếc!",
                        "changes": [
                            "will hesitate",
                            "will make",
                            "will stop",
                            "choose",
                            "close"
                        ],
                        "start": 75.96,
                        "end": 96.86
                    },
                    {
                        "id": "f6",
                        "role": "story",
                        "en": "The next morning, Lan will open her packed closet to clear all the clutter and get rid of unused clothes with price tags still on. She will pack two clean bags to donate to charity and decide to go back to a minimalist life focused on durable quality.",
                        "vi": "Sáng hôm sau, Lan sẽ mở tủ quần áo chật kín để dọn sạch đồ dư thừa và bỏ bớt quần áo chưa mặc còn nguyên mác. Cô sẽ xếp hai túi sạch quyên góp từ thiện rồi quyết định quay lại lối sống tối giản chú trọng chất lượng bền bỉ.",
                        "changes": [
                            "will open",
                            "will pack",
                            "decide"
                        ],
                        "start": 97.61,
                        "end": 117.49
                    },
                    {
                        "id": "f7",
                        "role": "story",
                        "en": "Instead of falling into credit card debt and struggling to pay back a loan later, Lan will deposit that saved money straight into her travel account! Every Sunday she will check up on her weekly spending, put real memories as her top priority, and sleep feeling light, wise, and truly fulfilled!",
                        "vi": "Thay vì rơi vào nợ thẻ tín dụng rồi chật vật trả nợ, Lan sẽ gửi thẳng tiền tiết kiệm vào tài khoản du lịch! Mỗi Chủ nhật cô sẽ kiểm tra chi tiêu trong tuần, đặt kỷ niệm thật làm ưu tiên hàng đầu và ngủ thật ngon đầy mãn nguyện!",
                        "changes": [
                            "will deposit",
                            "will check up on",
                            "put",
                            "sleep"
                        ],
                        "start": 118.24,
                        "end": 141.92
                    }
                ]
            }
        ]
    },
    {
        "id": "ms_warmup_week_14",
        "attachTo": "warmup_week_14",
        "week": 14,
        "voiceId": "iP95p4xoKVk53GoZ742B",
        "voiceName": "Chris (American, Male)",
        "title": "Minh's Lakeside Walk & Creative Breakthrough",
        "titleVi": "Buổi chiều ven hồ & Ý tưởng đột phá của Minh",
        "subtitle": "Tổng ôn phản xạ Ngày 92–98 • 28 từ cốt lõi & 14 Phrasal Verbs",
        "level": "B1",
        "isPro": false,
        "audioReady": true,
        "audioMainStory": "./audio/ministories/w14_story.mp3",
        "audioListenAnswer": "./audio/ministories/w14_qa.mp3",
        "pauseAfterQuestionSec": 3.0,
        "targetWords": [
            {
                "term": "proposal",
                "vi": "bản đề xuất",
                "ipa": "/prəˈpoʊzl/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "hand in",
                "vi": "nộp (bài, bản thảo)",
                "ipa": "/hænd ɪn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "draft",
                "vi": "bản thảo, bản nháp",
                "ipa": "/dræft/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "postpone",
                "vi": "hoãn lại, dời lịch",
                "ipa": "/poʊˈspoʊn/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "call off",
                "vi": "hủy bỏ (sự kiện, dự án)",
                "ipa": "/kɔːl ɔːf/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "setback",
                "vi": "trở ngại, bước lùi tạm thời",
                "ipa": "/ˈsetbæk/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "frustrated",
                "vi": "bực bội, nản lòng",
                "ipa": "/ˈfrʌstreɪtɪd/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "disappointed",
                "vi": "thất vọng",
                "ipa": "/ˌdɪsəˈpɔɪntɪd/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "let down",
                "vi": "làm thất vọng",
                "ipa": "/let daʊn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "burnout",
                "vi": "sự kiệt sức nghề nghiệp",
                "ipa": "/ˈbɜːrnaʊt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "blow up",
                "vi": "nổi nóng, bùng nổ cơn giận",
                "ipa": "/bloʊ ʌp/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "temper",
                "vi": "tính nóng nảy, cơn giận",
                "ipa": "/ˈtempər/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "empathy",
                "vi": "sự đồng cảm, thấu hiểu",
                "ipa": "/ˈempəθi/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "patience",
                "vi": "sự kiên nhẫn",
                "ipa": "/ˈpeɪʃns/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "put out",
                "vi": "dập tắt (cơn giận, ngọn lửa)",
                "ipa": "/pʊt aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "get over",
                "vi": "vượt qua (nỗi buồn, thất vọng)",
                "ipa": "/ɡet ˈoʊvər/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "resilient",
                "vi": "kiên cường, bền bỉ trước khó khăn",
                "ipa": "/rɪˈzɪliənt/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "perspective",
                "vi": "góc nhìn, cách nhìn nhận",
                "ipa": "/pərˈspektɪv/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "show up",
                "vi": "xuất hiện, có mặt",
                "ipa": "/ʃoʊ ʌp/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "tranquil",
                "vi": "tĩnh lặng, thanh bình",
                "ipa": "/ˈtræŋkwəl/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "lakeside",
                "vi": "bờ hồ, khu vực ven hồ",
                "ipa": "/ˈleɪksaɪd/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "sunset",
                "vi": "hoàng hôn",
                "ipa": "/ˈsʌnset/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "put up",
                "vi": "dựng lên, treo lên",
                "ipa": "/pʊt ʌp/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "unwind",
                "vi": "thả lỏng, xả hơi sau căng thẳng",
                "ipa": "/ˌʌnˈwaɪnd/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "spark",
                "vi": "tia sáng lóe lên, nguồn cảm hứng",
                "ipa": "/spɑːrk/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "come up with",
                "vi": "nghĩ ra, nảy ra (ý tưởng)",
                "ipa": "/kʌm ʌp wɪð/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "concept",
                "vi": "ý tưởng chủ đạo, khái niệm",
                "ipa": "/ˈkɑːnsept/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "breakthrough",
                "vi": "bước đột phá",
                "ipa": "/ˈbreɪkθruː/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "work on",
                "vi": "tập trung làm, trau chuốt",
                "ipa": "/wɜːrk ɑːn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "refine",
                "vi": "tinh chỉnh, trau chuốt cho hoàn hảo",
                "ipa": "/rɪˈfaɪn/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "flexible",
                "vi": "linh hoạt, mềm dẻo",
                "ipa": "/ˈfleksəbl/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "adapt",
                "vi": "thích nghi, thích ứng",
                "ipa": "/əˈdæpt/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "call in",
                "vi": "gọi hỗ trợ, mời phối hợp",
                "ipa": "/kɔːl ɪn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "collaborate",
                "vi": "hợp tác, phối hợp cùng làm",
                "ipa": "/kəˈlæbəreɪt/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "make up for",
                "vi": "bù đắp lại cho",
                "ipa": "/meɪk ʌp fɔːr/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "approval",
                "vi": "sự chấp thuận, phê duyệt",
                "ipa": "/əˈpruːvl/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "move out",
                "vi": "rời bỏ đi, dọn ra ngoài",
                "ipa": "/muːv aʊt/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "move in",
                "vi": "bước vào, dọn vào",
                "ipa": "/muːv ɪn/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "harmony",
                "vi": "sự hài hòa, êm ấm",
                "ipa": "/ˈhɑːrməni/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "sustainable",
                "vi": "bền vững, duy trì được lâu dài",
                "ipa": "/səˈsteɪnəbl/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "clarity",
                "vi": "sự sáng suốt, rõ ràng trong tâm trí",
                "ipa": "/ˈklærəti/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "thrive",
                "vi": "phát triển mạnh mẽ, nở rộ",
                "ipa": "/θraɪv/",
                "pos": "v",
                "type": "word"
            }
        ],
        "storySegments": [
            {
                "id": "s1",
                "role": "story",
                "en": "Whenever Minh finishes a design proposal and prepares to hand in his second draft, a sudden client email sometimes asks to postpone the launch by two weeks! Luckily, they never call off the project completely, yet the unexpected delay still feels like a tough setback.",
                "vi": "Mỗi khi Minh hoàn thiện bản đề xuất thiết kế và chuẩn bị nộp bản thảo thứ hai, một email bất ngờ từ khách hàng đôi khi lại đề nghị dời ngày ra mắt hai tuần! May mắn là họ chẳng bao giờ hủy dự án hẳn, nhưng sự chậm trễ bất ngờ vẫn giống như một trở ngại khó chịu.",
                "start": 0.0,
                "end": 21.13
            },
            {
                "id": "s2",
                "role": "story",
                "en": "At first, Minh feels deeply frustrated and disappointed, like the sudden shift has let him down after two intense weeks near burnout. He lets out a long sigh, closes his laptop gently so he does not blow up or lose his temper, and steps outside.",
                "vi": "Ban đầu, Minh thấy vô cùng bực bội và thất vọng, cứ như sự thay đổi đột ngột đã làm anh hụt hẫng sau hai tuần căng thẳng sát ngưỡng kiệt sức. Anh khẽ thở dài, nhẹ nhàng gập máy tính lại để không nổi nóng mất bình tĩnh rồi bước ra ngoài.",
                "start": 21.88,
                "end": 41.48
            },
            {
                "id": "s3",
                "role": "story",
                "en": "Linh listens with quiet empathy and reminds him that great work grows with patience. Her calm words help him put out his anger, get over the disappointment, stay resilient, and see the extra time from a completely fresh perspective.",
                "vi": "Linh lắng nghe đầy thấu hiểu và nhắc anh rằng thành quả tốt luôn lớn lên từ sự kiên nhẫn. Lời nói điềm tĩnh của cô giúp anh dập tắt cơn bực dọc, vượt qua nỗi thất vọng, giữ vững sự kiên cường và nhìn khoảng thời gian thêm từ một góc nhìn hoàn toàn mới.",
                "start": 42.23,
                "end": 60.34
            },
            {
                "id": "s4",
                "role": "story",
                "en": "Later that afternoon, Linh shows up with warm tea and invites Minh for an unhurried walk along the tranquil lakeside path. As the orange sunset paints the sky and friendly vendors put up warm lanterns near the stone bridge, his tired mind finally starts to unwind.",
                "vi": "Chiều hôm đó, Linh xuất hiện với bình trà ấm và rủ Minh đi dạo thong thả dọc con đường ven hồ tĩnh lặng. Khi hoàng hôn màu cam nhuộm rực bầu trời và các chủ quán thân thiện treo đèn lồng ấm áp gần cây cầu đá, tâm trí mệt mỏi của anh cuối cùng cũng bắt đầu thả lỏng.",
                "start": 61.09,
                "end": 82.87
            },
            {
                "id": "s5",
                "role": "story",
                "en": "Watching golden ripples on the water gives Minh a sudden creative spark! He comes up with a brilliant new concept and a huge breakthrough, and realizes he now has two bonus weeks to work on the layout and refine every tiny detail.",
                "vi": "Ngắm những gợn sóng ánh vàng trên mặt nước bất chợt mang lại cho Minh một tia cảm hứng sáng tạo! Anh nảy ra ý tưởng chủ đạo xuất sắc cùng bước đột phá lớn, rồi nhận ra mình có hẳn hai tuần tặng thêm để trau chuốt bố cục và tinh chỉnh từng chi tiết nhỏ.",
                "start": 83.62,
                "end": 102.71
            },
            {
                "id": "s6",
                "role": "story",
                "en": "The next morning, Minh stays flexible, adapts his strategy quickly, and calls in Alex to collaborate on the revised homepage. Together they make up for the delay, enhance the user experience, and win instant client approval!",
                "vi": "Sáng hôm sau, Minh giữ tinh thần linh hoạt, nhanh chóng điều chỉnh chiến lược và gọi Alex cùng phối hợp chỉnh sửa lại trang chủ. Cả hai cùng bù đắp lại tiến độ, nâng cao trải nghiệm người dùng và nhận ngay sự phê duyệt từ khách hàng!",
                "start": 103.46,
                "end": 122.59
            },
            {
                "id": "s7",
                "role": "story",
                "en": "Through that quiet lesson, Minh lets rushed habits move out and lets a calm, intentional daily rhythm move in. Living in harmony with a sustainable pace brings mental clarity, protects his wellbeing, and helps both his work and life thrive!",
                "vi": "Qua bài học nhẹ nhàng đó, Minh để những thói quen vội vã rời đi và đón một nhịp sinh hoạt điềm tĩnh, có chủ đích bước vào. Sống hài hòa với nhịp độ bền vững mang lại sự sáng suốt, bảo vệ sức khỏe tinh thần và giúp cả công việc lẫn cuộc sống của anh thăng hoa!",
                "start": 123.34,
                "end": 144.15
            }
        ],
        "qaSegments": [
            {
                "id": "qa_01",
                "role": "story",
                "en": "Whenever Minh finishes a design proposal and prepares to hand in his second draft, a sudden client email sometimes asks to postpone the launch by two weeks! Luckily, they never call off the project completely, yet the unexpected delay still feels like a tough setback.",
                "vi": "Mỗi khi Minh hoàn thiện bản đề xuất thiết kế và chuẩn bị nộp bản thảo thứ hai, một email bất ngờ từ khách hàng đôi khi lại đề nghị dời ngày ra mắt hai tuần! May mắn là họ chẳng bao giờ hủy dự án hẳn, nhưng sự chậm trễ bất ngờ vẫn giống như một trở ngại khó chịu.",
                "start": 0.0,
                "end": 21.13
            },
            {
                "id": "qa_02",
                "role": "question",
                "en": "What does the sudden client email ask Minh to do?",
                "vi": "Email bất ngờ từ khách hàng đề nghị Minh làm gì?",
                "pauseAfter": 3.0,
                "start": 21.88,
                "end": 25.6,
                "pauseEnd": 28.6
            },
            {
                "id": "qa_03",
                "role": "answer",
                "en": "To postpone the launch by two weeks right when he prepares to hand in his second draft!",
                "vi": "Dời ngày ra mắt lại hai tuần ngay lúc anh chuẩn bị nộp bản thảo thứ hai!",
                "start": 28.6,
                "end": 34.96
            },
            {
                "id": "qa_04",
                "role": "question",
                "en": "Do they call off the project completely?",
                "vi": "Họ có hủy bỏ hoàn toàn dự án không?",
                "pauseAfter": 3.0,
                "start": 35.71,
                "end": 38.54,
                "pauseEnd": 41.54
            },
            {
                "id": "qa_05",
                "role": "answer",
                "en": "No! Luckily, they never call off the project, though the delay still feels like a tough setback.",
                "vi": "Không! May mắn là họ không hủy dự án, dù sự chậm trễ vẫn giống một trở ngại khó chịu.",
                "start": 41.54,
                "end": 49.16
            },
            {
                "id": "qa_06",
                "role": "story",
                "en": "At first, Minh feels deeply frustrated and disappointed, like the sudden shift has let him down after two intense weeks near burnout. He lets out a long sigh, closes his laptop gently so he does not blow up or lose his temper, and steps outside.",
                "vi": "Ban đầu, Minh thấy vô cùng bực bội và thất vọng, cứ như sự thay đổi đột ngột đã làm anh hụt hẫng sau hai tuần căng thẳng sát ngưỡng kiệt sức. Anh khẽ thở dài, nhẹ nhàng gập máy tính lại để không nổi nóng mất bình tĩnh rồi bước ra ngoài.",
                "start": 50.16,
                "end": 69.76
            },
            {
                "id": "qa_07",
                "role": "question",
                "en": "How does Minh feel at first after two intense weeks near burnout?",
                "vi": "Ban đầu Minh cảm thấy thế nào sau hai tuần căng thẳng sát ngưỡng kiệt sức?",
                "pauseAfter": 3.0,
                "start": 70.51,
                "end": 75.29,
                "pauseEnd": 78.29
            },
            {
                "id": "qa_08",
                "role": "answer",
                "en": "Deeply frustrated and disappointed, like the sudden shift has let him down!",
                "vi": "Vô cùng bực bội và thất vọng, như thể sự thay đổi đột ngột đã làm anh hụt hẫng!",
                "start": 78.29,
                "end": 83.58
            },
            {
                "id": "qa_09",
                "role": "question",
                "en": "Does Minh blow up and throw his laptop out the window?",
                "vi": "Minh có nổi nóng rồi ném máy tính qua cửa sổ không?",
                "pauseAfter": 3.0,
                "start": 84.33,
                "end": 88.09,
                "pauseEnd": 91.09
            },
            {
                "id": "qa_10",
                "role": "answer",
                "en": "Haha, no! He closes his laptop gently so he does not lose his temper, and steps outside.",
                "vi": "Haha, không! Anh nhẹ nhàng gập máy tính để không mất bình tĩnh rồi bước ra ngoài.",
                "start": 91.09,
                "end": 99.03
            },
            {
                "id": "qa_11",
                "role": "story",
                "en": "Linh listens with quiet empathy and reminds him that great work grows with patience. Her calm words help him put out his anger, get over the disappointment, stay resilient, and see the extra time from a completely fresh perspective.",
                "vi": "Linh lắng nghe đầy thấu hiểu và nhắc anh rằng thành quả tốt luôn lớn lên từ sự kiên nhẫn. Lời nói điềm tĩnh của cô giúp anh dập tắt cơn bực dọc, vượt qua nỗi thất vọng, giữ vững sự kiên cường và nhìn khoảng thời gian thêm từ một góc nhìn hoàn toàn mới.",
                "start": 100.03,
                "end": 118.14
            },
            {
                "id": "qa_12",
                "role": "question",
                "en": "How does Linh listen to Minh when he feels upset?",
                "vi": "Linh lắng nghe Minh như thế nào khi anh cảm thấy buồn bực?",
                "pauseAfter": 3.0,
                "start": 118.89,
                "end": 122.23,
                "pauseEnd": 125.23
            },
            {
                "id": "qa_13",
                "role": "answer",
                "en": "With quiet empathy! She reminds him that great work grows with patience.",
                "vi": "Với sự đồng cảm nhẹ nhàng! Cô nhắc anh rằng thành quả tốt luôn lớn lên từ sự kiên nhẫn.",
                "start": 125.23,
                "end": 131.78
            },
            {
                "id": "qa_14",
                "role": "question",
                "en": "Do her calm words help him put out his anger and get over the disappointment?",
                "vi": "Lời nói điềm tĩnh của cô có giúp anh dập tắt cơn bực dọc và vượt qua nỗi thất vọng không?",
                "pauseAfter": 3.0,
                "start": 132.53,
                "end": 138.29,
                "pauseEnd": 141.29
            },
            {
                "id": "qa_15",
                "role": "answer",
                "en": "Yes! They help him stay resilient and see the extra time from a fresh perspective!",
                "vi": "Có! Chúng giúp anh giữ vững sự kiên cường và nhìn thời gian thêm từ góc nhìn mới mẻ!",
                "start": 141.29,
                "end": 147.28
            },
            {
                "id": "qa_16",
                "role": "story",
                "en": "Later that afternoon, Linh shows up with warm tea and invites Minh for an unhurried walk along the tranquil lakeside path. As the orange sunset paints the sky and friendly vendors put up warm lanterns near the stone bridge, his tired mind finally starts to unwind.",
                "vi": "Chiều hôm đó, Linh xuất hiện với bình trà ấm và rủ Minh đi dạo thong thả dọc con đường ven hồ tĩnh lặng. Khi hoàng hôn màu cam nhuộm rực bầu trời và các chủ quán thân thiện treo đèn lồng ấm áp gần cây cầu đá, tâm trí mệt mỏi của anh cuối cùng cũng bắt đầu thả lỏng.",
                "start": 148.28,
                "end": 170.06
            },
            {
                "id": "qa_17",
                "role": "question",
                "en": "Where does Linh invite Minh to walk later that afternoon?",
                "vi": "Chiều hôm đó Linh rủ Minh đi dạo ở đâu?",
                "pauseAfter": 3.0,
                "start": 170.81,
                "end": 174.43,
                "pauseEnd": 177.43
            },
            {
                "id": "qa_18",
                "role": "answer",
                "en": "Along the tranquil lakeside path! She shows up with warm tea for an unhurried walk.",
                "vi": "Dọc con đường ven hồ tĩnh lặng! Cô xuất hiện với trà ấm cho buổi đi dạo thong thả.",
                "start": 177.43,
                "end": 184.16
            },
            {
                "id": "qa_19",
                "role": "question",
                "en": "What happens to Minh's tired mind as the orange sunset paints the sky?",
                "vi": "Điều gì xảy ra với tâm trí mệt mỏi của Minh khi hoàng hôn cam nhuộm rực bầu trời?",
                "pauseAfter": 3.0,
                "start": 184.91,
                "end": 191.09,
                "pauseEnd": 194.09
            },
            {
                "id": "qa_20",
                "role": "answer",
                "en": "It finally starts to unwind while friendly vendors put up warm lanterns near the bridge!",
                "vi": "Nó cuối cùng cũng bắt đầu thả lỏng khi các chủ quán treo đèn lồng ấm áp gần cây cầu!",
                "start": 194.09,
                "end": 200.96
            },
            {
                "id": "qa_21",
                "role": "story",
                "en": "Watching golden ripples on the water gives Minh a sudden creative spark! He comes up with a brilliant new concept and a huge breakthrough, and realizes he now has two bonus weeks to work on the layout and refine every tiny detail.",
                "vi": "Ngắm những gợn sóng ánh vàng trên mặt nước bất chợt mang lại cho Minh một tia cảm hứng sáng tạo! Anh nảy ra ý tưởng chủ đạo xuất sắc cùng bước đột phá lớn, rồi nhận ra mình có hẳn hai tuần tặng thêm để trau chuốt bố cục và tinh chỉnh từng chi tiết nhỏ.",
                "start": 201.96,
                "end": 221.05
            },
            {
                "id": "qa_22",
                "role": "question",
                "en": "What gives Minh a sudden creative spark?",
                "vi": "Điều gì bất chợt mang lại cho Minh một tia cảm hứng sáng tạo?",
                "pauseAfter": 3.0,
                "start": 221.8,
                "end": 224.49,
                "pauseEnd": 227.49
            },
            {
                "id": "qa_23",
                "role": "answer",
                "en": "Watching golden ripples on the water! He comes up with a brilliant new concept and a huge breakthrough!",
                "vi": "Ngắm những gợn sóng ánh vàng trên mặt nước! Anh nảy ra ý tưởng xuất sắc và bước đột phá lớn!",
                "start": 227.49,
                "end": 235.34
            },
            {
                "id": "qa_24",
                "role": "question",
                "en": "How will he use the two bonus weeks now?",
                "vi": "Giờ anh ấy dùng hai tuần tặng thêm đó vào việc gì?",
                "pauseAfter": 3.0,
                "start": 236.09,
                "end": 238.88,
                "pauseEnd": 241.88
            },
            {
                "id": "qa_25",
                "role": "answer",
                "en": "To work on the layout and refine every tiny detail without rushing!",
                "vi": "Để trau chuốt bố cục và tinh chỉnh từng chi tiết nhỏ mà không phải vội vàng!",
                "start": 241.88,
                "end": 246.76
            },
            {
                "id": "qa_26",
                "role": "story",
                "en": "The next morning, Minh stays flexible, adapts his strategy quickly, and calls in Alex to collaborate on the revised homepage. Together they make up for the delay, enhance the user experience, and win instant client approval!",
                "vi": "Sáng hôm sau, Minh giữ tinh thần linh hoạt, nhanh chóng điều chỉnh chiến lược và gọi Alex cùng phối hợp chỉnh sửa lại trang chủ. Cả hai cùng bù đắp lại tiến độ, nâng cao trải nghiệm người dùng và nhận ngay sự phê duyệt từ khách hàng!",
                "start": 247.76,
                "end": 266.89
            },
            {
                "id": "qa_27",
                "role": "question",
                "en": "Who does Minh call in to collaborate on the revised homepage?",
                "vi": "Minh gọi ai cùng phối hợp chỉnh sửa lại trang chủ?",
                "pauseAfter": 3.0,
                "start": 267.64,
                "end": 272.19,
                "pauseEnd": 275.19
            },
            {
                "id": "qa_28",
                "role": "answer",
                "en": "Alex! Together they make up for the delay and enhance the user experience.",
                "vi": "Alex! Cả hai cùng bù đắp sự chậm trễ và nâng cao trải nghiệm người dùng.",
                "start": 275.19,
                "end": 281.32
            },
            {
                "id": "qa_29",
                "role": "question",
                "en": "Does the client reject their revised homepage?",
                "vi": "Khách hàng có từ chối trang chủ mới chỉnh sửa của họ không?",
                "pauseAfter": 3.0,
                "start": 282.07,
                "end": 285.41,
                "pauseEnd": 288.41
            },
            {
                "id": "qa_30",
                "role": "answer",
                "en": "No! They win instant client approval!",
                "vi": "Không! Họ nhận ngay sự phê duyệt tức thì từ khách hàng!",
                "start": 288.41,
                "end": 291.34
            },
            {
                "id": "qa_31",
                "role": "story",
                "en": "Through that quiet lesson, Minh lets rushed habits move out and lets a calm, intentional daily rhythm move in. Living in harmony with a sustainable pace brings mental clarity, protects his wellbeing, and helps both his work and life thrive!",
                "vi": "Qua bài học nhẹ nhàng đó, Minh để những thói quen vội vã rời đi và đón một nhịp sinh hoạt điềm tĩnh, có chủ đích bước vào. Sống hài hòa với nhịp độ bền vững mang lại sự sáng suốt, bảo vệ sức khỏe tinh thần và giúp cả công việc lẫn cuộc sống của anh thăng hoa!",
                "start": 292.34,
                "end": 313.15
            },
            {
                "id": "qa_32",
                "role": "question",
                "en": "What does living in harmony with a sustainable pace bring to Minh?",
                "vi": "Sống hài hòa với nhịp độ bền vững mang lại điều gì cho Minh?",
                "pauseAfter": 3.0,
                "start": 313.9,
                "end": 318.5,
                "pauseEnd": 321.5
            },
            {
                "id": "qa_33",
                "role": "answer",
                "en": "Mental clarity! It protects his wellbeing and helps both his work and life thrive! Awesome work!",
                "vi": "Sự sáng suốt trong tâm trí! Nó bảo vệ sức khỏe tinh thần và giúp cả công việc lẫn cuộc sống thăng hoa! Tuyệt vời lắm!",
                "start": 321.5,
                "end": 330.23
            }
        ],
        "storyDurationSec": 147.14,
        "qaDurationSec": 333.23,
        "povs": [
            {
                "key": "present",
                "label": "Hiện tại",
                "badge": "Thói quen",
                "timeMarker": "Whenever Minh finishes a proposal",
                "grammarNote": "Hiện tại đơn • Động từ thêm -s/-es với ngôi He/She (Minh, Linh)",
                "useDefaultStory": true
            },
            {
                "key": "past",
                "label": "Quá khứ",
                "badge": "Tuần trước",
                "timeMarker": "Last week",
                "grammarNote": "Quá khứ đơn • Động từ chia V2/V-ed (felt, let, gave, came, made, won, brought...)",
                "audioReady": true,
                "audio": "./audio/ministories/w14_pov_past.mp3",
                "durationSec": 145.89,
                "segments": [
                    {
                        "id": "p1",
                        "role": "story",
                        "en": "Last week, when Minh finished a design proposal and prepared to hand in his second draft, a sudden client email asked to postpone the launch by two weeks! Luckily, they did not call off the project completely, yet the unexpected delay still felt like a tough setback.",
                        "vi": "Tuần trước, khi Minh vừa xong bản đề xuất thiết kế và chuẩn bị nộp bản thảo thứ hai, một email bất ngờ của khách hàng đề nghị dời ngày ra mắt hai tuần! May là họ không hủy dự án, nhưng sự chậm trễ vẫn giống một trở ngại khó chịu.",
                        "changes": [
                            "Last week",
                            "finished",
                            "prepared",
                            "asked",
                            "did not call off",
                            "felt"
                        ],
                        "start": 0.0,
                        "end": 20.48
                    },
                    {
                        "id": "p2",
                        "role": "story",
                        "en": "At first, Minh felt deeply frustrated and disappointed, like the sudden shift had let him down after two intense weeks near burnout. He let out a long sigh, closed his laptop gently so he would not blow up or lose his temper, and stepped outside.",
                        "vi": "Ban đầu, Minh thấy vô cùng bực bội và thất vọng, cứ như sự thay đổi đột ngột đã làm anh hụt hẫng sau hai tuần căng thẳng sát ngưỡng kiệt sức. Anh thở dài, nhẹ nhàng gập máy tính lại để không nổi nóng rồi bước ra ngoài.",
                        "changes": [
                            "felt",
                            "had let",
                            "let out",
                            "closed",
                            "would not blow up",
                            "stepped"
                        ],
                        "start": 21.23,
                        "end": 39.62
                    },
                    {
                        "id": "p3",
                        "role": "story",
                        "en": "Linh listened with quiet empathy and reminded him that great work grows with patience. Her calm words helped him put out his anger, get over the disappointment, stay resilient, and see the extra time from a completely fresh perspective.",
                        "vi": "Linh đã lắng nghe đầy thấu hiểu và nhắc anh rằng thành quả tốt luôn lớn lên từ sự kiên nhẫn. Lời nói điềm tĩnh của cô giúp anh dập tắt cơn bực dọc, vượt qua thất vọng, giữ sự kiên cường và nhìn thời gian thêm từ góc nhìn mới.",
                        "changes": [
                            "listened",
                            "reminded",
                            "helped"
                        ],
                        "start": 40.37,
                        "end": 59.5
                    },
                    {
                        "id": "p4",
                        "role": "story",
                        "en": "Later that afternoon, Linh showed up with warm tea and invited Minh for an unhurried walk along the tranquil lakeside path. As the orange sunset painted the sky and friendly vendors put up warm lanterns near the stone bridge, his tired mind finally started to unwind.",
                        "vi": "Chiều hôm đó, Linh xuất hiện với trà ấm và rủ Minh đi dạo thong thả dọc con đường ven hồ tĩnh lặng. Khi hoàng hôn cam nhuộm rực bầu trời và các chủ quán treo đèn lồng gần cầu đá, tâm trí mệt mỏi của anh cuối cùng cũng bắt đầu thả lỏng.",
                        "changes": [
                            "showed up",
                            "invited",
                            "painted",
                            "started"
                        ],
                        "start": 60.25,
                        "end": 81.24
                    },
                    {
                        "id": "p5",
                        "role": "story",
                        "en": "Watching golden ripples on the water gave Minh a sudden creative spark! He came up with a brilliant new concept and a huge breakthrough, and realized he now had two bonus weeks to work on the layout and refine every tiny detail.",
                        "vi": "Ngắm những gợn sóng vàng trên mặt nước đã mang lại cho Minh tia cảm hứng sáng tạo! Anh nảy ra ý tưởng xuất sắc cùng bước đột phá lớn, rồi nhận ra mình có thêm hai tuần để trau chuốt bố cục và tinh chỉnh từng chi tiết nhỏ.",
                        "changes": [
                            "gave",
                            "came up with",
                            "realized",
                            "had"
                        ],
                        "start": 81.99,
                        "end": 102.28
                    },
                    {
                        "id": "p6",
                        "role": "story",
                        "en": "The next morning, Minh stayed flexible, adapted his strategy quickly, and called in Alex to collaborate on the revised homepage. Together they made up for the delay, enhanced the user experience, and won instant client approval!",
                        "vi": "Sáng hôm sau, Minh giữ tinh thần linh hoạt, nhanh chóng điều chỉnh chiến lược và gọi Alex cùng phối hợp sửa trang chủ. Cả hai đã bù đắp lại tiến độ, nâng cao trải nghiệm người dùng và nhận ngay sự phê duyệt của khách hàng!",
                        "changes": [
                            "stayed",
                            "adapted",
                            "called in",
                            "made up for",
                            "enhanced",
                            "won"
                        ],
                        "start": 103.03,
                        "end": 121.65
                    },
                    {
                        "id": "p7",
                        "role": "story",
                        "en": "Through that quiet lesson, Minh let rushed habits move out and let a calm, intentional daily rhythm move in. Living in harmony with a sustainable pace brought mental clarity, protected his wellbeing, and helped both his work and life thrive!",
                        "vi": "Qua bài học nhẹ nhàng đó, Minh đã để thói quen vội vã rời đi và đón nhịp sinh hoạt điềm tĩnh có chủ đích bước vào. Sống hài hòa với nhịp độ bền vững mang lại sự sáng suốt, bảo vệ sức khỏe tinh thần và giúp công việc lẫn cuộc sống thăng hoa!",
                        "changes": [
                            "let",
                            "brought",
                            "protected",
                            "helped"
                        ],
                        "start": 122.4,
                        "end": 142.88
                    }
                ]
            },
            {
                "key": "future",
                "label": "Tương lai",
                "badge": "Tháng tới",
                "timeMarker": "Next month",
                "grammarNote": "Tương lai đơn • will + động từ nguyên mẫu",
                "audioReady": true,
                "audio": "./audio/ministories/w14_pov_future.mp3",
                "durationSec": 149.88,
                "segments": [
                    {
                        "id": "f1",
                        "role": "story",
                        "en": "Next month, when Minh finishes a design proposal and prepares to hand in his second draft, a sudden client email will ask to postpone the launch by two weeks! Luckily, they will not call off the project completely, yet the unexpected delay will still feel like a tough setback.",
                        "vi": "Tháng tới, khi Minh vừa xong bản đề xuất thiết kế và chuẩn bị nộp bản thảo thứ hai, một email bất ngờ của khách hàng sẽ đề nghị dời ngày ra mắt hai tuần! May là họ sẽ không hủy dự án, nhưng sự chậm trễ vẫn sẽ giống một trở ngại khó chịu.",
                        "changes": [
                            "Next month",
                            "will ask",
                            "will not call off",
                            "will still feel"
                        ],
                        "start": 0.0,
                        "end": 22.43
                    },
                    {
                        "id": "f2",
                        "role": "story",
                        "en": "At first, Minh will feel deeply frustrated and disappointed, like the sudden shift has let him down after two intense weeks near burnout. He will let out a long sigh, close his laptop gently so he will not blow up or lose his temper, and step outside.",
                        "vi": "Ban đầu, Minh sẽ thấy bực bội và thất vọng sau hai tuần căng thẳng sát ngưỡng kiệt sức. Anh sẽ khẽ thở dài, nhẹ nhàng gập máy tính lại để không nổi nóng rồi bước ra ngoài.",
                        "changes": [
                            "will feel",
                            "will let out",
                            "close",
                            "will not blow up",
                            "step"
                        ],
                        "start": 23.18,
                        "end": 42.96
                    },
                    {
                        "id": "f3",
                        "role": "story",
                        "en": "Linh will listen with quiet empathy and remind him that great work grows with patience. Her calm words will help him put out his anger, get over the disappointment, stay resilient, and see the extra time from a completely fresh perspective.",
                        "vi": "Linh sẽ lắng nghe đầy thấu hiểu và nhắc anh rằng thành quả tốt luôn lớn lên từ sự kiên nhẫn. Lời nói điềm tĩnh của cô sẽ giúp anh dập tắt cơn bực dọc, vượt qua thất vọng, giữ sự kiên cường và nhìn thời gian thêm từ góc nhìn mới.",
                        "changes": [
                            "will listen",
                            "remind",
                            "will help"
                        ],
                        "start": 43.71,
                        "end": 63.45
                    },
                    {
                        "id": "f4",
                        "role": "story",
                        "en": "Later that afternoon, Linh will show up with warm tea and invite Minh for an unhurried walk along the tranquil lakeside path. As the orange sunset paints the sky and friendly vendors put up warm lanterns near the stone bridge, his tired mind will finally start to unwind.",
                        "vi": "Chiều hôm đó, Linh sẽ xuất hiện với trà ấm và rủ Minh đi dạo thong thả dọc con đường ven hồ tĩnh lặng. Khi hoàng hôn cam nhuộm rực bầu trời và các chủ quán treo đèn lồng gần cầu đá, tâm trí mệt mỏi của anh cuối cùng sẽ bắt đầu thả lỏng.",
                        "changes": [
                            "will show up",
                            "invite",
                            "will finally start"
                        ],
                        "start": 64.2,
                        "end": 86.26
                    },
                    {
                        "id": "f5",
                        "role": "story",
                        "en": "Watching golden ripples on the water will give Minh a sudden creative spark! He will come up with a brilliant new concept and a huge breakthrough, and realize he now has two bonus weeks to work on the layout and refine every tiny detail.",
                        "vi": "Ngắm những gợn sóng vàng trên mặt nước sẽ mang lại cho Minh tia cảm hứng sáng tạo! Anh sẽ nảy ra ý tưởng xuất sắc cùng bước đột phá lớn, rồi nhận ra mình có thêm hai tuần để trau chuốt bố cục và tinh chỉnh từng chi tiết nhỏ.",
                        "changes": [
                            "will give",
                            "will come up with",
                            "realize"
                        ],
                        "start": 87.01,
                        "end": 106.79
                    },
                    {
                        "id": "f6",
                        "role": "story",
                        "en": "The next morning, Minh will stay flexible, adapt his strategy quickly, and call in Alex to collaborate on the revised homepage. Together they will make up for the delay, enhance the user experience, and win instant client approval!",
                        "vi": "Sáng hôm sau, Minh sẽ giữ tinh thần linh hoạt, nhanh chóng điều chỉnh chiến lược và gọi Alex cùng phối hợp sửa trang chủ. Cả hai sẽ bù đắp lại tiến độ, nâng cao trải nghiệm người dùng và nhận ngay sự phê duyệt của khách hàng!",
                        "changes": [
                            "will stay",
                            "adapt",
                            "call in",
                            "will make up for",
                            "enhance",
                            "win"
                        ],
                        "start": 107.54,
                        "end": 125.74
                    },
                    {
                        "id": "f7",
                        "role": "story",
                        "en": "Through that quiet lesson, Minh will let rushed habits move out and let a calm, intentional daily rhythm move in. Living in harmony with a sustainable pace will bring mental clarity, protect his wellbeing, and help both his work and life thrive!",
                        "vi": "Qua bài học nhẹ nhàng đó, Minh sẽ để thói quen vội vã rời đi và đón nhịp sinh hoạt điềm tĩnh có chủ đích bước vào. Sống hài hòa với nhịp độ bền vững sẽ mang lại sự sáng suốt, bảo vệ sức khỏe tinh thần và giúp công việc lẫn cuộc sống thăng hoa!",
                        "changes": [
                            "will let",
                            "will bring",
                            "protect",
                            "help"
                        ],
                        "start": 126.49,
                        "end": 146.88
                    }
                ]
            }
        ]
    },
    {
        "id": "ms_warmup_week_15",
        "attachTo": "warmup_week_15",
        "week": 15,
        "voiceId": "pqHfZKP75CvOlQylNhV4",
        "voiceName": "Bill (American, Male)",
        "title": "The 100-Day Celebration at Uncle Hung's Cafe",
        "titleVi": "Tiệc kỷ niệm 100 ngày & Khởi đầu chặng mới tại quán chú Hùng",
        "subtitle": "Tổng ôn phản xạ Ngày 99–100 • 20 từ cốt lõi & 4 Phrasal Verbs",
        "level": "B1",
        "isPro": false,
        "audioReady": true,
        "audioMainStory": "./audio/ministories/w15_story.mp3",
        "audioListenAnswer": "./audio/ministories/w15_qa.mp3",
        "pauseAfterQuestionSec": 3.0,
        "targetWords": [
            {
                "term": "celebration",
                "vi": "buổi tiệc kỷ niệm, sự ăn mừng",
                "ipa": "/ˌselɪˈbreɪʃn/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "take place",
                "vi": "diễn ra, tổ chức",
                "ipa": "/teɪk pleɪs/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "reunion",
                "vi": "cuộc hội ngộ, sum họp",
                "ipa": "/ˌriːˈjuːnjən/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "look back",
                "vi": "nhìn lại, hồi tưởng lại",
                "ipa": "/lʊk bæk/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "reflect",
                "vi": "suy ngẫm, chiêm nghiệm lại",
                "ipa": "/rɪˈflekt/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "remarkable",
                "vi": "đáng nể, xuất sắc",
                "ipa": "/rɪˈmɑːrkəbl/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "bring up",
                "vi": "nhắc lại, gợi nhắc đến",
                "ipa": "/brɪŋ ʌp/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "recall",
                "vi": "nhớ lại, gợi nhớ",
                "ipa": "/rɪˈkɔːl/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "gratitude",
                "vi": "lòng biết ơn",
                "ipa": "/ˈɡrætɪtuːd/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "consistency",
                "vi": "sự đều đặn, nhất quán",
                "ipa": "/kənˈsɪstənsi/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "dedication",
                "vi": "sự tận tâm, kiên trì theo đuổi",
                "ipa": "/ˌdedɪˈkeɪʃn/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "perseverance",
                "vi": "sự bền bỉ, không bỏ cuộc",
                "ipa": "/ˌpɜːrsəˈvɪrəns/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "transformation",
                "vi": "sự chuyển hóa, thay đổi ngoạn mục",
                "ipa": "/ˌtrænsfərˈmeɪʃn/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "cheer",
                "vi": "reo hò, cổ vũ, chúc mừng",
                "ipa": "/tʃɪr/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "steadfast",
                "vi": "kiên định, vững vàng",
                "ipa": "/ˈstedfæst/",
                "pos": "adj",
                "type": "word"
            },
            {
                "term": "achievement",
                "vi": "thành tựu, thành quả",
                "ipa": "/əˈtʃiːvmənt/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "ambition",
                "vi": "hoài bão, khát vọng",
                "ipa": "/æmˈbɪʃn/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "vision",
                "vi": "tầm nhìn, hình dung tương lai",
                "ipa": "/ˈvɪʒn/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "potential",
                "vi": "tiềm năng",
                "ipa": "/pəˈtenʃl/",
                "pos": "n",
                "type": "word"
            },
            {
                "term": "flourish",
                "vi": "nở rộ, phát triển rực rỡ",
                "ipa": "/ˈflɜːrɪʃ/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "commit",
                "vi": "cam kết, quyết tâm theo đuổi",
                "ipa": "/kəˈmɪt/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "empower",
                "vi": "trao sức mạnh, tiếp thêm tự tin",
                "ipa": "/ɪmˈpaʊər/",
                "pos": "v",
                "type": "word"
            },
            {
                "term": "look forward to",
                "vi": "háo hức mong chờ",
                "ipa": "/lʊk ˈfɔːrwərd tuː/",
                "pos": "phr.v",
                "type": "pv"
            },
            {
                "term": "unstoppable",
                "vi": "không thể cản bước, đầy nội lực",
                "ipa": "/ʌnˈstɑːpəbl/",
                "pos": "adj",
                "type": "word"
            }
        ],
        "storySegments": [
            {
                "id": "s1",
                "role": "story",
                "en": "Every hundred days, a joyful celebration takes place at Uncle Hung's sunny cafe! Minh, Linh, Lan, and Nam gather for a warm Sunday reunion, and even Alex joins carrying a fresh pot of homemade egg coffee.",
                "vi": "Cứ sau mỗi một trăm ngày, một buổi tiệc kỷ niệm rộn ràng lại diễn ra tại quán cà phê ngập nắng của chú Hùng! Minh, Linh, Lan và Nam tụ họp trong buổi sum họp Chủ nhật ấm áp, và ngay cả Alex cũng góp mặt mang theo bình cà phê trứng tự pha thơm lừng.",
                "start": 0.0,
                "end": 18.53
            },
            {
                "id": "s2",
                "role": "story",
                "en": "Sitting together by the window, the friends look back and reflect on their remarkable journey since Day One. They laugh as they bring up funny memories and recall Lan's yellow suitcase mix-up and that super salty hotpot!",
                "vi": "Ngồi quây quần bên khung cửa sổ, nhóm bạn cùng nhìn lại và chiêm nghiệm chặng đường đáng nể kể từ Ngày đầu tiên. Họ bật cười khi nhắc lại những kỷ niệm hài hước và nhớ về vụ nhầm va-li màu vàng của Lan cùng nồi lẩu mặn chát năm nào!",
                "start": 19.28,
                "end": 36.65
            },
            {
                "id": "s3",
                "role": "story",
                "en": "Minh smiles with warm gratitude and reminds everyone that ten minutes of daily consistency beats five hours once a month. Their quiet dedication and perseverance turn tiny daily habits into a truly amazing transformation.",
                "vi": "Minh mỉm cười đầy lòng biết ơn và nhắc mọi người rằng mười phút đều đặn mỗi ngày luôn thắng năm tiếng học dồn mỗi tháng một lần. Sự kiên trì thầm lặng và bền bỉ của họ biến những thói quen nhỏ hằng ngày thành sự chuyển hóa thật đáng kinh ngạc.",
                "start": 37.4,
                "end": 57.65
            },
            {
                "id": "s4",
                "role": "story",
                "en": "Lan raises her cup to cheer for every steadfast friend who stays brave on tired days. Mastering one thousand core words and two hundred phrasal verbs is a huge personal achievement worth celebrating!",
                "vi": "Lan nâng ly chúc mừng từng người bạn kiên định vẫn giữ vững tinh thần ngay cả trong những ngày mệt mỏi. Làm chủ một nghìn từ cốt lõi và hai trăm cụm động từ là một thành tựu cá nhân to lớn rất đáng ăn mừng!",
                "start": 58.4,
                "end": 76.0
            },
            {
                "id": "s5",
                "role": "story",
                "en": "Next, each friend shares one fresh ambition and a clear vision for the next hundred days ahead. Nam reminds them that unlocking their true English potential is only just beginning.",
                "vi": "Tiếp đó, mỗi người bạn chia sẻ một khát vọng mới và tầm nhìn rõ ràng cho một trăm ngày tiếp theo. Nam nhắc cả nhóm rằng hành trình đánh thức tiềm năng tiếng Anh thực sự của họ mới chỉ vừa bắt đầu thôi.",
                "start": 76.75,
                "end": 91.47
            },
            {
                "id": "s6",
                "role": "story",
                "en": "Linh says that just like her balcony plants, good habits flourish when you commit to showing up with daily care. One thousand core words empower everyone to speak English naturally with real confidence.",
                "vi": "Linh chia sẻ rằng cũng như những chậu cây ban công của cô, thói quen tốt sẽ nở rộ khi bạn cam kết hiện diện và chăm chút mỗi ngày. Một nghìn từ cốt lõi trao cho mọi người sự tự tin thật sự để nói tiếng Anh một cách tự nhiên.",
                "start": 92.22,
                "end": 108.24
            },
            {
                "id": "s7",
                "role": "story",
                "en": "As Uncle Hung brings out sweet cakes, the whole group looks forward to the exciting chapter ahead. With a calm heart and steady habits, every learner finishes Day One Hundred feeling proud, grateful, and completely unstoppable!",
                "vi": "Khi chú Hùng bưng ra đĩa bánh ngọt, cả nhóm đều háo hức mong chờ chặng đường thú vị phía trước. Với tâm thế bình tĩnh và thói quen bền bỉ, mỗi người học khép lại Ngày thứ 100 trong niềm tự hào, biết ơn và tràn đầy nội lực không gì cản nổi!",
                "start": 108.99,
                "end": 127.15
            }
        ],
        "qaSegments": [
            {
                "id": "qa_01",
                "role": "story",
                "en": "Every hundred days, a joyful celebration takes place at Uncle Hung's sunny cafe! Minh, Linh, Lan, and Nam gather for a warm Sunday reunion, and even Alex joins carrying a fresh pot of homemade egg coffee.",
                "vi": "Cứ sau mỗi một trăm ngày, một buổi tiệc kỷ niệm rộn ràng lại diễn ra tại quán cà phê ngập nắng của chú Hùng! Minh, Linh, Lan và Nam tụ họp trong buổi sum họp Chủ nhật ấm áp, và ngay cả Alex cũng góp mặt mang theo bình cà phê trứng tự pha thơm lừng.",
                "start": 0.0,
                "end": 18.53
            },
            {
                "id": "qa_02",
                "role": "question",
                "en": "Where does the joyful hundred-day celebration take place?",
                "vi": "Buổi tiệc kỷ niệm 100 ngày rộn ràng diễn ra ở đâu?",
                "pauseAfter": 3.0,
                "start": 19.28,
                "end": 23.32,
                "pauseEnd": 26.32
            },
            {
                "id": "qa_03",
                "role": "answer",
                "en": "At Uncle Hung's sunny cafe! Minh, Linh, Lan, and Nam gather there for a warm Sunday reunion.",
                "vi": "Tại quán cà phê ngập nắng của chú Hùng! Minh, Linh, Lan và Nam tụ họp ở đó cho buổi sum họp Chủ nhật.",
                "start": 26.32,
                "end": 35.84
            },
            {
                "id": "qa_04",
                "role": "question",
                "en": "What does Alex carry when he joins the reunion?",
                "vi": "Alex mang theo thứ gì khi tham gia buổi hội ngộ?",
                "pauseAfter": 3.0,
                "start": 36.59,
                "end": 39.75,
                "pauseEnd": 42.75
            },
            {
                "id": "qa_05",
                "role": "answer",
                "en": "A fresh pot of homemade egg coffee! He really mastered brewing Vietnamese coffee!",
                "vi": "Một bình cà phê trứng tự pha thơm lừng! Anh ấy thực sự đã thành thạo pha cà phê Việt rồi!",
                "start": 42.75,
                "end": 49.86
            },
            {
                "id": "qa_06",
                "role": "story",
                "en": "Sitting together by the window, the friends look back and reflect on their remarkable journey since Day One. They laugh as they bring up funny memories and recall Lan's yellow suitcase mix-up and that super salty hotpot!",
                "vi": "Ngồi quây quần bên khung cửa sổ, nhóm bạn cùng nhìn lại và chiêm nghiệm chặng đường đáng nể kể từ Ngày đầu tiên. Họ bật cười khi nhắc lại những kỷ niệm hài hước và nhớ về vụ nhầm va-li màu vàng của Lan cùng nồi lẩu mặn chát năm nào!",
                "start": 50.86,
                "end": 68.23
            },
            {
                "id": "qa_07",
                "role": "question",
                "en": "What do the friends look back and reflect on by the window?",
                "vi": "Nhóm bạn nhìn lại và chiêm nghiệm điều gì bên khung cửa sổ?",
                "pauseAfter": 3.0,
                "start": 68.98,
                "end": 72.6,
                "pauseEnd": 75.6
            },
            {
                "id": "qa_08",
                "role": "answer",
                "en": "Their remarkable journey since Day One!",
                "vi": "Chặng đường đáng nể của họ kể từ Ngày đầu tiên!",
                "start": 75.6,
                "end": 78.29
            },
            {
                "id": "qa_09",
                "role": "question",
                "en": "Which funny memories do they bring up and recall?",
                "vi": "Họ nhắc lại và nhớ về những kỷ niệm hài hước nào?",
                "pauseAfter": 3.0,
                "start": 79.04,
                "end": 82.38,
                "pauseEnd": 85.38
            },
            {
                "id": "qa_10",
                "role": "answer",
                "en": "Lan's yellow suitcase mix-up and that super salty hotpot!",
                "vi": "Vụ nhầm chiếc va-li màu vàng của Lan và nồi lẩu mặn chát đó!",
                "start": 85.38,
                "end": 89.84
            },
            {
                "id": "qa_11",
                "role": "story",
                "en": "Minh smiles with warm gratitude and reminds everyone that ten minutes of daily consistency beats five hours once a month. Their quiet dedication and perseverance turn tiny daily habits into a truly amazing transformation.",
                "vi": "Minh mỉm cười đầy lòng biết ơn và nhắc mọi người rằng mười phút đều đặn mỗi ngày luôn thắng năm tiếng học dồn mỗi tháng một lần. Sự kiên trì thầm lặng và bền bỉ của họ biến những thói quen nhỏ hằng ngày thành sự chuyển hóa thật đáng kinh ngạc.",
                "start": 90.84,
                "end": 111.09
            },
            {
                "id": "qa_12",
                "role": "question",
                "en": "According to Minh, what beats studying five hours once a month?",
                "vi": "Theo Minh, điều gì thắng việc học dồn năm tiếng mỗi tháng một lần?",
                "pauseAfter": 3.0,
                "start": 111.84,
                "end": 116.72,
                "pauseEnd": 119.72
            },
            {
                "id": "qa_13",
                "role": "answer",
                "en": "Ten minutes of daily consistency! Daily consistency always wins.",
                "vi": "Mười phút đều đặn mỗi ngày! Sự đều đặn mỗi ngày luôn chiến thắng.",
                "start": 119.72,
                "end": 125.9
            },
            {
                "id": "qa_14",
                "role": "question",
                "en": "What do their quiet dedication and perseverance turn tiny daily habits into?",
                "vi": "Sự tận tâm thầm lặng và bền bỉ của họ biến thói quen nhỏ hằng ngày thành điều gì?",
                "pauseAfter": 3.0,
                "start": 126.65,
                "end": 132.41,
                "pauseEnd": 135.41
            },
            {
                "id": "qa_15",
                "role": "answer",
                "en": "A truly amazing transformation!",
                "vi": "Một sự chuyển hóa thật đáng kinh ngạc!",
                "start": 135.41,
                "end": 137.73
            },
            {
                "id": "qa_16",
                "role": "story",
                "en": "Lan raises her cup to cheer for every steadfast friend who stays brave on tired days. Mastering one thousand core words and two hundred phrasal verbs is a huge personal achievement worth celebrating!",
                "vi": "Lan nâng ly chúc mừng từng người bạn kiên định vẫn giữ vững tinh thần ngay cả trong những ngày mệt mỏi. Làm chủ một nghìn từ cốt lõi và hai trăm cụm động từ là một thành tựu cá nhân to lớn rất đáng ăn mừng!",
                "start": 138.73,
                "end": 156.33
            },
            {
                "id": "qa_17",
                "role": "question",
                "en": "Who does Lan raise her cup to cheer for?",
                "vi": "Lan nâng ly chúc mừng ai?",
                "pauseAfter": 3.0,
                "start": 157.08,
                "end": 160.1,
                "pauseEnd": 163.1
            },
            {
                "id": "qa_18",
                "role": "answer",
                "en": "Every steadfast friend who stays brave on tired days!",
                "vi": "Từng người bạn kiên định vẫn giữ vững tinh thần trong những ngày mệt mỏi!",
                "start": 163.1,
                "end": 168.02
            },
            {
                "id": "qa_19",
                "role": "question",
                "en": "What huge personal achievement are they celebrating today?",
                "vi": "Hôm nay họ đang ăn mừng thành tựu cá nhân to lớn nào?",
                "pauseAfter": 3.0,
                "start": 168.77,
                "end": 172.72,
                "pauseEnd": 175.72
            },
            {
                "id": "qa_20",
                "role": "answer",
                "en": "Mastering one thousand core words and two hundred phrasal verbs!",
                "vi": "Làm chủ một nghìn từ cốt lõi và hai trăm cụm động từ!",
                "start": 175.72,
                "end": 180.5
            },
            {
                "id": "qa_21",
                "role": "story",
                "en": "Next, each friend shares one fresh ambition and a clear vision for the next hundred days ahead. Nam reminds them that unlocking their true English potential is only just beginning.",
                "vi": "Tiếp đó, mỗi người bạn chia sẻ một khát vọng mới và tầm nhìn rõ ràng cho một trăm ngày tiếp theo. Nam nhắc cả nhóm rằng hành trình đánh thức tiềm năng tiếng Anh thực sự của họ mới chỉ vừa bắt đầu thôi.",
                "start": 181.5,
                "end": 196.22
            },
            {
                "id": "qa_22",
                "role": "question",
                "en": "What does each friend share for the next hundred days ahead?",
                "vi": "Mỗi người bạn chia sẻ điều gì cho một trăm ngày tiếp theo?",
                "pauseAfter": 3.0,
                "start": 196.97,
                "end": 200.78,
                "pauseEnd": 203.78
            },
            {
                "id": "qa_23",
                "role": "answer",
                "en": "One fresh ambition and a clear vision for the next hundred days!",
                "vi": "Một khát vọng mới và tầm nhìn rõ ràng cho một trăm ngày tới!",
                "start": 203.78,
                "end": 208.19
            },
            {
                "id": "qa_24",
                "role": "question",
                "en": "Does Nam say their English journey is completely finished now?",
                "vi": "Nam có bảo hành trình tiếng Anh của họ đến đây là hết hoàn toàn rồi không?",
                "pauseAfter": 3.0,
                "start": 208.94,
                "end": 212.89,
                "pauseEnd": 215.89
            },
            {
                "id": "qa_25",
                "role": "answer",
                "en": "No! He reminds them that unlocking their true English potential is only just beginning!",
                "vi": "Không! Anh nhắc họ rằng việc đánh thức tiềm năng tiếng Anh thực sự mới chỉ vừa bắt đầu thôi!",
                "start": 215.89,
                "end": 221.74
            },
            {
                "id": "qa_26",
                "role": "story",
                "en": "Linh says that just like her balcony plants, good habits flourish when you commit to showing up with daily care. One thousand core words empower everyone to speak English naturally with real confidence.",
                "vi": "Linh chia sẻ rằng cũng như những chậu cây ban công của cô, thói quen tốt sẽ nở rộ khi bạn cam kết hiện diện và chăm chút mỗi ngày. Một nghìn từ cốt lõi trao cho mọi người sự tự tin thật sự để nói tiếng Anh một cách tự nhiên.",
                "start": 222.74,
                "end": 238.76
            },
            {
                "id": "qa_27",
                "role": "question",
                "en": "What does Linh compare good daily habits to?",
                "vi": "Linh so sánh những thói quen tốt hằng ngày với thứ gì?",
                "pauseAfter": 3.0,
                "start": 239.51,
                "end": 242.34,
                "pauseEnd": 245.34
            },
            {
                "id": "qa_28",
                "role": "answer",
                "en": "Her balcony plants! Good habits flourish when you commit to showing up with daily care.",
                "vi": "Những chậu cây ban công của cô! Thói quen tốt sẽ nở rộ khi bạn cam kết chăm chút mỗi ngày.",
                "start": 245.34,
                "end": 251.47
            },
            {
                "id": "qa_29",
                "role": "question",
                "en": "What do one thousand core words empower everyone to do?",
                "vi": "Một nghìn từ cốt lõi tiếp thêm sức mạnh cho mọi người làm điều gì?",
                "pauseAfter": 3.0,
                "start": 252.22,
                "end": 256.03,
                "pauseEnd": 259.03
            },
            {
                "id": "qa_30",
                "role": "answer",
                "en": "To speak English naturally with real confidence!",
                "vi": "Nói tiếng Anh tự nhiên với sự tự tin thật sự!",
                "start": 259.03,
                "end": 262.23
            },
            {
                "id": "qa_31",
                "role": "story",
                "en": "As Uncle Hung brings out sweet cakes, the whole group looks forward to the exciting chapter ahead. With a calm heart and steady habits, every learner finishes Day One Hundred feeling proud, grateful, and completely unstoppable!",
                "vi": "Khi chú Hùng bưng ra đĩa bánh ngọt, cả nhóm đều háo hức mong chờ chặng đường thú vị phía trước. Với tâm thế bình tĩnh và thói quen bền bỉ, mỗi người học khép lại Ngày thứ 100 trong niềm tự hào, biết ơn và tràn đầy nội lực không gì cản nổi!",
                "start": 263.23,
                "end": 281.39
            },
            {
                "id": "qa_32",
                "role": "question",
                "en": "How does every learner feel as they finish Day One Hundred?",
                "vi": "Mỗi người học cảm thấy thế nào khi hoàn thành Ngày thứ 100?",
                "pauseAfter": 3.0,
                "start": 282.14,
                "end": 285.9,
                "pauseEnd": 288.9
            },
            {
                "id": "qa_33",
                "role": "answer",
                "en": "Proud, grateful, and completely unstoppable! Congratulations on finishing all fifteen weeks—you did it!",
                "vi": "Tự hào, biết ơn và tràn đầy nội lực không gì cản nổi! Chúc mừng bạn đã hoàn thành trọn vẹn 15 tuần—bạn làm được rồi!",
                "start": 288.9,
                "end": 300.32
            }
        ],
        "storyDurationSec": 130.15,
        "qaDurationSec": 303.32,
        "povs": [
            {
                "key": "present",
                "label": "Hiện tại",
                "badge": "Thói quen",
                "timeMarker": "Every hundred days",
                "grammarNote": "Hiện tại đơn • Động từ thêm -s/-es với ngôi số ít (celebration, Minh, Lan, Linh, group...)",
                "useDefaultStory": true
            },
            {
                "key": "past",
                "label": "Quá khứ",
                "badge": "Chủ nhật vừa qua",
                "timeMarker": "Last Sunday",
                "grammarNote": "Quá khứ đơn • Động từ chia V2/V-ed (took, brought, turned, was, said, finished...)",
                "audioReady": true,
                "audio": "./audio/ministories/w15_pov_past.mp3",
                "durationSec": 126.66,
                "segments": [
                    {
                        "id": "p1",
                        "role": "story",
                        "en": "Last Sunday, a joyful celebration took place at Uncle Hung's sunny cafe! Minh, Linh, Lan, and Nam gathered for a warm reunion, and even Alex joined carrying a fresh pot of homemade egg coffee.",
                        "vi": "Chủ nhật vừa qua, một buổi tiệc kỷ niệm rộn ràng đã diễn ra tại quán cà phê ngập nắng của chú Hùng! Minh, Linh, Lan và Nam tụ họp ấm áp, và ngay cả Alex cũng góp mặt mang theo bình cà phê trứng tự pha.",
                        "changes": [
                            "Last Sunday",
                            "took place",
                            "gathered",
                            "joined"
                        ],
                        "start": 0.0,
                        "end": 16.49
                    },
                    {
                        "id": "p2",
                        "role": "story",
                        "en": "Sitting together by the window, the friends looked back and reflected on their remarkable journey since Day One. They laughed as they brought up funny memories and recalled Lan's yellow suitcase mix-up and that super salty hotpot!",
                        "vi": "Ngồi quây quần bên cửa sổ, nhóm bạn đã nhìn lại và chiêm nghiệm chặng đường đáng nể từ Ngày đầu tiên. Họ bật cười khi nhắc lại những kỷ niệm vui và nhớ về vụ nhầm va-li màu vàng của Lan cùng nồi lẩu mặn chát!",
                        "changes": [
                            "looked back",
                            "reflected",
                            "laughed",
                            "brought up",
                            "recalled"
                        ],
                        "start": 17.24,
                        "end": 34.28
                    },
                    {
                        "id": "p3",
                        "role": "story",
                        "en": "Minh smiled with warm gratitude and reminded everyone that ten minutes of daily consistency beats five hours once a month. Their quiet dedication and perseverance turned tiny daily habits into a truly amazing transformation.",
                        "vi": "Minh mỉm cười đầy biết ơn và nhắc mọi người rằng mười phút đều đặn mỗi ngày luôn thắng năm tiếng học dồn mỗi tháng một lần. Sự kiên trì thầm lặng và bền bỉ của họ đã biến thói quen nhỏ hằng ngày thành sự chuyển hóa đáng kinh ngạc.",
                        "changes": [
                            "smiled",
                            "reminded",
                            "turned"
                        ],
                        "start": 35.03,
                        "end": 54.12
                    },
                    {
                        "id": "p4",
                        "role": "story",
                        "en": "Lan raised her cup to cheer for every steadfast friend who stayed brave on tired days. Mastering one thousand core words and two hundred phrasal verbs was a huge personal achievement worth celebrating!",
                        "vi": "Lan đã nâng ly chúc mừng từng người bạn kiên định vẫn giữ vững tinh thần trong những ngày mệt mỏi. Làm chủ một nghìn từ cốt lõi và hai trăm cụm động từ thực sự là thành tựu cá nhân to lớn rất đáng ăn mừng!",
                        "changes": [
                            "raised",
                            "stayed",
                            "was"
                        ],
                        "start": 54.87,
                        "end": 71.96
                    },
                    {
                        "id": "p5",
                        "role": "story",
                        "en": "Next, each friend shared one fresh ambition and a clear vision for the next hundred days ahead. Nam reminded them that unlocking their true English potential was only just beginning.",
                        "vi": "Tiếp đó, mỗi người bạn đã chia sẻ một khát vọng mới và tầm nhìn rõ ràng cho một trăm ngày tới. Nam nhắc họ rằng việc đánh thức tiềm năng tiếng Anh thực sự mới chỉ vừa bắt đầu.",
                        "changes": [
                            "shared",
                            "reminded",
                            "was"
                        ],
                        "start": 72.71,
                        "end": 86.5
                    },
                    {
                        "id": "p6",
                        "role": "story",
                        "en": "Linh said that just like her balcony plants, good habits flourished when you committed to showing up with daily care. One thousand core words empowered everyone to speak English naturally with real confidence.",
                        "vi": "Linh nói rằng cũng như những chậu cây ban công của cô, thói quen tốt đã nở rộ khi bạn cam kết chăm chút mỗi ngày. Một nghìn từ cốt lõi đã trao cho mọi người sự tự tin thật sự để nói tiếng Anh tự nhiên.",
                        "changes": [
                            "said",
                            "flourished",
                            "committed",
                            "empowered"
                        ],
                        "start": 87.25,
                        "end": 104.06
                    },
                    {
                        "id": "p7",
                        "role": "story",
                        "en": "As Uncle Hung brought out sweet cakes, the whole group looked forward to the exciting chapter ahead. With a calm heart and steady habits, every learner finished Day One Hundred feeling proud, grateful, and completely unstoppable!",
                        "vi": "Khi chú Hùng bưng đĩa bánh ngọt ra, cả nhóm đều háo hức mong chờ chặng đường thú vị phía trước. Với tâm thế bình tĩnh và thói quen bền bỉ, mỗi người học đã khép lại Ngày thứ 100 đầy tự hào, biết ơn và không gì cản nổi!",
                        "changes": [
                            "brought out",
                            "looked forward to",
                            "finished"
                        ],
                        "start": 104.81,
                        "end": 123.66
                    }
                ]
            },
            {
                "key": "future",
                "label": "Tương lai",
                "badge": "Chủ nhật tới",
                "timeMarker": "Next Sunday",
                "grammarNote": "Tương lai đơn • will + động từ nguyên mẫu",
                "audioReady": true,
                "audio": "./audio/ministories/w15_pov_future.mp3",
                "durationSec": 132.01,
                "segments": [
                    {
                        "id": "f1",
                        "role": "story",
                        "en": "Next Sunday, a joyful celebration will take place at Uncle Hung's sunny cafe! Minh, Linh, Lan, and Nam will gather for a warm reunion, and even Alex will join carrying a fresh pot of homemade egg coffee.",
                        "vi": "Chủ nhật tới, một buổi tiệc kỷ niệm rộn ràng sẽ diễn ra tại quán cà phê ngập nắng của chú Hùng! Minh, Linh, Lan và Nam sẽ tụ họp ấm áp, và ngay cả Alex cũng sẽ góp mặt mang theo bình cà phê trứng tự pha.",
                        "changes": [
                            "Next Sunday",
                            "will take place",
                            "will gather",
                            "will join"
                        ],
                        "start": 0.0,
                        "end": 19.74
                    },
                    {
                        "id": "f2",
                        "role": "story",
                        "en": "Sitting together by the window, the friends will look back and reflect on their remarkable journey since Day One. They will laugh as they bring up funny memories and recall Lan's yellow suitcase mix-up and that super salty hotpot!",
                        "vi": "Ngồi quây quần bên cửa sổ, nhóm bạn sẽ nhìn lại và chiêm nghiệm chặng đường đáng nể từ Ngày đầu tiên. Họ sẽ bật cười khi nhắc lại những kỷ niệm vui và nhớ về vụ nhầm va-li màu vàng của Lan cùng nồi lẩu mặn chát!",
                        "changes": [
                            "will look back",
                            "reflect",
                            "will laugh"
                        ],
                        "start": 20.49,
                        "end": 37.25
                    },
                    {
                        "id": "f3",
                        "role": "story",
                        "en": "Minh will smile with warm gratitude and remind everyone that ten minutes of daily consistency beats five hours once a month. Their quiet dedication and perseverance will turn tiny daily habits into a truly amazing transformation.",
                        "vi": "Minh sẽ mỉm cười đầy biết ơn và nhắc mọi người rằng mười phút đều đặn mỗi ngày luôn thắng năm tiếng học dồn mỗi tháng một lần. Sự kiên trì thầm lặng và bền bỉ sẽ biến thói quen nhỏ hằng ngày thành sự chuyển hóa đáng kinh ngạc.",
                        "changes": [
                            "will smile",
                            "remind",
                            "will turn"
                        ],
                        "start": 38.0,
                        "end": 57.83
                    },
                    {
                        "id": "f4",
                        "role": "story",
                        "en": "Lan will raise her cup to cheer for every steadfast friend who stays brave on tired days. Mastering one thousand core words and two hundred phrasal verbs will be a huge personal achievement worth celebrating!",
                        "vi": "Lan sẽ nâng ly chúc mừng từng người bạn kiên định vẫn giữ vững tinh thần trong những ngày mệt mỏi. Làm chủ một nghìn từ cốt lõi và hai trăm cụm động từ sẽ là một thành tựu cá nhân to lớn rất đáng ăn mừng!",
                        "changes": [
                            "will raise",
                            "will be"
                        ],
                        "start": 58.58,
                        "end": 77.9
                    },
                    {
                        "id": "f5",
                        "role": "story",
                        "en": "Next, each friend will share one fresh ambition and a clear vision for the next hundred days ahead. Nam will remind them that unlocking their true English potential is only just beginning.",
                        "vi": "Tiếp đó, mỗi người bạn sẽ chia sẻ một khát vọng mới và tầm nhìn rõ ràng cho một trăm ngày tới. Nam sẽ nhắc cả nhóm rằng việc đánh thức tiềm năng tiếng Anh thực sự mới chỉ vừa bắt đầu.",
                        "changes": [
                            "will share",
                            "will remind"
                        ],
                        "start": 78.65,
                        "end": 93.09
                    },
                    {
                        "id": "f6",
                        "role": "story",
                        "en": "Linh will say that just like her balcony plants, good habits will flourish when you commit to showing up with daily care. One thousand core words will empower everyone to speak English naturally with real confidence.",
                        "vi": "Linh sẽ nói rằng cũng như những chậu cây ban công của cô, thói quen tốt sẽ nở rộ khi bạn cam kết chăm chút mỗi ngày. Một nghìn từ cốt lõi sẽ trao cho mọi người sự tự tin thật sự để nói tiếng Anh tự nhiên.",
                        "changes": [
                            "will say",
                            "will flourish",
                            "will empower"
                        ],
                        "start": 93.84,
                        "end": 110.23
                    },
                    {
                        "id": "f7",
                        "role": "story",
                        "en": "As Uncle Hung brings out sweet cakes, the whole group will look forward to the exciting chapter ahead. With a calm heart and steady habits, every learner will finish Day One Hundred feeling proud, grateful, and completely unstoppable!",
                        "vi": "Khi chú Hùng bưng bánh ngọt ra, cả nhóm sẽ háo hức mong chờ chặng đường thú vị phía trước. Với tâm thế bình tĩnh và thói quen bền bỉ, mỗi người học sẽ khép lại Ngày thứ 100 đầy tự hào, biết ơn và không gì cản nổi!",
                        "changes": [
                            "will look forward to",
                            "will finish"
                        ],
                        "start": 110.98,
                        "end": 129.0
                    }
                ]
            }
        ]
    }
]
/* VA_MINISTORIES_JSON_END */;

window.VA_MINISTORY_BY_ID = {};
window.VA_MINISTORY_BY_ATTACH = {};
(window.VA_MINISTORIES || []).forEach(ms => {
    window.VA_MINISTORY_BY_ID[ms.id] = ms;
    if (ms.attachTo) window.VA_MINISTORY_BY_ATTACH[ms.attachTo] = ms;
});
