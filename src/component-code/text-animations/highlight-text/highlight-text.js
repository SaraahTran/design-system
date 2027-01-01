/* Code JS for: .ph-mark .pu-word .squiggle [data-text-replay] */
var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        /* Text animations */
        function playText(stage) {
          stage.classList.remove("is-playing");
          void stage.offsetWidth;
          stage.classList.add("is-playing");
        }
        document.querySelectorAll("[data-text-replay]").forEach(function (stage) {
          stage.addEventListener("click", function () { playText(stage); });
          if ("IntersectionObserver" in window && !reduceMotion) {
            var io = new IntersectionObserver(function (entries) {
              entries.forEach(function (en) { if (en.isIntersecting) { playText(stage); io.disconnect(); } });
            }, { threshold: 0.4 });
            io.observe(stage);
          } else playText(stage);
        });
