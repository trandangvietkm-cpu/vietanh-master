/**
 * MODULE 4 (HOÀN CHỈNH V3): TỪ VỰNG THÔNG MINH - IPA QUỐC TẾ, 6 MỐC THUỘC VĨNH VIỄN & CHỐNG LỖI DẤU NHÁY ĐƠN (js/vocab_module.js)
 * Tích hợp đầy đủ:
 *  1. Sửa triệt để lỗi nút Loa không đọc được câu có dấu nháy đơn (như "one's", "I'm", "don't") bằng hàm speakVocabById.
 *  2. Lộ trình 6 mốc Spaced Repetition: 3 ngày -> 7 ngày -> 14 ngày -> 30 ngày -> 90 ngày -> 🏆 Đã thuộc vĩnh viễn (+5 XP).
 *  3. Tự động lấy IPA chuẩn từ Từ điển Quốc tế (dictionaryapi.dev) + Mở rộng từ điển Offline + Cho phép sửa tay (✏️).
 *  4. Thêm ô chọn Trình độ (A1 -> C2), Icon gợi nhớ và Link ảnh minh họa trong cửa sổ Thêm/Sửa từ vựng.
 */

(function () {
    function vStoreGet(key, fallback = '') {
        if (window.VA_STORAGE) return window.VA_STORAGE.getRaw(key, fallback);
        try { const v = localStorage.getItem(key); return v === null ? fallback : v; } catch (e) { return fallback; }
    }
    function vStoreSet(key, val) {
        if (window.VA_STORAGE) { window.VA_STORAGE.setRaw(key, val); return; }
        try { localStorage.setItem(key, String(val)); } catch (e) {}
    }
    function vStoreGetJSON(key, fallback) {
        if (window.VA_STORAGE) return window.VA_STORAGE.getJSON(key, fallback);
        try { const r = localStorage.getItem(key); return r ? JSON.parse(r) : fallback; } catch (e) { return fallback; }
    }
    function vStoreSetJSON(key, val) {
        if (window.VA_STORAGE) { window.VA_STORAGE.setJSON(key, val); return; }
        try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
    }
    // 1. TỪ ĐIỂN IPA MỞ RỘNG CHO GIA ĐÌNH & ĐỜI SỐNG HÀNG NGÀY
    const EXTRA_IPA_DICT = {
        "mother": "ˈmʌðər", "mom": "mɑːm", "mum": "mʌm", "father": "ˈfɑːðər", "dad": "dæd",
        "parents": "ˈpɛrənts", "brother": "ˈbrʌðər", "sister": "ˈsɪstər", "son": "sʌn", "daughter": "ˈdɔːtər",
        "husband": "ˈhʌzbənd", "wife": "waɪf", "child": "tʃaɪld", "children": "ˈtʃɪldrən", "baby": "ˈbeɪbi",
        "friend": "frɛnd", "friends": "frɛndz", "love": "lʌv", "money": "ˈmʌni", "month": "mʌnθ",
        "monday": "ˈmʌndeɪ", "sunday": "ˈsʌndeɪ", "country": "ˈkʌntri", "another": "əˈnʌðər", "other": "ˈʌðər",
        "nothing": "ˈnʌθɪŋ", "something": "ˈsʌmθɪŋ", "everything": "ˈɛvriθɪŋ", "anything": "ˈɛniθɪŋ",
        "enough": "ɪˈnʌf", "tough": "tʌf", "rough": "rʌf", "laugh": "læf", "cough": "kɔːf",
        "blood": "blʌd", "flood": "flʌd", "young": "jʌŋ", "touch": "tʌtʃ", "double": "ˈdʌbəl",
        "trouble": "ˈtrʌbəl", "couple": "ˈkʌpəl", "cousin": "ˈkʌzən", "uncle": "ˈʌŋkəl", "aunt": "ænt",
        "world": "wɜːrld", "word": "wɜːrd", "work": "wɜːrk", "learn": "lɜːrn", "early": "ˈɜːrli",
        "heard": "hɜːrd", "heart": "hɑːrt", "wear": "wɛr", "bear": "bɛr", "pear": "pɛr",
        "tear": "tɪr", "fear": "fɪr", "dear": "dɪr", "hear": "hɪr", "clear": "klɪr",
        "break": "breɪk", "great": "ɡreɪt", "steak": "steɪk", "breakfast": "ˈbrɛkfəst",
        "healthy": "ˈhɛlθi", "weather": "ˈwɛðər", "heavy": "ˈhɛvi", "ready": "ˈrɛdi", "head": "hɛd",
        "bread": "brɛd", "dead": "dɛd", "lead": "liːd", "read": "riːd", "said": "sɛd",
        "woman": "ˈwʊmən", "women": "ˈwɪmɪn", "man": "mæn", "men": "mɛn", "person": "ˈpɜːrsən",
        "people": "ˈpiːpəl", "water": "ˈwɔːtər", "watch": "wɑːtʃ", "wash": "wɑːʃ", "want": "wɑːnt",
        "warm": "wɔːrm", "walk": "wɔːk", "talk": "tɔːk", "chalk": "tʃɔːk", "calm": "kɑːm",
        "half": "hæf", "calf": "kæf", "answer": "ˈænsər", "question": "ˈkwɛstʃən",
        "island": "ˈaɪlənd", "listen": "ˈlɪsən", "often": "ˈɔːfən", "castle": "ˈkæsəl",
        "debt": "dɛt", "doubt": "daʊt", "subtle": "ˈsʌtəl", "receipt": "rɪˈsiːt", "recipe": "ˈrɛsəpi",
        "schedule": "ˈskɛdʒuːl", "comfortable": "ˈkʌmfərtəbəl", "vegetable": "ˈvɛdʒtəbəl",
        "clothes": "kloʊðz", "wednesday": "ˈwɛnzdeɪ", "february": "ˈfɛbruɛri", "library": "ˈlaɪbrɛri",
        "obligation": "ˌɑːblɪˈɡeɪʃən"
    };

    if (typeof IPA_DICT !== 'undefined') {
        Object.assign(IPA_DICT, EXTRA_IPA_DICT);
    }

    // 2. TỪ ĐIỂN ANH - VIỆT CỐT LÕI (CORE MINI-DICTIONARY CHO GIAO TIẾP & TOÀN BỘ TỪ ĐƠN TRONG BÀI TẬP)
    const CORE_VI_DICT = {
        // Từ loại cơ bản, đại từ, liên từ, giới từ hay được chạm vào
        "i": "tôi, mình", "you": "bạn", "he": "anh ấy", "she": "cô ấy", "it": "nó, điều đó",
        "we": "chúng tôi, chúng ta", "they": "họ, chúng", "me": "tôi", "him": "anh ấy", "her": "cô ấy, của cô ấy",
        "us": "chúng tôi", "them": "họ", "my": "của tôi", "your": "của bạn", "his": "của anh ấy",
        "our": "của chúng ta", "their": "của họ", "this": "này, điều này", "that": "đó, rằng",
        "these": "những cái này", "those": "những cái đó", "who": "ai, người mà", "what": "cái gì, điều gì",
        "where": "ở đâu", "when": "khi nào, khi mà", "why": "tại sao", "how": "như thế nào, bao nhiêu",
        "which": "cái nào, điều mà", "with": "với, cùng với", "without": "mà không có", "for": "cho, vì, trong khoảng",
        "from": "từ", "to": "đến, để", "in": "trong, ở", "on": "trên, vào (ngày)", "at": "tại, lúc",
        "by": "bằng, bởi, trước lúc", "about": "về, khoảng", "as": "như là, khi, vì", "into": "vào trong",
        "like": "thích, giống như", "through": "xuyên qua, thông qua", "after": "sau khi", "over": "hơn, qua",
        "between": "ở giữa", "out": "ngoài, ra ngoài", "against": "chống lại", "during": "trong suốt",
        "before": "trước khi", "under": "dưới", "around": "xung quanh, khoảng", "among": "trong số",
        "and": "và", "but": "nhưng", "or": "hoặc", "so": "vì vậy, quá", "because": "bởi vì",
        "although": "mặc dù", "though": "mặc dù", "while": "trong khi", "if": "nếu", "unless": "trừ khi",
        "until": "cho đến khi", "since": "kể từ khi, bởi vì", "whether": "liệu rằng",
        "not": "không", "only": "chỉ, duy nhất", "also": "cũng, còn", "even": "thậm chí, ngay cả",
        "still": "vẫn", "already": "đã... rồi", "yet": "chưa, vậy mà", "just": "vừa mới, chỉ",
        "very": "rất", "really": "thực sự", "quite": "khá là", "pretty": "xinh đẹp / khá là",
        "super": "cực kỳ, siêu", "too": "quá, cũng", "enough": "đủ", "almost": "hầu như, gần như",
        "always": "luôn luôn", "usually": "thường xuyên", "often": "thường", "sometimes": "thỉnh thoảng",
        "rarely": "hiếm khi", "never": "không bao giờ", "ever": "từng, bao giờ", "again": "lại lần nữa",
        "together": "cùng nhau", "alone": "một mình", "away": "xa, đi xa", "back": "quay lại, phía sau",
        "here": "ở đây", "there": "ở đó", "now": "bây giờ", "today": "hôm nay", "tomorrow": "ngày mai",
        "yesterday": "hôm qua", "soon": "sớm thôi", "later": "sau đó, để sau", "tonight": "tối nay",

        // Tính từ thông dụng trong các bài tập (A1 -> C2)
        "good": "tốt, giỏi", "great": "tuyệt vời, rất lớn", "excellent": "xuất sắc, tuyệt vời",
        "wonderful": "tuyệt vời", "amazing": "đáng kinh ngạc, tuyệt vời", "awesome": "tuyệt đỉnh",
        "beautiful": "xinh đẹp, đẹp", "handsome": "đẹp trai", "cute": "dễ thương", "lovely": "đáng yêu",
        "smart": "thông minh, sắc sảo", "intelligent": "thông minh, trí tuệ", "clever": "khéo léo, lanh lợi",
        "kind": "tốt bụng, tử tế", "nice": "tốt, dễ mến", "friendly": "thân thiện", "polite": "lịch sự",
        "generous": "hào phóng, rộng lượng", "honest": "trung thực, thật thà", "patient": "kiên nhẫn / bệnh nhân",
        "calm": "bình tĩnh, êm đềm", "careful": "cẩn thận", "careless": "bất cẩn", "helpful": "hay giúp đỡ, hữu ích",
        "useful": "hữu ích, có ích", "important": "quan trọng", "necessary": "cần thiết", "essential": "thiết yếu",
        "special": "đặc biệt", "specific": "cụ thể", "clear": "rõ ràng, trong trẻo", "obvious": "hiển nhiên",
        "easy": "dễ dàng", "simple": "đơn giản", "hard": "khó khăn, chăm chỉ", "difficult": "khó khăn",
        "complex": "phức tạp", "complicated": "phức tạp, rắc rối", "challenging": "đầy thử thách",
        "busy": "bận rộn", "free": "rảnh rỗi, miễn phí, tự do", "available": "có sẵn, đang rảnh",
        "ready": "sẵn sàng", "late": "muộn, trễ", "early": "sớm", "fast": "nhanh", "quick": "nhanh chóng",
        "slow": "chậm", "new": "mới", "old": "cũ, già", "young": "trẻ", "modern": "hiện đại",
        "big": "to, lớn", "large": "rộng lớn", "huge": "khổng lồ", "small": "nhỏ", "tiny": "bé xíu",
        "long": "dài, lâu", "short": "ngắn, thấp", "high": "cao", "low": "thấp", "deep": "sâu",
        "hot": "nóng, cay", "warm": "ấm áp", "cool": "mát mẻ, ngầu", "cold": "lạnh", "stuffy": "ngột ngạt, bí bách",
        "fresh": "tươi mới, trong lành", "clean": "sạch sẽ", "dirty": "bẩn", "neat": "gọn gàng",
        "delicious": "ngon miệng", "tasty": "ngon, đậm đà", "hungry": "đói bụng", "thirsty": "khát nước",
        "full": "đầy, no", "empty": "trống rỗng", "tired": "mệt mỏi", "exhausted": "kiệt sức",
        "sleepy": "buồn ngủ", "sick": "ốm, mệt", "ill": "bị bệnh", "healthy": "khỏe mạnh, lành mạnh",
        "strong": "mạnh mẽ, khỏe", "weak": "yếu ớt", "safe": "an toàn", "dangerous": "nguy hiểm",
        "happy": "vui vẻ, hạnh phúc", "glad": "vui mừng", "excited": "hào hứng, phấn khích",
        "proud": "tự hào", "confident": "tự tin", "comfortable": "thoải mái, dễ chịu", "relaxed": "thư giãn",
        "sad": "buồn bã", "upset": "buồn bực, khó chịu", "worried": "lo lắng", "anxious": "bồn chồn, lo âu",
        "nervous": "hồi hộp, căng thẳng", "stressed": "căng thẳng", "angry": "tức giận", "mad": "giận dữ",
        "bored": "chán nản", "boring": "nhàm chán", "interesting": "thú vị", "interested": "quan tâm, thích thú",
        "surprised": "ngạc nhiên", "shocked": "bàng hoàng, sốc", "confused": "bối rối, khó hiểu",
        "afraid": "sợ hãi", "scared": "hoảng sợ", "lonely": "cô đơn", "sorry": "xin lỗi, lấy làm tiếc",
        "expensive": "đắt đỏ", "cheap": "rẻ", "affordable": "giá cả phải chăng", "reasonable": "hợp lý",
        "rich": "giàu có", "poor": "nghèo, tội nghiệp", "successful": "thành công", "famous": "nổi tiếng",
        "popular": "phổ biến, được yêu thích", "common": "phổ biến, chung", "normal": "bình thường",
        "regular": "thường xuyên, đều đặn", "correct": "chính xác, đúng", "right": "đúng, bên phải, quyền",
        "wrong": "sai", "true": "đúng sự thật", "false": "sai sự thật", "real": "thực tế, thật",
        "possible": "có thể xảy ra", "impossible": "bất khả thi", "likely": "có khả năng cao",
        "sure": "chắc chắn", "certain": "chắc chắn, nhất định", "fluent": "trôi chảy, lưu loát",
        "native": "bản xứ", "foreign": "nước ngoài", "local": "địa phương", "international": "quốc tế",

        // Động từ thông dụng (cả nguyên thể, thêm -s/-ed/-ing)
        "be": "thì, là, ở", "am": "là, đang", "is": "là, đang", "are": "là, đang", "was": "đã là, đã ở", "were": "đã là, đã ở", "been": "đã từng",
        "have": "có, ăn/uống", "has": "có", "had": "đã có", "having": "đang có",
        "do": "làm, thực hiện", "does": "làm", "did": "đã làm", "done": "đã làm xong", "doing": "đang làm",
        "make": "làm, tạo ra, khiến", "makes": "làm, tạo ra", "made": "đã làm, đã tạo ra", "making": "đang tạo ra",
        "take": "lấy, mang, mất (thời gian)", "takes": "lấy, mất (thời gian)", "took": "đã lấy, đã mất", "taken": "đã lấy",
        "get": "nhận được, trở nên, đến", "gets": "nhận được, trở nên", "got": "đã nhận, đã có", "getting": "đang trở nên",
        "go": "đi", "goes": "đi", "went": "đã đi", "gone": "đã đi", "going": "đang đi, sắp",
        "come": "đến", "comes": "đến", "came": "đã đến", "coming": "đang đến",
        "know": "biết", "knows": "biết", "knew": "đã biết", "known": "được biết đến",
        "think": "nghĩ, suy nghĩ", "thinks": "nghĩ", "thought": "đã nghĩ, suy nghĩ",
        "see": "nhìn thấy, hiểu, gặp", "sees": "nhìn thấy", "saw": "đã thấy", "seen": "đã nhìn thấy",
        "look": "nhìn, trông có vẻ", "looks": "trông có vẻ", "looked": "đã nhìn", "looking": "đang tìm/nhìn",
        "watch": "xem, theo dõi", "watched": "đã xem", "watching": "đang xem",
        "want": "muốn", "wants": "muốn", "wanted": "đã muốn", "need": "cần", "needs": "cần", "needed": "đã cần",
        "use": "sử dụng, dùng", "uses": "sử dụng", "used": "đã dùng, quen với", "using": "đang sử dụng",
        "find": "tìm thấy, cảm thấy", "finds": "tìm thấy", "found": "đã tìm thấy",
        "give": "đưa, cho, tặng", "gives": "cho, mang lại", "gave": "đã đưa", "given": "đã cho",
        "tell": "nói, kể cho", "tells": "kể, nói", "told": "đã bảo, đã kể",
        "say": "nói rằng", "says": "nói", "said": "đã nói", "speak": "nói, phát biểu", "spoke": "đã nói", "spoken": "được nói",
        "talk": "trò chuyện, nói chuyện", "talked": "đã nói chuyện", "talking": "đang nói chuyện",
        "ask": "hỏi, yêu cầu, nhờ", "asked": "đã hỏi", "answer": "trả lời / câu trả lời", "answered": "đã trả lời",
        "work": "làm việc / công việc", "works": "làm việc, hiệu quả", "worked": "đã làm việc", "working": "đang làm việc",
        "try": "cố gắng, thử", "tries": "cố gắng", "tried": "đã cố gắng, đã thử", "trying": "đang cố gắng",
        "call": "gọi điện, gọi là", "called": "đã gọi", "feel": "cảm thấy", "feels": "cảm thấy", "felt": "đã cảm thấy",
        "become": "trở nên, trở thành", "becomes": "trở nên", "became": "đã trở thành",
        "leave": "rời đi, để lại", "left": "đã rời đi, bên trái", "put": "đặt, để",
        "mean": "có nghĩa là, có ý", "means": "có nghĩa là", "meant": "đã có ý",
        "keep": "giữ, tiếp tục", "keeps": "giữ", "kept": "đã giữ",
        "let": "để cho, hãy", "begin": "bắt đầu", "began": "đã bắt đầu", "start": "bắt đầu, khởi đầu", "started": "đã bắt đầu",
        "stop": "dừng lại, ngừng", "stopped": "đã dừng", "finish": "hoàn thành, kết thúc", "finished": "đã hoàn thành",
        "help": "giúp đỡ", "helps": "giúp đỡ", "helped": "đã giúp",
        "show": "cho thấy, chỉ dẫn", "showed": "đã chỉ ra", "hear": "nghe thấy", "heard": "đã nghe",
        "play": "chơi, đóng vai", "run": "chạy, vận hành", "move": "di chuyển, chuyển nhà",
        "live": "sống, sinh sống", "lived": "đã sống", "believe": "tin tưởng", "hold": "cầm, nắm, tổ chức",
        "bring": "mang đến", "brought": "đã mang đến", "happen": "xảy ra", "happened": "đã xảy ra",
        "write": "viết", "wrote": "đã viết", "written": "đã viết", "read": "đọc", "reading": "đang đọc",
        "learn": "học, tìm hiểu", "learned": "đã học", "learning": "đang học", "study": "học tập, nghiên cứu",
        "change": "thay đổi", "changed": "đã thay đổi", "understand": "hiểu", "understood": "đã hiểu",
        "remember": "nhớ, ghi nhớ", "forget": "quên", "forgot": "đã quên", "forgotten": "đã quên",
        "buy": "mua", "bought": "đã mua", "pay": "trả tiền, thanh toán", "paid": "đã trả tiền",
        "cost": "tốn, trị giá / chi phí", "costs": "chi phí, tốn", "save": "tiết kiệm, lưu lại, cứu", "saves": "giúp tiết kiệm", "saved": "đã tiết kiệm",
        "spend": "dành (thời gian), tiêu (tiền)", "spent": "đã dành, đã tiêu",
        "reduce": "giảm bớt, cắt giảm", "reduces": "làm giảm", "reduced": "đã giảm",
        "cut": "cắt, cắt giảm", "cuts": "cắt giảm", "improve": "cải thiện, nâng cao", "improves": "cải thiện",
        "eat": "ăn", "ate": "đã ăn", "dine": "dùng bữa, ăn tối", "drink": "uống / đồ uống", "drank": "đã uống",
        "sleep": "ngủ", "slept": "đã ngủ", "wake": "thức dậy", "woke": "đã thức dậy",
        "meet": "gặp gỡ, đáp ứng", "met": "đã gặp", "wait": "chờ đợi", "waited": "đã đợi",
        "hope": "hy vọng", "wish": "ước, chúc", "wished": "đã ước", "regret": "hối tiếc, ân hận",
        "apologize": "xin lỗi", "explain": "giải thích", "explained": "đã giải thích",
        "decide": "quyết định", "decided": "đã quyết định", "choose": "chọn, lựa chọn", "chose": "đã chọn",
        "accept": "chấp nhận", "refuse": "từ chối", "agree": "đồng ý", "disagree": "không đồng ý",
        "prefer": "thích... hơn", "enjoy": "tận hưởng, yêu thích", "love": "yêu, rất thích", "hate": "ghét",
        "mind": "phiền, bận tâm / tâm trí", "care": "quan tâm, chăm sóc", "worry": "lo lắng",
        "matter": "vấn đề, quan trọng", "practice": "luyện tập, thực hành", "practicing": "đang luyện tập",
        "prepare": "chuẩn bị", "check": "kiểm tra", "fix": "sửa chữa", "solve": "giải quyết",
        "send": "gửi", "sent": "đã gửi", "receive": "nhận được", "arrive": "đến nơi", "arrived": "đã đến nơi",
        "travel": "đi du lịch, di chuyển", "visit": "thăm, ghé thăm", "stay": "ở lại, duy trì", "stayed": "đã ở lại",

        // Danh từ phổ biến trong công việc & đời sống
        "time": "thời gian, lần", "day": "ngày", "days": "những ngày", "week": "tuần", "month": "tháng", "year": "năm", "years": "những năm",
        "morning": "buổi sáng", "afternoon": "buổi chiều", "evening": "buổi tối", "night": "ban đêm, tối",
        "hour": "giờ, tiếng đồng hồ", "hours": "nhiều giờ", "minute": "phút", "minutes": "nhiều phút",
        "moment": "khoảnh khắc, lát", "schedule": "lịch trình, thời gian biểu", "plan": "kế hoạch / lên kế hoạch",
        "deadline": "hạn chót", "appointment": "cuộc hẹn", "meeting": "cuộc họp, buổi gặp",
        "family": "gia đình", "parents": "bố mẹ", "mother": "mẹ, người mẹ", "mom": "mẹ", "father": "bố, cha", "dad": "bố",
        "son": "con trai", "daughter": "con gái", "brother": "anh/em trai", "sister": "chị/em gái",
        "husband": "chồng", "wife": "vợ", "child": "đứa trẻ, con", "children": "trẻ em, con cái",
        "friend": "người bạn", "friends": "bạn bè", "colleague": "đồng nghiệp", "colleagues": "các đồng nghiệp",
        "boss": "sếp, cấp trên", "manager": "người quản lý", "customer": "khách hàng", "client": "khách hàng, đối tác",
        "people": "mọi người, người ta", "person": "người, cá nhân", "everyone": "mọi người", "someone": "ai đó",
        "anyone": "bất kỳ ai", "no": "không", "nobody": "không ai", "nothing": "không có gì", "something": "điều gì đó",
        "everything": "mọi thứ", "anything": "bất cứ điều gì",
        "home": "nhà, tổ ấm", "house": "ngôi nhà", "room": "căn phòng", "office": "văn phòng",
        "company": "công ty", "business": "công việc kinh doanh", "job": "công việc, nghề nghiệp",
        "career": "sự nghiệp", "project": "dự án", "task": "nhiệm vụ, công việc", "report": "báo cáo",
        "email": "thư điện tử", "message": "tin nhắn", "phone": "điện thoại", "call": "cuộc gọi",
        "computer": "máy tính", "laptop": "máy tính xách tay", "software": "phần mềm", "app": "ứng dụng",
        "application": "ứng dụng, đơn đăng ký", "system": "hệ thống", "data": "dữ liệu", "information": "thông tin",
        "problem": "vấn đề, rắc rối", "issue": "vấn đề", "bug": "lỗi phần mềm", "mistake": "lỗi, sai lầm",
        "error": "lỗi", "solution": "giải pháp", "idea": "ý tưởng", "advice": "lời khuyên",
        "opinion": "ý kiến, quan điểm", "reason": "lý do", "result": "kết quả", "experience": "kinh nghiệm, trải nghiệm",
        "skill": "kỹ năng", "skills": "các kỹ năng", "knowledge": "kiến thức", "education": "giáo dục",
        "language": "ngôn ngữ", "english": "tiếng Anh", "word": "từ vựng, lời nói", "words": "những từ ngữ",
        "sentence": "câu văn", "grammar": "ngữ pháp", "pronunciation": "cách phát âm", "accent": "giọng điệu",
        "book": "cuốn sách", "books": "những cuốn sách", "story": "câu chuyện", "movie": "bộ phim", "music": "âm nhạc",
        "food": "đồ ăn, thực phẩm", "meal": "bữa ăn", "breakfast": "bữa sáng", "lunch": "bữa trưa", "dinner": "bữa tối",
        "coffee": "cà phê", "tea": "trà", "water": "nước", "restaurant": "nhà hàng", "service": "dịch vụ, phục vụ",
        "attitude": "thái độ", "quality": "chất lượng", "price": "giá cả", "money": "tiền bạc", "budget": "ngân sách",
        "salary": "tiền lương", "income": "thu nhập", "market": "thị trường, chợ", "shop": "cửa hàng", "store": "cửa hàng",
        "city": "thành phố", "country": "đất nước, vùng quê", "world": "thế giới", "street": "đường phố", "road": "con đường",
        "traffic": "giao thông", "car": "xe hơi", "bus": "xe buýt", "train": "tàu hỏa", "subway": "tàu điện ngầm",
        "airport": "sân bay", "flight": "chuyến bay", "hotel": "khách sạn", "trip": "chuyến đi", "vacation": "kỳ nghỉ",
        "weather": "thời tiết", "rain": "cơn mưa / mưa", "sun": "mặt trời, nắng", "wind": "gió", "air": "không khí",
        "health": "sức khỏe", "body": "cơ thể", "heart": "trái tim", "life": "cuộc sống, cuộc đời",
        "way": "cách thức, con đường", "place": "nơi chốn, địa điểm", "part": "phần", "case": "trường hợp",
        "point": "điểm, ý chính", "fact": "sự thật, thực tế", "truth": "sự thật", "habit": "thói quen",
        "opportunity": "cơ hội", "chance": "cơ hội, khả năng", "choice": "sự lựa chọn", "decision": "quyết định",
        "effort": "nỗ lực, sự cố gắng", "success": "sự thành công", "goal": "mục tiêu", "dream": "ước mơ",
        "obligation": "nghĩa vụ, bổn phận", "responsibility": "trách nhiệm", "duty": "bổn phận, nhiệm vụ",
        "permission": "sự cho phép", "rule": "quy tắc", "law": "luật pháp", "peace": "sự bình yên, hòa bình"
    };

    // Bộ nhớ đệm tự học (Self-Learning Cache) lưu các từ đã tra API hoặc người dùng đã từng lưu
    function getLearnedViMeaningCache() {
        return vStoreGetJSON('va_vi_meaning_cache', {}) || {};
    }

    function saveLearnedViMeaningCache(word, viMeaning) {
        if (!word || !viMeaning) return;
        const cleanW = word.trim().toLowerCase();
        const cleanVi = viMeaning.trim();
        if (!cleanW || !cleanVi) return;
        const cache = getLearnedViMeaningCache();
        cache[cleanW] = cleanVi;
        vStoreSetJSON('va_vi_meaning_cache', cache);
    }

    // Chuẩn hóa từ gốc (Stemming cơ bản) nếu từ có hậu tố -s/-es/-ed/-ing/-ly
    function getBaseWordCandidates(lowerWord) {
        const candidates = [lowerWord];
        if (lowerWord.includes("'")) {
            const prefix = lowerWord.split("'")[0];
            if (prefix) candidates.push(prefix);
        }
        if (lowerWord.endsWith("ies") && lowerWord.length > 4) candidates.push(lowerWord.slice(0, -3) + "y");
        if (lowerWord.endsWith("es") && lowerWord.length > 3) candidates.push(lowerWord.slice(0, -2));
        if (lowerWord.endsWith("s") && lowerWord.length > 3) candidates.push(lowerWord.slice(0, -1));
        if (lowerWord.endsWith("ied") && lowerWord.length > 4) candidates.push(lowerWord.slice(0, -3) + "y");
        if (lowerWord.endsWith("ed") && lowerWord.length > 3) {
            candidates.push(lowerWord.slice(0, -2));
            candidates.push(lowerWord.slice(0, -1));
        }
        if (lowerWord.endsWith("ing") && lowerWord.length > 4) {
            candidates.push(lowerWord.slice(0, -3));
            candidates.push(lowerWord.slice(0, -3) + "e");
        }
        if (lowerWord.endsWith("ly") && lowerWord.length > 4) candidates.push(lowerWord.slice(0, -2));
        return candidates;
    }

    // Tra cứu đầy đủ (IPA, nghĩa, trình độ, ví dụ) trong kho lõi 3.299 từ (data/dictionary_core.js)
    function lookupCoreDictionary(wordOrPhrase) {
        if (typeof window.VA_DICTIONARY_CORE !== 'object' || !window.VA_DICTIONARY_CORE) return null;
        const cleanW = (wordOrPhrase || '').trim().toLowerCase().replace(/^[^a-zA-Z0-9'\-]+|[^a-zA-Z0-9'\-]+$/g, '');
        if (!cleanW) return null;

        if (window.VA_DICTIONARY_CORE[cleanW]) return window.VA_DICTIONARY_CORE[cleanW];

        // Ưu tiên phân giải qua VA_LEMMA_RESOLVER (xử lý chuẩn meant -> mean, children -> child, ngoại lệ clothes/glasses...)
        if (window.VA_LEMMA_RESOLVER && typeof window.VA_LEMMA_RESOLVER.resolve === 'function') {
            const resolved = window.VA_LEMMA_RESOLVER.resolve(cleanW);
            if (resolved && resolved.lemmaDictEntry) return resolved.lemmaDictEntry;
            if (resolved && resolved.dictEntry) return resolved.dictEntry;
        }

        const candidates = getBaseWordCandidates(cleanW);
        for (const cand of candidates) {
            if (window.VA_DICTIONARY_CORE[cand]) return window.VA_DICTIONARY_CORE[cand];
        }
        return null;
    }

    // Tra cứu tức thì trong Cache -> Hints -> Kho 3.299 từ -> Từ điển Cốt lõi
    function lookupOfflineVietnameseMeaning(wordOrPhrase) {
        const cleanW = (wordOrPhrase || '').trim().toLowerCase().replace(/^[^a-zA-Z0-9']+|[^a-zA-Z0-9']+$/g, '');
        if (!cleanW) return '';

        // 1. Kiểm tra Cache tự học
        const cache = getLearnedViMeaningCache();
        if (cache[cleanW]) return cache[cleanW];

        // 2. Khớp chính xác 100% với Hints của câu đang học
        const currentQ = (typeof getActiveQuestionObject === 'function') ? getActiveQuestionObject() : null;
        if (currentQ && Array.isArray(currentQ.hints)) {
            const exact = currentQ.hints.find(h => (h.en || '').trim().toLowerCase() === cleanW);
            if (exact && exact.vi) return exact.vi;
        }

        // 3. Tra trong Kho Từ điển Lõi 3.299 từ (window.VA_DICTIONARY_CORE)
        const coreEntry = lookupCoreDictionary(cleanW);
        if (coreEntry && coreEntry.vi) return coreEntry.vi;

        // 4. Dự phòng: Tra trong CORE_VI_DICT
        const candidates = getBaseWordCandidates(cleanW);
        for (const cand of candidates) {
            if (CORE_VI_DICT[cand]) return CORE_VI_DICT[cand];
        }

        return '';
    }

    // Tự động gọi API Dịch thuật Anh - Việt (ghép đủ mảnh câu + chặn dịch cụt + chống rác cache)
    async function fetchVietnameseMeaningAPI(text, shouldCache = true) {
        const clean = (text || '').trim();
        if (!clean || clean.length < 2 || clean.length > 200) return null;
        if (hasVietnameseDiacritics(clean)) return null;

        const offline = lookupOfflineVietnameseMeaning(clean);
        if (offline) return offline;

        const isSingleWord = !/\s/.test(clean);
        const enWordCount = clean.split(/\s+/).filter(Boolean).length;

        const isValidTranslation = (viText) => {
            const t = String(viText || '').trim();
            if (!t || t.toLowerCase() === clean.toLowerCase()) return false;
            const viWordCount = t.split(/\s+/).filter(Boolean).length;
            // Chặn lỗi dịch cụt: câu tiếng Anh >= 3 từ thì bản dịch tiếng Việt không thể chỉ có 1 từ (như "nó")
            if (enWordCount >= 3 && viWordCount < 2) return false;
            return true;
        };

        // Ưu tiên 1: Google Translate endpoint
        try {
            const dtParam = isSingleWord ? 'dt=t&dt=bd' : 'dt=t';
            const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=vi&${dtParam}&q=${encodeURIComponent(clean)}`;
            const res = await fetch(url);
            if (res.ok) {
                const data = await res.json();
                // Chỉ lấy danh sách nghĩa từ điển (dt=bd) khi dịch ĐÚNG 1 TỪ ĐƠN
                if (isSingleWord && data && Array.isArray(data[1]) && data[1][0] && Array.isArray(data[1][0][1])) {
                    const topTerms = data[1][0][1].slice(0, 2).map(t => String(t || '').trim()).filter(Boolean);
                    const resultVi = topTerms.join(', ');
                    if (isValidTranslation(resultVi)) {
                        if (shouldCache) saveLearnedViMeaningCache(clean, resultVi);
                        return resultVi;
                    }
                }
                // Ghép TOÀN BỘ các mảnh trong data[0] thay vì chỉ lấy data[0][0][0]
                if (data && Array.isArray(data[0])) {
                    const mainTrans = data[0]
                        .map(seg => (Array.isArray(seg) && seg[0]) ? String(seg[0]) : '')
                        .join('')
                        .trim();
                    if (isValidTranslation(mainTrans)) {
                        if (shouldCache) saveLearnedViMeaningCache(clean, mainTrans);
                        return mainTrans;
                    }
                }
            }
        } catch (e) {}

        // Ưu tiên 2 (Dự phòng): MyMemory Translated API
        try {
            const res2 = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(clean)}&langpair=en|vi`);
            if (res2.ok) {
                const data2 = await res2.json();
                const translated = data2?.responseData?.translatedText;
                if (translated) {
                    const cleanTrans = translated.replace(/^[.,;:\s]+|[.,;:\s]+$/g, '').trim();
                    if (isValidTranslation(cleanTrans)) {
                        if (shouldCache) saveLearnedViMeaningCache(clean, cleanTrans);
                        return cleanTrans;
                    }
                }
            }
        } catch (e) {}

        return null;
    }

    function suggestVisualEmoji(enText, viText) {
        const combined = `${enText || ''} ${viText || ''}`.toLowerCase();
        if (/mother|mom|mẹ/.test(combined)) return "👩‍👧";
        if (/father|dad|bố|ba/.test(combined)) return "👨‍👧";
        if (/family|parents|gia đình/.test(combined)) return "👨‍👩‍👧‍👦";
        if (/time|minute|hour|morning|schedule|thời gian|phút|giờ|sáng|lịch/.test(combined)) return "⏳";
        if (/cost|money|price|expensive|buy|chi phí|tiền|đắt|mua/.test(combined)) return "💰";
        if (/work|office|meeting|project|report|công việc|họp|dự án|báo cáo/.test(combined)) return "💼";
        if (/coffee|food|dinner|breakfast|drink|eat|cà phê|ăn|uống|nhà hàng/.test(combined)) return "☕";
        if (/travel|airport|flight|train|bus|subway|du lịch|sân bay|tàu|xe/.test(combined)) return "✈️";
        if (/weather|rain|cold|stuffy|mưa|lạnh|thời tiết/.test(combined)) return "🌦️";
        if (/health|exercise|stress|relax|sức khỏe|tập|nghỉ ngơi/.test(combined)) return "🌿";
        if (/book|read|study|learn|english|language|sách|đọc|học|tiếng anh/.test(combined)) return "📘";
        if (/computer|software|app|bug|code|máy tính|phần mềm|lỗi/.test(combined)) return "💻";
        return "💡";
    }

    function getVocabSrsBox(item) {
        if (!item) return 1;
        if (window.SrsVocabEngine && typeof window.SrsVocabEngine.getVocabBox === 'function') {
            return window.SrsVocabEngine.getVocabBox(item);
        }
        if (item.foreverMastered) return 4;
        const stage = Number(item.reviewStage) || 0;
        if (stage <= 0) return 1;
        if (stage === 1) return 2;
        if (stage === 2) return 3;
        return 4;
    }

    function isVocabDueForReview(item) {
        if (!item || item.foreverMastered) return false;
        if (window.SrsVocabEngine && typeof window.SrsVocabEngine.isDueForReview === 'function') {
            return window.SrsVocabEngine.isDueForReview(item);
        }
        const box = getVocabSrsBox(item);
        if (box === 1) return true;
        if (!item.nextReviewDue) return true;
        return new Date(item.nextReviewDue).getTime() <= Date.now();
    }

    function getDaysUntilReview(item) {
        if (!item || !item.nextReviewDue) return 0;
        const diffMs = new Date(item.nextReviewDue).getTime() - Date.now();
        return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
    }

    function getVocabBank() {
        try {
            const raw = window.VA_STORAGE?.vocab
                ? window.VA_STORAGE.vocab.getAll()
                : (vStoreGetJSON('va_vocab_bank', []) || []);
            let modified = false;
            raw.forEach(item => {
                const cleanKey = (item.en || '').trim().toLowerCase();
                if (EXTRA_IPA_DICT[cleanKey] && item.ipa !== `/${EXTRA_IPA_DICT[cleanKey]}/`) {
                    item.ipa = `/${EXTRA_IPA_DICT[cleanKey]}/`;
                    modified = true;
                }
                if (!item.emoji) {
                    item.emoji = suggestVisualEmoji(item.en, item.vi);
                    modified = true;
                }
                const shouldMastered = getVocabSrsBox(item) >= 4;
                if (Boolean(item.mastered) !== shouldMastered) {
                    item.mastered = shouldMastered;
                    modified = true;
                }
            });
            if (modified) {
                if (window.VA_STORAGE?.vocab) window.VA_STORAGE.vocab.saveAll(raw);
                else vStoreSetJSON('va_vocab_bank', raw);
            }
            return raw;
        } catch (e) {
            return [];
        }
    }

    function saveVocabBank(list) {
        if (window.VA_STORAGE?.vocab) window.VA_STORAGE.vocab.saveAll(list);
        else vStoreSetJSON('va_vocab_bank', list);
        updateCombinedNotebookBadge();
    }

   function getPhraseIPA(phrase) {
        if (!phrase) return "";
        const clean = phrase.replace(/^["']|["']$/g, '').trim();
        const lower = clean.toLowerCase();

        // Ưu tiên 1: Kho Từ điển Lõi 3.299 từ
        const coreEntry = lookupCoreDictionary(lower);
        if (coreEntry && coreEntry.ipa) return coreEntry.ipa;

        // Ưu tiên 2: Từ điển IPA mở rộng
        if (EXTRA_IPA_DICT[lower]) return `/${EXTRA_IPA_DICT[lower]}/`;

        // Ưu tiên 3: Tự ghép IPA theo câu
        if (typeof sentenceToIPA === 'function') {
            return sentenceToIPA(clean);
        }
        return `/${lower}/`;
    }

    async function fetchAccurateIPAFromDictionaryAPI(text) {
        if (!text) return null;
        const words = text.trim().replace(/[.,?!;:"']/g, '').split(/\s+/).filter(Boolean);
        if (words.length === 0 || words.length > 4) return null;

        try {
            const ipaParts = await Promise.all(words.map(async (w) => {
                const lower = w.toLowerCase();
                if (EXTRA_IPA_DICT[lower]) return EXTRA_IPA_DICT[lower];
                if (typeof IPA_DICT !== 'undefined' && IPA_DICT[lower]) return IPA_DICT[lower];

                const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(lower)}`);
                if (!res.ok) return null;
                const data = await res.json();
                const entry = data && data[0];
                if (!entry) return null;
                let phonetic = entry.phonetic || (entry.phonetics && entry.phonetics.find(p => p.text)?.text);
                if (phonetic) {
                    return phonetic.replace(/^\/|\/$/g, '').trim();
                }
                return null;
            }));

            if (ipaParts.every(Boolean)) {
                return `/${ipaParts.join(' ')}/`;
            }
        } catch (e) {
            // Đang offline thì dùng bộ từ điển nội bộ
        }
        return null;
    }

    async function autoRefineSavedVocabIPA(vocabId, enText) {
        const apiIpa = await fetchAccurateIPAFromDictionaryAPI(enText);
        if (!apiIpa) return;
        const list = getVocabBank();
        const target = list.find(item => item.id === vocabId);
        if (target && target.ipa !== apiIpa) {
            target.ipa = apiIpa;
            saveVocabBank(list);
            const vocabSection = document.getElementById('notebook-vocab-section');
            if (vocabSection && !vocabSection.classList.contains('hidden')) {
                renderVocabSection();
            }
        }
    }
    function updateCombinedNotebookBadge() {
        const badgeEl = document.getElementById('notebook-badge');
        const sentenceCount = (typeof state !== 'undefined' && Array.isArray(state.notebook)) ? state.notebook.length : 0;
        const vocabList = getVocabBank();
        const vocabCount = vocabList.length;
        if (badgeEl) badgeEl.innerText = sentenceCount + vocabCount;

        const sentTabCount = document.getElementById('nb-tab-sent-count');
        const vocabTabCount = document.getElementById('nb-tab-vocab-count');
        if (sentTabCount) sentTabCount.innerText = sentenceCount;
        if (vocabTabCount) vocabTabCount.innerText = vocabCount;

        const heroVocab = document.getElementById('nb-hero-vocab-count');
        const heroSent = document.getElementById('nb-hero-sent-count');
        if (heroVocab) heroVocab.innerText = vocabCount;
        if (heroSent) heroSent.innerText = sentenceCount;

        const srsPill = document.getElementById('nb-hero-srs-due-pill');
        if (srsPill && window.SrsVocabEngine && typeof window.SrsVocabEngine.getBoxStats === 'function') {
            const stats = window.SrsVocabEngine.getBoxStats(vocabList);
            srsPill.innerText = stats.dueTotal;
            srsPill.classList.toggle('hidden', stats.dueTotal === 0);
        }
    }
    
    function escapeVocabRegex(str) {
        return String(str || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    function containsTargetPhrase(sentence, phrase) {
        if (!sentence || !phrase) return false;
        const normSent = String(sentence).toLowerCase();
        const words = String(phrase)
            .toLowerCase()
            .trim()
            .split(/\s+/)
            .filter(Boolean);
        if (words.length === 0) return false;

        // 1. Ưu tiên khớp nguyên cụm theo đúng ranh giới từ
        const exactPattern = words.map(escapeVocabRegex).join('\\s+');
        if (new RegExp(`\\b${exactPattern}\\b`, 'i').test(normSent)) {
            return true;
        }

        // 2. Chấp nhận dạng chia đuôi cơ bản (s/es/ed/ing/ies/ied) nhưng vẫn chặn bắt nhầm từ con
        return words.every(w => {
            if (w.length <= 3) {
                return new RegExp(`\\b${escapeVocabRegex(w)}\\b`, 'i').test(normSent);
            }
            let stem = w;
            if (/(ies|ied)$/.test(w)) stem = w.slice(0, -3);
            else if (/(ing)$/.test(w) && w.length > 5) stem = w.slice(0, -3);
            else if (/(es|ed)$/.test(w) && w.length > 4) stem = w.slice(0, -2);
            else if (/[ey]$/.test(w)) stem = w.slice(0, -1);
            else if (w.endsWith('s')) stem = w.slice(0, -1);

            const base = stem.length >= 3 ? stem : w;
            return new RegExp(`\\b${escapeVocabRegex(base)}(?:e|es|ed|ing|s|y|ies|ied|ying)?\\b`, 'i').test(normSent);
        });
    }

    function pickMatchedExampleForWord(cleanEn, currentQ, dictEntry, explicitLemma = '') {
        const lemmaStr = String(explicitLemma || '').trim();
        const matchesSentence = (sent) =>
            containsTargetPhrase(sent, cleanEn) || (lemmaStr && containsTargetPhrase(sent, lemmaStr));

        // Ưu tiên 1: Thử lần lượt câu Casual và Formal của bài dịch đang mở
        if (currentQ) {
            const candidates = [currentQ.sampleCasual, currentQ.sampleFormal]
                .filter(s => typeof s === 'string' && s.trim());
            const matchedFromQ = candidates.find(matchesSentence);
            if (matchedFromQ) {
                return {
                    fromCurrentQ: true,
                    exampleEn: matchedFromQ.trim(),
                    exampleVi: currentQ.vi || ''
                };
            }
        }

        // Ưu tiên 2: Bài dịch dùng từ khác -> lấy câu chuẩn từ Từ điển lõi 3K
        if (dictEntry) {
            const dictEx = (dictEntry.exampleEn || dictEntry.example || dictEntry.ex || '').trim();
            if (dictEx && matchesSentence(dictEx)) {
                return {
                    fromCurrentQ: false,
                    exampleEn: dictEx,
                    exampleVi: (dictEntry.exampleVi || dictEntry.exVi || dictEntry.ex_vi || '').trim()
                };
            }
        }

        // Ưu tiên 3: Không có câu khớp -> để trống, tuyệt đối không lưu câu lệch nghĩa
        return {
            fromCurrentQ: false,
            exampleEn: '',
            exampleVi: ''
        };
    }

   window.saveWordToVocabBank = function (enText, viMeaning, btnEl = null, opts = null) {
        const cleanEn = (enText || "").trim();
        const cleanVi = (viMeaning || "").trim();
        if (!cleanEn) return;

        const explicitLemma = (opts && opts.lemma) ? String(opts.lemma).trim() : '';
        const explicitLemmaVi = (opts && opts.lemmaVi) ? String(opts.lemmaVi).trim() : '';

        const currentQ = (typeof getActiveQuestionObject === 'function') ? getActiveQuestionObject() : null;
        const dictEntry = lookupCoreDictionary(explicitLemma || cleanEn) || lookupCoreDictionary(cleanEn);
        const pickedEx = pickMatchedExampleForWord(cleanEn, currentQ, dictEntry, explicitLemma);

        let exampleEn = pickedEx.exampleEn;
        let exampleVi = pickedEx.exampleVi;
        let level = "A2";
        let topicLabel = "Từ vựng thực chiến";
        let ipaVal = (dictEntry && dictEntry.ipa) ? dictEntry.ipa : getPhraseIPA(explicitLemma || cleanEn);

        if (pickedEx.fromCurrentQ && currentQ) {
            level = (typeof normalizeCEFRLevel === 'function') ? normalizeCEFRLevel(currentQ.level) : (currentQ.level || "A2");
            topicLabel = (currentQ.isStructureMode && currentQ.structureInfo)
                ? currentQ.structureInfo.shortName
                : (typeof TOPIC_LABELS !== 'undefined' && TOPIC_LABELS[currentQ.topic] ? TOPIC_LABELS[currentQ.topic] : "Giao tiếp");
        } else if (dictEntry) {
            level = dictEntry.level || "A2";
            topicLabel = "Từ điển 3K";
        }

        const markBtnSaved = () => {
            if (!btnEl) return;
            // Giữ kiểu icon gọn nếu gọi từ thanh tra nhanh Desktop (desktop_shell.js)
            if (btnEl.closest && btnEl.closest('.va-ds-dict-actions')) {
                btnEl.disabled = true;
                btnEl.title = 'Đã lưu trong Sổ tay';
                btnEl.innerHTML = '<i class="fa-solid fa-check text-emerald-600"></i>';
                btnEl.onclick = null;
                return;
            }
            btnEl.className = "ml-1 px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700 font-bold text-[10px] inline-flex items-center gap-1 transition-all";
            btnEl.innerHTML = `<i class="fa-solid fa-check"></i><span>Đã lưu</span>`;
            btnEl.onclick = null;
        };

        if (window.VA_STORAGE && window.VA_STORAGE.vocab && typeof window.VA_STORAGE.vocab.saveNormalized === 'function') {
            const res = window.VA_STORAGE.vocab.saveNormalized({
                en: cleanEn,
                lemma: explicitLemma,
                vi: cleanVi || (dictEntry && dictEntry.vi) || "Từ vựng trọng tâm",
                lemmaVi: explicitLemmaVi || (dictEntry && dictEntry.vi) || '',
                ipa: ipaVal,
                pos: (dictEntry && dictEntry.pos) ? dictEntry.pos : '',
                emoji: suggestVisualEmoji(explicitLemma || cleanEn, explicitLemmaVi || cleanVi),
                imageUrl: "",
                level: level,
                topic: topicLabel,
                exampleEn: exampleEn,
                exampleVi: exampleVi,
                source: (opts && opts.source) || 'practice_hint'
            }, {
                keepForm: Boolean(opts && opts.keepForm),
                xp: 2,
                syncUI: true
            });

            const savedEn = (res.card && res.card.en) || explicitLemma || cleanEn;
            updateCombinedNotebookBadge();

            if (res.added) {
                if (res.card && !res.card.ipa) {
                    autoRefineSavedVocabIPA(res.card.id, savedEn);
                }
                markBtnSaved();
                if (typeof showToast === 'function') {
                    const msg = res.switchedToLemma
                        ? `✨ Đã lưu nguyên mẫu "${savedEn}" (từ "${cleanEn}") vào Sổ tay (+2 XP)!`
                        : `✨ Đã lưu "${savedEn}" vào Kho từ vựng (+2 XP)!`;
                    showToast(msg, "success");
                }
            } else if (res.merged) {
                markBtnSaved();
                if (typeof showToast === 'function') {
                    showToast(`🔗 Đã gộp biến thể "${cleanEn}" vào thẻ gốc "${savedEn}" trong Sổ tay!`, "success");
                }
            } else {
                markBtnSaved();
                if (typeof showToast === 'function') {
                    showToast(`Từ "${savedEn}" đã có sẵn trong Sổ tay từ vựng của bạn!`, "info");
                }
            }
            return;
        }

        // Dự phòng cực đoan nếu storage_manager chưa cập nhật
        const vocabList = getVocabBank();
        if (vocabList.some(item => (item.en || "").toLowerCase() === cleanEn.toLowerCase())) {
            markBtnSaved();
            if (typeof showToast === 'function') showToast(`Cụm từ "${cleanEn}" đã có sẵn trong Sổ tay từ vựng của bạn!`, "info");
            return;
        }
        const newId = 'voc_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
        vocabList.unshift({
            id: newId, en: cleanEn, vi: cleanVi || (dictEntry && dictEntry.vi) || "Từ vựng trọng tâm",
            ipa: ipaVal, pos: (dictEntry && dictEntry.pos) ? dictEntry.pos : '',
            emoji: suggestVisualEmoji(cleanEn, cleanVi), imageUrl: "", level, topic: topicLabel,
            exampleEn, exampleVi, mastered: false, foreverMastered: false, reviewStage: 0,
            nextReviewDue: null, addedAt: new Date().toISOString()
        });
        saveVocabBank(vocabList);
        autoRefineSavedVocabIPA(newId, cleanEn);
        if (typeof addXP === 'function') addXP(2);
        markBtnSaved();
        if (typeof showToast === 'function') showToast(`✨ Đã lưu "${cleanEn}" vào Kho từ vựng (+2 XP)!`, "success");
    };

    function enhanceHintsListWithSaveButtons() {
        const hintsList = document.getElementById('hints-list');
        if (!hintsList) return;

        const currentQ = (typeof getActiveQuestionObject === 'function') ? getActiveQuestionObject() : null;
        if (!currentQ) return;

        // Dùng chung bộ lọc từ vựng sạch từ app_controller.js (loại bỏ I'm, is, are, do, a/an...)
        const rawHints = Array.isArray(currentQ.hints) ? currentQ.hints : [];
        const cleanHints = (typeof filterCleanVocabHints === 'function')
            ? filterCleanVocabHints(currentQ)
            : rawHints;

        hintsList.innerHTML = '';

        // Nếu câu chỉ có từ cơ bản sau khi lọc -> giữ nguyên thông báo chuyển sang Mức 2
        if (cleanHints.length === 0) {
            const emptyBox = document.createElement('div');
            emptyBox.dataset.vaHintsEnhanced = '1';
            emptyBox.className = 'text-xs text-amber-800/90 bg-white/80 border border-amber-200/70 px-3 py-2 rounded-xl leading-relaxed';
            emptyBox.innerHTML = 'Câu này dùng toàn từ vựng cơ bản — bạn có thể chuyển sang <strong>Mức 2 (Ngữ pháp)</strong> để xem công thức nhé.';
            hintsList.appendChild(emptyBox);
            return;
        }

        const vocabList = getVocabBank();
        const savedSet = new Set();
        vocabList.forEach(v => {
            if (!v) return;
            if (v.en) savedSet.add(String(v.en).trim().toLowerCase());
            if (v.lemma) savedSet.add(String(v.lemma).trim().toLowerCase());
            if (Array.isArray(v.linkedForms)) {
                v.linkedForms.forEach(f => {
                    const val = String((f && f.form) || f || '').trim().toLowerCase();
                    if (val) savedSet.add(val);
                });
            }
        });

        cleanHints.forEach((h) => {
            const resolvedHint = (window.VA_LEMMA_RESOLVER && typeof window.VA_LEMMA_RESOLVER.resolveHintItem === 'function')
                ? window.VA_LEMMA_RESOLVER.resolveHintItem(h)
                : {
                    hintForm: String(h.hintForm || h.en || '').trim(),
                    hintVi: String(h.hintVi || h.vi || '').trim(),
                    lemma: String(h.lemma || h.en || '').trim(),
                    lemmaVi: String(h.lemmaVi || h.vi || '').trim(),
                    changedToLemma: false
                };
            const enText = resolvedHint.hintForm;
            const viText = resolvedHint.hintVi;
            const lemmaText = resolvedHint.lemma || enText;
            const lemmaViText = resolvedHint.lemmaVi || viText;
            const isSaved = (window.VA_STORAGE && window.VA_STORAGE.vocab && typeof window.VA_STORAGE.vocab.has === 'function')
                ? (window.VA_STORAGE.vocab.has(lemmaText) || window.VA_STORAGE.vocab.has(enText))
                : (savedSet.has(lemmaText.toLowerCase()) || savedSet.has(enText.toLowerCase()));

            const chip = document.createElement('div');
            chip.dataset.vaHintsEnhanced = '1';
            chip.dataset.hintForm = enText;
            chip.dataset.hintLemma = lemmaText;
            chip.dataset.hintVi = viText;
            chip.dataset.lemmaVi = lemmaViText;
            chip.className = 'inline-flex items-center gap-1.5 bg-white border border-amber-200 px-3 py-1.5 rounded-xl text-xs shadow-xs';

            const enSpan = document.createElement('span');
            enSpan.className = 'font-bold text-indigo-700';
            enSpan.textContent = enText;

            const dotSpan = document.createElement('span');
            dotSpan.className = 'text-slate-400';
            dotSpan.textContent = '•';

            const viSpan = document.createElement('span');
            viSpan.className = 'text-slate-600';
            viSpan.textContent = viText;

            // Nút loa: gán sự kiện trực tiếp (không bị lỗi phạm vi IIFE hay dấu nháy đơn)
            const speakBtn = document.createElement('button');
            speakBtn.type = 'button';
            speakBtn.className = 'ml-1 w-6 h-6 rounded-full text-slate-400 hover:bg-indigo-50 hover:text-indigo-600 inline-flex items-center justify-center transition-all';
            speakBtn.title = 'Nghe từ này';
            speakBtn.innerHTML = '<i class="fa-solid fa-volume-low"></i>';
            speakBtn.onclick = (e) => {
                e.preventDefault();
                e.stopPropagation();
                if (!enText) return;
                if (typeof speakText === 'function') {
                    speakText(enText, speakBtn);
                } else if (typeof window.speakText === 'function') {
                    window.speakText(enText, speakBtn);
                } else if ('speechSynthesis' in window) {
                    const u = new SpeechSynthesisUtterance(enText);
                    u.lang = 'en-US';
                    window.speechSynthesis.cancel();
                    window.speechSynthesis.speak(u);
                }
            };

            chip.append(enSpan, dotSpan, viSpan, speakBtn);

            // Nút Lưu từ / Huy hiệu Đã lưu
            if (isSaved) {
                const savedBadge = document.createElement('span');
                savedBadge.className = 'ml-1 px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700 font-bold text-[10px] inline-flex items-center gap-1';
                savedBadge.innerHTML = '<i class="fa-solid fa-check"></i><span>Đã lưu</span>';
                chip.appendChild(savedBadge);
            } else {
                const saveBtn = document.createElement('button');
                saveBtn.type = 'button';
                saveBtn.className = 'ml-1 px-2 py-0.5 rounded-md bg-amber-100/80 hover:bg-indigo-600 text-amber-800 hover:text-white font-bold text-[10px] inline-flex items-center gap-1 transition-all';
                saveBtn.title = resolvedHint.changedToLemma
                    ? `Lưu nguyên mẫu "${lemmaText}" vào Sổ tay (kèm câu ví dụ này)`
                    : 'Lưu từ này vào Sổ tay';
                saveBtn.innerHTML = '<i class="fa-solid fa-plus text-[9px]"></i><span>Lưu từ</span>';
                saveBtn.onclick = (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (typeof window.saveWordToVocabBank === 'function') {
                        window.saveWordToVocabBank(enText, viText, saveBtn, {
                            lemma: lemmaText,
                            lemmaVi: lemmaViText,
                            source: 'practice_hint'
                        });
                    }
                };
                chip.appendChild(saveBtn);
            }

            hintsList.appendChild(chip);
        });
    }

    window.speakNotebookSentenceById = function (sentId, type, btnEl) {
        const nbList = (typeof state !== 'undefined' && Array.isArray(state.notebook)) ? state.notebook : [];
        const item = nbList.find(s => String(s.id) === String(sentId));
        if (!item) return;
        const casualText = item.casual || item.sampleCasual || "";
        const formalText = item.formal || item.sampleFormal || casualText;
        const text = type === 'formal' ? formalText : casualText;
        if (text && typeof speakText === 'function') {
            speakText(text, btnEl);
        }
    };

    let sentenceSearchQuery = '';

    window.setNotebookSentenceSearch = function (val) {
        sentenceSearchQuery = String(val || '').trim();
        safeRenderSentenceNotebook(true);
    };

    window.copyNotebookSentenceById = function (sentId, type) {
        const nbList = (typeof state !== 'undefined' && Array.isArray(state.notebook)) ? state.notebook : [];
        const item = nbList.find(s => String(s.id) === String(sentId));
        if (!item) return;
        const casualText = item.casual || item.sampleCasual || "";
        const formalText = item.formal || item.sampleFormal || casualText;
        const text = type === 'formal' ? formalText : casualText;
        if (!text) return;

        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(() => {
                if (typeof showToast === 'function') showToast(`📋 Đã sao chép câu!`, "success");
            });
        }
    };

    window.openNotebookSentencePodcast = function () {
        const nbList = (typeof state !== 'undefined' && Array.isArray(state.notebook)) ? state.notebook : [];
        const qNorm = sentenceSearchQuery
            ? (typeof removeVietnameseTones === 'function' ? removeVietnameseTones(sentenceSearchQuery) : sentenceSearchQuery.toLowerCase())
            : '';

        const filtered = nbList.filter(item => {
            if (!qNorm) return true;
            const viNorm = typeof removeVietnameseTones === 'function' ? removeVietnameseTones(item.vi || '') : String(item.vi || '').toLowerCase();
            const topicNorm = typeof removeVietnameseTones === 'function' ? removeVietnameseTones(item.topic || '') : String(item.topic || '').toLowerCase();
            const enCasual = String(item.casual || item.sampleCasual || '').toLowerCase();
            const enFormal = String(item.formal || item.sampleFormal || '').toLowerCase();
            return viNorm.includes(qNorm) || topicNorm.includes(qNorm) || enCasual.includes(qNorm) || enFormal.includes(qNorm);
        });

        const mapped = filtered
            .map(s => ({
                id: s.id,
                vi: s.vi || '',
                sampleCasual: s.casual || s.sampleCasual || ''
            }))
            .filter(s => s.sampleCasual);

        if (mapped.length === 0) {
            if (typeof showToast === 'function') showToast('Chưa có mẫu câu nào để phát Podcast.', 'info');
            return;
        }
        if (typeof openAudioDrillModal === 'function') {
            openAudioDrillModal({
                title: `Mẫu câu (${mapped.length} câu)`,
                list: mapped,
                startIndex: 0,
                initialMode: 'shadowing',
                continuousLoop: true,
                isVocabMode: false,
                isNotebookMode: true
            });
        }
    };

    function safeRenderSentenceNotebook(keepFocus = false) {
        const listEl = document.getElementById('notebook-list');
        const emptyEl = document.getElementById('notebook-empty');
        if (!listEl || !emptyEl) return;

        const nbList = (typeof state !== 'undefined' && Array.isArray(state.notebook)) ? state.notebook : [];
        if (nbList.length === 0) {
            listEl.innerHTML = '';
            emptyEl.classList.remove('hidden');
            return;
        }

        emptyEl.classList.add('hidden');

        const qNorm = sentenceSearchQuery
            ? (typeof removeVietnameseTones === 'function' ? removeVietnameseTones(sentenceSearchQuery) : sentenceSearchQuery.toLowerCase())
            : '';

        const filtered = nbList.filter(item => {
            if (!qNorm) return true;
            const viNorm = typeof removeVietnameseTones === 'function' ? removeVietnameseTones(item.vi || '') : String(item.vi || '').toLowerCase();
            const topicNorm = typeof removeVietnameseTones === 'function' ? removeVietnameseTones(item.topic || '') : String(item.topic || '').toLowerCase();
            const enCasual = String(item.casual || item.sampleCasual || '').toLowerCase();
            const enFormal = String(item.formal || item.sampleFormal || '').toLowerCase();
            return viNorm.includes(qNorm) || topicNorm.includes(qNorm) || enCasual.includes(qNorm) || enFormal.includes(qNorm);
        });

        const searchBarHTML = `
            <div class="flex flex-wrap items-center justify-between gap-2 bg-white px-4 py-3 rounded-2xl border border-slate-200/80">
                <div class="flex items-center gap-2.5 flex-wrap">
                    <span class="text-xs font-bold text-slate-500">Hiển thị ${filtered.length} / ${nbList.length} mẫu câu</span>
                    ${filtered.length > 0 ? `
                        <button type="button" onclick="openNotebookSentencePodcast()" class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-extrabold bg-indigo-50 hover:bg-indigo-600 text-indigo-700 hover:text-white border border-indigo-200/80 transition-all" title="Phát lặp liên tục danh sách mẫu câu">
                            <i class="fa-solid fa-headphones text-[10px]"></i>
                            <span>Nghe thụ động</span>
                        </button>
                    ` : ''}
                </div>
                <input id="nb-sentence-search-input" type="search" value="${sentenceSearchQuery.replace(/"/g, '&quot;')}" oninput="setNotebookSentenceSearch(this.value)" placeholder="Tìm mẫu câu hoặc cấu trúc..." class="w-full sm:w-64 px-3 py-1.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-medium text-slate-800 outline-none focus:border-indigo-500">
            </div>
        `;

        const cardsHTML = filtered.length === 0
            ? `<div class="bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs sm:text-sm text-slate-500">Không tìm thấy mẫu câu nào khớp với "${sentenceSearchQuery}".</div>`
            : filtered.map(item => {
                const casualText = item.casual || item.sampleCasual || "";
                const formalText = (item.formal || item.sampleFormal || "").trim();
                const hasFormal = Boolean(formalText && formalText !== casualText);
                return `
                    <div class="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all space-y-4">
                        <div class="flex items-start justify-between gap-3">
                            <div>
                                <span class="inline-block px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-indigo-50 text-indigo-700 mb-1.5">
                                    ${item.topic || 'Tự ghi chép'}
                                </span>
                                <h3 class="text-base sm:text-lg font-bold text-slate-900">"${item.vi || ''}"</h3>
                            </div>
                            <div class="flex items-center gap-1 shrink-0">
                                <button type="button" onclick="openQuickAddSentenceModal('${item.id}')" class="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all" title="Chỉnh sửa mẫu câu">
                                    <i class="fa-solid fa-pen text-xs"></i>
                                </button>
                                <button type="button" onclick="deleteFromNotebook('${item.id}')" class="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all" title="Xóa mẫu câu">
                                    <i class="fa-regular fa-trash-can"></i>
                                </button>
                            </div>
                        </div>
                        <div class="grid grid-cols-1 ${hasFormal ? 'md:grid-cols-2' : ''} gap-3 pt-1">
                            <div class="p-3.5 rounded-xl bg-blue-50/50 border border-blue-100 flex items-center justify-between gap-3">
                                <div>
                                    <span class="text-[11px] font-bold text-blue-600 uppercase">Tự nhiên (Casual)</span>
                                    <p class="text-sm font-semibold text-slate-800 mt-0.5">${casualText}</p>
                                </div>
                                <div class="flex items-center gap-1.5 shrink-0">
                                    <button type="button" onclick="copyNotebookSentenceById('${item.id}', 'casual')" class="w-8 h-8 rounded-full bg-white text-slate-400 hover:text-blue-600 border border-blue-100 flex items-center justify-center transition-all" title="Sao chép">
                                        <i class="fa-regular fa-copy text-xs"></i>
                                    </button>
                                    <button type="button" onclick="speakNotebookSentenceById('${item.id}', 'casual', this)" class="w-8 h-8 rounded-full bg-white text-blue-600 border border-blue-200 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all" title="Nghe phát âm">
                                        <i class="fa-solid fa-volume-high text-xs"></i>
                                    </button>
                                </div>
                            </div>
                            ${hasFormal ? `
                                <div class="p-3.5 rounded-xl bg-purple-50/50 border border-purple-100 flex items-center justify-between gap-3">
                                    <div>
                                        <span class="text-[11px] font-bold text-purple-600 uppercase">Trang trọng (Formal)</span>
                                        <p class="text-sm font-semibold text-slate-800 mt-0.5">${formalText}</p>
                                    </div>
                                    <div class="flex items-center gap-1.5 shrink-0">
                                        <button type="button" onclick="copyNotebookSentenceById('${item.id}', 'formal')" class="w-8 h-8 rounded-full bg-white text-slate-400 hover:text-purple-600 border border-purple-100 flex items-center justify-center transition-all" title="Sao chép">
                                            <i class="fa-regular fa-copy text-xs"></i>
                                        </button>
                                        <button type="button" onclick="speakNotebookSentenceById('${item.id}', 'formal', this)" class="w-8 h-8 rounded-full bg-white text-purple-600 border border-purple-200 flex items-center justify-center hover:bg-purple-600 hover:text-white transition-all" title="Nghe phát âm">
                                            <i class="fa-solid fa-volume-high text-xs"></i>
                                        </button>
                                    </div>
                                </div>
                            ` : ''}
                        </div>
                    </div>
                `;
            }).join('');

        listEl.innerHTML = searchBarHTML + cardsHTML;

        if (keepFocus) {
            const inp = document.getElementById('nb-sentence-search-input');
            if (inp) {
                inp.focus();
                inp.setSelectionRange(inp.value.length, inp.value.length);
            }
        }
    }

    // ==================== GIAO DIỆN NGĂN TỪ VỰNG 3D & FLASHCARD TRONG SỔ TAY ====================
    let currentNotebookSubTab = 'vocab';
    let vocabFilterMode = 'all'; // 'all' | 'starred' | 'learning' | 'due' | 'mastered'
    let isFlashcardMode = false;
    let flashcardIndex = 0;
    let isFlashcardFlipped = false;
    let flashcardOrder = null;
    let flashcardMode = vStoreGet('va_fc_mode', 'en_vi') || 'en_vi';
    let flashcardAutoSpeak = vStoreGet('va_fc_auto_speak', '1') !== '0';
    let currentFlashcardDeck = [];

    const flippedVocabIds = new Set();
    let pendingDeleteVocabId = null;
    let pendingDeleteTimer = null;
    let pendingResetVocabId = null;
    let pendingResetTimer = null;
    let pendingMasterVocabId = null;
    let pendingMasterTimer = null;

    function escHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    // Phân biệt từ hệ thống (khóa 7 trường gốc) với từ người dùng bấm "+ Tự thêm" (mở sửa toàn bộ)
    function isSystemVocabItem(item) {
        if (!item) return false;
        if (item.isCustom === true) return false;
        const topic = String(item.topic || '').trim().toLowerCase();
        return topic !== 'tự ghi chép';
    }

    function hasVietnameseDiacritics(str) {
        return /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(String(str || ''));
    }

    function getWordDetailCacheSync(word) {
        const key = String(word || '').trim().toLowerCase();
        if (!key) return null;
        if (window.WordDetailService && typeof window.WordDetailService.getCachedSync === 'function') {
            return window.WordDetailService.getCachedSync(key);
        }
        try {
        const map = vStoreGetJSON('va_word_detail_cache_v1', {}) || {};
            return map[key] || null;
        } catch (e) {
            return null;
        }
    }

    function hasWordBackRichContent(item) {
        if (!item) return false;
        if (item.note && String(item.note).trim()) return true;
        const ai = getWordDetailCacheSync(item.en);
        return Boolean(ai && ((ai.collocations && ai.collocations.length > 0) || (ai.synonyms && ai.synonyms.length > 0)));
    }

    function buildCardBackAiHTML(item) {
        const ai = getWordDetailCacheSync(item.en);
        const colls = (ai && Array.isArray(ai.collocations)) ? ai.collocations.slice(0, 3) : [];
        const syns = (ai && Array.isArray(ai.synonyms)) ? ai.synonyms.slice(0, 3) : [];

        if (colls.length === 0 && syns.length === 0) {
            return `
                <button type="button" onclick="fetchVocabCardAIInline('${item.id}')"
                    class="w-full py-2 px-3 rounded-xl bg-indigo-50/70 hover:bg-indigo-100/80 border border-dashed border-indigo-200 text-indigo-700 text-[11px] font-bold flex items-center justify-center gap-1.5 transition-all">
                    <i class="fa-solid fa-wand-magic-sparkles text-[10px]"></i>
                    <span>Chưa có cụm từ mở rộng — Chạm để gọi AI giải thích</span>
                </button>
            `;
        }

        const collsHtml = colls.length > 0 ? `
            <div class="flex flex-wrap gap-1.5">
                ${colls.map(c => `
                    <button type="button" onclick="speakVocabPhraseEncoded('${encodeURIComponent(c.en || '')}', this)"
                        class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50/80 hover:bg-emerald-100 border border-emerald-200/80 text-left transition-all max-w-full"
                        title="${escHtml(c.vi || '')}">
                        <span class="text-[11px] font-extrabold text-slate-800 truncate">${escHtml(c.en)}</span>
                        ${c.vi ? `<span class="text-[10px] text-slate-500 truncate hidden sm:inline">• ${escHtml(c.vi)}</span>` : ''}
                        <i class="fa-solid fa-volume-low text-[10px] text-emerald-600 shrink-0"></i>
                    </button>
                `).join('')}
            </div>
        ` : '';

        const synsHtml = syns.length > 0 ? `
            <div class="flex items-center gap-1.5 flex-wrap pt-0.5">
                <span class="text-[10px] font-extrabold uppercase text-slate-400">Đồng nghĩa:</span>
                ${syns.map(w => `
                    <button type="button" onclick="if(typeof openWordDetailModal==='function') openWordDetailModal('${encodeURIComponent(w)}')"
                        class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 hover:bg-indigo-600 text-indigo-700 hover:text-white border border-indigo-200/70 transition-all">
                        ${escHtml(w)}
                    </button>
                `).join('')}
            </div>
        ` : '';

        return `
            <div class="space-y-1.5">
                ${collsHtml}
                ${synsHtml}
            </div>
        `;
    }

    window.speakVocabPhraseEncoded = function (encodedPhrase, btnEl) {
        const text = decodeURIComponent(encodedPhrase || '').trim();
        if (text && typeof speakText === 'function') {
            speakText(text, btnEl, 0.9);
        }
    };

    window.toggleVocabCardFlip = function (id) {
        const inner = document.getElementById(`va-vcard-inner-${id}`);
        if (flippedVocabIds.has(id)) {
            flippedVocabIds.delete(id);
            if (inner) inner.classList.remove('is-flipped');
        } else {
            flippedVocabIds.add(id);
            if (inner) inner.classList.add('is-flipped');
        }
    };

    window.toggleVocabStar = function (id) {
        const list = getVocabBank();
        const target = list.find(v => v.id === id);
        if (!target) return;
        target.starred = !target.starred;
        saveVocabBank(list);
        renderVocabSection();
        if (typeof showToast === 'function') {
            showToast(target.starred ? `⭐ Đã ghim từ "${target.en}"` : `Đã bỏ ghim "${target.en}"`, 'info');
        }
    };

  // Kiểm tra và chặn nhập tiếng Việt có dấu cho ô "Câu tiếng Anh của tôi" trên mặt trước thẻ
    window.validateVocabUserExampleInput = function (id) {
        const inputEl = document.getElementById(`va-uex-input-${id}`);
        const msgEl = document.getElementById(`va-uex-msg-${id}`);
        const saveBtn = document.getElementById(`va-uex-save-${id}`);
        if (!inputEl) return true;

        const hasVi = hasVietnameseDiacritics(inputEl.value);
        if (hasVi) {
            inputEl.classList.remove('border-indigo-200', 'focus:border-indigo-500', 'focus:ring-indigo-100');
            inputEl.classList.add('border-rose-400', 'focus:border-rose-500', 'focus:ring-rose-100', 'bg-rose-50/40');
            if (msgEl) {
                msgEl.className = 'text-[10px] font-bold text-rose-600';
                msgEl.innerText = 'Chỉ nhập tiếng Anh (không dấu) để Podcast đọc chuẩn!';
            }
            if (saveBtn) saveBtn.classList.add('opacity-50', 'cursor-not-allowed');
            return false;
        } else {
            inputEl.classList.remove('border-rose-400', 'focus:border-rose-500', 'focus:ring-rose-100', 'bg-rose-50/40');
            inputEl.classList.add('border-indigo-200', 'focus:border-indigo-500', 'focus:ring-indigo-100');
            if (msgEl) {
                msgEl.className = 'text-[10px] font-semibold text-slate-400';
                msgEl.innerText = 'Viết tiếng Anh để Podcast đọc chuẩn';
            }
            if (saveBtn) saveBtn.classList.remove('opacity-50', 'cursor-not-allowed');
            return true;
        }
    };

    // Mở/đóng ô viết "Câu tiếng Anh của tôi" ngay trên Mặt trước thẻ
    window.openVocabUserExampleEditor = function (id) {
        const displayEl = document.getElementById(`va-uex-display-${id}`);
        const editorEl = document.getElementById(`va-uex-editor-${id}`);
        const inputEl = document.getElementById(`va-uex-input-${id}`);
        if (displayEl) displayEl.classList.add('hidden');
        if (editorEl) editorEl.classList.remove('hidden');
        if (inputEl) {
            window.validateVocabUserExampleInput(id);
            inputEl.focus();
            inputEl.setSelectionRange(inputEl.value.length, inputEl.value.length);
        }
    };

    window.cancelVocabUserExampleEditor = function (id) {
        const displayEl = document.getElementById(`va-uex-display-${id}`);
        const editorEl = document.getElementById(`va-uex-editor-${id}`);
        const inputEl = document.getElementById(`va-uex-input-${id}`);
        if (inputEl) {
            const item = getVocabBank().find(v => v.id === id);
            inputEl.value = item ? (item.userExampleEn || '') : '';
            window.validateVocabUserExampleInput(id);
        }
        if (editorEl) editorEl.classList.add('hidden');
        if (displayEl) displayEl.classList.remove('hidden');
    };

    const pendingAiUserExamples = {};

   function getVocabGeminiStatus() {
        const gw = window.VA_GEMINI || window.GeminiAssistantBridge;
        if (gw) {
            return {
                ready: gw.isReady(),
                userEnabled: gw.isUserEnabled(),
                hasKey: gw.hasKey()
            };
        }
        const flag = vStoreGet('va_gemini_user_enabled', '');
        const userEnabled = flag === '' ? true : flag === 'true';
        const hasKey = Boolean(vStoreGet('va_gemini_api_key', '').trim());
        return { ready: userEnabled && hasKey, userEnabled, hasKey };
    }

    async function callGeminiCheckUserExample(word, viMeaning, userSentence) {
        const status = getVocabGeminiStatus();
        if (!status.userEnabled) throw new Error('AI_DISABLED');
        if (!status.ready) throw new Error('NO_API_KEY');

        const prompt = [
            `Bạn là giáo viên tiếng Anh cho người Việt trình độ A1–B1.`,
            `Học viên đặt câu ví dụ cho từ/cụm từ: "${word}" (nghĩa: "${viMeaning || ''}").`,
            `Câu của học viên: "${userSentence}"`,
            `Hãy kiểm tra ngữ pháp, độ tự nhiên và xem câu có dùng đúng từ/cụm từ "${word}" (hoặc dạng chia thì/số nhiều hợp lệ của nó) hay không.`,
            `Trả về DUY NHẤT một JSON hợp lệ theo đúng cấu trúc yêu cầu.`
        ].join('\n');

        const schema = {
            type: 'OBJECT',
            properties: {
                isCorrect: { type: 'BOOLEAN' },
                containsWord: { type: 'BOOLEAN' },
                correctedEn: { type: 'STRING' },
                vi: { type: 'STRING' },
                feedbackVi: { type: 'STRING' }
            },
            required: ['isCorrect', 'containsWord', 'correctedEn', 'vi', 'feedbackVi']
        };

        if (window.VA_GEMINI && typeof window.VA_GEMINI.generateJSON === 'function') {
            const { parsed } = await window.VA_GEMINI.generateJSON(prompt, schema, { temperature: 0.2 });
            if (parsed && typeof parsed.correctedEn === 'string') return parsed;
            throw new Error('GEMINI_INVALID_JSON');
        }
        if (window.GeminiAssistantBridge && typeof window.GeminiAssistantBridge.callJSON === 'function') {
            const { parsed } = await window.GeminiAssistantBridge.callJSON(prompt, schema);
            if (parsed && typeof parsed.correctedEn === 'string') return parsed;
            throw new Error('GEMINI_INVALID_JSON');
        }
        throw new Error('GEMINI_FAILED');
    }

    window.saveVocabUserExampleInline = function (id) {
        const inputEl = document.getElementById(`va-uex-input-${id}`);
        if (!inputEl) return;
        const val = inputEl.value.trim();

        if (val && !window.validateVocabUserExampleInput(id)) {
            inputEl.focus();
            return;
        }

        const list = getVocabBank();
        const target = list.find(v => v.id === id);
        if (!target) return;

        const prevVal = String(target.userExampleEn || '').trim();
        target.userExampleEn = val;

        if (!val) {
            target.userExampleVi = '';
            target.userExampleVerified = false;
        } else if (val !== prevVal) {
            // Người dùng tự sửa tay -> hủy trạng thái đã duyệt cho đến khi bấm Chấm AI lại
            target.userExampleVi = '';
            target.userExampleVerified = false;
        }

        delete pendingAiUserExamples[id];
        saveVocabBank(list);
        renderVocabSection();

        if (typeof showToast === 'function') {
            if (val) {
                showToast('✨ Đã lưu câu (sẽ phát trong Podcast)! Bấm ✨ Chấm AI nếu muốn duyệt đưa vào Hộp ôn SRS.', 'success');
            } else {
                showToast('Đã xóa câu tự đặt của từ này.', 'info');
            }
        }
    };

    window.checkVocabUserExampleWithAI = async function (id) {
        const inputEl = document.getElementById(`va-uex-input-${id}`);
        const aiBox = document.getElementById(`va-uex-ai-box-${id}`);
        const checkBtn = document.getElementById(`va-uex-ai-btn-${id}`);
        if (!inputEl || !aiBox) return;

        const val = inputEl.value.trim();
        if (!val) {
            if (typeof showToast === 'function') showToast('Hãy nhập một câu tiếng Anh trước khi bấm Chấm AI nhé!', 'warning');
            inputEl.focus();
            return;
        }
        if (!window.validateVocabUserExampleInput(id)) {
            inputEl.focus();
            return;
        }

        const list = getVocabBank();
        const target = list.find(v => v.id === id);
        if (!target) return;

        const aiStatus = getVocabGeminiStatus();
        if (!aiStatus.ready) {
            aiBox.className = 'p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900 space-y-1.5';
            const msgHtml = !aiStatus.userEnabled
                ? `<i class="fa-solid fa-pause-circle mr-1 text-amber-600"></i>Trợ lý <strong>Gemini AI đang tạm tắt</strong>. Hãy bật lại để chấm ngữ pháp, hoặc bấm <strong>Lưu câu</strong> để phát trong Podcast.`
                : `<i class="fa-solid fa-key mr-1 text-amber-600"></i>Bạn chưa gắn khóa <strong>Gemini AI</strong>. Hãy gắn khóa miễn phí để chấm ngữ pháp, hoặc bấm <strong>Lưu câu</strong> để phát trong Podcast.`;
            aiBox.innerHTML = `
                <div>${msgHtml}</div>
                <div class="flex justify-end">
                    <button type="button" onclick="if(typeof openGeminiSettingsPage==='function') openGeminiSettingsPage()"
                        class="px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-[10px] font-extrabold transition-all">
                        <i class="fa-solid fa-sliders mr-1"></i>Mở Cài đặt AI
                    </button>
                </div>
            `;
            return;
        }

        if (checkBtn) {
            checkBtn.disabled = true;
            checkBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin mr-1"></i>Đang chấm...';
        }
        aiBox.className = 'p-2.5 rounded-xl bg-white border border-indigo-200 text-[11px] text-indigo-700 font-semibold flex items-center gap-1.5';
        aiBox.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles fa-fade"></i><span>Gemini AI đang kiểm tra ngữ pháp &amp; cách dùng từ...</span>';

        try {
            const result = await callGeminiCheckUserExample(target.en, target.vi, val);
            const finalEn = String(result.correctedEn || val).trim();
            const finalVi = String(result.vi || '').trim();
            const isOk = Boolean(result.isCorrect && result.containsWord);

            pendingAiUserExamples[id] = { en: finalEn, vi: finalVi };

            if (isOk) {
                aiBox.className = 'p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-[11px] space-y-1.5';
                aiBox.innerHTML = `
                    <div class="font-extrabold text-emerald-800"><i class="fa-solid fa-circle-check mr-1"></i>Chuẩn ngữ pháp! ${escHtml(result.feedbackVi || '')}</div>
                    ${finalVi ? `<div class="text-slate-600">Nghĩa: <em>"${escHtml(finalVi)}"</em></div>` : ''}
                    <div class="flex justify-end pt-0.5">
                        <button type="button" onclick="applyVerifiedUserExample('${id}')"
                            class="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-extrabold transition-all">
                            <i class="fa-solid fa-check mr-1"></i>Lưu &amp; Đưa vào SRS
                        </button>
                    </div>
                `;
            } else {
                aiBox.className = 'p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-[11px] space-y-1.5';
                aiBox.innerHTML = `
                    <div class="font-extrabold text-amber-900"><i class="fa-solid fa-triangle-exclamation mr-1 text-amber-600"></i>${escHtml(result.feedbackVi || 'Câu cần chỉnh nhẹ để đúng ngữ pháp hơn:')}</div>
                    <div class="p-2 rounded-lg bg-white border border-amber-200/80 space-y-0.5">
                        <div class="text-[10px] font-bold uppercase text-emerald-700">Gợi ý câu chuẩn:</div>
                        <div class="font-bold text-slate-900 italic">"${escHtml(finalEn)}"</div>
                        ${finalVi ? `<div class="text-[10px] text-slate-500">${escHtml(finalVi)}</div>` : ''}
                    </div>
                    <div class="flex justify-end gap-1.5 pt-0.5">
                        <button type="button" onclick="applyVerifiedUserExample('${id}')"
                            class="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-extrabold transition-all">
                            <i class="fa-solid fa-check mr-1"></i>Dùng câu AI sửa &amp; Vào SRS
                        </button>
                    </div>
                `;
            }
        } catch (err) {
            aiBox.className = 'p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-[11px] text-rose-700';
            aiBox.innerHTML = '<i class="fa-solid fa-wifi mr-1"></i>Không thể kết nối Gemini AI lúc này (kiểm tra mạng hoặc API Key). Bạn vẫn có thể bấm <strong>Lưu câu</strong> để dùng trong Podcast.';
        } finally {
            if (checkBtn) {
                checkBtn.disabled = false;
                checkBtn.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles mr-1"></i>Chấm AI';
            }
        }
    };

    window.applyVerifiedUserExample = function (id) {
        const pending = pendingAiUserExamples[id];
        if (!pending || !pending.en) return;

        const list = getVocabBank();
        const target = list.find(v => v.id === id);
        if (!target) return;

        target.userExampleEn = pending.en;
        target.userExampleVi = pending.vi || '';
        target.userExampleVerified = true;
        delete pendingAiUserExamples[id];

        saveVocabBank(list);
        renderVocabSection();
        if (typeof showToast === 'function') {
            showToast('✅ Đã duyệt chuẩn ngữ pháp! Câu của bạn sẽ tự động xuất hiện trong Hộp ôn SRS.', 'success');
        }
    };

    window.quickVerifyUserExampleFromCard = function (id) {
        window.openVocabUserExampleEditor(id);
        setTimeout(() => window.checkVocabUserExampleWithAI(id), 40);
    };

    window.saveVocabNoteInline = function (id) {
        const ta = document.getElementById(`va-vcard-note-${id}`);
        if (!ta) return;
        const val = ta.value.trim();
        const list = getVocabBank();
        const target = list.find(v => v.id === id);
        if (!target) return;

        target.note = val;
        saveVocabBank(list);

        const dotEl = document.getElementById(`va-vcard-dot-${id}`);
        if (dotEl) dotEl.classList.toggle('hidden', !hasWordBackRichContent(target));

        const saveBtn = document.getElementById(`va-vcard-save-note-${id}`);
        if (saveBtn) {
            const origHtml = saveBtn.innerHTML;
            saveBtn.className = 'px-2.5 py-1 rounded-lg text-[10px] font-extrabold bg-emerald-600 text-white transition-all';
            saveBtn.innerHTML = '<i class="fa-solid fa-check mr-1"></i>Đã lưu';
            setTimeout(() => {
                if (document.getElementById(`va-vcard-save-note-${id}`)) {
                    saveBtn.className = 'px-2.5 py-1 rounded-lg text-[10px] font-extrabold bg-indigo-50 hover:bg-indigo-600 text-indigo-700 hover:text-white border border-indigo-200/80 transition-all';
                    saveBtn.innerHTML = origHtml;
                }
            }, 1400);
        }
    };

    window.fetchVocabCardAIInline = async function (id) {
        const list = getVocabBank();
        const item = list.find(v => v.id === id);
        if (!item) return;

        if (!window.WordDetailService || !window.WordDetailService.getGeminiApiKey || !window.WordDetailService.getGeminiApiKey()) {
            if (typeof openWordDetailModal === 'function') {
                openWordDetailModal(encodeURIComponent(item.en || ''));
            }
            return;
        }

        const slot = document.getElementById(`va-vcard-ai-${id}`);
        if (slot) {
            slot.innerHTML = `
                <div class="py-2 px-3 rounded-xl bg-slate-50 border border-slate-200 text-center text-[11px] font-bold text-indigo-600 flex items-center justify-center gap-1.5">
                    <i class="fa-solid fa-spinner fa-spin"></i>
                    <span>Đang lấy cụm từ & đồng nghĩa từ AI...</span>
                </div>
            `;
        }

        try {
            const offline = window.WordDetailService.getOfflineEntry(item.en);
            await window.WordDetailService.fetchDeepDetailFromAI(item.en, offline);
            if (slot) slot.innerHTML = buildCardBackAiHTML(item);
            const dotEl = document.getElementById(`va-vcard-dot-${id}`);
            if (dotEl) dotEl.classList.toggle('hidden', !hasWordBackRichContent(item));
        } catch (err) {
            if (slot) slot.innerHTML = buildCardBackAiHTML(item);
            if (typeof showToast === 'function') {
                showToast('Không thể kết nối AI lúc này, thử bấm ⓘ Chi tiết để xem lại Key nhé.', 'warning');
            }
        }
    };

    // Tự động làm mới mặt sau thẻ khi người dùng vừa gọi AI từ popup ⓘ Chi tiết
    window.addEventListener('va-word-detail-updated', (e) => {
        const updatedWord = String(e?.detail?.word || '').trim().toLowerCase();
        if (!updatedWord) return;
        const list = getVocabBank();
        const match = list.find(v => String(v.en || '').trim().toLowerCase() === updatedWord);
        if (!match) return;
        const slot = document.getElementById(`va-vcard-ai-${match.id}`);
        if (slot) slot.innerHTML = buildCardBackAiHTML(match);
        const dotEl = document.getElementById(`va-vcard-dot-${match.id}`);
        if (dotEl) dotEl.classList.toggle('hidden', !hasWordBackRichContent(match));
    });

    function injectVocabSubTabsIntoNotebook() {
        const notebookView = document.getElementById('view-notebook');
        if (!notebookView || document.getElementById('notebook-subtabs-bar')) return;

        const firstHeaderBox = notebookView.firstElementChild;
        if (!firstHeaderBox) return;

        const subTabsBar = document.createElement('div');
        subTabsBar.id = 'notebook-subtabs-bar';
        subTabsBar.className = "flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-2.5 rounded-2xl border border-slate-200/90 shadow-2xs";
        subTabsBar.innerHTML = `
            <div class="grid grid-cols-2 gap-1.5 bg-slate-100 p-1 rounded-xl flex-1 max-w-md">
                <button id="nb-subtab-vocab" type="button" onclick="switchNotebookSubTab('vocab')" class="py-2 px-3 rounded-lg text-xs sm:text-sm font-extrabold bg-white text-indigo-600 shadow-2xs transition-all flex items-center justify-center gap-1.5">
                    <i class="fa-solid fa-spell-check text-xs text-amber-500"></i>
                    <span>Từ vựng</span>
                    <span id="nb-tab-vocab-count" class="px-1.5 py-0.2 rounded-full text-[10px] bg-indigo-50 text-indigo-700">0</span>
                </button>
                <button id="nb-subtab-sentences" type="button" onclick="switchNotebookSubTab('sentences')" class="py-2 px-3 rounded-lg text-xs sm:text-sm font-bold text-slate-600 hover:text-slate-900 transition-all flex items-center justify-center gap-1.5">
                    <i class="fa-solid fa-quote-left text-xs"></i>
                    <span>Mẫu câu</span>
                    <span id="nb-tab-sent-count" class="px-1.5 py-0.2 rounded-full text-[10px] bg-slate-200 text-slate-700">0</span>
                </button>
            </div>

            <div id="vocab-toolbar-actions" class="flex flex-wrap items-center gap-2">
                <button type="button" id="toggle-flashcard-btn" onclick="toggleVocabFlashcardMode()" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200/80 transition-all">
                    <i class="fa-solid fa-clone"></i>
                    <span id="toggle-flashcard-text">Luyện Flashcard</span>
                </button>
                <button type="button" onclick="openQuickAddVocabModal()" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200/80 transition-all">
                    <i class="fa-solid fa-plus"></i>
                    <span>Tự thêm</span>
                </button>
            </div>
            <div id="sentence-toolbar-actions" class="hidden flex flex-wrap items-center gap-2">
                <button type="button" onclick="openQuickAddSentenceModal()" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200/80 transition-all">
                    <i class="fa-solid fa-plus"></i>
                    <span>Tự thêm câu</span>
                </button>
            </div>
        `;

        const vocabSection = document.createElement('div');
        vocabSection.id = 'notebook-vocab-section';
        vocabSection.className = "hidden space-y-4";

        firstHeaderBox.insertAdjacentElement('afterend', subTabsBar);
        subTabsBar.insertAdjacentElement('afterend', vocabSection);
        updateCombinedNotebookBadge();
    }

    window.switchNotebookSubTab = function (subTab) {
        currentNotebookSubTab = subTab;
        injectVocabSubTabsIntoNotebook();

        const sentBtn = document.getElementById('nb-subtab-sentences');
        const vocabBtn = document.getElementById('nb-subtab-vocab');
        const sentList = document.getElementById('notebook-list');
        const sentEmpty = document.getElementById('notebook-empty');
        const vocabSection = document.getElementById('notebook-vocab-section');
        const vocabToolbar = document.getElementById('vocab-toolbar-actions');
        const sentToolbar = document.getElementById('sentence-toolbar-actions');

        if (subTab === 'vocab') {
            if (vocabBtn) vocabBtn.className = "py-2 px-3 rounded-lg text-xs sm:text-sm font-extrabold bg-white text-indigo-600 shadow-2xs transition-all flex items-center justify-center gap-1.5";
            if (sentBtn) sentBtn.className = "py-2 px-3 rounded-lg text-xs sm:text-sm font-bold text-slate-600 hover:text-slate-900 transition-all flex items-center justify-center gap-1.5";

            if (sentList) sentList.classList.add('hidden');
            if (sentEmpty) sentEmpty.classList.add('hidden');
            if (vocabSection) vocabSection.classList.remove('hidden');
            if (vocabToolbar) vocabToolbar.classList.remove('hidden');
            if (sentToolbar) sentToolbar.classList.add('hidden');
            renderVocabSection();
        } else {
            if (sentBtn) sentBtn.className = "py-2 px-3 rounded-lg text-xs sm:text-sm font-extrabold bg-white text-indigo-600 shadow-2xs transition-all flex items-center justify-center gap-1.5";
            if (vocabBtn) vocabBtn.className = "py-2 px-3 rounded-lg text-xs sm:text-sm font-bold text-slate-600 hover:text-slate-900 transition-all flex items-center justify-center gap-1.5";

            if (vocabSection) vocabSection.classList.add('hidden');
            if (vocabToolbar) vocabToolbar.classList.add('hidden');
            if (sentToolbar) sentToolbar.classList.remove('hidden');
            if (sentList) sentList.classList.remove('hidden');

            safeRenderSentenceNotebook();
        }
        updateCombinedNotebookBadge();
    };

    window.setVocabFilterMode = function (mode) {
        vocabFilterMode = mode;
        flashcardIndex = 0;
        isFlashcardFlipped = false;
        renderVocabSection();
    };

    // Xác nhận 2 chạm tại chỗ để đánh dấu từ thuộc vĩnh viễn (rút khỏi ôn tập SRS)
    window.markVocabForeverMastered = function (id) {
        const list = getVocabBank();
        const target = list.find(item => item.id === id);
        if (!target) return;

        if (pendingMasterVocabId !== id) {
            pendingMasterVocabId = id;
            clearTimeout(pendingMasterTimer);
            const btn = document.getElementById(`va-vcard-master-${id}`);
            if (btn) {
                btn.className = 'flex-1 py-1.5 px-2 rounded-xl text-[11px] font-extrabold bg-emerald-600 text-white border border-emerald-600 transition-all inline-flex items-center justify-center gap-1 whitespace-nowrap';
                btn.innerHTML = '<i class="fa-solid fa-check text-[10px]"></i><span>Thuộc hẳn?</span>';
            }
            pendingMasterTimer = setTimeout(() => {
                if (pendingMasterVocabId === id) {
                    pendingMasterVocabId = null;
                    const b = document.getElementById(`va-vcard-master-${id}`);
                    if (b) {
                        b.className = 'flex-1 py-1.5 px-2 rounded-xl text-[11px] font-bold bg-emerald-50/70 hover:bg-emerald-100 text-emerald-700 border border-emerald-200/80 transition-all inline-flex items-center justify-center gap-1 whitespace-nowrap';
                        b.innerHTML = '<i class="fa-solid fa-check text-[10px]"></i><span>Đã thuộc</span>';
                    }
                }
            }, 3000);
            return;
        }

        clearTimeout(pendingMasterTimer);
        pendingMasterVocabId = null;
        target.mastered = true;
        target.foreverMastered = true;
        target.reviewStage = Math.max(4, Number(target.reviewStage) || 4);
        target.nextReviewDue = null;

        saveVocabBank(list);
        if (typeof window.syncSrsVocabTabInReview === 'function') {
            window.syncSrsVocabTabInReview();
        }
        if (typeof updateCombinedNotebookBadge === 'function') {
            updateCombinedNotebookBadge();
        }
        renderVocabSection();
        if (typeof showToast === 'function') {
            showToast(`🏆 Đã đánh dấu "${target.en}" thuộc vĩnh viễn (không nhắc ôn SRS nữa).`, "success");
        }
    };

    // Xác nhận 2 chạm tại chỗ để đưa từ về lại Hộp 1
    window.resetVocabToBox1 = function (id) {
        const list = getVocabBank();
        const target = list.find(item => item.id === id);
        if (!target) return;

        if (pendingResetVocabId !== id) {
            pendingResetVocabId = id;
            clearTimeout(pendingResetTimer);
            const btn = document.getElementById(`va-vcard-reset-${id}`);
            if (btn) {
                btn.className = 'flex-1 py-1.5 px-2 rounded-xl text-[11px] font-extrabold bg-amber-500 text-white border border-amber-500 transition-all inline-flex items-center justify-center gap-1';
                btn.innerHTML = '<i class="fa-solid fa-rotate-left text-[10px]"></i><span>Về Hộp 1?</span>';
            }
            pendingResetTimer = setTimeout(() => {
                if (pendingResetVocabId === id) {
                    pendingResetVocabId = null;
                    const b = document.getElementById(`va-vcard-reset-${id}`);
                    if (b) {
                        b.className = 'flex-1 py-1.5 px-2 rounded-xl text-[11px] font-bold bg-amber-50/70 hover:bg-amber-100 text-amber-800 border border-amber-200/80 transition-all inline-flex items-center justify-center gap-1';
                        b.innerHTML = '<i class="fa-solid fa-rotate-left text-[10px]"></i><span>Học lại</span>';
                    }
                }
            }, 3000);
            return;
        }

        clearTimeout(pendingResetTimer);
        pendingResetVocabId = null;
        target.mastered = false;
        target.foreverMastered = false;
        target.reviewStage = 0;
        target.nextReviewDue = null;

        saveVocabBank(list);
        if (typeof window.syncSrsVocabTabInReview === 'function') {
            window.syncSrsVocabTabInReview();
        }
        renderVocabSection();
        if (typeof showToast === 'function') {
            showToast(`↺ Đã đưa "${target.en}" về lại Hộp 1 để học lại.`, "info");
        }
    };

    // Xác nhận xóa 2 chạm tại chỗ
    window.deleteVocabItem = function (id) {
        const currentList = getVocabBank();
        const target = currentList.find(item => item.id === id);
        if (!target) return;

        if (pendingDeleteVocabId !== id) {
            pendingDeleteVocabId = id;
            clearTimeout(pendingDeleteTimer);
            const btn = document.getElementById(`va-vcard-del-${id}`);
            if (btn) {
                btn.className = 'flex-1 py-1.5 px-2 rounded-xl text-[11px] font-extrabold bg-rose-600 text-white border border-rose-600 transition-all inline-flex items-center justify-center gap-1';
                btn.innerHTML = '<i class="fa-solid fa-trash-can text-[10px]"></i><span>Xóa thật?</span>';
            }
            pendingDeleteTimer = setTimeout(() => {
                if (pendingDeleteVocabId === id) {
                    pendingDeleteVocabId = null;
                    const b = document.getElementById(`va-vcard-del-${id}`);
                    if (b) {
                        b.className = 'flex-1 py-1.5 px-2 rounded-xl text-[11px] font-bold bg-rose-50/70 hover:bg-rose-100 text-rose-700 border border-rose-200/80 transition-all inline-flex items-center justify-center gap-1';
                        b.innerHTML = '<i class="fa-regular fa-trash-can text-[10px]"></i><span>Xóa</span>';
                    }
                }
            }, 3000);
            return;
        }

        clearTimeout(pendingDeleteTimer);
        pendingDeleteVocabId = null;
        flippedVocabIds.delete(id);
        const list = currentList.filter(item => item.id !== id);
        saveVocabBank(list);
        if (flashcardIndex >= list.length) flashcardIndex = Math.max(0, list.length - 1);
        renderVocabSection();
        if (typeof showToast === 'function') {
            showToast(`Đã xóa "${target.en}" khỏi Sổ tay.`, "info");
        }
    };

    function autoSpeakActiveFlashcard(delayMs = 80) {
        if (!isFlashcardMode || currentFlashcardDeck.length === 0) return;
        const idx = Math.min(flashcardIndex, currentFlashcardDeck.length - 1);
        const item = currentFlashcardDeck[idx];
        if (!item || !item.id) return;
        setTimeout(() => {
            if (isFlashcardMode) window.speakVocabById(item.id, 'en', null, 0.9);
        }, delayMs);
    }

    window.toggleVocabFlashcardMode = function () {
        isFlashcardMode = !isFlashcardMode;
        flashcardIndex = 0;
        isFlashcardFlipped = false;
        flashcardOrder = null;
        const btnText = document.getElementById('toggle-flashcard-text');
        if (btnText) btnText.innerText = isFlashcardMode ? "Xem dạng Danh sách" : "Luyện Flashcard";
        renderVocabSection();
        if (isFlashcardMode && flashcardMode === 'audio') {
            autoSpeakActiveFlashcard(120);
        }
    };

    window.setFlashcardStudyMode = function (mode) {
        if (!['en_vi', 'vi_en', 'audio'].includes(mode)) return;
        flashcardMode = mode;
        vStoreSet('va_fc_mode', mode);
        isFlashcardFlipped = false;
        renderVocabSection();
        if (mode === 'audio') {
            autoSpeakActiveFlashcard(100);
        }
    };

    window.toggleFlashcardAutoSpeak = function () {
        flashcardAutoSpeak = !flashcardAutoSpeak;
        vStoreSet('va_fc_auto_speak', flashcardAutoSpeak ? '1' : '0');
        renderVocabSection();
        if (typeof showToast === 'function') {
            showToast(flashcardAutoSpeak ? "🔊 Đã bật tự động phát âm khi lật thẻ" : "🔇 Đã tắt tự động phát âm khi lật thẻ", "info");
        }
    };

    window.flipCurrentFlashcard = function () {
        isFlashcardFlipped = !isFlashcardFlipped;
        renderVocabSection();
        if (isFlashcardFlipped && flashcardAutoSpeak) {
            autoSpeakActiveFlashcard(60);
        }
    };

    window.stepFlashcard = function (delta, totalLen) {
        const len = totalLen || currentFlashcardDeck.length;
        if (len <= 0) return;
        flashcardIndex = (flashcardIndex + delta + len) % len;
        isFlashcardFlipped = false;
        renderVocabSection();
        if (flashcardMode === 'audio') {
            autoSpeakActiveFlashcard(100);
        }
    };

    window.shuffleVocabFlashcards = function () {
        const list = getVocabBank().map(v => v.id);
        for (let i = list.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [list[i], list[j]] = [list[j], list[i]];
        }
        flashcardOrder = list;
        flashcardIndex = 0;
        isFlashcardFlipped = false;
        renderVocabSection();
        if (flashcardMode === 'audio') {
            autoSpeakActiveFlashcard(120);
        }
        if (typeof showToast === 'function') {
            showToast("🔀 Đã xáo trộn thứ tự thẻ Flashcard!", "info");
        }
    };

    document.addEventListener('keydown', (e) => {
        if (!isFlashcardMode || currentNotebookSubTab !== 'vocab') return;
        const nbView = document.getElementById('view-notebook');
        if (!nbView || nbView.classList.contains('hidden')) return;
        if (currentFlashcardDeck.length === 0) return;

        const tag = (document.activeElement && document.activeElement.tagName || '').toUpperCase();
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag) || (document.activeElement && document.activeElement.isContentEditable)) return;
        if (document.getElementById('quick-add-vocab-modal') || document.getElementById('quick-add-sentence-modal')) return;

        if (e.code === 'Space' || e.key === ' ') {
            e.preventDefault();
            window.flipCurrentFlashcard();
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            window.stepFlashcard(-1, currentFlashcardDeck.length);
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            window.stepFlashcard(1, currentFlashcardDeck.length);
        } else if (e.key === 'r' || e.key === 'R') {
            if (flashcardMode === 'vi_en' && !isFlashcardFlipped) return;
            e.preventDefault();
            autoSpeakActiveFlashcard(0);
        }
    });

    window.speakVocabById = function (vocabId, field, btnEl, rate = 0.9) {
        const item = getVocabBank().find(v => v.id === vocabId);
        if (!item) return;
        let textToSpeak = item.en || '';
        if (field === 'example') textToSpeak = item.exampleEn || '';
        else if (field === 'userExample') textToSpeak = item.userExampleEn || '';
        if (textToSpeak && typeof speakText === 'function') {
            speakText(textToSpeak, btnEl, rate);
        }
    };

    let vocabSearchQuery = '';
    let vocabLevelFilter = 'all';
    let vocabLetterFilter = 'all';
    let isVocabFilterOpen = false;

    function getFilteredVocabList(allVocab) {
        const qTrimmed = String(vocabSearchQuery || '').trim();
        const qNorm = qTrimmed
            ? (typeof removeVietnameseTones === 'function' ? removeVietnameseTones(qTrimmed) : qTrimmed.toLowerCase())
            : '';

        return allVocab.filter(v => {
            const boxNum = getVocabSrsBox(v);
            if (vocabFilterMode === 'starred' && !v.starred) return false;
            if (vocabFilterMode === 'custom' && isSystemVocabItem(v)) return false;
            if (vocabFilterMode === 'learning' && boxNum >= 4) return false;
            if (vocabFilterMode === 'due' && !isVocabDueForReview(v)) return false;
            if (vocabFilterMode === 'mastered' && boxNum < 4) return false;
            if (!isFlashcardMode && vocabLevelFilter !== 'all') {
                const itemLvl = String(v.level || 'A2').toUpperCase();
                if (itemLvl !== vocabLevelFilter) return false;
            }
            if (!isFlashcardMode && vocabLetterFilter !== 'all') {
                const firstChar = String(v.en || '').trim().charAt(0).toUpperCase();
                if (firstChar !== vocabLetterFilter) return false;
            }
            if (!isFlashcardMode && qNorm) {
                const enNorm = String(v.en || '').toLowerCase();
                const viNorm = typeof removeVietnameseTones === 'function' ? removeVietnameseTones(v.vi || '') : String(v.vi || '').toLowerCase();
                const uexNorm = String(v.userExampleEn || '').toLowerCase();
                const noteNorm = typeof removeVietnameseTones === 'function' ? removeVietnameseTones(v.note || '') : String(v.note || '').toLowerCase();
                if (!enNorm.includes(qNorm) && !viNorm.includes(qNorm) && !uexNorm.includes(qNorm) && !noteNorm.includes(qNorm)) return false;
            }
            return true;
        });
    }

    // Mở Podcast Sổ tay thuần tiếng Anh (Từ -> Ví dụ chuẩn -> Câu của tôi)
    window.openVocabNotebookPodcast = function () {
        const allVocab = getVocabBank();
        const filtered = getFilteredVocabList(allVocab);
        const mapped = filtered
            .map(v => ({
                id: v.id,
                vi: v.vi || '',
                sampleCasual: v.en || '',
                ipa: v.ipa || '',
                exampleEn: v.exampleEn || '',
                exampleVi: v.exampleVi || '',
                userExampleEn: v.userExampleEn || ''
            }))
            .filter(v => v.sampleCasual);

        if (mapped.length === 0) {
            if (typeof showToast === 'function') showToast('Không có từ vựng nào trong bộ lọc hiện tại để phát Podcast.', 'info');
            return;
        }

        const filterLabels = {
            all: 'Tất cả từ',
            starred: 'Từ đã ghim ⭐',
            custom: 'Từ tự thêm ✏️',
            learning: 'Từ đang học',
            due: 'Từ đến hạn ôn',
            mastered: 'Từ đã thuộc'
        };
        const titleLabel = `${filterLabels[vocabFilterMode] || 'Từ vựng'} (${mapped.length} từ)`;

        if (typeof openAudioDrillModal === 'function') {
            openAudioDrillModal({
                title: titleLabel,
                list: mapped,
                startIndex: 0,
                initialMode: 'shadowing',
                continuousLoop: true,
                isVocabMode: true,
                isNotebookMode: true
            });
        }
    };

    window.toggleVocabFilterPanel = function () {
        isVocabFilterOpen = !isVocabFilterOpen;
        renderVocabSection();
    };

    window.setVocabSavedSearch = function (val) {
        vocabSearchQuery = String(val || '');
        renderVocabSection(true);
    };

    window.clearVocabSavedSearch = function () {
        vocabSearchQuery = '';
        const inp = document.getElementById('vocab-saved-search-input');
        if (inp) {
            inp.value = '';
            inp.focus();
        }
        renderVocabSection(true);
    };

    window.openAddFromNotebookSearch = function () {
        if (typeof openQuickAddVocabModal !== 'function') return;
        openQuickAddVocabModal(null);
        const q = String(vocabSearchQuery || '').trim();
        if (q && /^[a-zA-Z\s'-]+$/.test(q)) {
            setTimeout(() => {
                const enInput = document.getElementById('custom-vocab-en');
                if (enInput && !enInput.value) {
                    enInput.value = q;
                    if (typeof autoPreviewModalIPA === 'function') autoPreviewModalIPA(q);
                }
            }, 30);
        }
    };

    window.setVocabLevelFilter = function (lvl) {
        vocabLevelFilter = lvl || 'all';
        flashcardIndex = 0;
        isFlashcardFlipped = false;
        renderVocabSection();
    };

    window.setVocabLetterFilter = function (letter) {
        vocabLetterFilter = letter || 'all';
        flashcardIndex = 0;
        isFlashcardFlipped = false;
        renderVocabSection();
    };

    
    function showVaConfirmModal(opts = {}) {
        return new Promise((resolve) => {
            document.getElementById('va-custom-confirm-modal')?.remove();
            const tone = opts.tone === 'amber' ? 'amber' : 'indigo';
            const title = opts.title || 'Xác nhận';
            const message = opts.message || '';
            const note = opts.note || '';
            const items = Array.isArray(opts.items) ? opts.items : [];
            const confirmText = opts.confirmText || 'Đồng ý';
            const cancelText = opts.cancelText || 'Hủy';
            const iconClass = opts.icon || (tone === 'amber' ? 'fa-wand-magic-sparkles' : 'fa-circle-question');

            const headerBg = tone === 'amber'
                ? 'bg-gradient-to-r from-amber-500 to-orange-500'
                : 'bg-gradient-to-r from-indigo-600 to-violet-600';
            const btnPrimary = tone === 'amber'
                ? 'bg-amber-600 hover:bg-amber-700 text-white shadow-sm'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm';

            const itemsHtml = items.length ? `
                <div class="mt-3 max-h-48 overflow-y-auto space-y-1.5 rounded-2xl bg-slate-50 border border-slate-200/80 p-2.5">
                    ${items.map(it => `
                        <div class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-white border border-slate-200/70 text-xs">
                            <span class="font-bold text-slate-700 truncate">${escHtml(it.from || '')}</span>
                            <span class="text-slate-400 shrink-0"><i class="fa-solid fa-arrow-right text-[10px]"></i></span>
                            <span class="font-extrabold ${tone === 'amber' ? 'text-amber-700 bg-amber-50 border-amber-200/80' : 'text-indigo-700 bg-indigo-50 border-indigo-200/80'} px-2 py-0.5 rounded-lg border truncate">${escHtml(it.to || '')}</span>
                        </div>
                    `).join('')}
                    ${opts.extraCount > 0 ? `<p class="text-[11px] text-slate-500 text-center pt-1 font-medium">...và ${opts.extraCount} thẻ khác</p>` : ''}
                </div>
            ` : '';

            const overlay = document.createElement('div');
            overlay.id = 'va-custom-confirm-modal';
            overlay.className = 'fixed inset-0 z-[10050] bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in';
            overlay.innerHTML = `
                <div class="bg-white w-full max-w-sm rounded-3xl shadow-2xl border border-slate-200/80 overflow-hidden" role="dialog" aria-modal="true">
                    <div class="${headerBg} px-5 py-4 text-white flex items-center gap-3">
                        <span class="w-9 h-9 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
                            <i class="fa-solid ${iconClass} text-base"></i>
                        </span>
                        <h3 class="font-extrabold text-[15px] leading-snug">${escHtml(title)}</h3>
                    </div>
                    <div class="p-5">
                        ${message ? `<p class="text-[13.5px] text-slate-700 leading-relaxed whitespace-pre-line">${escHtml(message)}</p>` : ''}
                        ${itemsHtml}
                        ${note ? `<p class="mt-3 text-[12px] text-slate-500 bg-slate-50 rounded-xl px-3 py-2 border border-slate-100 leading-relaxed">${escHtml(note)}</p>` : ''}
                        <div class="mt-5 flex items-center justify-end gap-2.5">
                            <button type="button" data-va-confirm="cancel"
                                class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-all cursor-pointer">
                                ${escHtml(cancelText)}
                            </button>
                            <button type="button" data-va-confirm="ok"
                                class="px-4 py-2.5 rounded-xl ${btnPrimary} font-extrabold text-xs transition-all cursor-pointer">
                                ${escHtml(confirmText)}
                            </button>
                        </div>
                    </div>
                </div>
            `;

            const close = (val) => {
                document.removeEventListener('keydown', onKey);
                overlay.remove();
                resolve(val);
            };
            const onKey = (e) => { if (e.key === 'Escape') close(false); };

            overlay.addEventListener('click', (e) => { if (e.target === overlay) close(false); });
            overlay.querySelector('[data-va-confirm="cancel"]')?.addEventListener('click', () => close(false));
            overlay.querySelector('[data-va-confirm="ok"]')?.addEventListener('click', () => close(true));
            document.addEventListener('keydown', onKey);
            document.body.appendChild(overlay);
        });
    }
    window.vaConfirmModal = showVaConfirmModal;

    window.runVocabBankCleanupFromUI = function () {
        if (!window.VA_STORAGE || !window.VA_STORAGE.vocab || typeof window.VA_STORAGE.vocab.auditAndCleanupBank !== 'function') {
            return;
        }
        const preview = window.VA_STORAGE.vocab.auditAndCleanupBank(true);
        if (!preview || !preview.changes || preview.changes.length === 0) {
            if (typeof showToast === 'function') showToast('Sổ tay từ vựng của bạn đã sạch chuẩn rồi!', 'info');
            return;
        }

        const existingModal = document.getElementById('va-vocab-cleanup-modal');
        if (existingModal) existingModal.remove();

        const changes = preview.changes;
        const count = changes.length;

        const rowsHTML = changes.map((c, i) => {
            const cardId = String(c.id || `chg_${i}`);
            const targetText = c.type === 'merged_duplicate' ? (c.into || c.to) : c.to;
            const badgeText = c.type === 'merged_duplicate' ? `Gộp → ${targetText}` : targetText;
            return `
                <label class="va-cleanup-row flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-white border border-slate-200/80 hover:border-amber-300 cursor-pointer select-none transition-all">
                    <input type="checkbox" checked value="${escHtml(cardId)}"
                        class="va-cleanup-chk w-4 h-4 rounded accent-amber-600 shrink-0 cursor-pointer" />
                    <div class="flex-1 min-w-0 flex items-center justify-between gap-2 text-sm">
                        <span class="font-extrabold text-slate-800 truncate">${escHtml(c.from)}</span>
                        <i class="fa-solid fa-arrow-right text-slate-400 text-xs shrink-0"></i>
                        <span class="px-2.5 py-0.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 font-extrabold text-xs shrink-0">${escHtml(badgeText)}</span>
                    </div>
                </label>
            `;
        }).join('');

        const modal = document.createElement('div');
        modal.id = 'va-vocab-cleanup-modal';
        modal.className = 'fixed inset-0 z-[9995] bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4';
        modal.addEventListener('click', (ev) => {
            if (ev.target === modal) modal.remove();
        });

        modal.innerHTML = `
            <div class="bg-white rounded-3xl max-w-md w-full border border-slate-200 shadow-2xl overflow-hidden animate-fade-in">
                <div class="px-5 py-4 text-white flex items-center justify-between gap-3"
                     style="background: linear-gradient(120deg, #f59e0b 0%, #ea580c 100%);">
                    <div class="flex items-center gap-3 min-w-0">
                        <span class="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                            <i class="fa-solid fa-broom text-sm"></i>
                        </span>
                        <h3 class="font-extrabold text-base sm:text-lg leading-snug truncate">
                            Chuẩn hóa ${count} thẻ trong Sổ tay?
                        </h3>
                    </div>
                    <button type="button" onclick="document.getElementById('va-vocab-cleanup-modal')?.remove()"
                        class="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center shrink-0 cursor-pointer" title="Đóng">
                        <i class="fa-solid fa-xmark text-xs"></i>
                    </button>
                </div>

                <div class="p-5 space-y-3.5">
                    <div class="flex items-center justify-between gap-2">
                        <p class="text-xs sm:text-sm font-semibold text-slate-700 leading-snug">
                            Tích chọn thẻ muốn chuẩn hóa (bỏ tích để giữ nguyên):
                        </p>
                        ${count > 1 ? `
                            <button id="va-cleanup-toggle-all" type="button"
                                class="shrink-0 text-[11px] font-extrabold text-amber-700 hover:underline cursor-pointer">
                                Bỏ chọn hết
                            </button>
                        ` : ''}
                    </div>

                    <div class="max-h-60 overflow-y-auto space-y-2 p-2.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                        ${rowsHTML}
                    </div>

                    <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 text-[11px] sm:text-xs text-slate-600 leading-relaxed">
                        Hệ thống tự giữ Hộp SRS cao nhất, đồng bộ IPA chuẩn và giữ nguyên câu tự đặt của bạn. Thẻ bị bỏ tích sẽ được giữ nguyên và không nhắc lại.
                    </div>

                    <div class="flex items-center justify-end gap-2.5 pt-1">
                        <button type="button" onclick="document.getElementById('va-vocab-cleanup-modal')?.remove()"
                            class="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-all cursor-pointer">
                            Để sau
                        </button>
                        <button id="va-vocab-cleanup-confirm-btn" type="button"
                            class="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold text-white bg-amber-600 hover:bg-amber-700 shadow-sm transition-all cursor-pointer">
                            Dọn &amp; Gộp (${count} thẻ)
                        </button>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        const checkboxes = Array.from(modal.querySelectorAll('.va-cleanup-chk'));
        const confirmBtn = document.getElementById('va-vocab-cleanup-confirm-btn');
        const toggleAllBtn = document.getElementById('va-cleanup-toggle-all');

        const syncSelectionUI = () => {
            const checkedCount = checkboxes.filter(cb => cb.checked).length;
            checkboxes.forEach(cb => {
                const row = cb.closest('.va-cleanup-row');
                if (row) row.classList.toggle('opacity-55', !cb.checked);
            });
            if (toggleAllBtn) {
                toggleAllBtn.textContent = checkedCount === checkboxes.length ? 'Bỏ chọn hết' : 'Chọn tất cả';
            }
            if (confirmBtn) {
                if (checkedCount === 0) {
                    confirmBtn.textContent = 'Giữ nguyên & Ẩn nhắc nhở';
                    confirmBtn.className = 'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold text-white bg-slate-600 hover:bg-slate-700 shadow-sm transition-all cursor-pointer';
                } else {
                    confirmBtn.textContent = `Dọn & Gộp (${checkedCount} thẻ)`;
                    confirmBtn.className = 'px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold text-white bg-amber-600 hover:bg-amber-700 shadow-sm transition-all cursor-pointer';
                }
            }
        };

        checkboxes.forEach(cb => cb.addEventListener('change', syncSelectionUI));
        toggleAllBtn?.addEventListener('click', () => {
            const allChecked = checkboxes.every(cb => cb.checked);
            checkboxes.forEach(cb => { cb.checked = !allChecked; });
            syncSelectionUI();
        });

        confirmBtn?.addEventListener('click', () => {
            const selectedIds = checkboxes.filter(cb => cb.checked).map(cb => cb.value);
            const skipUnselectedIds = checkboxes.filter(cb => !cb.checked).map(cb => cb.value);
            modal.remove();

            const applied = window.VA_STORAGE.vocab.auditAndCleanupBank(false, {
                selectedIds,
                skipUnselectedIds
            });
            updateCombinedNotebookBadge();
            renderVocabSection();
            if (typeof showToast === 'function') {
                if (selectedIds.length === 0) {
                    showToast(`👍 Đã giữ nguyên ${skipUnselectedIds.length} thẻ và ẩn nhắc nhở chuẩn hóa.`, 'info');
                } else if (skipUnselectedIds.length > 0) {
                    showToast(`✅ Đã chuẩn hóa/gộp ${applied.normalizedCount + applied.mergedCount} thẻ & giữ nguyên ${skipUnselectedIds.length} thẻ!`, 'success');
                } else {
                    showToast(`✅ Đã chuẩn hóa ${applied.normalizedCount} thẻ & gộp ${applied.mergedCount} thẻ trùng!`, 'success');
                }
            }
        });
    };

    function renderVocabSection(keepFocus = false) {
        const container = document.getElementById('notebook-vocab-section');
        if (!container) return;

        const allVocab = getVocabBank();
        if (allVocab.length === 0) {
            container.innerHTML = `
                <div class="bg-white rounded-3xl border border-slate-200 p-10 sm:p-12 text-center space-y-3">
                    <div class="w-16 h-16 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center mx-auto text-2xl">
                        <i class="fa-solid fa-spell-check"></i>
                    </div>
                    <h3 class="font-extrabold text-slate-800 text-lg">Kho từ vựng của bạn đang trống</h3>
                    <p class="text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
                        Bạn có thể bấm nút <strong>Từ điển 3K</strong> hoặc <strong>+ Tự thêm</strong> ở trên để bắt đầu lưu từ vựng nhé!
                    </p>
                </div>
            `;
            return;
        }

        const starredCount = allVocab.filter(v => Boolean(v.starred)).length;
        const customCount = allVocab.filter(v => !isSystemVocabItem(v)).length;
        const dueCount = allVocab.filter(v => isVocabDueForReview(v)).length;
        const learningCount = allVocab.filter(v => getVocabSrsBox(v) < 4).length;
        const masteredCount = allVocab.filter(v => getVocabSrsBox(v) >= 4).length;
        const filtered = getFilteredVocabList(allVocab);

        const starredBtnHTML = `
            <button type="button" onclick="setVocabFilterMode('starred')" class="px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all ${vocabFilterMode === 'starred' ? 'bg-amber-500 text-white' : 'bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100'}">
                ⭐ Đã ghim (${starredCount})
            </button>
        `;

        const customBtnHTML = `
    <button type="button" onclick="setVocabFilterMode('custom')" class="px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all ${vocabFilterMode === 'custom' ? 'bg-purple-600 text-white' : 'bg-purple-50 text-purple-700 border border-purple-200 hover:bg-purple-100'}">
        ✏️ Tự thêm (${customCount})
    </button>
`;
        const dueBtnHTML = dueCount > 0 ? `
            <button type="button" onclick="setVocabFilterMode('due')" class="px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all ${vocabFilterMode === 'due' ? 'bg-rose-600 text-white' : 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100'}">
                ⏰ Cần ôn lại (${dueCount})
            </button>
        ` : '';

        const masteredPercent = allVocab.length > 0 ? Math.round((masteredCount / allVocab.length) * 100) : 0;
        const availableLetters = new Set(allVocab.map(v => String(v.en || '').trim().charAt(0).toUpperCase()).filter(c => /^[A-Z]$/.test(c)));
        const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
        const levels = ['all', 'A1', 'A2', 'B1', 'B2', 'C1'];

        const levelPillsHTML = levels.map(lvl => {
            const active = vocabLevelFilter === lvl;
            return `<button type="button" onclick="setVocabLevelFilter('${lvl}')" class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition-all ${active ? 'bg-indigo-600 text-white shadow-2xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">${lvl === 'all' ? 'Mọi trình độ' : lvl}</button>`;
        }).join('');

        const alphaBarHTML = `
            <div class="flex flex-nowrap sm:flex-wrap items-center gap-1 pt-2 pb-1 border-t border-slate-100 overflow-x-auto sm:overflow-visible [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                <button type="button" onclick="setVocabLetterFilter('all')" class="shrink-0 px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition-all ${vocabLetterFilter === 'all' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">A–Z</button>
                ${alphabet.map(ch => {
                    const hasWords = availableLetters.has(ch);
                    const active = vocabLetterFilter === ch;
                    const cls = active
                        ? 'bg-indigo-600 text-white shadow-2xs'
                        : hasWords
                            ? 'bg-slate-50 text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 border border-slate-200/70'
                            : 'text-slate-300 cursor-default';
                    return `<button type="button" ${hasWords ? `onclick="setVocabLetterFilter('${ch}')"` : 'disabled'} class="shrink-0 w-7 h-7 rounded-lg text-[11px] font-bold flex items-center justify-center transition-all ${cls}">${ch}</button>`;
                }).join('')}
            </div>
        `;

        const activeFilterCount =
            (vocabFilterMode !== 'all' ? 1 : 0) +
            (vocabLevelFilter !== 'all' ? 1 : 0) +
            (vocabLetterFilter !== 'all' ? 1 : 0);

        const filterBarHTML = isFlashcardMode ? `
            <div class="flex flex-wrap items-center justify-between gap-2 bg-white px-4 py-3 rounded-2xl border border-slate-200/80">
                <div class="flex flex-wrap items-center gap-1.5">
                    <button type="button" onclick="setVocabFilterMode('all')" class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${vocabFilterMode === 'all' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">Tất cả (${allVocab.length})</button>
                    ${starredBtnHTML}
                    ${customBtnHTML}
                    <button type="button" onclick="setVocabFilterMode('learning')" class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${vocabFilterMode === 'learning' ? 'bg-indigo-600 text-white' : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'}">Đang học (${learningCount})</button>
                    ${dueBtnHTML}
                    <button type="button" onclick="setVocabFilterMode('mastered')" class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${vocabFilterMode === 'mastered' ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'}">Đã thuộc (${masteredCount})</button>
                </div>
                <button type="button" onclick="shuffleVocabFlashcards()" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200/80 transition-all">
                    <i class="fa-solid fa-shuffle text-[11px]"></i>
                    <span>Xáo trộn thẻ</span>
                </button>
            </div>
        ` : `
            <div class="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200/90 shadow-2xs space-y-2.5">
                <!-- TẦNG 1: THANH TÌM KIẾM + NÚT BỘ LỌC -->
                <div class="flex items-center gap-2">
                    <div class="relative flex-1 min-w-0">
                        <i class="fa-solid fa-magnifying-glass text-slate-400 text-xs absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"></i>
                        <input id="vocab-saved-search-input" type="text" value="${vocabSearchQuery.replace(/"/g, '&quot;')}" oninput="setVocabSavedSearch(this.value)" placeholder="Tìm trong ${allVocab.length} từ đã lưu..." class="w-full pl-9 pr-8 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-medium text-slate-700 outline-none focus:bg-white focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all" />
                        <button id="vocab-saved-search-clear-btn" type="button" onclick="clearVocabSavedSearch()" class="${vocabSearchQuery ? '' : 'hidden'} w-6 h-6 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 flex items-center justify-center absolute right-2 top-1/2 -translate-y-1/2" title="Xóa từ khóa"><i class="fa-solid fa-xmark text-xs"></i></button>
                    </div>
                    <button type="button" onclick="toggleVocabFilterPanel()" class="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold border transition-all ${isVocabFilterOpen || activeFilterCount > 0 ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs' : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'}" title="Mở / Đóng bộ lọc nâng cao">
                        <i class="fa-solid fa-sliders text-[11px]"></i>
                        <span>Lọc</span>
                        ${activeFilterCount > 0 ? `<span class="px-1.5 py-0.2 rounded-full text-[10px] font-black bg-white text-indigo-700">${activeFilterCount}</span>` : ''}
                    </button>
                </div>

                <!-- TẦNG 2: THANH TIẾN ĐỘ + NÚT NGHE THỤ ĐỘNG (PODCAST THUẦN TIẾNG ANH) -->
                <div class="flex items-center gap-2.5 text-[11px] font-semibold text-slate-500">
                    <span class="whitespace-nowrap">Tiến độ: <strong class="text-slate-800">${masteredCount}/${allVocab.length}</strong> đã thuộc (${masteredPercent}%)</span>
                    <div class="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden min-w-[40px]">
                        <div class="h-full rounded-full bg-emerald-500 transition-all duration-300" style="width: ${masteredPercent}%"></div>
                    </div>
                    <button type="button" onclick="openVocabNotebookPodcast()" class="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-extrabold bg-indigo-50 hover:bg-indigo-600 text-indigo-700 hover:text-white border border-indigo-200/80 transition-all" title="Phát lặp liên tục danh sách đang hiển thị">
                        <i class="fa-solid fa-headphones text-[10px]"></i>
                        <span>Nghe thụ động</span>
                    </button>
                </div>

                <!-- TẦNG 3: BỘ LỌC NÂNG CAO -->
                <div class="${isVocabFilterOpen ? 'space-y-2.5 pt-2.5 border-t border-slate-100' : 'hidden'}">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <div class="flex flex-wrap items-center gap-1.5">
                            <button type="button" onclick="setVocabFilterMode('all')" class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${vocabFilterMode === 'all' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">Tất cả (${allVocab.length})</button>
                            ${starredBtnHTML}
                            ${customBtnHTML}
                            <button type="button" onclick="setVocabFilterMode('learning')" class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${vocabFilterMode === 'learning' ? 'bg-indigo-600 text-white' : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'}">Đang học (${learningCount})</button>
                            ${dueBtnHTML}
                            <button type="button" onclick="setVocabFilterMode('mastered')" class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${vocabFilterMode === 'mastered' ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'}">Đã thuộc (${masteredCount})</button>
                        </div>
                        <div class="flex flex-wrap items-center gap-1">
                            ${levelPillsHTML}
                        </div>
                    </div>
                    ${alphaBarHTML}
                </div>
            </div>
        `;

        const auditInfo = (!isFlashcardMode && window.VA_STORAGE && window.VA_STORAGE.vocab && typeof window.VA_STORAGE.vocab.auditAndCleanupBank === 'function')
            ? window.VA_STORAGE.vocab.auditAndCleanupBank(true)
            : null;
        const cleanupBannerHTML = (auditInfo && auditInfo.changes && auditInfo.changes.length > 0) ? (() => {
            const previewItems = auditInfo.changes.slice(0, 3).map(c =>
                c.type === 'merged_duplicate'
                    ? `<strong>${escHtml(c.from)}</strong> → gộp vào <strong>${escHtml(c.into)}</strong>`
                    : `<strong>${escHtml(c.from)}</strong> → <strong>${escHtml(c.to)}</strong>`
            ).join(', ');
            const extraCount = auditInfo.changes.length - 3;
            return `
                <div id="va-vocab-cleanup-banner" class="bg-amber-50/90 border border-amber-200/90 rounded-2xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs">
                    <div class="flex items-start gap-2.5 min-w-0">
                        <span class="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 mt-0.5">
                            <i class="fa-solid fa-broom"></i>
                        </span>
                        <div class="min-w-0 space-y-0.5">
                            <p class="font-extrabold text-amber-950">Phát hiện ${auditInfo.changes.length} thẻ biến thể / trùng họ cần chuẩn hóa</p>
                            <p class="text-[11px] text-amber-900/90 leading-relaxed">
                                ${previewItems}${extraCount > 0 ? ` và ${extraCount} thẻ khác` : ''}. Chuẩn hóa sẽ giữ nguyên Hộp SRS cao nhất &amp; câu bạn đã đặt.
                            </p>
                        </div>
                    </div>
                    <button type="button" onclick="window.runVocabBankCleanupFromUI()"
                        class="shrink-0 px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-extrabold text-xs shadow-2xs transition-all cursor-pointer inline-flex items-center justify-center gap-1.5">
                        <i class="fa-solid fa-wand-magic-sparkles text-[11px]"></i>
                        <span>Dọn &amp; Gộp ngay</span>
                    </button>
                </div>
            `;
        })() : '';

        const mountVocabList = (resultsHTML) => {
            const existingInput = document.getElementById('vocab-saved-search-input');
            const existingResultsSlot = document.getElementById('vocab-cards-results-slot');
            if (keepFocus && !isFlashcardMode && existingInput && existingResultsSlot) {
                existingResultsSlot.innerHTML = resultsHTML;
                const clearBtn = document.getElementById('vocab-saved-search-clear-btn');
                if (clearBtn) clearBtn.classList.toggle('hidden', !vocabSearchQuery);
                return;
            }
            container.innerHTML = `
                <div id="vocab-filter-bar-slot">${filterBarHTML}</div>
                ${cleanupBannerHTML}
                <div id="vocab-cards-results-slot">${resultsHTML}</div>
            `;
        };

        if (filtered.length === 0) {
            mountVocabList(`
                <div class="bg-white rounded-3xl border border-slate-200 p-8 text-center text-xs sm:text-sm text-slate-500">
                    Không có từ vựng nào ở mục này.
                </div>
            `);
            return;
        }

        // CHẾ ĐỘ FLASHCARD LẬT THẺ (ĐỒNG BỘ CÂU CỦA TÔI + GHI CHÚ RIÊNG Ở MẶT SAU)
        if (isFlashcardMode) {
            const deck = Array.isArray(flashcardOrder)
                ? [...filtered].sort((a, b) => {
                    const ia = flashcardOrder.indexOf(a.id);
                    const ib = flashcardOrder.indexOf(b.id);
                    return (ia === -1 ? 99999 : ia) - (ib === -1 ? 99999 : ib);
                })
                : filtered;

            currentFlashcardDeck = deck;
            const idx = Math.min(flashcardIndex, deck.length - 1);
            const item = deck[idx];
            const visualIcon = item.emoji || suggestVisualEmoji(item.en, item.vi);

            const coreHit = lookupCoreDictionary(item.en);
            const posVal = item.pos || (coreHit && coreHit.pos) || '';
            const posBadgeHTML = posVal
                ? `<span class="px-2 py-0.5 rounded-lg text-[11px] font-bold bg-slate-100 text-slate-600 border border-slate-200/80">${posVal}</span>`
                : '';

            const modeBtnCls = (m) => flashcardMode === m
                ? 'px-3 py-1.5 rounded-xl text-xs font-extrabold bg-indigo-600 text-white shadow-2xs transition-all'
                : 'px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-white hover:text-indigo-700 transition-all';

            const studyModeBarHTML = `
                <div class="max-w-xl mx-auto flex flex-wrap items-center justify-between gap-2 bg-white px-3.5 py-2.5 rounded-2xl border border-slate-200/90 shadow-2xs">
                    <div class="inline-flex items-center gap-1 bg-slate-100 p-1 rounded-xl flex-wrap">
                        <button type="button" onclick="setFlashcardStudyMode('en_vi')" class="${modeBtnCls('en_vi')}">Anh → Việt</button>
                        <button type="button" onclick="setFlashcardStudyMode('vi_en')" class="${modeBtnCls('vi_en')}">Việt → Anh</button>
                        <button type="button" onclick="setFlashcardStudyMode('audio')" class="${modeBtnCls('audio')}"><i class="fa-solid fa-headphones mr-1 text-[11px]"></i>Nghe → Đoán</button>
                    </div>
                    <button type="button" onclick="toggleFlashcardAutoSpeak()"
                        class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-all ${flashcardAutoSpeak ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100' : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'}">
                        <i class="fa-solid ${flashcardAutoSpeak ? 'fa-volume-high' : 'fa-volume-xmark'} text-[11px]"></i>
                        <span>Tự đọc khi lật</span>
                    </button>
                </div>
            `;

            let frontFaceHTML = '';
            if (flashcardMode === 'vi_en') {
                frontFaceHTML = `
                    <div class="text-3xl mb-1">${visualIcon}</div>
                    <span class="text-[11px] font-bold uppercase tracking-wider text-indigo-500">Mặt trước (Việt → Anh) — Tự bật ra từ tiếng Anh</span>
                    <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">${escHtml(item.vi)}</h3>
                    <p class="text-[11px] text-slate-400 mt-2">Chạm thẻ để lật xem từ tiếng Anh, phiên âm &amp; ví dụ</p>
                `;
            } else if (flashcardMode === 'audio') {
                frontFaceHTML = `
                    <span class="text-[11px] font-bold uppercase tracking-wider text-indigo-500">Mặt trước (Nghe → Đoán) — Nghe kỹ &amp; đoán từ</span>
                    <button type="button" onclick="event.stopPropagation(); speakVocabById('${item.id}', 'en', this, 0.9)"
                        class="mt-2 w-16 h-16 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-200 flex items-center justify-center text-2xl transition-all active:scale-95">
                        <i class="fa-solid fa-volume-high"></i>
                    </button>
                    <div class="mt-2">
                        <button type="button" onclick="event.stopPropagation(); speakVocabById('${item.id}', 'en', this, 0.72)"
                            class="px-3 py-1 rounded-lg text-[11px] font-bold bg-white hover:bg-indigo-50 text-indigo-600 border border-indigo-200 transition-all">
                            <i class="fa-solid fa-gauge-simple-low mr-1"></i>Nghe chậm
                        </button>
                    </div>
                    <p class="text-[11px] text-slate-400 mt-1.5">Chạm khoảng trống trên thẻ để lật kiểm tra từ &amp; nghĩa</p>
                `;
            } else {
                frontFaceHTML = `
                    <div class="text-3xl mb-1">${visualIcon}</div>
                    <span class="text-[11px] font-bold uppercase tracking-wider text-indigo-500">Mặt trước (Anh → Việt) — Tự nhẩm cách đọc &amp; nghĩa</span>
                    <h3 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">${escHtml(item.en)}</h3>
                    <p class="text-[11px] text-slate-400 mt-2">Chạm thẻ để lật kiểm tra phiên âm IPA &amp; nghĩa</p>
                `;
            }

            const exampleBlockHTML = item.exampleEn ? `
                <div class="mt-2 pt-2.5 border-t border-emerald-200/80 text-xs text-slate-600 w-full max-w-md flex items-center justify-center gap-2.5">
                    <div class="text-center">
                        <p class="font-semibold text-slate-800 italic">"${escHtml(item.exampleEn)}"</p>
                        ${item.exampleVi ? `<p class="text-[11px] text-slate-500 mt-0.5">${escHtml(item.exampleVi)}</p>` : ''}
                    </div>
                    <button type="button" onclick="event.stopPropagation(); speakVocabById('${item.id}', 'example', this, 0.92)" class="w-8 h-8 rounded-full bg-white text-emerald-600 hover:bg-emerald-600 hover:text-white border border-emerald-200 shadow-2xs flex items-center justify-center shrink-0 transition-all" title="Nghe câu ví dụ">
                        <i class="fa-solid fa-volume-high text-xs"></i>
                    </button>
                </div>
            ` : '';

            const userExBlockHTML = (item.userExampleEn && String(item.userExampleEn).trim()) ? `
                <div class="mt-2 px-3 py-2 rounded-xl bg-indigo-50/90 border border-indigo-200/80 text-xs text-indigo-900 w-full max-w-md flex items-center justify-between gap-2 text-left">
                    <div class="min-w-0">
                        <span class="font-extrabold text-indigo-600 text-[10px] uppercase">Câu của tôi:</span>
                        <p class="font-semibold italic text-slate-800">"${escHtml(item.userExampleEn)}"</p>
                    </div>
                    <button type="button" onclick="event.stopPropagation(); speakVocabById('${item.id}', 'userExample', this, 0.92)" class="w-7 h-7 rounded-full bg-white text-indigo-600 hover:bg-indigo-600 hover:text-white border border-indigo-200 flex items-center justify-center shrink-0 transition-all" title="Nghe câu của tôi">
                        <i class="fa-solid fa-volume-low text-[11px]"></i>
                    </button>
                </div>
            ` : '';

            const noteBlockHTML = (item.note && String(item.note).trim()) ? `
                <div class="mt-2 px-3 py-2 rounded-xl bg-amber-50/90 border border-amber-200/80 text-xs text-amber-900 w-full max-w-md text-left">
                    <span class="font-extrabold text-amber-700"><i class="fa-solid fa-note-sticky mr-1"></i>Mẹo ghi chú:</span>
                    <span class="ml-1">${escHtml(item.note)}</span>
                </div>
            ` : '';

            const isEnMainOnBack = (flashcardMode === 'vi_en' || flashcardMode === 'audio');
            const backFaceHTML = `
                ${item.imageUrl ? `<img src="${item.imageUrl}" alt="${escHtml(item.en)}" class="w-20 h-20 object-cover rounded-2xl border border-emerald-200 shadow-2xs mb-1" onerror="this.style.display='none'">` : `<div class="text-3xl mb-1">${visualIcon}</div>`}
                <span class="text-[11px] font-bold uppercase tracking-wider text-emerald-600">Mặt sau (Đáp án &amp; Ngữ cảnh thực tế)</span>
                ${isEnMainOnBack ? `
                    <div class="flex items-center justify-center gap-2 mt-1 flex-wrap">
                        <h3 class="text-2xl sm:text-3xl font-extrabold text-indigo-900">${escHtml(item.en)}</h3>
                        <button type="button" onclick="event.stopPropagation(); speakVocabById('${item.id}', 'en', this, 0.9)" class="w-8 h-8 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center shadow-2xs transition-all">
                            <i class="fa-solid fa-volume-high text-xs"></i>
                        </button>
                    </div>
                    ${item.ipa ? `<p class="font-mono text-xs sm:text-sm text-indigo-600">${escHtml(item.ipa)}</p>` : ''}
                    <p class="text-base sm:text-lg font-extrabold text-emerald-800 mt-0.5">${escHtml(item.vi)}</p>
                ` : `
                    <h3 class="text-xl sm:text-2xl font-extrabold text-emerald-900 mt-1">${escHtml(item.vi)}</h3>
                    <div class="flex items-center justify-center gap-2 flex-wrap">
                        <span class="text-sm font-extrabold text-indigo-700">${escHtml(item.en)}</span>
                        ${item.ipa ? `<span class="font-mono text-xs text-slate-600">${escHtml(item.ipa)}</span>` : ''}
                        <button type="button" onclick="event.stopPropagation(); speakVocabById('${item.id}', 'en', this, 0.9)" class="w-7 h-7 rounded-full bg-white text-indigo-600 hover:bg-indigo-600 hover:text-white border border-indigo-200 flex items-center justify-center transition-all">
                            <i class="fa-solid fa-volume-high text-[11px]"></i>
                        </button>
                    </div>
                `}
                ${exampleBlockHTML}
                ${userExBlockHTML}
                ${noteBlockHTML}
            `;

            container.innerHTML = filterBarHTML + studyModeBarHTML + `
                <div class="bg-white rounded-3xl border-2 border-indigo-200/80 shadow-md p-6 sm:p-8 max-w-xl mx-auto space-y-5 text-center">
                    <div class="flex items-center justify-between gap-2 text-xs font-bold text-slate-400">
                        <div class="flex items-center gap-1.5 flex-wrap">
                            <span class="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700">${escHtml(item.topic || 'Từ vựng')} • ${escHtml(item.level || 'A2')}</span>
                            ${posBadgeHTML}
                        </div>
                        <span class="shrink-0">Thẻ ${idx + 1} / ${deck.length}</span>
                    </div>

                    <div onclick="flipCurrentFlashcard()" class="cursor-pointer min-h-[225px] rounded-2xl border-2 border-dashed ${isFlashcardFlipped ? 'border-emerald-300 bg-emerald-50/40' : 'border-indigo-200 bg-slate-50/70'} p-6 flex flex-col items-center justify-center gap-2 transition-all select-none">
                        ${!isFlashcardFlipped ? frontFaceHTML : backFaceHTML}
                    </div>

                    <div class="flex items-center justify-between gap-2 pt-1">
                        <button type="button" onclick="stepFlashcard(-1, ${deck.length})" class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold">
                            <i class="fa-solid fa-chevron-left mr-1"></i>Trước
                        </button>
                        <button type="button" onclick="flipCurrentFlashcard()" class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-xs transition-all">
                            <i class="fa-solid fa-rotate mr-1.5"></i>${isFlashcardFlipped ? 'Lật lại mặt trước' : 'Lật xem đáp án'}
                        </button>
                        <button type="button" onclick="stepFlashcard(1, ${deck.length})" class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold">
                            Tiếp<i class="fa-solid fa-chevron-right ml-1"></i>
                        </button>
                    </div>

                    <div class="hidden sm:flex items-center justify-center gap-4 pt-2 border-t border-slate-100 text-[11px] font-semibold text-slate-400">
                        <span><kbd class="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-600 font-mono">Space</kbd> Lật thẻ</span>
                        <span><kbd class="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-600 font-mono">←</kbd> <kbd class="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-600 font-mono">→</kbd> Chuyển thẻ</span>
                        <span><kbd class="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-600 font-mono">R</kbd> Nghe lại</span>
                    </div>
                </div>
            `;
            return;
        }

        // CHẾ ĐỘ DANH SÁCH THẺ 2 MẶT XOAY 3D (MẶT TRƯỚC: TỪ + VÍ DỤ + CÂU CỦA TÔI | MẶT SAU: AI + MẸO GHI CHÚ + QUẢN LÝ)
        const cardsGridHTML = filtered.map(item => {
            const daysLeft = getDaysUntilReview(item);
            const visualIcon = item.emoji || suggestVisualEmoji(item.en, item.vi);
            const coreHit = lookupCoreDictionary(item.en);
            const posVal = item.pos || (coreHit && coreHit.pos) || '';
            const posBadge = posVal
                ? `<span class="px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200/80">${escHtml(posVal)}</span>`
                : '';

            const srsBoxNum = getVocabSrsBox(item);
            const srsIsDue = isVocabDueForReview(item);
            const daysText = daysLeft > 0 ? ` • còn ${daysLeft} ngày` : '';
            const isStarred = Boolean(item.starred);
            const isFlipped = flippedVocabIds.has(item.id);
            const hasBackRich = hasWordBackRichContent(item);
            const userExVal = String(item.userExampleEn || '').trim();

            let reviewStatusBadge = '';
            if (item.foreverMastered) {
                reviewStatusBadge = `<span class="px-2 py-0.5 rounded-md text-[10px] font-extrabold border bg-emerald-50 text-emerald-700 border-emerald-200">🏆 Thuộc vĩnh viễn</span>`;
            } else if (srsBoxNum === 1) {
                reviewStatusBadge = `<span class="px-2 py-0.5 rounded-md text-[10px] font-bold border bg-slate-100 text-slate-600 border-slate-200">📦 Hộp 1 • Mới</span>`;
            } else if (srsIsDue) {
                reviewStatusBadge = `<span class="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-rose-100 text-rose-700 border border-rose-200">⏰ Đến hạn ôn • Hộp ${srsBoxNum}</span>`;
            } else if (srsBoxNum === 2) {
                reviewStatusBadge = `<span class="px-2 py-0.5 rounded-md text-[10px] font-bold border bg-amber-50 text-amber-700 border-amber-200">📦 Hộp 2 • Quen${daysText}</span>`;
            } else if (srsBoxNum === 3) {
                reviewStatusBadge = `<span class="px-2 py-0.5 rounded-md text-[10px] font-bold border bg-indigo-50 text-indigo-700 border-indigo-200">📦 Hộp 3 • Vững${daysText}</span>`;
            } else {
               reviewStatusBadge = `<span class="px-2 py-0.5 rounded-md text-[10px] font-extrabold border bg-emerald-50 text-emerald-700 border-emerald-200">📦 Hộp 4 • Dài hạn${daysText}</span>`;
            }

            const frontFooterActionBtn = srsIsDue ? `
                <button type="button" onclick="window.vaOpenSrsForWord ? window.vaOpenSrsForWord('${item.id}') : (window.vaOpenSrsVocabReview && window.vaOpenSrsVocabReview())"
                    class="px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-all ${srsBoxNum >= 2 ? 'bg-rose-600 hover:bg-rose-700 text-white border-rose-600' : 'bg-indigo-50 hover:bg-indigo-600 text-indigo-700 hover:text-white border-indigo-200'}">
                    <i class="fa-solid fa-play mr-1 text-[10px]"></i>Ôn ngay
                </button>` : '';

            const visualBoxHTML = item.imageUrl
                ? `<img src="${item.imageUrl}" alt="${escHtml(item.en)}" class="w-10 h-10 rounded-xl object-cover border border-slate-200 shrink-0" onerror="this.style.display='none'">`
                : `<div class="w-10 h-10 rounded-xl bg-indigo-50/80 border border-indigo-100 flex items-center justify-center text-lg shrink-0">${visualIcon}</div>`;

            const cardBorderCls = (srsBoxNum >= 2 && srsIsDue)
                ? 'border-rose-300'
                : (srsBoxNum >= 4 ? 'border-emerald-200' : 'border-slate-200/90');

            // Khối "Câu tiếng Anh của tôi" trên Mặt trước (đọc trong Podcast & chỉ vào SRS khi AI duyệt)
            const userExViVal = String(item.userExampleVi || '').trim();
            const isUserExVerified = Boolean(userExVal && item.userExampleVerified === true);

            const userExampleFrontHTML = `
                <div class="pt-0.5">
                    <div id="va-uex-display-${item.id}">
                        ${userExVal ? `
                            <div class="p-2.5 rounded-xl ${isUserExVerified ? 'bg-emerald-50/55 border-emerald-200/80' : 'bg-indigo-50/60 border-indigo-200/75'} border text-xs flex items-start justify-between gap-2">
                                <div class="min-w-0 leading-relaxed">
                                    <div class="flex items-center gap-1.5 flex-wrap">
                                        <span class="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-indigo-600">
                                            <i class="fa-solid fa-microphone-lines text-[9px]"></i>Câu của tôi
                                        </span>
                                        ${isUserExVerified
                                            ? `<span class="px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-700 text-[9px] font-extrabold"><i class="fa-solid fa-circle-check mr-0.5"></i>AI duyệt • Vào SRS</span>`
                                            : `<span class="px-1.5 py-0.2 rounded bg-indigo-100/80 text-indigo-700 text-[9px] font-bold"><i class="fa-solid fa-headphones mr-0.5"></i>Phát trong Podcast</span>`}
                                    </div>
                                    <p class="font-semibold text-slate-800 italic mt-0.5">"${escHtml(userExVal)}"</p>
                                    ${userExViVal ? `<p class="text-[11px] text-slate-500 mt-0.5">${escHtml(userExViVal)}</p>` : ''}
                                </div>
                                <div class="flex items-center gap-1 shrink-0">
                                    ${!isUserExVerified ? `
                                        <button type="button" onclick="quickVerifyUserExampleFromCard('${item.id}')" class="w-7 h-7 rounded-full bg-amber-50 hover:bg-indigo-600 text-amber-600 hover:text-white border border-amber-200 flex items-center justify-center transition-all" title="Chấm ngữ pháp bằng Gemini AI để đưa vào SRS">
                                            <i class="fa-solid fa-wand-magic-sparkles text-[10px]"></i>
                                        </button>
                                    ` : ''}
                                    <button type="button" onclick="openVocabUserExampleEditor('${item.id}')" class="w-7 h-7 rounded-full bg-white text-slate-400 hover:text-indigo-600 border border-indigo-100 flex items-center justify-center transition-all" title="Sửa câu của tôi">
                                        <i class="fa-solid fa-pen text-[10px]"></i>
                                    </button>
                                    <button type="button" onclick="speakVocabById('${item.id}', 'userExample', this, 0.92)" class="w-7 h-7 rounded-full bg-white text-indigo-600 hover:bg-indigo-600 hover:text-white border border-indigo-200 flex items-center justify-center transition-all" title="Nghe câu của tôi">
                                        <i class="fa-solid fa-volume-low text-[11px]"></i>
                                    </button>
                                </div>
                            </div>
                        ` : `
                                    <button type="button" onclick="openVocabUserExampleEditor('${item.id}')"
                                     class="w-full py-2 px-3 rounded-xl border border-dashed border-slate-300 hover:border-indigo-400 bg-slate-50 hover:bg-indigo-50 text-[11px] font-bold text-slate-600 hover:text-indigo-600 flex items-center justify-center gap-1.5 transition-all cursor-pointer">
                                        <i class="fa-solid fa-plus text-[10px]"></i>
                                        <span>Đặt câu tiếng Anh của riêng bạn (phát trong Podcast)</span>
                                    </button>
                        `}
                    </div>
                    <div id="va-uex-editor-${item.id}" class="hidden p-2.5 rounded-xl bg-indigo-50/50 border border-indigo-200 space-y-2">
                        <input id="va-uex-input-${item.id}" type="text" value="${escHtml(userExVal)}"
                            oninput="validateVocabUserExampleInput('${item.id}')"
                            onkeydown="if(event.key==='Enter'){event.preventDefault();saveVocabUserExampleInline('${item.id}');}else if(event.key==='Escape'){cancelVocabUserExampleEditor('${item.id}');}"
                            placeholder="VD: I work out at the gym after work."
                            class="va-card-note-input w-full px-3 py-1.5 rounded-lg bg-white border border-indigo-200 text-xs font-medium text-slate-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-colors" />
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <span id="va-uex-msg-${item.id}" class="text-[10px] font-semibold text-slate-400">Chấm AI để duyệt câu vào SRS</span>
                            <div class="flex items-center gap-1.5 shrink-0">
                                <button type="button" onclick="cancelVocabUserExampleEditor('${item.id}')" class="px-2.5 py-1 rounded-lg text-[10px] font-bold text-slate-500 hover:bg-slate-200/70 transition-all">Hủy</button>
                                <button id="va-uex-ai-btn-${item.id}" type="button" onclick="checkVocabUserExampleWithAI('${item.id}')" class="px-2.5 py-1 rounded-lg text-[10px] font-extrabold bg-amber-100 hover:bg-amber-200 text-amber-800 border border-amber-300/80 transition-all">
                                    <i class="fa-solid fa-wand-magic-sparkles mr-1"></i>Chấm AI
                                </button>
                                <button id="va-uex-save-${item.id}" type="button" onclick="saveVocabUserExampleInline('${item.id}')" class="px-2.5 py-1 rounded-lg text-[10px] font-extrabold bg-indigo-600 hover:bg-indigo-700 text-white transition-all">Lưu câu</button>
                            </div>
                        </div>
                        <div id="va-uex-ai-box-${item.id}" class="hidden"></div>
                    </div>
                </div>
            `;

            const boxStepsHTML = [1, 2, 3, 4].map(n => {
                const active = n <= srsBoxNum;
                const colorCls = active
                    ? (srsBoxNum >= 4 ? 'bg-emerald-500' : (srsBoxNum === 3 ? 'bg-indigo-500' : (srsBoxNum === 2 ? 'bg-amber-500' : 'bg-indigo-400')))
                    : 'bg-slate-200';
                return `<span class="flex-1 h-1.5 rounded-full ${colorCls}" title="Hộp ${n}"></span>`;
            }).join('');
            const isAlreadyMastered = Boolean(item.foreverMastered);
const masterPillHTML = !isAlreadyMastered ? `
    <button id="va-vcard-master-${item.id}" type="button" onclick="markVocabForeverMastered('${item.id}')"
        class="flex-1 py-1.5 px-2 rounded-xl text-[11px] font-bold bg-emerald-50/70 hover:bg-emerald-100 text-emerald-700 border border-emerald-200/80 transition-all inline-flex items-center justify-center gap-1 whitespace-nowrap"
        title="Đánh dấu đã thuộc vĩnh viễn (bỏ qua nhắc ôn SRS)">
        <i class="fa-solid fa-check text-[10px]"></i><span>Đã thuộc</span>
    </button>
` : '';
            const resetPillHTML = (srsBoxNum >= 2 || item.foreverMastered) ? `
                <button id="va-vcard-reset-${item.id}" type="button" onclick="resetVocabToBox1('${item.id}')"
                    class="flex-1 py-1.5 px-2 rounded-xl text-[11px] font-bold bg-amber-50/70 hover:bg-amber-100 text-amber-800 border border-amber-200/80 transition-all inline-flex items-center justify-center gap-1"
                    title="Đưa về lại Hộp 1 để học lại từ đầu">
                    <i class="fa-solid fa-rotate-left text-[10px]"></i><span>Học lại</span>
                </button>
            ` : '';

            return `
                <div class="va-card-3d-wrap">
                    <div id="va-vcard-inner-${item.id}" class="va-card-3d-inner ${isFlipped ? 'is-flipped' : ''}">

                        <!-- ==================== MẶT TRƯỚC ==================== -->
                        <div class="va-card-face va-card-front p-4 sm:p-5 rounded-2xl border ${cardBorderCls} shadow-2xs hover:shadow-md transition-shadow flex flex-col justify-between gap-3.5">
                            <!-- Tầng 1: Nhãn + 3 nút tròn vừa ngón cái -->
                            <div class="flex items-center justify-between gap-2">
                                <div class="flex items-center gap-2 min-w-0">
                                    ${visualBoxHTML}
                                    <div class="flex items-center gap-1.5 flex-wrap min-w-0">
                                        <span class="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-indigo-50 text-indigo-700">${escHtml(item.level || 'A2')}</span>
                                        ${posBadge}
                                    </div>
                                </div>
                                <div class="flex items-center gap-1.5 shrink-0">
                                    <button type="button" onclick="toggleVocabStar('${item.id}')"
                                        class="w-9 h-9 rounded-full flex items-center justify-center border transition-all ${isStarred ? 'bg-amber-50 border-amber-300 text-amber-500' : 'bg-slate-50 border-slate-200/80 text-slate-400 hover:text-amber-500 hover:border-amber-200'}"
                                        title="${isStarred ? 'Bỏ ghim sao' : 'Ghim từ quan trọng'}">
                                        <i class="${isStarred ? 'fa-solid' : 'fa-regular'} fa-star text-xs"></i>
                                    </button>
                                    <button type="button" onclick="speakVocabById('${item.id}', 'en', this, 0.9)"
                                        class="w-9 h-9 rounded-full bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white border border-indigo-200/70 flex items-center justify-center transition-all"
                                        title="Nghe phát âm">
                                        <i class="fa-solid fa-volume-high text-xs"></i>
                                    </button>
                                    <button type="button" onclick="toggleVocabCardFlip('${item.id}')"
                                        class="relative w-9 h-9 rounded-full bg-slate-50 hover:bg-indigo-50 text-slate-500 hover:text-indigo-600 border border-slate-200/80 hover:border-indigo-200 flex items-center justify-center transition-all"
                                        title="Lật mặt sau (Cụm từ AI, Mẹo ghi chú & Quản lý)">
                                        <i class="fa-solid fa-rotate text-xs"></i>
                                        <span id="va-vcard-dot-${item.id}" class="va-flip-dot ${hasBackRich ? '' : 'hidden'}" title="Có ghi chú hoặc dữ liệu AI ở mặt sau"></span>
                                    </button>
                                </div>
                            </div>

                            <!-- Tầng 2: Từ vựng + Ví dụ hệ thống + Câu tiếng Anh của tôi -->
                            <div class="space-y-2.5 flex-1">
                                <div>
                                    <h3 class="text-lg sm:text-xl font-extrabold text-indigo-950 leading-snug">${escHtml(item.en)}</h3>
                                    ${item.ipa ? `<p class="font-mono text-xs text-indigo-500 mt-0.5">${escHtml(item.ipa)}</p>` : ''}
                                    <p class="text-sm font-bold text-emerald-700 mt-1">${escHtml(item.vi)}</p>
                                    ${(() => {
                                        const enLow = String(item.en || '').trim().toLowerCase();
                                        const validForms = Array.isArray(item.linkedForms)
                                            ? item.linkedForms.filter(lf => {
                                                const fTxt = String(typeof lf === 'string' ? lf : (lf && lf.form) || '').trim();
                                                return fTxt && fTxt.toLowerCase() !== enLow;
                                            }).slice(0, 3)
                                            : [];
                                        if (validForms.length === 0) return '';
                                        return `
                                            <div class="flex flex-wrap items-center gap-1 mt-1.5">
                                                ${validForms.map(lf => {
                                                    const fTxt = typeof lf === 'string' ? lf : (lf && lf.form) || '';
                                                    const fIpa = (lf && lf.ipa) ? `<span class="font-mono text-indigo-500">${escHtml(lf.ipa)}</span>` : '';
                                                    return `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200/80 text-[10px] font-bold text-slate-600"><span>Biến thể: ${escHtml(fTxt)}</span>${fIpa}</span>`;
                                                }).join('')}
                                            </div>
                                        `;
                                    })()}
                                </div>

                                ${item.exampleEn ? `
                                    <div class="p-3 rounded-xl bg-slate-50/90 border border-slate-200/70 text-xs flex items-start justify-between gap-2.5">
                                        <div class="space-y-1 leading-relaxed min-w-0">
                                            <p class="font-semibold text-slate-800">"${escHtml(item.exampleEn)}"</p>
                                            ${item.exampleVi ? `<p class="text-[11px] text-slate-500">${escHtml(item.exampleVi)}</p>` : ''}
                                        </div>
                                        <button type="button" onclick="speakVocabById('${item.id}', 'example', this, 0.92)" class="w-8 h-8 rounded-full bg-white text-slate-500 hover:text-indigo-600 border border-slate-200 flex items-center justify-center shrink-0 mt-0.5" title="Nghe câu ví dụ">
                                            <i class="fa-solid fa-volume-low text-[11px]"></i>
                                        </button>
                                    </div>
                                ` : ''}

                                ${userExampleFrontHTML}
                            </div>

                            <!-- Tầng 3: Footer thuần SRS -->
                            <div class="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2 min-h-[34px]">
                                <div>${reviewStatusBadge}</div>
                                <div>${frontFooterActionBtn}</div>
                            </div>
                        </div>

                        <!-- ==================== MẶT SAU (AI + MẸO GHI CHÚ TỰ DO + QUẢN LÝ) ==================== -->
                        <div class="va-card-face va-card-back p-4 sm:p-5 rounded-2xl border border-indigo-200/90 shadow-md flex flex-col justify-between gap-3">
                            <!-- Hàng 1: Tên từ + Thanh tiến độ 4 Hộp SRS + Nút Mặt trước -->
                            <div class="space-y-2">
                                <div class="flex items-center justify-between gap-2">
                                    <div class="flex items-center gap-2 min-w-0">
                                        <h4 class="text-base font-extrabold text-indigo-950 truncate">${escHtml(item.en)}</h4>
                                        <span class="px-1.5 py-0.5 rounded-md text-[10px] font-extrabold bg-indigo-50 text-indigo-700 shrink-0">Hộp ${srsBoxNum}/4</span>
                                    </div>
                                    <button type="button" onclick="toggleVocabCardFlip('${item.id}')"
                                        class="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-extrabold bg-slate-100 hover:bg-indigo-600 text-slate-700 hover:text-white transition-all">
                                        <i class="fa-solid fa-reply text-[10px]"></i>
                                        <span>Mặt trước</span>
                                    </button>
                                </div>
                                <div class="flex items-center gap-1.5" title="Tiến độ ghi nhớ 4 Hộp SRS">
                                    ${boxStepsHTML}
                                </div>
                            </div>

                            <!-- Hàng 2: Khu vực Mở rộng nhanh (Cụm từ & Đồng nghĩa từ AI) -->
                            <div id="va-vcard-ai-${item.id}" class="space-y-1.5">
                                ${buildCardBackAiHTML(item)}
                            </div>

                            <!-- Hàng 3: Mẹo ghi chú tự do -->
                            <div class="space-y-1.5 flex-1 flex flex-col justify-center">
                                <div class="flex items-center justify-between gap-2">
                                    <label for="va-vcard-note-${item.id}" class="text-[11px] font-extrabold text-slate-600 flex items-center gap-1">
                                        <i class="fa-solid fa-note-sticky text-amber-500 text-[10px]"></i>
                                        <span>Mẹo ghi chú tự do</span>
                                    </label>
                                    <button id="va-vcard-save-note-${item.id}" type="button" onclick="saveVocabNoteInline('${item.id}')"
                                        class="px-2.5 py-1 rounded-lg text-[10px] font-extrabold bg-indigo-50 hover:bg-indigo-600 text-indigo-700 hover:text-white border border-indigo-200/80 transition-all">
                                        Lưu
                                    </button>
                                </div>
                                <textarea id="va-vcard-note-${item.id}" rows="2"
                                    onkeydown="if((event.ctrlKey||event.metaKey)&&event.key==='Enter'){event.preventDefault();saveVocabNoteInline('${item.id}');}"
                                    placeholder="Viết mẹo nhớ, cách phân biệt từ hoặc ghi chú tiếng Việt tùy ý..."
                                    class="va-card-note-input w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 outline-none focus:bg-white focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 resize-none transition-all">${escHtml(item.note || '')}</textarea>
                            </div>

                            <!-- Hàng 4: Cụm nút quản lý dạng pill dễ chạm -->
                            <div class="pt-2 border-t border-slate-100 flex items-center gap-1.5">
                                <button type="button" onclick="if(typeof openWordDetailModal==='function') openWordDetailModal('${encodeURIComponent(item.en || '')}')"
                                    class="flex-1 py-1.5 px-2 rounded-xl text-[11px] font-bold bg-indigo-50/70 hover:bg-indigo-100 text-indigo-700 border border-indigo-200/80 transition-all inline-flex items-center justify-center gap-1">
                                    <i class="fa-solid fa-circle-info text-[10px]"></i><span>Chi tiết</span>
                                </button>
                                ${!isSystemVocabItem(item) ? `
                                    <button type="button" onclick="openQuickAddVocabModal('${item.id}')"
                                        class="flex-1 py-1.5 px-2 rounded-xl text-[11px] font-bold bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 transition-all inline-flex items-center justify-center gap-1">
                                        <i class="fa-solid fa-pen text-[10px]"></i><span>Sửa</span>
                                    </button>
                                ` : ''}
                                ${masterPillHTML}
                                ${resetPillHTML}
                                <button id="va-vcard-del-${item.id}" type="button" onclick="deleteVocabItem('${item.id}')"
                                    class="flex-1 py-1.5 px-2 rounded-xl text-[11px] font-bold bg-rose-50/70 hover:bg-rose-100 text-rose-700 border border-rose-200/80 transition-all inline-flex items-center justify-center gap-1">
                                    <i class="fa-regular fa-trash-can text-[10px]"></i><span>Xóa</span>
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            `;
        }).join('');

        mountVocabList(`<div class="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">${cardsGridHTML}</div>`);
        autoTranslateMissingExamples(filtered);
    }

    const _translatingExIds = new Set();
    async function autoTranslateMissingExamples(items) {
        const missing = (items || []).filter(item => item.exampleEn && !item.exampleVi && !_translatingExIds.has(item.id));
        if (missing.length === 0) return;

        let updated = false;
        for (const item of missing.slice(0, 6)) {
            _translatingExIds.add(item.id);
            const viTrans = await fetchVietnameseMeaningAPI(item.exampleEn);
            if (viTrans) {
                const bank = getVocabBank();
                const target = bank.find(v => v.id === item.id);
                if (target && !target.exampleVi) {
                    target.exampleVi = viTrans;
                    saveVocabBank(bank);
                    updated = true;
                }
            }
        }
        if (updated) renderVocabSection();
    }

    const ONLINE_POS_MAP = {
        noun: 'n',
        verb: 'v',
        adjective: 'adj',
        adverb: 'adv',
        preposition: 'prep',
        conjunction: 'conj',
        pronoun: 'pron',
        determiner: 'det',
        interjection: 'interj',
        'phrasal verb': 'phr.v'
    };

    function setPosSelectSafe(selectEl, rawPos) {
        if (!selectEl || !rawPos) return false;
        const clean = String(rawPos).trim().toLowerCase();
        const primary = clean.split(/[\/,|;]+/)[0].trim();
        for (const val of [clean, primary]) {
            if (val && Array.from(selectEl.options).some(o => o.value === val)) {
                selectEl.value = val;
                return true;
            }
        }
        return false;
    }

    // Tận dụng lượt gọi dictionaryapi.dev (không cần API key) — KHÓA CẶP pos + exampleEn đi cùng nhau
    async function fetchOnlineWordBundle(text) {
        const clean = String(text || '').trim();
        const words = clean.replace(/[.,?!;:"']/g, '').split(/\s+/).filter(Boolean);
        if (words.length === 0 || words.length > 4) return null;

        // Cụm nhiều từ (2–4 từ): chỉ lấy ghép IPA từ hàm có sẵn
        if (words.length > 1) {
            const multiIpa = await fetchAccurateIPAFromDictionaryAPI(clean);
            return { ipa: multiIpa || '', pos: 'phr', exampleEn: '' };
        }

        const lower = words[0].toLowerCase();
        let ipa = EXTRA_IPA_DICT[lower]
            ? `/${EXTRA_IPA_DICT[lower]}/`
            : (typeof IPA_DICT !== 'undefined' && IPA_DICT[lower] ? `/${IPA_DICT[lower]}/` : '');
        let fallbackPos = '';
        let pos = '';
        let exampleEn = '';

        try {
            const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(lower)}`);
            if (!res.ok) return ipa ? { ipa, pos: '', exampleEn: '' } : null;
            const data = await res.json();
            const entry = Array.isArray(data) ? data[0] : null;
            if (!entry) return ipa ? { ipa, pos: '', exampleEn: '' } : null;

            if (!ipa) {
                const rawPhonetic = entry.phonetic || (entry.phonetics && entry.phonetics.find(p => p.text)?.text);
                if (rawPhonetic) {
                    ipa = `/${rawPhonetic.replace(/^\/|\/$/g, '').trim()}/`;
                }
            }

            if (Array.isArray(entry.meanings)) {
                const candidates = [];
                for (let mIdx = 0; mIdx < entry.meanings.length; mIdx++) {
                    const m = entry.meanings[mIdx];
                    const mappedPos = ONLINE_POS_MAP[String(m.partOfSpeech || '').toLowerCase()] || '';
                    if (!fallbackPos && mappedPos) fallbackPos = mappedPos;

                    if (Array.isArray(m.definitions)) {
                        for (const def of m.definitions) {
                            const ex = String(def.example || '').trim();
                            if (!ex || ex.length < 15 || ex.length > 110) continue;
                            const hasWord = typeof containsTargetPhrase === 'function'
                                ? containsTargetPhrase(ex, lower)
                                : new RegExp(`\\b${lower}`, 'i').test(ex);
                            if (hasWord) {
                                candidates.push({ ex, pos: mappedPos, order: mIdx });
                            }
                        }
                    }
                }

                if (candidates.length > 0) {
                    // Ưu tiên câu ngắn gọn (<= 85 ký tự) theo thứ tự nghĩa phổ biến, và khóa chặt pos của ĐÚNG nhóm chứa câu đó
                    const chosen = candidates.find(c => c.ex.length <= 85)
                        || [...candidates].sort((a, b) => a.ex.length - b.ex.length)[0];
                    exampleEn = chosen.ex;
                    pos = chosen.pos || fallbackPos;
                } else {
                    pos = fallbackPos;
                }
            }
            return { ipa, pos, exampleEn };
        } catch (e) {
            return ipa ? { ipa, pos: '', exampleEn: '' } : null;
        }
    }

    function bindAutoFillReset(el, evtName = 'input') {
        if (!el || el.dataset.manualBound === '1') return;
        el.addEventListener(evtName, () => {
            el.dataset.autoFilled = '0';
        });
        el.dataset.manualBound = '1';
    }

    let ipaLookupTimer = null;
    window.autoPreviewModalIPA = function (enValue, forceViLookup = false) {
        const ipaInput = document.getElementById('custom-vocab-ipa');
        const viInput = document.getElementById('custom-vocab-vi');
        const posSelect = document.getElementById('custom-vocab-pos');
        const levelSelect = document.getElementById('custom-vocab-level');
        const exInput = document.getElementById('custom-vocab-ex');
        const exViInput = document.getElementById('custom-vocab-ex-vi');
        const emojiInput = document.getElementById('custom-vocab-emoji');
        if (!ipaInput) return;

        // Nếu người dùng tự gõ/chọn tay thì tắt cờ autoFilled để không bị tự ghi đè
        bindAutoFillReset(viInput, 'input');
        bindAutoFillReset(exInput, 'input');
        bindAutoFillReset(exViInput, 'input');
        bindAutoFillReset(posSelect, 'change');

        const clearAutoFilledExtras = (clearViToo = false) => {
            if (exInput && exInput.dataset.autoFilled === '1') {
                exInput.value = '';
                exInput.dataset.autoFilled = '0';
            }
            if (exViInput && exViInput.dataset.autoFilled === '1') {
                exViInput.value = '';
                exViInput.placeholder = 'VD: Chúng ta cần đặt chỗ ở.';
                exViInput.dataset.autoFilled = '0';
            }
            if (posSelect && posSelect.dataset.autoFilled === '1') {
                posSelect.value = '';
                posSelect.dataset.autoFilled = '0';
            }
            if (clearViToo && viInput && viInput.dataset.autoFilled === '1') {
                viInput.value = '';
                viInput.dataset.autoFilled = '0';
            }
        };

        const clean = (enValue || '').trim();
        clearTimeout(ipaLookupTimer);
        if (!clean) {
            ipaInput.value = '';
            clearAutoFilledExtras(true);
            return;
        }

        // NHÁNH 1: TỪ CÓ TRONG TỪ ĐIỂN LÕI 3K
        const coreEntry = lookupCoreDictionary(clean);
        if (coreEntry) {
            if (coreEntry.ipa) ipaInput.value = coreEntry.ipa;

            const canAutoFillVi = forceViLookup || (viInput && (!viInput.value.trim() || viInput.dataset.autoFilled === '1'));
            if (canAutoFillVi && viInput && coreEntry.vi) {
                viInput.value = coreEntry.vi;
                viInput.dataset.autoFilled = '1';
            }

          if (posSelect && coreEntry.pos && (!posSelect.value || posSelect.dataset.autoFilled === '1')) {
                if (setPosSelectSafe(posSelect, coreEntry.pos)) posSelect.dataset.autoFilled = '1';
            }

            if (levelSelect && coreEntry.level && ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].includes(coreEntry.level.toUpperCase())) {
                levelSelect.value = coreEntry.level.toUpperCase();
            }

            if (coreEntry.example && exInput && (!exInput.value.trim() || exInput.dataset.autoFilled === '1')) {
                exInput.value = coreEntry.example;
                exInput.dataset.autoFilled = '1';

                if (exViInput && (!exViInput.value.trim() || exViInput.dataset.autoFilled === '1')) {
                    if (coreEntry.exampleVi) {
                        exViInput.value = coreEntry.exampleVi;
                        exViInput.dataset.autoFilled = '1';
                    } else {
                        exViInput.value = '';
                        exViInput.placeholder = 'Đang dịch câu ví dụ...';
                        fetchVietnameseMeaningAPI(coreEntry.example, false).then(translatedEx => {
                            const targetExVi = document.getElementById('custom-vocab-ex-vi');
                            if (
                                targetExVi && translatedEx &&
                                (document.getElementById('custom-vocab-en')?.value || '').trim() === clean &&
                                (!targetExVi.value.trim() || targetExVi.dataset.autoFilled === '1')
                            ) {
                                targetExVi.value = translatedEx;
                                targetExVi.dataset.autoFilled = '1';
                            }
                        });
                    }
                }
            } else if (!coreEntry.example) {
                clearAutoFilledExtras(false);
            }

            if (emojiInput) emojiInput.value = suggestVisualEmoji(clean, coreEntry.vi);
            return;
        }

        // NHÁNH 2: TỪ NGOÀI 3K -> DỌN SẠCH Ô VÍ DỤ / TỪ LOẠI TỰ ĐIỀN CỦA TỪ TRƯỚC ĐÓ
        clearAutoFilledExtras(false);
        ipaInput.value = getPhraseIPA(clean);

        const canAutoFillVi = forceViLookup || (viInput && (!viInput.value.trim() || viInput.dataset.autoFilled === '1'));
        const offlineVi = lookupOfflineVietnameseMeaning(clean);
        if (canAutoFillVi && viInput) {
            if (offlineVi) {
                viInput.value = offlineVi;
                viInput.dataset.autoFilled = '1';
                if (emojiInput) emojiInput.value = suggestVisualEmoji(clean, offlineVi);
            } else if (viInput.dataset.autoFilled === '1') {
                viInput.value = '';
            }
        }

        if (clean.length < 2 || hasVietnameseDiacritics(clean)) return;

        // Sau 650ms dừng gõ mới gọi tra online (không ghi vào va_vi_meaning_cache cho tới khi bấm Lưu)
        ipaLookupTimer = setTimeout(async () => {
            const isStillSameWord = () => (document.getElementById('custom-vocab-en')?.value || '').trim() === clean;
            if (!isStillSameWord()) return;

            const currentViEl = document.getElementById('custom-vocab-vi');
            const needVi = Boolean(currentViEl && (!currentViEl.value.trim() || currentViEl.dataset.autoFilled === '1'));

            const [bundle, apiVi] = await Promise.all([
                fetchOnlineWordBundle(clean),
                needVi ? fetchVietnameseMeaningAPI(clean, false) : Promise.resolve(null)
            ]);
            if (!isStillSameWord()) return;

            if (bundle?.ipa) {
                const ipaEl = document.getElementById('custom-vocab-ipa');
                if (ipaEl) ipaEl.value = bundle.ipa;
            }

            if (bundle?.pos) {
                const posEl = document.getElementById('custom-vocab-pos');
                if (posEl && (!posEl.value || posEl.dataset.autoFilled === '1')) {
                    if (setPosSelectSafe(posEl, bundle.pos)) posEl.dataset.autoFilled = '1';
                }
            }

            if (apiVi) {
                const targetVi = document.getElementById('custom-vocab-vi');
                if (targetVi && (!targetVi.value.trim() || targetVi.dataset.autoFilled === '1')) {
                    targetVi.value = apiVi;
                    targetVi.dataset.autoFilled = '1';
                    const targetEmoji = document.getElementById('custom-vocab-emoji');
                    if (targetEmoji) targetEmoji.value = suggestVisualEmoji(clean, apiVi);
                }
            }

            if (bundle?.exampleEn) {
                const targetEx = document.getElementById('custom-vocab-ex');
                if (targetEx && (!targetEx.value.trim() || targetEx.dataset.autoFilled === '1')) {
                    targetEx.value = bundle.exampleEn;
                    targetEx.dataset.autoFilled = '1';

                    const targetExVi = document.getElementById('custom-vocab-ex-vi');
                    if (targetExVi && (!targetExVi.value.trim() || targetExVi.dataset.autoFilled === '1')) {
                        targetExVi.value = '';
                        targetExVi.placeholder = 'Đang dịch câu ví dụ...';
                        const viEx = await fetchVietnameseMeaningAPI(bundle.exampleEn, false);
                        if (isStillSameWord() && viEx && (!targetExVi.value.trim() || targetExVi.dataset.autoFilled === '1')) {
                            targetExVi.value = viEx;
                            targetExVi.dataset.autoFilled = '1';
                        } else if (isStillSameWord()) {
                            targetExVi.placeholder = 'VD: Chúng ta cần đặt chỗ ở.';
                        }
                    }
                }
            }
        }, 650);
    };

    window.openQuickAddVocabModal = function (editId = null) {
        const list = getVocabBank();
        const editingItem = editId ? list.find(i => i.id === editId) : null;
        const isLockedSystem = Boolean(editingItem && isSystemVocabItem(editingItem));

        let modal = document.getElementById('quick-add-vocab-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'quick-add-vocab-modal';
            modal.className = 'fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4';
            document.body.appendChild(modal);
        }

        const titleText = editingItem
            ? (isLockedSystem ? `Tùy chỉnh thẻ: "${editingItem.en}"` : `Chỉnh sửa từ: "${editingItem.en}"`)
            : "Thêm Từ / Cụm từ mới";
        const enVal = editingItem ? escHtml(editingItem.en || '') : '';
        const ipaVal = editingItem ? escHtml(editingItem.ipa || '') : '';
        const viVal = editingItem ? escHtml(editingItem.vi || '') : '';
        const exVal = editingItem ? escHtml(editingItem.exampleEn || '') : '';
        const exViVal = editingItem ? escHtml(editingItem.exampleVi || '') : '';
        const userExVal = editingItem ? escHtml(editingItem.userExampleEn || '') : '';
        const noteVal = editingItem ? escHtml(editingItem.note || '') : '';
        const emojiVal = editingItem ? escHtml(editingItem.emoji || suggestVisualEmoji(editingItem.en, editingItem.vi)) : '';
        const imgVal = editingItem ? escHtml(editingItem.imageUrl || '') : '';
        const levelVal = editingItem ? (editingItem.level || 'B1') : 'A2';
        const posVal = editingItem ? (editingItem.pos || '') : '';

        const lockAttr = isLockedSystem ? 'readonly tabindex="-1"' : '';
        const lockSelectAttr = isLockedSystem ? 'disabled' : '';
        const lockCls = isLockedSystem ? 'bg-slate-100 text-slate-500 cursor-not-allowed select-none' : '';
        const lockIpaCls = isLockedSystem ? 'bg-slate-100 text-slate-500 border-slate-200 cursor-not-allowed select-none' : 'border-indigo-200 bg-indigo-50/40 text-indigo-800';
        const lockIcon = isLockedSystem ? '<i class="fa-solid fa-lock text-[9px] text-slate-400 ml-1" title="Trường gốc hệ thống được khóa"></i>' : '';

        modal.innerHTML = `
            <div class="bg-white rounded-3xl max-w-md w-full border border-slate-200 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
                <div class="bg-indigo-600 px-6 py-4 text-white flex items-center justify-between shrink-0">
                    <h3 class="font-extrabold text-base flex items-center gap-2">
                        <i class="fa-solid ${editingItem ? 'fa-pen-to-square' : 'fa-spell-check'}"></i> ${escHtml(titleText)}
                    </h3>
                    <button type="button" onclick="document.getElementById('quick-add-vocab-modal').remove()" class="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>
                <form onsubmit="handleQuickAddVocabSubmit(event)" class="p-6 space-y-3.5 overflow-y-auto">
                    <input type="hidden" id="custom-vocab-edit-id" value="${editingItem ? editingItem.id : ''}">
                    <input type="hidden" id="custom-vocab-img" value="${imgVal}">

                    ${isLockedSystem ? `
                        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 flex items-start gap-2 leading-relaxed">
                            <i class="fa-solid fa-shield-halved text-indigo-500 mt-0.5 shrink-0"></i>
                            <span>Từ thuộc hệ thống — <strong>7 trường gốc được khóa</strong> để giữ chuẩn phát âm, AI &amp; SRS. Bạn có thể sửa <strong>Icon</strong>, <strong>Câu tiếng Anh của tôi</strong> và <strong>Mẹo ghi chú</strong>.</span>
                        </div>
                    ` : ''}
                    
                    <div class="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                        <div class="sm:col-span-7">
                            <label class="block text-xs font-bold text-slate-700 mb-1 whitespace-nowrap">Từ / Cụm từ Tiếng Anh *${lockIcon}</label>
                            <input id="custom-vocab-en" type="text" required value="${enVal}" ${lockAttr} ${isLockedSystem ? '' : 'oninput="autoPreviewModalIPA(this.value)"'} placeholder="VD: obligation" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${lockCls}">
                        </div>
                        <div class="sm:col-span-5">
                            <label class="block text-xs font-bold text-indigo-700 mb-1 whitespace-nowrap">IPA ${isLockedSystem ? '' : '(Tự động/Sửa)'}${lockIcon}</label>
                            <input id="custom-vocab-ipa" type="text" value="${ipaVal}" ${lockAttr} placeholder="/ˌɑːblɪˈɡeɪʃən/" class="w-full px-3 py-2 rounded-xl border font-mono text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${lockIpaCls}">
                        </div>
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-slate-700 mb-1">Nghĩa Tiếng Việt *${lockIcon}</label>
                        <input id="custom-vocab-vi" type="text" required value="${viVal}" ${lockAttr} placeholder="VD: nghĩa vụ, bổn phận" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${lockCls}">
                    </div>

                    <div class="grid grid-cols-12 gap-2.5">
                        <div class="col-span-4">
                            <label class="block text-xs font-bold text-slate-600 mb-1">Trình độ${lockIcon}</label>
                            <select id="custom-vocab-level" ${lockSelectAttr} class="w-full px-2.5 py-2 rounded-xl border border-slate-200 text-xs font-extrabold text-indigo-700 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${lockCls}">
                                <option value="A1" ${levelVal === 'A1' ? 'selected' : ''}>A1</option>
                                <option value="A2" ${levelVal === 'A2' ? 'selected' : ''}>A2</option>
                                <option value="B1" ${levelVal === 'B1' ? 'selected' : ''}>B1</option>
                                <option value="B2" ${levelVal === 'B2' ? 'selected' : ''}>B2</option>
                                <option value="C1" ${levelVal === 'C1' ? 'selected' : ''}>C1</option>
                                <option value="C2" ${levelVal === 'C2' ? 'selected' : ''}>C2</option>
                            </select>
                        </div>
                        <div class="col-span-4">
                            <label class="block text-xs font-bold text-slate-600 mb-1">Từ loại${lockIcon}</label>
                           <select id="custom-vocab-pos" ${lockSelectAttr} class="w-full px-2.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${lockCls}">
                                <option value="" ${posVal === '' ? 'selected' : ''}>-- Chọn --</option>
                                <option value="n" ${posVal === 'n' ? 'selected' : ''}>n (Danh từ)</option>
                                <option value="v" ${posVal === 'v' ? 'selected' : ''}>v (Động từ)</option>
                                <option value="adj" ${posVal === 'adj' ? 'selected' : ''}>adj (Tính từ)</option>
                                <option value="adv" ${posVal === 'adv' ? 'selected' : ''}>adv (Trạng từ)</option>
                                <option value="phr.v" ${posVal === 'phr.v' ? 'selected' : ''}>phr.v (Cụm động từ)</option>
                                <option value="phr" ${posVal === 'phr' ? 'selected' : ''}>phr (Cụm từ)</option>
                                <option value="prep" ${posVal === 'prep' ? 'selected' : ''}>prep (Giới từ)</option>
                                <option value="idiom" ${posVal === 'idiom' ? 'selected' : ''}>idiom (Thành ngữ)</option>
                                ${posVal && !['n', 'v', 'adj', 'adv', 'phr.v', 'phr', 'prep', 'idiom'].includes(posVal) ? `<option value="${escHtml(posVal)}" selected>${escHtml(posVal)}</option>` : ''}
                            </select>
                        </div>
                        <div class="col-span-4">
                            <label class="block text-xs font-bold text-slate-600 mb-1">Icon gợi nhớ</label>
                            <input id="custom-vocab-emoji" type="text" value="${emojiVal}" placeholder="💡" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm text-center focus:outline-none focus:ring-2 focus:ring-indigo-500">
                        </div>
                    </div>

                    <div class="space-y-2">
                        <div>
                            <label class="block text-xs font-bold text-slate-600 mb-1">Câu ví dụ gốc (Tiếng Anh)${lockIcon}</label>
                            <input id="custom-vocab-ex" type="text" value="${exVal}" ${lockAttr} placeholder="VD: We need to book accommodation." class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${lockCls}">
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-slate-500 mb-1">Nghĩa tiếng Việt câu ví dụ${lockIcon}</label>
                            <input id="custom-vocab-ex-vi" type="text" value="${exViVal}" ${lockAttr} placeholder="VD: Chúng ta cần đặt chỗ ở." class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${lockCls}">
                        </div>

                        <div class="pt-1 border-t border-slate-100">
                            <label class="block text-xs font-bold text-indigo-700 mb-1"><i class="fa-solid fa-microphone-lines mr-1"></i>Câu tiếng Anh của tôi (Phát trong Podcast)</label>
                            <input id="custom-vocab-user-ex" type="text" value="${userExVal}" placeholder="VD: I work out three times a week." class="w-full px-3.5 py-2 rounded-xl border border-indigo-200 bg-indigo-50/30 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                        </div>

                        <div>
                            <label class="block text-xs font-bold text-amber-700 mb-1"><i class="fa-solid fa-note-sticky mr-1"></i>Mẹo ghi chú tự do (Tùy chọn)</label>
                            <textarea id="custom-vocab-note" rows="2" placeholder="VD: Mẹo nhớ hoặc cách phân biệt từ bằng tiếng Việt..." class="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-amber-50/30 text-xs sm:text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none">${noteVal}</textarea>
                        </div>
                    </div>

                    <div class="flex items-center justify-end gap-2 pt-2">
                        <button type="button" onclick="document.getElementById('quick-add-vocab-modal').remove()" class="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 bg-slate-100">Hủy</button>
                        <button type="submit" class="px-5 py-2.5 rounded-xl text-xs font-extrabold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm">
                            ${editingItem ? 'Lưu thay đổi' : 'Lưu vào Sổ tay'}
                        </button>
                    </div>
                </form>
            </div>
        `;
    };

    window.validateModalUserExampleInput = function () {
        const inputEl = document.getElementById('custom-vocab-user-ex');
        const msgEl = document.getElementById('custom-vocab-user-ex-msg');
        const submitBtn = document.querySelector('#quick-add-vocab-modal button[type="submit"]');
        if (!inputEl) return true;

        const hasVi = hasVietnameseDiacritics(inputEl.value);
        if (hasVi) {
            inputEl.classList.remove('border-indigo-200', 'bg-indigo-50/30', 'focus:ring-indigo-500');
            inputEl.classList.add('border-rose-400', 'bg-rose-50/50', 'focus:ring-rose-500');
            if (msgEl) msgEl.classList.remove('hidden');
            if (submitBtn) submitBtn.classList.add('opacity-50', 'cursor-not-allowed');
            return false;
        } else {
            inputEl.classList.remove('border-rose-400', 'bg-rose-50/50', 'focus:ring-rose-500');
            inputEl.classList.add('border-indigo-200', 'bg-indigo-50/30', 'focus:ring-indigo-500');
            if (msgEl) msgEl.classList.add('hidden');
            if (submitBtn) submitBtn.classList.remove('opacity-50', 'cursor-not-allowed');
            return true;
        }
    };

    window.handleQuickAddVocabSubmit = async function (e) {
        e.preventDefault();
        const editId = document.getElementById('custom-vocab-edit-id')?.value || '';
        const list = getVocabBank();
        const emojiInputVal = document.getElementById('custom-vocab-emoji')?.value.trim() || '';
        const userExampleEn = document.getElementById('custom-vocab-user-ex')?.value.trim() || '';
        const note = document.getElementById('custom-vocab-note')?.value.trim() || '';

        if (userExampleEn && !window.validateModalUserExampleInput()) {
            document.getElementById('custom-vocab-user-ex')?.focus();
            return;
        }

        if (editId) {
            const idx = list.findIndex(i => i.id === editId);
            if (idx !== -1) {
                const existing = list[idx];
                const userExChanged = userExampleEn !== String(existing.userExampleEn || '').trim();
                const nextUserExVerified = userExChanged ? false : Boolean(existing.userExampleVerified);
                const nextUserExVi = userExChanged ? '' : (existing.userExampleVi || '');
                if (isSystemVocabItem(existing)) {
                    list[idx] = {
                        ...existing,
                        emoji: emojiInputVal || existing.emoji || suggestVisualEmoji(existing.en, existing.vi),
                        userExampleEn,
                        note
                    };
                } else {
                    const rawEnInput = document.getElementById('custom-vocab-en').value.trim();
        const en = (window.VA_LEMMA_RESOLVER && typeof window.VA_LEMMA_RESOLVER.cleanDisplayTerm === 'function')
            ? (window.VA_LEMMA_RESOLVER.cleanDisplayTerm(rawEnInput) || rawEnInput)
            : rawEnInput;
                    const rawIpa = document.getElementById('custom-vocab-ipa')?.value.trim() || '';
                    const vi = document.getElementById('custom-vocab-vi').value.trim();
                    const level = document.getElementById('custom-vocab-level')?.value || 'A2';
                    const pos = document.getElementById('custom-vocab-pos')?.value.trim() || '';
                    const imageUrl = document.getElementById('custom-vocab-img')?.value.trim() || '';
                    const ex = document.getElementById('custom-vocab-ex').value.trim();
                    const formEl = document.querySelector('#quick-add-vocab-modal form');
                    const exVi = document.getElementById('custom-vocab-ex-vi')?.value.trim() || ((formEl && formEl.dataset.exampleVi) ? formEl.dataset.exampleVi : '');
                    if (!en || !vi) return;

                    let formattedIpa = rawIpa || getPhraseIPA(en);
                    if (formattedIpa && !formattedIpa.startsWith('/')) formattedIpa = '/' + formattedIpa;
                    if (formattedIpa && !formattedIpa.endsWith('/')) formattedIpa = formattedIpa + '/';
                    saveLearnedViMeaningCache(en, vi);

                    list[idx] = {
                        ...existing,
                        en,
                        vi,
                        level,
                        pos,
                        ipa: formattedIpa,
                        emoji: emojiInputVal || suggestVisualEmoji(en, vi),
                        imageUrl,
                        exampleEn: ex,
                        exampleVi: exVi,
                        userExampleEn,
                        note,
                        isCustom: true
                    };
                }
            }
            saveVocabBank(list);
            document.getElementById('quick-add-vocab-modal')?.remove();
            renderVocabSection();
            if (typeof showToast === 'function') {
                showToast(`Đã cập nhật thẻ "${list[idx]?.en || ''}"!`, "success");
            }
            return;
        }

        const rawEnInput = document.getElementById('custom-vocab-en').value.trim();
        const en = (window.VA_LEMMA_RESOLVER && typeof window.VA_LEMMA_RESOLVER.cleanDisplayTerm === 'function')
            ? (window.VA_LEMMA_RESOLVER.cleanDisplayTerm(rawEnInput) || rawEnInput)
            : rawEnInput;
        const rawIpa = document.getElementById('custom-vocab-ipa')?.value.trim() || '';
        const vi = document.getElementById('custom-vocab-vi').value.trim();
        const level = document.getElementById('custom-vocab-level')?.value || 'A2';
        const pos = document.getElementById('custom-vocab-pos')?.value.trim() || '';
        const emoji = emojiInputVal || suggestVisualEmoji(en, vi);
        const imageUrl = document.getElementById('custom-vocab-img')?.value.trim() || '';
        const ex = document.getElementById('custom-vocab-ex').value.trim();
        const formEl = document.querySelector('#quick-add-vocab-modal form');
        const exVi = document.getElementById('custom-vocab-ex-vi')?.value.trim() || ((formEl && formEl.dataset.exampleVi) ? formEl.dataset.exampleVi : '');
        if (!en || !vi) return;

        let formattedIpa = rawIpa || getPhraseIPA(en);
        if (formattedIpa && !formattedIpa.startsWith('/')) formattedIpa = '/' + formattedIpa;
        if (formattedIpa && !formattedIpa.endsWith('/')) formattedIpa = formattedIpa + '/';

        const resolvedNew = (window.VA_LEMMA_RESOLVER && typeof window.VA_LEMMA_RESOLVER.resolve === 'function')
            ? window.VA_LEMMA_RESOLVER.resolve(en)
            : { cleaned: en, lemma: en, normalizedKey: en.toLowerCase() };
        const dupMatch = (window.VA_STORAGE && window.VA_STORAGE.vocab && typeof window.VA_STORAGE.vocab.findMatch === 'function')
            ? window.VA_STORAGE.vocab.findMatch(en)
            : { index: list.findIndex(i => String(i.en || '').trim().toLowerCase() === en.toLowerCase()) };
        const dupIdx = dupMatch.index;
        if (dupIdx !== -1) {
            const existingDup = list[dupIdx];

            if (isSystemVocabItem(existingDup)) {
                if (!userExampleEn && !note) {
                    if (typeof showToast === 'function') {
                        showToast(`Từ "${existingDup.en}" đã có sẵn từ hệ thống trong Sổ tay!`, "info");
                    }
                    return;
                }
                const ok = await showVaConfirmModal({
                    tone: 'indigo',
                    icon: 'fa-bookmark',
                    title: `Từ "${existingDup.en}" đã có sẵn`,
                    message: `Thẻ "${existingDup.en}" thuộc hệ thống (7 trường gốc được khóa). Bạn có muốn bổ sung "Câu tiếng Anh của tôi" / "Mẹo ghi chú" vào thẻ cũ không?`,
                    note: 'Tiến độ ôn tập SRS hiện tại của thẻ sẽ được giữ nguyên.',
                    confirmText: 'Bổ sung vào thẻ cũ',
                    cancelText: 'Hủy'
                });
                if (!ok) return;

                const updatedSystemItem = {
                    ...existingDup,
                    userExampleEn: userExampleEn || existingDup.userExampleEn || '',
                    note: note || existingDup.note || ''
                };
                list.splice(dupIdx, 1);
                list.unshift(updatedSystemItem);

                saveVocabBank(list);
                document.getElementById('quick-add-vocab-modal')?.remove();
                renderVocabSection();
                if (typeof showToast === 'function') {
                    showToast(`✅ Đã bổ sung câu/ghi chú cho từ "${existingDup.en}"!`, "success");
                }
                return;
            }

            const ok = await showVaConfirmModal({
                tone: 'indigo',
                icon: 'fa-pen-to-square',
                title: `Từ "${existingDup.en}" đã có sẵn`,
                message: `Từ tự thêm "${existingDup.en}" đã tồn tại trong Sổ tay. Bạn có muốn cập nhật thông tin mới vào thẻ cũ không?`,
                note: 'Tiến độ ôn tập SRS hiện tại của thẻ sẽ được giữ nguyên.',
                confirmText: 'Cập nhật thẻ cũ',
                cancelText: 'Hủy'
            });
            if (!ok) return;

            saveLearnedViMeaningCache(en, vi);
            const updatedCustomItem = {
                ...existingDup,
                en,
                vi,
                level,
                pos: pos || existingDup.pos || '',
                ipa: formattedIpa,
                emoji,
                imageUrl: imageUrl || existingDup.imageUrl || '',
                exampleEn: ex || existingDup.exampleEn || '',
                exampleVi: exVi || existingDup.exampleVi || '',
                userExampleEn: userExampleEn || existingDup.userExampleEn || '',
                note: note || existingDup.note || ''
            };
            list.splice(dupIdx, 1);
            list.unshift(updatedCustomItem);

            saveVocabBank(list);
            if (!rawIpa) autoRefineSavedVocabIPA(updatedCustomItem.id, en);
            document.getElementById('quick-add-vocab-modal')?.remove();
            renderVocabSection();
            if (typeof showToast === 'function') {
                showToast(`✅ Đã cập nhật thông tin mới cho từ "${en}" (giữ nguyên tiến độ ôn tập)!`, "success");
            }
            return;
        }

        saveLearnedViMeaningCache(en, vi);
        const newId = 'voc_' + Date.now();
        list.unshift({
            id: newId,
            schemaVersion: 2,
            en: (resolvedNew.autoNormalizeOnSave ? resolvedNew.canonical : resolvedNew.cleaned) || en,
            lemma: resolvedNew.lemma || en,
            normalizedKey: ((resolvedNew.autoNormalizeOnSave ? resolvedNew.canonical : resolvedNew.cleaned) || en).toLowerCase(),
            vi,
            ipa: formattedIpa,
            emoji,
            imageUrl,
            level: level,
            pos: pos,
            topic: 'Tự ghi chép',
            isCustom: true,
            exampleEn: ex,
            exampleVi: exVi,
            userExampleEn: userExampleEn,
            note: note,
            starred: false,
            mastered: false,
            foreverMastered: false,
            reviewStage: 0,
            nextReviewDue: null,
            addedAt: new Date().toISOString()
        });
        saveVocabBank(list);
        if (!rawIpa) autoRefineSavedVocabIPA(newId, en);
        document.getElementById('quick-add-vocab-modal')?.remove();
        renderVocabSection();
        if (typeof addXP === 'function') addXP(2);
        if (typeof showToast === 'function') showToast(`✨ Đã thêm "${en}" vào Kho từ vựng (+2 XP)!`, "success");

        const resultPanel = document.getElementById('result-panel');
        if (resultPanel) {
            resultPanel.querySelectorAll('[data-vocab-clean-word]').forEach(cardBox => {
                if (cardBox.dataset.vocabCleanWord === en.toLowerCase()) {
                    cardBox.classList.add('ring-2', 'ring-emerald-400', 'bg-emerald-50/40');
                }
            });
        }
    };
    
    window.openQuickAddSentenceModal = function (editId = null) {
        const nbList = (typeof state !== 'undefined' && Array.isArray(state.notebook)) ? state.notebook : [];
        const editingItem = editId ? nbList.find(s => String(s.id) === String(editId)) : null;

        let modal = document.getElementById('quick-add-sentence-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'quick-add-sentence-modal';
            modal.className = 'fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4';
            document.body.appendChild(modal);
        }

        const viVal = editingItem ? (editingItem.vi || '').replace(/"/g, '&quot;') : '';
        const casualVal = editingItem ? (editingItem.casual || editingItem.sampleCasual || '').replace(/"/g, '&quot;') : '';
        const rawFormal = editingItem ? (editingItem.formal || editingItem.sampleFormal || '') : '';
        const formalVal = (rawFormal && rawFormal !== (editingItem?.casual || editingItem?.sampleCasual)) ? rawFormal.replace(/"/g, '&quot;') : '';
        const topicVal = editingItem ? (editingItem.topic || '').replace(/"/g, '&quot;') : '';

        modal.innerHTML = `
            <div class="bg-white rounded-3xl max-w-md w-full border border-slate-200 shadow-2xl overflow-hidden">
                <div class="bg-indigo-600 px-6 py-4 text-white flex items-center justify-between">
                    <h3 class="font-extrabold text-base flex items-center gap-2">
                        <i class="fa-solid ${editingItem ? 'fa-pen-to-square' : 'fa-quote-left'}"></i>
                        <span>${editingItem ? 'Chỉnh sửa mẫu câu' : 'Thêm Mẫu câu mới'}</span>
                    </h3>
                    <button type="button" onclick="document.getElementById('quick-add-sentence-modal').remove()" class="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>
                <form onsubmit="handleQuickAddSentenceSubmit(event)" class="p-6 space-y-3.5">
                    <input type="hidden" id="custom-sent-edit-id" value="${editingItem ? editingItem.id : ''}">

                    <div>
                        <label class="block text-xs font-bold text-slate-700 mb-1">Câu tiếng Việt *</label>
                        <input id="custom-sent-vi" type="text" required value="${viVal}" placeholder="VD: Cảm ơn bạn đã dành thời gian nhé." class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-blue-700 mb-1">Tiếng Anh tự nhiên (Casual) *</label>
                        <textarea id="custom-sent-casual" rows="2" required placeholder="VD: Thanks for making time for me." class="w-full px-3.5 py-2 rounded-xl border border-blue-200 bg-blue-50/30 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500">${casualVal}</textarea>
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-purple-700 mb-1">Tiếng Anh trang trọng (Formal — Tùy chọn)</label>
                        <textarea id="custom-sent-formal" rows="2" placeholder="VD: Thank you very much for taking the time to meet with me." class="w-full px-3.5 py-2 rounded-xl border border-purple-200 bg-purple-50/20 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500">${formalVal}</textarea>
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-slate-600 mb-1">Chủ đề / Cấu trúc (Tùy chọn)</label>
                        <input id="custom-sent-topic" type="text" value="${topicVal}" placeholder="VD: Giao tiếp hàng ngày, Tự ghi chép" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    </div>

                    <div class="flex items-center justify-end gap-2 pt-2">
                        <button type="button" onclick="document.getElementById('quick-add-sentence-modal').remove()" class="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 bg-slate-100">Hủy</button>
                        <button type="submit" class="px-5 py-2.5 rounded-xl text-xs font-extrabold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm">
                            ${editingItem ? 'Lưu thay đổi' : 'Lưu mẫu câu'}
                        </button>
                    </div>
                </form>
            </div>
        `;
    };

    window.handleQuickAddSentenceSubmit = function (e) {
        e.preventDefault();
        if (typeof state === 'undefined') return;
        if (!Array.isArray(state.notebook)) state.notebook = [];

        const editId = document.getElementById('custom-sent-edit-id')?.value || '';
        const vi = document.getElementById('custom-sent-vi').value.trim();
        const casual = document.getElementById('custom-sent-casual').value.trim();
        const formal = document.getElementById('custom-sent-formal')?.value.trim() || '';
        const topic = document.getElementById('custom-sent-topic')?.value.trim() || 'Tự ghi chép';
        if (!vi || !casual) return;

        if (editId) {
            const idx = state.notebook.findIndex(s => String(s.id) === String(editId));
            if (idx !== -1) {
                state.notebook[idx] = { ...state.notebook[idx], vi, casual, formal, topic };
            }
            vStoreSetJSON('va_notebook', state.notebook);
            document.getElementById('quick-add-sentence-modal')?.remove();
            safeRenderSentenceNotebook();
            if (typeof showToast === 'function') showToast('Đã cập nhật mẫu câu!', 'success');
            return;
        }

        state.notebook.unshift({
            id: 'sent_' + Date.now(),
            vi,
            casual,
            formal,
            topic,
            addedAt: new Date().toISOString()
        });
        vStoreSetJSON('va_notebook', state.notebook);
        updateCombinedNotebookBadge();
        document.getElementById('quick-add-sentence-modal')?.remove();
        safeRenderSentenceNotebook();
        if (typeof addXP === 'function') addXP(2);
        if (typeof showToast === 'function') showToast('✨ Đã lưu mẫu câu mới vào Sổ tay (+2 XP)!', 'success');
    };
    window.renderNotebook = safeRenderSentenceNotebook;

    // Kiến trúc Single Router: Không ghi đè logic định tuyến của app_controller.js, chỉ bọc (wrap) để gắn thêm sub-tab Từ vựng khi mở 'notebook'
    const _baseSwitchTab = window.switchTab;
    // Đăng ký hook khi mở tab Sổ tay (không ghi đè Router trung tâm)
    window.onEnterNotebookTab = function () {
        injectVocabSubTabsIntoNotebook();
        const targetSub = getVocabBank().length > 0 ? 'vocab' : currentNotebookSubTab;
        switchNotebookSubTab(targetSub);
    };

    // ==================== TÍNH NĂNG V6: CHẠM VÀO CẢ Ô TỪ TRONG "CÂU TRẢ LỜI CHUẨN" LẪN "CÁCH DIỄN ĐẠT KHÁC" ====================

    // Khi người học bấm vào 1 từ trên câu Đáp án chuẩn hoặc Cách diễn đạt khác -> Mở ngay Modal Lưu từ đã điền sẵn Từ + Nghĩa chuẩn + IPA + Câu ví dụ gốc
    window.onSampleWordClick = function (encodedWord, event) {
        if (event && event.stopPropagation) event.stopPropagation();
        const rawWord = decodeURIComponent(encodedWord || '').trim();
        const cleanWord = rawWord.replace(/^[^a-zA-Z0-9']+|[^a-zA-Z0-9']+$/g, '');
        if (!cleanWord) return;
        const resolvedClick = (window.VA_LEMMA_RESOLVER && typeof window.VA_LEMMA_RESOLVER.resolve === 'function')
            ? window.VA_LEMMA_RESOLVER.resolve(cleanWord)
            : null;
        const targetWord = (resolvedClick && resolvedClick.autoNormalizeOnSave) ? resolvedClick.canonical : cleanWord;

        const list = getVocabBank();
        const matchObj = (window.VA_STORAGE && window.VA_STORAGE.vocab && typeof window.VA_STORAGE.vocab.findMatch === 'function')
            ? window.VA_STORAGE.vocab.findMatch(targetWord)
            : { card: list.find(item => (item.en || '').toLowerCase() === targetWord.toLowerCase() || (item.en || '').toLowerCase() === cleanWord.toLowerCase()) };
        const existing = matchObj && matchObj.card;
        if (existing) {
            if (typeof showToast === 'function') {
                showToast(`Từ "${existing.en}" đã có trong Sổ tay! Bạn có thể xem hoặc chỉnh sửa tại đây.`, 'info');
            }
            window.openQuickAddVocabModal(existing.id);
            return;
        }

        const currentQ = (typeof getActiveQuestionObject === 'function') ? getActiveQuestionObject() : null;
        const dictEntry = lookupCoreDictionary(targetWord) || lookupCoreDictionary(cleanWord);
        const pickedEx = pickMatchedExampleForWord(cleanWord, currentQ, dictEntry, targetWord);
        const exampleEn = pickedEx.exampleEn;
        const exampleVi = pickedEx.exampleVi;
        const level = currentQ && typeof normalizeCEFRLevel === 'function' ? normalizeCEFRLevel(currentQ.level) : 'A2';
        const exactVi = lookupOfflineVietnameseMeaning(targetWord) || lookupOfflineVietnameseMeaning(cleanWord);

        window.openQuickAddVocabModal(null);

        const enInput = document.getElementById('custom-vocab-en');
        const ipaInput = document.getElementById('custom-vocab-ipa');
        const viInput = document.getElementById('custom-vocab-vi');
        const exInput = document.getElementById('custom-vocab-ex');
        const exViInput = document.getElementById('custom-vocab-ex-vi');
        const levelSelect = document.getElementById('custom-vocab-level');
        const emojiInput = document.getElementById('custom-vocab-emoji');

        const formEl = document.querySelector('#quick-add-vocab-modal form');
        if (formEl) {
            formEl.dataset.exampleVi = exampleVi;
        }

        if (enInput) enInput.value = targetWord;
        if (ipaInput) ipaInput.value = getPhraseIPA(targetWord);
        if (viInput) {
            viInput.value = exactVi || 'Đang tra nghĩa chuẩn...';
            viInput.dataset.autoFilled = '1';
            // Nếu người dùng tự gõ sửa tay vào ô nghĩa thì tắt cờ autoFilled để không bị API ghi đè
            viInput.addEventListener('input', function () {
                this.dataset.autoFilled = '0';
            }, { once: true });
        }
        if (exInput) exInput.value = exampleEn;
        if (exViInput) exViInput.value = exampleVi;
        if (levelSelect) levelSelect.value = level;
        if (emojiInput) emojiInput.value = suggestVisualEmoji(cleanWord, exactVi);

        // Nếu chưa có nghĩa trong CORE_VI_DICT thì gọi API lấy nghĩa chuẩn ngay lập tức
        if (!exactVi) {
            fetchVietnameseMeaningAPI(cleanWord).then(apiVi => {
                const targetVi = document.getElementById('custom-vocab-vi');
                if (targetVi && targetVi.dataset.autoFilled === '1') {
                    targetVi.value = apiVi || '';
                    if (!apiVi) targetVi.focus();
                    const targetEmoji = document.getElementById('custom-vocab-emoji');
                    if (targetEmoji && apiVi) targetEmoji.value = suggestVisualEmoji(cleanWord, apiVi);
                }
            });
        }

        window.autoPreviewModalIPA(targetWord, true);
    };

    // 1. Gắn sự kiện lưu từ trực tiếp vào các Ô TỪ + IPA trong khung "Câu trả lời chuẩn & Luyện phát âm"
    function enhanceStandardAnswerWordCards(resultPanel, savedWordsSet) {
        if (!resultPanel) return;

        // Tìm tất cả các ô thẻ từ có chứa chữ tiếng Anh ở dòng trên và phiên âm /.../ ở dòng dưới
        const allSpans = resultPanel.querySelectorAll('span, div');
        let firstWordCardContainer = null;

        allSpans.forEach(el => {
            // Kiểm tra xem thẻ này có phải là dòng phiên âm /.../ nằm trong 1 ô từ không
            const text = (el.textContent || '').trim();
            if (text.length >= 2 && text.startsWith('/') && text.endsWith('/') && el.previousElementSibling) {
                const wordEl = el.previousElementSibling;
                const cardBox = el.parentElement;
                if (!cardBox || cardBox.dataset.vocabCardBound === '1') return;

                const rawWordText = (wordEl.textContent || '').trim();
                const cleanWord = rawWordText.replace(/^[^a-zA-Z0-9']+|[^a-zA-Z0-9']+$/g, '');
                if (!cleanWord) return;

                cardBox.dataset.vocabCardBound = '1';
                cardBox.dataset.vocabCleanWord = cleanWord.toLowerCase();
                if (!firstWordCardContainer && cardBox.parentElement) {
                    firstWordCardContainer = cardBox.parentElement;
                }

                const encoded = encodeURIComponent(cleanWord);
                const isSaved = (window.VA_STORAGE && window.VA_STORAGE.vocab && typeof window.VA_STORAGE.vocab.has === 'function')
                    ? window.VA_STORAGE.vocab.has(cleanWord)
                    : savedWordsSet.has(cleanWord.toLowerCase());

                // Cho phép bấm trực tiếp vào ô từ (Vừa phát âm vừa mở bảng lưu từ, hoặc thêm nút + nhỏ góc trên ô)
                cardBox.classList.add('relative', 'group', 'cursor-pointer', 'transition-all');
                if (isSaved) {
                    cardBox.classList.add('ring-2', 'ring-emerald-400', 'bg-emerald-50/40');
                } else {
                    cardBox.classList.add('hover:border-indigo-400', 'hover:shadow-sm');
                }
                cardBox.title = `Chạm để lưu nhanh từ '${cleanWord}' vào Sổ tay (+2 XP)`;

                cardBox.setAttribute('data-va-word', cleanWord);
                cardBox.removeAttribute('onclick');
                // Gắn sự kiện click duy nhất vào ô từ: đọc phát âm 1 lần + hiện Popover 1 chạm
                cardBox.addEventListener('click', function (ev) {
                    ev.stopPropagation();
                    if (typeof speakText === 'function') {
                        speakText(cleanWord, null, 0.9);
                    }
                    if (typeof window.showWordPopover === 'function') {
                        window.showWordPopover(cleanWord, cardBox, () => window.onSampleWordClick(encoded, ev));
                    } else {
                        window.onSampleWordClick(encoded, ev);
                    }
                });
            }
        });

        // Thêm dòng chỉ dẫn ngay bên dưới khung "Câu trả lời chuẩn & Luyện phát âm"
        if (firstWordCardContainer && !document.getElementById('standard-box-word-tip')) {
            const tipEl = document.createElement('div');
            tipEl.id = 'standard-box-word-tip';
            tipEl.className = 'mt-2.5 pt-2 border-t border-indigo-100/80 flex items-center justify-between gap-2 text-[11px] font-bold text-indigo-600';
            tipEl.innerHTML = `
                <span class="flex items-center gap-1.5">
                    <i class="fa-solid fa-hand-pointer text-[10px]"></i>
                    <span>Mẹo: Chạm trực tiếp vào bất kỳ <strong>ô từ vựng</strong> nào ở trên để nghe phát âm & lưu nhanh vào Sổ tay (+2 XP)</span>
                </span>
            `;
            firstWordCardContainer.insertAdjacentElement('afterend', tipEl);
        }
    }

    function enhanceSampleCasualWithClickableWords() {
        const resultPanel = document.getElementById('result-panel');
        if (!resultPanel || resultPanel.classList.contains('hidden')) return;

        const vocabList = getVocabBank();
        const savedWordsSet = new Set();
        vocabList.forEach(v => {
            if (!v) return;
            if (v.en) savedWordsSet.add(String(v.en).trim().toLowerCase());
            if (v.lemma) savedWordsSet.add(String(v.lemma).trim().toLowerCase());
            if (Array.isArray(v.linkedForms)) {
                v.linkedForms.forEach(f => {
                    const val = String((f && f.form) || f || '').trim().toLowerCase();
                    if (val) savedWordsSet.add(val);
                });
            }
        });

        // Chỉ gắn sự kiện chạm lưu từ vào các Ô TỪ + IPA trong khung "Câu trả lời chuẩn & Luyện phát âm"
        enhanceStandardAnswerWordCards(resultPanel, savedWordsSet);
    }

    let isEnhancingHints = false;
    function safeTriggerEnhanceHints() {
        if (isEnhancingHints) return;
        const hintsList = document.getElementById('hints-list');
        if (!hintsList) return;
        if (!hintsList.querySelector('[data-va-hints-enhanced="1"]')) {
            isEnhancingHints = true;
            enhanceHintsListWithSaveButtons();
            setTimeout(() => { isEnhancingHints = false; }, 30);
        }
    }

    function initVocabModuleHooks() {
        const viewNotebook = document.getElementById('view-notebook');
        const mainEl = document.querySelector('main');
        if (viewNotebook && mainEl && viewNotebook.parentElement !== mainEl) {
            mainEl.appendChild(viewNotebook);
        }

        injectVocabSubTabsIntoNotebook();
        safeTriggerEnhanceHints();
        updateCombinedNotebookBadge();

        const hintsListEl = document.getElementById('hints-list');
        if (hintsListEl) {
            const observer = new MutationObserver(() => safeTriggerEnhanceHints());
            observer.observe(hintsListEl, { childList: true });
        }

        const resultPanelEl = document.getElementById('result-panel');
        if (resultPanelEl) {
            const resObserver = new MutationObserver(() => {
                if (!resultPanelEl.classList.contains('hidden')) {
                    setTimeout(enhanceSampleCasualWithClickableWords, 60);
                }
            });
            resObserver.observe(resultPanelEl, { attributes: true, childList: true });
        }

        document.addEventListener('click', (e) => {
            const btn = e.target.closest('button');
            if (!btn) return;
            const txt = (btn.innerText || '').toLowerCase();
            if (txt.includes('kiểm tra') || txt.includes('xem đáp án') || txt.includes('đáp án')) {
                setTimeout(enhanceSampleCasualWithClickableWords, 120);
            }
        });

        // Bắt thêm phím tắt Enter (Kiểm tra) và F4 (Xem đáp án)
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === 'F4') {
                setTimeout(enhanceSampleCasualWithClickableWords, 150);
            }
        });

        if (typeof window.updateNotebookBadge === 'function') {
            const origBadge = window.updateNotebookBadge;
            window.updateNotebookBadge = function () {
                origBadge.apply(this, arguments);
                updateCombinedNotebookBadge();
            };
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initVocabModuleHooks);
    } else {
        initVocabModuleHooks();
    }
})();
