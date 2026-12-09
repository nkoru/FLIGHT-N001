/* FLIGHT N001 — same-origin Razor Pages form requests. */
(function () {
    "use strict";

    async function post(form, signal) {
        let response;
        try {
            response = await fetch(form.action, {
                method: "POST",
                body: new FormData(form),
                credentials: "same-origin",
                headers: { "Accept": "application/json" },
                signal
            });
        } catch (error) {
            if (error.name === "AbortError") throw error;
            throw new Error("Terminal server unavailable. Please try again.");
        }
        const isJson = (response.headers.get("content-type") || "").includes("application/json");
        if (!isJson) {
            throw new Error(response.status === 400
                ? "Your form token may have expired. Refresh the page and try again."
                : "Unexpected server response. Please try again.");
        }
        const result = await response.json();
        if (!response.ok || result.ok !== true)
            throw new Error(result.message || "Please check your information and try again.");
        return result;
    }

    window.FlightForms = Object.freeze({ post });

    function initializePostcard() {
        const form = document.getElementById("feedback-postcard");
        if (!form) return;
        const message = document.getElementById("pf-message");
        const count = document.getElementById("pf-count");
        const status = document.getElementById("pf-status");
        const receipt = document.getElementById("pf-receipt");
        const reference = document.getElementById("pf-reference");
        const submit = form.querySelector('button[type="submit"]');
        const ratings = [...form.querySelectorAll('input[type="radio"]')];
        function updateRating() {
            const chosen = Number(ratings.find(input => input.checked)?.value || 0);
            ratings.forEach(input => input.closest("label").classList.toggle("is-rated", Number(input.value) <= chosen));
        }
        ratings.forEach(input => input.addEventListener("change", updateRating));
        message.addEventListener("input", () => { count.textContent = message.value.length; });
        form.addEventListener("submit", async event => {
            event.preventDefault();
            if (submit.disabled) return;
            submit.disabled = true;
            status.textContent = "SENDING TO TERMINAL SERVER...";
            status.classList.remove("pf-error");
            receipt.hidden = true;
            try {
                const result = await post(form);
                // Only display a receipt once the server confirms the write.
                status.textContent = result.message;
                reference.textContent = result.reference;
                receipt.hidden = false;
                form.reset();
                count.textContent = "0";
                updateRating();
            } catch (error) {
                status.textContent = error.message;
                status.classList.add("pf-error");
            } finally {
                submit.disabled = false;
            }
        });

    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initializePostcard);
    else initializePostcard();
})();
