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
