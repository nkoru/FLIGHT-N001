
/* ============================================
   FLIGHT N°001 — DESTINATION: NIKOL
   MAIN JAVASCRIPT
   ============================================ */

(function () {

    "use strict";

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* ============================================
       01 — SYSTEM INITIALIZATION
       ============================================ */

    function initializeLoader() {

        const loader =
            document.getElementById("flight-loader");

        const progress =
            document.getElementById("loader-progress");

        const percentage =
            document.getElementById("loader-percentage");

        const skipLoader =
            document.getElementById("skip-loader");

        if (!loader || !progress ||
            !percentage || !skipLoader) return;

        let loaderTimer;
        let loaderFinished = false;


        function finishLoading() {

            if (loaderFinished) return;

            loaderFinished = true;

            clearInterval(loaderTimer);

            progress.style.width = "100%";
            percentage.textContent = "100%";

            loader.classList.add("departed");

            window.setTimeout(function () {

                loader.hidden = true;

            }, reducedMotion ? 0 : 350);

            try {

                sessionStorage.setItem(
                    "flightInitialized",
                    "true"
                );

            } catch {
                // Storage is optional.
            }

        }


        let hasVisited = false;

        try {

            hasVisited =
                sessionStorage.getItem(
                    "flightInitialized"
                ) === "true";

        } catch {
            // Storage is optional.
        }


        skipLoader.addEventListener(
            "click",
            finishLoading
        );


        if (!hasVisited && !reducedMotion) {

            loader.hidden = false;

            let loading = 0;

            loaderTimer = window.setInterval(function () {

                loading = Math.min(loading + 5, 100);

                progress.style.width = loading + "%";

                percentage.textContent = loading + "%";

                if (loading >= 100) {

                    finishLoading();

                }

            }, 80);

        } else {

            loader.hidden = true;

        }

    }


    /* ============================================
       02 — LIVE PHILIPPINE CLOCK
       ============================================ */

    function initializeClock() {

        const terminalClock =
            document.getElementById("terminal-clock");

        if (!terminalClock) return;


        const clockFormatter = new Intl.DateTimeFormat(
            "en-GB",
            {
                timeZone: "Asia/Manila",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hourCycle: "h23"
            }
        );


        function updateClock() {

            terminalClock.textContent =
                clockFormatter.format(new Date()) + " PHT";

        }


        updateClock();

        window.setInterval(updateClock, 1000);

    }


    /* ============================================
       03 — INTERACTIVE FLIGHT ROUTE
       ============================================ */

    function initializeFlightRoute() {

        const routePoints =
            document.querySelectorAll(".route-point");

        const routeDescription =
            document.getElementById("route-description");

        if (!routeDescription || !routePoints.length) return;


        const routeInformation = {

            origin:
                "Cebu, Philippines — where my journey begins.",

            destination:
                "Nikol — discover the person, experiences, and ambitions behind this flight."

        };


        routePoints.forEach(function (point) {

            point.addEventListener("click", function () {

                routePoints.forEach(function (item) {

                    item.classList.remove("active");

                    item.setAttribute(
                        "aria-pressed",
                        "false"
                    );

                });


                point.classList.add("active");

                point.setAttribute(
                    "aria-pressed",
                    "true"
                );


                routeDescription.textContent =
                    routeInformation[point.dataset.route] || "";

            });

        });

    }


    /* ============================================
       04 — PERSONALIZED BOARDING PASS
       ============================================ */

    function initializeBoardingPass() {

        const boardingDialog =
            document.getElementById("boarding-dialog");

        const openBoardingPass =
            document.getElementById("open-boarding-pass");

        const closeBoardingPass =
            document.getElementById("close-boarding-pass");

        const proceedBoarding =
            document.getElementById("proceed-boarding");

        const passengerName =
            document.getElementById("passenger-name");

        const travelerName =
            document.getElementById("traveler-name");

        const boardingMessage =
            document.getElementById("boarding-message");

        const barcode =
            document.querySelector(".ticket-barcode");

        const journey =
            document.getElementById("journey");


        if (!boardingDialog ||
            !openBoardingPass ||
            !closeBoardingPass ||
            !proceedBoarding ||
            !passengerName ||
            !travelerName ||
            !boardingMessage ||
            !barcode ||
            !journey) {

            console.warn(
                "[FLIGHT N001] Boarding pass elements missing."
            );

            return;

        }


        const checkInForm = document.getElementById("check-in-form");
        if (!checkInForm) return;

        let boardingTimer;
        let pendingRequest;
        let generation = 0;


        /* OPEN BOARDING PASS */

        openBoardingPass.addEventListener(
            "click",
            function () {

                boardingMessage.textContent = "";

                if (!boardingDialog.open) {

                    boardingDialog.showModal();

                }

            }
        );


        /* CLOSE BOARDING PASS */

        closeBoardingPass.addEventListener(
            "click",
            function () {

                boardingDialog.close();

            }
        );


        /* CLOSE WHEN CLICKING OUTSIDE */

        boardingDialog.addEventListener(
            "click",
            function (event) {

                if (event.target === boardingDialog) {

                    boardingDialog.close();

                }

            }
        );


        /* RESET BOARDING PASS */

        boardingDialog.addEventListener(
            "close",
            function () {

                generation++;
                pendingRequest?.abort();
                pendingRequest = undefined;
                clearTimeout(boardingTimer);

                barcode.classList.remove("scanning");

                proceedBoarding.disabled = false;

                boardingMessage.textContent = "";

            }
        );


        /* PROCEED TO BOARDING */

        checkInForm.addEventListener("submit", async function (event) {
            event.preventDefault();
            if (proceedBoarding.disabled) return;

            const attempt = ++generation;
            const controller = new AbortController();
            pendingRequest = controller;
            proceedBoarding.disabled = true;
            boardingMessage.textContent = "VERIFYING WITH TERMINAL SERVER...";
            boardingMessage.classList.remove("pf-error");

            try {
                // FormData includes the Razor-generated antiforgery token.
                const result = await window.FlightForms.post(checkInForm, controller.signal);
                if (attempt !== generation || !boardingDialog.open) return;

                passengerName.value = result.name;
                boardingMessage.textContent = result.message;
                barcode.classList.add("scanning");

                boardingTimer = window.setTimeout(function () {
                    if (attempt !== generation || !boardingDialog.open) return;
                    // Preserve this exact text format: Frequent Flyer watches it.
                    travelerName.textContent = "aboard, " + result.name + ".";
                    boardingDialog.close();
                    journey.scrollIntoView({ behavior: reducedMotion ? "instant" : "smooth" });
                }, reducedMotion ? 0 : 850);
            } catch (error) {
                if (attempt !== generation || !boardingDialog.open) return;
                boardingMessage.textContent = error.message || "Check-in failed. Please try again.";
                boardingMessage.classList.add("pf-error");
                proceedBoarding.disabled = false;
            } finally {
                if (pendingRequest === controller) pendingRequest = undefined;
            }
        });

    }


    /* ============================================
       06 — SAFE FEATURE INITIALIZATION
       ============================================ */

    function runFeature(name, initializer) {

        try {

            initializer();

        } catch (error) {

            console.error(
                "[FLIGHT N001] " + name + " failed:",
                error
            );

        }

    }


    /* ============================================
       07 — START ALL TERMINAL SYSTEMS
       ============================================ */

    function initializeTerminal() {

        console.log(
            "[FLIGHT N001] Initializing terminal..."
        );


        runFeature(
            "System loader",
            initializeLoader
        );

        runFeature(
            "Philippine clock",
            initializeClock
        );

        runFeature(
            "Flight route",
            initializeFlightRoute
        );

        runFeature(
            "Boarding pass",
            initializeBoardingPass
        );

        console.log(
            "[FLIGHT N001] Terminal initialization finished."
        );

    }


    /* ============================================
       08 — DOCUMENT READY
       ============================================ */

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializeTerminal,
            { once: true }
        );

    } else {

        initializeTerminal();

    }

})();
