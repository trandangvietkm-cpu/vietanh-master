/**
 * MODULE PHÁT ÂM IPA CHO NGƯỜI VIỆT TỰ HỌC (js/ipa_studio.js)
 * - Tự động gắn nút "Phát âm IPA" vào menu bên trái (ngay dưới "Từ điển 3K")
 * - Tự động đăng ký trang #view-ipa vào router switchTab('ipa')
 * - Gồm 2 Tab thực chiến:
 *    1. Bảng 44 Âm Thông Minh + Thẻ Khẩu Hình (Môi - Lưỡi - Răng, Bẫy Việt hóa, Loa chuẩn/chậm, Lưu vào Sổ tay)
 *    2. Luyện Tai Cặp Âm Dễ Nhầm (10 bộ tử huyệt: Nghe đối chiếu A ↔ B + Mini-game Tai tinh 10 câu)
 */

(function () {
    const STORAGE_PRACTICED_KEY = 'va_ipa_practiced_v1';
    const STORAGE_REWARDED_KEY = 'va_ipa_rewarded_xp_v1';

    // ==================== 1. DỮ LIỆU 44 ÂM IPA CHUẨN CHO NGƯỜI VIỆT ====================
    const IPA_SOUNDS = [
        // --- 12 NGUYÊN ÂM ĐƠN (Xếp thành 6 cặp Ngắn - Dài) ---
        {
            id: 'ih', symbol: 'ɪ', group: 'vowel_short', pairId: 'i_long',
            name: 'Nguyên âm ngắn /ɪ/', voicing: 'vowel_short', hardVN: false,
            mouth: 'Môi thả lỏng tự nhiên, không kéo rộng. Phát âm gọn và dứt khoát giữa âm "i" và "ê" của tiếng Việt, cực nhanh.',
            trap: 'Hay kéo dài thành "i" tiếng Việt khiến "ship" (tàu thủy) nghe giống hệt "sheep" (con cừu).',
            spelling: 'i (sit, big), y (gym), e (pretty)',
            examples: [
                { word: 'ship', ipa: '/ʃɪp/', vi: 'tàu thủy' },
                { word: 'sit', ipa: '/sɪt/', vi: 'ngồi' },
                { word: 'big', ipa: '/bɪɡ/', vi: 'to lớn' }
            ]
        },
        {
            id: 'i_long', symbol: 'iː', group: 'vowel_long', pairId: 'ih',
            name: 'Nguyên âm dài /iː/', voicing: 'vowel_long', hardVN: false,
            mouth: 'Khóe miệng kéo ngang sang hai bên như đang mỉm cười, lưỡi nâng cao gần vòm miệng. Kéo dài âm "i" khoảng 2 nhịp.',
            trap: 'Đọc quá ngắn và thiếu căng môi sẽ làm mất sự phân biệt với âm /ɪ/.',
            spelling: 'ee (see), ea (eat), ie (piece)',
            examples: [
                { word: 'sheep', ipa: '/ʃiːp/', vi: 'con cừu' },
                { word: 'see', ipa: '/siː/', vi: 'nhìn thấy' },
                { word: 'eat', ipa: '/iːt/', vi: 'ăn' }
            ]
        },
        {
            id: 'uh_short', symbol: 'ʊ', group: 'vowel_short', pairId: 'u_long',
            name: 'Nguyên âm ngắn /ʊ/', voicing: 'vowel_short', hardVN: false,
            mouth: 'Môi hơi tròn và thả lỏng (không chu chặt). Phát âm rất ngắn, lai giữa "u" và "ư" trong cổ họng.',
            trap: 'Đọc thành "u" tròn môi kéo dài của tiếng Việt, khiến "good" hoặc "book" nghe nặng nề.',
            spelling: 'oo (book, good), u (put), oul (could)',
            examples: [
                { word: 'book', ipa: '/bʊk/', vi: 'quyển sách' },
                { word: 'good', ipa: '/ɡʊd/', vi: 'tốt' },
                { word: 'put', ipa: '/pʊt/', vi: 'đặt, để' }
            ]
        },
        {
            id: 'u_long', symbol: 'uː', group: 'vowel_long', pairId: 'uh_short',
            name: 'Nguyên âm dài /uː/', voicing: 'vowel_long', hardVN: false,
            mouth: 'Chu môi tròn nhỏ hẳn về phía trước như đang huýt sáo, kéo dài âm "u" chắc và sâu.',
            trap: 'Môi không chu đủ tròn làm âm bị dẹt giống âm /ʊ/ ngắn.',
            spelling: 'oo (food), u (blue), ew (new)',
            examples: [
                { word: 'food', ipa: '/fuːd/', vi: 'đồ ăn' },
                { word: 'blue', ipa: '/bluː/', vi: 'màu xanh dương' },
                { word: 'school', ipa: '/skuːl/', vi: 'trường học' }
            ]
        },
        {
            id: 'e_short', symbol: 'e', group: 'vowel_short', pairId: 'ae',
            name: 'Nguyên âm ngắn /e/', voicing: 'vowel_short', hardVN: false,
            mouth: 'Miệng mở vừa phải theo chiều ngang, đầu lưỡi chạm nhẹ răng cửa dưới. Phát âm gọn giữa "e" và "ê".',
            trap: 'Thường bị nhầm lẫn khi đối chiếu với âm /æ/ mở hàm rộng (bed vs. bad).',
            spelling: 'e (bed, pen), ea (head, bread)',
            examples: [
                { word: 'bed', ipa: '/bed/', vi: 'cái giường' },
                { word: 'pen', ipa: '/pen/', vi: 'cây bút' },
                { word: 'red', ipa: '/red/', vi: 'màu đỏ' }
            ]
        },
        {
            id: 'ae', symbol: 'æ', group: 'vowel_short', pairId: 'e_short',
            name: 'Âm "e bẹt" /æ/', voicing: 'vowel_short', hardVN: true,
            mouth: 'Hạ hàm dưới xuống thật rộng (như lúc nói chữ "a"), đầu lưỡi ép sát răng dưới, nhưng phát ra âm "e" dứt khoát.',
            trap: 'Người Việt hay khép miệng đọc thành "e" thường, khiến "bad" (xấu) nghe thành "bed" (giường) và "man" thành "men".',
            spelling: 'a trong âm tiết đóng (cat, man, bad, bag)',
            examples: [
                { word: 'bad', ipa: '/bæd/', vi: 'tệ, xấu' },
                { word: 'cat', ipa: '/kæt/', vi: 'con mèo' },
                { word: 'man', ipa: '/mæn/', vi: 'người đàn ông' }
            ]
        },
        {
            id: 'wedge', symbol: 'ʌ', group: 'vowel_short', pairId: 'a_long',
            name: 'Nguyên âm ngắn /ʌ/', voicing: 'vowel_short', hardVN: false,
            mouth: 'Miệng mở tự nhiên vừa phải, lưỡi nằm thấp ở giữa. Phát âm gọn, dứt khoát gần giống âm "ă" hoặc "ơ" nhẹ.',
            trap: 'Đọc quá mở và kéo dài thành "a", làm nhầm "cup" (cái cốc) hoặc "cut" (cắt) sang "cart".',
            spelling: 'u (cup, sun), o (come, love), ou (young)',
            examples: [
                { word: 'cup', ipa: '/kʌp/', vi: 'cái cốc' },
                { word: 'sun', ipa: '/sʌn/', vi: 'mặt trời' },
                { word: 'bus', ipa: '/bʌs/', vi: 'xe buýt' }
            ]
        },
        {
            id: 'a_long', symbol: 'ɑː', group: 'vowel_long', pairId: 'wedge',
            name: 'Nguyên âm dài /ɑː/', voicing: 'vowel_long', hardVN: false,
            mouth: 'Mở hàm sâu xuống dưới (như khi bác sĩ bảo "há miệng nói a"), cuống lưỡi hạ thấp, kéo dài âm "a" trầm trong họng (khi mặt chữ có "r" như car, park, giọng Mỹ uốn lưỡi phát rõ âm /r/).',
            trap: 'Đọc nông ở đầu miệng giống chữ "a" tiếng Việt nên thiếu độ sâu và vang.',
            spelling: 'ar (car, park), a (father, fast)',
            examples: [
                { word: 'car', ipa: '/kɑː(r)/', vi: 'xe ô tô' },
                { word: 'park', ipa: '/pɑːk/', vi: 'công viên' },
                { word: 'father', ipa: '/ˈfɑːðə(r)/', vi: 'bố, cha' }
            ]
        },
        {
            id: 'o_short', symbol: 'ɒ', group: 'vowel_short', pairId: 'o_long',
            name: 'Nguyên âm ngắn /ɒ/', voicing: 'vowel_short', hardVN: false,
            mouth: 'Miệng mở rộng, môi hơi tròn nhẹ, phát âm rất ngắn và gọn gần giống chữ "o" tiếng Việt (giọng Mỹ mở rộng hơn thành /ɑː/, ví dụ hot /hɑːt/).',
            trap: 'Đọc kéo dài và tròn môi quá mức sẽ biến thành âm /ɔː/.',
            spelling: 'o (hot, dog, box), a sau w (want, wash)',
            examples: [
                { word: 'hot', ipa: '/hɒt/', vi: 'nóng' },
                { word: 'dog', ipa: '/dɒɡ/', vi: 'con chó' },
                { word: 'box', ipa: '/bɒks/', vi: 'cái hộp' }
            ]
        },
        {
            id: 'o_long', symbol: 'ɔː', group: 'vowel_long', pairId: 'o_short',
            name: 'Nguyên âm dài /ɔː/', voicing: 'vowel_long', hardVN: false,
            mouth: 'Chu môi tròn hơn âm /ɒ/, hạ hàm nhẹ và kéo dài âm "o" sâu từ cuống họng (khi mặt chữ có "r" như door, morning, giọng Mỹ uốn lưỡi phát rõ âm /r/).',
            trap: 'Đọc ngắn và hời hợt khiến các từ như "call, door, saw" nghe thiếu lực.',
            spelling: 'or (morning), oor (door), al (call), aw (saw)',
            examples: [
                { word: 'door', ipa: '/dɔː(r)/', vi: 'cánh cửa' },
                { word: 'call', ipa: '/kɔːl/', vi: 'gọi điện' },
                { word: 'morning', ipa: '/ˈmɔːnɪŋ/', vi: 'buổi sáng' }
            ]
        },
        {
            id: 'schwa', symbol: 'ə', group: 'vowel_short', pairId: 'er_long',
            name: 'Âm Schwa /ə/ (Âm lười)', voicing: 'vowel_short', hardVN: false,
            mouth: 'Thả lỏng hoàn toàn môi, hàm và lưỡi. Phát ra âm "ơ" cực kỳ nhẹ, nhỏ và lướt thật nhanh ở các âm tiết KHÔNG nhấn trọng âm.',
            trap: 'Người Việt hay đọc rõ từng chữ cái ("ba-na-na", "a-baut") thay vì lướt nhẹ thành /bəˈnɑːnə/ hay /əˈbaʊt/.',
            spelling: 'Mọi nguyên âm không nhấn trọng âm (a, e, i, o, u)',
            examples: [
                { word: 'about', ipa: '/əˈbaʊt/', vi: 'về, khoảng' },
                { word: 'teacher', ipa: '/ˈtiːtʃə(r)/', vi: 'giáo viên' },
                { word: 'banana', ipa: '/bəˈnɑːnə/', vi: 'quả chuối' }
            ]
        },
        {
            id: 'er_long', symbol: 'ɜː', group: 'vowel_long', pairId: 'schwa',
            name: 'Nguyên âm dài /ɜː/', voicing: 'vowel_long', hardVN: false,
            mouth: 'Môi hơi mở tự nhiên, kéo dài âm "ơ" sâu và rõ (ở giọng Mỹ hơi cong nhẹ đầu lưỡi vào trong để tạo âm r).',
            trap: 'Đọc thành "ơ" ngắn hoặc nhầm chữ "ir/ur/or" thành "i/u/o" (nhiều người hay đọc nhầm "work" thành "uốc").',
            spelling: 'ir (bird, girl), ur (turn), or sau w (work, word)',
            examples: [
                { word: 'bird', ipa: '/bɜːd/', vi: 'con chim' },
                { word: 'work', ipa: '/wɜːk/', vi: 'làm việc' },
                { word: 'girl', ipa: '/ɡɜːl/', vi: 'cô gái' }
            ]
        },

        // --- 8 NGUYÊN ÂM ĐÔI (DIPHTHONGS) ---
        {
            id: 'ei', symbol: 'eɪ', group: 'diphthong', pairId: 'e_short',
            name: 'Nguyên âm đôi /eɪ/', voicing: 'diphthong', hardVN: false,
            mouth: 'Bắt đầu từ âm /e/ rõ rồi trượt nhẹ và thu miệng dần sang /ɪ/ (nghe như "ê-i" liền mạch trong 1 nhịp).',
            trap: 'Đọc cứng thành chữ "ây" hoặc cắt cụt thành "ê" (ví dụ đọc "name" thành "nêm").',
            spelling: 'a_e (name, make), ay (day), ai (rain)',
            examples: [
                { word: 'day', ipa: '/deɪ/', vi: 'ban ngày' },
                { word: 'name', ipa: '/neɪm/', vi: 'tên' },
                { word: 'make', ipa: '/meɪk/', vi: 'làm, tạo ra' }
            ]
        },
        {
            id: 'ai', symbol: 'aɪ', group: 'diphthong', pairId: null,
            name: 'Nguyên âm đôi /aɪ/', voicing: 'diphthong', hardVN: false,
            mouth: 'Mở miệng nói âm /a/ rõ rồi khép dần và nâng lưỡi trượt về âm /ɪ/ (gần giống "ai" nhưng có độ ngân nhẹ).',
            trap: 'Quên âm đuôi phía sau khiến "like" /laɪk/ hay "time" /taɪm/ bị mất nét.',
            spelling: 'i_e (time, like), y (my, fly), igh (night)',
            examples: [
                { word: 'my', ipa: '/maɪ/', vi: 'của tôi' },
                { word: 'time', ipa: '/taɪm/', vi: 'thời gian' },
                { word: 'like', ipa: '/laɪk/', vi: 'thích' }
            ]
        },
        {
            id: 'oi', symbol: 'ɔɪ', group: 'diphthong', pairId: null,
            name: 'Nguyên âm đôi /ɔɪ/', voicing: 'diphthong', hardVN: false,
            mouth: 'Tròn môi bắt đầu từ âm /ɔ/ rồi kéo khóe miệng ngang trượt sang /ɪ/ (giống "oi" kéo mềm).',
            trap: 'Đọc quá nhanh thành "oi" gắt, thiếu độ tròn môi ở nửa đầu âm.',
            spelling: 'oy (boy, enjoy), oi (voice, coin)',
            examples: [
                { word: 'boy', ipa: '/bɔɪ/', vi: 'cậu bé' },
                { word: 'voice', ipa: '/vɔɪs/', vi: 'giọng nói' },
                { word: 'enjoy', ipa: '/ɪnˈdʒɔɪ/', vi: 'tận hưởng' }
            ]
        },
        {
            id: 'ou', symbol: 'əʊ', group: 'diphthong', pairId: 'o_long',
            name: 'Nguyên âm đôi /əʊ/', voicing: 'diphthong', hardVN: false,
            mouth: 'Bắt đầu từ âm "ơ/ô" thả lỏng rồi chu môi tròn dần trượt sang /ʊ/ (nghe như "ơ-u" / "ô-u" mềm; giọng Mỹ viết là /oʊ/, âm đầu tròn rõ chữ "ô" hơn).',
            trap: 'Đọc thẳng thành chữ "ô" cứng của tiếng Việt ("go" đọc thành "gô", "phone" thành "phôn"). Hãy nhớ chu tròn môi ở cuối!',
            spelling: 'o (go, no), o_e (home, phone), oa (boat), ow (know)',
            examples: [
                { word: 'go', ipa: '/ɡəʊ/', vi: 'đi' },
                { word: 'home', ipa: '/həʊm/', vi: 'nhà' },
                { word: 'phone', ipa: '/fəʊn/', vi: 'điện thoại' }
            ]
        },
        {
            id: 'au', symbol: 'aʊ', group: 'diphthong', pairId: null,
            name: 'Nguyên âm đôi /aʊ/', voicing: 'diphthong', hardVN: false,
            mouth: 'Mở rộng hàm đọc /a/ rồi nhanh chóng chu tròn môi khép về /ʊ/ (giống "ao" nhưng cuối âm chu môi rõ hơn).',
            trap: 'Không chu môi ở phần đuôi làm "now, house" nghe bẹt và thiếu tự nhiên.',
            spelling: 'ow (now, brown), ou (house, loud)',
            examples: [
                { word: 'now', ipa: '/naʊ/', vi: 'bây giờ' },
                { word: 'house', ipa: '/haʊs/', vi: 'ngôi nhà' },
                { word: 'loud', ipa: '/laʊd/', vi: 'to, ồn' }
            ]
        },
        {
            id: 'ia', symbol: 'ɪə', group: 'diphthong', pairId: null,
            name: 'Nguyên âm đôi /ɪə/', voicing: 'diphthong', hardVN: false,
            mouth: 'Bắt đầu từ /ɪ/ ngắn rồi thả lỏng miệng trượt nhẹ sang âm /ə/ (giống "i-ơ" nhẹ nhàng; giọng Mỹ kéo liền sang âm /r/ cong lưỡi: here /hɪr/).',
            trap: 'Tách rời thành 2 tiếng riêng biệt thay vì trượt mượt trong 1 hơi.',
            spelling: 'ear (ear, near), ere (here), eer (beer)',
            examples: [
                { word: 'here', ipa: '/hɪə(r)/', vi: 'ở đây' },
                { word: 'near', ipa: '/nɪə(r)/', vi: 'gần' },
                { word: 'ear', ipa: '/ɪə(r)/', vi: 'cái tai' }
            ]
        },
        {
            id: 'ea', symbol: 'eə', group: 'diphthong', pairId: null,
            name: 'Nguyên âm đôi /eə/', voicing: 'diphthong', hardVN: false,
            mouth: 'Bắt đầu từ âm /e/ rồi thả lỏng hàm trượt nhanh về âm /ə/ nhẹ (nghe như "e-ơ" liền mạch; giọng Mỹ kéo liền sang âm /r/ cong lưỡi: care /ker/).',
            trap: 'Đọc kéo thành "e" trơn (nhầm "hair" với "he" hoặc bỏ mất độ trượt).',
            spelling: 'air (hair, chair), are (care), ere (where)',
            examples: [
                { word: 'care', ipa: '/keə(r)/', vi: 'quan tâm' },
                { word: 'hair', ipa: '/heə(r)/', vi: 'mái tóc' },
                { word: 'where', ipa: '/weə(r)/', vi: 'ở đâu' }
            ]
        },
        {
            id: 'ua', symbol: 'ʊə', group: 'diphthong', pairId: null,
            name: 'Nguyên âm đôi /ʊə/', voicing: 'diphthong', hardVN: false,
            mouth: 'Bắt đầu từ âm /ʊ/ tròn nhẹ rồi thả lỏng môi trượt về âm /ə/ (nghe như "u-ơ"; giọng Mỹ kéo liền sang âm /r/ cong lưỡi: tour /tʊr/).',
            trap: 'Đọc nặng thành "ua" tiếng Việt (ví dụ "tour" đọc thành "tua" cứng).',
            spelling: 'our (tour), oor (poor), ure (sure)',
            examples: [
                { word: 'tour', ipa: '/tʊə(r)/', vi: 'chuyến du lịch' },
                { word: 'poor', ipa: '/pʊə(r)/', vi: 'nghèo, đáng thương' },
                { word: 'sure', ipa: '/ʃʊə(r)/', vi: 'chắc chắn' }
            ]
        },

        // --- 16 PHỤ ÂM CẶP (8 CẶP VÔ THANH - HỮU THANH) ---
        {
            id: 'p', symbol: 'p', group: 'consonant_pair', pairId: 'b',
            name: 'Phụ âm vô thanh /p/', voicing: 'unvoiced', hardVN: false,
            mouth: 'Mím chặt hai môi, nén hơi bên trong rồi bật bung mạnh ra ngoài. Đặt tờ giấy trước miệng sẽ thấy giấy bay rõ rệt.',
            trap: 'Người Việt hay đọc không bật hơi giống chữ "p" trong "pin", khiến người bản xứ nghe nhầm thành âm /b/ ("pen" thành "ben").',
            spelling: 'p (pen, stop), pp (apple)',
            examples: [
                { word: 'pen', ipa: '/pen/', vi: 'cây bút' },
                { word: 'cup', ipa: '/kʌp/', vi: 'cái cốc' },
                { word: 'stop', ipa: '/stɒp/', vi: 'dừng lại' }
            ]
        },
        {
            id: 'b', symbol: 'b', group: 'consonant_pair', pairId: 'p',
            name: 'Phụ âm hữu thanh /b/', voicing: 'voiced', hardVN: false,
            mouth: 'Khẩu hình mím hai môi giống hệt /p/, nhưng khi bật ra thì KHÔNG thổi luồng hơi mạnh mà làm rung dây thanh ở cổ họng.',
            trap: 'Thường bị nuốt mất khi đứng ở cuối từ (ví dụ chữ "job" hãy khép môi bật nhẹ cuối chữ).',
            spelling: 'b (book, job), bb (hobby)',
            examples: [
                { word: 'book', ipa: '/bʊk/', vi: 'quyển sách' },
                { word: 'job', ipa: '/dʒɒb/', vi: 'công việc' },
                { word: 'big', ipa: '/bɪɡ/', vi: 'to lớn' }
            ]
        },
        {
            id: 't', symbol: 't', group: 'consonant_pair', pairId: 'd',
            name: 'Phụ âm vô thanh /t/', voicing: 'unvoiced', hardVN: false,
            mouth: 'Đặt đầu lưỡi chạm phần lợi gồ ngay sau răng cửa trên, nén hơi rồi bật mạnh luồng gió ra ngoài (cổ họng không rung).',
            trap: 'Đọc giống chữ "t" tiếng Việt (đặt lưỡi sát răng, không bật hơi) khiến âm thiếu sắc nét, hoặc quên bật âm /t/ ở cuối từ.',
            spelling: 't (tea, cat), tt (better), -ed sau âm vô thanh',
            examples: [
                { word: 'tea', ipa: '/tiː/', vi: 'trà' },
                { word: 'cat', ipa: '/kæt/', vi: 'con mèo' },
                { word: 'time', ipa: '/taɪm/', vi: 'thời gian' }
            ]
        },
        {
            id: 'd', symbol: 'd', group: 'consonant_pair', pairId: 't',
            name: 'Phụ âm hữu thanh /d/', voicing: 'voiced', hardVN: false,
            mouth: 'Vị trí đầu lưỡi chạm lợi trên giống hệt /t/, nhưng bật nhẹ kèm rung rõ ở cổ họng.',
            trap: 'Quên bật âm /d/ ở cuối từ khiến "good", "bad", "need" nghe bị cụt đuôi.',
            spelling: 'd (day, good), dd (add), -ed sau âm hữu thanh',
            examples: [
                { word: 'day', ipa: '/deɪ/', vi: 'ngày' },
                { word: 'dog', ipa: '/dɒɡ/', vi: 'con chó' },
                { word: 'good', ipa: '/ɡʊd/', vi: 'tốt' }
            ]
        },
        {
            id: 'k', symbol: 'k', group: 'consonant_pair', pairId: 'g',
            name: 'Phụ âm vô thanh /k/', voicing: 'unvoiced', hardVN: false,
            mouth: 'Nâng phần cuống lưỡi chạm vòm mềm phía sau, chặn hơi rồi bật mạnh luồng gió ra (cổ không rung).',
            trap: 'Đọc không bật hơi thành "cờ" tiếng Việt, hoặc bỏ quên âm /k/ cuối từ trong "back, work, like".',
            spelling: 'k (key), c (cold), ck (back), ch (school)',
            examples: [
                { word: 'key', ipa: '/kiː/', vi: 'chìa khóa' },
                { word: 'back', ipa: '/bæk/', vi: 'quay lại, lưng' },
                { word: 'cold', ipa: '/kəʊld/', vi: 'lạnh' }
            ]
        },
        {
            id: 'g', symbol: 'ɡ', group: 'consonant_pair', pairId: 'k',
            name: 'Phụ âm hữu thanh /ɡ/', voicing: 'voiced', hardVN: false,
            mouth: 'Vị trí cuống lưỡi giống hệt /k/, hạ nhanh lưỡi xuống và làm rung dây thanh quản.',
            trap: 'Bỏ mất âm /ɡ/ ở cuối từ như "big, bag, dog" làm người nghe nhầm sang từ khác.',
            spelling: 'g (go, bag, green), gg (egg)',
            examples: [
                { word: 'go', ipa: '/ɡəʊ/', vi: 'đi' },
                { word: 'bag', ipa: '/bæɡ/', vi: 'cái túi' },
                { word: 'green', ipa: '/ɡriːn/', vi: 'màu xanh lá' }
            ]
        },
        {
            id: 'f', symbol: 'f', group: 'consonant_pair', pairId: 'v',
            name: 'Phụ âm vô thanh /f/', voicing: 'unvoiced', hardVN: false,
            mouth: 'Đặt nhẹ hàm răng cửa trên lên mặt trong môi dưới, thổi luồng hơi ma sát đều qua khe (cổ không rung).',
            trap: 'Đọc thành "phờ" tiếng Việt (hai môi chạm nhau) thay vì dùng răng trên chạm môi dưới, nhất là khi /f/ đứng cuối từ ("safe, life").',
            spelling: 'f (fish), ff (coffee), ph (phone), gh (laugh)',
            examples: [
                { word: 'fish', ipa: '/fɪʃ/', vi: 'con cá' },
                { word: 'safe', ipa: '/seɪf/', vi: 'an toàn' },
                { word: 'coffee', ipa: '/ˈkɒfi/', vi: 'cà phê' }
            ]
        },
        {
            id: 'v', symbol: 'v', group: 'consonant_pair', pairId: 'f',
            name: 'Phụ âm hữu thanh /v/', voicing: 'voiced', hardVN: false,
            mouth: 'Răng cửa trên chạm môi dưới giống hệt /f/, nhưng đẩy hơi kèm rung cổ họng sẽ thấy môi dưới hơi tê rung.',
            trap: 'Bỏ quên âm /v/ ở cuối từ ("love, five, have") hoặc đọc nhầm sang /w/ hoặc /f/.',
            spelling: 'v (very, love, five)',
            examples: [
                { word: 'very', ipa: '/ˈveri/', vi: 'rất' },
                { word: 'love', ipa: '/lʌv/', vi: 'yêu thích' },
                { word: 'five', ipa: '/faɪv/', vi: 'số năm' }
            ]
        },
        {
            id: 'th_unvoiced', symbol: 'θ', group: 'consonant_pair', pairId: 'th_voiced',
            name: 'Âm "th" vô thanh /θ/', voicing: 'unvoiced', hardVN: true,
            mouth: 'Đưa nhẹ đầu lưỡi thò ra giữa hai hàm răng (chạm nhẹ răng trên), rồi thổi hơi nhẹ qua khe giữa lưỡi và răng. Cổ KHÔNG rung.',
            trap: 'Bẫy phổ biến nhất: đọc thành chữ "thờ" tiếng Việt (như "thinh, thanh, thri"), làm mất hẳn chất tiếng Anh bản xứ.',
            spelling: 'th (think, thank, three, mouth)',
            examples: [
                { word: 'think', ipa: '/θɪŋk/', vi: 'suy nghĩ' },
                { word: 'thank', ipa: '/θæŋk/', vi: 'cảm ơn' },
                { word: 'mouth', ipa: '/maʊθ/', vi: 'cái miệng' }
            ]
        },
        {
            id: 'th_voiced', symbol: 'ð', group: 'consonant_pair', pairId: 'th_unvoiced',
            name: 'Âm "th" hữu thanh /ð/', voicing: 'voiced', hardVN: true,
            mouth: 'Đặt đầu lưỡi giữa hai hàm răng giống hệt /θ/, nhưng phát tiếng làm rung mạnh cổ họng và đầu lưỡi.',
            trap: 'Đọc thành chữ "dờ" hoặc "đờ" tiếng Việt ("đít, đát, ma-đơ") khiến "they" nghe giống hệt "day".',
            spelling: 'th trong đại từ & từ nối (this, that, they, mother)',
            examples: [
                { word: 'this', ipa: '/ðɪs/', vi: 'cái này' },
                { word: 'that', ipa: '/ðæt/', vi: 'cái kia' },
                { word: 'mother', ipa: '/ˈmʌðə(r)/', vi: 'mẹ' }
            ]
        },
        {
            id: 's', symbol: 's', group: 'consonant_pair', pairId: 'z',
            name: 'Phụ âm vô thanh /s/', voicing: 'unvoiced', hardVN: false,
            mouth: 'Khóe miệng hơi kéo ngang, hai hàm răng khép hờ, đầu lưỡi hướng về lợi trên rồi xì luồng hơi mảnh đều (như tiếng rắn xì).',
            trap: 'Quên xì âm /s/ ở cuối từ số nhiều hoặc giữa từ ("nice, bus, desk").',
            spelling: 's (see, bus), c trước e/i/y (nice, city), ss (class)',
            examples: [
                { word: 'see', ipa: '/siː/', vi: 'nhìn thấy' },
                { word: 'bus', ipa: '/bʌs/', vi: 'xe buýt' },
                { word: 'nice', ipa: '/naɪs/', vi: 'tốt đẹp' }
            ]
        },
        {
            id: 'z', symbol: 'z', group: 'consonant_pair', pairId: 's',
            name: 'Phụ âm hữu thanh /z/', voicing: 'voiced', hardVN: false,
            mouth: 'Khẩu hình giống hệt /s/, nhưng rung dây thanh quản tạo tiếng vo ve như tiếng ong bay "zzzz".',
            trap: 'Đọc toàn bộ chữ "s" cuối từ thành /s/ vô thanh thay vì /z/ (ví dụ "is, easy, music, days" đều đọc là /z/).',
            spelling: 'z (zoo), s giữa 2 nguyên âm (music, easy), đuôi -s hữu thanh',
            examples: [
                { word: 'zoo', ipa: '/zuː/', vi: 'sở thú' },
                { word: 'music', ipa: '/ˈmjuːzɪk/', vi: 'âm nhạc' },
                { word: 'easy', ipa: '/ˈiːzi/', vi: 'dễ dàng' }
            ]
        },
        {
            id: 'sh', symbol: 'ʃ', group: 'consonant_pair', pairId: 'zh',
            name: 'Phụ âm "sh" vô thanh /ʃ/', voicing: 'unvoiced', hardVN: true,
            mouth: 'Chu tròn hai môi hẳn về phía trước, nâng mặt lưỡi gần vòm miệng rồi thổi luồng hơi dày êm như khi ra hiệu "suỵt!" bảo im lặng.',
            trap: 'Không chu môi khiến "she" nghe thành "see", "shop" thành "sop", "wash" mất đuôi.',
            spelling: 'sh (she, shop, wash), ti/ci (nation, special), s (sugar, sure)',
            examples: [
                { word: 'she', ipa: '/ʃiː/', vi: 'cô ấy' },
                { word: 'shop', ipa: '/ʃɒp/', vi: 'cửa hàng' },
                { word: 'wash', ipa: '/wɒʃ/', vi: 'rửa, giặt' }
            ]
        },
        {
            id: 'zh', symbol: 'ʒ', group: 'consonant_pair', pairId: 'sh',
            name: 'Phụ âm hữu thanh /ʒ/', voicing: 'voiced', hardVN: true,
            mouth: 'Chu tròn môi giống hệt âm /ʃ/, nhưng thêm độ rung mạnh ở cổ họng tạo âm trầm ấm kéo dài.',
            trap: 'Âm này không có trong tiếng Việt nên người học hay đọc nhầm thành "dờ" hoặc "giờ" bẹt môi ("ti-vi-dừn").',
            spelling: 'si (vision, television), su (usually, measure)',
            examples: [
                { word: 'vision', ipa: '/ˈvɪʒn/', vi: 'tầm nhìn' },
                { word: 'television', ipa: '/ˈtelɪvɪʒn/', vi: 'ti vi' },
                { word: 'usually', ipa: '/ˈjuːʒuəli/', vi: 'thường xuyên' }
            ]
        },
        {
            id: 'ch', symbol: 'tʃ', group: 'consonant_pair', pairId: 'dj',
            name: 'Âm bật "ch" /tʃ/', voicing: 'unvoiced', hardVN: true,
            mouth: 'Chu môi tròn như âm /ʃ/, ép đầu lưỡi chặt lên lợi trên (vị trí âm /t/) rồi bật dứt khoát luồng hơi mạnh ra ngoài. Cổ KHÔNG rung.',
            trap: 'Đọc nhẹ thành chữ "ch" tiếng Việt không chu môi và không bật hơi ("che" thay vì /tʃeə/).',
            spelling: 'ch (chair, teacher), tch (watch, kitchen), tu (future)',
            examples: [
                { word: 'chair', ipa: '/tʃeə(r)/', vi: 'cái ghế' },
                { word: 'watch', ipa: '/wɒtʃ/', vi: 'xem, đồng hồ' },
                { word: 'teacher', ipa: '/ˈtiːtʃə(r)/', vi: 'giáo viên' }
            ]
        },
        {
            id: 'dj', symbol: 'dʒ', group: 'consonant_pair', pairId: 'ch',
            name: 'Âm bật hữu thanh /dʒ/', voicing: 'voiced', hardVN: true,
            mouth: 'Chu môi và đặt lưỡi giống hệt /tʃ/, nhưng bật ra có tiếng rung chắc ở cổ họng (tổ hợp của /d/ + /ʒ/).',
            trap: 'Đọc thành chữ "giờ" hoặc "dờ" tiếng Việt ("dóp" thay vì /dʒɒb/, "o-ren" quên âm cuối /dʒ/).',
            spelling: 'j (job), g trước e/i/y (orange, gym), dge (bridge)',
            examples: [
                { word: 'job', ipa: '/dʒɒb/', vi: 'công việc' },
                { word: 'orange', ipa: '/ˈɒrɪndʒ/', vi: 'quả cam' },
                { word: 'bridge', ipa: '/brɪdʒ/', vi: 'cây cầu' }
            ]
        },

        // --- 8 PHỤ ÂM ĐƠN LẺ (MŨI, BÊN, HƠI, BÁN NGUYÊN ÂM) ---
        {
            id: 'm', symbol: 'm', group: 'consonant_single', pairId: null,
            name: 'Âm mũi /m/', voicing: 'voiced', hardVN: false,
            mouth: 'Khép nhẹ hai môi lại và đẩy âm rung đi qua đường mũi (nghe ngân "mmm").',
            trap: 'Khi /m/ đứng cuối từ ("time, home, name"), nhớ khép môi lại ở cuối để âm ngân tròn, không để mở miệng.',
            spelling: 'm (man, time, home), mm (summer)',
            examples: [
                { word: 'man', ipa: '/mæn/', vi: 'đàn ông' },
                { word: 'time', ipa: '/taɪm/', vi: 'thời gian' },
                { word: 'home', ipa: '/həʊm/', vi: 'nhà' }
            ]
        },
        {
            id: 'n', symbol: 'n', group: 'consonant_single', pairId: 'l',
            name: 'Âm mũi /n/', voicing: 'voiced', hardVN: false,
            mouth: 'Áp sát đầu lưỡi lên lợi trên (sau răng cửa trên), đẩy luồng âm rung thoát ra qua mũi.',
            trap: 'Một số vùng miền hay nhầm lẫn /n/ với /l/ (light vs. night) — mẹo là /n/ rung mũi, bịt mũi sẽ không nói được.',
            spelling: 'n (no, sun), nn (dinner), kn (know)',
            examples: [
                { word: 'no', ipa: '/nəʊ/', vi: 'không' },
                { word: 'sun', ipa: '/sʌn/', vi: 'mặt trời' },
                { word: 'dinner', ipa: '/ˈdɪnə(r)/', vi: 'bữa tối' }
            ]
        },
        {
            id: 'ng', symbol: 'ŋ', group: 'consonant_single', pairId: null,
            name: 'Âm mũi sau /ŋ/', voicing: 'voiced', hardVN: false,
            mouth: 'Nâng cuống lưỡi chạm vòm mềm phía sau (giống "ng" cuối từ tiếng Việt), cho âm rung thoát qua mũi.',
            trap: 'Không bật thêm âm "gờ" thừa phía sau "sing, long" (không đọc thành "sing-gờ").',
            spelling: 'ng (sing, long, morning), n trước k/c (think, bank)',
            examples: [
                { word: 'sing', ipa: '/sɪŋ/', vi: 'hát' },
                { word: 'long', ipa: '/lɒŋ/', vi: 'dài' },
                { word: 'morning', ipa: '/ˈmɔːnɪŋ/', vi: 'buổi sáng' }
            ]
        },
        {
            id: 'h', symbol: 'h', group: 'consonant_single', pairId: null,
            name: 'Âm hơi /h/', voicing: 'unvoiced', hardVN: false,
            mouth: 'Mở miệng sẵn theo khẩu hình nguyên âm đi sau, rồi hà nhẹ một luồng hơi ấm từ cổ họng ra (như lúc hà hơi lên mặt kính).',
            trap: 'Lưu ý một số từ có chữ "h" câm không đọc: hour (/aʊə/), honest (/ˈɒnɪst/).',
            spelling: 'h (hat, hot, hello), wh trước o (who)',
            examples: [
                { word: 'hat', ipa: '/hæt/', vi: 'cái mũ' },
                { word: 'hot', ipa: '/hɒt/', vi: 'nóng' },
                { word: 'hello', ipa: '/həˈləʊ/', vi: 'xin chào' }
            ]
        },
        {
            id: 'l', symbol: 'l', group: 'consonant_single', pairId: 'n',
            name: 'Âm bên /l/', voicing: 'voiced', hardVN: false,
            mouth: 'Đặt đầu lưỡi chạm lợi trên và để hơi thoát ra hai bên cạnh lưỡi. Khi đứng cuối từ ("call, feel"), giữ đầu lưỡi uốn lên chạm lợi nhẹ.',
            trap: 'Bỏ quên âm /l/ cuối từ (đọc "call" thành "co", "feel" thành "phiu"). Hãy tập đưa đầu lưỡi chạm lên lợi trên ở cuối chữ!',
            spelling: 'l (like, feel), ll (call, ball)',
            examples: [
                { word: 'like', ipa: '/laɪk/', vi: 'thích' },
                { word: 'call', ipa: '/kɔːl/', vi: 'gọi điện' },
                { word: 'feel', ipa: '/fiːl/', vi: 'cảm thấy' }
            ]
        },
        {
            id: 'r', symbol: 'r', group: 'consonant_single', pairId: null,
            name: 'Âm cong lưỡi /r/', voicing: 'voiced', hardVN: false,
            mouth: 'Chu nhẹ hai môi về phía trước, uốn cong đầu lưỡi về phía sau nhưng KHÔNG chạm vào vòm miệng (không rung lưỡi bần bật).',
            trap: 'Đọc giống chữ "r" rung lưỡi mạnh hoặc đọc thành "dờ/giờ" của tiếng Việt ("dét" thay vì /red/).',
            spelling: 'r (red, run), rr (sorry), wr (write)',
            examples: [
                { word: 'red', ipa: '/red/', vi: 'màu đỏ' },
                { word: 'run', ipa: '/rʌn/', vi: 'chạy' },
                { word: 'sorry', ipa: '/ˈsɒri/', vi: 'xin lỗi' }
            ]
        },
        {
            id: 'w', symbol: 'w', group: 'consonant_single', pairId: 'v',
            name: 'Bán nguyên âm /w/', voicing: 'voiced', hardVN: false,
            mouth: 'Chu tròn môi nhỏ chặt như đang đọc âm "u", rồi mở nhanh sang nguyên âm phía sau.',
            trap: 'Đọc thành âm /v/ (răng chạm môi) khiến "wine" thành "vine" hoặc "we" thành "vi".',
            spelling: 'w (we, water, work), wh (what, where), u sau q (quick)',
            examples: [
                { word: 'we', ipa: '/wiː/', vi: 'chúng tôi' },
                { word: 'water', ipa: '/ˈwɔːtə(r)/', vi: 'nước' },
                { word: 'work', ipa: '/wɜːk/', vi: 'làm việc' }
            ]
        },
        {
            id: 'j', symbol: 'j', group: 'consonant_single', pairId: null,
            name: 'Bán nguyên âm /j/', voicing: 'voiced', hardVN: false,
            mouth: 'Nâng phần giữa lưỡi lên gần vòm miệng (như vị trí chữ "i") rồi trượt nhanh sang nguyên âm kế tiếp (nghe giống "y" trong "yêu").',
            trap: 'Nhìn thấy ký hiệu IPA /j/ lại tưởng là chữ "j" đọc thành /dʒ/ (lưu ý: /j/ đọc là "y", ví dụ yes = /jes/).',
            spelling: 'y (yes, you, yellow), u (music, university)',
            examples: [
                { word: 'yes', ipa: '/jes/', vi: 'vâng, có' },
                { word: 'you', ipa: '/juː/', vi: 'bạn' },
                { word: 'yellow', ipa: '/ˈjeləʊ/', vi: 'màu vàng' }
            ]
        }
    ];

    const SOUND_BY_ID = {};
    IPA_SOUNDS.forEach(s => { SOUND_BY_ID[s.id] = s; });

    // ==================== 2. DỮ LIỆU 10 CẶP ÂM DỄ NHẦM (MINIMAL PAIRS) ====================
    const MINIMAL_PAIR_SETS = [
        {
            id: 'i_short_long',
            label: '/ɪ/ vs /iː/',
            title: 'Âm /ɪ/ ngắn vs /iː/ dài',
            tip: 'Âm /ɪ/ đọc rất ngắn, môi thả lỏng. Âm /iː/ kéo căng khóe miệng như mỉm cười và ngân dài 2 nhịp.',
            pairs: [
                { a: { word: 'ship', ipa: '/ʃɪp/', vi: 'tàu thủy' }, b: { word: 'sheep', ipa: '/ʃiːp/', vi: 'con cừu' } },
                { a: { word: 'sit', ipa: '/sɪt/', vi: 'ngồi' }, b: { word: 'seat', ipa: '/siːt/', vi: 'chỗ ngồi' } },
                { a: { word: 'live', ipa: '/lɪv/', vi: 'sống' }, b: { word: 'leave', ipa: '/liːv/', vi: 'rời đi' } },
                { a: { word: 'bit', ipa: '/bɪt/', vi: 'một chút' }, b: { word: 'beat', ipa: '/biːt/', vi: 'đánh bại, nhịp' } }
            ]
        },
        {
            id: 'e_ae',
            label: '/e/ vs /æ/',
            title: 'Âm /e/ hẹp vs /æ/ bẹt',
            tip: 'Âm /e/ mở miệng vừa phải. Âm /æ/ phải hạ sâu hàm dưới xuống (như chữ a) nhưng bật ra tiếng e.',
            pairs: [
                { a: { word: 'bed', ipa: '/bed/', vi: 'cái giường' }, b: { word: 'bad', ipa: '/bæd/', vi: 'xấu, tệ' } },
                { a: { word: 'men', ipa: '/men/', vi: 'những người đàn ông' }, b: { word: 'man', ipa: '/mæn/', vi: 'một người đàn ông' } },
                { a: { word: 'pen', ipa: '/pen/', vi: 'cây bút' }, b: { word: 'pan', ipa: '/pæn/', vi: 'cái chảo' } },
                { a: { word: 'said', ipa: '/sed/', vi: 'đã nói' }, b: { word: 'sad', ipa: '/sæd/', vi: 'buồn' } }
            ]
        },
        {
            id: 's_sh',
            label: '/s/ vs /ʃ/',
            title: 'Âm /s/ xì nhẹ vs /ʃ/ chu môi',
            tip: 'Âm /s/ kéo ngang môi xì hơi mảnh. Âm /ʃ/ chu tròn hẳn môi về phía trước thổi hơi dày như "suỵt!".',
            pairs: [
                { a: { word: 'see', ipa: '/siː/', vi: 'nhìn thấy' }, b: { word: 'she', ipa: '/ʃiː/', vi: 'cô ấy' } },
                { a: { word: 'sell', ipa: '/sel/', vi: 'bán' }, b: { word: 'shell', ipa: '/ʃel/', vi: 'vỏ sò' } },
                { a: { word: 'seat', ipa: '/siːt/', vi: 'ghế ngồi' }, b: { word: 'sheet', ipa: '/ʃiːt/', vi: 'tờ giấy, ga giường' } },
                { a: { word: 'so', ipa: '/səʊ/', vi: 'vì vậy' }, b: { word: 'show', ipa: '/ʃəʊ/', vi: 'chỉ cho xem' } }
            ]
        },
        {
            id: 't_th',
            label: '/t/ vs /θ/',
            title: 'Âm /t/ bật hơi vs /θ/ thè lưỡi',
            tip: 'Âm /t/ bật dứt khoát từ lợi trên. Âm /θ/ đặt đầu lưỡi ra giữa 2 hàm răng và thổi hơi êm.',
            pairs: [
                { a: { word: 'tree', ipa: '/triː/', vi: 'cái cây' }, b: { word: 'three', ipa: '/θriː/', vi: 'số ba' } },
                { a: { word: 'tin', ipa: '/tɪn/', vi: 'hộp thiếc' }, b: { word: 'thin', ipa: '/θɪn/', vi: 'gầy, mỏng' } },
                { a: { word: 'tank', ipa: '/tæŋk/', vi: 'bể chứa, xe tăng' }, b: { word: 'thank', ipa: '/θæŋk/', vi: 'cảm ơn' } },
                { a: { word: 'true', ipa: '/truː/', vi: 'đúng sự thật' }, b: { word: 'through', ipa: '/θruː/', vi: 'xuyên qua' } }
            ]
        },
        {
            id: 'd_dh',
            label: '/d/ vs /ð/',
            title: 'Âm /d/ bật vs /ð/ thè lưỡi rung',
            tip: 'Âm /d/ bật cứng đầu lưỡi ở lợi trên. Âm /ð/ đặt lưỡi giữa 2 răng và rung mềm kéo dài.',
            pairs: [
                { a: { word: 'day', ipa: '/deɪ/', vi: 'ban ngày' }, b: { word: 'they', ipa: '/ðeɪ/', vi: 'họ' } },
                { a: { word: 'dare', ipa: '/deə(r)/', vi: 'dám' }, b: { word: 'there', ipa: '/ðeə(r)/', vi: 'ở đó' } },
                { a: { word: 'den', ipa: '/den/', vi: 'hang ổ' }, b: { word: 'then', ipa: '/ðen/', vi: 'sau đó' } },
                { a: { word: 'doze', ipa: '/dəʊz/', vi: 'ngủ gật' }, b: { word: 'those', ipa: '/ðəʊz/', vi: 'những cái kia' } }
            ]
        },
        {
            id: 'ch_sh',
            label: '/tʃ/ vs /ʃ/',
            title: 'Âm /tʃ/ bật chặn vs /ʃ/ xì êm',
            tip: 'Cả hai đều chu môi, nhưng /tʃ/ có lực chặn hơi rồi bật mạnh dứt khoát; còn /ʃ/ xì hơi mượt kéo dài.',
            pairs: [
                { a: { word: 'chair', ipa: '/tʃeə(r)/', vi: 'cái ghế' }, b: { word: 'share', ipa: '/ʃeə(r)/', vi: 'chia sẻ' } },
                { a: { word: 'cheap', ipa: '/tʃiːp/', vi: 'rẻ tiền' }, b: { word: 'sheep', ipa: '/ʃiːp/', vi: 'con cừu' } },
                { a: { word: 'watch', ipa: '/wɒtʃ/', vi: 'xem, đồng hồ' }, b: { word: 'wash', ipa: '/wɒʃ/', vi: 'rửa, giặt' } },
                { a: { word: 'catch', ipa: '/kætʃ/', vi: 'bắt lấy' }, b: { word: 'cash', ipa: '/kæʃ/', vi: 'tiền mặt' } }
            ]
        },
        {
            id: 'p_b',
            label: '/p/ vs /b/',
            title: 'Âm /p/ bật hơi vs /b/ rung cổ',
            tip: 'Âm /p/ bung luồng hơi mạnh không rung cổ. Âm /b/ trầm, nặng và rung rõ ở dây thanh.',
            pairs: [
                { a: { word: 'pack', ipa: '/pæk/', vi: 'đóng gói' }, b: { word: 'back', ipa: '/bæk/', vi: 'quay lại' } },
                { a: { word: 'pear', ipa: '/peə(r)/', vi: 'quả lê' }, b: { word: 'bear', ipa: '/beə(r)/', vi: 'con gấu' } },
                { a: { word: 'pie', ipa: '/paɪ/', vi: 'bánh nướng' }, b: { word: 'buy', ipa: '/baɪ/', vi: 'mua' } },
                { a: { word: 'cup', ipa: '/kʌp/', vi: 'cái cốc' }, b: { word: 'cub', ipa: '/kʌb/', vi: 'thú con' } }
            ]
        },
        {
            id: 'f_v',
            label: '/f/ vs /v/',
            title: 'Âm /f/ thổi hơi vs /v/ rung môi',
            tip: 'Răng trên chạm môi dưới: /f/ chỉ có tiếng gió nhẹ; /v/ rung rõ ở cổ họng và môi dưới.',
            pairs: [
                { a: { word: 'fan', ipa: '/fæn/', vi: 'cái quạt, người hâm mộ' }, b: { word: 'van', ipa: '/væn/', vi: 'xe tải nhỏ' } },
                { a: { word: 'fine', ipa: '/faɪn/', vi: 'ổn, khỏe' }, b: { word: 'vine', ipa: '/vaɪn/', vi: 'dây leo nho' } },
                { a: { word: 'safe', ipa: '/seɪf/', vi: 'an toàn' }, b: { word: 'save', ipa: '/seɪv/', vi: 'tiết kiệm, lưu lại' } },
                { a: { word: 'leaf', ipa: '/liːf/', vi: 'chiếc lá' }, b: { word: 'leave', ipa: '/liːv/', vi: 'rời đi' } }
            ]
        },
        {
            id: 'l_n',
            label: '/l/ vs /n/',
            title: 'Âm /l/ thoát hai bên vs /n/ rung mũi',
            tip: 'Mẹo trị ngọng L/N: /n/ đẩy hơi rung qua mũi, còn /l/ giữ mũi yên và đẩy hơi thoát qua 2 mép lưỡi.',
            pairs: [
                { a: { word: 'light', ipa: '/laɪt/', vi: 'ánh sáng, nhẹ' }, b: { word: 'night', ipa: '/naɪt/', vi: 'ban đêm' } },
                { a: { word: 'low', ipa: '/ləʊ/', vi: 'thấp' }, b: { word: 'no', ipa: '/nəʊ/', vi: 'không' } },
                { a: { word: 'line', ipa: '/laɪn/', vi: 'đường thẳng, hàng' }, b: { word: 'nine', ipa: '/naɪn/', vi: 'số chín' } },
                { a: { word: 'life', ipa: '/laɪf/', vi: 'cuộc sống' }, b: { word: 'knife', ipa: '/naɪf/', vi: 'con dao' } }
            ]
        },
        {
            id: 'wedge_ae',
            label: '/ʌ/ vs /æ/',
            title: 'Âm /ʌ/ gọn ngắn vs /æ/ bẹt mở hàm',
            tip: 'Âm /ʌ/ bật gọn, thả lỏng (gần "ă"). Âm /æ/ phải hạ hàm dưới thật rộng nhưng kéo khóe miệng nói âm "e".',
            pairs: [
                { a: { word: 'cut', ipa: '/kʌt/', vi: 'cắt' }, b: { word: 'cat', ipa: '/kæt/', vi: 'con mèo' } },
                { a: { word: 'cup', ipa: '/kʌp/', vi: 'cái cốc' }, b: { word: 'cap', ipa: '/kæp/', vi: 'mũ lưỡi trai' } },
                { a: { word: 'hut', ipa: '/hʌt/', vi: 'túp lều' }, b: { word: 'hat', ipa: '/hæt/', vi: 'cái mũ' } },
                { a: { word: 'bug', ipa: '/bʌɡ/', vi: 'con bọ' }, b: { word: 'bag', ipa: '/bæɡ/', vi: 'cái túi' } }
            ]
        }
    ];

    // ==================== 3. TRẠNG THÁI MODULE ====================
    function loadIdSet(storageKey) {
        try {
            const arr = JSON.parse(localStorage.getItem(storageKey) || '[]');
            return new Set(Array.isArray(arr) ? arr : []);
        } catch (e) {
            return new Set();
        }
    }

    function saveIdSet(storageKey, setObj) {
        try {
            localStorage.setItem(storageKey, JSON.stringify(Array.from(setObj)));
        } catch (e) {}
    }

    const ipaState = {
        subTab: 'chart',              // 'chart' | 'pairs'
        chartFilter: 'all',           // 'all' | 'hard' | 'vowels' | 'consonants'
        selectedSoundId: 'th_unvoiced',
        isModalOpen: false,
        practiced: loadIdSet(STORAGE_PRACTICED_KEY),
        rewardedXp: loadIdSet(STORAGE_REWARDED_KEY),
        videoRate: 1,
        videoLoop: false,

        // Tab 2: Minimal Pairs
        pairMode: 'compare',          // 'compare' | 'quiz'
        selectedPairSetId: 'i_short_long',
        quizScope: 'current',         // 'current' | 'mixed'
        quizQuestions: [],
        quizIndex: 0,
        quizScore: 0,
        quizAnswered: null,           // null | 'a' | 'b'
        quizFinished: false
    };

    // ==================== 4. HÀM TIỆN ÍCH (AUDIO, VIDEO, SỔ TAY, ESCAPE) ====================
    let altSpeakTimer = null;

    function clearAltSpeakTimer() {
        if (altSpeakTimer) {
            clearTimeout(altSpeakTimer);
            altSpeakTimer = null;
        }
    }

    function escHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function getSavedWordSet() {
        try {
            const list = (window.VA_STORAGE && window.VA_STORAGE.vocab && typeof window.VA_STORAGE.vocab.getAll === 'function')
                ? window.VA_STORAGE.vocab.getAll()
                : JSON.parse(localStorage.getItem('va_vocab_bank') || '[]');
            const set = new Set();
            (Array.isArray(list) ? list : []).forEach(v => {
                if (!v) return;
                if (v.en) set.add(String(v.en).trim().toLowerCase());
                if (v.lemma) set.add(String(v.lemma).trim().toLowerCase());
                if (Array.isArray(v.linkedForms)) {
                    v.linkedForms.forEach(f => {
                        const val = String((f && f.form) || f || '').trim().toLowerCase();
                        if (val) set.add(val);
                    });
                }
            });
            return set;
        } catch (e) {
            return new Set();
        }
    }

    function getFilteredSoundsList() {
        const f = ipaState.chartFilter;
        return IPA_SOUNDS.filter(s => {
            if (f === 'hard') return s.hardVN;
            if (f === 'vowels') return s.group.startsWith('vowel') || s.group === 'diphthong';
            if (f === 'consonants') return s.group.startsWith('consonant');
            return true;
        });
    }

    function getRelatedMinimalPairSets(sound) {
        if (!sound || !sound.symbol) return [];
        const token = `/${sound.symbol}/`;
        return MINIMAL_PAIR_SETS.filter(set => set.label.includes(token));
    }

    function pauseActiveIpaVideo() {
        const mouthVid = document.getElementById('va-ipa-mouth-video');
        if (mouthVid && !mouthVid.paused) {
            try { mouthVid.pause(); } catch (e) {}
        }
    }

    function speakWord(text, btnEl, rate = 0.9) {
        clearAltSpeakTimer();
        pauseActiveIpaVideo();
        const clean = String(text || '').trim();
        if (!clean) return;
        if (typeof window.speakText === 'function') {
            window.speakText(clean, btnEl || null, rate);
            return;
        }
        if (typeof speakText === 'function') {
            speakText(clean, btnEl || null, rate);
            return;
        }
        if ('speechSynthesis' in window) {
            try {
                window.speechSynthesis.cancel();
                const u = new SpeechSynthesisUtterance(clean);
                u.lang = 'en-US';
                u.rate = rate;
                window.speechSynthesis.speak(u);
            } catch (e) {}
        }
    }

    window.vaIpaSpeak = function (encodedWord, rate, btnEl) {
        const word = decodeURIComponent(encodedWord || '');
        speakWord(word, btnEl || null, Number(rate) || 0.9);
    };

    window.vaIpaSpeakAlternating = function (encodedA, encodedB, rate = 0.88) {
        const wordA = decodeURIComponent(encodedA || '');
        const wordB = decodeURIComponent(encodedB || '');
        if (!wordA || !wordB) return;

        const r = Number(rate) || 0.88;
        const delayMs = r < 0.75 ? 1200 : 950;
        speakWord(wordA, null, r);
        altSpeakTimer = setTimeout(() => {
            altSpeakTimer = null;
            speakWord(wordB, null, r);
        }, delayMs);
    };

    window.vaIpaShowVideoBox = function (vidEl) {
        if (vidEl) vidEl.playbackRate = ipaState.videoRate || 1;
        const wrap = document.getElementById('va-ipa-video-wrap');
        if (wrap) wrap.classList.remove('hidden');
    };

    window.vaIpaHideVideoBox = function () {
        const wrap = document.getElementById('va-ipa-video-wrap');
        if (wrap) wrap.classList.add('hidden');
    };

    window.vaIpaSyncVideoUI = function () {
        const vid = document.getElementById('va-ipa-mouth-video');
        const btn = document.getElementById('va-ipa-video-playbtn');
        const overlay = document.getElementById('va-ipa-video-overlay');
        if (!vid) return;
        const isPlaying = !vid.paused && !vid.ended;
        if (btn) {
            btn.innerHTML = isPlaying
                ? '<i class="fa-solid fa-pause text-[10px]"></i><span>Tạm dừng</span>'
                : '<i class="fa-solid fa-play text-[10px]"></i><span>Xem khẩu hình</span>';
        }
        if (overlay) {
            overlay.classList.toggle('opacity-0', isPlaying);
            overlay.classList.toggle('pointer-events-none', isPlaying);
        }
    };

    window.vaIpaToggleVideo = function () {
        const vid = document.getElementById('va-ipa-mouth-video');
        if (!vid) return;
        if (vid.paused || vid.ended) {
            clearAltSpeakTimer();
            if ('speechSynthesis' in window) {
                try { window.speechSynthesis.cancel(); } catch (e) {}
            }
            vid.playbackRate = ipaState.videoRate || 1;
            vid.loop = Boolean(ipaState.videoLoop);
            if (vid.ended) vid.currentTime = 0;
            vid.play().catch(() => {});
        } else {
            vid.pause();
        }
    };

    window.vaIpaSetVideoRate = function (rate) {
        ipaState.videoRate = Number(rate) || 1;
        const vid = document.getElementById('va-ipa-mouth-video');
        if (vid) vid.playbackRate = ipaState.videoRate;
        document.querySelectorAll('[data-va-ipa-rate]').forEach(b => {
            const active = Number(b.getAttribute('data-va-ipa-rate')) === ipaState.videoRate;
            b.className = `px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition-all cursor-pointer ${active ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 hover:bg-indigo-50 border border-slate-200'}`;
        });
    };

    window.vaIpaToggleVideoLoop = function () {
        ipaState.videoLoop = !ipaState.videoLoop;
        const vid = document.getElementById('va-ipa-mouth-video');
        const btn = document.getElementById('va-ipa-video-loopbtn');
        if (vid) vid.loop = ipaState.videoLoop;
        if (btn) {
            btn.className = `px-2.5 py-1 rounded-lg text-[11px] font-extrabold inline-flex items-center gap-1 transition-all cursor-pointer ${ipaState.videoLoop ? 'bg-emerald-600 text-white' : 'bg-white text-slate-600 hover:bg-indigo-50 border border-slate-200'}`;
        }
    };

    window.vaIpaSaveWord = function (encodedWord, encodedVi, encodedIpa, btnEl) {
        const word = decodeURIComponent(encodedWord || '').trim();
        const fallbackVi = decodeURIComponent(encodedVi || '').trim();
        const fallbackIpa = decodeURIComponent(encodedIpa || '').trim();
        if (!word) return;

        const dictEntry = (window.VA_DICTIONARY_CORE && window.VA_DICTIONARY_CORE[word.toLowerCase()]) || null;
        const res = (window.VA_STORAGE && window.VA_STORAGE.vocab && typeof window.VA_STORAGE.vocab.saveNormalized === 'function')
            ? window.VA_STORAGE.vocab.saveNormalized({
                en: word,
                vi: (dictEntry && dictEntry.vi) || fallbackVi || '',
                ipa: (dictEntry && dictEntry.ipa) || fallbackIpa || '',
                pos: (dictEntry && dictEntry.pos) || '',
                level: (dictEntry && dictEntry.level ? String(dictEntry.level).toUpperCase() : 'A1'),
                emoji: '🗣️',
                topic: 'Phát âm IPA',
                exampleEn: (dictEntry && dictEntry.example) || '',
                exampleVi: (dictEntry && dictEntry.exampleVi) || '',
                source: 'ipa_studio'
            }, { xp: 2, syncUI: true })
            : { added: false, merged: false, card: { en: word } };

        const savedEn = (res.card && res.card.en) || word;
        if (!res.added && !res.merged) {
            if (typeof showToast === 'function') showToast(`Từ "${savedEn}" đã có sẵn trong Sổ tay!`, 'info');
            return;
        }

        if (btnEl) {
            btnEl.className = "px-2.5 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-[11px] inline-flex items-center gap-1 shrink-0";
            btnEl.innerHTML = `<i class="fa-solid fa-check text-[10px]"></i><span>Đã lưu</span>`;
            btnEl.onclick = null;
        }
        if (typeof showToast === 'function') {
            const msg = res.switchedToLemma
                ? `✨ Đã lưu nguyên mẫu "${savedEn}" (từ "${word}") vào Sổ tay (+2 XP)!`
                : `✨ Đã lưu "${savedEn}" vào Sổ tay luyện tập (+2 XP)!`;
            showToast(msg, 'success');
        }
    };

    // ==================== 5. HÀM ĐIỀU KHIỂN POPUP CHI TIẾT & TAB 1 / TAB 2 ====================
    function getOrCreateIpaModal() {
        let modal = document.getElementById('va-ipa-sound-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'va-ipa-sound-modal';
            modal.className = 'hidden fixed inset-0 z-[90] bg-slate-900/75 backdrop-blur-xs flex items-center justify-center p-0 sm:p-4 lg:p-6';
            modal.addEventListener('click', (e) => {
                if (e.target === modal) window.vaIpaCloseModal();
            });
            document.body.appendChild(modal);
        }
        return modal;
    }

    function renderIpaSoundModal() {
        const modal = getOrCreateIpaModal();
        if (!ipaState.isModalOpen) {
            modal.classList.add('hidden');
            modal.innerHTML = '';
            document.body.style.overflow = '';
            return;
        }

        const active = SOUND_BY_ID[ipaState.selectedSoundId] || IPA_SOUNDS[0];
        const paired = active.pairId ? SOUND_BY_ID[active.pairId] : null;
        const isPracticed = ipaState.practiced.has(active.id);
        const savedSet = getSavedWordSet();
        const firstWordEnc = encodeURIComponent(active.examples[0] ? active.examples[0].word : '');

        const navList = getFilteredSoundsList();
        const listForNav = navList.some(s => s.id === active.id) ? navList : IPA_SOUNDS;
        const curPos = listForNav.findIndex(s => s.id === active.id) + 1;

        let voicingBadge = '';
        if (active.voicing === 'unvoiced') {
            voicingBadge = `<span class="px-2.5 py-1 rounded-xl text-[11px] font-extrabold bg-sky-50 text-sky-700 border border-sky-200">🌬️ Vô thanh • Cổ không rung</span>`;
        } else if (active.voicing === 'voiced') {
            voicingBadge = `<span class="px-2.5 py-1 rounded-xl text-[11px] font-extrabold bg-amber-50 text-amber-800 border border-amber-200">📳 Hữu thanh • Rung cổ họng</span>`;
        } else if (active.voicing === 'vowel_long') {
            voicingBadge = `<span class="px-2.5 py-1 rounded-xl text-[11px] font-extrabold bg-indigo-50 text-indigo-700 border border-indigo-200">🎵 Nguyên âm dài (2 nhịp)</span>`;
        } else if (active.voicing === 'diphthong') {
            voicingBadge = `<span class="px-2.5 py-1 rounded-xl text-[11px] font-extrabold bg-purple-50 text-purple-700 border border-purple-200">🎵 Nguyên âm đôi (Trượt âm)</span>`;
        } else {
            voicingBadge = `<span class="px-2.5 py-1 rounded-xl text-[11px] font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200">🎵 Nguyên âm ngắn (Gọn)</span>`;
        }

        const examplesHTML = active.examples.map(ex => {
            const isSaved = savedSet.has(ex.word.toLowerCase());
            const encW = encodeURIComponent(ex.word);
            const encVi = encodeURIComponent(ex.vi);
            const encIpa = encodeURIComponent(ex.ipa);

            const saveBtn = isSaved
                ? `<span class="px-2.5 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-[11px] inline-flex items-center gap-1 shrink-0"><i class="fa-solid fa-check text-[10px]"></i>Đã lưu</span>`
                : `<button type="button" onclick="vaIpaSaveWord('${encW}', '${encVi}', '${encIpa}', this)" class="px-2.5 py-1.5 rounded-xl bg-amber-50 hover:bg-indigo-600 text-amber-800 hover:text-white border border-amber-200 hover:border-indigo-600 font-bold text-[11px] inline-flex items-center gap-1 shrink-0 transition-all cursor-pointer"><i class="fa-solid fa-plus text-[10px]"></i>Lưu</button>`;

            return `
                <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2.5">
                    <div class="min-w-0">
                        <div class="flex items-center gap-2 flex-wrap">
                            <span class="text-base font-extrabold text-indigo-950">${escHtml(ex.word)}</span>
                            <span class="font-mono text-xs text-indigo-600">${escHtml(ex.ipa)}</span>
                        </div>
                        <p class="text-xs font-semibold text-emerald-700 mt-0.5">${escHtml(ex.vi)}</p>
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0">
                        <button type="button" onclick="vaIpaSpeak('${encW}', 0.9, this)"
                            class="w-9 h-9 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center shadow-2xs transition-all cursor-pointer"
                            title="Nghe tốc độ chuẩn">
                            <i class="fa-solid fa-volume-high text-xs"></i>
                        </button>
                        <button type="button" onclick="vaIpaSpeak('${encW}', 0.65, this)"
                            class="px-2.5 h-9 rounded-full bg-white hover:bg-indigo-50 text-indigo-600 border border-indigo-200 text-[11px] font-extrabold transition-all cursor-pointer"
                            title="Nghe chậm 0.65x để bắt chước khẩu hình">
                            0.7x
                        </button>
                        ${saveBtn}
                    </div>
                </div>
            `;
        }).join('');

        // Tự động hiển thị cặp từ tương phản (Minimal Pairs) liên quan đến âm đang mở
        const relatedSets = getRelatedMinimalPairSets(active);
        const minimalPairsBlockHTML = relatedSets.length > 0 ? (() => {
            const firstSet = relatedSets[0];
            const rowsHTML = firstSet.pairs.slice(0, 3).map(p => {
                const encA = encodeURIComponent(p.a.word);
                const encB = encodeURIComponent(p.b.word);
                return `
                    <div class="p-2.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-2">
                        <button type="button" onclick="vaIpaSpeak('${encA}', 0.88, this)"
                            class="flex-1 min-w-0 px-2.5 py-2 rounded-xl bg-white hover:bg-indigo-50 border border-slate-200 hover:border-indigo-300 text-center transition-all cursor-pointer">
                            <div class="text-sm font-extrabold text-slate-900 truncate">${escHtml(p.a.word)}</div>
                            <div class="font-mono text-[11px] text-indigo-600">${escHtml(p.a.ipa)}</div>
                        </button>
                        <button type="button" onclick="vaIpaSpeakAlternating('${encA}', '${encB}', 0.85)"
                            class="shrink-0 w-9 h-9 rounded-full bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white border border-indigo-200 flex items-center justify-center transition-all cursor-pointer"
                            title="Nghe luân phiên ${escHtml(p.a.word)} ↔ ${escHtml(p.b.word)}">
                            <i class="fa-solid fa-arrow-right-arrow-left text-[11px]"></i>
                        </button>
                        <button type="button" onclick="vaIpaSpeak('${encB}', 0.88, this)"
                            class="flex-1 min-w-0 px-2.5 py-2 rounded-xl bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 text-center transition-all cursor-pointer">
                            <div class="text-sm font-extrabold text-slate-900 truncate">${escHtml(p.b.word)}</div>
                            <div class="font-mono text-[11px] text-emerald-700">${escHtml(p.b.ipa)}</div>
                        </button>
                    </div>
                `;
            }).join('');

            return `
                <div class="space-y-2.5 pt-1">
                    <div class="flex items-center justify-between gap-2">
                        <span class="text-xs font-extrabold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                            <span class="w-2 h-2 rounded-full bg-amber-500"></span>
                            <span>Cặp từ tương phản (${escHtml(firstSet.label)})</span>
                        </span>
                        <button type="button" onclick="vaIpaOpenRelatedPairsTab('${firstSet.id}')"
                            class="text-[11px] font-extrabold text-indigo-600 hover:underline cursor-pointer">
                            Luyện tai cặp này →
                        </button>
                    </div>
                    <div class="space-y-2">${rowsHTML}</div>
                </div>
            `;
        })() : '';

        modal.innerHTML = `
            <div class="bg-white w-full h-[100dvh] sm:h-auto sm:max-h-[92dvh] sm:max-w-5xl sm:rounded-3xl border-0 sm:border border-slate-200 shadow-2xl flex flex-col overflow-hidden animate-fade-in">
                <!-- Thanh tiêu đề cố định -->
                <div class="shrink-0 px-4 sm:px-6 py-3.5 sm:py-4 bg-white border-b border-slate-200 flex items-center justify-between gap-3">
                    <div class="flex items-center gap-3 min-w-0">
                        <button type="button" onclick="vaIpaSpeak('${firstWordEnc}', 0.88, this)"
                            title="Bấm để nghe từ mẫu"
                            class="relative min-w-[64px] h-14 px-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-mono text-2xl font-extrabold whitespace-nowrap flex items-center justify-center shadow-sm shrink-0 transition-all cursor-pointer">
                            <span>/${escHtml(active.symbol)}/</span>
                            <span class="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-white text-indigo-600 shadow-xs border border-indigo-100 flex items-center justify-center text-[9px]">
                                <i class="fa-solid fa-volume-high"></i>
                            </span>
                        </button>
                        <div class="min-w-0">
                            <div class="flex items-center gap-2 flex-wrap">
                                <h3 class="text-base sm:text-xl font-extrabold text-slate-900 leading-snug truncate">${escHtml(active.name)}</h3>
                                <span class="text-[11px] font-bold text-slate-400">(${curPos}/${listForNav.length})</span>
                            </div>
                            <div class="flex flex-wrap items-center gap-1.5 mt-1">
                                ${voicingBadge}
                                ${active.hardVN ? `<span class="px-2 py-0.5 rounded-lg text-[10px] font-extrabold bg-rose-50 text-rose-700 border border-rose-200">Lạ với người Việt</span>` : ''}
                            </div>
                        </div>
                    </div>

                    <div class="flex items-center gap-1.5 shrink-0">
                        <button type="button" onclick="vaIpaStepModalSound(-1)"
                            class="w-9 h-9 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-600 hover:text-indigo-700 border border-slate-200 flex items-center justify-center transition-all cursor-pointer"
                            title="Âm trước (←)">
                            <i class="fa-solid fa-chevron-left text-xs"></i>
                        </button>
                        <button type="button" onclick="vaIpaStepModalSound(1)"
                            class="w-9 h-9 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-600 hover:text-indigo-700 border border-slate-200 flex items-center justify-center transition-all cursor-pointer"
                            title="Âm tiếp theo (→)">
                            <i class="fa-solid fa-chevron-right text-xs"></i>
                        </button>
                        <button type="button" onclick="vaIpaCloseModal()"
                            class="ml-1 w-9 h-9 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 border border-slate-200 flex items-center justify-center transition-all cursor-pointer"
                            title="Đóng (Esc)">
                            <i class="fa-solid fa-xmark text-base"></i>
                        </button>
                    </div>
                </div>

                <!-- Nội dung chi tiết 2 cột -->
                <div class="flex-1 overflow-y-auto p-4 sm:p-6">
                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
                        <!-- CỘT TRÁI: Video 16:9 + Khẩu hình + Bẫy Việt hóa + Mặt chữ -->
                        <div class="lg:col-span-6 space-y-4">
                            <!-- Video khẩu hình thực tế 16:9 (ẩn mặc định, chỉ hiện khi tải được file .mp4) -->
                            <div id="va-ipa-video-wrap" class="hidden rounded-2xl bg-slate-50 border border-slate-200 overflow-hidden shadow-2xs">
                                <div class="relative w-full aspect-video bg-slate-950 cursor-pointer overflow-hidden" style="aspect-ratio: 16 / 9;" onclick="vaIpaToggleVideo()">
                                    <video id="va-ipa-mouth-video"
                                        src="./video/ipa/${escHtml(active.id)}.mp4"
                                        playsinline preload="metadata"
                                        ${ipaState.videoLoop ? 'loop' : ''}
                                        onloadedmetadata="vaIpaShowVideoBox(this)"
                                        onplay="vaIpaSyncVideoUI()"
                                        onpause="vaIpaSyncVideoUI()"
                                        onended="vaIpaSyncVideoUI()"
                                        onerror="vaIpaHideVideoBox()"
                                        class="w-full h-full object-cover block">
                                    </video>
                                    <div id="va-ipa-video-overlay" class="absolute inset-0 bg-slate-950/25 flex items-center justify-center transition-opacity">
                                        <span class="w-14 h-14 rounded-full bg-indigo-600/90 text-white shadow-lg flex items-center justify-center text-lg">
                                            <i class="fa-solid fa-play ml-0.5"></i>
                                        </span>
                                    </div>
                                </div>
                                <div class="px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 bg-slate-50 border-t border-slate-200">
                                    <button id="va-ipa-video-playbtn" type="button" onclick="vaIpaToggleVideo()"
                                        class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-extrabold inline-flex items-center gap-1.5 transition-all cursor-pointer">
                                        <i class="fa-solid fa-play text-[10px]"></i><span>Xem khẩu hình</span>
                                    </button>
                                    <div class="flex items-center gap-1.5">
                                        <button type="button" data-va-ipa-rate="1" onclick="vaIpaSetVideoRate(1)"
                                            class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition-all cursor-pointer ${ipaState.videoRate === 1 ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 hover:bg-indigo-50 border border-slate-200'}">1x</button>
                                        <button type="button" data-va-ipa-rate="0.7" onclick="vaIpaSetVideoRate(0.7)"
                                            class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition-all cursor-pointer ${ipaState.videoRate === 0.7 ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 hover:bg-indigo-50 border border-slate-200'}">0.7x</button>
                                        <button type="button" data-va-ipa-rate="0.5" onclick="vaIpaSetVideoRate(0.5)"
                                            class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition-all cursor-pointer ${ipaState.videoRate === 0.5 ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 hover:bg-indigo-50 border border-slate-200'}">0.5x</button>
                                        <button id="va-ipa-video-loopbtn" type="button" onclick="vaIpaToggleVideoLoop()"
                                            class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold inline-flex items-center gap-1 transition-all cursor-pointer ${ipaState.videoLoop ? 'bg-emerald-600 text-white' : 'bg-white text-slate-600 hover:bg-indigo-50 border border-slate-200'}"
                                            title="Phát lặp liên tục">
                                            <i class="fa-solid fa-repeat text-[10px]"></i><span>Lặp</span>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <!-- Hướng dẫn Khẩu hình -->
                            <div class="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 space-y-1.5">
                                <div class="text-xs font-extrabold text-indigo-800 flex items-center gap-1.5">
                                    <i class="fa-solid fa-wand-magic-sparkles text-indigo-500"></i>
                                    <span>Khẩu hình (Môi – Lưỡi – Răng)</span>
                                </div>
                                <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">${escHtml(active.mouth)}</p>
                            </div>

                            <!-- Bẫy Việt hóa -->
                            <div class="p-4 rounded-2xl bg-amber-50 border border-amber-200 space-y-1.5">
                                <div class="text-xs font-extrabold text-amber-900 flex items-center gap-1.5">
                                    <i class="fa-solid fa-triangle-exclamation text-amber-500"></i>
                                    <span>Bẫy người Việt hay mắc</span>
                                </div>
                                <p class="text-xs sm:text-sm text-amber-950 leading-relaxed">${escHtml(active.trap)}</p>
                            </div>

                            <!-- Mặt chữ hay gặp -->
                            <div class="text-xs sm:text-sm text-slate-600 bg-slate-50 px-4 py-3 rounded-2xl border border-slate-200">
                                <strong class="text-slate-800">Mặt chữ thường gặp:</strong> ${escHtml(active.spelling)}
                            </div>
                        </div>

                        <!-- CỘT PHẢI: Từ mẫu thực hành + Cặp từ tương phản -->
                        <div class="lg:col-span-6 space-y-5">
                            <div class="space-y-2.5">
                                <div class="flex items-center justify-between">
                                    <span class="text-xs font-extrabold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                                        <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
                                        <span>Từ vựng ứng dụng (Bấm loa bắt chước)</span>
                                    </span>
                                </div>
                                <div class="space-y-2.5">${examplesHTML}</div>
                            </div>

                            ${minimalPairsBlockHTML}
                        </div>
                    </div>
                </div>

                <!-- Thanh thao tác đáy cố định -->
                <div class="shrink-0 px-4 sm:px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2.5">
                    <div class="flex items-center gap-3 flex-wrap">
                        ${paired ? `
                            <button type="button" onclick="vaIpaSelectSound('${paired.id}', true)"
                                class="px-3.5 py-2 rounded-xl bg-white hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 border border-slate-200 text-xs font-extrabold inline-flex items-center gap-1.5 transition-all cursor-pointer">
                                <i class="fa-solid fa-arrow-right-arrow-left text-[11px]"></i>
                                <span>So sánh với /${escHtml(paired.symbol)}/</span>
                            </button>
                        ` : ''}
                        <span class="hidden md:inline text-[11px] font-semibold text-slate-400">
                            <kbd class="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-600 font-mono">←</kbd>
                            <kbd class="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-600 font-mono">→</kbd> chuyển âm •
                            <kbd class="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-600 font-mono">Esc</kbd> đóng
                        </span>
                    </div>

                    <button id="va-ipa-modal-practice-btn" type="button" onclick="vaIpaTogglePracticed('${active.id}')"
                        class="w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-all cursor-pointer ${isPracticed ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs' : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs'}">
                        <i class="fa-solid ${isPracticed ? 'fa-circle-check' : 'fa-check'}"></i>
                        <span>${isPracticed ? 'Đã luyện âm này' : 'Đánh dấu đã luyện'}</span>
                    </button>
                </div>
            </div>
        `;

        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    window.vaIpaCloseModal = function () {
        if (!ipaState.isModalOpen) return;
        clearAltSpeakTimer();
        pauseActiveIpaVideo();
        if ('speechSynthesis' in window) {
            try { window.speechSynthesis.cancel(); } catch (e) {}
        }
        ipaState.isModalOpen = false;
        renderIpaSoundModal();
    };

    window.vaIpaStepModalSound = function (delta) {
        const navList = getFilteredSoundsList();
        const list = navList.some(s => s.id === ipaState.selectedSoundId) ? navList : IPA_SOUNDS;
        if (!list.length) return;
        const curIdx = list.findIndex(s => s.id === ipaState.selectedSoundId);
        const nextIdx = (curIdx + delta + list.length) % list.length;
        window.vaIpaSelectSound(list[nextIdx].id, true);
    };

    window.vaIpaOpenRelatedPairsTab = function (setId) {
        window.vaIpaCloseModal();
        ipaState.selectedPairSetId = setId;
        ipaState.subTab = 'pairs';
        ipaState.pairMode = 'compare';
        renderIpaStudioPage();
    };

    window.vaIpaSwitchSubTab = function (tab) {
        clearAltSpeakTimer();
        window.vaIpaCloseModal();
        ipaState.subTab = tab === 'pairs' ? 'pairs' : 'chart';
        renderIpaStudioPage();
    };

    window.vaIpaSetChartFilter = function (filterKey) {
        ipaState.chartFilter = filterKey;
        renderIpaStudioPage();
    };

    window.vaIpaSelectSound = function (soundId, shouldSpeak = true) {
        if (!SOUND_BY_ID[soundId]) return;
        clearAltSpeakTimer();
        pauseActiveIpaVideo();

        ipaState.selectedSoundId = soundId;
        ipaState.isModalOpen = true;
        renderIpaStudioPage();
        renderIpaSoundModal();

        let fallbackTriggered = false;
        const fallbackSpeak = () => {
            if (fallbackTriggered || !ipaState.isModalOpen || ipaState.selectedSoundId !== soundId) return;
            fallbackTriggered = true;
            if (shouldSpeak && SOUND_BY_ID[soundId].examples[0]) {
                speakWord(SOUND_BY_ID[soundId].examples[0].word, null, 0.88);
            }
        };

        const vid = document.getElementById('va-ipa-mouth-video');
        if (shouldSpeak && vid) {
            if ('speechSynthesis' in window) {
                try { window.speechSynthesis.cancel(); } catch (e) {}
            }
            vid.playbackRate = ipaState.videoRate || 1;
            vid.loop = Boolean(ipaState.videoLoop);
            const playPromise = vid.play();
            if (playPromise && typeof playPromise.catch === 'function') {
                playPromise.catch((err) => {
                    if (err && err.name === 'AbortError') return;
                    fallbackSpeak();
                });
            }
        } else {
            fallbackSpeak();
        }
    };

    window.vaIpaTogglePracticed = function (soundId) {
        if (!SOUND_BY_ID[soundId]) return;
        if (ipaState.practiced.has(soundId)) {
            ipaState.practiced.delete(soundId);
        } else {
            ipaState.practiced.add(soundId);
            if (!ipaState.rewardedXp.has(soundId)) {
                ipaState.rewardedXp.add(soundId);
                saveIdSet(STORAGE_REWARDED_KEY, ipaState.rewardedXp);
                if (typeof addXP === 'function') addXP(3);
                if (typeof showToast === 'function') {
                    showToast(`🎉 Đã đánh dấu hoàn thành âm /${SOUND_BY_ID[soundId].symbol}/ (+3 XP)!`, 'success');
                }
            } else if (typeof showToast === 'function') {
                showToast(`✓ Đã đánh dấu hoàn thành âm /${SOUND_BY_ID[soundId].symbol}/!`, 'info');
            }
        }
        saveIdSet(STORAGE_PRACTICED_KEY, ipaState.practiced);
        renderIpaStudioPage();

        // Cập nhật trực tiếp nút trong popup để không làm ngắt video đang phát
        const modalBtn = document.getElementById('va-ipa-modal-practice-btn');
        if (modalBtn && ipaState.isModalOpen && ipaState.selectedSoundId === soundId) {
            const done = ipaState.practiced.has(soundId);
            modalBtn.className = `w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-all cursor-pointer ${done ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs' : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs'}`;
            modalBtn.innerHTML = `<i class="fa-solid ${done ? 'fa-circle-check' : 'fa-check'}"></i><span>${done ? 'Đã luyện âm này' : 'Đánh dấu đã luyện'}</span>`;
        }
    };

    window.vaIpaSelectPairSet = function (setId) {
        clearAltSpeakTimer();
        ipaState.selectedPairSetId = setId;
        if (ipaState.pairMode === 'quiz' && ipaState.quizScope === 'current') {
            startEarQuiz('current');
            return;
        }
        renderIpaStudioPage();
    };

    window.vaIpaSetPairMode = function (mode) {
        clearAltSpeakTimer();
        ipaState.pairMode = mode === 'quiz' ? 'quiz' : 'compare';
        if (ipaState.pairMode === 'quiz' && (ipaState.quizQuestions.length === 0 || ipaState.quizFinished)) {
            startEarQuiz(ipaState.quizScope);
            return;
        }
        renderIpaStudioPage();
    };

    function shuffleList(arr) {
        const copy = [...arr];
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }

    function startEarQuiz(scope) {
        clearAltSpeakTimer();
        ipaState.quizScope = scope === 'mixed' ? 'mixed' : 'current';
        ipaState.pairMode = 'quiz';
        const TOTAL_Q = 10;

        let sourcePairs = [];
        if (ipaState.quizScope === 'current') {
            const curSet = MINIMAL_PAIR_SETS.find(s => s.id === ipaState.selectedPairSetId) || MINIMAL_PAIR_SETS[0];
            sourcePairs = curSet.pairs.map(p => ({ ...p, setLabel: curSet.label, setTitle: curSet.title }));
        } else {
            MINIMAL_PAIR_SETS.forEach(s => {
                s.pairs.forEach(p => {
                    sourcePairs.push({ ...p, setLabel: s.label, setTitle: s.title });
                });
            });
        }

        const questions = [];
        let pool = shuffleList(sourcePairs);
        while (questions.length < TOTAL_Q && sourcePairs.length > 0) {
            if (pool.length === 0) pool = shuffleList(sourcePairs);
            const item = pool.pop();
            const answerKey = Math.random() < 0.5 ? 'a' : 'b';
            questions.push({
                pair: item,
                answerKey: answerKey,
                targetWord: item[answerKey].word
            });
        }

        ipaState.quizQuestions = questions;
        ipaState.quizIndex = 0;
        ipaState.quizScore = 0;
        ipaState.quizAnswered = null;
        ipaState.quizFinished = false;
        renderIpaStudioPage();

        if (questions[0]) {
            setTimeout(() => speakWord(questions[0].targetWord, null, 0.9), 150);
        }
    }

    window.vaIpaStartEarQuiz = function (scope) {
        startEarQuiz(scope);
    };

    window.vaIpaAnswerEarQuiz = function (choiceKey) {
        if (ipaState.quizAnswered !== null || ipaState.quizFinished) return;
        const q = ipaState.quizQuestions[ipaState.quizIndex];
        if (!q) return;

        ipaState.quizAnswered = choiceKey;
        const isCorrect = choiceKey === q.answerKey;
        if (isCorrect) {
            ipaState.quizScore += 1;
            if (typeof addXP === 'function') addXP(2);
        }
        renderIpaStudioPage();
    };

    window.vaIpaNextEarQuiz = function () {
        if (ipaState.quizIndex + 1 >= ipaState.quizQuestions.length) {
            ipaState.quizFinished = true;
            if (ipaState.quizScore >= 8 && typeof addXP === 'function') {
                addXP(10);
                if (typeof showToast === 'function') {
                    showToast(`🏆 Tai cực tinh! Bạn đạt ${ipaState.quizScore}/${ipaState.quizQuestions.length} (+10 XP thưởng)!`, 'success');
                }
            }
            renderIpaStudioPage();
            return;
        }
        ipaState.quizIndex += 1;
        ipaState.quizAnswered = null;
        renderIpaStudioPage();
        const nextQ = ipaState.quizQuestions[ipaState.quizIndex];
        if (nextQ) {
            setTimeout(() => speakWord(nextQ.targetWord, null, 0.9), 120);
        }
    };

    // Phím tắt cho Popup Chi tiết IPA (Esc / ← / →) và Mini-game Tai tinh (R / 1 / 2 / Enter)
    document.addEventListener('keydown', (e) => {
        const tag = (document.activeElement && document.activeElement.tagName || '').toUpperCase();
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return;

        if (ipaState.isModalOpen) {
            if (e.key === 'Escape') {
                e.preventDefault();
                window.vaIpaCloseModal();
            } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                window.vaIpaStepModalSound(-1);
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                window.vaIpaStepModalSound(1);
            }
            return;
        }

        const viewEl = document.getElementById('view-ipa');
        if (!viewEl || viewEl.classList.contains('hidden')) return;
        if (ipaState.subTab !== 'pairs' || ipaState.pairMode !== 'quiz' || ipaState.quizFinished) return;

        const q = ipaState.quizQuestions[ipaState.quizIndex];
        if (!q) return;

        if (e.key === 'r' || e.key === 'R') {
            e.preventDefault();
            speakWord(q.targetWord, null, 0.9);
        } else if (ipaState.quizAnswered === null && e.key === '1') {
            e.preventDefault();
            window.vaIpaAnswerEarQuiz('a');
        } else if (ipaState.quizAnswered === null && e.key === '2') {
            e.preventDefault();
            window.vaIpaAnswerEarQuiz('b');
        } else if (ipaState.quizAnswered !== null && (e.key === 'Enter' || e.code === 'Space')) {
            e.preventDefault();
            window.vaIpaNextEarQuiz();
        }
    });

    // ==================== 6. VẼ GIAO DIỆN TAB 1: BẢNG 44 ÂM TOÀN CHIỀU NGANG ====================
    function renderSoundTile(sound) {
        const isSelected = ipaState.isModalOpen && ipaState.selectedSoundId === sound.id;
        const isPracticed = ipaState.practiced.has(sound.id);
        const sampleWord = sound.examples[0] ? sound.examples[0].word : '';

        let toneCls = 'bg-slate-50 border-slate-200 text-slate-800 hover:border-indigo-400 hover:bg-indigo-50';
        if (isSelected) {
            toneCls = 'bg-indigo-600 border-indigo-600 text-white shadow-md ring-2 ring-indigo-200';
        } else if (isPracticed) {
            toneCls = 'bg-emerald-50 border-emerald-200 text-emerald-950 hover:border-emerald-400';
        } else if (sound.voicing === 'unvoiced') {
            toneCls = 'bg-sky-50 border-sky-200 text-slate-800 hover:border-sky-400';
        } else if (sound.voicing === 'voiced') {
            toneCls = 'bg-amber-50 border-amber-200 text-slate-800 hover:border-amber-400';
        }

        const hardDot = sound.hardVN
            ? `<span class="absolute top-2 right-2 w-2 h-2 rounded-full ${isSelected ? 'bg-amber-300' : 'bg-rose-500'}" title="Âm không có trong tiếng Việt"></span>`
            : '';
        const doneMark = isPracticed && !isSelected
            ? `<span class="absolute top-1.5 left-2 text-[10px] text-emerald-600"><i class="fa-solid fa-check"></i></span>`
            : '';

        return `
            <button type="button" onclick="vaIpaSelectSound('${sound.id}', true)"
                class="relative p-3 rounded-2xl border text-center transition-all hover:-translate-y-0.5 hover:shadow-xs flex flex-col items-center justify-center min-h-[76px] cursor-pointer ${toneCls}">
                ${doneMark}${hardDot}
                <span class="font-mono text-lg sm:text-xl font-extrabold leading-tight">${escHtml(sound.symbol)}</span>
                <span class="text-[11px] font-semibold mt-1 truncate max-w-full ${isSelected ? 'text-indigo-100' : 'text-slate-500'}">${escHtml(sampleWord)}</span>
            </button>
        `;
    }

    function buildChartTabHTML() {
        const f = ipaState.chartFilter;
        const filterSound = (s) => {
            if (f === 'hard') return s.hardVN;
            if (f === 'vowels') return s.group.startsWith('vowel') || s.group === 'diphthong';
            if (f === 'consonants') return s.group.startsWith('consonant');
            return true;
        };

        const monophthongs = IPA_SOUNDS.filter(s => (s.group === 'vowel_short' || s.group === 'vowel_long') && filterSound(s));
        const diphthongs = IPA_SOUNDS.filter(s => s.group === 'diphthong' && filterSound(s));
        const consPairs = IPA_SOUNDS.filter(s => s.group === 'consonant_pair' && filterSound(s));
        const consSingles = IPA_SOUNDS.filter(s => s.group === 'consonant_single' && filterSound(s));

        const filterBtn = (key, label, count) => `
            <button type="button" onclick="vaIpaSetChartFilter('${key}')"
                class="px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${f === key ? 'bg-indigo-600 text-white shadow-2xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">
                ${label} <span class="opacity-75 font-bold">(${count})</span>
            </button>
        `;

        const hardCount = IPA_SOUNDS.filter(s => s.hardVN).length;

        return `
            <!-- Thanh lọc nhanh & Chú giải màu -->
            <div class="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200 shadow-2xs flex flex-wrap items-center justify-between gap-2.5">
                <div class="flex flex-wrap items-center gap-1.5">
                    ${filterBtn('all', 'Tất cả 44 âm', 44)}
                    ${filterBtn('hard', 'Âm lạ hay sai', hardCount)}
                    ${filterBtn('vowels', 'Nguyên âm', 20)}
                    ${filterBtn('consonants', 'Phụ âm', 24)}
                </div>
                <div class="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-slate-500">
                    <span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full bg-sky-300 inline-block"></span>Vô thanh</span>
                    <span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full bg-amber-300 inline-block"></span>Hữu thanh</span>
                    <span class="inline-flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-rose-500 inline-block"></span>Âm lạ VN</span>
                </div>
            </div>

            <!-- Bảng 44 âm mở rộng toàn chiều ngang -->
            <div class="space-y-4">
                ${monophthongs.length > 0 ? `
                    <div class="bg-white p-4 sm:p-5 rounded-3xl border border-slate-200 shadow-2xs space-y-3">
                        <div class="flex items-center justify-between gap-2">
                            <h3 class="text-xs sm:text-sm font-extrabold text-slate-800 flex items-center gap-2">
                                <span class="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>
                                <span>Nguyên âm đơn (Xếp theo cặp Ngắn – Dài)</span>
                            </h3>
                            <span class="text-[11px] font-bold text-slate-400">Chạm âm bất kỳ để xem chi tiết • ${monophthongs.length} âm</span>
                        </div>
                        <div class="grid grid-cols-4 sm:grid-cols-6 gap-2.5">
                            ${monophthongs.map(renderSoundTile).join('')}
                        </div>
                    </div>
                ` : ''}

                ${diphthongs.length > 0 ? `
                    <div class="bg-white p-4 sm:p-5 rounded-3xl border border-slate-200 shadow-2xs space-y-3">
                        <div class="flex items-center justify-between gap-2">
                            <h3 class="text-xs sm:text-sm font-extrabold text-slate-800 flex items-center gap-2">
                                <span class="w-2.5 h-2.5 rounded-full bg-purple-500"></span>
                                <span>Nguyên âm đôi (Trượt mềm 2 âm)</span>
                            </h3>
                            <span class="text-[11px] font-bold text-slate-400">${diphthongs.length} âm</span>
                        </div>
                        <div class="grid grid-cols-4 sm:grid-cols-8 gap-2.5">
                            ${diphthongs.map(renderSoundTile).join('')}
                        </div>
                    </div>
                ` : ''}

                ${consPairs.length > 0 ? `
                    <div class="bg-white p-4 sm:p-5 rounded-3xl border border-slate-200 shadow-2xs space-y-3">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <h3 class="text-xs sm:text-sm font-extrabold text-slate-800 flex items-center gap-2">
                                <span class="w-2.5 h-2.5 rounded-full bg-sky-500"></span>
                                <span>Phụ âm theo cặp (Vô thanh 🌬️ – Hữu thanh 📳)</span>
                            </h3>
                            <span class="text-[11px] font-bold text-slate-400">${consPairs.length} âm</span>
                        </div>
                        <div class="grid grid-cols-4 sm:grid-cols-8 gap-2.5">
                            ${consPairs.map(renderSoundTile).join('')}
                        </div>
                    </div>
                ` : ''}

                ${consSingles.length > 0 ? `
                    <div class="bg-white p-4 sm:p-5 rounded-3xl border border-slate-200 shadow-2xs space-y-3">
                        <div class="flex items-center justify-between gap-2">
                            <h3 class="text-xs sm:text-sm font-extrabold text-slate-800 flex items-center gap-2">
                                <span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                                <span>Phụ âm mũi, bên &amp; bán nguyên âm</span>
                            </h3>
                            <span class="text-[11px] font-bold text-slate-400">${consSingles.length} âm</span>
                        </div>
                        <div class="grid grid-cols-4 sm:grid-cols-8 gap-2.5">
                            ${consSingles.map(renderSoundTile).join('')}
                        </div>
                    </div>
                ` : ''}
            </div>
        `;
    }

    // ==================== 7. VẼ GIAO DIỆN TAB 2: LUYỆN TAI CẶP ÂM DỄ NHẦM ====================
    function buildMinimalPairsTabHTML() {
        const curSet = MINIMAL_PAIR_SETS.find(s => s.id === ipaState.selectedPairSetId) || MINIMAL_PAIR_SETS[0];

        const setPillsHTML = MINIMAL_PAIR_SETS.map(s => {
            const active = s.id === curSet.id && (ipaState.pairMode === 'compare' || ipaState.quizScope === 'current');
            return `
                <button type="button" onclick="vaIpaSelectPairSet('${s.id}')"
                    class="shrink-0 px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${active ? 'bg-indigo-600 text-white shadow-2xs' : 'bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-700'}">
                    ${escHtml(s.label)}
                </button>
            `;
        }).join('');

        const modeSwitchBar = `
            <div class="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="inline-flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
                        <button type="button" onclick="vaIpaSetPairMode('compare')"
                            class="px-3.5 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${ipaState.pairMode === 'compare' ? 'bg-white text-indigo-600 shadow-2xs' : 'text-slate-600 hover:text-slate-900'}">
                            <i class="fa-solid fa-headphones mr-1"></i>Bước 1: Nghe đối chiếu
                        </button>
                        <button type="button" onclick="vaIpaSetPairMode('quiz')"
                            class="px-3.5 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${ipaState.pairMode === 'quiz' ? 'bg-white text-rose-600 shadow-2xs' : 'text-slate-600 hover:text-slate-900'}">
                            <i class="fa-solid fa-ear-listen mr-1"></i>Bước 2: Mini-game Tai tinh
                        </button>
                    </div>
                    <button type="button" onclick="vaIpaStartEarQuiz('mixed')"
                        style="background: linear-gradient(90deg, #f43f5e, #f97316);"
                        class="px-3.5 py-1.5 rounded-xl text-xs font-extrabold text-white shadow-xs hover:opacity-95 transition-all cursor-pointer inline-flex items-center gap-1.5">
                        <i class="fa-solid fa-bolt"></i>
                        <span>Thử thách trộn 10 cặp (10 câu)</span>
                    </button>
                </div>

                <div class="flex items-center sm:flex-wrap gap-1.5 overflow-x-auto sm:overflow-visible pb-0.5 pt-2 border-t border-slate-100 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                    ${setPillsHTML}
                </div>
            </div>
        `;

        // --- BƯỚC 1: NGHE ĐỐI CHIẾU TRỰC TIẾP ---
        if (ipaState.pairMode === 'compare') {
            const pairCardsHTML = curSet.pairs.map(p => {
                const encA = encodeURIComponent(p.a.word);
                const encB = encodeURIComponent(p.b.word);
                return `
                    <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
                        <div class="grid grid-cols-2 gap-2.5">
                            <div onclick="vaIpaSpeak('${encA}', 0.88, this)"
                                class="p-3.5 rounded-2xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 cursor-pointer transition-all text-center space-y-1">
                                <div class="inline-flex items-center gap-1.5 text-base sm:text-lg font-extrabold text-indigo-950">
                                    <span>${escHtml(p.a.word)}</span>
                                    <i class="fa-solid fa-volume-high text-xs text-indigo-600"></i>
                                </div>
                                <div class="font-mono text-xs text-indigo-600">${escHtml(p.a.ipa)}</div>
                                <div class="text-xs font-semibold text-slate-600">${escHtml(p.a.vi)}</div>
                            </div>

                            <div onclick="vaIpaSpeak('${encB}', 0.88, this)"
                                class="p-3.5 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 cursor-pointer transition-all text-center space-y-1">
                                <div class="inline-flex items-center gap-1.5 text-base sm:text-lg font-extrabold text-emerald-950">
                                    <span>${escHtml(p.b.word)}</span>
                                    <i class="fa-solid fa-volume-high text-xs text-emerald-600"></i>
                                </div>
                                <div class="font-mono text-xs text-emerald-700">${escHtml(p.b.ipa)}</div>
                                <div class="text-xs font-semibold text-slate-600">${escHtml(p.b.vi)}</div>
                            </div>
                        </div>

                        <div class="flex items-center justify-center gap-2">
                            <button type="button" onclick="vaIpaSpeakAlternating('${encA}', '${encB}', 0.88)"
                                class="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-indigo-600 text-slate-700 hover:text-white text-xs font-extrabold transition-all cursor-pointer inline-flex items-center gap-1.5">
                                <i class="fa-solid fa-play text-[10px]"></i>
                                <span>Nghe luân phiên: ${escHtml(p.a.word)} ↔ ${escHtml(p.b.word)}</span>
                            </button>
                            <button type="button" onclick="vaIpaSpeakAlternating('${encA}', '${encB}', 0.65)"
                                class="px-2.5 py-1.5 rounded-xl bg-white hover:bg-indigo-50 text-indigo-600 border border-indigo-200 text-xs font-extrabold transition-all cursor-pointer"
                                title="Nghe luân phiên chậm 0.65x">
                                0.7x
                            </button>
                        </div>
                    </div>
                `;
            }).join('');

            return modeSwitchBar + `
                <div class="bg-indigo-50 border border-indigo-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div class="space-y-1">
                        <h3 class="text-sm sm:text-base font-extrabold text-indigo-950">${escHtml(curSet.title)}</h3>
                        <p class="text-xs sm:text-sm text-indigo-900 leading-relaxed">${escHtml(curSet.tip)}</p>
                    </div>
                    <button type="button" onclick="vaIpaStartEarQuiz('current')"
                        class="shrink-0 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-xs transition-all cursor-pointer inline-flex items-center justify-center gap-1.5">
                        <i class="fa-solid fa-ear-listen"></i>
                        <span>Test tai cặp này</span>
                    </button>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    ${pairCardsHTML}
                </div>
            `;
        }

        // --- BƯỚC 2: MINI-GAME "TAI TINH" 10 CÂU ---
        if (ipaState.quizFinished) {
            const total = ipaState.quizQuestions.length || 10;
            const pct = Math.round((ipaState.quizScore / total) * 100);
            const verdict = pct >= 90
                ? 'Đôi tai cực nhạy! Bạn phân biệt rất chắc các cặp âm dễ nhầm.'
                : (pct >= 70
                    ? 'Khá tốt! Hãy nghe đối chiếu lại các cặp vừa nhầm thêm 1 lượt nhé.'
                    : 'Đừng lo! Hãy quay lại Bước 1 nghe luân phiên 0.7x để tai làm quen độ khác biệt.');

            return modeSwitchBar + `
                <div class="bg-white rounded-3xl border-2 border-emerald-200 shadow-md p-6 sm:p-8 max-w-xl mx-auto text-center space-y-5">
                    <div class="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 text-3xl flex items-center justify-center mx-auto">
                        <i class="fa-solid fa-trophy"></i>
                    </div>
                    <div class="space-y-1">
                        <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900">Hoàn thành vòng Luyện Tai!</h3>
                        <p class="text-sm text-slate-600">${verdict}</p>
                    </div>
                    <div class="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-slate-50 border border-slate-200">
                        <span class="text-3xl font-extrabold text-emerald-600">${ipaState.quizScore}/${total}</span>
                        <span class="text-xs font-bold text-slate-500 text-left">câu đúng<br>(${pct}%)</span>
                    </div>
                    <div class="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                        <button type="button" onclick="vaIpaStartEarQuiz('${ipaState.quizScope}')"
                            class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold shadow-xs transition-all cursor-pointer">
                            <i class="fa-solid fa-rotate mr-1.5"></i>Luyện lại vòng mới
                        </button>
                        <button type="button" onclick="vaIpaSetPairMode('compare')"
                            class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition-all cursor-pointer">
                            Về Bước 1: Nghe đối chiếu
                        </button>
                    </div>
                </div>
            `;
        }

        const q = ipaState.quizQuestions[ipaState.quizIndex];
        if (!q) return modeSwitchBar;

        const answered = ipaState.quizAnswered !== null;
        const isCorrect = answered && ipaState.quizAnswered === q.answerKey;
        const encTarget = encodeURIComponent(q.targetWord);

        const buildOptionCard = (key) => {
            const opt = q.pair[key];
            const isRightAns = key === q.answerKey;
            const isPicked = ipaState.quizAnswered === key;

            let cardCls = 'bg-slate-50 hover:bg-indigo-50 border-slate-200 hover:border-indigo-400 text-slate-900';
            let badgeHtml = `<span class="text-[10px] font-extrabold text-slate-400 uppercase">Phím ${key === 'a' ? '1' : '2'}</span>`;

            if (answered) {
                if (isRightAns) {
                    cardCls = 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-200 text-emerald-950';
                    badgeHtml = `<span class="text-[11px] font-extrabold text-emerald-700"><i class="fa-solid fa-circle-check mr-1"></i>Đáp án đúng</span>`;
                } else if (isPicked) {
                    cardCls = 'bg-rose-50 border-rose-400 text-rose-900';
                    badgeHtml = `<span class="text-[11px] font-extrabold text-rose-600"><i class="fa-solid fa-circle-xmark mr-1"></i>Bạn chọn nhầm</span>`;
                } else {
                    cardCls = 'bg-slate-50 border-slate-200 opacity-65 text-slate-600';
                }
            }

            return `
                <button type="button" onclick="${answered ? `vaIpaSpeak('${encodeURIComponent(opt.word)}', 0.88, this)` : `vaIpaAnswerEarQuiz('${key}')`}"
                    class="p-5 rounded-2xl border-2 transition-all text-center space-y-1.5 cursor-pointer ${cardCls}">
                    <div>${badgeHtml}</div>
                    <div class="text-2xl sm:text-3xl font-extrabold">${escHtml(opt.word)}</div>
                    ${answered ? `
                        <div class="font-mono text-xs sm:text-sm text-indigo-600">${escHtml(opt.ipa)}</div>
                        <div class="text-xs font-semibold text-slate-600">${escHtml(opt.vi)}</div>
                        <div class="text-[10px] font-bold text-indigo-500 pt-1"><i class="fa-solid fa-volume-high mr-1"></i>Chạm để nghe đối chiếu</div>
                    ` : `
                        <div class="text-xs text-slate-400 font-semibold">Chạm để chọn</div>
                    `}
                </button>
            `;
        };

        return modeSwitchBar + `
            <div class="bg-white rounded-3xl border-2 border-indigo-200 shadow-md p-6 sm:p-8 max-w-xl mx-auto space-y-5 text-center">
                <div class="flex items-center justify-between gap-2 text-xs font-extrabold text-slate-400">
                    <span class="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700">
                        ${ipaState.quizScope === 'mixed' ? `Trộn 10 cặp • ${escHtml(q.pair.setLabel)}` : escHtml(q.pair.setTitle)}
                    </span>
                    <span>Câu ${ipaState.quizIndex + 1} / ${ipaState.quizQuestions.length} • Đúng: <strong class="text-emerald-600">${ipaState.quizScore}</strong></span>
                </div>

                <div class="py-3 space-y-3">
                    <p class="text-xs font-bold uppercase tracking-wider text-indigo-500">Lắng nghe thật kỹ &amp; chọn từ bạn vừa nghe</p>
                    <div class="flex items-center justify-center gap-3">
                        <button type="button" onclick="vaIpaSpeak('${encTarget}', 0.9, this)"
                            class="w-16 h-16 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white text-2xl shadow-md shadow-indigo-200 flex items-center justify-center transition-all active:scale-95 cursor-pointer"
                            title="Nghe lại (Phím R)">
                            <i class="fa-solid fa-volume-high"></i>
                        </button>
                        <button type="button" onclick="vaIpaSpeak('${encTarget}', 0.65, this)"
                            class="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 border border-slate-200 text-xs font-extrabold transition-all cursor-pointer">
                            <i class="fa-solid fa-gauge-simple-low mr-1"></i>Nghe chậm
                        </button>
                    </div>
                </div>

                <div class="grid grid-cols-2 gap-3">
                    ${buildOptionCard('a')}
                    ${buildOptionCard('b')}
                </div>

                ${answered ? `
                    <div class="pt-2 space-y-3">
                        <div class="p-3 rounded-2xl text-xs font-bold ${isCorrect ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'}">
                            ${isCorrect
                                ? `🎯 Chính xác! Đáp án là "${escHtml(q.targetWord)}" (+2 XP).`
                                : `👂 Suýt đúng! Máy vừa đọc "${escHtml(q.targetWord)}" — hãy bấm lần lượt 2 thẻ trên để nghe sự khác biệt nhé.`}
                        </div>
                        <button type="button" onclick="vaIpaNextEarQuiz()"
                            class="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold shadow-xs transition-all cursor-pointer">
                            ${ipaState.quizIndex + 1 >= ipaState.quizQuestions.length ? 'Xem kết quả' : 'Câu tiếp theo'} <i class="fa-solid fa-arrow-right ml-1"></i>
                        </button>
                    </div>
                ` : `
                    <div class="hidden sm:flex items-center justify-center gap-4 pt-2 border-t border-slate-100 text-[11px] font-semibold text-slate-400">
                        <span><kbd class="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-600 font-mono">R</kbd> Nghe lại</span>
                        <span><kbd class="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-600 font-mono">1</kbd> / <kbd class="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-600 font-mono">2</kbd> Chọn từ</span>
                    </div>
                `}
            </div>
        `;
    }

    // ==================== 8. RENDER TRANG CHÍNH #view-ipa ====================
    function renderIpaStudioPage() {
        const viewEl = ensureIpaViewElement();
        if (!viewEl) return;

        const practicedCount = ipaState.practiced.size;
        const bodyHTML = ipaState.subTab === 'pairs'
            ? buildMinimalPairsTabHTML()
            : buildChartTabHTML();

        viewEl.innerHTML = `
            <!-- Hero Banner trang Phát âm IPA -->
            <div class="relative overflow-hidden rounded-3xl p-5 sm:p-6 text-white shadow-md"
                 style="background: linear-gradient(120deg, #312e81 0%, #4f46e5 55%, #0f766e 100%);">
                <div class="pointer-events-none absolute -right-10 -top-10 w-44 h-44 rounded-full bg-indigo-300/20 blur-2xl"></div>
                <div class="pointer-events-none absolute right-24 -bottom-12 w-36 h-36 rounded-full bg-emerald-300/20 blur-2xl"></div>

                <div class="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div class="space-y-1.5 min-w-0">
                        <div class="flex flex-wrap items-center gap-2">
                            <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 border border-white/25 text-indigo-100 text-[11px] font-extrabold uppercase tracking-wider">
                                <i class="fa-solid fa-microphone-lines text-amber-300"></i>
                                <span>Phòng luyện IPA thực chiến</span>
                            </span>
                            <span class="text-xs text-indigo-100/90 font-medium">Khẩu hình dễ hiểu • Trị 10 cặp âm người Việt hay nhầm</span>
                        </div>
                        <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight leading-snug">
                            Chuẩn hóa Phát âm IPA (44 Âm)
                        </h2>
                    </div>

                    <div class="flex flex-wrap items-center gap-2.5 shrink-0">
                        <div class="px-3.5 py-2 rounded-2xl bg-white/12 border border-white/20 backdrop-blur-xs text-left sm:text-right">
                            <div class="text-[10px] font-extrabold uppercase tracking-wider text-indigo-100/90">Tiến độ luyện âm</div>
                            <div class="text-xs sm:text-sm font-extrabold text-white leading-tight">
                                ${practicedCount} / 44 âm (${Math.round((practicedCount / 44) * 100)}%)
                            </div>
                        </div>
                        <button type="button" onclick="switchTab('practice')" class="px-3.5 py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-extrabold transition-all inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0">
                            <i class="fa-solid fa-arrow-left"></i>
                            <span>Luyện dịch</span>
                        </button>
                    </div>
                </div>
            </div>

            <!-- Thanh 2 Tab chính -->
            <div class="bg-white p-2 rounded-2xl border border-slate-200 shadow-2xs">
                <div class="grid grid-cols-2 gap-1.5 bg-slate-100 p-1 rounded-xl">
                    <button type="button" onclick="vaIpaSwitchSubTab('chart')"
                        class="py-2.5 px-3 rounded-lg text-xs sm:text-sm font-extrabold transition-all flex items-center justify-center gap-2 cursor-pointer ${ipaState.subTab === 'chart' ? 'bg-white text-indigo-600 shadow-2xs' : 'text-slate-600 hover:text-slate-900'}">
                        <i class="fa-solid fa-table-cells text-indigo-500"></i>
                        <span>Bảng 44 Âm &amp; Khẩu hình</span>
                    </button>
                    <button type="button" onclick="vaIpaSwitchSubTab('pairs')"
                        class="py-2.5 px-3 rounded-lg text-xs sm:text-sm font-extrabold transition-all flex items-center justify-center gap-2 cursor-pointer ${ipaState.subTab === 'pairs' ? 'bg-white text-rose-600 shadow-2xs' : 'text-slate-600 hover:text-slate-900'}">
                        <i class="fa-solid fa-ear-listen text-rose-500"></i>
                        <span>Luyện tai cặp âm dễ nhầm</span>
                    </button>
                </div>
            </div>

            ${bodyHTML}

            <!-- Thanh hướng dẫn thu gọn đồng bộ hệ thống -->
            <details class="group bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
                <summary class="flex items-center justify-between gap-2 px-4 py-3 cursor-pointer select-none list-none hover:bg-slate-50 transition-colors">
                    <span class="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-slate-800">
                        <i class="fa-solid fa-circle-info text-indigo-600"></i>
                        <span>Lộ trình tự luyện IPA 5 phút/ngày cho người mới bắt đầu</span>
                    </span>
                    <span class="text-xs font-bold text-indigo-600 group-open:hidden">Xem hướng dẫn</span>
                    <span class="text-xs font-bold text-slate-400 hidden group-open:inline">Thu gọn</span>
                </summary>
                <div class="px-4 pb-4 pt-2 border-t border-slate-100 text-left space-y-2.5 text-xs text-slate-600 leading-relaxed">
                    <div class="flex items-start gap-2">
                        <span class="text-indigo-500 font-black mt-0.5">1.</span>
                        <p><strong class="text-slate-800">Đừng học thuộc lòng 44 ký hiệu trong 1 ngày:</strong> Mỗi ngày chỉ cần chọn <strong>1 cặp âm</strong> (ví dụ /ɪ/ – /iː/ hoặc /θ/ – /ð/), bấm lọc <strong>Âm lạ hay sai</strong> để ưu tiên xử lý 7 âm tiếng Việt không có trước.</p>
                    </div>
                    <div class="flex items-start gap-2">
                        <span class="text-indigo-500 font-black mt-0.5">2.</span>
                        <p><strong class="text-slate-800">Mẹo "Đặt 2 ngón tay lên cổ họng":</strong> Với cặp phụ âm 🌬️ Vô thanh – 📳 Hữu thanh, khẩu hình giống hệt nhau; chỉ cần kiểm tra cổ họng có rung hay không là tự biết mình đọc chuẩn chưa.</p>
                    </div>
                    <div class="flex items-start gap-2">
                        <span class="text-indigo-500 font-black mt-0.5">3.</span>
                        <p><strong class="text-slate-800">Luyện tai trước, nói chuẩn sau:</strong> Sang tab <strong>Luyện tai cặp âm dễ nhầm</strong>, nghe luân phiên 0.7x rồi làm Mini-game 10 câu. Khi tai đã nghe rõ sự khác nhau giữa <em>ship/sheep</em> hay <em>bed/bad</em>, miệng bạn sẽ tự điều chỉnh phát âm theo rất nhanh.</p>
                    </div>
                    <div class="flex items-start gap-2">
                        <span class="text-indigo-500 font-black mt-0.5">4.</span>
                        <p><strong class="text-slate-800">Lưu ý phiên âm &amp; giọng đọc:</strong> Bảng IPA hiển thị theo chuẩn 44 âm Oxford để đồng bộ với Từ điển 3K; giọng đọc mặc định là <strong>Anh – Mỹ (US)</strong>. Những âm có điểm khác giữa giọng Anh và Mỹ (như /ɒ/, /əʊ/ hay nhóm có âm /r/) đều đã có ghi chú ngay trong thẻ khẩu hình.</p>
                    </div>
                </div>
            </details>
        `;
    }

    // ==================== 9. TỰ ĐỘNG GẮN VÀO MENU & ROUTER switchTab('ipa') ====================
    function ensureIpaViewElement() {
        let el = document.getElementById('view-ipa');
        if (!el) {
            const mainEl = document.querySelector('main');
            if (!mainEl) return null;
            el = document.createElement('section');
            el.id = 'view-ipa';
            el.className = 'hidden space-y-5 animate-fade-in';
            mainEl.appendChild(el);
        }
        return el;
    }

    function updateIpaNavActiveState(isActive) {
        document.querySelectorAll('[data-va-ipa-nav="1"]').forEach(btn => {
            if (isActive) {
                btn.classList.add('bg-indigo-50', 'text-indigo-700', 'font-extrabold');
                btn.classList.remove('text-slate-600');
            } else {
                btn.classList.remove('bg-indigo-50', 'text-indigo-700', 'font-extrabold');
            }
        });
    }

    function closeMobileMenuSheet(triggerEl) {
        // 1. Thử gọi hàm đóng menu nếu mobile_shell.js có khai báo toàn cục
        const knownFns = [
            'closeMobileDrawer', 'closeMobileMenu', 'closeMobileSheet',
            'vaCloseMobileMenu', 'vaCloseMobileSheet', 'closeMenuDrawer'
        ];
        for (const fn of knownFns) {
            if (typeof window[fn] === 'function') {
                try { window[fn](); return; } catch (e) {}
            }
        }

        // 2. Nếu không, tự tìm nút đóng (×) ngay trong hộp "Menu hệ thống" chứa nút vừa bấm
        if (!triggerEl || triggerEl.closest('#va-desktop-sidebar')) return;

        let node = triggerEl.parentElement;
        while (node && node !== document.body && node !== document.documentElement) {
            const closeCandidates = node.querySelectorAll('button, [role="button"], [id*="close" i], [class*="close" i]');
            for (const el of closeCandidates) {
                if (el === triggerEl) continue;
                const hasXIcon = Boolean(el.matches('.fa-xmark, .fa-times, .fa-close') || el.querySelector('.fa-xmark, .fa-times, .fa-close'));
                const txt = (el.textContent || '').trim();
                const meta = `${el.id || ''} ${el.getAttribute('aria-label') || ''} ${el.getAttribute('title') || ''}`.toLowerCase();
                if (hasXIcon || txt === '×' || txt === '✕' || meta.includes('close') || meta.includes('đóng')) {
                    el.click();
                    return;
                }
            }
            node = node.parentElement;
        }
    }

    window.vaIpaOpenFromNav = function (btnEl) {
        closeMobileMenuSheet(btnEl);
        if (typeof window.switchTab === 'function') {
            window.switchTab('ipa');
        }
    };

    function injectIpaNavButtons() {
        const candidates = Array.from(document.querySelectorAll('button, a')).filter(el => {
            if (el.closest('main')) return false;
            if (el.getAttribute('data-va-ipa-nav') === '1') return false;
            const txt = (el.textContent || '').trim();
            const oc = el.getAttribute('onclick') || '';
            return txt.includes('Từ điển 3K') || (oc.includes("switchTab('dictionary')") && !el.id.includes('nav-dictionary-btn'));
        });

        candidates.forEach(refBtn => {
            const parent = refBtn.parentElement;
            if (!parent || parent.querySelector('[data-va-ipa-nav="1"]')) return;

            const ipaBtn = refBtn.cloneNode(true);
            ipaBtn.removeAttribute('id');
            ipaBtn.setAttribute('data-va-ipa-nav', '1');
            ipaBtn.setAttribute('onclick', "vaIpaOpenFromNav(this)");
            ipaBtn.setAttribute('title', 'Chuẩn hóa Phát âm IPA (44 âm & Luyện tai)');
            ipaBtn.classList.remove('active', 'bg-indigo-50', 'bg-sky-50', 'text-indigo-700', 'text-indigo-700', 'text-sky-700');

            const iconEl = ipaBtn.querySelector('i');
            if (iconEl) {
                iconEl.className = 'fa-solid fa-microphone-lines text-indigo-500 w-5 text-center';
            }
            const spanEl = ipaBtn.querySelector('span');
            if (spanEl) {
                spanEl.textContent = 'Phát âm IPA';
            } else {
                ipaBtn.innerHTML = `<i class="fa-solid fa-microphone-lines text-indigo-500 mr-2"></i><span>Phát âm IPA</span>`;
            }

            refBtn.insertAdjacentElement('afterend', ipaBtn);
        });
    }

    function hookSwitchTabForIpa() {
        if (window.__vaIpaSwitchHooked) return;
        const origSwitchTab = window.switchTab;
        if (typeof origSwitchTab !== 'function') return;

        window.__vaIpaSwitchHooked = true;
        window.switchTab = function (tabName, ...args) {
            clearAltSpeakTimer();
            window.vaIpaCloseModal();
            const ipaView = ensureIpaViewElement();
            if (tabName === 'ipa') {
                document.querySelectorAll('main > section, main > div[id^="view-"]').forEach(el => {
                    if (el.id !== 'view-ipa') el.classList.add('hidden');
                });
                document.querySelectorAll('aside button, nav button').forEach(b => {
                    if (b.getAttribute('data-va-ipa-nav') !== '1') {
                        b.classList.remove('active', 'bg-sky-50', 'bg-indigo-50', 'text-sky-700', 'text-indigo-700');
                    }
                });
                if (ipaView) ipaView.classList.remove('hidden');
                updateIpaNavActiveState(true);
                renderIpaStudioPage();
                if (typeof window.closeMobileDrawer === 'function') window.closeMobileDrawer();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
            }

            if (ipaView) ipaView.classList.add('hidden');
            updateIpaNavActiveState(false);
            return origSwitchTab.call(this, tabName, ...args);
        };
    }

    window.onEnterIpaTab = renderIpaStudioPage;
    window.renderIpaStudioPage = renderIpaStudioPage;
    window.renderIpaStudio = function () {
        ipaState.practiced = loadIdSet(STORAGE_PRACTICED_KEY);
        ipaState.rewardedXp = loadIdSet(STORAGE_REWARDED_KEY);
        renderIpaStudioPage();
        if (ipaState.isModalOpen) renderIpaSoundModal();
    };
    window.addEventListener('va-progress-restored', window.renderIpaStudio);

    function initIpaStudio() {
        ensureIpaViewElement();
        hookSwitchTabForIpa();
        injectIpaNavButtons();
        setTimeout(() => {
            hookSwitchTabForIpa();
            injectIpaNavButtons();
        }, 450);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initIpaStudio);
    } else {
        initIpaStudio();
    }
})();