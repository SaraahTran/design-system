/* Code JS for: [data-pin] .mini-pin */
        document.querySelectorAll("[data-pin]").forEach(function (pin) {
          pin.addEventListener("click", function () {
            var stage = pin.closest(".version-stage");
            var card = stage.querySelector("[data-pin-card]");
            /* Selected pin grows to the Restaurants 44px
               highlighted size with its ring; the rest stay
               plain 28px. Card pops in (pin-card-in). */
            stage.querySelectorAll("[data-pin]").forEach(function (other) {
              other.classList.toggle("is-selected", other === pin);
              other.setAttribute("aria-pressed", other === pin ? "true" : "false");
            });
            card.querySelector("[data-pin-name]").textContent = pin.getAttribute("data-name");
            card.querySelector("[data-pin-meta]").textContent = pin.getAttribute("data-meta");
            card.querySelector("[data-pin-addr]").textContent = pin.getAttribute("data-addr");
            card.style.borderColor = pin.style.getPropertyValue("--pin");
            card.hidden = false;
            card.style.animation = "none"; void card.offsetWidth;
            card.style.animation = "";
          });
        });
