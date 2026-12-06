/**
 * MODULE TIỆN ÍCH: NHẬN DIỆN BIẾN THỂ TỪ VỰNG 3 TẦNG (js/word_form_matcher.js)
 * - Tầng 1: Bảng ~130 động từ, danh từ, tính từ bất quy tắc cốt lõi (A1–B2).
 * - Tầng 2: Quy tắc chia chính tả tự động (-s/-es/-ed/-ing, -y -> -ies/-ied,
 *           bỏ -e + ing, -ie -> -ying, gấp đôi phụ âm cuối) + Phrasal Verb tách đại từ (turn it off).
 * - Tầng 3: Cửa dự phòng trường "forms": [...] khai báo trực tiếp trong dữ liệu bài học.
 */
(function (global) {
    // TẦNG 1: Bảng động từ & danh từ / tính từ bất quy tắc cốt lõi (A1–B2)
    const IRREGULAR_FORMS = {
        // Động từ bất quy tắc thông dụng
        be: ['am', 'is', 'are', 'was', 'were', 'been', 'being'],
        become: ['became', 'becoming'],
        begin: ['began', 'begun', 'beginning'],
        bet: ['betting'],
        bite: ['bit', 'bitten', 'biting'],
        blow: ['blew', 'blown'],
        break: ['broke', 'broken'],
        bring: ['brought'],
        build: ['built'],
        burn: ['burnt'],
        buy: ['bought'],
        catch: ['caught'],
        choose: ['chose', 'chosen', 'choosing'],
        come: ['came', 'coming'],
        cost: ['costing'],
        cut: ['cutting'],
        deal: ['dealt'],
        dig: ['dug', 'digging'],
        do: ['does', 'did', 'done', 'doing'],
        draw: ['drew', 'drawn'],
        dream: ['dreamt'],
        drink: ['drank', 'drunk'],
        drive: ['drove', 'driven', 'driving'],
        eat: ['ate', 'eaten'],
        fall: ['fell', 'fallen'],
        feed: ['fed'],
        feel: ['felt'],
        fight: ['fought'],
        find: ['found'],
        fly: ['flew', 'flown'],
        forbid: ['forbade', 'forbidden', 'forbidding'],
        forget: ['forgot', 'forgotten', 'forgetting'],
        forgive: ['forgave', 'forgiven', 'forgiving'],
        freeze: ['froze', 'frozen', 'freezing'],
        get: ['got', 'gotten', 'getting'],
        give: ['gave', 'given', 'giving'],
        go: ['goes', 'went', 'gone', 'going'],
        grow: ['grew', 'grown'],
        hang: ['hung'],
        have: ['has', 'had', 'having'],
        hear: ['heard'],
        hide: ['hid', 'hidden', 'hiding'],
        hit: ['hitting'],
        hold: ['held'],
        hurt: ['hurting'],
        keep: ['kept'],
        know: ['knew', 'known'],
        lay: ['laid'],
        lead: ['led'],
        learn: ['learnt'],
        leave: ['left', 'leaving'],
        lend: ['lent'],
        let: ['letting'],
        lie: ['lay', 'lain', 'lying'],
        light: ['lit'],
        lose: ['lost', 'losing'],
        make: ['made', 'making'],
        mean: ['meant'],
        meet: ['met'],
        mistake: ['mistook', 'mistaken', 'mistaking'],
        overcome: ['overcame', 'overcoming'],
        pay: ['paid'],
        put: ['putting'],
        quit: ['quitting'],
        read: ['reading'],
        ride: ['rode', 'ridden', 'riding'],
        ring: ['rang', 'rung'],
        rise: ['rose', 'risen', 'rising'],
        run: ['ran', 'running'],
        say: ['said'],
        see: ['saw', 'seen'],
        seek: ['sought'],
        sell: ['sold'],
        send: ['sent'],
        set: ['setting'],
        shake: ['shook', 'shaken', 'shaking'],
        shine: ['shone', 'shining'],
        shoot: ['shot'],
        show: ['shown'],
        shut: ['shutting'],
        sing: ['sang', 'sung'],
        sink: ['sank', 'sunk'],
        sit: ['sat', 'sitting'],
        sleep: ['slept'],
        slide: ['slid', 'sliding'],
        smell: ['smelt'],
        speak: ['spoke', 'spoken'],
        spend: ['spent'],
        spill: ['spilt'],
        split: ['splitting'],
        spread: ['spreading'],
        stand: ['stood'],
        steal: ['stole', 'stolen'],
        stick: ['stuck'],
        strike: ['struck', 'striking'],
        swear: ['swore', 'sworn'],
        sweep: ['swept'],
        swim: ['swam', 'swum', 'swimming'],
        swing: ['swung'],
        take: ['took', 'taken', 'taking'],
        teach: ['taught'],
        tear: ['tore', 'torn'],
        tell: ['told'],
        think: ['thought'],
        throw: ['threw', 'thrown'],
        understand: ['understood'],
        upset: ['upsetting'],
        wake: ['woke', 'woken', 'waking'],
        wear: ['wore', 'worn'],
        win: ['won', 'winning'],
        write: ['wrote', 'written', 'writing'],

        // Danh từ & tính từ bất quy tắc hay gặp trong giao tiếp
        child: ['children'],
        person: ['people'],
        man: ['men'],
        woman: ['women'],
        foot: ['feet'],
        tooth: ['teeth'],
        mouse: ['mice'],
        life: ['lives'],
        wife: ['wives'],
        knife: ['knives'],
        leaf: ['leaves'],
        shelf: ['shelves'],
        half: ['halves'],
        self: ['selves'],
        good: ['better', 'best'],
        bad: ['worse', 'worst'],
        far: ['farther', 'farthest', 'further', 'furthest'],
        little: ['less', 'least'],
        many: ['more', 'most'],
        much: ['more', 'most']
    };

    // Các động từ 2 âm tiết hay gấp đôi phụ âm cuối khi thêm -ed / -ing
    const DOUBLE_CONSONANT_2SYL = new Set([
        'admit', 'cancel', 'commit', 'control', 'equip', 'occur',
        'permit', 'prefer', 'refer', 'regret', 'submit', 'transfer', 'travel'
    ]);

    // Đại từ ngắn có thể chen giữa Phrasal Verb tách từ (vd: turned it off, woke him up)
    const SEPARABLE_PRONOUNS = 'it|them|me|him|her|us|you|this|that';

    const compiledListCache = new WeakMap();

    function escapeRegex(str) {
        return String(str || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    // TẦNG 2: Tự sinh đầy đủ biến thể chính tả cho 1 từ đơn
    function expandWordForms(rawWord) {
        const w = String(rawWord || '').trim().toLowerCase();
        if (!w) return [];

        const forms = new Set([w]);
        if (IRREGULAR_FORMS[w]) {
            IRREGULAR_FORMS[w].forEach(f => forms.add(f));
        }

        // Từ 1-2 ký tự (be, do, go...) chỉ lấy dạng gốc + bảng bất quy tắc để tránh khớp nhầm
        if (w.length <= 2 || !/^[a-z]+$/.test(w)) {
            return Array.from(forms);
        }

        // 1. Đuôi số nhiều / ngôi thứ 3 (-s / -es / -ies)
        forms.add(w + 's');
        if (/(s|x|z|ch|sh|o)$/.test(w)) {
            forms.add(w + 'es');
        }
        if (/[^aeiou]y$/.test(w)) {
            const stem = w.slice(0, -1);
            forms.add(stem + 'ies');
            forms.add(stem + 'ied');
            forms.add(stem + 'ier');
            forms.add(stem + 'iest');
        }

        // 2. Đuôi -ed / -d / -ing / so sánh -er / -est
        if (/ie$/.test(w) && w.length >= 3) {
            forms.add(w + 'd');
            forms.add(w.slice(0, -2) + 'ying');
        } else if (/e$/.test(w)) {
            forms.add(w + 'd');
            forms.add(w + 'r');
            forms.add(w + 'st');
            if (/(ee|ye|oe)$/.test(w)) {
                forms.add(w + 'ing');
            } else {
                forms.add(w.slice(0, -1) + 'ing');
            }
        } else {
            forms.add(w + 'ed');
            forms.add(w + 'ing');
            forms.add(w + 'er');
            forms.add(w + 'est');
        }

        // 3. Gấp đôi phụ âm cuối (stop -> stopped/stopping, plan -> planned, prefer -> preferred...)
        const isShortCvc = /^[^aeiou]+[aeiou][bcdfgklmnprtvz]$/.test(w);
        if (isShortCvc || DOUBLE_CONSONANT_2SYL.has(w)) {
            const last = w[w.length - 1];
            forms.add(w + last + 'ed');
            forms.add(w + last + 'ing');
            forms.add(w + last + 'er');
            forms.add(w + last + 'est');
        }

        return Array.from(forms);
    }

    // Biên dịch 1 mục targetWord (kết hợp Tầng 1 + Tầng 2 + Tầng 3 "forms") thành RegExp
    function buildEntryRegex(wordObj) {
        const term = String(typeof wordObj === 'string' ? wordObj : (wordObj?.term || '')).trim().toLowerCase();
        if (!term) return null;

        const parts = term.split(/\s+/).filter(Boolean);
        const patternParts = [];

        if (parts.length === 1) {
            const forms = expandWordForms(parts[0]).sort((a, b) => b.length - a.length);
            if (forms.length) {
                patternParts.push(`(?:${forms.map(escapeRegex).join('|')})`);
            }
        } else if (parts.length === 2) {
            const verbForms = expandWordForms(parts[0]).sort((a, b) => b.length - a.length);
            const particleEsc = escapeRegex(parts[1]);
            // Hỗ trợ cả dạng liền (turned off) lẫn dạng tách đại từ (turned it off, woke him up)
            patternParts.push(
                `(?:${verbForms.map(escapeRegex).join('|')})(?:\\s+(?:${SEPARABLE_PRONOUNS}))?\\s+${particleEsc}`
            );
        } else {
            const verbForms = expandWordForms(parts[0]).sort((a, b) => b.length - a.length);
            const restEsc = parts.slice(1).map(escapeRegex).join('\\s+');
            patternParts.push(`(?:${verbForms.map(escapeRegex).join('|')})\\s+${restEsc}`);
        }

        // TẦNG 3: Cửa dự phòng "forms": ["..."] khai báo thủ công trong data
        const customForms = Array.isArray(wordObj?.forms)
            ? wordObj.forms.map(f => String(f || '').trim()).filter(Boolean)
            : [];
        if (customForms.length > 0) {
            customForms
                .sort((a, b) => b.length - a.length)
                .forEach(cf => {
                    patternParts.push(escapeRegex(cf).replace(/\s+/g, '\\s+'));
                });
        }

        if (!patternParts.length) return null;
        return new RegExp(`\\b(?:${patternParts.join('|')})\\b`, 'gi');
    }

    function getCompiledEntries(targetWords) {
        if (!Array.isArray(targetWords) || targetWords.length === 0) return [];
        if (compiledListCache.has(targetWords)) {
            return compiledListCache.get(targetWords);
        }

        // Ưu tiên cụm nhiều từ (Phrasal Verb) và từ dài hơn trước để không bị khớp đè
        const sorted = [...targetWords]
            .filter(w => w && w.term)
            .sort((a, b) => {
                const wcA = String(a.term).trim().split(/\s+/).length;
                const wcB = String(b.term).trim().split(/\s+/).length;
                if (wcB !== wcA) return wcB - wcA;
                return String(b.term).length - String(a.term).length;
            });

        const compiled = sorted
            .map(wordObj => ({ wordObj, regex: buildEntryRegex(wordObj) }))
            .filter(item => item.regex !== null);

        compiledListCache.set(targetWords, compiled);
        return compiled;
    }

    // Tìm toàn bộ các đoạn khớp không trùng lắp trong câu, trả về [{ start, end, text, wordObj }]
    function findTargetMatches(sentence, targetWords) {
        if (!sentence || !Array.isArray(targetWords) || targetWords.length === 0) return [];

        const compiled = getCompiledEntries(targetWords);
        const accepted = [];

        for (let i = 0; i < compiled.length; i++) {
            const { wordObj, regex } = compiled[i];
            regex.lastIndex = 0;
            let m;
            while ((m = regex.exec(sentence)) !== null) {
                if (!m[0]) {
                    regex.lastIndex++;
                    continue;
                }
                const start = m.index;
                const end = start + m[0].length;
                const overlaps = accepted.some(a => start < a.end && end > a.start);
                if (!overlaps) {
                    accepted.push({ start, end, text: m[0], wordObj });
                }
            }
        }

        accepted.sort((a, b) => a.start - b.start);
        return accepted;
    }

    // Tiện ích dùng chung cho Tìm kiếm / Sổ tay / Chấm điểm sau này
    function matchesTerm(text, wordObjOrTerm) {
        if (!text || !wordObjOrTerm) return false;
        const re = buildEntryRegex(wordObjOrTerm);
        if (!re) return false;
        return re.test(String(text));
    }

    global.VA_WORD_MATCHER = {
        IRREGULAR_FORMS,
        expandWordForms,
        buildEntryRegex,
        findTargetMatches,
        matchesTerm
    };
})(window);