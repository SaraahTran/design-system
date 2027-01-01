/* Code JS for: .btn-gradient-outline .btn-solid-outline .btn-squarish */
      /* Solid Outline / Squarish Buttons: one selected in
         the group, selected fills solid, the rest stay
         transparent with their outline. */
      document.querySelectorAll("[data-outline-group]").forEach(function (group) {
        var buttons = Array.prototype.slice.call(
          group.querySelectorAll("button[aria-pressed]"));
        buttons.forEach(function (btn) {
          btn.addEventListener("click", function () {
            buttons.forEach(function (other) {
              other.setAttribute("aria-pressed", other === btn ? "true" : "false");
            });
          });
        });
      });
