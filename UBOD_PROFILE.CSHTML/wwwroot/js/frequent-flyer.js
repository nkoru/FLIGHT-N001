/* FLIGHT N°001 — optional Explorer Challenge. Independent of audio. */
(() => {
    'use strict';
    function init() {
        if (document.getElementById('ff-dialog') || !document.getElementById('arrival-hall')) return;
        const $ = (s, root = document) => root.querySelector(s);
        const $$ = (s, root = document) => [...root.querySelectorAll(s)];
        const key = 'flightN001.explorer.v1';
        const missions = [
            ['welcome-terminal', 'Check-in', 'Confirm your personal boarding pass.'],
            ['immigration', 'Immigration', 'Request clearance on the last passport spread.'],
            ['flight-history', 'Flight archive', 'Select each of the four flight records.'],
            ['baggage-claim', 'Baggage inspection', 'Open all four skill bags.'],
            ['boarding-gates', 'Project boarding', 'Print and scan a pass, then enter a project cabin.'],
            ['travel-stamps', 'Achievement desk', 'Collect both achievement stamps.'],
            ['observation-deck', 'Layover lounge', 'Discover all eight personal belongings.'],
            ['future-destinations', 'Flight planner', 'Explore all four future routes.'],
            ['arrival-hall', 'Arrival examination', 'Complete the final destination quiz.']
        ];
        const questions = [
            ['Which college does Nikol attend?', ['University of Cebu', 'Asian College of Technology', 'Cebu Normal University'], 1],
            ['Which project combines letters and quests?', ['Hangman Mini Game', 'ACT Lost & Found', 'POSTQUEST'], 2],
            ['When did the college journey begin?', ['2024', '2025', '2026'], 0],
            ['Which project is a word-guessing game?', ['Whisktails POS', 'Hangman Mini Game', 'FLIGHT N°001'], 1]
        ];
        let saved = {};
        try { saved = JSON.parse(sessionStorage.getItem(key) || '{}') || {}; } catch { /* browser storage optional */ }
        const done = new Set(Array.isArray(saved.done) ? saved.done.filter(n => Number.isInteger(n) && n >= 0 && n < 9) : []);
        const bags = new Set(Array.isArray(saved.bags) ? saved.bags : []);
        const history = new Set(Array.isArray(saved.history) ? saved.history : []);
        const lounge = new Set(Array.isArray(saved.lounge) ? saved.lounge : []);
        const routes = new Set(Array.isArray(saved.routes) ? saved.routes : []);
        const stamps = new Set(Array.isArray(saved.stamps) ? saved.stamps : []);
        if (![0, 1, 2, 3, 4, 5, 6, 7].every(i => done.has(i))) done.delete(8);
        const save = () => { try { sessionStorage.setItem(key, JSON.stringify({ done: [...done], bags: [...bags], history: [...history], lounge: [...lounge], routes: [...routes], stamps: [...stamps] })); } catch { } };
        const dialog = document.createElement('dialog');
        dialog.id = 'ff-dialog'; dialog.className = 'ff-dialog'; dialog.setAttribute('aria-labelledby', 'ff-title');
        dialog.innerHTML = `<header class="ff-head"><div><small>FLIGHT N°001 / EXPLORER PROGRAM</small><h2 id="ff-title">Your flight log.</h2></div><button type="button" data-ff-close aria-label="Close flight log">×</button></header>
        <p class="ff-intro">Nine missions. One destination. Collect clearance stamps by actually exploring the airport.</p>
        <div class="ff-progress"><span data-ff-count></span><progress max="9" value="0" aria-label="Challenge stamps"></progress></div>
        <div class="ff-grid">${missions.map((m, i) => `<button type="button" class="ff-mission" data-ff-mission="${i}"><span class="ff-number">0${i + 1} / CLEARANCE</span><span class="ff-seal" aria-hidden="true">PENDING</span><strong>${m[1]}</strong><span>${m[2]}</span><small data-ff-detail></small></button>`).join('')}</div>
        <section class="ff-quiz" data-ff-quiz hidden><h3>Arrival examination</h3><p>Answer all four questions to earn the final stamp. Retry as often as you like.</p><form data-ff-form>${questions.map((q, i) => `<fieldset><legend>${i + 1}. ${q[0]}</legend>${q[1].map((a, j) => `<label><input type="radio" name="ff-q${i}" value="${j}" required> ${a}</label>`).join('')}</fieldset>`).join('')}<button class="ff-primary" type="submit">CHECK ANSWERS ↗</button><p role="status" data-ff-result></p></form></section>
        <section class="ff-award" data-ff-award hidden><small>09 / 09 MISSIONS CLEARED</small><h3>Certified Frequent Flyer</h3><p>Your journey is complete. Claim your personal explorer certificate.</p><label for="ff-name">Name on certificate (optional)</label><input id="ff-name" maxlength="48" placeholder="Traveler" autocomplete="off"><button type="button" class="ff-primary" data-ff-download>DOWNLOAD CERTIFICATE ↓</button><p role="status" data-ff-download-status></p></section>
        <footer class="ff-footer"><span>Progress stays in this browser tab. No account or database.</span><button type="button" data-ff-reset>RESTART CHALLENGE</button></footer>`;
        document.body.append(dialog);
        const toast = document.createElement('div'); toast.className = 'ff-toast'; toast.setAttribute('role', 'status'); toast.hidden = true; document.body.append(toast);
        let toastTimer;
        const launchers = [];
        function launcher(parent, text, cls) {
            if (!parent) return;
            const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = text; b.setAttribute('aria-haspopup', 'dialog');
            b.addEventListener('click', () => { const panel = $('#fx-panel'); if (panel?.open) panel.close(); render(); if (!dialog.open) dialog.showModal(); });
            parent.append(b); launchers.push(b);
        }
        launcher($('#fx-panel .fx-block:last-child'), 'EXPLORER CHALLENGE', 'ff-launch');
        launcher($('#arrival-hall .ah-contact') || $('#arrival-hall'), 'OPEN EXPLORER FLIGHT LOG ↗', 'ff-launch ff-launch-arrival');
        const firstEight = () => missions.slice(0, 8).every((_, i) => done.has(i));
        const details = () => ({ 2: `${history.size}/4 records`, 3: `${bags.size}/4 bags`, 5: `${stamps.size}/2 stamps`, 6: `${lounge.size}/8 objects`, 7: `${routes.size}/4 routes` });
        function render() {
            $('[data-ff-count]', dialog).textContent = `${done.size} / 9 STAMPS`;
            $('progress', dialog).value = done.size;
            const counts = details();
            $$('[data-ff-mission]', dialog).forEach(b => { const i = Number(b.dataset.ffMission); const complete = done.has(i); b.classList.toggle('ff-complete', complete); $('.ff-seal', b).textContent = complete ? 'CLEARED' : 'PENDING'; $('[data-ff-detail]', b).textContent = complete ? 'STAMP EARNED' : i === 8 && !firstEight() ? 'UNLOCKS AFTER 8 MISSIONS' : counts[i] || 'GO TO CHECKPOINT ↗'; });
            $('[data-ff-quiz]', dialog).hidden = !firstEight() || done.has(8);
            $('[data-ff-award]', dialog).hidden = done.size !== 9;
            if (done.size === 9 && !$('#ff-name').value) $('#ff-name').value = ($('#passenger-name')?.value || '').trim().slice(0, 48);
            launchers.forEach(b => b.textContent = b.classList.contains('ff-launch-arrival') ? `EXPLORER FLIGHT LOG / ${done.size} OF 9 ↗` : `EXPLORER CHALLENGE / ${done.size}/9`);
        }
        function earn(i) {
            if (done.has(i)) return;
            done.add(i); save(); render();
            toast.textContent = `CLEARANCE 0${i + 1} / ${missions[i][1]} — stamp earned!`; toast.hidden = false;
            clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.hidden = true, 3200);
        }
        function remember(set, value, total, mission) {
            if (value === undefined || value === null || value === '') return;
            if (!set.has(value)) { set.add(value); save(); render(); }
            if (set.size >= total) earn(mission);
        }
        // Existing click handlers run first; pressed state confirms that selection succeeded.
        document.addEventListener('click', e => {
            if (!(e.target instanceof Element)) return;
            const b = e.target.closest('[data-fh-row],[data-bc-bag],[data-bc-select],[data-ll-object],[data-ll-index],[data-fd-select]');
            if (!b) return;
            if (b.getAttribute('aria-pressed') !== 'true') return;
            if (b.matches('[data-fh-row]')) remember(history, b.dataset.fhRow, 4, 2);
            else if (b.matches('[data-bc-bag],[data-bc-select]')) remember(bags, b.dataset.bcBag ?? b.dataset.bcSelect, 4, 3);
            else if (b.matches('[data-ll-object],[data-ll-index]')) remember(lounge, b.dataset.llObject ?? b.dataset.llIndex, 8, 6);
            else if (b.matches('[data-fd-select]')) remember(routes, b.dataset.fdSelect, 4, 7);
        });
        // Observe successful completion of existing asynchronous animations, not mere clicks.
        const watch = (target, callback, options) => { if (!target) return; new MutationObserver(callback).observe(target, options); };
        watch($('#traveler-name'), () => { if (($('#traveler-name').textContent || '').startsWith('aboard, ')) earn(0); }, { childList: true, characterData: true, subtree: true });
        watch($('#immigration'), () => { if ($('[data-pp-stamp]:not([hidden])', $('#immigration'))) earn(1); }, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
        const cabin = $('[data-bg-cabin]'); watch(cabin, () => { if (!cabin.hidden) earn(4); }, { attributes: true, attributeFilter: ['hidden'] });
        watch($('#travel-stamps'), () => { $$('[data-ts-slot].collected').forEach(b => remember(stamps, b.dataset.tsSlot, 2, 5)); }, { subtree: true, attributes: true, attributeFilter: ['class'] });
        $('[data-ff-close]', dialog).onclick = () => dialog.close();
        $$('[data-ff-mission]', dialog).forEach(b => b.onclick = () => { const i = Number(b.dataset.ffMission); if (i === 8 && firstEight() && !done.has(8)) { $('[data-ff-quiz]', dialog).scrollIntoView({ block: 'nearest' }); $('input', $('[data-ff-quiz]', dialog))?.focus({ preventScroll: true }); return; } dialog.close(); const target = document.getElementById(missions[i][0]); target?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' }); });
        $('[data-ff-form]', dialog).addEventListener('submit', e => { e.preventDefault(); if (!firstEight() || done.has(8)) return; const form = new FormData(e.currentTarget); const score = questions.filter((q, i) => form.get('ff-q' + i) === String(q[2])).length; $('[data-ff-result]', dialog).textContent = score === questions.length ? 'All correct!' : `${score} / ${questions.length} correct. Explore the checkpoints and try again.`; if (score === questions.length) { earn(8); $('#ff-name').focus(); } });
        $('[data-ff-reset]', dialog).onclick = () => { if (!confirm('Restart the challenge and reload the airport? Your current visit and mission progress will reset.')) return; try { sessionStorage.removeItem(key); } catch { } location.reload(); };
        $('[data-ff-download]', dialog).onclick = () => { if (done.size !== 9) return; const canvas = document.createElement('canvas'); canvas.width = 1400; canvas.height = 900; const ctx = canvas.getContext('2d'); if (!ctx) return; const name = $('#ff-name').value.trim() || 'Traveler'; ctx.fillStyle = '#f1eddf'; ctx.fillRect(0, 0, 1400, 900); ctx.strokeStyle = '#284637'; ctx.lineWidth = 14; ctx.strokeRect(30, 30, 1340, 840); ctx.strokeStyle = '#c5a132'; ctx.lineWidth = 3; ctx.strokeRect(48, 48, 1304, 804); ctx.textAlign = 'center'; ctx.fillStyle = '#284637'; ctx.font = '26px monospace'; ctx.fillText('FLIGHT N°001 / CEB → NKL', 700, 125); ctx.font = 'bold 66px Georgia'; ctx.fillText('Certified Frequent Flyer', 700, 235); ctx.font = '24px monospace'; ctx.fillText('THIS EXPLORER CERTIFICATE IS AWARDED TO', 700, 310); let size = 76; do { ctx.font = `bold ${size--}px Georgia`; } while (ctx.measureText(name).width > 1100 && size > 20); ctx.fillText(name, 700, 410, 1100); ctx.fillStyle = '#c5a132'; ctx.fillRect(350, 455, 700, 3); ctx.fillStyle = '#284637'; ctx.font = '28px Georgia'; ctx.fillText('For completing all nine missions and the arrival examination.', 700, 520); for (let i = 0; i < 9; i++) { const x = 195 + i * 126; ctx.strokeRect(x - 45, 585, 90, 85); ctx.font = 'bold 30px monospace'; ctx.fillText('0' + (i + 1), x, 620); ctx.font = '15px monospace'; ctx.fillText('CLEARED', x, 647); } ctx.font = '20px monospace'; ctx.fillText('DESTINATION: NIKOL / PERSONAL PORTFOLIO KEEPSAKE', 700, 760); ctx.fillText('NOT AN OFFICIAL TRAVEL DOCUMENT', 700, 805); canvas.toBlob(blob => { if (!blob) { $('[data-ff-download-status]', dialog).textContent = 'Unable to create certificate.'; return; } const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'FLIGHT-N001-Explorer-Certificate.png'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 3000); $('[data-ff-download-status]', dialog).textContent = 'Certificate prepared.'; }, 'image/png'); };
        render();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true }); else init();
})();
