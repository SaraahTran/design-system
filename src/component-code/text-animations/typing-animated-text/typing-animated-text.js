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
        document.querySelectorAll("[data-typing]").forEach(function (stage) {
          var out = stage.querySelector("[data-typing-text]");
          var text = "I am typing";
          var timer = null;
          function type() {
            if (reduceMotion) { out.textContent = text; return; }
            var i = 0; out.textContent = "";
            window.clearInterval(timer);
            timer = window.setInterval(function () {
              if (document.hidden || !stage.offsetParent) return;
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
        document.querySelectorAll(".uhl").forEach(function (word) {
          function toggle() {
            var on = word.classList.toggle("is-highlighted");
            word.setAttribute("aria-pressed", on ? "true" : "false");
          }
          word.addEventListener("click", toggle);
          word.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
          });
        });
        document.querySelectorAll("[data-count-up]").forEach(function (stage) {
          var num = stage.querySelector("[data-count-num]");
          var raf = null;
          function count() {
            if (reduceMotion) { num.textContent = "407"; return; }
            var start = null;
            window.cancelAnimationFrame(raf);
            function step(ts) {
              if (document.hidden || !stage.offsetParent) { raf = window.requestAnimationFrame(step); return; }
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

/* Background/text animations only while in view */
        if ("IntersectionObserver" in window) {
          var animObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
              en.target.classList.toggle("is-inview", en.isIntersecting && !document.hidden);
            });
          }, { threshold: 0.15 });
          document.querySelectorAll(".bg-stage, .gradient-text-anim, .blinking-cursor").forEach(function (el) {
            animObserver.observe(el);
          });
          document.addEventListener("visibilitychange", function () {
            if (document.hidden) document.querySelectorAll(".is-inview").forEach(function (el) { el.classList.remove("is-inview"); });
          });
        } else {
          document.querySelectorAll(".bg-stage, .gradient-text-anim, .blinking-cursor").forEach(function (el) { el.classList.add("is-inview"); });
        }
