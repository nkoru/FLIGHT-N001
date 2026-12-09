/* FLIGHT N°001 — Layover Lounge interactions */
(() => {
    "use strict";
    function init() {
        const root = document.querySelector("#observation-deck.ll-section");
        if (!root) return;
        const objects = [...root.querySelectorAll("[data-ll-object]")];
        const index = [...root.querySelectorAll("[data-ll-index]")];
        const stories = [...root.querySelectorAll("[data-ll-story]")];
        const welcome = root.querySelector("[data-ll-welcome]");
        const count = root.querySelector("[data-ll-count]");
        const journal = root.querySelector("[data-ll-journal]");
        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        const visited = new Set();
        let selected = null;
        let opener = null;
        const format = n => String(n).padStart(2, "0");
        function select(key, trigger) {
            const story = stories.find(s => s.dataset.llStory === key);
            if (!story) return;
            selected = key;
            opener = trigger;
            visited.add(key);
            objects.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.llObject === key)));
            index.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.llIndex === key)));
            stories.forEach(s => s.hidden = s !== story);
            welcome.hidden = true;
            count.textContent = `${format(visited.size)} / ${format(stories.length)}`;
            // Reveal the selected story without jumping away from the lounge unnecessarily.
            const rect = journal.getBoundingClientRect();
            if (rect.bottom > window.innerHeight || rect.top < 0) {
                journal.scrollIntoView({ behavior: motion.matches ? "instant" : "smooth", block: "nearest" });
            }
            story.querySelector("h3")?.focus({ preventScroll: true });
        }
        function close() {
            if (!selected) return;
            selected = null;
            stories.forEach(s => s.hidden = true);
            [...objects, ...index].forEach(b => b.setAttribute("aria-pressed", "false"));
            welcome.hidden = false;
            opener?.focus({ preventScroll: false });
        }
        objects.forEach(b => b.addEventListener("click", () => select(b.dataset.llObject, b)));
        index.forEach(b => b.addEventListener("click", () => select(b.dataset.llIndex, b)));
        root.querySelectorAll("[data-ll-close]").forEach(b => b.addEventListener("click", close));
        root.addEventListener("keydown", e => { if (e.key === "Escape" && selected) { e.preventDefault(); close(); } });
        // Photos are optional. Keep the original illustration if a file is absent.
        root.querySelectorAll("[data-ll-photo]").forEach(img => {
            const show = () => { if (img.naturalWidth > 0) img.hidden = false; };
            img.addEventListener("load", show);
            img.addEventListener("error", () => img.hidden = true);
            if (img.complete) show();
        });
        const runway = root.querySelector("[data-ll-runway]");
        if (runway) {
            const probe = new Image();
            probe.onload = () => runway.setAttribute("visibility", "visible");
            probe.src = runway.getAttribute("href");
        }
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
    else init();
})();
