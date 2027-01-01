/* Cards versions */
        document.querySelectorAll("[data-fan] .fan-win").forEach(function (win) {
          win.addEventListener("click", function () {
            win.parentElement.querySelectorAll(".fan-win").forEach(function (w) { w.classList.remove("is-front"); });
            win.classList.add("is-front");
          });
        });
        document.querySelectorAll("[data-stamp]").forEach(function (stamp) {
          stamp.addEventListener("click", function () {
            var ink = stamp.querySelector(".mini-stamp-ink");
            var on = stamp.getAttribute("aria-pressed") === "true";
            stamp.setAttribute("aria-pressed", on ? "false" : "true");
            if (ink) ink.hidden = on;
          });
        });
        document.querySelectorAll("[data-folder]").forEach(function (folder) {
          folder.addEventListener("click", function () {
            var open = folder.getAttribute("data-open") === "true";
            folder.setAttribute("data-open", open ? "false" : "true");
            folder.setAttribute("aria-expanded", open ? "false" : "true");
          });
        });
        document.querySelectorAll("[data-pin]").forEach(function (pin) {
          pin.addEventListener("click", function () {
            var stage = pin.closest(".version-stage");
            var card = stage.querySelector("[data-pin-card]");
            card.querySelector("[data-pin-name]").textContent = pin.getAttribute("data-name");
            card.querySelector("[data-pin-meta]").textContent = pin.getAttribute("data-meta");
            card.querySelector("[data-pin-addr]").textContent = pin.getAttribute("data-addr");
            card.hidden = false;
          });
        });
