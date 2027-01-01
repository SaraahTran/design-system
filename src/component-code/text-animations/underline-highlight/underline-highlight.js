/* Code JS for: .uhl */
        document.querySelectorAll(".uhl").forEach(function (word) {
          function toggle() {
            var on = word.classList.toggle("is-highlighted");
            word.setAttribute("aria-pressed", on ? "true" : "false");
          }
          word.addEventListener("click", toggle);
          word.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
          });
        });
