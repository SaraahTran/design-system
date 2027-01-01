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
