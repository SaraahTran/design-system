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


/* Code JS for: .anim-list .anim-item */
      /* ---------- Animations specimen: entrance stagger + tick ----------
         Items start visible; the entrance plays once when the
         specimen scrolls into view (and again on Replay), so
         content is never left hidden if it is interrupted.
         Tapping an item ticks it, check draws, strikethrough
         sweeps, item dims (all CSS, transform/opacity only). */
      (function () {
        var list = document.getElementById("anim-list");
        if (!list) return;
        var playPending = false;
        function play() {
          /* Never start motion while off the space: hold it until
             Sarah is back, then play it in front of her. */
          if (document.hidden) { playPending = true; return; }
          playPending = false;
          list.classList.remove("play");
          void list.offsetWidth;
          list.classList.add("play");
        }
        document.addEventListener("visibilitychange", function () {
          if (!document.hidden && playPending) play();
        });
        if ("IntersectionObserver" in window) {
          var seen = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                play();
                if (!playPending) seen.disconnect();
              }
            });
          }, { threshold: 0.3 });
          seen.observe(list);
        } else {
          play();
        }
        var replay = document.getElementById("anim-replay");
        if (replay) replay.addEventListener("click", play);
        list.querySelectorAll(".anim-item").forEach(function (item) {
          item.addEventListener("click", function () {
            item.setAttribute("aria-pressed", item.getAttribute("aria-pressed") === "true" ? "false" : "true");
          });
        });
      })();
