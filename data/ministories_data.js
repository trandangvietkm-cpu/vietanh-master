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
                "audioReady": false,
                "audio": "",
                "durationSec": 0,
                "segments": [
                    {
                        "id": "p1",
                        "role": "story",
                        "en": "Yesterday morning, Minh woke up early at six a.m., but he got up at nine a.m.!",
                        "vi": "Sáng hôm qua, Minh đã tỉnh giấc sớm lúc 6 giờ, nhưng tận 9 giờ anh ấy mới ra khỏi giường!",
                        "changes": ["Yesterday morning", "woke up", "got up"],
                        "start": 0,
                        "end": 0
                    },
                    {
                        "id": "p2",
                        "role": "story",
                        "en": "He turned off the kitchen light, took his phone and bag, and left home.",
                        "vi": "Anh ấy đã tắt đèn nhà bếp, cầm điện thoại và túi xách, rồi rời khỏi nhà.",
                        "changes": ["turned off", "took", "left"],
                        "start": 0,
                        "end": 0
                    },
                    {
                        "id": "p3",
                        "role": "story",
                        "en": "He got on a bus near his street, and got off at a quiet café.",
                        "vi": "Anh ấy đã lên một chuyến xe buýt gần phố nhà mình, và xuống xe ở một quán cà phê yên tĩnh.",
                        "changes": ["got on", "got off"],
                        "start": 0,
                        "end": 0
                    },
                    {
                        "id": "p4",
                        "role": "story",
                        "en": "Minh was hungry, so he ate out. He checked the menu and ordered cheap coffee and breakfast.",
                        "vi": "Minh đã thấy đói nên anh ấy đi ăn ngoài. Anh ấy đã xem thực đơn rồi gọi cà phê giá rẻ và bữa sáng.",
                        "changes": ["was", "ate out", "checked", "ordered"],
                        "start": 0,
                        "end": 0
                    },
                    {
                        "id": "p5",
                        "role": "story",
                        "en": "At a small table, he practiced English. He looked up new words and wrote down short notes.",
                        "vi": "Tại một chiếc bàn nhỏ, anh ấy đã luyện tiếng Anh. Anh ấy đã tra cứu từ mới và ghi chép những ghi chú ngắn.",
                        "changes": ["practiced", "looked up", "wrote down"],
                        "start": 0,
                        "end": 0
                    },
                    {
                        "id": "p6",
                        "role": "story",
                        "en": "Later, his friend Lan came to hang out, and Minh paid for the bill by card.",
                        "vi": "Sau đó, bạn anh ấy là Lan đã đến đi chơi cùng, và Minh đã thanh toán hóa đơn bằng thẻ.",
                        "changes": ["came", "paid for"],
                        "start": 0,
                        "end": 0
                    },
                    {
                        "id": "p7",
                        "role": "story",
                        "en": "Minh felt a bit tired yesterday, but he calmed down, smiled, and never gave up!",
                        "vi": "Hôm qua Minh đã cảm thấy hơi mệt một chút, nhưng anh ấy đã bình tĩnh lại, mỉm cười và không bao giờ bỏ cuộc!",
                        "changes": ["felt", "yesterday", "calmed down", "smiled", "gave up"],
                        "start": 0,
                        "end": 0
                    }
                ]
            },
            {
                "key": "future",
                "label": "Tương lai",
                "badge": "Ngày mai",
                "timeMarker": "Tomorrow morning",
                "grammarNote": "Tương lai đơn • will + động từ nguyên mẫu (không chia -s/-es)",
                "audioReady": false,
                "audio": "",
                "durationSec": 0,
                "segments": [
                    {
                        "id": "f1",
                        "role": "story",
                        "en": "Tomorrow morning, Minh will wake up early at six a.m., but he will get up at nine a.m.!",
                        "vi": "Sáng mai, Minh sẽ tỉnh giấc sớm lúc 6 giờ, nhưng tận 9 giờ anh ấy mới ra khỏi giường!",
                        "changes": ["Tomorrow morning", "will wake up", "will get up"],
                        "start": 0,
                        "end": 0
                    },
                    {
                        "id": "f2",
                        "role": "story",
                        "en": "He will turn off the kitchen light, take his phone and bag, and leave home.",
                        "vi": "Anh ấy sẽ tắt đèn nhà bếp, cầm điện thoại và túi xách, rồi rời khỏi nhà.",
                        "changes": ["will turn off", "take", "leave"],
                        "start": 0,
                        "end": 0
                    },
                    {
                        "id": "f3",
                        "role": "story",
                        "en": "He will get on a bus near his street, and get off at a quiet café.",
                        "vi": "Anh ấy sẽ lên một chuyến xe buýt gần phố nhà mình, và xuống xe ở một quán cà phê yên tĩnh.",
                        "changes": ["will get on", "get off"],
                        "start": 0,
                        "end": 0
                    },
                    {
                        "id": "f4",
                        "role": "story",
                        "en": "Minh will be hungry, so he will eat out. He will check the menu and order cheap coffee and breakfast.",
                        "vi": "Minh sẽ thấy đói nên anh ấy sẽ đi ăn ngoài. Anh ấy sẽ xem thực đơn rồi gọi cà phê giá rẻ và bữa sáng.",
                        "changes": ["will be", "will eat out", "will check", "order"],
                        "start": 0,
                        "end": 0
                    },
                    {
                        "id": "f5",
                        "role": "story",
                        "en": "At a small table, he will practice English. He will look up new words and write down short notes.",
                        "vi": "Tại một chiếc bàn nhỏ, anh ấy sẽ luyện tiếng Anh. Anh ấy sẽ tra cứu từ mới và ghi chép những ghi chú ngắn.",
                        "changes": ["will practice", "will look up", "write down"],
                        "start": 0,
                        "end": 0
                    },
                    {
                        "id": "f6",
                        "role": "story",
                        "en": "Later, his friend Lan will come to hang out, and Minh will pay for the bill by card.",
                        "vi": "Sau đó, bạn anh ấy là Lan sẽ đến đi chơi cùng, và Minh sẽ thanh toán hóa đơn bằng thẻ.",
                        "changes": ["will come", "will pay for"],
                        "start": 0,
                        "end": 0
                    },
                    {
                        "id": "f7",
                        "role": "story",
                        "en": "Minh will feel a bit tired tomorrow, but he will calm down, smile, and never give up!",
                        "vi": "Ngày mai Minh sẽ cảm thấy hơi mệt một chút, nhưng anh ấy sẽ bình tĩnh lại, mỉm cười và không bao giờ bỏ cuộc!",
                        "changes": ["will feel", "tomorrow", "will calm down", "smile", "give up"],
                        "start": 0,
                        "end": 0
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
