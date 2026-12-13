/**
 * MODULE ĐỘC LẬP: PHÒNG SÁT HẠCH CUỐI CHẶNG (js/checkpoint_exam.js)
 * - Đề thi chuẩn 12 câu phân tầng phủ kín 100% các Trạm trong Chặng
 * - Mốc công nhận Đạt Sát hạch: Điểm trung bình >= 7.5/10 (+50 XP thưởng lần đầu)
 * - Lưu kỷ lục vào va_checkpoint_results_v1 (tự động đồng bộ Sao lưu / Khôi phục .json)
 * - Bộ chấm offline công bằng (0 điểm khi gõ rác, chuẩn hóa rút gọn, đối chiếu cả casual/formal/alternatives)
 * - Hỗ trợ quay lại sửa câu trước khi nộp, đồng hồ đếm tiến, bản đồ chẩn đoán Trạm yếu, ưu tiên phát MP3 local
 * - Chấm gộp bằng Gemini AI trong 1 lượt gọi (chỉ gửi các câu có trả lời để tiết kiệm quota)
 */
(function (global) {
    if (global.__VA_CHECKPOINT_EXAM_LOADED__) return;
    global.__VA_CHECKPOINT_EXAM_LOADED__ = true;

    const MAX_QUESTIONS = 12;
    const PASS_AVG_SCORE = 7.5;
    const ITEM_PASS_SCORE = 7.0;
    const FIRST_PASS_XP = 50;
    const STORAGE_KEY = 'va_checkpoint_results_v1';

    let activeAudio = null;
    let activeAudioBtn = null;
    let timerInterval = null;

    let examState = {
        active: false,
        stageId: null,
        stageNumber: 0,
        stageShortTitle: '',
        stageTitle: '',
        questions: [],
        rawAnswers: [],
        skippedFlags: [],
        answers: [],
        currentIndex: 0,
        startedAt: 0,
        elapsedSec: 0,
        finished: false,
        aiGrading: false,
        aiGraded: false,
        aiOverallFeedback: '',
        justEarnedXp: 0,
        isNewBestScore: false,
        sessionAddedReviewIds: []
    };

    function esc(s) {
        return String(s || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function shuffle(arr) {
        const list = [...arr];
        for (let i = list.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [list[i], list[j]] = [list[j], list[i]];
        }
        return list;
    }

    function formatDuration(totalSec) {
        const safe = Math.max(0, Math.floor(Number(totalSec) || 0));
        const m = Math.floor(safe / 60);
        const s = safe % 60;
        return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    }

    function stopTimer() {
        if (timerInterval) {
            clearInterval(timerInterval);
            timerInterval = null;
        }
    }

    function startTimer() {
        stopTimer();
        examState.startedAt = Date.now();
        examState.elapsedSec = 0;
        timerInterval = setInterval(() => {
            if (!examState.active || examState.finished) {
                stopTimer();
                return;
            }
            examState.elapsedSec = Math.floor((Date.now() - examState.startedAt) / 1000);
            const timerEl = document.getElementById('va-cp-timer');
            if (timerEl) timerEl.textContent = formatDuration(examState.elapsedSec);
        }, 1000);
    }

    function stopLocalAudio() {
        if (activeAudio) {
            try {
                activeAudio.pause();
                activeAudio.currentTime = 0;
            } catch (e) {}
            activeAudio = null;
        }
        if (activeAudioBtn) {
            activeAudioBtn.classList.remove('bg-indigo-600', 'text-white');
            activeAudioBtn.classList.add('bg-indigo-50', 'text-indigo-600');
            activeAudioBtn = null;
        }
    }

    // ==================== LƯU TRỮ KỶ LỤC SÁT HẠCH CHẶNG ====================
    function getAllResults() {
        try {
            const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
            return (raw && typeof raw === 'object' && !Array.isArray(raw)) ? raw : {};
        } catch (e) {
            return {};
        }
    }

    function getStageResult(stageId) {
        if (!stageId) return null;
        const all = getAllResults();
        return all[stageId] || null;
    }

    function getPassedStagesCount() {
        const all = getAllResults();
        return Object.values(all).filter(item => item && item.passed).length;
    }

    function saveStageResult(stageId, avgScore, elapsedSec, isNewAttempt) {
        const all = getAllResults();
        const prev = all[stageId] || {
            bestScore: 0,
            passed: false,
            passedAt: null,
            xpAwarded: false,
            attempts: 0,
            bestTimeSec: null,
            lastScore: 0,
            updatedAt: null
        };

        const nowIso = new Date().toISOString();
        const passedNow = avgScore >= PASS_AVG_SCORE;
        const nextBest = Math.max(Number(prev.bestScore) || 0, avgScore);
        const isNewBest = avgScore > (Number(prev.bestScore) || 0) && avgScore > 0;

        let nextBestTime = prev.bestTimeSec;
        if (passedNow && elapsedSec > 0) {
            nextBestTime = (nextBestTime === null || elapsedSec < nextBestTime) ? elapsedSec : nextBestTime;
        }

        let xpAwardedNow = 0;
        let nextXpAwarded = Boolean(prev.xpAwarded);
        if (passedNow && !nextXpAwarded) {
            nextXpAwarded = true;
            xpAwardedNow = FIRST_PASS_XP;
            const appState = (typeof state !== 'undefined') ? state : global.state;
            if (appState) {
                appState.xp = (Number(appState.xp) || 0) + FIRST_PASS_XP;
                if (typeof global.saveProgress === 'function') global.saveProgress();
                if (typeof global.updateStatsUI === 'function') global.updateStatsUI();
            }
        }

        all[stageId] = {
            bestScore: nextBest,
            passed: Boolean(prev.passed || passedNow),
            passedAt: prev.passedAt || (passedNow ? nowIso : null),
            xpAwarded: nextXpAwarded,
            attempts: isNewAttempt ? ((Number(prev.attempts) || 0) + 1) : Math.max(1, Number(prev.attempts) || 1),
            bestTimeSec: nextBestTime,
            lastScore: avgScore,
            updatedAt: nowIso
        };

        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
        } catch (e) {}

        examState.isNewBestScore = examState.isNewBestScore || isNewBest;
        if (xpAwardedNow > 0) {
            examState.justEarnedXp = xpAwardedNow;
        }
        return all[stageId];
    }

    function getStageMeta(stageId) {
        if (typeof global.getStageInfoById === 'function') {
            return global.getStageInfoById(stageId);
        }
        return { id: stageId, number: 0, shortTitle: 'Chặng', title: 'Sát hạch cuối Chặng' };
    }

    // ==================== BỐC ĐỀ PHÂN TẦNG 12 CÂU PHỦ KÍN 100% TRẠM ====================
    function buildQuestionPool(stageId) {
        const allStructs = (typeof SENTENCE_STRUCTURES !== 'undefined' && Array.isArray(SENTENCE_STRUCTURES))
            ? SENTENCE_STRUCTURES
            : (Array.isArray(global.SENTENCE_STRUCTURES) ? global.SENTENCE_STRUCTURES : []);
        const stageStructs = allStructs.filter(st => st && st.stageId === stageId && Array.isArray(st.situations) && st.situations.length > 0);
        if (stageStructs.length === 0) return [];

        const stageMeta = getStageMeta(stageId);
        const stageNum = stageMeta.number || Number(String(stageId).replace(/\D/g, '')) || 0;

        // Mỗi trạm chuẩn bị một hàng đợi câu đã xáo trộn
        const stationEntries = stageStructs.map((st, idx) => ({
            struct: st,
            orderIdx: idx,
            stationCode: stageNum ? ('Trạm ' + stageNum + '.' + (idx + 1)) : ('Trạm ' + (idx + 1)),
            queue: shuffle(st.situations || [])
        }));

        // Bốc xoay vòng đều theo từng Trạm cho tới khi đủ đúng 12 câu (không bao giờ bỏ sót Trạm)
        const pool = [];
        let round = 0;
        while (pool.length < MAX_QUESTIONS) {
            const roundOrder = round === 0 ? stationEntries : shuffle(stationEntries);
            let pickedInRound = 0;

            for (let i = 0; i < roundOrder.length && pool.length < MAX_QUESTIONS; i++) {
                const entry = roundOrder[i];
                if (entry.queue.length === 0) continue;
                const sit = entry.queue.shift();
                pool.push({
                    ...sit,
                    sourceStructId: entry.struct.id,
                    sourceStructOrder: entry.orderIdx,
                    sourceStationCode: entry.stationCode,
                    sourceStructShortName: entry.struct.shortName || entry.struct.title || 'Cấu trúc',
                    sourceStageId: stageId
                });
                pickedInRound++;
            }

            if (pickedInRound === 0) break;
            round++;
        }

        return shuffle(pool);
    }

    // ==================== CHẤM ĐIỂM OFFLINE CHUẨN XÁC (KHÔNG CÒN ĐIỂM SÀN RÁC) ====================
    function normalizeEnglishForCompare(text) {
        let s = String(text || '')
            .toLowerCase()
            .replace(/[’‘`]/g, "'")
            .replace(/[“”"]/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();

        // Chuẩn hóa các dạng rút gọn thông dụng về dạng đầy đủ để so sánh công bằng
        const contractions = [
            [/\bi'm\b/g, 'i am'],
            [/\byou're\b/g, 'you are'],
            [/\bwe're\b/g, 'we are'],
            [/\bthey're\b/g, 'they are'],
            [/\b(he|she|it)'s\s+(been|got|gotten|had|already|just|never|ever|worked|lived|visited|managed|tried|sent|finished|made|met|owned|lost|updated|changed|become|increased|reduced|helped|improved)\b/g, '$1 has $2'],
            [/\b(he|she|it|that|there|what|where|who|here)'s\b/g, '$1 is'],
            [/\b(i|you|we|they)'ve\b/g, '$1 have'],
            [/\b(i|you|we|they|he|she|it)'ll\b/g, '$1 will'],
            [/\b(i|you|we|they|he|she|it)'d\s+(had|been|finished|worked|seen|gone|done|made)\b/g, '$1 had $2'],
            [/\b(i|you|we|they|he|she|it)'d\b/g, '$1 would'],
            [/\bwon't\b/g, 'will not'],
            [/\bcan't\b/g, 'cannot'],
            [/\bcannot\b/g, 'can not'],
            [/\bisn't\b/g, 'is not'],
            [/\baren't\b/g, 'are not'],
            [/\bwasn't\b/g, 'was not'],
            [/\bweren't\b/g, 'were not'],
            [/\bdon't\b/g, 'do not'],
            [/\bdoesn't\b/g, 'does not'],
            [/\bdidn't\b/g, 'did not'],
            [/\bhaven't\b/g, 'have not'],
            [/\bhasn't\b/g, 'has not'],
            [/\bhadn't\b/g, 'had not'],
            [/\bwouldn't\b/g, 'would not'],
            [/\bcouldn't\b/g, 'could not'],
            [/\bshouldn't\b/g, 'should not'],
            [/\bmustn't\b/g, 'must not'],
            [/\blet's\b/g, 'let us']
        ];

        contractions.forEach(([re, rep]) => {
            s = s.replace(re, rep);
        });

        return s
            .replace(/[^a-z0-9'\s]/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    function tokenizeNormalized(normStr) {
        return normStr ? normStr.split(' ').filter(Boolean) : [];
    }

    function computeOrderSimilarity(userTokens, targetTokens) {
        if (!userTokens.length || !targetTokens.length) return 0;
        // Độ dài chuỗi con chung dài nhất (LCS) phản ánh độ đúng trật tự từ
        const m = userTokens.length;
        const n = targetTokens.length;
        const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
        for (let i = 1; i <= m; i++) {
            for (let j = 1; j <= n; j++) {
                if (userTokens[i - 1] === targetTokens[j - 1]) {
                    dp[i][j] = dp[i - 1][j - 1] + 1;
                } else {
                    dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
                }
            }
        }
        return (2 * dp[m][n]) / (m + n);
    }

    function scoreAgainstCandidate(userNorm, userTokens, candidateRaw) {
        const targetNorm = normalizeEnglishForCompare(candidateRaw);
        const targetTokens = tokenizeNormalized(targetNorm);
        if (!targetTokens.length || !userTokens.length) return { score: 0, matchedCore: 0 };

        if (userNorm === targetNorm) {
            return { score: 10, matchedCore: targetTokens.length };
        }

        const lightWords = new Set(['the', 'a', 'an', 'to', 'of', 'in', 'on', 'at', 'please']);
        const weightOf = (w) => (lightWords.has(w) ? 0.5 : 1.0);

        // Đếm khớp theo đa tập (multiset) để tránh lặp 1 từ nhiều lần ăn điểm ảo
        const userFreq = {};
        userTokens.forEach(w => { userFreq[w] = (userFreq[w] || 0) + 1; });

        const targetFreq = {};
        targetTokens.forEach(w => { targetFreq[w] = (targetFreq[w] || 0) + 1; });

        let matchedWeight = 0;
        let matchedCore = 0;
        Object.keys(targetFreq).forEach(w => {
            const c = Math.min(targetFreq[w], userFreq[w] || 0);
            if (c > 0) {
                matchedWeight += c * weightOf(w);
                if (!lightWords.has(w)) matchedCore += c;
            }
        });

        // Nếu không khớp bất kỳ từ có nghĩa/ngữ pháp nào -> 0 điểm tuyệt đối
        if (matchedCore === 0) {
            return { score: 0, matchedCore: 0 };
        }

        const totalTargetWeight = targetTokens.reduce((sum, w) => sum + weightOf(w), 0);
        const totalUserWeight = userTokens.reduce((sum, w) => sum + weightOf(w), 0);

        const recall = totalTargetWeight > 0 ? (matchedWeight / totalTargetWeight) : 0;
        const precision = totalUserWeight > 0 ? (matchedWeight / totalUserWeight) : 0;
        const f1 = (recall + precision) > 0 ? ((2 * recall * precision) / (recall + precision)) : 0;
        const orderSim = computeOrderSimilarity(userTokens, targetTokens);

        let rawScore = (0.72 * f1 + 0.28 * orderSim) * 10;

        // Phạt nếu gõ quá ngắn so với câu mẫu (ví dụ chỉ gõ 1 từ cho câu 6 từ)
        if (userTokens.length === 1 && targetTokens.length >= 3) {
            rawScore = Math.min(rawScore, 2.0);
        }

        const score = Math.max(0, Math.min(10, Math.round(rawScore * 10) / 10));
        return { score, matchedCore };
    }

    function evaluateAnswerOffline(question, rawAnswer) {
        const cleanUser = String(rawAnswer || '').trim();
        const sampleEn = question.sampleCasual || question.sampleFormal || '';

        if (!cleanUser) {
            return {
                passed: false,
                skipped: true,
                score: 0,
                userAnswer: '',
                sampleEn,
                vi: question.vi || '',
                stationCode: question.sourceStationCode || '',
                structName: question.sourceStructShortName || 'Cấu trúc',
                feedbackVi: 'Bạn đã bỏ qua câu này.',
                gradedByAI: false
            };
        }

        // Gom toàn bộ mẫu đáp án hợp lệ (casual + formal + alternatives) để lấy điểm cao nhất
        const candidates = [];
        if (question.sampleCasual) candidates.push(question.sampleCasual);
        if (question.sampleFormal && question.sampleFormal !== question.sampleCasual) candidates.push(question.sampleFormal);
        if (Array.isArray(question.alternatives)) {
            question.alternatives.forEach(alt => {
                if (alt && alt.en) candidates.push(alt.en);
            });
        }

        const userNorm = normalizeEnglishForCompare(cleanUser);
        const userTokens = tokenizeNormalized(userNorm);

        let best = { score: 0, matchedCore: 0 };
        candidates.forEach(cand => {
            const res = scoreAgainstCandidate(userNorm, userTokens, cand);
            if (res.score > best.score) best = res;
        });

        let finalScore = best.score;
        let feedbackVi = '';

        // Chỉ kết hợp thêm evaluateTranslationStrict nếu câu trả lời thực sự có từ khớp (không phải ký tự rác)
        if (best.matchedCore > 0 && typeof global.evaluateTranslationStrict === 'function') {
            try {
                const strictRes = global.evaluateTranslationStrict(cleanUser, question);
                if (strictRes && typeof strictRes.score === 'number') {
                    const strictScore = Math.max(0, Math.min(10, Math.round(Number(strictRes.score) * 10) / 10));
                    if (strictScore > finalScore) {
                        finalScore = strictScore;
                        feedbackVi = strictRes.feedback || strictRes.explanation || '';
                    }
                }
            } catch (e) {}
        }

        if (!feedbackVi) {
            if (finalScore >= 9.5) feedbackVi = 'Rất chuẩn xác và tự nhiên!';
            else if (finalScore >= ITEM_PASS_SCORE) feedbackVi = 'Đạt chuẩn ý nghĩa và cấu trúc cơ bản.';
            else if (finalScore >= 4.0) feedbackVi = 'Gần đúng ý nhưng còn thiếu từ khóa chính hoặc lệch cấu trúc mẫu.';
            else if (finalScore > 0) feedbackVi = 'Còn thiếu nhiều từ khóa quan trọng so với câu mẫu.';
            else feedbackVi = 'Chưa khớp từ vựng hay cấu trúc mẫu (bạn có thể bấm chấm bằng Gemini AI nếu diễn đạt theo cách khác).';
        }

        return {
            passed: finalScore >= ITEM_PASS_SCORE,
            skipped: false,
            score: finalScore,
            userAnswer: cleanUser,
            sampleEn,
            vi: question.vi || '',
            stationCode: question.sourceStationCode || '',
            structName: question.sourceStructShortName || 'Cấu trúc',
            feedbackVi,
            gradedByAI: false
        };
    }

    // ==================== GIAO DIỆN & ĐỒNG BỘ HỘP ÔN TẬP ====================
    function ensureRootContainer() {
        let root = document.getElementById('va-checkpoint-exam-root');
        if (!root) {
            const parent = document.getElementById('view-practice') || document.querySelector('main') || document.body;
            root = document.createElement('div');
            root.id = 'va-checkpoint-exam-root';
            root.className = 'hidden space-y-5';
            parent.prepend(root);
        }
        return root;
    }

    function togglePracticeStandardViews(hideStandard) {
        const ids = [
            'practice-mode-switcher-bar',
            'structure-mode-container',
            'topic-mode-container',
            'shared-exercise-card',
            'result-panel',
            'ws-dictation-panel',
            'ws-audiodrill-panel'
        ];
        ids.forEach(id => {
            const el = document.getElementById(id);
            if (!el) return;
            if (hideStandard) el.classList.add('hidden');
        });
    }

    function syncFailedToReviewBox(results) {
        try {
            let reviewBox = JSON.parse(localStorage.getItem('va_review_box')) || [];
            let changed = false;

            results.forEach((r, idx) => {
                const q = examState.questions[idx];
                if (!q || !q.id) return;
                const qIdStr = String(q.id);

                if (!r.passed) {
                    const exists = reviewBox.some(item => String(item.situationId) === qIdStr);
                    if (!exists) {
                        const due = new Date();
                        due.setDate(due.getDate() + 2);
                        reviewBox.push({
                            structId: q.sourceStructId || '',
                            situationId: q.id,
                            vi: r.vi,
                            score: r.score || 0,
                            userTranslation: r.userAnswer || '',
                            addedAt: new Date().toISOString(),
                            nextReviewDue: due.toISOString()
                        });
                        if (!examState.sessionAddedReviewIds.includes(qIdStr)) {
                            examState.sessionAddedReviewIds.push(qIdStr);
                        }
                        changed = true;
                    }
                } else if (examState.sessionAddedReviewIds.includes(qIdStr)) {
                    const beforeLen = reviewBox.length;
                    reviewBox = reviewBox.filter(item => String(item.situationId) !== qIdStr);
                    if (reviewBox.length !== beforeLen) changed = true;
                }
            });

            if (changed) {
                localStorage.setItem('va_review_box', JSON.stringify(reviewBox));
                if (typeof global.updateReviewBadgeCount === 'function') {
                    global.updateReviewBadgeCount();
                }
            }
        } catch (e) {}
    }

    function playSampleAudio(idx, btnEl) {
        const q = examState.questions[idx];
        if (!q) return;
        const sampleEn = q.sampleCasual || q.sampleFormal || '';

        stopLocalAudio();
        if (typeof global.stopAllPlayback === 'function') global.stopAllPlayback();

        const resetBtn = () => {
            if (btnEl) {
                btnEl.classList.remove('bg-indigo-600', 'text-white');
                btnEl.classList.add('bg-indigo-50', 'text-indigo-600');
            }
            if (activeAudioBtn === btnEl) activeAudioBtn = null;
        };

        const fallbackTts = () => {
            resetBtn();
            if (typeof global.speakText === 'function' && sampleEn) {
                global.speakText(sampleEn, btnEl, 0.9);
            }
        };

        if (q.sourceStageId && q.id) {
            const rawMp3Path = `./audio/stages/${q.sourceStageId}/en/${q.id}.mp3`;
            const mp3Path = window.vaAudioUrl ? window.vaAudioUrl(rawMp3Path) : rawMp3Path;
            try {
                const audio = new Audio(mp3Path);
                activeAudio = audio;
                activeAudioBtn = btnEl || null;
                if (btnEl) {
                    btnEl.classList.remove('bg-indigo-50', 'text-indigo-600');
                    btnEl.classList.add('bg-indigo-600', 'text-white');
                }
                audio.onended = () => {
                    activeAudio = null;
                    resetBtn();
                };
                audio.onerror = () => {
                    activeAudio = null;
                    fallbackTts();
                };
                const playPromise = audio.play();
                if (playPromise && typeof playPromise.catch === 'function') {
                    playPromise.catch(() => {
                        activeAudio = null;
                        fallbackTts();
                    });
                }
                return;
            } catch (e) {
                fallbackTts();
                return;
            }
        }

        fallbackTts();
    }

    // ==================== CHẤM BẰNG GEMINI AI (1 LƯỢT, CHỈ GỬI CÂU CÓ TRẢ LỜI) ====================
    function getGeminiConfig() {
        const appState = (typeof state !== 'undefined') ? state : global.state;
        const apiKey = (
            localStorage.getItem('va_gemini_api_key') ||
            (appState && appState.geminiApiKey) ||
            ''
        ).trim();
        const model = (
            localStorage.getItem('va_gemini_model') ||
            (appState && appState.geminiModel) ||
            'gemini-flash-lite-latest'
        ).trim();
        return { apiKey, model };
    }

    function parseJsonFromGeminiText(rawText) {
        const cleaned = String(rawText || '')
            .replace(/^```json\s*/i, '')
            .replace(/^```\s*/i, '')
            .replace(/\s*```$/i, '')
            .trim();
        try {
            return JSON.parse(cleaned);
        } catch (e) {
            const firstBrace = cleaned.indexOf('{');
            const lastBrace = cleaned.lastIndexOf('}');
            if (firstBrace !== -1 && lastBrace > firstBrace) {
                return JSON.parse(cleaned.slice(firstBrace, lastBrace + 1));
            }
            throw e;
        }
    }

    async function gradeAllWithGeminiAI() {
        if (!examState.finished || examState.aiGrading) return;

        const answeredPayload = examState.questions
            .map((q, idx) => {
                const ans = examState.answers[idx] || evaluateAnswerOffline(q, '');
                if (ans.skipped || !String(ans.userAnswer || '').trim()) return null;
                return {
                    index: idx,
                    station: q.sourceStationCode || '',
                    vi: q.vi || '',
                    sampleEn: q.sampleCasual || q.sampleFormal || '',
                    userAnswer: ans.userAnswer || ''
                };
            })
            .filter(Boolean);

        if (answeredPayload.length === 0) {
            if (typeof global.showToast === 'function') {
                global.showToast('Bạn chưa trả lời câu nào để gửi Gemini AI chấm!', 'warning');
            }
            return;
        }

        const gateway = global.VA_GEMINI;
        const { apiKey, model } = getGeminiConfig();
        const isReady = gateway ? gateway.isReady() : Boolean(apiKey);
        if (!isReady) {
            if (typeof global.showToast === 'function') {
                const msg = (gateway && !gateway.isUserEnabled())
                    ? 'Trợ lý Gemini AI đang tạm tắt. Hãy bật lại trong trang Cài đặt Gemini AI nhé!'
                    : 'Bạn chưa gắn Gemini API Key cá nhân. Hãy mở Cài đặt Gemini AI để gắn khóa miễn phí nhé!';
                global.showToast(msg, 'warning');
            }
            if (gateway && typeof gateway.openSettings === 'function') gateway.openSettings();
            else if (typeof global.openGeminiSettingsPage === 'function') global.openGeminiSettingsPage();
            return;
        }

        examState.aiGrading = true;
        renderExamSummary();

        try {
            const skippedCount = examState.questions.length - answeredPayload.length;
            const prompt = [
                'Bạn là giáo viên tiếng Anh thân thiện, chấm bài sát hạch dịch Việt -> Anh cho học viên Việt Nam (trình độ A1-B1).',
                `Bài sát hạch có tổng ${examState.questions.length} câu (mốc đạt trung bình >= ${PASS_AVG_SCORE}/10; học viên đã bỏ qua ${skippedCount} câu). Dưới đây là ${answeredPayload.length} câu học viên có trả lời.`,
                'Hãy chấm toàn bộ các câu dưới đây trong 1 lượt duy nhất và trả về JSON thuần đúng cấu trúc.',
                'Quy tắc chấm:',
                '1. Nếu userAnswer là ký tự vô nghĩa/ngẫu nhiên/không liên quan -> score = 0, passed = false.',
                '2. Chấp nhận mọi cách dịch tự nhiên, đúng ngữ pháp và sát nghĩa tiếng Việt (không trừ điểm chỉ vì khác từ ngữ so với sampleEn).',
                '3. Nếu sai chính tả nhẹ hoặc thiếu mạo từ/chia động từ nhỏ -> chấm 6-8 điểm tùy mức độ và chỉ rõ chỗ cần sửa.',
                `4. passed = true khi score >= ${ITEM_PASS_SCORE}.`,
                '5. feedbackVi viết ngắn gọn 1-2 câu tiếng Việt dễ hiểu, thực tế.',
                '6. overallFeedback viết 2-3 câu tiếng Việt tổng kết năng lực chặng này, khích lệ và nêu 1-2 điểm ngữ pháp cần ôn.',
                '',
                'Định dạng JSON bắt buộc:',
                '{"overallFeedback":"...","items":[{"index":0,"score":9.5,"passed":true,"feedbackVi":"..."}]}',
                '',
                'Danh sách câu cần chấm:',
                JSON.stringify(answeredPayload)
            ].join('\n');

            let parsed = null;
            if (gateway && typeof gateway.generateJSON === 'function') {
                const res = await gateway.generateJSON(prompt, null, { temperature: 0.2 });
                parsed = res && res.parsed ? res.parsed : null;
            } else {
                const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
                const response = await fetch(endpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        contents: [{ parts: [{ text: prompt }] }],
                        generationConfig: {
                            temperature: 0.2,
                            responseMimeType: 'application/json'
                        }
                    })
                });

                if (!response.ok) {
                    const errText = await response.text().catch(() => '');
                    throw new Error(`HTTP ${response.status}: ${errText.slice(0, 160)}`);
                }

                const data = await response.json();
                const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
                parsed = parseJsonFromGeminiText(rawText);
            }

            if (!parsed || !Array.isArray(parsed.items)) {
                throw new Error('Phản hồi AI không đúng định dạng danh sách câu.');
            }

            parsed.items.forEach(item => {
                const idx = Number(item.index);
                if (!Number.isInteger(idx) || idx < 0 || idx >= examState.questions.length) return;
                const q = examState.questions[idx];
                const prev = examState.answers[idx] || evaluateAnswerOffline(q, '');
                const isSkipped = prev.skipped || !String(prev.userAnswer || '').trim();
                const score = isSkipped ? 0 : Math.max(0, Math.min(10, Math.round(Number(item.score || 0) * 10) / 10));
                const passed = isSkipped ? false : (typeof item.passed === 'boolean' ? item.passed : score >= ITEM_PASS_SCORE);

                examState.answers[idx] = {
                    ...prev,
                    score,
                    passed,
                    skipped: isSkipped,
                    feedbackVi: isSkipped
                        ? 'Bạn đã bỏ qua câu này.'
                        : (String(item.feedbackVi || '').trim() || prev.feedbackVi),
                    gradedByAI: true
                };
            });

            examState.aiGraded = true;
            examState.aiOverallFeedback = String(parsed.overallFeedback || '').trim();

            const total = examState.answers.length;
            const newAvg = total > 0
                ? Math.round((examState.answers.reduce((sum, r) => sum + (Number(r.score) || 0), 0) / total) * 10) / 10
                : 0;
            saveStageResult(examState.stageId, newAvg, examState.elapsedSec, false);
            syncFailedToReviewBox(examState.answers);

            if (typeof global.showToast === 'function') {
                global.showToast(`✨ Gemini AI đã chấm xong ${answeredPayload.length} câu trong 1 lượt gọi!`, 'success');
            }
        } catch (err) {
            console.error('[Checkpoint AI Grade Error]', err);
            if (typeof global.showToast === 'function') {
                global.showToast('Không thể chấm bằng Gemini AI lúc này. Kiểm tra lại API Key hoặc kết nối mạng nhé!', 'warning');
            }
        } finally {
            examState.aiGrading = false;
            renderExamSummary();
        }
    }

    // ==================== RENDER PHÒNG THI ====================
    function renderExamQuestion() {
        const root = ensureRootContainer();
        const total = examState.questions.length;
        const idx = examState.currentIndex;
        const q = examState.questions[idx];
        if (!q) return;

        const pct = Math.round(((idx + 1) / total) * 100);
        const isFirst = idx === 0;
        const isLast = idx + 1 >= total;
        const nextBtnLabel = isLast ? 'Nộp bài & Xem đánh giá' : 'Lưu & Sang câu tiếp';
        const answeredCount = examState.rawAnswers.filter((a, i) => String(a || '').trim() !== '' || examState.skippedFlags[i]).length;
        const currentSavedValue = examState.rawAnswers[idx] || '';

        const dotsHtml = examState.questions.map((_, i) => {
            const isCurrent = i === idx;
            const hasAns = String(examState.rawAnswers[i] || '').trim() !== '';
            const isSkip = examState.skippedFlags[i];
            let dotCls = 'bg-white/25 text-white/90 hover:bg-white/40';
            if (isCurrent) dotCls = 'bg-white text-orange-600 ring-2 ring-amber-200 font-black';
            else if (hasAns) dotCls = 'bg-emerald-400/90 text-slate-900 font-extrabold';
            else if (isSkip) dotCls = 'bg-amber-200/90 text-amber-900 font-bold';

            return `<button type="button" onclick="window.VA_CHECKPOINT_EXAM.goTo(${i})"
                        class="w-6 h-6 sm:w-7 sm:h-7 rounded-lg text-[10px] sm:text-[11px] flex items-center justify-center transition-all cursor-pointer shrink-0 ${dotCls}"
                        title="Chuyển tới Câu ${i + 1}">${i + 1}</button>`;
        }).join('');

        root.innerHTML = `
            <!-- Banner đầu phòng sát hạch -->
            <div class="bg-gradient-to-r from-amber-500 to-orange-500 rounded-3xl p-4 sm:p-5 text-white shadow-sm space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-3">
                    <div class="flex items-center gap-3 min-w-0">
                        <div class="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
                            <i class="fa-solid fa-trophy text-amber-100 text-lg"></i>
                        </div>
                        <div class="min-w-0">
                            <h2 class="text-base sm:text-lg font-extrabold truncate">Sát hạch cuối ${esc(examState.stageShortTitle)} (${total} câu)</h2>
                            <p class="text-xs text-amber-50/95 truncate">${esc(examState.stageTitle)} • Mốc đạt ≥ ${PASS_AVG_SCORE}/10 • Không gợi ý</p>
                        </div>
                    </div>
                    <div class="flex items-center gap-2 shrink-0">
                        <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/15 text-xs font-extrabold tabular-nums">
                            <i class="fa-regular fa-clock text-amber-100"></i>
                            <span id="va-cp-timer">${formatDuration(examState.elapsedSec)}</span>
                        </span>
                        <button type="button" onclick="window.VA_CHECKPOINT_EXAM.exitToRoadmap()"
                            class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-extrabold transition-all cursor-pointer">
                            <i class="fa-solid fa-arrow-left"></i>
                            <span>Sơ đồ học</span>
                        </button>
                    </div>
                </div>

                <!-- Thanh tiến độ & ô chuyển nhanh 12 câu -->
                <div class="space-y-2">
                    <div class="flex items-center justify-between text-[11px] font-bold text-amber-50">
                        <span>Câu ${idx + 1} / ${total}</span>
                        <span>Đã xử lý: ${answeredCount}/${total}</span>
                    </div>
                    <div class="w-full h-2 bg-white/25 rounded-full overflow-hidden">
                        <div class="h-full bg-white rounded-full transition-all duration-300" style="width: ${pct}%"></div>
                    </div>
                    <div class="flex items-center gap-1.5 overflow-x-auto pt-0.5 [&::-webkit-scrollbar]:hidden">
                        ${dotsHtml}
                    </div>
                </div>
            </div>

            <!-- Khung đề & ô trả lời sạch tuyệt đối -->
            <div class="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-5 sm:p-8 space-y-6">
                <div class="text-center space-y-2 py-2">
                    <span class="inline-block px-3 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-[11px] font-extrabold uppercase tracking-wider">
                        Câu ${idx + 1} / ${total} • Phản xạ tự do
                    </span>
                    <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug max-w-2xl mx-auto">
                        "${esc(q.vi)}"
                    </h3>
                </div>

                <div class="space-y-2">
                    <textarea id="va-cp-answer-input" rows="3"
                        class="w-full rounded-2xl border-2 border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 p-4 text-base font-medium text-slate-900 placeholder:text-slate-400 transition-all outline-none"
                        placeholder="Nhập câu tiếng Anh của bạn tại đây (Enter để lưu & sang câu tiếp)...">${esc(currentSavedValue)}</textarea>
                    <p class="text-[11px] text-slate-400 text-right">Nhấn <strong>Enter</strong> để chuyển nhanh • Bấm số câu phía trên hoặc <strong>Câu trước</strong> nếu cần sửa lại</p>
                </div>

                <div class="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-slate-100">
                    <div class="flex flex-wrap items-center gap-2">
                        <button type="button" onclick="window.VA_CHECKPOINT_EXAM.goPrev()" ${isFirst ? 'disabled' : ''}
                            class="px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold border transition-all ${isFirst ? 'bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed' : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200 cursor-pointer'}">
                            <i class="fa-solid fa-arrow-left mr-1"></i>Câu trước
                        </button>
                        <button type="button" onclick="window.VA_CHECKPOINT_EXAM.skipCurrent()"
                            class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-amber-50 text-slate-700 hover:text-amber-800 border border-slate-200 hover:border-amber-200 text-xs sm:text-sm font-extrabold transition-all cursor-pointer">
                            <i class="fa-solid fa-forward-step mr-1.5"></i>Bỏ qua / Chưa biết
                        </button>
                    </div>

                    <button type="button" onclick="window.VA_CHECKPOINT_EXAM.submitCurrent()"
                        class="px-6 py-2.5 rounded-xl ${isLast ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-indigo-600 hover:bg-indigo-700'} text-white text-xs sm:text-sm font-extrabold shadow-sm transition-all cursor-pointer">
                        <span>${nextBtnLabel}</span>
                        <i class="fa-solid ${isLast ? 'fa-flag-checkered' : 'fa-arrow-right'} ml-1.5"></i>
                    </button>
                </div>
            </div>
        `;

        setTimeout(() => {
            const textarea = document.getElementById('va-cp-answer-input');
            if (textarea) {
                textarea.focus();
                textarea.setSelectionRange(textarea.value.length, textarea.value.length);
                textarea.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        submitCurrent();
                    }
                });
            }
        }, 30);
    }

    // ==================== RENDER BẢNG KẾT QUẢ & CHẨN ĐOÁN TRẠM YẾU ====================
    function renderExamSummary() {
        const root = ensureRootContainer();
        const results = examState.answers;
        const total = results.length;
        const passedCount = results.filter(r => r.passed).length;
        const skippedCount = results.filter(r => r.skipped).length;
        const answeredCount = total - skippedCount;
        const failedCount = total - passedCount - skippedCount;
        const avgScore = total > 0
            ? Math.round((results.reduce((sum, r) => sum + (Number(r.score) || 0), 0) / total) * 10) / 10
            : 0;
        const stagePassed = avgScore >= PASS_AVG_SCORE;
        const savedRecord = getStageResult(examState.stageId);

        // Gom nhóm chẩn đoán theo từng Trạm
        const stationMap = new Map();
        examState.questions.forEach((q, idx) => {
            const r = results[idx];
            const key = q.sourceStructId || `st_${idx}`;
            if (!stationMap.has(key)) {
                stationMap.set(key, {
                    structId: q.sourceStructId,
                    order: q.sourceStructOrder ?? idx,
                    stationCode: q.sourceStationCode || 'Trạm',
                    shortName: q.sourceStructShortName || 'Cấu trúc',
                    total: 0,
                    passed: 0
                });
            }
            const item = stationMap.get(key);
            item.total += 1;
            if (r && r.passed) item.passed += 1;
        });

        const stationList = Array.from(stationMap.values()).sort((a, b) => a.order - b.order);
        const weakStations = stationList.filter(st => st.passed < st.total);

        const stationDiagnosticHtml = stationList.map(st => {
            const allOk = st.passed === st.total;
            const boxCls = allOk
                ? 'border-emerald-200 bg-emerald-50/50'
                : 'border-rose-200 bg-rose-50/55 hover:border-rose-300';
            const pillCls = allOk
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-rose-100 text-rose-800';

            return `
                <div class="p-3 rounded-2xl border ${boxCls} flex items-center justify-between gap-2.5">
                    <div class="min-w-0">
                        <div class="flex items-center gap-1.5 flex-wrap">
                            <span class="text-[11px] font-extrabold ${allOk ? 'text-emerald-700' : 'text-rose-700'}">${esc(st.stationCode)}</span>
                            <span class="px-2 py-0.2 rounded-full text-[10px] font-extrabold ${pillCls}">${st.passed}/${st.total} đạt</span>
                        </div>
                        <div class="text-xs font-bold text-slate-800 truncate mt-0.5">${esc(st.shortName)}</div>
                    </div>
                    ${st.structId ? `
                        <button type="button" onclick="window.VA_CHECKPOINT_EXAM.jumpToStruct('${esc(st.structId)}')"
                            class="shrink-0 px-2.5 py-1.5 rounded-xl text-[11px] font-extrabold transition-all cursor-pointer ${allOk ? 'bg-white text-emerald-700 border border-emerald-200 hover:bg-emerald-100' : 'bg-rose-600 text-white hover:bg-rose-700 shadow-2xs'}">
                            ${allOk ? 'Xem lại' : 'Ôn Trạm →'}
                        </button>
                    ` : ''}
                </div>
            `;
        }).join('');

        const aiActionHtml = examState.aiGrading
            ? `<button type="button" disabled class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-purple-600 text-white text-xs sm:text-sm font-extrabold opacity-80 cursor-wait">
                   <i class="fa-solid fa-spinner fa-spin"></i>
                   <span>Đang chấm ${answeredCount} câu bằng Gemini AI...</span>
               </button>`
            : (examState.aiGraded
                ? `<span class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-purple-50 text-purple-700 border border-purple-200 text-xs font-extrabold">
                       <i class="fa-solid fa-wand-magic-sparkles"></i>
                       <span>Đã chấm sát nghĩa bằng Gemini AI (1 lượt)</span>
                   </span>`
                : (answeredCount === 0
                    ? `<span class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 text-slate-500 text-xs font-bold">
                           Chưa có câu trả lời để chấm AI
                       </span>`
                    : `<button type="button" onclick="window.VA_CHECKPOINT_EXAM.gradeAllWithGeminiAI()"
                           class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-xs sm:text-sm font-extrabold shadow-sm transition-all cursor-pointer">
                           <i class="fa-solid fa-wand-magic-sparkles"></i>
                           <span>Chấm ${answeredCount} câu bằng Gemini AI (1 lượt)</span>
                       </button>`));

        const aiOverallBoxHtml = examState.aiOverallFeedback
            ? `<div class="bg-purple-50/80 border border-purple-200 rounded-3xl p-4 sm:p-5 flex items-start gap-3">
                   <div class="w-9 h-9 rounded-2xl bg-purple-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                       <i class="fa-solid fa-wand-magic-sparkles text-sm"></i>
                   </div>
                   <div class="space-y-1">
                       <div class="text-xs font-extrabold uppercase tracking-wider text-purple-700">Nhận xét tổng thể từ Gemini AI</div>
                       <p class="text-xs sm:text-sm text-slate-800 leading-relaxed">${esc(examState.aiOverallFeedback)}</p>
                   </div>
               </div>`
            : '';

        const rowsHtml = results.map((r, idx) => {
            let badge = '';
            let cls = 'border-slate-200 bg-white';
            if (r.passed) {
                badge = `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-100 text-emerald-800">Đạt • ${r.score}/10</span>`;
                cls = 'border-emerald-200 bg-emerald-50/35';
            } else if (r.skipped) {
                badge = `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-amber-100 text-amber-800">Bỏ qua • 0/10</span>`;
                cls = 'border-amber-200 bg-amber-50/35';
            } else {
                badge = `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-rose-100 text-rose-800">Cần ôn • ${r.score}/10</span>`;
                cls = 'border-rose-200 bg-rose-50/35';
            }

            const aiTag = r.gradedByAI
                ? `<span class="ml-1.5 px-1.5 py-0.2 rounded text-[10px] font-bold bg-purple-100 text-purple-700">AI</span>`
                : '';

            const stationBadge = r.stationCode
                ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 text-slate-600">${esc(r.stationCode)} • ${esc(r.structName)}</span>`
                : '';

            return `
                <div class="p-4 rounded-2xl border ${cls} space-y-2">
                    <div class="flex flex-wrap items-start justify-between gap-2">
                        <div class="space-y-1 min-w-0 flex-1">
                            ${stationBadge}
                            <div class="text-xs sm:text-sm font-extrabold text-slate-900">Câu ${idx + 1}: "${esc(r.vi)}"</div>
                        </div>
                        <div class="flex items-center shrink-0">${badge}${aiTag}</div>
                    </div>
                    <p class="text-xs sm:text-sm text-slate-700">
                        <span class="font-bold text-slate-500">Bạn trả lời:</span>
                        ${r.skipped ? '<em class="text-slate-400">Chưa trả lời</em>' : `<span class="font-semibold">${esc(r.userAnswer)}</span>`}
                    </p>
                    <div class="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white/90 border border-slate-200/80">
                        <p class="text-xs sm:text-sm text-indigo-700 font-bold">
                            <span class="text-slate-500 font-semibold">Mẫu chuẩn:</span> ${esc(r.sampleEn)}
                        </p>
                        <button type="button" onclick="window.VA_CHECKPOINT_EXAM.playSampleAudio(${idx}, this)"
                            class="w-8 h-8 rounded-full bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white flex items-center justify-center shrink-0 transition-all cursor-pointer" title="Nghe câu chuẩn (MP3 bản xứ)">
                            <i class="fa-solid fa-volume-high text-xs"></i>
                        </button>
                    </div>
                    <p class="text-xs ${r.gradedByAI ? 'text-slate-700 font-medium' : 'text-slate-500'}">${esc(r.feedbackVi)}</p>
                </div>
            `;
        }).join('');

        const bannerGradient = stagePassed
            ? 'from-emerald-700 via-teal-700 to-emerald-800'
            : 'from-indigo-900 to-blue-800';

        const statusHeadline = stagePassed
            ? `<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-[11px] font-extrabold uppercase tracking-wider">
                   <i class="fa-solid fa-trophy text-amber-300"></i> Đạt sát hạch chặng (≥ ${PASS_AVG_SCORE}/10)
               </span>`
            : `<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 text-amber-200 text-[11px] font-extrabold uppercase tracking-wider">
                   <i class="fa-solid fa-flag-checkered"></i> Chưa đạt mốc ${PASS_AVG_SCORE}/10 • Thử lại nhé
               </span>`;

        const rewardChips = [
            `<span class="inline-flex items-center gap-1 text-xs font-bold text-white/90"><i class="fa-regular fa-clock text-amber-200"></i> ${formatDuration(examState.elapsedSec)}</span>`,
            savedRecord ? `<span class="inline-flex items-center gap-1 text-xs font-bold text-white/90"><i class="fa-solid fa-medal text-amber-300"></i> Kỷ lục: ${savedRecord.bestScore}/10</span>` : '',
            examState.justEarnedXp > 0
                ? `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-900 text-xs font-black">+${examState.justEarnedXp} XP thưởng lần đầu!</span>`
                : ''
        ].filter(Boolean).join('<span class="text-white/35">•</span>');

        root.innerHTML = `
            <div class="bg-gradient-to-r ${bannerGradient} rounded-3xl p-5 sm:p-6 text-white shadow-md flex flex-wrap items-center justify-between gap-4">
                <div class="space-y-1.5">
                    ${statusHeadline}
                    <h2 class="text-lg sm:text-xl font-extrabold">${esc(examState.stageTitle)}</h2>
                    <div class="flex flex-wrap items-center gap-2 pt-0.5">${rewardChips}</div>
                </div>
                <div class="flex items-center gap-2">
                    <button type="button" onclick="window.VA_CHECKPOINT_EXAM.retry()"
                        class="px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-extrabold transition-all cursor-pointer">
                        <i class="fa-solid fa-rotate-right mr-1"></i>Đề mới
                    </button>
                    <button type="button" onclick="window.VA_CHECKPOINT_EXAM.exitToRoadmap()"
                        class="px-4 py-2 rounded-xl bg-white text-indigo-800 hover:bg-indigo-50 text-xs sm:text-sm font-extrabold transition-all cursor-pointer">
                        Về Sơ đồ học <i class="fa-solid fa-arrow-right ml-1"></i>
                    </button>
                </div>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div class="bg-white p-4 rounded-2xl border ${stagePassed ? 'border-emerald-300' : 'border-indigo-200'} shadow-2xs">
                    <div class="text-2xl font-extrabold ${stagePassed ? 'text-emerald-600' : 'text-indigo-700'}">${avgScore}/10</div>
                    <div class="text-xs font-semibold text-slate-500 mt-0.5">Điểm TB (Mốc ${PASS_AVG_SCORE})</div>
                </div>
                <div class="bg-white p-4 rounded-2xl border border-emerald-200 shadow-2xs">
                    <div class="text-2xl font-extrabold text-emerald-600">${passedCount}/${total}</div>
                    <div class="text-xs font-semibold text-slate-500 mt-0.5">Câu đạt chuẩn</div>
                </div>
                <div class="bg-white p-4 rounded-2xl border border-rose-200 shadow-2xs">
                    <div class="text-2xl font-extrabold text-rose-600">${failedCount}</div>
                    <div class="text-xs font-semibold text-slate-500 mt-0.5">Câu cần sửa</div>
                </div>
                <div class="bg-white p-4 rounded-2xl border border-amber-200 shadow-2xs">
                    <div class="text-2xl font-extrabold text-amber-600">${skippedCount}</div>
                    <div class="text-xs font-semibold text-slate-500 mt-0.5">Câu bỏ qua</div>
                </div>
            </div>

            <!-- Bản đồ chẩn đoán theo từng Trạm -->
            <div class="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <h3 class="text-sm sm:text-base font-extrabold text-slate-900 flex items-center gap-2">
                        <i class="fa-solid fa-stethoscope text-indigo-600"></i>
                        <span>Chẩn đoán theo từng Trạm (${stationList.length} trạm)</span>
                    </h3>
                    <span class="text-xs font-bold ${weakStations.length === 0 ? 'text-emerald-600' : 'text-rose-600'}">
                        ${weakStations.length === 0 ? 'Vững đều toàn bộ các Trạm!' : `Cần ôn lại ${weakStations.length} trạm`}
                    </span>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    ${stationDiagnosticHtml}
                </div>
            </div>

            <!-- Thanh nâng cấp chấm sát nghĩa bằng Gemini AI trong 1 lượt gọi -->
            <div class="bg-white rounded-3xl border border-purple-200/80 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
                <div class="space-y-0.5">
                    <div class="text-xs sm:text-sm font-extrabold text-slate-900">Muốn chấm linh hoạt các cách diễn đạt tương đương?</div>
                    <p class="text-xs text-slate-500">Chỉ gửi các câu bạn có trả lời trong 1 lượt gọi Gemini AI duy nhất — chấm lại sẽ tự cập nhật kỷ lục nếu điểm cao hơn.</p>
                </div>
                ${aiActionHtml}
            </div>

            ${aiOverallBoxHtml}

            <div class="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <h3 class="text-sm sm:text-base font-extrabold text-slate-900">Chi tiết từng câu (${total} câu)</h3>
                    <span class="text-xs text-slate-500">Các câu chưa đạt đã được tự động đồng bộ với Hộp ôn tập</span>
                </div>
                <div class="space-y-2.5">${rowsHtml}</div>
            </div>
        `;
    }

    // ==================== ĐIỀU HƯỚNG & NỘP BÀI ====================
    function saveCurrentDraftFromInput() {
        const input = document.getElementById('va-cp-answer-input');
        if (!input) return;
        const val = input.value;
        examState.rawAnswers[examState.currentIndex] = val;
        if (String(val || '').trim() !== '') {
            examState.skippedFlags[examState.currentIndex] = false;
        }
    }

    function finishExam() {
        stopTimer();
        examState.elapsedSec = examState.startedAt
            ? Math.max(1, Math.floor((Date.now() - examState.startedAt) / 1000))
            : examState.elapsedSec;
        examState.finished = true;

        // Chấm đồng loạt toàn bộ 12 câu 1 lần duy nhất khi nộp bài
        const results = examState.questions.map((q, idx) => {
            const raw = examState.skippedFlags[idx] ? '' : (examState.rawAnswers[idx] || '');
            return evaluateAnswerOffline(q, raw);
        });
        examState.answers = results;

        const total = results.length;
        const avgScore = total > 0
            ? Math.round((results.reduce((sum, r) => sum + (Number(r.score) || 0), 0) / total) * 10) / 10
            : 0;

        saveStageResult(examState.stageId, avgScore, examState.elapsedSec, true);
        syncFailedToReviewBox(results);
        renderExamSummary();

        if (avgScore >= PASS_AVG_SCORE && typeof global.showToast === 'function') {
            const xpNote = examState.justEarnedXp > 0 ? ` (+${examState.justEarnedXp} XP!)` : '';
            global.showToast(`🏆 Chúc mừng! Bạn đã Đạt sát hạch ${examState.stageShortTitle} (${avgScore}/10)${xpNote}`, 'success');
        }
    }

    function submitCurrent() {
        if (!examState.active || examState.finished) return;
        const input = document.getElementById('va-cp-answer-input');
        const val = input ? input.value : '';
        examState.rawAnswers[examState.currentIndex] = val;
        examState.skippedFlags[examState.currentIndex] = String(val || '').trim() === '';

        if (examState.currentIndex + 1 < examState.questions.length) {
            examState.currentIndex += 1;
            renderExamQuestion();
        } else {
            finishExam();
        }
    }

    function skipCurrent() {
        if (!examState.active || examState.finished) return;
        examState.rawAnswers[examState.currentIndex] = '';
        examState.skippedFlags[examState.currentIndex] = true;

        if (examState.currentIndex + 1 < examState.questions.length) {
            examState.currentIndex += 1;
            renderExamQuestion();
        } else {
            finishExam();
        }
    }

    function goPrev() {
        if (!examState.active || examState.finished || examState.currentIndex <= 0) return;
        saveCurrentDraftFromInput();
        examState.currentIndex -= 1;
        renderExamQuestion();
    }

    function goTo(targetIdx) {
        if (!examState.active || examState.finished) return;
        if (!Number.isInteger(targetIdx) || targetIdx < 0 || targetIdx >= examState.questions.length) return;
        saveCurrentDraftFromInput();
        examState.currentIndex = targetIdx;
        renderExamQuestion();
    }

    function start(stageId) {
        const questions = buildQuestionPool(stageId);
        if (questions.length === 0) {
            if (typeof global.showToast === 'function') {
                global.showToast('Chặng này chưa có câu hỏi nào để sát hạch!', 'warning');
            }
            return;
        }

        stopTimer();
        stopLocalAudio();
        if (typeof global.stopAudioDrillSession === 'function') global.stopAudioDrillSession(false);
        if (typeof global.stopAllPlayback === 'function') global.stopAllPlayback();

        const meta = getStageMeta(stageId);
        examState = {
            active: true,
            stageId,
            stageNumber: meta.number || 0,
            stageShortTitle: meta.shortTitle || 'Chặng',
            stageTitle: meta.title || 'Sát hạch cuối Chặng',
            questions,
            rawAnswers: new Array(questions.length).fill(''),
            skippedFlags: new Array(questions.length).fill(false),
            answers: new Array(questions.length).fill(null),
            currentIndex: 0,
            startedAt: Date.now(),
            elapsedSec: 0,
            finished: false,
            aiGrading: false,
            aiGraded: false,
            aiOverallFeedback: '',
            justEarnedXp: 0,
            isNewBestScore: false,
            sessionAddedReviewIds: []
        };

        if (typeof global.switchTab === 'function') global.switchTab('practice');
        togglePracticeStandardViews(true);

        const root = ensureRootContainer();
        root.classList.remove('hidden');
        startTimer();
        renderExamQuestion();
    }

    function getCurrentSummaryAvgScore() {
        if (!Array.isArray(examState.answers) || examState.answers.length === 0) return 0;
        const sum = examState.answers.reduce((acc, r) => acc + (Number(r && r.score) || 0), 0);
        return Math.round((sum / examState.answers.length) * 10) / 10;
    }

    function hideReturnBanner() {
        const banner = document.getElementById('va-cp-return-banner');
        if (banner) banner.remove();
    }

    function showReturnBanner() {
        hideReturnBanner();
        if (!examState.finished || !Array.isArray(examState.answers) || examState.answers.length === 0) return;

        const host = document.querySelector('main') || document.getElementById('view-practice') || document.body;
        if (!host) return;

        const avg = getCurrentSummaryAvgScore();
        const passed = avg >= PASS_AVG_SCORE;
        const barBg = passed
            ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
            : 'bg-amber-50 border-amber-300 text-amber-900';
        const btnBg = passed
            ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
            : 'bg-amber-600 hover:bg-amber-700 text-white';

        const banner = document.createElement('div');
        banner.id = 'va-cp-return-banner';
        banner.className = 'mb-4 rounded-2xl border px-4 py-3 shadow-xs flex flex-wrap items-center justify-between gap-2.5 ' + barBg;
        banner.innerHTML =
            '<div class="flex items-center gap-2.5 min-w-0">' +
                '<i class="fa-solid fa-trophy shrink-0 ' + (passed ? 'text-emerald-600' : 'text-amber-600') + '"></i>' +
                '<span class="text-xs sm:text-sm font-extrabold truncate">' +
                    'Kết quả Sát hạch ' + esc(examState.stageShortTitle) + ' (' + avg + '/10) vẫn đang được giữ' +
                '</span>' +
            '</div>' +
            '<div class="flex items-center gap-2 shrink-0">' +
                '<button type="button" onclick="window.VA_CHECKPOINT_EXAM.reopenSummary()" ' +
                    'class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-extrabold shadow-2xs transition-all cursor-pointer ' + btnBg + '">' +
                    '<i class="fa-solid fa-arrow-left"></i>' +
                    '<span>Quay lại kết quả thi</span>' +
                '</button>' +
                '<button type="button" onclick="window.VA_CHECKPOINT_EXAM.dismissReturnBanner()" ' +
                    'class="w-7 h-7 rounded-lg bg-white/80 hover:bg-white text-slate-500 hover:text-slate-800 border border-slate-200/80 flex items-center justify-center text-xs cursor-pointer" title="Đóng thanh này">' +
                    '<i class="fa-solid fa-xmark"></i>' +
                '</button>' +
            '</div>';

        host.prepend(banner);
    }

    function dismissReturnBanner() {
        hideReturnBanner();
        examState.finished = false;
    }

    function reopenSummary() {
        if (!examState.finished || !Array.isArray(examState.answers) || examState.answers.length === 0) {
            hideReturnBanner();
            return;
        }

        stopLocalAudio();
        if (typeof global.stopAudioDrillSession === 'function') global.stopAudioDrillSession(false);
        if (typeof global.stopAllPlayback === 'function') global.stopAllPlayback();

        hideReturnBanner();
        examState.active = true;
        document.body.classList.remove('va-in-workspace', 'va-in-topic-practice');

        if (typeof global.switchTab === 'function') global.switchTab('practice');
        togglePracticeStandardViews(true);

        const root = ensureRootContainer();
        root.classList.remove('hidden');
        renderExamSummary();

        try {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } catch (e) {}
    }

    function closeExamContainer(preserveSummary) {
        stopTimer();
        stopLocalAudio();
        examState.active = false;
        if (!preserveSummary) {
            examState.finished = false;
            hideReturnBanner();
        }
        const root = document.getElementById('va-checkpoint-exam-root');
        if (root) root.classList.add('hidden');
        const switcher = document.getElementById('practice-mode-switcher-bar');
        if (switcher) switcher.classList.remove('hidden');
    }

    function exitToRoadmap() {
        const appState = (typeof state !== 'undefined') ? state : global.state;

        // Giữ tương thích với phiên ôn Hộp ôn tập dùng chung hàm thoát
        if (!examState.active && appState && appState.activeCheckpointStageId === 'review_box') {
            appState.activeCheckpointStageId = null;
            if (typeof global.switchTab === 'function') global.switchTab('review');
            return;
        }

        if (examState.active && !examState.finished) {
            saveCurrentDraftFromInput();
            const hasWork = examState.rawAnswers.some(a => String(a || '').trim() !== '');
            if (hasWork && !global.confirm('Bạn đang làm dở bài sát hạch. Thoát ra sẽ không lưu các câu vừa nhập, bạn chắc chắn muốn thoát?')) {
                return;
            }
        }

        closeExamContainer(false);

        if (appState) {
            appState.activeCheckpointStageId = null;
            appState.selectedStructureId = null;
            appState.structViewMode = 'roadmap';
        }
        if (typeof global.switchPracticeMode === 'function') {
            global.switchPracticeMode('structure');
        }
        if (typeof global.renderLearningRoadmap === 'function') {
            global.renderLearningRoadmap();
        }
    }

    function jumpToStruct(structId) {
        if (!structId) return;
        const canReturn = Boolean(examState.finished && Array.isArray(examState.answers) && examState.answers.length > 0);
        closeExamContainer(canReturn);

        const appState = (typeof state !== 'undefined') ? state : global.state;
        if (appState) {
            appState.activeCheckpointStageId = null;
            appState.selectedStructureId = structId;
        }
        if (typeof global.switchTab === 'function') global.switchTab('practice');
        if (typeof global.switchPracticeMode === 'function') global.switchPracticeMode('structure');
        if (typeof global.openStructureWorkspace === 'function') global.openStructureWorkspace(structId);

        if (canReturn) {
            showReturnBanner();
        }
    }

    function startExamClean(stageId) {
        hideReturnBanner();
        return start(stageId);
    }

    function retry() {
        if (examState.stageId) startExamClean(examState.stageId);
    }

    global.startStageCheckpointReview = startExamClean;
    global.exitStageCheckpointToRoadmap = exitToRoadmap;

    const origSwitchTab = global.switchTab;
    if (typeof origSwitchTab === 'function') {
        global.switchTab = function (tab) {
            if (tab !== 'practice' && examState.active) {
                const canReturn = Boolean(examState.finished && Array.isArray(examState.answers) && examState.answers.length > 0);
                closeExamContainer(canReturn);
                if (canReturn) {
                    setTimeout(showReturnBanner, 0);
                }
            }
            return origSwitchTab.apply(this, arguments);
        };
    }

    global.VA_CHECKPOINT_EXAM = {
        start: startExamClean,
        exitToRoadmap,
        retry,
        submitCurrent,
        skipCurrent,
        goPrev,
        goTo,
        jumpToStruct,
        reopenSummary,
        dismissReturnBanner,
        playSampleAudio,
        gradeAllWithGeminiAI,
        getStageResult,
        getAllResults,
        getPassedStagesCount
    };
})(window);