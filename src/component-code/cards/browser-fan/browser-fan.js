/* Code JS for: .tab-stack [data-tab-stack] */
        /* Browser Fan: portfolio tabPose exact, centred, no
           clipping. Six windows, poses updated in place so the
           .7s spring transition carries them, auto-advance
           every 7s (portfolio timing) pausing on hover, hidden,
           offscreen or reduced motion; picking a dot pauses
           8s (portfolio tabSelect). Front window tap advances. */
        document.querySelectorAll("[data-tab-stack]").forEach(function (stack) {
          var items = [
            ["Better Connected", "linear-gradient(135deg,#BCB9E0,#F1A9C1)"],
            ["Marketing Campaigns", "linear-gradient(135deg,#F1A9C1,#FFD37D)"],
            ["Articles", "linear-gradient(135deg,#9ED0FF,#BCB9E0)"],
            ["Banker", "linear-gradient(135deg,#D5DA6D,#9ED0FF)"],
            ["Case Studies", "linear-gradient(135deg,#FD9E65,#F1A9C1)"],
            ["Apps", "linear-gradient(135deg,#9ED0FF,#D5DA6D)"]
          ];
          var active = 0, paused = false, hovered = false, onScreen = false, resumeTimer = null;
          var dotsWrap = stack.parentElement.querySelector("[data-tab-dots]");
          function pose(off) {
            var n = items.length; off = ((off % n) + n) % n; if (off > n / 2) off -= n;
            var a = Math.abs(off), sgn = Math.sign(off);
            var k = innerWidth <= 760 ? .18 : innerWidth <= 1180 ? .4 : .45;
            if (a === 0) return { x: 0, y: 0, r: 0, sc: 1, op: 1, z: 30 };
            if (a === 1) return { x: sgn * 90 * k, y: 26, r: sgn * 5, sc: .92, op: 1, z: 20 };
            if (a === 2) return { x: sgn * 160 * k, y: 52, r: sgn * 9, sc: .84, op: .85, z: 10 };
            return { x: sgn * 220 * k, y: 78, r: sgn * 12, sc: .76, op: 0, z: 0 };
          }
          stack.innerHTML = items.map(function (it, i) {
            return '<button type="button" class="tab-window" data-i="' + i +
              '" aria-label="' + it[0] + ', bring to front"><span class="tab-bar"><span class="tab-icon">' + it[0][0] + "</span>" + it[0] + '<i aria-hidden="true">&#8599;</i></span><span class="ds-tab-body" style="background:' + it[1] + '"></span></button>';
          }).join("");
          if (dotsWrap) {
            dotsWrap.innerHTML = items.map(function (it, i) {
              return '<button type="button" aria-label="Show ' + it[0] + '"></button>';
            }).join("");
          }
          function update() {
            stack.querySelectorAll(".tab-window").forEach(function (el) {
              var i = Number(el.getAttribute("data-i")), q = pose(i - active);
              el.style.transform = "translate(" + q.x + "px," + q.y + "px) rotate(" + q.r + "deg) scale(" + q.sc + ")";
              el.style.opacity = q.op; el.style.zIndex = q.z;
              el.style.pointerEvents = q.op ? "auto" : "none";
              el.classList.toggle("front", i === active);
            });
            if (dotsWrap) dotsWrap.querySelectorAll("button").forEach(function (el, i) {
              el.classList.toggle("on", i === active);
            });
          }
          function select(i) {
            active = i; paused = true; update();
            clearTimeout(resumeTimer);
            resumeTimer = setTimeout(function () { paused = false; }, 8000);
          }
          stack.querySelectorAll(".tab-window").forEach(function (el) {
            el.addEventListener("click", function () {
              var i = Number(el.getAttribute("data-i"));
              select(i === active ? (active + 1) % items.length : i);
            });
          });
          if (dotsWrap) dotsWrap.querySelectorAll("button").forEach(function (el, i) {
            el.addEventListener("click", function () { select(i); });
          });
          stack.addEventListener("mouseenter", function () { hovered = true; });
          stack.addEventListener("mouseleave", function () { hovered = false; });
          if ("IntersectionObserver" in window) {
            new IntersectionObserver(function (es) {
              es.forEach(function (e) { onScreen = e.isIntersecting; });
            }, { threshold: .2 }).observe(stack);
          } else onScreen = true;
          update();
          addEventListener("resize", update);
          setInterval(function () {
            if (paused || hovered || !onScreen || document.hidden ||
                document.documentElement.classList.contains("animations-paused") ||
                matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            active = (active + 1) % items.length; update();
          }, 7000);
        });
