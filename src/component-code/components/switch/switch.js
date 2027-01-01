/* Switch + Checkbox toggles */
        document.querySelectorAll(".m3-switch").forEach(function (el) {
          el.addEventListener("click", function () {
            el.setAttribute("aria-checked",
              el.getAttribute("aria-checked") === "true" ? "false" : "true");
          });
        });
        document.querySelectorAll(".m3-check-row").forEach(function (el) {
          el.addEventListener("click", function () {
            el.setAttribute("aria-checked",
              el.getAttribute("aria-checked") === "true" ? "false" : "true");
            var svg = el.querySelector(".m3-check-box svg");
            if (svg) svg.innerHTML =
              '<polyline points="20 6 9 17 4 12"/>';
          });
        });
