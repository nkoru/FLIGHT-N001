/* FLIGHT N°001 — PROJECT BOARDING CONTROL */
(() => {
    'use strict';
    function init() {
        const root = document.getElementById('boarding-gates');
        if (!root) return;
        const q = name => root.querySelector(`[data-bg-${name}]`);
        const all = name => [...root.querySelectorAll(`[data-bg-${name}]`)];
        const gates = all('gate'), projects = all('project');
        if (!gates.length) return;
        const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
        const ticket = q('ticket'), print = q('print'), scan = q('scan'), scene = q('scene'), cabin = q('cabin');
        const terminal = root.querySelector('.bg-terminal');
        const veil = document.createElement('div');
        veil.className = 'bg-transition-veil';
        veil.setAttribute('aria-hidden', 'true');
        veil.hidden = true;
        document.body.append(veil);
        let selected = 0, state = 'idle', generation = 0;
        const wait = ms => new Promise(resolve => setTimeout(resolve, motion.matches ? 0 : ms));
        const set = (name, value) => { q(name).textContent = value; };
        function select(index) {
            generation++;
            selected = index;
            state = 'idle';
            terminal.hidden = false;
            gates.forEach(gate => gate.disabled = false);
            scene.closest('.bg-reader').classList.remove('bg-reader-focus');
            const data = gates[index].dataset;
            const future = data.bgFlight === 'TBA';
            gates.forEach((gate, i) => gate.setAttribute('aria-pressed', String(i === index)));
            set('screen-name', data.bgName);
            set('screen-meta', `GATE ${data.bgCode} · ${data.bgStatus}`);
            set('door-number', data.bgCode);
            set('door-status', future ? 'NOT YET OPEN' : 'AWAITING PASS');
            set('reader-text', future ? 'TBS' : 'READY');
            set('message', future ? 'This project is still to be scheduled. Boarding is not available yet.' : 'Print your boarding pass, then scan it to enter the project cabin.');
            print.disabled = future;
            scan.disabled = false;
            scan.textContent = 'SCAN PASS & BOARD →';
            ticket.hidden = true;
            ticket.classList.remove('printing', 'scanning');
            q('empty').hidden = false;
            scene.classList.remove('is-open');
            cabin.hidden = true;
            projects.forEach(project => project.hidden = true);
        }
        gates.forEach((gate, i) => gate.addEventListener('click', () => select(i)));
        print.addEventListener('click', async () => {
            if (state !== 'idle' || print.disabled) return;
            const token = generation;
            state = 'printing';
            print.disabled = scan.disabled = true;
            const data = gates[selected].dataset;
            set('ticket-name', data.bgName);
            set('ticket-code', data.bgDestination);
            set('ticket-gate', data.bgCode);
            set('ticket-flight', data.bgFlight);
            set('message', 'Printing your project boarding pass…');
            q('empty').hidden = true;
            ticket.hidden = false;
            ticket.classList.remove('printing');
            void ticket.offsetWidth;
            ticket.classList.add('printing');
            await wait(850);
            if (token !== generation) return;
            state = 'printed';
            ticket.classList.remove('printing');
            scan.disabled = false;
            set('door-status', 'READY TO SCAN');
            set('message', 'Pass issued. Scan your barcode to open the boarding gate.');
            scan.focus({ preventScroll: true });
        });
        async function dissolve(swap) {
            if (motion.matches || !veil.animate) { swap(); return; }
            veil.hidden = false;
            try {
                await veil.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, fill: 'forwards', easing: 'ease-in' }).finished;
                swap();
                await new Promise(requestAnimationFrame);
                await veil.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 550, fill: 'forwards', easing: 'ease-out' }).finished;
            } finally { veil.hidden = true; veil.getAnimations().forEach(a => a.cancel()); }
        }
        scan.addEventListener('click', async () => {
            if (state !== 'printed') return;
            state = 'scanning';
            gates.forEach(gate => gate.disabled = true);
            scan.disabled = true;
            scan.textContent = 'SCANNING PASS…';
            ticket.classList.add('scanning');
            set('reader-text', 'SCAN');
            set('door-status', 'SCANNING');
            set('message', 'Reading your project boarding pass…');
            await wait(850);
            ticket.classList.remove('scanning');
            scan.textContent = 'VERIFYING PASS…';
            set('door-status', 'VERIFYING');
            await wait(400);
            scan.textContent = '✓ BOARDING APPROVED';
            set('reader-text', 'PASS');
            set('door-status', 'ACCESS GRANTED');
            set('message', 'Access granted. Please proceed through the gate.');
            scene.closest('.bg-reader').classList.add('bg-reader-focus');
            scene.scrollIntoView({ behavior: motion.matches ? 'instant' : 'smooth', block: 'center' });
            await wait(750);
            scene.classList.add('is-open');
            set('door-status', 'BOARDING OPEN');
            await wait(1100);
            await dissolve(() => {
                state = 'boarded';
                set('cabin-name', gates[selected].dataset.bgName);
                projects.forEach((project, i) => project.hidden = i !== selected);
                terminal.hidden = true;
                cabin.hidden = false;
                refreshers[selected]?.();
                cabin.scrollIntoView({ behavior: 'instant', block: 'start' });
                q('return').focus({ preventScroll: true });
            });
        });
        q('return').addEventListener('click', async () => {
            if (state !== 'boarded') return;
            state = 'returning';
            q('return').disabled = true;
            try {
                await dissolve(() => {
                    select(selected);
                    terminal.scrollIntoView({ behavior: 'instant', block: 'start' });
                    gates[selected].focus({ preventScroll: true });
                });
            } finally { q('return').disabled = false; }
        });
        const refreshers = projects.map(project => {
            const find = name => project.querySelector(`[data-bg-${name}]`);
            const imgs = [...project.querySelectorAll('[data-bg-photo]')];
            const brief = find('brief'), gallery = find('gallery'), outside = find('window');
            const cover = find('manual-toggle');
            const menu = [...project.querySelectorAll('[data-bg-menu]')];
            const views = [...project.querySelectorAll('[data-bg-view]')];
            let current = 0, shade = false;
            const failed = new Set();
            function showView(index) {
                menu.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
                views.forEach((panel, i) => panel.hidden = i !== index);
            }
            menu.forEach((button, i) => button.addEventListener('click', () => showView(i)));
            find('go-gallery').addEventListener('click', () => { showView(1); menu[1].focus({ preventScroll: true }); });
            function paint() {
                const available = imgs.filter(img => !failed.has(img));
                current = Math.max(0, Math.min(current, available.length - 1));
                const active = available[current];
                const ready = !!active && active.complete && active.naturalWidth > 0;
                imgs.forEach(img => img.hidden = img !== active || !ready);
                find('placeholder').hidden = ready;
                find('photo-count').textContent = available.length ? `${String(current + 1).padStart(2, '0')} / ${String(available.length).padStart(2, '0')}` : 'NO IMAGES';
                find('prev').disabled = find('next').disabled = available.length < 2;
                find('expand').disabled = !ready;
            }
            imgs.forEach(img => {
                img.addEventListener('error', () => { failed.add(img); paint(); });
                img.addEventListener('load', () => { failed.delete(img); paint(); });
                if (img.complete && !img.naturalWidth) failed.add(img);
            });
            function move(delta) { const n = imgs.filter(img => !failed.has(img)).length; if (n < 2) return; current = (current + delta + n) % n; paint(); }
            find('prev').addEventListener('click', () => move(-1));
            find('next').addEventListener('click', () => move(1));
            find('expand').addEventListener('click', () => {
                const active = imgs.filter(img => !failed.has(img))[current];
                if (!active || !active.naturalWidth) return;
                const enlarged = find('enlarged'); enlarged.src = active.src; enlarged.alt = active.alt; gallery.showModal();
            });
            find('gallery-close').addEventListener('click', () => gallery.close());
            function openBrief() { cover.setAttribute('aria-expanded', 'true'); brief.showModal(); }
            cover.addEventListener('click', openBrief);
            find('manual-close').addEventListener('click', () => brief.close());
            brief.addEventListener('close', () => cover.setAttribute('aria-expanded', 'false'));
            const tabs = [...project.querySelectorAll('[data-bg-tab]')], panels = [...project.querySelectorAll('[data-bg-panel]')];
            function showBrief(i) { tabs.forEach((tab, j) => tab.setAttribute('aria-pressed', String(i === j))); panels.forEach((panel, j) => panel.hidden = i !== j); }
            tabs.forEach((tab, i) => tab.addEventListener('click', () => showBrief(i)));
            const photo = find('outside-photo');
            function paintOutside() { const ready = photo.complete && photo.naturalWidth > 0; photo.hidden = !ready; find('sky-fallback').hidden = ready; }
            photo.addEventListener('load', paintOutside); photo.addEventListener('error', paintOutside); paintOutside();
            function setShade(value) { shade = value; find('shutter').classList.toggle('closed', shade); find('shade').setAttribute('aria-pressed', String(shade)); find('shade').textContent = shade ? 'RAISE SHADE ↑' : 'LOWER SHADE ↓'; }
            find('outside').addEventListener('click', () => { paintOutside(); outside.showModal(); });
            find('shade').addEventListener('click', () => setShade(!shade));
            find('window-close').addEventListener('click', () => outside.close());
            find('window-back').addEventListener('click', () => outside.close());
            [brief, gallery, outside].forEach(dialog => dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } }));
            paint();
            return () => { current = 0; showView(0); showBrief(0); setShade(false); paint(); };
        });
        select(0);
        console.log('[FLIGHT N001] Boarding gates ready.');
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
    else init();
})();
