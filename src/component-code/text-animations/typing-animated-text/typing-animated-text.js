/* Code JS for: [data-typing] */
var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        document.querySelectorAll("[data-typing]").forEach(function (stage) {
          var out = stage.querySelector("[data-typing-text]");
          var text = "I am typing";
          var timer = null;
          function type() {
            if (reduceMotion) { out.textContent = text; return; }
            var i = 0; out.textContent = "";
            window.clearInterval(timer);
            timer = window.setInterval(function () {
              /* Section switched away mid-type: stop the timer
                 instead of ticking idle (battery, 1 Jan 2027);
                 the finished line shows on return, tap replays. */
              if (!stage.offsetParent) {
                window.clearInterval(timer); timer = null;
                out.textContent = text; return;
              }
              if (document.hidden || document.documentElement.classList.contains("animations-paused")) return;
              i++; out.textContent = text.slice(0, i);
              if (i >= text.length) window.clearInterval(timer);
            }, 65);
          }
          stage.addEventListener("click", type);
          if ("IntersectionObserver" in window) {
            var io2 = new IntersectionObserver(function (entries) {
              entries.forEach(function (en) { if (en.isIntersecting) { type(); io2.disconnect(); } });
            }, { threshold: 0.4 });
            io2.observe(stage);
          } else type();
        });


/* Code JS for: .gradient-text-anim .blinking-cursor */
        /* Background/text animations only while in view */
        if ("IntersectionObserver" in window) {
          var animObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
              en.target.classList.toggle("is-inview", en.isIntersecting && !document.hidden);
            });
          }, { threshold: 0.15 });
          document.querySelectorAll(".gradient-text-anim, .blinking-cursor").forEach(function (el) {
            animObserver.observe(el);
          });
          document.addEventListener("visibilitychange", function () {
            if (document.hidden) {
              document.querySelectorAll(".is-inview").forEach(function (el) { el.classList.remove("is-inview"); });
            } else {
              /* Back on screen: the observer may not re-fire for
                 elements still in view, so re-check once (no
                 polling) and resume only those on screen in the
                 visible section. */
              document.querySelectorAll(".gradient-text-anim, .blinking-cursor").forEach(function (el) {
                var r = el.getBoundingClientRect();
                var onScreen = !!el.offsetParent && r.bottom > 0 && r.top < window.innerHeight;
                el.classList.toggle("is-inview", onScreen);
              });
            }
          });
        } else {
          document.querySelectorAll(".gradient-text-anim, .blinking-cursor").forEach(function (el) { el.classList.add("is-inview"); });
        }
