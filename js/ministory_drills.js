/**
 * MODULE CON: BÀI TẬP ĐIỀN TỪ & CHÉP CHÍNH TẢ MINI-STORY (js/ministory_drills.js)
 * - Tự đục lỗ ưu tiên từ mục tiêu & Phrasal Verb (tích hợp VA_WORD_MATCHER nhận diện cả động từ bất quy tắc).
 * - Chấm chính tả so khớp theo từng từ (LCS diff: đúng / sai / thiếu / dư) & thưởng +10 XP khi hoàn thành.
 */
(function (global) {
    const CLOZE_STOPWORDS = new Set([
        'a', 'an', 'the', 'to', 'of', 'in', 'on', 'at', 'is', 'am', 'are',
        'was', 'were', 'be', 'and', 'or', 'but', 'it', 'he', 'she', 'they',
        'we', 'you', 'i', 'my', 'his', 'her', 'its', 'our', 'their', 'this',
        'that', 'for', 'with', 'as', 'by', 'from', 'so'
    ]);

    function createDrillsModule(ctx) {
        const { player, esc, fmtTime } = ctx;

        // ==================== TIỆN ÍCH XỬ LÝ TỪ ====================
        function normalizeWord(raw) {
            return String(raw || '')
                .toLowerCase()
                .replace(/[’‘`]/g, "'")
                .replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, '')
                .replace(/[^a-z0-9']/g, '');
        }

        function wordsMatch(typed, expected) {
            const a = normalizeWord(typed);
            const b = normalizeWord(expected);
            if (!a || !b) return false;
            if (a === b) return true;
            return a.replace(/'/g, '') === b.replace(/'/g, '');
        }

        function tokenizeSentenceForCloze(sentence) {
            const src = String(sentence || '');
            const parts = src.split(/([A-Za-z]+(?:['’][A-Za-z]+)*)/g);
            const tokens = [];
            let offset = 0;
            parts.forEach((part) => {
                if (!part) return;
                const isWord = /^[A-Za-z]+(?:['’][A-Za-z]+)*$/.test(part);
                const start = offset;
                const end = offset + part.length;
                tokens.push({ text: part, isWord, start, end });
                offset = end;
            });
            return tokens;
        }

        function splitDictationWords(text) {
            return String(text || '')
                .replace(/[’‘`]/g, "'")
                .trim()
                .split(/\s+/)
                .map(w => w.replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g, ''))
                .filter(Boolean);
        }

        function buildClozePlanForSegment(segIdx) {
            if (player.clozePlans[segIdx]) return player.clozePlans[segIdx];
            const seg = ctx.getSegments()[segIdx];
            const ms = player.activeStory;
            if (!seg) return { tokens: [], blanks: [] };

            const tokens = tokenizeSentenceForCloze(seg.en);
            const wordTokenIndices = [];
            tokens.forEach((tk, idx) => {
                if (tk.isWord) wordTokenIndices.push(idx);
            });

            const totalWords = wordTokenIndices.length;
            const desiredBlanks = totalWords <= 4 ? 1 : (totalWords <= 8 ? 2 : (totalWords <= 13 ? 3 : 4));

            const targetMatchedIndices = new Set();

            // Ưu tiên dùng VA_WORD_MATCHER (nhận diện chuẩn động từ bất quy tắc & Phrasal Verb tách từ)
            if (
                global.VA_WORD_MATCHER &&
                typeof global.VA_WORD_MATCHER.findTargetMatches === 'function' &&
                Array.isArray(ms?.targetWords) &&
                ms.targetWords.length > 0
            ) {
                const matches = global.VA_WORD_MATCHER.findTargetMatches(seg.en, ms.targetWords);
                matches.forEach(m => {
                    wordTokenIndices.forEach(tokIdx => {
                        const tk = tokens[tokIdx];
                        if (tk.start >= m.start && tk.end <= m.end) {
                            targetMatchedIndices.add(tokIdx);
                        }
                    });
                });
            } else {
                const targetTerms = Array.isArray(ms?.targetWords)
                    ? ms.targetWords.map(w => String(w?.term || '').trim().toLowerCase()).filter(Boolean)
                    : [];

                wordTokenIndices.forEach((tokIdx, wPos) => {
                    const wLow = normalizeWord(tokens[tokIdx].text);
                    const nextTokIdx = wordTokenIndices[wPos + 1];
                    const nextLow = nextTokIdx !== undefined ? normalizeWord(tokens[nextTokIdx].text) : '';

                    for (const term of targetTerms) {
                        const parts = term.split(/\s+/).map(normalizeWord).filter(Boolean);
                        if (parts.length === 2) {
                            const verbMatch = wLow === parts[0] || (parts[0].length >= 3 && wLow.startsWith(parts[0]) && wLow.length <= parts[0].length + 3);
                            if (verbMatch && nextLow === parts[1]) {
                                targetMatchedIndices.add(tokIdx);
                                if (nextTokIdx !== undefined) targetMatchedIndices.add(nextTokIdx);
                                break;
                            }
                        } else if (parts.length === 1) {
                            const p = parts[0];
                            if (wLow === p || (p.length >= 4 && wLow.startsWith(p) && wLow.length <= p.length + 3)) {
                                targetMatchedIndices.add(tokIdx);
                                break;
                            }
                        }
                    }
                });
            }

            const chosen = [];
            const addCandidate = (tokIdx, allowAdjacent = false) => {
                if (chosen.length >= desiredBlanks) return;
                if (chosen.includes(tokIdx)) return;
                if (!allowAdjacent) {
                    const wPos = wordTokenIndices.indexOf(tokIdx);
                    const prevTok = wordTokenIndices[wPos - 1];
                    const nextTok = wordTokenIndices[wPos + 1];
                    if (chosen.includes(prevTok) || chosen.includes(nextTok)) return;
                }
                chosen.push(tokIdx);
            };

            Array.from(targetMatchedIndices).forEach(tokIdx => addCandidate(tokIdx, false));

            const contentPool = wordTokenIndices.filter(tokIdx => {
                if (chosen.includes(tokIdx)) return false;
                const low = normalizeWord(tokens[tokIdx].text);
                return low.length >= 3 && !CLOZE_STOPWORDS.has(low);
            });

            if (chosen.length < desiredBlanks && contentPool.length > 0) {
                const need = desiredBlanks - chosen.length;
                const step = Math.max(1, Math.floor(contentPool.length / (need + 1)));
                for (let k = 0; k < contentPool.length && chosen.length < desiredBlanks; k++) {
                    const pickIdx = (k * step + (segIdx % contentPool.length)) % contentPool.length;
                    addCandidate(contentPool[pickIdx], false);
                }
                contentPool.forEach(tokIdx => addCandidate(tokIdx, true));
            }

            if (chosen.length === 0 && wordTokenIndices.length > 0) {
                chosen.push(wordTokenIndices[Math.floor(wordTokenIndices.length / 2)]);
            }

            chosen.sort((a, b) => a - b);

            const blanks = chosen.map((tokIdx, blankIdx) => ({
                blankIdx,
                tokIdx,
                answer: tokens[tokIdx].text
            }));

            const plan = { tokens, blanks };
            player.clozePlans[segIdx] = plan;
            return plan;
        }

        function diffDictationWords(expectedWords, typedWords) {
            const m = expectedWords.length;
            const n = typedWords.length;

            const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
            for (let i = m - 1; i >= 0; i--) {
                for (let j = n - 1; j >= 0; j--) {
                    if (wordsMatch(typedWords[j], expectedWords[i])) {
                        dp[i][j] = dp[i + 1][j + 1] + 1;
                    } else {
                        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
                    }
                }
            }

            const rawOps = [];
            let i = 0;
            let j = 0;
            while (i < m && j < n) {
                if (wordsMatch(typedWords[j], expectedWords[i])) {
                    rawOps.push({ op: 'match', expected: expectedWords[i], typed: typedWords[j] });
                    i++;
                    j++;
                } else if (dp[i + 1][j] >= dp[i][j + 1]) {
                    rawOps.push({ op: 'del', expected: expectedWords[i] });
                    i++;
                } else {
                    rawOps.push({ op: 'ins', typed: typedWords[j] });
                    j++;
                }
            }
            while (i < m) {
                rawOps.push({ op: 'del', expected: expectedWords[i] });
                i++;
            }
            while (j < n) {
                rawOps.push({ op: 'ins', typed: typedWords[j] });
                j++;
            }

            const diff = [];
            let correctCount = 0;
            let wrongCount = 0;
            let missingCount = 0;

            let idx = 0;
            while (idx < rawOps.length) {
                if (rawOps[idx].op === 'match') {
                    diff.push({ type: 'correct', expected: rawOps[idx].expected, typed: rawOps[idx].typed });
                    correctCount++;
                    idx++;
                    continue;
                }
                const dels = [];
                const ins = [];
                while (idx < rawOps.length && rawOps[idx].op !== 'match') {
                    if (rawOps[idx].op === 'del') dels.push(rawOps[idx].expected);
                    else ins.push(rawOps[idx].typed);
                    idx++;
                }
                const pairCount = Math.min(dels.length, ins.length);
                for (let k = 0; k < pairCount; k++) {
                    diff.push({ type: 'wrong', typed: ins[k], expected: dels[k] });
                    wrongCount++;
                }
                for (let k = pairCount; k < dels.length; k++) {
                    diff.push({ type: 'missing', expected: dels[k] });
                    missingCount++;
                }
                for (let k = pairCount; k < ins.length; k++) {
                    diff.push({ type: 'extra', typed: ins[k] });
                    wrongCount++;
                }
            }

            const total = Math.max(1, m);
            const score = Math.round((correctCount / total) * 100);
            return { diff, correctCount, wrongCount, missingCount, total: m, score };
        }

        // ==================== ĐIỀU KHIỂN CHUNG CHO DRILL ====================
        function toggleDrillPlay() {
            if (player.isPlaying) {
                ctx.audio.pausePlayback();
                return;
            }
            ctx.audio.playDrillSentence();
        }

        function toggleDrillLoop() {
            player.drillLoop = !player.drillLoop;
            renderDrillWorkspace();
            if (typeof global.showToast === 'function') {
                global.showToast(
                    player.drillLoop ? '🔁 Đã bật lặp lại câu này liên tục!' : 'Đã tắt lặp lại câu.',
                    'info'
                );
            }
        }

        function toggleDrillPeek() {
            player.drillPeek = !player.drillPeek;
            renderDrillWorkspace();
        }

        function selectDrillSegment(idx, autoPlay = true) {
            const segs = ctx.getSegments();
            if (!segs.length) return;
            const clamped = Math.max(0, Math.min(segs.length - 1, Number(idx) || 0));
            ctx.audio.pausePlayback();
            player.drillIdx = clamped;
            player.drillPeek = false;
            renderDrillWorkspace();
            if (autoPlay) {
                ctx.audio.playDrillSentence();
            }
        }

        function prevDrillSegment() {
            selectDrillSegment(player.drillIdx - 1, true);
        }

        function nextDrillSegment() {
            const segs = ctx.getSegments();
            if (player.drillIdx + 1 >= segs.length) {
                if (typeof global.showToast === 'function') {
                    global.showToast('🎉 Bạn đã đi hết toàn bộ các câu trong bài này rồi!', 'success');
                }
                return;
            }
            selectDrillSegment(player.drillIdx + 1, true);
        }

        function checkAndRewardDrillCompletion(mode) {
            const segs = ctx.getSegments();
            if (!segs.length || player.drillRewarded[mode]) return;
            const store = mode === 'cloze' ? player.clozeState : player.dictationState;
            const allChecked = segs.every((_, i) => Boolean(store[i] && store[i].checked));
            if (!allChecked) return;

            player.drillRewarded[mode] = true;
            if (typeof global.addXP === 'function') global.addXP(10);
            if (typeof global.recordDailyPracticeActivity === 'function') global.recordDailyPracticeActivity();
            if (typeof global.showToast === 'function') {
                const label = mode === 'cloze' ? 'Điền từ' : 'Chính tả';
                global.showToast(`🏆 Hoàn thành trọn bộ ${segs.length} câu ${label} (+10 XP)!`, 'success');
            }
        }

        // ==================== TƯƠNG TÁC ĐIỀN TỪ (CLOZE) ====================
        function onClozeInput(blankIdx, value) {
            const idx = player.drillIdx;
            const plan = buildClozePlanForSegment(idx);
            if (!player.clozeState[idx]) {
                player.clozeState[idx] = { inputs: new Array(plan.blanks.length).fill(''), checked: false };
            }
            player.clozeState[idx].inputs[blankIdx] = value;
        }

        function handleClozeKeydown(e, blankIdx) {
            if (e.key !== 'Enter') return;
            e.preventDefault();
            const plan = buildClozePlanForSegment(player.drillIdx);
            const nextInput = document.getElementById(`va-ms-cloze-inp-${blankIdx + 1}`);
            if (nextInput && blankIdx < plan.blanks.length - 1) {
                nextInput.focus();
            } else {
                checkCloze();
            }
        }

        function checkCloze() {
            const idx = player.drillIdx;
            const plan = buildClozePlanForSegment(idx);
            const prev = player.clozeState[idx] || { inputs: new Array(plan.blanks.length).fill('') };
            const inputs = plan.blanks.map((_, bIdx) => {
                const el = document.getElementById(`va-ms-cloze-inp-${bIdx}`);
                return el ? el.value : (prev.inputs[bIdx] || '');
            });

            let correctCount = 0;
            const results = plan.blanks.map((b, bIdx) => {
                const typed = String(inputs[bIdx] || '').trim();
                const isCorrect = wordsMatch(typed, b.answer);
                if (isCorrect) correctCount++;
                return { typed, answer: b.answer, isCorrect };
            });

            const total = Math.max(1, plan.blanks.length);
            const score = Math.round((correctCount / total) * 100);

            player.clozeState[idx] = {
                inputs,
                checked: true,
                score,
                correctCount,
                total: plan.blanks.length,
                results
            };

            renderDrillWorkspace();
            checkAndRewardDrillCompletion('cloze');
        }

        function retryCloze() {
            const idx = player.drillIdx;
            const plan = buildClozePlanForSegment(idx);
            player.clozeState[idx] = {
                inputs: new Array(plan.blanks.length).fill(''),
                checked: false
            };
            renderDrillWorkspace();
            ctx.audio.playDrillSentence();
            setTimeout(() => {
                const firstInp = document.getElementById('va-ms-cloze-inp-0');
                if (firstInp) firstInp.focus();
            }, 40);
        }

        // ==================== TƯƠNG TÁC CHÍNH TẢ (DICTATION) ====================
        function onDictationInput(value) {
            const idx = player.drillIdx;
            if (!player.dictationState[idx]) {
                player.dictationState[idx] = { text: '', checked: false };
            }
            player.dictationState[idx].text = value;

            const seg = ctx.getSegments()[idx];
            const expectedLen = seg ? splitDictationWords(seg.en).length : 0;
            const typedLen = splitDictationWords(value).length;
            const countEl = document.getElementById('va-ms-dict-count');
            if (countEl) countEl.textContent = `${typedLen}/${expectedLen}`;
        }

        function handleDictationKeydown(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                checkDictation();
            }
        }

        function checkDictation() {
            const idx = player.drillIdx;
            const seg = ctx.getSegments()[idx];
            if (!seg) return;

            const el = document.getElementById('va-ms-dict-input');
            const text = el ? el.value : (player.dictationState[idx]?.text || '');

            const expectedWords = splitDictationWords(seg.en);
            const typedWords = splitDictationWords(text);
            const evaluated = diffDictationWords(expectedWords, typedWords);

            player.dictationState[idx] = {
                text,
                checked: true,
                ...evaluated
            };

            renderDrillWorkspace();
            checkAndRewardDrillCompletion('dictation');
        }

        function retryDictation() {
            const idx = player.drillIdx;
            player.dictationState[idx] = { text: '', checked: false };
            renderDrillWorkspace();
            ctx.audio.playDrillSentence();
            setTimeout(() => {
                const el = document.getElementById('va-ms-dict-input');
                if (el) el.focus();
            }, 40);
        }

        // ==================== RENDER GIAO DIỆN DRILL ====================
        function scoreHeadline(score) {
            if (score >= 100) return { title: 'Xuất sắc! Chuẩn 100%', ring: 'border-emerald-500 text-emerald-700 bg-emerald-50', box: 'bg-emerald-50/70 border-emerald-200' };
            if (score >= 70) return { title: 'Khá lắm! Nghe lại chút nữa nhé', ring: 'border-amber-500 text-amber-700 bg-amber-50', box: 'bg-amber-50/70 border-amber-200' };
            return { title: 'Nghe lại rồi thử lần nữa nhé', ring: 'border-rose-500 text-rose-700 bg-rose-50', box: 'bg-slate-50 border-slate-200' };
        }

        function renderDrillWorkspace() {
            const container = document.getElementById('va-ms-drill-workspace');
            if (!container) return;

            const segs = ctx.getSegments();
            if (!segs.length) {
                container.innerHTML = `<div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center text-xs text-slate-500">Chưa có dữ liệu câu chuyện cho bài này.</div>`;
                return;
            }

            const idx = Math.max(0, Math.min(segs.length - 1, player.drillIdx));
            player.drillIdx = idx;
            const seg = segs[idx];
            const isCloze = player.mode === 'cloze';
            const isLast = idx >= segs.length - 1;
            const progressPct = Math.round(((idx + 1) / segs.length) * 100);

            let bodyHtml = '';
            let actionHtml = '';

            if (isCloze) {
                const plan = buildClozePlanForSegment(idx);
                const st = player.clozeState[idx] || { inputs: new Array(plan.blanks.length).fill(''), checked: false };
                const blankMap = new Map(plan.blanks.map(b => [b.tokIdx, b]));

                const sentenceHtml = plan.tokens.map((tk, tokIdx) => {
                    const blank = blankMap.get(tokIdx);
                    if (!blank) return `<span>${esc(tk.text)}</span>`;

                    if (!st.checked) {
                        const val = st.inputs?.[blank.blankIdx] || '';
                        const widthCh = Math.max(5.5, Math.min(16, blank.answer.length + 2.2));
                        const placeholder = player.drillPeek ? `${blank.answer[0]}…` : '';
                        return `<input id="va-ms-cloze-inp-${blank.blankIdx}" type="text" autocomplete="off" autocapitalize="none" spellcheck="false"
                            value="${esc(val)}"
                            placeholder="${esc(placeholder)}"
                            style="width: ${widthCh}ch;"
                            oninput="window.VA_MINISTORY.onClozeInput(${blank.blankIdx}, this.value)"
                            onkeydown="window.VA_MINISTORY.handleClozeKeydown(event, ${blank.blankIdx})"
                            class="va-ms-cloze-input" />`;
                    }

                    const res = st.results?.[blank.blankIdx];
                    if (res && res.isCorrect) {
                        return `<span class="inline-flex items-center gap-1 px-2 py-0.5 mx-0.5 rounded-lg bg-emerald-100 text-emerald-800 border border-emerald-300 font-extrabold text-sm align-baseline">
                            <i class="fa-solid fa-check text-[10px]"></i>${esc(res.answer)}
                        </span>`;
                    }
                    return `<span class="inline-flex items-center gap-1.5 px-2 py-0.5 mx-0.5 rounded-lg bg-rose-50 border border-rose-200 text-sm align-baseline">
                        ${res?.typed ? `<span class="line-through text-rose-500 font-bold">${esc(res.typed)}</span>` : ''}
                        <span class="font-extrabold text-slate-900">${esc(res?.answer || blank.answer)}</span>
                    </span>`;
                }).join('');

                let feedbackHtml = '';
                if (st.checked) {
                    const tone = scoreHeadline(st.score);
                    feedbackHtml = `
                        <div class="p-3.5 rounded-2xl border ${tone.box} flex items-center gap-3">
                            <div class="w-12 h-12 rounded-full border-[3px] ${tone.ring} flex items-center justify-center font-extrabold text-xs shrink-0">
                                ${st.score}%
                            </div>
                            <div class="min-w-0">
                                <p class="text-sm font-extrabold text-slate-900">${tone.title}</p>
                                <p class="text-xs font-semibold text-slate-600">Đúng ${st.correctCount}/${st.total} chỗ trống</p>
                            </div>
                        </div>
                    `;
                }

                bodyHtml = `
                    <div class="text-base sm:text-[17px] font-bold text-slate-800 leading-[2.25] break-words">
                        ${sentenceHtml}
                    </div>
                    ${player.drillPeek ? `
                        <div class="px-3 py-2 rounded-xl bg-amber-50 border border-amber-200/80 text-xs text-amber-900 flex items-start gap-2">
                            <i class="fa-regular fa-lightbulb text-amber-500 mt-0.5 shrink-0"></i>
                            <span><strong>Gợi ý nghĩa:</strong> ${esc(seg.vi)}</span>
                        </div>
                    ` : ''}
                    ${feedbackHtml}
                `;

                actionHtml = !st.checked ? `
                    <div class="flex items-center gap-2 pt-1">
                        <button type="button" onclick="window.VA_MINISTORY.checkCloze()"
                            class="flex-1 py-2.5 px-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-extrabold shadow-xs transition-all cursor-pointer">
                            Kiểm tra
                        </button>
                        <button type="button" onclick="window.VA_MINISTORY.toggleDrillPeek()"
                            class="w-10 h-10 rounded-xl border flex items-center justify-center transition-all cursor-pointer shrink-0 ${player.drillPeek ? 'bg-amber-100 text-amber-700 border-amber-300' : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200'}"
                            title="Xem gợi ý chữ cái đầu &amp; nghĩa tiếng Việt">
                            <i class="fa-regular ${player.drillPeek ? 'fa-eye-slash' : 'fa-eye'}"></i>
                        </button>
                        <button type="button" onclick="window.VA_MINISTORY.nextDrillSegment()"
                            class="px-3.5 h-10 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 text-xs sm:text-sm font-extrabold transition-all cursor-pointer whitespace-nowrap">
                            ${isLast ? 'Xong' : 'Tiếp →'}
                        </button>
                    </div>
                ` : `
                    <div class="flex items-center gap-2 pt-1">
                        <button type="button" onclick="window.VA_MINISTORY.nextDrillSegment()"
                            class="flex-1 py-2.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold shadow-xs transition-all cursor-pointer">
                            ${isLast ? 'Hoàn thành bài ✓' : 'Tiếp →'}
                        </button>
                        <button type="button" onclick="window.VA_MINISTORY.retryCloze()"
                            class="px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-extrabold transition-all cursor-pointer whitespace-nowrap">
                            <i class="fa-solid fa-rotate-left mr-1"></i>Thử lại
                        </button>
                    </div>
                `;
            } else {
                const st = player.dictationState[idx] || { text: '', checked: false };
                const expectedWords = splitDictationWords(seg.en);
                const typedWords = splitDictationWords(st.text || '');

                if (!st.checked) {
                    bodyHtml = `
                        <div class="relative">
                            <textarea id="va-ms-dict-input" rows="3" autocomplete="off" autocapitalize="none" spellcheck="false"
                                placeholder="Gõ những gì bạn nghe được..."
                                oninput="window.VA_MINISTORY.onDictationInput(this.value)"
                                onkeydown="window.VA_MINISTORY.handleDictationKeydown(event)"
                                class="w-full p-3.5 pr-16 rounded-2xl border-2 border-slate-200 focus:border-indigo-500 focus:ring-3 focus:ring-indigo-100 bg-slate-50/70 focus:bg-white text-sm sm:text-base font-bold text-slate-900 outline-none resize-none transition-all">${esc(st.text || '')}</textarea>
                            <span id="va-ms-dict-count" class="absolute right-3 bottom-3 px-2 py-0.5 rounded-md bg-white/90 border border-slate-200 text-[11px] font-mono font-extrabold text-slate-500">
                                ${typedWords.length}/${expectedWords.length}
                            </span>
                        </div>
                        ${player.drillPeek ? `
                            <div class="px-3 py-2 rounded-xl bg-amber-50 border border-amber-200/80 text-xs text-amber-900 space-y-1">
                                <p><i class="fa-regular fa-lightbulb text-amber-500 mr-1"></i><strong>Nghĩa:</strong> ${esc(seg.vi)}</p>
                                <p class="font-mono text-[11px] text-amber-800/90"><strong>Gợi ý chữ đầu:</strong> ${esc(expectedWords.map(w => w[0] + '…').join(' '))}</p>
                            </div>
                        ` : ''}
                    `;

                    actionHtml = `
                        <div class="flex items-center gap-2 pt-1">
                            <button type="button" onclick="window.VA_MINISTORY.checkDictation()"
                                class="flex-1 py-2.5 px-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-extrabold shadow-xs transition-all cursor-pointer">
                                Kiểm tra
                            </button>
                            <button type="button" onclick="window.VA_MINISTORY.toggleDrillPeek()"
                                class="w-10 h-10 rounded-xl border flex items-center justify-center transition-all cursor-pointer shrink-0 ${player.drillPeek ? 'bg-amber-100 text-amber-700 border-amber-300' : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200'}"
                                title="Xem gợi ý nghĩa tiếng Việt &amp; chữ cái đầu">
                                <i class="fa-regular ${player.drillPeek ? 'fa-eye-slash' : 'fa-eye'}"></i>
                            </button>
                            <button type="button" onclick="window.VA_MINISTORY.nextDrillSegment()"
                                class="px-3.5 h-10 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 text-xs sm:text-sm font-extrabold transition-all cursor-pointer whitespace-nowrap">
                                ${isLast ? 'Xong' : 'Tiếp →'}
                            </button>
                        </div>
                    `;
                } else {
                    const tone = scoreHeadline(st.score);
                    const chipsHtml = (st.diff || []).map(item => {
                        if (item.type === 'correct') {
                            return `<span class="px-2 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 text-sm font-extrabold">${esc(item.expected)}</span>`;
                        }
                        if (item.type === 'wrong') {
                            return `<span class="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg bg-rose-50 border border-rose-200 text-sm">
                                <span class="line-through text-rose-500 font-bold">${esc(item.typed)}</span>
                                <span class="font-extrabold text-slate-900">${esc(item.expected)}</span>
                            </span>`;
                        }
                        if (item.type === 'missing') {
                            return `<span class="px-2 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-300 text-sm font-extrabold">${esc(item.expected)}</span>`;
                        }
                        return `<span class="px-2 py-1 rounded-lg bg-rose-50 text-rose-500 border border-rose-200 text-sm font-bold line-through">${esc(item.typed)}</span>`;
                    }).join('');

                    bodyHtml = `
                        <div class="p-3.5 rounded-2xl border ${tone.box} space-y-3">
                            <div class="flex items-center gap-3">
                                <div class="w-12 h-12 rounded-full border-[3px] ${tone.ring} flex items-center justify-center font-extrabold text-xs shrink-0">
                                    ${st.score}%
                                </div>
                                <div class="min-w-0">
                                    <p class="text-sm font-extrabold text-slate-900">${tone.title}</p>
                                    <p class="text-xs font-semibold text-slate-600">Đúng ${st.correctCount}/${st.total} từ</p>
                                </div>
                            </div>
                            <div class="flex flex-wrap gap-1.5 leading-snug">
                                ${chipsHtml}
                            </div>
                            <div class="flex flex-wrap items-center gap-3 pt-1 text-[11px] font-bold text-slate-500 border-t border-slate-200/70">
                                <span class="inline-flex items-center gap-1.5">
                                    <span class="w-2.5 h-2.5 rounded-sm bg-rose-400"></span>Sai ${st.wrongCount}
                                </span>
                                <span class="inline-flex items-center gap-1.5">
                                    <span class="w-2.5 h-2.5 rounded-sm bg-amber-400"></span>Thiếu ${st.missingCount}
                                </span>
                                <span class="text-slate-600 font-medium">${esc(seg.vi)}</span>
                            </div>
                        </div>
                    `;

                    actionHtml = `
                        <div class="flex items-center gap-2 pt-1">
                            <button type="button" onclick="window.VA_MINISTORY.nextDrillSegment()"
                                class="flex-1 py-2.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold shadow-xs transition-all cursor-pointer">
                                ${isLast ? 'Hoàn thành bài ✓' : 'Tiếp →'}
                            </button>
                            <button type="button" onclick="window.VA_MINISTORY.retryDictation()"
                                class="px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-extrabold transition-all cursor-pointer whitespace-nowrap">
                                <i class="fa-solid fa-rotate-left mr-1"></i>Thử lại
                            </button>
                        </div>
                    `;
                }
            }

            const store = isCloze ? player.clozeState : player.dictationState;
            const rowsHtml = segs.map((s, sIdx) => {
                const isCurrent = sIdx === idx;
                const st = store[sIdx];
                const isDone = Boolean(st && st.checked);
                const timeLabel = Number(s.start) > 0 || sIdx === 0 ? fmtTime(s.start || 0) : `#${sIdx + 1}`;
                const badgeColor = isDone
                    ? (st.score >= 80 ? 'bg-emerald-100 text-emerald-700 border-emerald-200' : 'bg-amber-100 text-amber-800 border-amber-200')
                    : '';

                return `
                    <div onclick="window.VA_MINISTORY.selectDrillSegment(${sIdx})"
                        class="p-3 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 ${isCurrent ? 'ring-2 ring-indigo-400 bg-indigo-50/70 border-indigo-300' : 'bg-white hover:bg-slate-50 border-slate-200/80'}">
                        <span class="text-[11px] font-mono font-extrabold ${isCurrent ? 'text-indigo-700' : 'text-slate-400'} min-w-[38px] pt-0.5">
                            ${timeLabel}
                        </span>
                        <div class="min-w-0 flex-1 space-y-1.5">
                            ${isDone ? `
                                <p class="text-xs sm:text-sm font-bold text-slate-800 leading-snug">${esc(s.en)}</p>
                                <p class="text-[11px] text-slate-500">${esc(s.vi)}</p>
                            ` : `
                                <div class="h-2.5 rounded-full bg-slate-200/90 ${sIdx % 2 === 0 ? 'w-4/5' : 'w-11/12'}"></div>
                                <div class="h-2 rounded-full bg-slate-200/60 ${sIdx % 2 === 0 ? 'w-3/5' : 'w-2/3'}"></div>
                            `}
                        </div>
                        ${isDone ? `
                            <span class="px-2 py-0.5 rounded-full border text-[10px] font-extrabold shrink-0 ${badgeColor}">
                                ${st.score}%
                            </span>
                        ` : `
                            <span class="text-[10px] font-bold text-slate-400 shrink-0">#${sIdx + 1}</span>
                        `}
                    </div>
                `;
            }).join('');

            container.innerHTML = `
                <div class="p-4 sm:p-5 rounded-3xl bg-white border border-slate-200/90 shadow-xs space-y-4">
                    <div class="flex items-center justify-between gap-2">
                        <div class="flex items-center gap-2">
                            <button id="va-ms-drill-play-btn" type="button" onclick="window.VA_MINISTORY.toggleDrillPlay()"
                                class="w-10 h-10 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm flex items-center justify-center text-sm transition-all cursor-pointer">
                                ${player.isPlaying ? '<i class="fa-solid fa-pause"></i>' : '<i class="fa-solid fa-play ml-0.5"></i>'}
                            </button>
                            <button id="va-ms-drill-speed-btn" type="button" onclick="window.VA_MINISTORY.cycleSpeed()"></button>
                            <button type="button" onclick="window.VA_MINISTORY.toggleDrillLoop()"
                                class="w-9 h-9 rounded-xl border flex items-center justify-center text-xs transition-all cursor-pointer ${player.drillLoop ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xs' : 'bg-slate-100 hover:bg-indigo-50 text-slate-600 hover:text-indigo-700 border-slate-200'}"
                                title="${player.drillLoop ? 'Đang lặp lại câu này' : 'Lặp lại câu này'}">
                                <i class="fa-solid fa-repeat"></i>
                            </button>
                        </div>
                        <div class="flex items-center gap-1.5">
                            <button type="button" onclick="window.VA_MINISTORY.prevDrillSegment()" ${idx === 0 ? 'disabled' : ''}
                                class="w-8 h-8 rounded-lg border border-slate-200 bg-slate-50 hover:bg-indigo-50 text-slate-600 disabled:opacity-35 flex items-center justify-center text-xs cursor-pointer"
                                title="Câu trước">
                                <i class="fa-solid fa-chevron-left"></i>
                            </button>
                            <span class="text-xs font-mono font-extrabold text-slate-600 px-1.5">${idx + 1} / ${segs.length}</span>
                            <button type="button" onclick="window.VA_MINISTORY.nextDrillSegment()" ${isLast ? 'disabled' : ''}
                                class="w-8 h-8 rounded-lg border border-slate-200 bg-slate-50 hover:bg-indigo-50 text-slate-600 disabled:opacity-35 flex items-center justify-center text-xs cursor-pointer"
                                title="Câu tiếp">
                                <i class="fa-solid fa-chevron-right"></i>
                            </button>
                        </div>
                    </div>

                    <div class="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                        <div class="h-full bg-indigo-500 rounded-full transition-all duration-200" style="width: ${progressPct}%"></div>
                    </div>

                    ${bodyHtml}
                    ${actionHtml}
                </div>

                <div class="space-y-2">
                    <div class="flex items-center justify-between px-1">
                        <span class="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">Danh sách câu trong truyện</span>
                        <span class="text-[11px] font-semibold text-slate-400">Chạm câu bất kỳ để luyện</span>
                    </div>
                    ${rowsHtml}
                </div>
            `;

            ctx.renderSpeedButton();
            ctx.updatePlayButtonUI();
        }

        return {
            renderDrillWorkspace,
            toggleDrillPlay,
            toggleDrillLoop,
            toggleDrillPeek,
            selectDrillSegment,
            prevDrillSegment,
            nextDrillSegment,
            onClozeInput,
            handleClozeKeydown,
            checkCloze,
            retryCloze,
            onDictationInput,
            handleDictationKeydown,
            checkDictation,
            retryDictation
        };
    }

    global._VA_MS_DRILLS = { create: createDrillsModule };
})(window);