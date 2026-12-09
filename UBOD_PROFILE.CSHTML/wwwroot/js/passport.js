
/* FLIGHT N°001 — INTERACTIVE PASSPORT */

(() => {

    "use strict";

    function initializePassport() {

        const root = document.getElementById("personal-passport");

        if (!root) return;

        const get = name =>
            root.querySelector(`[data-pp-${name}]`);

        const closed = get("closed");
        const opened = get("opened");
        const book = get("book");

        const top = get("top");
        const bottom = get("bottom");

        const open = get("open");
        const close = get("close");
        const prev = get("prev");
        const next = get("next");
        const count = get("count");

        const spreads = Array.from(
            root.querySelectorAll("template[data-pp-spread]")
        );

        if (!spreads.length) return;

        const motion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        let index = 0;
        let busy = false;
        let cleared = false;


        /* CREATE PAGE CONTENT */

        function makePage(number, side) {

            const content = spreads[number]
                .content
                .querySelector(`[data-pp-face="${side}"]`)
                .cloneNode(true);

            const button =
                content.querySelector("[data-pp-approve]");

            if (button && cleared) {

                content.querySelector(
                    "[data-pp-stamp]"
                ).hidden = false;

                content.querySelector(
                    "[data-pp-awaiting]"
                ).hidden = true;

                button.disabled = true;

                button.textContent = "CLEARANCE APPROVED";

                content.querySelector(
                    "[data-pp-message]"
                ).textContent =
                    "CLEARED TO CONTINUE YOUR JOURNEY";

            }

            return content;

        }


        function paint(target, number, side) {

            target.replaceChildren(
                makePage(number, side)
            );

        }


        /* UPDATE CONTROLS */

        function controls() {

            prev.disabled = busy || index === 0;

            next.disabled =
                busy || index === spreads.length - 1;

            close.disabled = busy;

            top.classList.toggle(
                "pp-clickable",
                !busy && index > 0
            );

            bottom.classList.toggle(
                "pp-clickable",
                !busy && index < spreads.length - 1
            );

            top.title = index > 0
                ? "Click to turn to previous spread"
                : "";

            bottom.title = index < spreads.length - 1
                ? "Click to turn to next spread"
                : "";

            const format = n =>
                String(n).padStart(2, "0");

            count.textContent =
                `${format(index + 1)} / ${format(spreads.length)}`;

        }


        function render() {

            paint(top, index, "top");
            paint(bottom, index, "bottom");

            controls();

        }


        /* COPY PASSPORT COVER */

        function coverCopy() {

            const copy = open.cloneNode(true);

            copy.removeAttribute("data-pp-open");
            copy.removeAttribute("aria-controls");
            copy.removeAttribute("aria-expanded");

            copy.classList.add("pp-cover-copy");

            copy.tabIndex = -1;
            copy.inert = true;

            return copy;

        }


        /* SHARED ANIMATION FUNCTION */

        async function animate(element, frames, duration) {

            try {

                const animation = element.animate(frames, {

                    duration,
                    easing: "cubic-bezier(.42,0,.35,1)",
                    fill: "forwards"

                });

                await animation.finished;

            } catch {
                // Allow the interface to settle.
            }

        }


        /* ROTATE PASSPORT COVER */

        async function rotateCover(reverse) {

            const from = open.getBoundingClientRect();

            const to = bottom.getBoundingClientRect();

            const w = open.offsetWidth;
            const h = open.offsetHeight;

            if (!w || !h || !to.width) return;

            const ghost = document.createElement("div");

            ghost.className = "pp-motion-cover";

            ghost.setAttribute("aria-hidden", "true");

            ghost.inert = true;

            Object.assign(ghost.style, {

                width: `${w}px`,
                height: `${h}px`,

                left: `${from.left + from.width / 2 - w / 2}px`,

                top: `${from.top + from.height / 2 - h / 2}px`

            });

            ghost.append(coverCopy());

            root.append(ghost);

            const dx =
                to.left + to.width / 2 -
                from.left - from.width / 2;

            const dy =
                to.top + to.height / 2 -
                from.top - from.height / 2;

            const transform =
                getComputedStyle(open).transform;

            const angle = new DOMMatrixReadOnly(
                transform === "none"
                    ? undefined
                    : transform
            );

            const degrees =
                Math.atan2(angle.b, angle.a) * 180 / Math.PI;

            const portrait = {

                transform: `rotate(${degrees}deg)`

            };

            const landscape = {

                transform:
                    `translate(${dx}px, ${dy}px)
                     rotate(90deg)
                     scale(${to.width / h})`

            };

            try {

                await animate(

                    ghost,

                    reverse
                        ? [landscape, portrait]
                        : [portrait, landscape],

                    480

                );

            } finally {

                ghost.remove();

            }

        }


        /* OPEN AND FOLD THE PHYSICAL COVER */

        async function foldCover(reverse) {

            const leaf = document.createElement("div");

            leaf.className =
                `pp-turn ${reverse ? "backward" : "forward"}`;

            leaf.inert = true;

            leaf.setAttribute("aria-hidden", "true");

            const front = document.createElement("div");
            const back = document.createElement("div");

            front.className =
                "pp-turn-face pp-turn-front";

            back.className =
                "pp-turn-face pp-turn-back";

            const coverFace = reverse ? back : front;
            const paperFace = reverse ? front : back;

            coverFace.classList.add("pp-cover-face");

            coverFace.append(coverCopy());

            paperFace.append(
                makePage(index, "top")
            );

            leaf.append(front, back);

            book.append(leaf);

            try {

                await animate(

                    leaf,

                    [
                        {
                            transform: "rotateX(0deg)"
                        },

                        {
                            transform:
                                `rotateX(${reverse ? -180 : 180}deg)`
                        }
                    ],

                    650

                );

            } finally {

                leaf.remove();

            }

        }


        /* PREVENT CLICKS DURING TRANSITIONS */

        function setTransition(active) {

            busy = active;

            opened.classList.toggle(
                "pp-transitioning",
                active
            );

            top.inert = bottom.inert = active;

            controls();

        }


        /* OPEN PASSPORT */

        open.addEventListener("click", async () => {

            if (busy) return;

            index = 0;

            render();

            if (
                motion.matches ||
                !Element.prototype.animate
            ) {

                closed.hidden = true;
                opened.hidden = false;

            } else {

                setTransition(true);

                closed.hidden = true;
                opened.hidden = false;

                book.style.visibility = "hidden";

                book.classList.add("pp-covering");

                try {

                    await rotateCover(false);

                    book.style.visibility = "";

                    await foldCover(false);

                } finally {

                    book.style.visibility = "";

                    book.classList.remove("pp-covering");

                    setTransition(false);

                }

            }

            open.setAttribute("aria-expanded", "true");

            next.focus({ preventScroll: true });

        });


        /* CLOSE PASSPORT */

        close.addEventListener("click", async () => {

            if (busy) return;

            if (
                !motion.matches &&
                Element.prototype.animate
            ) {

                setTransition(true);

                book.classList.add("pp-covering");

                try {

                    await foldCover(true);

                    book.style.visibility = "hidden";

                    await rotateCover(true);

                } finally {

                    opened.hidden = true;
                    closed.hidden = false;

                    book.style.visibility = "";

                    book.classList.remove("pp-covering");

                    setTransition(false);

                }

            } else {

                opened.hidden = true;
                closed.hidden = false;

            }

            open.setAttribute("aria-expanded", "false");

            open.focus({ preventScroll: true });

        });


        /* DOUBLE-SIDED PAGE TURNING */

        function turn(direction) {

            const target = index + direction;

            if (
                busy ||
                target < 0 ||
                target >= spreads.length
            ) return;

            if (
                motion.matches ||
                !Element.prototype.animate
            ) {

                index = target;

                render();

                (
                    direction > 0 && !next.disabled
                        ? next
                        : !prev.disabled
                            ? prev
                            : close
                ).focus({ preventScroll: true });

                return;

            }

            busy = true;

            controls();

            const forward = direction > 0;

            const leaf = document.createElement("div");

            leaf.className =
                `pp-turn ${forward ? "forward" : "backward"}`;

            leaf.setAttribute("aria-hidden", "true");

            leaf.inert = true;

            const front = document.createElement("div");
            const back = document.createElement("div");

            front.className =
                "pp-turn-face pp-turn-front";

            back.className =
                "pp-turn-face pp-turn-back";

            front.append(

                makePage(
                    index,
                    forward ? "bottom" : "top"
                )

            );

            back.append(

                makePage(
                    target,
                    forward ? "top" : "bottom"
                )

            );

            leaf.append(front, back);

            book.append(leaf);

            if (forward) {

                paint(bottom, target, "bottom");

            } else {

                paint(top, target, "top");

            }

            top.inert = bottom.inert = true;

            const finish = () => {

                leaf.remove();

                index = target;

                top.inert = bottom.inert = false;

                busy = false;

                render();

                (
                    direction > 0 && !next.disabled
                        ? next
                        : !prev.disabled
                            ? prev
                            : close
                ).focus({ preventScroll: true });

            };

            try {

                const animation = leaf.animate(

                    [
                        {
                            transform: "rotateX(0deg)"
                        },

                        {
                            transform:
                                `rotateX(${forward ? 180 : -180}deg)`
                        }
                    ],

                    {
                        duration: 720,
                        easing: "cubic-bezier(.42,0,.35,1)",
                        fill: "forwards"
                    }

                );

                animation.finished.then(finish, finish);

            } catch {

                finish();

            }

        }


        /* CLICK THE PAPER ITSELF */

        function clickPaper(event, direction) {

            if (
                event.target.closest(
                    "button, a, input, select, textarea, label"
                )
            ) return;

            if (window.getSelection()?.toString()) return;

            turn(direction);

        }

        top.addEventListener("click", event => {

            clickPaper(event, -1);

        });

        bottom.addEventListener("click", event => {

            clickPaper(event, 1);

        });


        /* NAVIGATION BUTTONS */

        prev.addEventListener("click", () => turn(-1));

        next.addEventListener("click", () => turn(1));


        /* KEYBOARD SUPPORT */

        opened.addEventListener("keydown", event => {

            if (
                event.key === "ArrowDown" ||
                event.key === "ArrowRight"
            ) {

                event.preventDefault();

                turn(1);

            }

            if (
                event.key === "ArrowUp" ||
                event.key === "ArrowLeft"
            ) {

                event.preventDefault();

                turn(-1);

            }

            if (event.key === "Escape") {

                close.click();

            }

        });


        /* IMMIGRATION CLEARANCE */

        book.addEventListener("click", event => {

            const button =
                event.target.closest("[data-pp-approve]");

            if (!button || busy || cleared) return;

            cleared = true;

            const content =
                button.closest(".pp-content");

            const stamp =
                content.querySelector("[data-pp-stamp]");

            content.querySelector(
                "[data-pp-awaiting]"
            ).hidden = true;

            stamp.hidden = false;

            stamp.classList.add("impact");

            button.disabled = true;

            button.textContent = "CLEARANCE APPROVED";

            content.querySelector(
                "[data-pp-message]"
            ).textContent =
                "CLEARED TO CONTINUE YOUR JOURNEY";

        });

        console.log(
            "[FLIGHT N001] Interactive passport ready."
        );

    }


    /* INITIALIZE PASSPORT */

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializePassport,
            { once: true }
        );

    } else {

        initializePassport();

    }

})();
