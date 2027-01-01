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


/* Code JS for: .quote-carousel [data-quote-carousel] */
      /* Quote Carousel (Sarah, 1 Jan 2027): centre card flat,
         side cards rotated in perspective and shaded, brown
         pill prev/next wraps around. Autoplay only while the
         carousel is on screen, the page is visible and motion
         is allowed; it pauses offscreen, hidden, hovered or
         focused, so nothing animates in a hidden section. */
      document.querySelectorAll("[data-quote-carousel]").forEach(function (root) {
        var slides = Array.prototype.slice.call(root.querySelectorAll("[data-quote-slide]"));
        if (!slides.length) return;
        var index = 1 % slides.length;
        var timer = null;
        var onScreen = false;
        var held = false;
        var reduceMotion = window.matchMedia &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        function render() {
          slides.forEach(function (slide, i) {
            var offset = (i - index + slides.length) % slides.length;
            slide.classList.toggle("is-centre", offset === 0);
            slide.classList.toggle("is-right", offset === 1);
            slide.classList.toggle("is-left", offset === slides.length - 1 && slides.length > 2);
            if (offset === 0) slide.setAttribute("aria-current", "true");
            else slide.removeAttribute("aria-current");
          });
        }
        function stop() {
          if (timer) { window.clearInterval(timer); timer = null; }
        }
        function start() {
          stop();
          if (reduceMotion || held || !onScreen || document.hidden) return;
          timer = window.setInterval(function () {
            index = (index + 1) % slides.length;
            render();
          }, 4500);
        }
        function step(dir) {
          index = (index + dir + slides.length) % slides.length;
          render();
          start();
        }
        var prev = root.querySelector("[data-quote-prev]");
        var next = root.querySelector("[data-quote-next]");
        if (prev) prev.addEventListener("click", function () { step(-1); });
        if (next) next.addEventListener("click", function () { step(1); });
        root.addEventListener("pointerenter", function () { held = true; stop(); });
        root.addEventListener("pointerleave", function () { held = false; start(); });
        root.addEventListener("focusin", function () { held = true; stop(); });
        root.addEventListener("focusout", function () { held = false; start(); });
        document.addEventListener("visibilitychange", start);
        if ("IntersectionObserver" in window) {
          new IntersectionObserver(function (entries) {
            entries.forEach(function (en) { onScreen = en.isIntersecting; });
            start();
          }, { threshold: 0.25 }).observe(root);
        } else {
          onScreen = true;
          start();
        }
        render();
      });
