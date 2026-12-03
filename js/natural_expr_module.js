/**
 * MODULE: DIỄN ĐẠT TỰ NHIÊN (js/natural_expr_module.js)
 * - Trang riêng độc lập: #view-natural-expr (Menu: "Diễn đạt tự nhiên")
 * - Luồng học 3 bước chuẩn ViệtAnh Master:
 *     1) Viết ý tiếng Việt bạn muốn nói (hoặc bấm Gợi ý ngẫu nhiên từ 24 tình huống giàu Collocations)
 *     2) Thử tự dịch sang tiếng Anh trước (hoặc bấm "Bí quá, gợi ý thẳng cho mình")
 *     3) AI chấm câu tự dịch + gợi ý Câu đơn giản (A1–A2) + Câu tự nhiên như bản xứ + Bóc tách chuẩn Collocations A1–B1
 * - Tái sử dụng 100% cấu hình Gemini AI sẵn có (#view-ai-settings) & hệ thống phát âm speakText()
 * - Giọng văn xuyên suốt: "bạn – mình" (người bạn học cùng người dùng)
 * - Tối ưu localStorage: giữ toàn bộ câu đã ghim + tối đa 50 câu chưa ghim gần nhất
 */
(function (global) {
    const STORAGE_KEY = 'va_natural_expr_v1';
    const MAX_UNSAVED_HISTORY = 50;

    const TONE_OPTIONS = [
        {
            id: 'casual',
            label: 'Thân mật hằng ngày',
            icon: 'fa-mug-hot',
            desc: 'Nói chuyện với bạn bè, gia đình, đồng nghiệp thân'
        },
        {
            id: 'polite',
            label: 'Lịch sự / Công việc',
            icon: 'fa-briefcase',
            desc: 'Giao tiếp với sếp, khách hàng, người mới quen'
        },
        {
            id: 'simple',
            label: 'Ngắn gọn dễ nhớ (A1–A2)',
            icon: 'fa-seedling',
            desc: 'Ưu tiên từ quen thuộc, dễ mở miệng nói ngay'
        }
    ];

    // 24 tình huống đời sống giàu Collocations thông dụng A1–B1
    const SAMPLE_POOL = [
        { vi: 'Hôm nay mình hơi đuối, chắc tối nay ở nhà nghỉ sớm thôi.', tone: 'casual', hint: 'Đời sống' },
        { vi: 'Xin lỗi bạn nhé, đường tắc quá nên mình tới trễ khoảng 10 phút.', tone: 'casual', hint: 'Hẹn gặp' },
        { vi: 'Bạn gửi lại giúp mình file đó trước 5 giờ chiều nay được không?', tone: 'polite', hint: 'Công việc' },
        { vi: 'Món này ngon thật đấy, nhưng hơi cay một chút so với mình.', tone: 'simple', hint: 'Ăn uống' },
        { vi: 'Dạo này mình hay thức khuya nên sáng dậy rất mệt.', tone: 'casual', hint: 'Thói quen' },
        { vi: 'Mình cần nghỉ giải lao 10 phút rồi làm tiếp nhé.', tone: 'casual', hint: 'Công việc' },
        { vi: 'Trời trở lạnh rồi, bạn nhớ mặc ấm kẻo bị cảm đấy.', tone: 'casual', hint: 'Sức khỏe' },
        { vi: 'Mình vẫn chưa đưa ra quyết định cuối cùng về chuyện đó.', tone: 'polite', hint: 'Quyết định' },
        { vi: 'Ngoài trời đang mưa rất to, chắc mình phải chờ tạnh mưa đã.', tone: 'simple', hint: 'Thời tiết' },
        { vi: 'Mỗi ngày mình cố gắng dành ra 15 phút để luyện nói tiếng Anh.', tone: 'simple', hint: 'Học tập' },
        { vi: 'Hôm nay mình có một cuộc họp quan trọng với khách hàng lúc 3 giờ.', tone: 'polite', hint: 'Công sở' },
        { vi: 'Lâu rồi mình không giữ liên lạc với vài người bạn cấp 3.', tone: 'casual', hint: 'Bạn bè' },
        { vi: 'Xin lỗi nhé, lúc nãy mình lỡ mắc một lỗi nhỏ trong bảng tính.', tone: 'polite', hint: 'Công việc' },
        { vi: 'Cửa hàng này đang giảm giá mạnh cuối tuần đấy.', tone: 'simple', hint: 'Mua sắm' },
        { vi: 'Cuối tuần này nhà mình định đi ăn ngoài đổi gió một bữa.', tone: 'casual', hint: 'Gia đình' },
        { vi: 'Gần đây mình thấy khá áp lực vì nhiều việc dồn cùng lúc.', tone: 'casual', hint: 'Cảm xúc' },
        { vi: 'Từ tuần này mình bắt đầu tập thể dục đều đặn mỗi sáng.', tone: 'simple', hint: 'Sức khỏe' },
        { vi: 'Bạn có thể giúp mình một tay với phần này được không?', tone: 'casual', hint: 'Nhờ giúp' },
        { vi: 'Tối nay mình bận đột xuất rồi, mình hẹn hôm khác được không?', tone: 'casual', hint: 'Hẹn gặp' },
        { vi: 'Cứ luyện đều mỗi ngày, chắc chắn bạn sẽ thấy tiến bộ rõ rệt.', tone: 'casual', hint: 'Động lực' },
        { vi: 'Mình vừa bị lỡ chuyến xe buýt nên phải chờ chuyến sau.', tone: 'simple', hint: 'Di chuyển' },
        { vi: 'Dạo này mình đang cố gắng tiết kiệm tiền cho chuyến du lịch cuối năm.', tone: 'casual', hint: 'Kế hoạch' },
        { vi: 'Cảm ơn bạn đã dành thời gian xem giúp mình bản nháp này nhé.', tone: 'polite', hint: 'Công việc' },
        { vi: 'Tranh thủ trời đẹp, chiều nay mình ra công viên đi dạo chút đi.', tone: 'casual', hint: 'Thư giãn' }
    ];

    let store = {
        history: [] // [{ id, createdAt, vi, userEn, tone, saved, result: {...} }]
    };

    let uiState = {
        activeTab: 'practice', // 'practice' | 'history'
        historyFilter: 'all',  // 'all' | 'saved'
        viInput: '',
        enInput: '',
        tone: 'casual',
        sampleIndices: [0, 1, 2, 3],
        lastRandomIdx: -1,
        isLoading: false,
        errorMsg: '',
        needApiKey: false,
        currentRecord: null,
        showGuide: false
    };

    // ==================== TIỆN ÍCH CƠ BẢN ====================
    function esc(s) {
        return String(s || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function safeJsStr(s) {
        return String(s || '')
            .replace(/\\/g, '\\\\')
            .replace(/'/g, "\\'")
            .replace(/\r?\n/g, ' ');
    }

    function notify(msg, type = 'info') {
        if (typeof global.showToast === 'function') {
            global.showToast(msg, type);
        }
    }

    function speakSentence(text, btnEl = null, rate = 0.9) {
        const clean = String(text || '').trim();
        if (!clean) return;
        if (typeof global.speakText === 'function') {
            global.speakText(clean, btnEl, rate, { forceTTS: true });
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

    function copyText(text) {
        const clean = String(text || '').trim();
        if (!clean) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(clean)
                .then(() => notify('Đã chép câu tiếng Anh để bạn dùng ngay!', 'success'))
                .catch(() => fallbackCopy(clean));
        } else {
            fallbackCopy(clean);
        }
    }

    function fallbackCopy(text) {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try {
            document.execCommand('copy');
            notify('Đã chép câu tiếng Anh để bạn dùng ngay!', 'success');
        } catch (e) {}
        document.body.removeChild(ta);
    }

    // ==================== LƯU TRỮ LOCALSTORAGE (GIỮ TOÀN BỘ ĐÃ GHIM + 50 CÂU GẦN NHẤT) ====================
    function loadStore() {
        try {
            const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
            if (raw && Array.isArray(raw.history)) {
                store.history = raw.history;
            }
        } catch (e) {
            store.history = [];
        }
    }

    function pruneHistory() {
        const saved = store.history.filter(item => item && item.saved);
        const unsaved = store.history.filter(item => item && !item.saved);
        const combined = [...saved, ...unsaved.slice(0, MAX_UNSAVED_HISTORY)];
        combined.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        store.history = combined;
    }

    function saveStore() {
        pruneHistory();
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
        } catch (e) {
            // Dự phòng nếu trình duyệt chạm trần 5MB: bỏ bớt câu chưa ghim trước
            store.history = store.history.filter(item => item && item.saved).slice(0, 40);
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
            } catch (err) {}
        }
    }

    // ==================== ĐỌC CẤU HÌNH GEMINI AI SẴN CÓ & MỞ TRANG CÀI ĐẶT ====================
    function getExistingGeminiConfig() {
        let apiKey = '';
        let model = 'gemini-2.5-flash';
        let enabled = true;

        if (global.AI_CONFIG && typeof global.AI_CONFIG === 'object') {
            if (global.AI_CONFIG.apiKey) apiKey = String(global.AI_CONFIG.apiKey).trim();
            if (global.AI_CONFIG.model) model = String(global.AI_CONFIG.model).trim();
            if (global.AI_CONFIG.enabled === false) enabled = false;
        }

        if (!apiKey) {
            const jsonKeys = ['va_ai_config', 'AI_CONFIG', 'va_gemini_config'];
            for (const k of jsonKeys) {
                try {
                    const obj = JSON.parse(localStorage.getItem(k) || 'null');
                    if (obj && typeof obj === 'object') {
                        if (obj.apiKey) apiKey = String(obj.apiKey).trim();
                        if (obj.model) model = String(obj.model).trim();
                        if (obj.enabled === false) enabled = false;
                        if (apiKey) break;
                    }
                } catch (e) {}
            }
        }

        if (!apiKey) {
            const strKeys = ['va_gemini_api_key', 'va_ai_api_key', 'gemini_api_key', 'GEMINI_API_KEY'];
            for (const k of strKeys) {
                const v = (localStorage.getItem(k) || '').trim();
                if (v) {
                    apiKey = v;
                    break;
                }
            }
        }

        const storedModel = (localStorage.getItem('va_gemini_model') || localStorage.getItem('va_ai_model') || '').trim();
        if (storedModel) model = storedModel;

        const storedEnabled = localStorage.getItem('va_ai_enabled');
        if (storedEnabled === '0' || storedEnabled === 'false') enabled = false;

        return { apiKey, model, enabled };
    }

    function openGeminiSettingsPage() {
        const triggers = Array.from(document.querySelectorAll('button, a, [role="button"]'));
        const geminiBtn =
            document.querySelector(
                '[onclick*="ai-settings"], [onclick*="AiSettings"], [onclick*="aiSettings"], [onclick*="openGemini"], [data-tab="ai-settings"], [data-view="ai-settings"], #nav-ai-btn'
            ) ||
            triggers.find(el => {
                const txt = (el.textContent || '').trim();
                return (/^gemini ai$/i.test(txt) || /cài đặt gemini ai/i.test(txt)) && !/hồ sơ|tài khoản/i.test(txt);
            });

        if (geminiBtn) {
            geminiBtn.click();
            return;
        }
        if (typeof global.openAiSettingsPage === 'function') {
            global.openAiSettingsPage();
            return;
        }
        if (typeof global.openAiSettingsModal === 'function') {
            global.openAiSettingsModal();
            return;
        }
        const aiView = document.getElementById('view-ai-settings');
        if (aiView) {
            const mainEl = document.querySelector('main');
            if (mainEl) {
                Array.from(mainEl.children).forEach(el => {
                    if (el.id && el.id.startsWith('view-')) el.classList.add('hidden');
                });
            }
            aiView.classList.remove('hidden');
            window.scrollTo(0, 0);
        }
    }

    // ==================== GỌI GEMINI AI PHÂN TÍCH & BÓC TÁCH COLLOCATIONS A1–B1 ====================
    function buildPrompt(viText, userEn, toneId) {
        const toneObj = TONE_OPTIONS.find(t => t.id === toneId) || TONE_OPTIONS[0];
        const hasAttempt = Boolean(userEn);

        return [
            'Bạn là một người bạn học tiếng Anh thân thiện, đồng hành cùng người dùng Việt Nam đang học trình độ A1–B1.',
            'QUY TẮC XƯNG HÔ BẮT BUỘC: Luôn xưng "mình" và gọi người học là "bạn" (tuyệt đối không xưng thầy/cô/tôi và không gọi em). Giọng văn gần gũi, động viên, thực tế, dễ hiểu.',
            `Ý tiếng Việt bạn ấy muốn nói: "${viText}"`,
            `Sắc thái mong muốn: ${toneObj.label} (${toneObj.desc}).`,
            hasAttempt
                ? `Câu tiếng Anh bạn ấy đã thử tự dịch trước: "${userEn}"`
                : 'Bạn ấy chưa tự dịch trước mà muốn mình gợi ý thẳng cách diễn đạt tự nhiên.',
            'NGUYÊN TẮC COLLOCATIONS BẮT BUỘC:',
            '1) Khi viết "naturalEn" và "alternativeEn", ưu tiên dùng các COLLOCATIONS (cụm kết hợp từ tự nhiên) và Phrasal Verbs tần suất cao trong giao tiếp đời thật trình độ A1–B1 (VD: stay up late, take a break, heavy rain, make a decision, catch a cold, keep in touch, give someone a hand, make a mistake, get stuck in traffic...).',
            '2) TRÁNH thành ngữ sách vở, cổ điển hoặc ít dùng ngoài đời thực (như "burn the midnight oil", "raining cats and dogs", "under the weather" trừ khi thật sự tự nhiên).',
            '3) Mảng "chunks" phải lọc ĐÚNG 2 đến 3 Collocations hoặc Phrasal Verbs có giá trị học cao trích từ các câu gợi ý. TUYỆT ĐỐI KHÔNG nhặt cụm ghép hiển nhiên, quá tầm thường (như "rainy days", "very tired", "my friend", "today", "a little bit").',
            'Hãy phân tích ngắn gọn, đúng trọng tâm và CHỈ trả về JSON hợp lệ (không bọc markdown ```json) theo đúng cấu trúc:',
            '{',
            '  "hasUserAttempt": true/false,',
            '  "score": 0-10 (nếu hasUserAttempt = false thì để null),',
            '  "statusLabel": "Rất ổn rồi!" | "Chỉnh nhẹ chút nhé" | "Cùng sửa lại nhé" (hoặc "" nếu không có câu tự dịch),',
            '  "userFeedbackVi": "Nhận xét 1-2 câu theo giọng bạn - mình: khen điểm làm tốt và chỉ rõ lỗi ngữ pháp/tự nhiên nếu có (để rỗng nếu không tự dịch)",',
            '  "correctedUserEn": "Câu sửa lại sát ý từ bản tự dịch của bạn ấy (để rỗng nếu không tự dịch)",',
            '  "simpleEn": "Cách nói đơn giản, ngắn gọn trình độ A1-A2 để dễ mở miệng nói ngay",',
            '  "simpleIpa": "Phiên âm IPA Anh-Mỹ chuẩn đặt trong cặp dấu /.../",',
            '  "naturalEn": "Cách nói tự nhiên như người bản xứ hay dùng trong đời thật đúng sắc thái yêu cầu, có lồng Collocation thông dụng",',
            '  "naturalIpa": "Phiên âm IPA Anh-Mỹ chuẩn đặt trong cặp dấu /.../",',
            '  "alternativeEn": "1 cách nói tự nhiên khác gọn gàng (dùng thêm 1 Collocation/cách ghép từ đời thường khác)",',
            '  "buddyNoteVi": "Giải thích 2-3 câu giọng bạn - mình: chỉ rõ vì sao người bản xứ ghép Collocation đó thay vì dịch từng chữ tiếng Việt sang tiếng Anh",',
            '  "chunks": [',
            '    {',
            '      "en": "Collocation hoặc Phrasal Verb đắt giá (2-5 từ, dạng nguyên mẫu dễ tái sử dụng)",',
            '      "type": "Collocation" | "Phrasal Verb" | "Cụm giao tiếp",',
            '      "ipa": "/phiên âm IPA/",',
            '      "vi": "nghĩa tiếng Việt ngắn gọn, tự nhiên",',
            '      "exampleEn": "1 câu ví dụ ngắn khác dễ áp dụng ngay trong đời sống",',
            '      "exampleVi": "dịch nghĩa tiếng Việt của câu ví dụ"',
            '    }',
            '  ]',
            '}'
        ].join('\n');
    }

    async function submitToAI(skipSelfTranslate = false) {
        if (uiState.isLoading) return;

        const viEl = document.getElementById('va-ne-vi-input');
        const enEl = document.getElementById('va-ne-en-input');
        if (viEl) uiState.viInput = viEl.value;
        if (enEl) uiState.enInput = enEl.value;

        const viText = uiState.viInput.trim();
        const userEn = skipSelfTranslate ? '' : uiState.enInput.trim();

        if (!viText) {
            notify('Bạn hãy gõ ý tiếng Việt muốn nói trước nhé!', 'warning');
            if (viEl) viEl.focus();
            return;
        }

        const cfg = getExistingGeminiConfig();
        if (!cfg.enabled) {
            uiState.needApiKey = true;
            uiState.errorMsg = 'Trợ lý Gemini AI đang tạm tắt. Bạn bật lại trong trang Cài đặt Gemini AI để dùng nhé.';
            renderPage();
            return;
        }

        if (!cfg.apiKey) {
            uiState.needApiKey = true;
            uiState.errorMsg = 'Bạn chưa gắn Gemini API Key cá nhân. Chỉ mất khoảng 30 giây lấy khóa miễn phí trong trang Cài đặt Gemini AI nhé!';
            renderPage();
            return;
        }

        uiState.isLoading = true;
        uiState.errorMsg = '';
        uiState.needApiKey = false;
        renderPage();

        try {
            // Lưu ý khi nâng lên Next.js: chỉ cần đổi endpoint này sang POST /api/natural-expression
            const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(cfg.model)}:generateContent?key=${encodeURIComponent(cfg.apiKey)}`;
            const reqOptions = {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: buildPrompt(viText, userEn, uiState.tone) }] }],
                    generationConfig: {
                        temperature: 0.35,
                        responseMimeType: 'application/json'
                    }
                })
            };

            const res = (typeof global.fetchWithBackoff === 'function')
                ? await global.fetchWithBackoff(endpoint, reqOptions, 2, 800)
                : await fetch(endpoint, reqOptions);

            if (!res.ok) {
                const errText = await res.text();
                throw new Error(`HTTP ${res.status}: ${errText.slice(0, 140)}`);
            }

            const data = await res.json();
            const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
            const cleaned = rawText.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
            const parsed = JSON.parse(cleaned);

            const record = {
                id: 'ne_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
                createdAt: Date.now(),
                vi: viText,
                userEn: userEn,
                tone: uiState.tone,
                saved: false,
                result: {
                    hasUserAttempt: Boolean(userEn),
                    score: userEn && parsed.score !== null && parsed.score !== undefined ? Number(parsed.score) : null,
                    statusLabel: String(parsed.statusLabel || '').trim(),
                    userFeedbackVi: String(parsed.userFeedbackVi || '').trim(),
                    correctedUserEn: String(parsed.correctedUserEn || '').trim(),
                    simpleEn: String(parsed.simpleEn || '').trim(),
                    simpleIpa: String(parsed.simpleIpa || '').trim(),
                    naturalEn: String(parsed.naturalEn || '').trim(),
                    naturalIpa: String(parsed.naturalIpa || '').trim(),
                    alternativeEn: String(parsed.alternativeEn || '').trim(),
                    buddyNoteVi: String(parsed.buddyNoteVi || '').trim(),
                    chunks: Array.isArray(parsed.chunks) ? parsed.chunks.slice(0, 4).map(c => ({
                        en: String(c?.en || '').trim(),
                        type: String(c?.type || 'Collocation').trim(),
                        ipa: String(c?.ipa || '').trim(),
                        vi: String(c?.vi || '').trim(),
                        exampleEn: String(c?.exampleEn || '').trim(),
                        exampleVi: String(c?.exampleVi || '').trim()
                    })).filter(c => c.en) : []
                }
            };

            uiState.currentRecord = record;
            store.history.unshift(record);
            saveStore();
        } catch (err) {
            uiState.errorMsg = `Mình chưa kết nối được với Gemini lúc này (${err.message || 'Lỗi mạng'}). Bạn kiểm tra lại mạng hoặc khóa API rồi thử lại nhé!`;
        } finally {
            uiState.isLoading = false;
            renderPage();
            setTimeout(() => {
                const resBox = document.getElementById('va-ne-result-section');
                if (resBox) resBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 80);
        }
    }

    // ==================== LIÊN THÔNG SỔ TAY & LƯU COLLOCATIONS VÀO SRS ====================
    function toggleSaveRecord(recordId) {
        const rec = store.history.find(h => h.id === recordId);
        if (!rec) return;
        rec.saved = !rec.saved;
        if (uiState.currentRecord && uiState.currentRecord.id === recordId) {
            uiState.currentRecord = rec;
        }
        saveStore();
        notify(rec.saved ? 'Đã ghim mẫu câu vào danh sách yêu thích của bạn!' : 'Đã bỏ ghim mẫu câu này.', rec.saved ? 'success' : 'info');
        renderPage();
    }

    function saveRecordToMainNotebook(recordId) {
        const rec = store.history.find(h => h.id === recordId) || uiState.currentRecord;
        if (!rec || !rec.result) return;

        rec.saved = true;
        saveStore();

        const naturalEn = rec.result.naturalEn || rec.result.simpleEn || '';
        const altEn = rec.result.alternativeEn || rec.result.simpleEn || naturalEn;
        if (!naturalEn) return;

        const newEntry = {
            id: 'ne_nb_' + Date.now(),
            vi: rec.vi,
            casual: naturalEn,
            formal: altEn,
            sampleCasual: naturalEn,
            sampleFormal: altEn,
            structure: 'Diễn đạt tự nhiên',
            structureName: 'Diễn đạt tự nhiên',
            context: 'Diễn đạt tự nhiên',
            ipa: rec.result.naturalIpa || '',
            topic: 'Diễn đạt tự nhiên',
            level: rec.tone === 'simple' ? 'A2' : 'B1',
            note: rec.result.buddyNoteVi || '',
            source: 'natural_expr',
            savedAt: new Date().toISOString()
        };

        try {
            const appState = (typeof state !== 'undefined' && state) ? state : global.state;

            if (appState && Array.isArray(appState.notebook)) {
                const exists = appState.notebook.some(
                    item => String(item.casual || item.sampleCasual || '').trim().toLowerCase() === naturalEn.toLowerCase()
                );
                if (exists) {
                    notify('Mẫu câu này đã có sẵn trong Sổ tay (Tab Mẫu câu) của bạn rồi!', 'info');
                    renderPage();
                    return;
                }

                appState.notebook.unshift(newEntry);

                if (typeof saveProgress === 'function') saveProgress();
                else if (typeof saveState === 'function') saveState();
                else if (typeof global.saveState === 'function') global.saveState();
                else {
                    try { localStorage.setItem('va_notebook', JSON.stringify(appState.notebook)); } catch (e) {}
                }

                if (typeof updateNotebookBadge === 'function') updateNotebookBadge();
                else if (typeof global.updateNotebookBadge === 'function') global.updateNotebookBadge();

                if (typeof renderNotebook === 'function') renderNotebook();

                notify('Đã đưa mẫu câu vào Sổ tay → Tab Mẫu câu của bạn rồi nhé!', 'success');
            } else {
                let savedList = JSON.parse(localStorage.getItem('va_notebook') || '[]');
                if (!Array.isArray(savedList)) savedList = [];
                const exists = savedList.some(
                    item => String(item.casual || item.sampleCasual || '').trim().toLowerCase() === naturalEn.toLowerCase()
                );
                if (!exists) {
                    savedList.unshift(newEntry);
                    localStorage.setItem('va_notebook', JSON.stringify(savedList));
                }
                notify('Đã lưu mẫu câu vào Sổ tay (Tab Mẫu câu)!', 'success');
            }
        } catch (e) {
            notify('Đã ghim câu vào mục Đã lưu của Diễn đạt tự nhiên!', 'info');
        }
        renderPage();
    }

    function isChunkInVocabBank(term) {
        const key = String(term || '').trim().toLowerCase();
        if (!key) return false;
        try {
            const raw = JSON.parse(localStorage.getItem('va_vocab_bank') || '[]');
            if (Array.isArray(raw)) {
                return raw.some(v => String(v?.en || '').trim().toLowerCase() === key);
            }
        } catch (e) {}
        return false;
    }

    function saveChunkToVocabSRS(recordId, chunkIdx) {
        const rec = store.history.find(h => h.id === recordId) || uiState.currentRecord;
        if (!rec || !rec.result || !Array.isArray(rec.result.chunks)) return;
        const chunk = rec.result.chunks[chunkIdx];
        if (!chunk || !chunk.en) return;

        try {
            let bank = JSON.parse(localStorage.getItem('va_vocab_bank') || '[]');
            if (!Array.isArray(bank)) bank = [];
            const exists = bank.some(v => String(v?.en || '').trim().toLowerCase() === chunk.en.toLowerCase());
            if (exists) {
                notify(`Cụm "${chunk.en}" đã có sẵn trong Sổ tay từ vựng của bạn rồi!`, 'info');
                return;
            }

            const chunkType = String(chunk.type || 'Collocation').trim();
            const isPhrasal = /phrasal/i.test(chunkType);

            const newVocab = {
                id: 'ne_v_' + Date.now() + '_' + chunkIdx,
                en: chunk.en,
                vi: chunk.vi || '',
                ipa: chunk.ipa || '',
                pos: isPhrasal ? 'phr.v' : 'phr',
                level: rec.tone === 'simple' ? 'A2' : 'B1',
                exampleEn: chunk.exampleEn || rec.result.naturalEn || '',
                exampleVi: chunk.exampleVi || rec.vi || '',
                note: `${chunkType} • Lưu từ Diễn đạt tự nhiên`,
                source: 'natural_expr',
                reviewStage: 0,
                nextReviewDue: new Date().toISOString(),
                addedAt: new Date().toISOString()
            };

            bank.unshift(newVocab);
            localStorage.setItem('va_vocab_bank', JSON.stringify(bank));

            if (typeof global.updateNotebookBadge === 'function') global.updateNotebookBadge();
            if (typeof global.updateSrsVocabBadges === 'function') global.updateSrsVocabBadges();
            notify(`Đã lưu "${chunk.en}" vào Sổ tay từ vựng để ôn SRS!`, 'success');
            renderPage();
        } catch (e) {
            notify('Chưa lưu được vào Sổ tay từ vựng lúc này.', 'warning');
        }
    }

    function deleteHistoryRecord(recordId) {
        store.history = store.history.filter(h => h.id !== recordId);
        if (uiState.currentRecord && uiState.currentRecord.id === recordId) {
            uiState.currentRecord = null;
        }
        saveStore();
        notify('Đã xóa mục này khỏi lịch sử.', 'info');
        renderPage();
    }

    function clearUnsavedHistory() {
        const unsavedCount = store.history.filter(h => h && !h.saved).length;
        if (unsavedCount === 0) return;
        store.history = store.history.filter(h => h && h.saved);
        if (uiState.currentRecord && !uiState.currentRecord.saved) {
            uiState.currentRecord = null;
        }
        saveStore();
        notify(`Đã dọn gọn ${unsavedCount} câu chưa ghim (các câu đã ghim vẫn giữ nguyên).`, 'info');
        renderPage();
    }

    function loadRecordIntoEditor(recordId) {
        const rec = store.history.find(h => h.id === recordId);
        if (!rec) return;
        uiState.activeTab = 'practice';
        uiState.viInput = rec.vi || '';
        uiState.enInput = rec.userEn || '';
        uiState.tone = rec.tone || 'casual';
        uiState.currentRecord = rec;
        uiState.errorMsg = '';
        uiState.needApiKey = false;
        renderPage();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // ==================== TƯƠNG TÁC FORM & ĐỔI CÂU MẪU NGẪU NHIÊN ====================
    function setTab(tab) {
        uiState.activeTab = tab === 'history' ? 'history' : 'practice';
        renderPage();
    }

    function setHistoryFilter(filter) {
        uiState.historyFilter = filter === 'saved' ? 'saved' : 'all';
        renderPage();
    }

    function setTone(toneId) {
        const viEl = document.getElementById('va-ne-vi-input');
        const enEl = document.getElementById('va-ne-en-input');
        if (viEl) uiState.viInput = viEl.value;
        if (enEl) uiState.enInput = enEl.value;
        uiState.tone = toneId;
        renderPage();
    }

    function applyQuickSample(poolIdx) {
        const sample = SAMPLE_POOL[poolIdx];
        if (!sample) return;
        uiState.viInput = sample.vi;
        uiState.enInput = '';
        uiState.tone = sample.tone;
        uiState.lastRandomIdx = poolIdx;
        uiState.currentRecord = null;
        uiState.errorMsg = '';
        uiState.needApiKey = false;
        renderPage();
        setTimeout(() => {
            const enEl = document.getElementById('va-ne-en-input');
            if (enEl) enEl.focus();
        }, 50);
    }

    function pickRandomSample() {
        const candidates = [];
        for (let i = 0; i < SAMPLE_POOL.length; i++) {
            if (i !== uiState.lastRandomIdx && SAMPLE_POOL[i].vi !== uiState.viInput.trim()) {
                candidates.push(i);
            }
        }
        const chosen = candidates.length > 0
            ? candidates[Math.floor(Math.random() * candidates.length)]
            : Math.floor(Math.random() * SAMPLE_POOL.length);
        applyQuickSample(chosen);
        notify('Đã chọn 1 tình huống ngẫu nhiên giàu Collocation — bạn thử tự dịch xem nhé!', 'info');
    }

    function shuffleSampleChips() {
        const viEl = document.getElementById('va-ne-vi-input');
        const enEl = document.getElementById('va-ne-en-input');
        if (viEl) uiState.viInput = viEl.value;
        if (enEl) uiState.enInput = enEl.value;

        const all = SAMPLE_POOL.map((_, i) => i);
        // Ưu tiên đẩy các chỉ số chưa hiển thị lên trước để mỗi lần bấm đều thấy 4 câu mới
        const unseen = all.filter(i => !uiState.sampleIndices.includes(i));
        const pool = unseen.length >= 4 ? unseen : all;
        for (let i = pool.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [pool[i], pool[j]] = [pool[j], pool[i]];
        }
        uiState.sampleIndices = pool.slice(0, 4);
        renderPage();
    }

    function clearDraft() {
        uiState.viInput = '';
        uiState.enInput = '';
        uiState.currentRecord = null;
        uiState.errorMsg = '';
        uiState.needApiKey = false;
        renderPage();
        setTimeout(() => {
            const viEl = document.getElementById('va-ne-vi-input');
            if (viEl) viEl.focus();
        }, 50);
    }

    function toggleGuide() {
        uiState.showGuide = !uiState.showGuide;
        renderPage();
    }

    function handleInputKeydown(e) {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            submitToAI(false);
        }
    }

    // ==================== RENDER GIAO DIỆN ====================
    function getChunkTypeBadge(typeStr) {
        const t = String(typeStr || 'Collocation').trim();
        if (/phrasal/i.test(t)) {
            return '<span class="px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200/80 text-[10px] font-extrabold">Phrasal Verb</span>';
        }
        if (/collocation/i.test(t)) {
            return '<span class="px-1.5 py-0.5 rounded-md bg-violet-50 text-violet-700 border border-violet-200/80 text-[10px] font-extrabold">Collocation</span>';
        }
        return `<span class="px-1.5 py-0.5 rounded-md bg-sky-50 text-sky-700 border border-sky-200/80 text-[10px] font-extrabold">${esc(t)}</span>`;
    }

    function renderResultCard(rec) {
        if (!rec || !rec.result) return '';
        const r = rec.result;
        const toneMeta = TONE_OPTIONS.find(t => t.id === rec.tone) || TONE_OPTIONS[0];
        const score = r.score;
        const scoreColor = score >= 8
            ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
            : (score >= 6 ? 'bg-amber-100 text-amber-800 border-amber-200' : 'bg-rose-100 text-rose-800 border-rose-200');

        const userAttemptHtml = r.hasUserAttempt ? `
            <div class="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex items-center gap-2">
                        <span class="w-7 h-7 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs shrink-0">
                            <i class="fa-solid fa-spell-check"></i>
                        </span>
                        <h4 class="text-xs sm:text-sm font-extrabold text-slate-900">Nhận xét bản bạn tự dịch</h4>
                        ${r.statusLabel ? `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${scoreColor}">${esc(r.statusLabel)}</span>` : ''}
                    </div>
                    ${score !== null ? `<span class="text-xs sm:text-sm font-extrabold text-indigo-700">Điểm: ${score}/10</span>` : ''}
                </div>

                <div class="text-xs sm:text-sm text-slate-600 bg-white rounded-xl px-3.5 py-2.5 border border-slate-200/70">
                    <span class="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block mb-0.5">Câu bạn đã viết</span>
                    <p class="font-semibold text-slate-800">"${esc(rec.userEn)}"</p>
                </div>

                ${r.correctedUserEn && r.correctedUserEn.toLowerCase() !== rec.userEn.toLowerCase() ? `
                    <div class="flex items-center justify-between gap-2 bg-emerald-50/70 rounded-xl px-3.5 py-2.5 border border-emerald-200/80">
                        <div class="min-w-0">
                            <span class="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 block mb-0.5">Sửa lại cho chuẩn ngữ pháp</span>
                            <p class="text-xs sm:text-sm font-extrabold text-emerald-950">${esc(r.correctedUserEn)}</p>
                        </div>
                        <button type="button" onclick="window.VA_NATURAL_EXPR.speakSentence('${safeJsStr(r.correctedUserEn)}', this, 0.9)"
                            class="w-8 h-8 rounded-full bg-white hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 flex items-center justify-center shrink-0 transition-all cursor-pointer" title="Nghe câu đã sửa">
                            <i class="fa-solid fa-volume-high text-xs"></i>
                        </button>
                    </div>
                ` : ''}

                ${r.userFeedbackVi ? `
                    <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        <i class="fa-solid fa-comment-dots text-indigo-500 mr-1.5"></i>${esc(r.userFeedbackVi)}
                    </p>
                ` : ''}
            </div>
        ` : '';

        const chunksHtml = (r.chunks && r.chunks.length > 0) ? `
            <div class="space-y-2.5">
                <div class="flex items-center justify-between gap-2 flex-wrap">
                    <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                        <i class="fa-solid fa-gem text-amber-500"></i>
                        <span>Collocations &amp; Cụm đắt giá để bỏ túi (${r.chunks.length})</span>
                    </h4>
                    <span class="text-[11px] text-slate-400">Lưu 1 chạm sang Sổ tay → Từ vựng (SRS)</span>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    ${r.chunks.map((c, idx) => {
                        const inBank = isChunkInVocabBank(c.en);
                        return `
                            <div class="p-3.5 rounded-2xl bg-white border border-slate-200/90 hover:border-indigo-200 transition-all flex flex-col justify-between gap-2">
                                <div class="flex items-start justify-between gap-2">
                                    <div class="min-w-0">
                                        <div class="flex items-center gap-1.5 flex-wrap">
                                            <span class="font-extrabold text-sm text-indigo-900">${esc(c.en)}</span>
                                            ${getChunkTypeBadge(c.type)}
                                        </div>
                                        ${c.ipa ? `<p class="font-mono text-[11px] text-indigo-500 mt-0.5">${esc(c.ipa)}</p>` : ''}
                                        <p class="text-xs font-bold text-emerald-700 mt-0.5">${esc(c.vi)}</p>
                                    </div>
                                    <div class="flex items-center gap-1 shrink-0">
                                        <button type="button" onclick="window.VA_NATURAL_EXPR.speakSentence('${safeJsStr(c.en)}', this, 0.85)"
                                            class="w-7 h-7 rounded-full bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white flex items-center justify-center transition-all cursor-pointer" title="Nghe cụm từ">
                                            <i class="fa-solid fa-volume-high text-[10px]"></i>
                                        </button>
                                        <button type="button" onclick="window.VA_NATURAL_EXPR.saveChunkToVocabSRS('${safeJsStr(rec.id)}', ${idx})"
                                            class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold border transition-all cursor-pointer ${inBank ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 hover:bg-amber-100 text-amber-800 border-amber-200'}">
                                            <i class="fa-solid ${inBank ? 'fa-check' : 'fa-plus'} mr-1 text-[10px]"></i>${inBank ? 'Đã lưu' : 'Lưu từ (SRS)'}
                                        </button>
                                    </div>
                                </div>
                                ${c.exampleEn ? `
                                    <div class="pt-2 border-t border-slate-100 text-xs space-y-0.5">
                                        <p class="font-semibold text-slate-700">"${esc(c.exampleEn)}"</p>
                                        ${c.exampleVi ? `<p class="text-slate-500">${esc(c.exampleVi)}</p>` : ''}
                                    </div>
                                ` : ''}
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        ` : '';

        return `
            <div id="va-ne-result-section" class="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden space-y-0">
                <!-- Thanh tiêu đề kết quả -->
                <div class="px-5 py-3.5 bg-gradient-to-r from-indigo-50/90 via-white to-emerald-50/60 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                        <span class="px-2.5 py-1 rounded-xl bg-indigo-600 text-white text-[11px] font-extrabold shrink-0">
                            <i class="fa-solid ${toneMeta.icon} mr-1"></i>${esc(toneMeta.label)}
                        </span>
                        <p class="text-xs sm:text-sm font-bold text-slate-700 truncate" title="${esc(rec.vi)}">"${esc(rec.vi)}"</p>
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0">
                        <button type="button" onclick="window.VA_NATURAL_EXPR.toggleSaveRecord('${safeJsStr(rec.id)}')"
                            class="px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${rec.saved ? 'bg-amber-100 text-amber-800 border-amber-300' : 'bg-white hover:bg-amber-50 text-slate-700 border-slate-200'}">
                            <i class="fa-${rec.saved ? 'solid' : 'regular'} fa-star mr-1 ${rec.saved ? 'text-amber-500' : ''}"></i>${rec.saved ? 'Đã ghim' : 'Ghim câu'}
                        </button>
                        <button type="button" onclick="window.VA_NATURAL_EXPR.saveRecordToMainNotebook('${safeJsStr(rec.id)}')"
                            class="px-3 py-1.5 rounded-xl text-xs font-extrabold bg-indigo-600 hover:bg-indigo-700 text-white shadow-2xs transition-all cursor-pointer">
                            <i class="fa-solid fa-bookmark mr-1"></i>Lưu Sổ tay
                        </button>
                    </div>
                </div>

                <div class="p-4 sm:p-6 space-y-5">
                    ${userAttemptHtml}

                    <!-- 2 Cột: Cách nói tự nhiên (nổi bật) & Cách nói đơn giản A1-A2 -->
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                        <!-- Cách nói tự nhiên như bản xứ -->
                        <div class="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-indigo-50/80 via-white to-blue-50/50 border-2 border-indigo-200/90 flex flex-col justify-between gap-3">
                            <div class="space-y-2">
                                <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-600 text-white text-[10px] font-extrabold uppercase tracking-wider">
                                    <i class="fa-solid fa-wand-magic-sparkles"></i> Tự nhiên như bản xứ
                                </span>
                                <p class="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">${esc(r.naturalEn)}</p>
                                ${r.naturalIpa ? `<p class="font-mono text-xs text-indigo-600/90 break-words">${esc(r.naturalIpa)}</p>` : ''}
                            </div>
                            <div class="flex flex-wrap items-center gap-1.5 pt-2 border-t border-indigo-100">
                                <button type="button" onclick="window.VA_NATURAL_EXPR.speakSentence('${safeJsStr(r.naturalEn)}', this, 0.9)"
                                    class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold transition-all cursor-pointer">
                                    <i class="fa-solid fa-volume-high text-[11px]"></i>Nghe chuẩn
                                </button>
                                <button type="button" onclick="window.VA_NATURAL_EXPR.speakSentence('${safeJsStr(r.naturalEn)}', this, 0.7)"
                                    class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white hover:bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-bold transition-all cursor-pointer">
                                    <i class="fa-solid fa-gauge-simple-low text-[11px]"></i>0.7x
                                </button>
                                <button type="button" onclick="window.VA_NATURAL_EXPR.copyText('${safeJsStr(r.naturalEn)}')"
                                    class="ml-auto inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 text-xs font-bold transition-all cursor-pointer" title="Sao chép">
                                    <i class="fa-regular fa-copy"></i>Chép
                                </button>
                            </div>
                        </div>

                        <!-- Cách nói đơn giản A1-A2 -->
                        <div class="p-4 sm:p-5 rounded-2xl bg-emerald-50/45 border border-emerald-200/80 flex flex-col justify-between gap-3">
                            <div class="space-y-2">
                                <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 text-[10px] font-extrabold uppercase tracking-wider">
                                    <i class="fa-solid fa-seedling"></i> Đơn giản, dễ nói ngay (A1–A2)
                                </span>
                                <p class="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">${esc(r.simpleEn)}</p>
                                ${r.simpleIpa ? `<p class="font-mono text-xs text-emerald-700/90 break-words">${esc(r.simpleIpa)}</p>` : ''}
                            </div>
                            <div class="flex flex-wrap items-center gap-1.5 pt-2 border-t border-emerald-200/60">
                                <button type="button" onclick="window.VA_NATURAL_EXPR.speakSentence('${safeJsStr(r.simpleEn)}', this, 0.9)"
                                    class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition-all cursor-pointer">
                                    <i class="fa-solid fa-volume-high text-[11px]"></i>Nghe chuẩn
                                </button>
                                <button type="button" onclick="window.VA_NATURAL_EXPR.speakSentence('${safeJsStr(r.simpleEn)}', this, 0.7)"
                                    class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white hover:bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold transition-all cursor-pointer">
                                    <i class="fa-solid fa-gauge-simple-low text-[11px]"></i>0.7x
                                </button>
                                <button type="button" onclick="window.VA_NATURAL_EXPR.copyText('${safeJsStr(r.simpleEn)}')"
                                    class="ml-auto inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 text-xs font-bold transition-all cursor-pointer" title="Sao chép">
                                    <i class="fa-regular fa-copy"></i>Chép
                                </button>
                            </div>
                        </div>
                    </div>

                    ${r.alternativeEn ? `
                        <div class="px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2">
                            <div class="min-w-0">
                                <span class="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">Thêm 1 cách nói gọn khác</span>
                                <p class="text-xs sm:text-sm font-bold text-slate-800">${esc(r.alternativeEn)}</p>
                            </div>
                            <button type="button" onclick="window.VA_NATURAL_EXPR.speakSentence('${safeJsStr(r.alternativeEn)}', this, 0.9)"
                                class="w-8 h-8 rounded-full bg-white hover:bg-indigo-600 text-indigo-600 hover:text-white border border-slate-200 flex items-center justify-center shrink-0 transition-all cursor-pointer" title="Nghe câu mở rộng">
                                <i class="fa-solid fa-volume-high text-xs"></i>
                            </button>
                        </div>
                    ` : ''}

                    <!-- Góc nhỏ từ người bạn học cùng -->
                    ${r.buddyNoteVi ? `
                        <div class="p-4 rounded-2xl bg-amber-50/75 border border-amber-200/80 space-y-1.5">
                            <p class="text-xs font-extrabold text-amber-900 flex items-center gap-1.5">
                                <i class="fa-solid fa-lightbulb text-amber-500"></i>
                                <span>Góc nhỏ từ người bạn học cùng</span>
                            </p>
                            <p class="text-xs sm:text-sm text-amber-950/90 leading-relaxed">${esc(r.buddyNoteVi)}</p>
                        </div>
                    ` : ''}

                    ${chunksHtml}
                </div>
            </div>
        `;
    }

    function renderHistoryTab() {
        const list = uiState.historyFilter === 'saved'
            ? store.history.filter(h => h.saved)
            : store.history;

        const savedCount = store.history.filter(h => h.saved).length;
        const unsavedCount = store.history.length - savedCount;

        const filterBar = `
            <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="inline-flex bg-slate-100 p-1 rounded-xl border border-slate-200/80 text-xs font-bold">
                    <button type="button" onclick="window.VA_NATURAL_EXPR.setHistoryFilter('all')"
                        class="px-3 py-1.5 rounded-lg transition-all cursor-pointer ${uiState.historyFilter === 'all' ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-600 hover:text-indigo-700'}">
                        Tất cả (${store.history.length})
                    </button>
                    <button type="button" onclick="window.VA_NATURAL_EXPR.setHistoryFilter('saved')"
                        class="px-3 py-1.5 rounded-lg transition-all cursor-pointer ${uiState.historyFilter === 'saved' ? 'bg-white text-amber-700 shadow-2xs' : 'text-slate-600 hover:text-amber-700'}">
                        <i class="fa-solid fa-star text-amber-500 mr-1"></i>Đã ghim (${savedCount})
                    </button>
                </div>
                <div class="flex items-center gap-2 flex-wrap">
                    <span class="text-[11px] text-slate-400">Giữ trọn câu đã ghim + ${MAX_UNSAVED_HISTORY} câu nháp gần nhất</span>
                    ${unsavedCount > 0 ? `
                        <button type="button" onclick="window.VA_NATURAL_EXPR.clearUnsavedHistory()"
                            class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 text-[11px] font-bold transition-all cursor-pointer">
                            <i class="fa-solid fa-broom mr-1"></i>Dọn ${unsavedCount} câu chưa ghim
                        </button>
                    ` : ''}
                </div>
            </div>
        `;

        if (list.length === 0) {
            return `
                <div class="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4">
                    ${filterBar}
                    <div class="py-8 text-center space-y-2">
                        <div class="w-14 h-14 mx-auto rounded-2xl bg-indigo-50 text-indigo-500 flex items-center justify-center text-2xl">
                            <i class="fa-regular fa-comments"></i>
                        </div>
                        <p class="font-extrabold text-slate-800 text-sm sm:text-base">
                            ${uiState.historyFilter === 'saved' ? 'Bạn chưa ghim mẫu câu nào cả!' : 'Chưa có lịch sử luyện diễn đạt nào'}
                        </p>
                        <p class="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
                            Mỗi khi chợt nghĩ ra một câu tiếng Việt muốn nói ngoài đời, bạn cứ ghé qua đây thử tự dịch rồi cùng mình rút ra câu bản xứ nhé!
                        </p>
                        <button type="button" onclick="window.VA_NATURAL_EXPR.setTab('practice')"
                            class="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold transition-all cursor-pointer">
                            <i class="fa-solid fa-pen-to-square"></i>Thử câu đầu tiên ngay
                        </button>
                    </div>
                </div>
            `;
        }

        const cards = list.map(rec => {
            const r = rec.result || {};
            const toneMeta = TONE_OPTIONS.find(t => t.id === rec.tone) || TONE_OPTIONS[0];
            return `
                <div class="p-4 rounded-2xl bg-white border border-slate-200/90 hover:border-indigo-200 transition-all space-y-2.5">
                    <div class="flex items-start justify-between gap-2">
                        <div class="space-y-1 min-w-0">
                            <div class="flex items-center gap-1.5 flex-wrap">
                                <span class="px-2 py-0.5 rounded-lg bg-indigo-50 text-indigo-700 text-[10px] font-extrabold">${esc(toneMeta.label)}</span>
                                ${r.score !== null && r.score !== undefined ? `<span class="px-2 py-0.5 rounded-lg bg-emerald-50 text-emerald-700 text-[10px] font-extrabold">Tự dịch: ${r.score}/10</span>` : ''}
                            </div>
                            <p class="text-xs sm:text-sm font-bold text-slate-700">"${esc(rec.vi)}"</p>
                        </div>
                        <div class="flex items-center gap-1 shrink-0">
                            <button type="button" onclick="window.VA_NATURAL_EXPR.toggleSaveRecord('${safeJsStr(rec.id)}')"
                                class="w-8 h-8 rounded-xl border flex items-center justify-center transition-all cursor-pointer ${rec.saved ? 'bg-amber-50 border-amber-200 text-amber-500' : 'bg-white border-slate-200 text-slate-400 hover:text-amber-500'}"
                                title="${rec.saved ? 'Bỏ ghim' : 'Ghim lại'}">
                                <i class="fa-${rec.saved ? 'solid' : 'regular'} fa-star text-xs"></i>
                            </button>
                            <button type="button" onclick="window.VA_NATURAL_EXPR.deleteHistoryRecord('${safeJsStr(rec.id)}')"
                                class="w-8 h-8 rounded-xl bg-white hover:bg-rose-50 border border-slate-200 text-slate-400 hover:text-rose-600 flex items-center justify-center transition-all cursor-pointer"
                                title="Xóa">
                                <i class="fa-regular fa-trash-can text-xs"></i>
                            </button>
                        </div>
                    </div>

                    <div class="p-3 rounded-xl bg-indigo-50/50 border border-indigo-100 flex items-center justify-between gap-2">
                        <div class="min-w-0">
                            <p class="text-sm font-extrabold text-indigo-950">${esc(r.naturalEn || r.simpleEn || '')}</p>
                            ${r.naturalIpa ? `<p class="font-mono text-[11px] text-indigo-600/80">${esc(r.naturalIpa)}</p>` : ''}
                        </div>
                        <button type="button" onclick="window.VA_NATURAL_EXPR.speakSentence('${safeJsStr(r.naturalEn || r.simpleEn || '')}', this, 0.9)"
                            class="w-8 h-8 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center shrink-0 transition-all cursor-pointer" title="Nghe câu tự nhiên">
                            <i class="fa-solid fa-volume-high text-xs"></i>
                        </button>
                    </div>

                    <div class="flex items-center justify-between gap-2 pt-1">
                        <button type="button" onclick="window.VA_NATURAL_EXPR.loadRecordIntoEditor('${safeJsStr(rec.id)}')"
                            class="text-xs font-extrabold text-indigo-600 hover:text-indigo-800 transition-colors cursor-pointer">
                            Xem lại phân tích chi tiết →
                        </button>
                        <button type="button" onclick="window.VA_NATURAL_EXPR.saveRecordToMainNotebook('${safeJsStr(rec.id)}')"
                            class="text-xs font-bold text-slate-500 hover:text-indigo-700 transition-colors cursor-pointer">
                            <i class="fa-regular fa-bookmark mr-1"></i>Đưa vào Sổ tay
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        return `
            <div class="bg-white rounded-3xl border border-slate-200 p-4 sm:p-6 space-y-4">
                ${filterBar}
                <div class="grid grid-cols-1 gap-3">${cards}</div>
            </div>
        `;
    }

    function renderPage() {
        const container = document.getElementById('va-natural-expr-root');
        if (!container) return;

        const savedCount = store.history.filter(h => h.saved).length;

        const guideHtml = uiState.showGuide ? `
            <div class="bg-white rounded-2xl border border-indigo-200/80 p-4 text-xs sm:text-sm text-slate-600 space-y-2 leading-relaxed shadow-2xs">
                <div class="flex items-center justify-between gap-2 pb-1.5 border-b border-slate-100">
                    <span class="font-extrabold text-indigo-900 flex items-center gap-1.5">
                        <i class="fa-solid fa-compass text-indigo-600"></i>
                        <span>Cách luyện Collocations để thoát dần thói quen dịch từng chữ</span>
                    </span>
                    <button type="button" onclick="window.VA_NATURAL_EXPR.toggleGuide()" class="w-6 h-6 rounded-full hover:bg-slate-100 text-slate-400 flex items-center justify-center cursor-pointer">
                        <i class="fa-solid fa-xmark text-xs"></i>
                    </button>
                </div>
                <p><strong>Bước 1:</strong> Viết đúng ý tiếng Việt đời thường bạn muốn nói (hoặc bấm <strong>Gợi ý ngẫu nhiên</strong> để thử sức với 24 tình huống giàu Collocations).</p>
                <p><strong>Bước 2:</strong> Cố gắng tự ghép câu tiếng Anh trước — sai cũng không sao! Lúc bạn tự nặn ra câu, não mới thật sự bật chế độ học sâu.</p>
                <p><strong>Bước 3:</strong> So sánh bản <strong>Tự nhiên như bản xứ</strong>, bấm nghe chậm <strong>0.7x</strong> rồi đọc to nhại theo 3 lần, và lưu 1–2 <strong>Collocations</strong> đắt giá vào <strong>Sổ tay SRS</strong> để lặp lại ngắt quãng.</p>
            </div>
        ` : '';

        let bodyHtml = '';
        if (uiState.activeTab === 'history') {
            bodyHtml = renderHistoryTab();
        } else {
            const toneBtns = TONE_OPTIONS.map(t => {
                const active = uiState.tone === t.id;
                return `
                    <button type="button" onclick="window.VA_NATURAL_EXPR.setTone('${t.id}')"
                        class="px-3 py-2 rounded-xl text-xs font-extrabold border transition-all flex items-center gap-1.5 cursor-pointer ${active ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs' : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300 hover:text-indigo-700'}"
                        title="${esc(t.desc)}">
                        <i class="fa-solid ${t.icon} text-[11px]"></i>
                        <span>${esc(t.label)}</span>
                    </button>
                `;
            }).join('');

            const sampleChips = uiState.sampleIndices.map(poolIdx => {
                const s = SAMPLE_POOL[poolIdx];
                if (!s) return '';
                return `
                    <button type="button" onclick="window.VA_NATURAL_EXPR.applyQuickSample(${poolIdx})"
                        class="text-left px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-indigo-50 border border-slate-200/80 hover:border-indigo-200 text-[11px] font-semibold text-slate-600 hover:text-indigo-700 transition-all cursor-pointer truncate max-w-full">
                        <span class="font-extrabold text-indigo-600 mr-1">${esc(s.hint)}:</span>"${esc(s.vi)}"
                    </button>
                `;
            }).join('');

            const errorBox = uiState.errorMsg ? `
                <div class="p-4 rounded-2xl ${uiState.needApiKey ? 'bg-amber-50 border-amber-200' : 'bg-rose-50 border-rose-200'} border flex flex-wrap items-center justify-between gap-3">
                    <div class="space-y-0.5 min-w-0 flex-1">
                        <p class="text-xs sm:text-sm font-extrabold ${uiState.needApiKey ? 'text-amber-900' : 'text-rose-900'}">
                            <i class="fa-solid ${uiState.needApiKey ? 'fa-key text-amber-600' : 'fa-triangle-exclamation text-rose-600'} mr-1.5"></i>
                            ${uiState.needApiKey ? 'Cần kết nối Gemini AI để phân tích câu' : 'Chưa chấm được câu lúc này'}
                        </p>
                        <p class="text-xs ${uiState.needApiKey ? 'text-amber-800' : 'text-rose-800'}">${esc(uiState.errorMsg)}</p>
                    </div>
                    ${uiState.needApiKey ? `
                        <button type="button" onclick="window.VA_NATURAL_EXPR.openGeminiSettingsPage()"
                            class="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold shadow-xs transition-all cursor-pointer shrink-0">
                            <i class="fa-solid fa-sliders mr-1"></i>Mở cài đặt Gemini AI
                        </button>
                    ` : ''}
                </div>
            ` : '';

            bodyHtml = `
                <div class="bg-white rounded-3xl border border-slate-200/90 shadow-xs p-4 sm:p-6 space-y-5">
                    <!-- Bước 1: Viết ý tiếng Việt -->
                    <div class="space-y-2.5">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <label for="va-ne-vi-input" class="text-xs sm:text-sm font-extrabold text-slate-900 flex items-center gap-2">
                                <span class="w-6 h-6 rounded-lg bg-indigo-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0">1</span>
                                <span>Ý tiếng Việt bạn muốn nói là gì?</span>
                            </label>
                            <div class="flex items-center gap-2 flex-wrap">
                                <button type="button" onclick="window.VA_NATURAL_EXPR.pickRandomSample()"
                                    class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200/80 text-xs font-extrabold transition-all cursor-pointer"
                                    title="Chọn ngẫu nhiên 1 tình huống đời sống giàu Collocations">
                                    <i class="fa-solid fa-dice text-indigo-500"></i>
                                    <span>Gợi ý ngẫu nhiên</span>
                                </button>
                                ${(uiState.viInput || uiState.enInput || uiState.currentRecord) ? `
                                    <button type="button" onclick="window.VA_NATURAL_EXPR.clearDraft()"
                                        class="text-xs font-bold text-slate-400 hover:text-rose-600 transition-colors cursor-pointer">
                                        <i class="fa-solid fa-rotate-left mr-1"></i>Làm mới
                                    </button>
                                ` : ''}
                            </div>
                        </div>
                        <textarea id="va-ne-vi-input" rows="2"
                            onkeydown="window.VA_NATURAL_EXPR.handleInputKeydown(event)"
                            placeholder="VD: Hôm nay mình hơi đuối, chắc tối nay ở nhà nghỉ sớm thôi..."
                            class="w-full rounded-2xl border-2 border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 p-3.5 text-sm sm:text-base font-medium text-slate-800 outline-none transition-all resize-none">${esc(uiState.viInput)}</textarea>

                        <!-- Câu mẫu bấm nhanh + nút đổi 4 câu khác -->
                        <div class="space-y-1.5">
                            <div class="flex items-center justify-between gap-2">
                                <span class="text-[11px] font-bold text-slate-400">Hoặc chọn nhanh 1 tình huống quen thuộc:</span>
                                <button type="button" onclick="window.VA_NATURAL_EXPR.shuffleSampleChips()"
                                    class="inline-flex items-center gap-1 text-[11px] font-extrabold text-indigo-600 hover:text-indigo-800 transition-colors cursor-pointer">
                                    <i class="fa-solid fa-arrows-rotate text-[10px]"></i>
                                    <span>Đổi 4 câu mẫu khác</span>
                                </button>
                            </div>
                            <div class="flex flex-wrap gap-1.5">
                                ${sampleChips}
                            </div>
                        </div>
                    </div>

                    <!-- Chọn sắc thái -->
                    <div class="space-y-2 pt-1 border-t border-slate-100">
                        <span class="text-xs font-extrabold text-slate-600 block">Chọn sắc thái phù hợp tình huống của bạn:</span>
                        <div class="flex flex-wrap gap-2">${toneBtns}</div>
                    </div>

                    <!-- Bước 2: Thử tự dịch trước -->
                    <div class="space-y-2 pt-1 border-t border-slate-100">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <label for="va-ne-en-input" class="text-xs sm:text-sm font-extrabold text-slate-900 flex items-center gap-2">
                                <span class="w-6 h-6 rounded-lg bg-emerald-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0">2</span>
                                <span>Thử tự viết sang tiếng Anh trước nhé <span class="font-normal text-slate-400">(khuyên dùng để nhớ lâu)</span></span>
                            </label>
                            <span class="hidden sm:inline text-[11px] text-slate-400">Phím tắt: <strong>Ctrl + Enter</strong></span>
                        </div>
                        <textarea id="va-ne-en-input" rows="2"
                            onkeydown="window.VA_NATURAL_EXPR.handleInputKeydown(event)"
                            placeholder="Cứ viết theo cách bạn nghĩ, sai cũng không sao — mình sẽ cùng bạn chỉnh cho tự nhiên..."
                            class="w-full rounded-2xl border-2 border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 p-3.5 text-sm sm:text-base font-medium text-slate-800 outline-none transition-all resize-none">${esc(uiState.enInput)}</textarea>
                    </div>

                    <!-- Nút hành động -->
                    <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 pt-1">
                        <button type="button" onclick="window.VA_NATURAL_EXPR.submitToAI(true)"
                            ${uiState.isLoading ? 'disabled' : ''}
                            class="px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 disabled:opacity-60 text-slate-700 text-xs sm:text-sm font-bold transition-all cursor-pointer inline-flex items-center justify-center gap-1.5">
                            <i class="fa-regular fa-lightbulb text-amber-500"></i>
                            <span>Bí quá, gợi ý thẳng cho mình</span>
                        </button>
                        <button type="button" onclick="window.VA_NATURAL_EXPR.submitToAI(false)"
                            ${uiState.isLoading ? 'disabled' : ''}
                            class="px-5 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 disabled:opacity-60 text-white text-xs sm:text-sm font-extrabold shadow-md shadow-indigo-200 transition-all cursor-pointer inline-flex items-center justify-center gap-2">
                            ${uiState.isLoading
                                ? '<i class="fa-solid fa-spinner fa-spin"></i><span>Mình đang phân tích câu của bạn...</span>'
                                : '<i class="fa-solid fa-wand-magic-sparkles"></i><span>Chấm câu &amp; Rút câu tự nhiên</span>'}
                        </button>
                    </div>

                    ${errorBox}
                </div>

                ${uiState.currentRecord ? renderResultCard(uiState.currentRecord) : ''}
            `;
        }

        container.innerHTML = `
            <!-- Hero Header -->
            <div class="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-800 to-sky-800 p-5 sm:p-6 text-white shadow-md">
                <div class="flex flex-wrap items-start justify-between gap-4">
                    <div class="space-y-1.5 min-w-0">
                        <div class="flex items-center gap-2 flex-wrap">
                            <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 border border-white/25 text-[11px] font-extrabold uppercase tracking-wider text-sky-100">
                                <i class="fa-solid fa-comments text-amber-300"></i> Việt → Anh &amp; Collocations
                            </span>
                            <button type="button" onclick="window.VA_NATURAL_EXPR.toggleGuide()"
                                class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-bold text-indigo-100 transition-all cursor-pointer">
                                <i class="fa-solid fa-circle-info"></i> Cách luyện hiệu quả
                            </button>
                        </div>
                        <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight">Diễn Đạt Tự Nhiên</h2>
                        <p class="text-xs sm:text-sm text-indigo-100/90 max-w-xl">
                            Viết ý tiếng Việt bạn muốn nói, thử tự dịch trước rồi cùng mình rút ra câu bản xứ kèm các cụm Collocations thông dụng.
                        </p>
                    </div>

                    <!-- Chuyển đổi Tab Luyện tập / Lịch sử -->
                    <div class="inline-flex bg-white/15 backdrop-blur-xs p-1 rounded-2xl border border-white/20 shrink-0 self-start">
                        <button type="button" onclick="window.VA_NATURAL_EXPR.setTab('practice')"
                            class="px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${uiState.activeTab === 'practice' ? 'bg-white text-indigo-800 shadow-xs' : 'text-white/90 hover:bg-white/10'}">
                            <i class="fa-solid fa-pen-nib mr-1"></i>Luyện nói ý mới
                        </button>
                        <button type="button" onclick="window.VA_NATURAL_EXPR.setTab('history')"
                            class="px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${uiState.activeTab === 'history' ? 'bg-white text-indigo-800 shadow-xs' : 'text-white/90 hover:bg-white/10'}">
                            <i class="fa-solid fa-clock-rotate-left mr-1"></i>Lịch sử (${store.history.length}${savedCount ? ` • ★${savedCount}` : ''})
                        </button>
                    </div>
                </div>
            </div>

            ${guideHtml}
            ${bodyHtml}
        `;
    }

    function openPage() {
        if (typeof global.switchTab === 'function') {
            global.switchTab('natural-expr');
        } else {
            const mainEl = document.querySelector('main');
            if (mainEl) {
                Array.from(mainEl.children).forEach(el => {
                    if (el.id && el.id.startsWith('view-')) el.classList.add('hidden');
                });
            }
            const view = document.getElementById('view-natural-expr');
            if (view) view.classList.remove('hidden');
            renderPage();
        }
    }

    // ==================== TỰ ĐỘNG GẮN NÚT MENU ====================
    function syncMenuHighlight(activeTab) {
        const isActive = activeTab === 'natural-expr';
        document.querySelectorAll('[data-va-natural-expr-nav="1"]').forEach(btn => {
            btn.classList.toggle('active', isActive);
            btn.classList.toggle('bg-indigo-50', isActive);
            btn.classList.toggle('text-indigo-700', isActive);
            btn.classList.toggle('font-extrabold', isActive);
        });
    }

    function ensureMenuEntries() {
        const candidates = Array.from(document.querySelectorAll('button, a'));
        let injectedAny = false;

        candidates.forEach((anchorEl, idx) => {
            if (anchorEl.closest('main')) return;
            const text = (anchorEl.textContent || '').replace(/\s+/g, ' ').trim();
            if (!/^chủ đề tự do$/i.test(text)) return;
            const parent = anchorEl.parentElement;
            if (!parent) return;
            if (parent.querySelector('[data-va-natural-expr-nav="1"]')) {
                injectedAny = true;
                return;
            }

            const btn = anchorEl.cloneNode(false);
            btn.id = `va-nav-natural-expr-${idx}`;
            btn.setAttribute('data-va-natural-expr-nav', '1');
            btn.removeAttribute('data-tab');
            btn.classList.remove('active', 'bg-indigo-50', 'text-indigo-700', 'bg-indigo-600', 'text-white');
            btn.setAttribute('onclick', 'window.VA_NATURAL_EXPR.openPage()');
            btn.innerHTML = `<i class="fa-solid fa-comments text-indigo-500"></i><span>Diễn đạt tự nhiên</span>`;

            if (anchorEl.nextSibling) {
                parent.insertBefore(btn, anchorEl.nextSibling);
            } else {
                parent.appendChild(btn);
            }
            injectedAny = true;
        });

        if (global.state && global.state.activeTab) {
            syncMenuHighlight(global.state.activeTab);
        }
        return injectedAny;
    }

    function installTabChangedHook() {
        const prev = global.onTabChanged;
        if (prev && prev._vaNaturalExprWrapped) return;
        const wrapped = function (tab) {
            if (typeof prev === 'function') prev(tab);
            syncMenuHighlight(tab);
        };
        wrapped._vaNaturalExprWrapped = true;
        global.onTabChanged = wrapped;
    }

    function watchDynamicMenus() {
        let timer = null;
        const obs = new MutationObserver((mutations) => {
            const hasAdded = mutations.some(m => m.addedNodes && m.addedNodes.length > 0);
            if (!hasAdded) return;
            clearTimeout(timer);
            timer = setTimeout(() => {
                ensureMenuEntries();
            }, 120);
        });
        obs.observe(document.body, { childList: true, subtree: true });
    }

    document.addEventListener('DOMContentLoaded', () => {
        loadStore();
        installTabChangedHook();
        renderPage();
        ensureMenuEntries();
        setTimeout(ensureMenuEntries, 250);
        setTimeout(ensureMenuEntries, 800);
        watchDynamicMenus();
    });

    global.VA_NATURAL_EXPR = {
        renderPage,
        openPage,
        setTab,
        setHistoryFilter,
        setTone,
        applyQuickSample,
        pickRandomSample,
        shuffleSampleChips,
        clearDraft,
        toggleGuide,
        handleInputKeydown,
        submitToAI,
        toggleSaveRecord,
        saveRecordToMainNotebook,
        saveChunkToVocabSRS,
        deleteHistoryRecord,
        clearUnsavedHistory,
        loadRecordIntoEditor,
        speakSentence,
        copyText,
        openGeminiSettingsPage,
        ensureMenuEntries
    };
})(window);
