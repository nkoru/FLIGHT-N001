/* FLIGHT N°001 / LINEAR BAGGAGE DELIVERY */
(() => {
    "use strict";
    function initialize() {
        const root = document.getElementById("baggage-claim");
        if (!root) return;
        const get = name => root.querySelector(`[data-bc-${name}]`);
        const carousel = get("carousel"), stage = get("stage"), viewport = get("window"), track = get("track"), group = get("group");
        const toggle = get("toggle"), status = get("status"), empty = get("empty"), inspectStatus = get("inspect-status");
        const claims = [...root.querySelectorAll("[data-bc-select]")], details = [...root.querySelectorAll("[data-bc-detail]")];
        if (!carousel || !stage || !viewport || !track || !group || !toggle || !status || !empty || !inspectStatus || !claims.length) return;
        const motion = matchMedia("(prefers-reduced-motion: reduce)");
        let offset = 0, period = 0, last = 0, paused = motion.matches, hovering = false, visible = true, selected = -1;
        const speed = 60; // CSS pixels per second
        const descriptions = {
            "C#": "The language I use to explore object-oriented programming, application logic, and solving problems through code.",
            ".NET": "The development platform behind my C# applications, from console exercises to web and mobile projects.",
            "ASP.NET Core": "A framework for building web applications and organizing server-side logic, routing, and services.",
            "Razor Pages": "The page-based web framework used to build this very portfolio, combining C# data with HTML views.",
            ".NET MAUI": "A framework I explore for building cross-platform mobile interfaces and applications with XAML and C#.",
            "HTML & CSS": "The structure and visual styling of a website, including responsive layouts, typography, and animations.",
            "JavaScript": "The language powering the interactive parts of this portfolio, including its passport and conveyor belt.",
            "SQL": "A language for querying, filtering, and managing structured information in relational databases.",
            "SQL Server": "A relational database platform for practicing tables, queries, relationships, and application data storage.",
            "PostgreSQL": "An open-source relational database that I am exploring for application data and database design.",
            "Database Design": "Planning tables, keys, constraints, and relationships so information is organized consistently.",
            "Relational Databases": "Understanding how related tables work together to represent information without unnecessary duplication.",
            "Data Modeling": "Translating real-world information into entities, relationships, and useful database structures.",
            "UI/UX Design": "Exploring how interfaces can be clear, usable, engaging, and meaningful to the people using them.",
            "Wireframing": "Sketching a screen's structure and arranging content before committing to the visual details.",
            "Prototyping": "Testing ideas and user flows through early versions of an interface before full implementation.",
            "Visual Design": "Working with typography, layout, color, and hierarchy to communicate ideas consistently.",
            "Responsive Design": "Making interfaces adapt to different screens without losing their clarity or functionality.",
            "Visual Studio": "My development environment for C# and .NET projects, including this Razor Pages website.",
            "VS Code": "A lightweight editor for working with web technologies and exploring different development tools.",
            "Git": "Tracking changes in source code so development work can be organized and recovered when needed.",
            "GitHub": "A platform for hosting Git repositories, sharing code, and collaborating on development projects.",
            "Computer Hardware": "Exploring the physical components of computers and how they work together as a system.",
            "Troubleshooting": "Identifying the cause of a technical issue, testing solutions, and verifying that a fix actually works."
        };
        const marks = { book: "{ }", device: ">_", disk: "DB", file: "01", swatches: "◈", sketch: "✎", tool: "+", phone: "APP", chip: "CPU" };
        // Clone a full repeating sequence. Clones are pointer-only; claim checks provide keyboard access.
        const duplicate = group.cloneNode(true);
        duplicate.removeAttribute("data-bc-group");
        duplicate.setAttribute("aria-hidden", "true");
        track.append(duplicate);
        function measure() {
            const old = period;
            const slot = Math.max(viewport.clientWidth < 700 ? 132 : 170, Math.ceil((viewport.clientWidth + 24) / claims.length));
            const width = slot * claims.length;
            root.style.setProperty("--bc-slot-width", `${slot}px`);
            root.style.setProperty("--bc-group-width", `${width}px`);
            period = group.getBoundingClientRect().width;
            offset = old && period ? offset / old * period : 0;
            track.style.transform = `translate3d(${-offset}px,0,0)`;
        }
        function stopped() { return paused || hovering || motion.matches || !visible; }
        function updateStatus() {
            carousel.classList.toggle("bc-is-paused", stopped());
            toggle.disabled = motion.matches;
            toggle.textContent = motion.matches ? "STATIONARY" : paused ? "▶ RESUME" : "Ⅱ PAUSE";
            toggle.setAttribute("aria-pressed", String(paused || motion.matches));
            status.textContent = motion.matches ? "STATIONARY MODE" : paused ? "CONVEYOR PAUSED" : hovering ? "READY FOR COLLECTION" : "CONVEYOR ACTIVE";
        }
        function frame(time) {
            const dt = last ? Math.min((time - last) / 1000, .05) : 0;
            last = time;
            if (!stopped() && period > 0) {
                offset = (offset + dt * speed) % period;
                track.style.transform = `translate3d(${-offset}px,0,0)`;
            }
            requestAnimationFrame(frame);
        }
        function collect(index) {
            if (!details[index]) return;
            const changed = selected !== index;
            selected = index;
            empty.hidden = true;
            root.querySelectorAll("[data-bc-bag]").forEach(bag => bag.setAttribute("aria-pressed", String(Number(bag.dataset.bcBag) === index)));
            claims.forEach((claim, i) => claim.setAttribute("aria-pressed", String(i === index)));
            details.forEach((detail, i) => {
                detail.hidden = i !== index;
                detail.classList.remove("bc-opening");
            });
            const detail = details[index];
            if (changed && !motion.matches) {
                void detail.offsetWidth;
                detail.classList.add("bc-opening");
            }
            inspectStatus.textContent = `BAG ${String(index + 1).padStart(2, "0")} / READY TO UNPACK`;
        }
        track.addEventListener("click", event => {
            const bag = event.target.closest("[data-bc-bag]");
            if (bag) collect(Number(bag.dataset.bcBag));
        });
        claims.forEach((claim, i) => claim.addEventListener("click", () => collect(i)));
        root.addEventListener("click", event => {
            const item = event.target.closest("[data-bc-item]");
            if (!item) return;
            const detail = item.closest("[data-bc-detail]");
            if (!detail || detail.hidden) return;
            const skill = item.dataset.bcItem;
            detail.querySelectorAll("[data-bc-item]").forEach(other => other.setAttribute("aria-pressed", String(other === item)));
            detail.querySelector("[data-bc-item-title]").textContent = skill;
            detail.querySelector("[data-bc-item-desc]").textContent = descriptions[skill] || "An item in my ongoing technology and learning inventory.";
            detail.querySelector("[data-bc-item-index]").textContent = `ITEM / ${String(item.dataset.bcNumber).padStart(2, "0")} · INSPECTED`;
            detail.querySelector("[data-bc-dossier-art]").textContent = marks[item.dataset.bcKind] || "✈";
            const dossier = detail.querySelector(".bc-dossier");
            dossier.classList.remove("bc-item-changed");
            void dossier.offsetWidth;
            dossier.classList.add("bc-item-changed");
            inspectStatus.textContent = `CONTENTS / ${skill}`;
        });
        toggle.addEventListener("click", () => { paused = !paused; updateStatus(); });
        stage.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { hovering = true; updateStatus(); } });
        stage.addEventListener("pointerleave", () => { hovering = false; updateStatus(); });
        motion.addEventListener("change", () => { paused = motion.matches; updateStatus(); });
        if ("ResizeObserver" in window) new ResizeObserver(measure).observe(viewport);
        else window.addEventListener("resize", measure);
        if ("IntersectionObserver" in window) new IntersectionObserver(entries => { visible = entries[0].isIntersecting; updateStatus(); }).observe(stage);
        measure(); carousel.classList.add("bc-ready"); updateStatus(); requestAnimationFrame(frame);
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initialize, { once: true });
    else initialize();
})();
