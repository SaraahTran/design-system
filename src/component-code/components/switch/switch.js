/* Code JS for: .m3-switch */
        /* Switch + Checkbox toggles */
        document.querySelectorAll(".m3-switch").forEach(function (el) {
          el.addEventListener("click", function () {
            el.setAttribute("aria-checked",
              el.getAttribute("aria-checked") === "true" ? "false" : "true");
          });
        });
