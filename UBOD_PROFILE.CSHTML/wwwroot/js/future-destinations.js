/* FLIGHT N°001 — interactive personal flight planner */
(() => {
    'use strict';
    function initialize() {
        const root = document.getElementById('future-destinations');
        if (!root || root.dataset.fdReady) return;
        root.dataset.fdReady = 'true';
        const get = selector => root.querySelector(selector);
        const all = selector => Array.from(root.querySelectorAll(selector));
        const open = get('[data-fd-open]');
        const fold = get('[data-fd-fold]');
        const paper = get('[data-fd-paper]');
        const empty = get('[data-fd-empty]');
        const plane = get('[data-fd-plane]');
        const status = get('[data-fd-status]');
        const count = get('[data-fd-count]');
        const buttons = all('[data-fd-select]');
        const paths = all('[data-fd-path]');
        const plans = all('[data-fd-plan]');
        const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
        const visited = new Set();
        let frame = 0;
        let selected = null;

        function unfold() {
            open.hidden = true;
            open.setAttribute('aria-expanded', 'true');
            paper.hidden = false;
        }
        open.addEventListener('click', () => {
            unfold();
            fold.focus({ preventScroll: true });
        });
        fold.addEventListener('click', () => {
            cancelAnimationFrame(frame);
            paper.hidden = true;
            open.hidden = false;
            open.setAttribute('aria-expanded', 'false');
            open.focus({ preventScroll: true });
        });
        function fly(path) {
            cancelAnimationFrame(frame);
            const length = path.getTotalLength();
            function place(progress) {
                const at = length * progress;
                const pos = path.getPointAtLength(at);
                const before = path.getPointAtLength(Math.max(0, at - 1));
                const after = path.getPointAtLength(Math.min(length, at + 1));
                const angle = Math.atan2(after.y - before.y, after.x - before.x) * 180 / Math.PI;
                plane.setAttribute('transform', `translate(${pos.x} ${pos.y}) rotate(${angle})`);
            }
            if (motion.matches) { place(1); return; }
            let start;
            function tick(time) {
                start ??= time;
                const progress = Math.min(1, (time - start) / 1300);
                const eased = progress * progress * (3 - 2 * progress);
                place(eased);
                if (progress < 1) frame = requestAnimationFrame(tick);
            }
            place(0);
            frame = requestAnimationFrame(tick);
        }
        function select(code) {
            const path = paths.find(item => item.dataset.fdPath === code);
            const plan = plans.find(item => item.dataset.fdPlan === code);
            if (!path || !plan) return;
            unfold();
            selected = code;
            visited.add(code);
            empty.hidden = true;
            plans.forEach(item => item.hidden = item !== plan);
            buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.fdSelect === code)));
            paths.forEach(item => item.classList.toggle('is-active', item === path));
            count.textContent = String(visited.size).padStart(2, '0');
            status.textContent = `● ROUTE ${code} / FLIGHT PLAN READY`;
            fly(path);
        }
        buttons.forEach(button => button.addEventListener('click', () => select(button.dataset.fdSelect)));
        root.addEventListener('keydown', event => {
            if (event.key === 'Escape' && !paper.hidden) fold.click();
        });
        // Finish an active route if the visitor enables reduced motion.
        motion.addEventListener?.('change', () => {
            if (motion.matches && selected && !paper.hidden) {
                const path = paths.find(item => item.dataset.fdPath === selected);
                if (path) fly(path);
            }
        });
        console.log('[FLIGHT N001] Flight planning desk ready.');
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initialize, { once: true });
    else initialize();
})();
