/* Dashboard specimens */
        document.querySelectorAll("[data-mood-row] .mood-btn").forEach(function (btn) {
          btn.addEventListener("click", function () {
            var was = btn.getAttribute("aria-pressed") === "true";
            btn.parentElement.querySelectorAll(".mood-btn").forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
            btn.setAttribute("aria-pressed", was ? "false" : "true");
          });
        });
        document.querySelectorAll("[data-journal-save]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            var saved = btn.parentElement.querySelector("[data-journal-saved]");
            if (saved) saved.hidden = false;
          });
        });
        document.querySelectorAll("[data-train-tiles] .train-tile-head").forEach(function (head) {
          head.addEventListener("click", function () {
            var body = head.parentElement.querySelector(".train-tile-body");
            var open = head.getAttribute("aria-expanded") === "true";
            head.setAttribute("aria-expanded", open ? "false" : "true");
            if (body) body.hidden = open;
          });
        });
        document.querySelectorAll("[data-note-list] .note-tick").forEach(function (btn) {
          btn.addEventListener("click", function () {
            var on = btn.getAttribute("aria-pressed") === "true";
            btn.setAttribute("aria-pressed", on ? "false" : "true");
            var circle = btn.querySelector(".note-circle");
            var item = btn.querySelector(".note-item");
            circle.classList.toggle("is-ticked", !on);
            circle.textContent = on ? "" : "✓";
            item.classList.toggle("is-ticked", !on);
          });
        });
