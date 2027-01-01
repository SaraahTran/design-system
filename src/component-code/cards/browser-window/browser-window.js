/* Code JS for: .browser-window [data-bw-page] */
        /* Browser Window: manual scroll inside, auto-scroll in view
           after a 2 second hold at the top (portfolio standard),
           pause on hover or touch, reload restarts. */
        document.querySelectorAll("[data-bw-page]").forEach(function (page) {
          var win = page.closest(".browser-window");
          var timer = null, raf = null, start = 0, from = 0, dur = 0, paused = false;
          function stopAuto() { if (raf) cancelAnimationFrame(raf); raf = null; if (timer) clearTimeout(timer); timer = null; }
          function step(now) {
            if (paused || document.hidden || !win.offsetParent) { raf = null; return; }
            var t = Math.min(1, (now - start) / dur);
            var ease = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
            page.scrollTop = from + (page.scrollHeight - page.clientHeight - from) * ease;
            if (t < 1) raf = requestAnimationFrame(step); else raf = null;
          }
          function play() {
            stopAuto();
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            timer = setTimeout(function () {
              from = page.scrollTop;
              var dist = Math.abs(page.scrollHeight - page.clientHeight - from);
              dur = Math.max(1000, dist / 90 * 1000);
              start = performance.now();
              raf = requestAnimationFrame(step);
            }, 2000);
          }
          page.addEventListener("pointerdown", function () { paused = true; stopAuto(); });
          page.addEventListener("wheel", function () { paused = true; stopAuto(); }, { passive: true });
          win.addEventListener("mouseenter", function () { paused = true; stopAuto(); });
          win.addEventListener("mouseleave", function () { paused = false; play(); });
          var reload = win.querySelector("[data-bw-reload]");
          if (reload) reload.addEventListener("click", function () {
            page.scrollTop = 0; paused = false;
            var loader = win.querySelector(".bw-loader");
            if (loader) { loader.style.animation = "none"; void loader.offsetWidth; loader.style.animation = ""; }
            play();
          });
          new IntersectionObserver(function (es) {
            es.forEach(function (e) { if (e.isIntersecting && !paused) play(); else stopAuto(); });
          }, { threshold: .3 }).observe(win);
        });
