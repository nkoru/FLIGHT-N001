/* FLIGHT N°001 — physical stamping interaction */
(() => {
    'use strict';
    function init() {
        const root = document.getElementById('travel-stamps');
        if (!root || root.dataset.tsReady) return;
        root.dataset.tsReady = 'true';
        const get = s => root.querySelector(s);
        const all = s => [...root.querySelectorAll(s)];
        const desk = get('[data-ts-desk]');
        const stamps = all('[data-ts-stamp]');
        const slots = all('[data-ts-slot]');
        const labels = all('[data-ts-tool-label]');
        const details = all('[data-ts-detail]');
        const status = get('[data-ts-status]');
        const count = get('[data-ts-count]');
        const reset = get('[data-ts-reset]');
        const sound = get('[data-ts-sound]');
        const pad = get('[data-ts-pad]');
        const dialog = get('[data-ts-dialog]');
        const close = get('[data-ts-close]');
        const motion = matchMedia('(prefers-reduced-motion: reduce)');
        const collected = new Set();
        let busy = false, soundOn = false, audio = null, lastTrigger = null;
        function update() {
            slots.forEach((slot, i) => {
                const done = collected.has(i);
                slot.classList.toggle('collected', done);
                slot.disabled = busy;
                slot.setAttribute('aria-label', `${done ? 'View' : 'Collect'} ${details[i].querySelector('h3').textContent} ${details[i].querySelector('.ts-detail-year').textContent}`);
                stamps[i].disabled = busy;
                labels[i].textContent = done ? '✓ VIEW RECORD' : 'CLICK TO COLLECT';
            });
            reset.disabled = busy || !collected.size;
            count.textContent = `${collected.size} / ${slots.length} COLLECTED`;
        }
        function view(i, trigger) {
            lastTrigger = trigger;
            details.forEach((detail, j) => detail.hidden = i !== j);
            if (!dialog.open) dialog.showModal();
            close.focus();
        }
        close.addEventListener('click', () => dialog.close());
        dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
        dialog.addEventListener('close', () => lastTrigger?.focus({ preventScroll: true }));
        all('.ts-certificate img').forEach(img => {
            const fallback = () => img.hidden = true;
            img.addEventListener('error', fallback, { once: true });
            if (img.complete && !img.naturalWidth) fallback();
        });
        sound.addEventListener('click', async () => {
            if (soundOn) soundOn = false;
            else {
                try {
                    const Audio = window.AudioContext || window.webkitAudioContext;
                    if (!Audio) return;
                    audio ??= new Audio();
                    await audio.resume();
                    soundOn = true;
                } catch { soundOn = false; }
            }
            sound.textContent = soundOn ? 'SOUND ON' : 'SOUND OFF';
            sound.setAttribute('aria-pressed', String(soundOn));
        });
        function thump() {
            if (!soundOn || !audio || audio.state !== 'running') return;
            try {
                const osc = audio.createOscillator(), gain = audio.createGain();
                const t = audio.currentTime;
                osc.type = 'triangle'; osc.frequency.setValueAtTime(115, t);
                osc.frequency.exponentialRampToValueAtTime(42, t + .1);
                gain.gain.setValueAtTime(.14, t); gain.gain.exponentialRampToValueAtTime(.001, t + .13);
                osc.connect(gain); gain.connect(audio.destination); osc.start(t); osc.stop(t + .14);
                osc.onended = () => { osc.disconnect(); gain.disconnect(); };
            } catch { /* sound is optional */ }
        }
        function mark(i) {
            collected.add(i); update(); thump();
        }
        async function move(el, from, to, duration) {
            try {
                const a = el.animate([{ transform: from }, { transform: to }], { duration, easing: 'cubic-bezier(.25,.7,.25,1)', fill: 'forwards' });
                await a.finished;
                el.style.transform = to;
                a.cancel();
            } catch { el.style.transform = to; }
        }
        const center = el => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
        async function collect(i, trigger) {
            if (busy || !stamps[i] || !slots[i]) return;
            if (collected.has(i)) { view(i, trigger); return; }
            busy = true;
            desk.classList.add('is-stamping'); update();
            const source = stamps[i], target = slots[i];
            const ink = getComputedStyle(source).getPropertyValue('--ts-ink').trim();
            pad.style.setProperty('--ts-pad-ink', ink);
            let ghost;
            try {
                const a = source.getBoundingClientRect(), b = target.getBoundingClientRect();
                // On small screens the tools and journal can be far apart. Avoid flying offscreen.
                const visible = r => r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth;
                if (motion.matches || !source.animate || !visible(a) || !visible(b)) {
                    mark(i);
                    if (!motion.matches && !visible(b)) target.scrollIntoView({ block: 'center', behavior: 'smooth' });
                } else {
                    const origin = center(source), inkPoint = center(pad.querySelector('.ts-pad-bed')), destination = center(target);
                    ghost = source.cloneNode(true);
                    ghost.removeAttribute('data-ts-stamp'); ghost.removeAttribute('aria-label');
                    ghost.disabled = false; ghost.inert = true; ghost.setAttribute('aria-hidden', 'true');
                    ghost.classList.add('ts-flying-stamp');
                    Object.assign(ghost.style, { left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px`, '--ts-ink': ink });
                    ghost.style.setProperty('--ts-ink', ink);
                    document.body.append(ghost); source.style.visibility = 'hidden';
                    const pos = (p, y = 0, s = 1, r = 0) => `translate(${p.x - origin.x}px,${p.y - origin.y + y}px) rotate(${r}deg) scale(${s})`;
                    const home = pos(origin), lift = pos(origin, -18, 1.05, -6), padUp = pos(inkPoint, -a.height / 2 - 8, 1.02, -4), padDown = pos(inkPoint, -a.height / 2 + 3, .94), above = pos(destination, -a.height / 2 - 18, 1.08, -5), impact = pos(destination, -a.height / 2 + 5, .96);
                    status.textContent = '01 / PICKING UP STAMP'; await move(ghost, home, lift, 180);
                    status.textContent = '02 / APPLYING INK'; await move(ghost, lift, padUp, 330); await move(ghost, padUp, padDown, 130); await move(ghost, padDown, padUp, 130);
                    status.textContent = '03 / LEAVING AN IMPRESSION'; await move(ghost, padUp, above, 440); await move(ghost, above, impact, 140);
                    mark(i); await move(ghost, impact, above, 180); await move(ghost, above, home, 420);
                }
            } catch (error) {
                console.warn('[FLIGHT N001] Stamp animation fallback', error);
                if (!collected.has(i)) mark(i);
            } finally {
                ghost?.remove(); source.style.visibility = ''; busy = false; desk.classList.remove('is-stamping'); update();
                status.textContent = collected.size === slots.length ? 'All milestones collected. Select an impression to read its story.' : 'Impression collected. Choose another stamp or open its record.';
                if (trigger === source && target.getBoundingClientRect().top >= 0 && target.getBoundingClientRect().bottom <= innerHeight) target.focus({ preventScroll: true });
            }
        }
        stamps.forEach((stamp, i) => stamp.addEventListener('click', () => collect(i, stamp)));
        slots.forEach((slot, i) => slot.addEventListener('click', () => collect(i, slot)));
        reset.addEventListener('click', () => {
            if (busy) return; collected.clear(); update(); status.textContent = 'Journal reset. Choose a wooden stamp to begin.'; stamps[0]?.focus({ preventScroll: true });
        });
        update();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true }); else init();
})();
