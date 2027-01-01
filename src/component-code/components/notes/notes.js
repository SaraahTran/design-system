/* Code JS for: .note-tick */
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
