/* FLIGHT N°001 / airport directory and scroll position */
(() => {
    'use strict';
    function init() {
        const root = document.getElementById('airport-wayfinding');
        if (!root || root.dataset.awReady) return;
        const get = selector => root.querySelector(selector);
        const dialog = get('#aw-directory');
        const open = get('[data-aw-open]');
        const close = get('[data-aw-close]');
        const current = get('[data-aw-current]');
        const number = get('[data-aw-number]');
        const prev = get('[data-aw-prev]');
        const next = get('[data-aw-next]');
        if (!dialog || !open || !close || !current || !number || !prev || !next || !dialog.showModal) return;
        const rows = [...root.querySelectorAll('[data-aw-target]')].map(link => ({
            link,
            id: link.dataset.awTarget,
            name: link.querySelector('.aw-gate-name').textContent.trim(),
            number: link.querySelector('.aw-gate-number').textContent.trim(),
            target: document.getElementById(link.dataset.awTarget),
            status: link.querySelector('[data-aw-status]')
        }));
        const available = rows.filter(row => row.target);
        if (!available.length) return;
        const segments = [...root.querySelectorAll('[data-aw-segment]')];
        const motion = matchMedia('(prefers-reduced-motion: reduce)');
        let index = -1, pending = false;
        rows.filter(row => !row.target).forEach(row => {
            row.link.removeAttribute('href');
            row.link.setAttribute('aria-disabled', 'true');
            row.status.textContent = 'UNAVAILABLE';
        });
        function setLink(link, row, label) {
            if (row) {
                link.href = '#' + row.id;
                link.removeAttribute('aria-disabled');
                link.setAttribute('aria-label', label + ': ' + row.name);
            } else {
                link.removeAttribute('href');
                link.setAttribute('aria-disabled', 'true');
                link.setAttribute('aria-label', label + ' checkpoint unavailable');
            }
        }
        function update(value) {
            if (value === index) return;
            index = value;
            const active = available[index];
            current.textContent = active.name;
            number.textContent = `${active.number} / ${String(rows.length).padStart(2, '0')}`;
            rows.forEach(row => {
                if (!row.target) return;
                if (row === active) row.link.setAttribute('aria-current', 'location');
                else row.link.removeAttribute('aria-current');
                row.status.textContent = row === active ? 'YOU ARE HERE' : '';
            });
            segments.forEach(segment => segment.classList.toggle('is-current', segment.dataset.awSegment === active.id));
            setLink(prev, available[index - 1], 'Previous');
            setLink(next, available[index + 1], 'Next');
        }
        function checkPosition() {
            pending = false;
            const line = innerHeight * .30;
            let candidate = 0;
            for (let i = 0; i < available.length; i++) {
                if (available[i].target.getBoundingClientRect().top <= line) candidate = i;
            }
            // A short final section may never reach the tracking line.
            if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4 && scrollY > 0) candidate = available.length - 1;
            update(candidate);
        }
        function schedule() {
            if (!pending) { pending = true; requestAnimationFrame(checkPosition); }
        }
        function navigate(event) {
            const link = event.currentTarget;
            if (!link.hasAttribute('href')) { event.preventDefault(); return; }
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button > 0) return;
            const row = available.find(item => '#' + item.id === link.getAttribute('href'));
            if (!row) return;
            event.preventDefault();
            if (dialog.open) dialog.close();
            if (location.hash !== '#' + row.id) {
                try { history.pushState(null, '', '#' + row.id); } catch { /* Navigation still works in restricted previews. */ }
            }
            // Move focus with the visitor, without letting focus create a second scroll.
            if (!row.target.hasAttribute('tabindex')) row.target.setAttribute('tabindex', '-1');
            row.target.focus({ preventScroll: true });
            row.target.scrollIntoView({ behavior: motion.matches ? 'instant' : 'smooth', block: 'start' });
            schedule();
        }
        open.addEventListener('click', () => dialog.showModal());
        close.addEventListener('click', () => dialog.close());
        dialog.addEventListener('click', event => {
            if (event.target !== dialog) return;
            const r = dialog.getBoundingClientRect();
            if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
        });
        rows.forEach(row => row.link.addEventListener('click', navigate));
        prev.addEventListener('click', navigate);
        next.addEventListener('click', navigate);
        addEventListener('scroll', schedule, { passive: true });
        addEventListener('resize', schedule, { passive: true });
        addEventListener('pageshow', schedule);
        root.dataset.awReady = 'true';
        root.hidden = false;
        checkPosition();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
    else init();
})();
