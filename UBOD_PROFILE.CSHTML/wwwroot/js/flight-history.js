
/* ============================================
   FLIGHT N°001 — MECHANICAL DEPARTURE BOARD
   ============================================ */

(() => {

    "use strict";

    function initializeFlightHistory() {

        const root =
            document.getElementById("flight-history");

        if (!root) return;

        const board =
            root.querySelector("[data-fh-board]");

        const rows = Array.from(
            root.querySelectorAll("[data-fh-row]")
        );

        const details = Array.from(
            root.querySelectorAll("[data-fh-detail]")
        );

        const replayButton =
            root.querySelector("[data-fh-replay]");

        const soundButton =
            root.querySelector("[data-fh-sound]");

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        let playing = false;
        let soundEnabled = false;
        let audioContext = null;
        let observer = null;

        const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";


        /* ====================================
           OPTIONAL MECHANICAL CLICK SOUND
           ==================================== */

        function playClick() {

            if (!soundEnabled ||
                !audioContext ||
                audioContext.state !== "running") return;

            const now = audioContext.currentTime;

            const oscillator =
                audioContext.createOscillator();

            const gain =
                audioContext.createGain();

            oscillator.type = "triangle";

            oscillator.frequency.setValueAtTime(
                180, now
            );

            oscillator.frequency.exponentialRampToValueAtTime(
                60, now + .025
            );

            gain.gain.setValueAtTime(.035, now);

            gain.gain.exponentialRampToValueAtTime(
                .001, now + .035
            );

            oscillator.connect(gain);
            gain.connect(audioContext.destination);

            oscillator.start(now);
            oscillator.stop(now + .04);

            oscillator.onended = () => {
                oscillator.disconnect();
                gain.disconnect();
            };

        }


        soundButton.addEventListener("click", async () => {

            if (soundEnabled) {

                soundEnabled = false;

            } else {

                try {

                    const AudioContext =
                        window.AudioContext ||
                        window.webkitAudioContext;

                    if (!AudioContext) return;

                    audioContext ??= new AudioContext();

                    await audioContext.resume();

                    soundEnabled = true;

                    playClick();

                } catch {

                    soundEnabled = false;

                }

            }

            soundButton.textContent =
                soundEnabled ? "SOUND ON" : "SOUND OFF";

            soundButton.setAttribute(
                "aria-pressed",
                String(soundEnabled)
            );

        });


        /* ====================================
           CREATE A HALF CHARACTER
           ==================================== */

        function createHalf(side, character) {

            const half =
                document.createElement("span");

            half.className =
                `fh-half ${side}`;

            const text =
                document.createElement("span");

            text.textContent =
                character === " " ? "\u00A0" : character;

            half.append(text);

            return half;

        }


        /* ====================================
           CREATE A MECHANICAL CHARACTER
           ==================================== */

        function createCell(character) {

            const element =
                document.createElement("span");

            element.className = "fh-cell";

            const upper =
                createHalf("upper", character);

            const lower =
                createHalf("lower", character);

            element.append(upper, lower);

            return {

                element,
                upper,
                lower,
                current: character

            };

        }


        function setHalf(half, character) {

            half.firstElementChild.textContent =
                character === " " ? "\u00A0" : character;

        }


        function setCharacter(cell, character) {

            setHalf(cell.upper, character);
            setHalf(cell.lower, character);

            cell.current = character;

        }


        /* ====================================
           BUILD THE DEPARTURE BOARD
           ==================================== */

        const records = rows.map(row => {

            const destination =
                row.querySelector("[data-flap]");

            const text =
                destination.dataset.flap.trim();

            destination.replaceChildren();

            const cells = Array.from(text).map(character => {

                const cell = createCell(character);

                destination.append(cell.element);

                return {

                    cell,
                    target: character

                };

            });

            return { row, cells };

        });


        /* ====================================
           ANIMATE A SINGLE CHARACTER
           ==================================== */

        async function flipCharacter(cell, character) {

            if (cell.current === character) return;

            if (
                reducedMotion.matches ||
                !Element.prototype.animate
            ) {

                setCharacter(cell, character);

                return;

            }


            const oldCharacter = cell.current;

            const outgoing =
                createHalf("upper", oldCharacter);

            outgoing.classList.add("fh-moving");

            cell.element.append(outgoing);


            /* Reveal the new upper character */

            setHalf(cell.upper, character);


            try {

                const firstAnimation = outgoing.animate(

                    [
                        { transform: "rotateX(0deg)" },
                        { transform: "rotateX(-90deg)" }
                    ],

                    {
                        duration: 105,
                        easing: "ease-in",
                        fill: "forwards"
                    }

                );

                await firstAnimation.finished;

            } catch {
                // Continue to the next half.
            }

            outgoing.remove();


            /* The new lower half falls into place */

            const incoming =
                createHalf("lower", character);

            incoming.classList.add("fh-moving");

            cell.element.append(incoming);


            try {

                const secondAnimation = incoming.animate(

                    [
                        { transform: "rotateX(90deg)" },
                        { transform: "rotateX(0deg)" }
                    ],

                    {
                        duration: 115,
                        easing: "ease-out",
                        fill: "forwards"
                    }

                );

                await secondAnimation.finished;

            } catch {
                // Restore the final character.
            }

            incoming.remove();

            setCharacter(cell, character);

        }


        /* ====================================
           ANIMATION TIMING
           ==================================== */

        function delay(milliseconds) {

            return new Promise(resolve => {

                window.setTimeout(resolve, milliseconds);

            });

        }


        async function animateCell(record, wait) {

            await delay(wait);

            if (record.target === " ") {

                setCharacter(record.cell, " ");

                return;

            }

            const randomLetter =
                letters[Math.floor(
                    Math.random() * letters.length
                )];

            await flipCharacter(
                record.cell,
                randomLetter
            );

            await flipCharacter(
                record.cell,
                record.target
            );

        }


        /* ====================================
           ANIMATE ALL DEPARTURES
           ==================================== */

        async function animateBoard() {

            if (playing) return;

            playing = true;

            replayButton.disabled = true;

            if (observer) {
                observer.disconnect();
            }

            try {

                if (reducedMotion.matches) {

                    records.forEach(record => {

                        record.cells.forEach(item => {

                            setCharacter(
                                item.cell,
                                item.target
                            );

                        });

                    });

                    return;

                }

                const animations = [];


                records.forEach((record, rowIndex) => {

                    record.cells.forEach((item, columnIndex) => {

                        setCharacter(item.cell, " ");

                        const wait =
                            rowIndex * 150 +
                            columnIndex * 28;

                        animations.push(
                            animateCell(item, wait)
                        );

                    });

                    animations.push(

                        delay(rowIndex * 150).then(() => {

                            playClick();

                        })

                    );

                });

                await Promise.all(animations);

            } finally {

                playing = false;

                replayButton.disabled = false;

            }

        }


        /* ====================================
           SELECT A FLIGHT
           ==================================== */

        function selectFlight(index) {

            rows.forEach((row, i) => {

                row.classList.toggle(
                    "active",
                    i === index
                );

                row.setAttribute(
                    "aria-pressed",
                    String(i === index)
                );

            });


            details.forEach((detail, i) => {

                detail.hidden = i !== index;

            });

            playClick();

        }


        rows.forEach((row, index) => {

            row.addEventListener("click", () => {

                selectFlight(index);

            });

        });


        /* ====================================
           REPLAY BUTTON
           ==================================== */

        replayButton.addEventListener("click", () => {

            animateBoard();

        });


        /* ====================================
           PHOTOGRAPH FALLBACK
           ==================================== */

        root.querySelectorAll(".fh-photo img")
            .forEach(img => {

                function hideBrokenImage() {

                    img.hidden = true;

                }

                img.addEventListener(
                    "error",
                    hideBrokenImage
                );

                if (img.complete && !img.naturalWidth) {

                    hideBrokenImage();

                }

            });


        /* ====================================
           ANIMATE WHEN BOARD ENTERS VIEW
           ==================================== */

        if ("IntersectionObserver" in window &&
            !reducedMotion.matches) {

            observer = new IntersectionObserver(

                entries => {

                    entries.forEach(entry => {

                        if (entry.isIntersecting) {

                            animateBoard();

                        }

                    });

                },

                {
                    threshold: .15
                }

            );

            observer.observe(board);

        }


        console.log(
            "[FLIGHT N001] Departure board ready."
        );

    }


    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializeFlightHistory,
            { once: true }
        );

    } else {

        initializeFlightHistory();

    }

})();
