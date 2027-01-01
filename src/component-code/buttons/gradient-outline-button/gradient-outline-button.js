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


/* Code JS for: [data-btn-demo] [data-link-demo] .btn-purple .btn-light-purple .btn-grey-outline .btn-colour .btn-arrow .btn-arrow-wide .spec-link */
      var toastTimer = null;
      function showToast(msg) {
        var t = document.getElementById("toast");
        t.textContent = msg;
        t.classList.add("show");
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { t.classList.remove("show"); }, 1600);
      }
      function copyHex(hex) {
        function done() { showToast("Copied " + hex); }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(hex).then(done, function () { fallback(); });
        } else { fallback(); }
        function fallback() {
          var ta = document.createElement("textarea");
          ta.value = hex;
          ta.style.position = "fixed"; ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); done(); } catch (e) { showToast(hex); }
          document.body.removeChild(ta);
        }
      }
      document.querySelectorAll("[data-btn-demo]").forEach(function (btn) {
        btn.addEventListener("click", function () { showToast(btn.getAttribute("data-btn-demo")); });
      });

      document.querySelectorAll("[data-link-demo]").forEach(function (link) {
        link.addEventListener("click", function (e) { e.preventDefault(); showToast("Link text"); });
      });
