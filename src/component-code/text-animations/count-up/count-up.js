/* Code JS for: [data-count-up] */
var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        document.querySelectorAll("[data-count-up]").forEach(function (stage) {
          var num = stage.querySelector("[data-count-num]");
          var raf = null;
          function count() {
            if (reduceMotion) { num.textContent = "407"; return; }
            var start = null;
            window.cancelAnimationFrame(raf);
            function step(ts) {
              /* Section switched away mid-count: end the loop
                 instead of spinning rAF idle (battery,
                 1 Jan 2027); the final number shows on return.
                 A hidden tab pauses rAF by itself. */
              if (!stage.offsetParent) { raf = null; num.textContent = "407"; return; }
              if (!start) start = ts;
              var p = Math.min(1, (ts - start) / 1600);
              num.textContent = Math.round(407 * (1 - Math.pow(1 - p, 3)));
              if (p < 1) raf = window.requestAnimationFrame(step);
            }
            raf = window.requestAnimationFrame(step);
          }
          stage.addEventListener("click", count);
          stage.addEventListener("mouseenter", count);
          if ("IntersectionObserver" in window) {
            var io3 = new IntersectionObserver(function (entries) {
              entries.forEach(function (en) { if (en.isIntersecting) { count(); io3.disconnect(); } });
            }, { threshold: 0.4 });
            io3.observe(stage);
          }
        });
