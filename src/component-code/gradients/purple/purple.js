/* Code JS for: .stop .swatch */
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
      /* Swatches and gradient cards are baked into the HTML above so
         they paint with the page instead of waiting for this script;
         taps copy via delegation on their data-hex. */
      document.querySelectorAll(".swatch-grid, #gradient-grid, .dark-theme-grid").forEach(function (grid) {
        grid.addEventListener("click", function (e) {
          var el = e.target.closest("[data-hex]");
          if (el) copyHex(el.getAttribute("data-hex"));
        });
      });

      document.querySelectorAll("[data-bg-hex]").forEach(function (el) {
        el.addEventListener("click", function () { copyHex(el.getAttribute("data-bg-hex")); });
      });
