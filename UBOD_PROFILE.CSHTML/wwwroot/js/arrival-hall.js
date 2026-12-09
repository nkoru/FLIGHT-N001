/* FLIGHT N°001 / Arrival Hall */
(() => {
    "use strict";
    function init() {
        const root = document.getElementById("arrival-hall");
        if (!root) return;
        const rows = [...root.querySelectorAll("[data-ah-target]")];
        const seen = new Set();
        const count = root.querySelector("[data-ah-count]");
        const meter = root.querySelector("[data-ah-meter]");
        const motion = matchMedia("(prefers-reduced-motion: reduce)");
        const landing = root.querySelector("[data-ah-landing]");
        const plane = root.querySelector("[data-ah-plane]");
        const shadow = root.querySelector("[data-ah-shadow]");
        const path = root.querySelector("[data-ah-path]");
        const status = root.querySelector("[data-ah-status]");
        const replay = root.querySelector("[data-ah-replay]");
        let frame = 0, landed = false;

        function updateLog() {
            rows.forEach(row => {
                const id = row.dataset.ahTarget;
                const available = !!document.getElementById(id);
                row.classList.toggle("is-seen", seen.has(id));
                row.querySelector("[data-ah-seen]").textContent = !available ? "UNAVAILABLE" : seen.has(id) ? "✓ SEEN" : "NOT SEEN";
                if (!available) row.setAttribute("aria-disabled", "true");
            });
            count.textContent = `${seen.size} / ${rows.length}`;
            meter.style.width = `${rows.length ? seen.size / rows.length * 100 : 0}%`;
            meter.parentElement.setAttribute("aria-valuenow", String(seen.size));
        }
        function observeVisible() {
            // A checkpoint counts when a meaningful portion of it is on screen.
            // This also works for sections taller than the viewport.
            rows.forEach(row => {
                const id = row.dataset.ahTarget;
                const el = document.getElementById(id);
                if (!el || seen.has(id)) return;
                const r = el.getBoundingClientRect();
                const visible = Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0));
                if (visible >= Math.min(r.height * .35, innerHeight * .35) && visible > 0 && r.width > 0) seen.add(id);
            });
            updateLog();
        }
        let pending = false;
        function scheduleCheck() {
            if (pending) return;
            pending = true;
            requestAnimationFrame(() => { pending = false; observeVisible(); });
        }
        addEventListener("scroll", scheduleCheck, { passive: true });
        addEventListener("resize", scheduleCheck);
        rows.forEach(row => row.addEventListener("click", event => {
            const target = document.getElementById(row.dataset.ahTarget);
            if (!target) event.preventDefault();
        }));
        function setPlane(progress) {
            const len = path.getTotalLength();
            const t = Math.max(0, Math.min(1, progress));
            const p = path.getPointAtLength(t * len);
            const a = path.getPointAtLength(Math.max(0, t * len - 2));
            const b = path.getPointAtLength(Math.min(len, t * len + 2));
            const angle = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
            plane.setAttribute("transform", `translate(${p.x} ${p.y}) rotate(${angle})`);
            if (shadow) {
                shadow.setAttribute("cx", p.x);
                shadow.setAttribute("opacity", Math.max(0, Math.min(.34, (p.y - 170) / 60 * .34)));
            }
        }
        function finish() {
            cancelAnimationFrame(frame);
            setPlane(1);
            status.textContent = "● ARRIVED";
            status.classList.add("is-arrived");
            landed = true;
            replay.disabled = false;
        }
        function play() {
            cancelAnimationFrame(frame);
            landed = true;
            if (motion.matches) { finish(); return; }
            replay.disabled = true;
            status.classList.remove("is-arrived");
            status.textContent = "● FINAL APPROACH";
            setPlane(0);
            let start;
            const duration = 3400;
            function tick(now) {
                start ??= now;
                const t = Math.min((now - start) / duration, 1);
                // Decelerate during the rollout, keeping the path continuous.
                const progress = 1 - Math.pow(1 - t, 1.45);
                setPlane(progress);
                if (t >= 1) finish();
                else {
                    if (progress > .78 && status.textContent !== "● TOUCHDOWN") status.textContent = "● TOUCHDOWN";
                    frame = requestAnimationFrame(tick);
                }
            }
            frame = requestAnimationFrame(tick);
        }
        if (plane && path && replay && status) {
            replay.addEventListener("click", play);
            motion.addEventListener("change", () => { if (motion.matches) finish(); });
            setPlane(0);
            if (motion.matches) finish();
            else if ("IntersectionObserver" in window) {
                const io = new IntersectionObserver(entries => {
                    if (entries.some(e => e.isIntersecting)) {
                        io.disconnect();
                        if (!landed) play();
                    }
                }, { threshold: .25 });
                io.observe(landing);
            } else play();
        }
        root.querySelector("[data-ah-top]")?.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: motion.matches ? "instant" : "smooth" });
        });
        observeVisible();
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
    else init();
})();
