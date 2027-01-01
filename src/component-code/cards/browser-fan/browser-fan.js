/* Browser Window: manual scroll inside, auto-scroll in view
           after a 2 second hold at the top (portfolio standard),
           pause on hover or touch, reload restarts. */
        document.querySelectorAll("[data-bw-page]").forEach(function (page) {
          var win = page.closest(".browser-window");
          var timer = null, raf = null, start = 0, from = 0, dur = 0, paused = false;
          function stopAuto() { if (raf) cancelAnimationFrame(raf); raf = null; if (timer) clearTimeout(timer); timer = null; }
          function step(now) {
            if (paused) { raf = null; return; }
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

        /* Browser Tab Fan: portfolio tabPose exact. */
        document.querySelectorAll("[data-tab-stack]").forEach(function (stack) {
          var items = [
            ["Better Connected", "linear-gradient(135deg,#BCB9E0,#F1A9C1)"],
            ["Marketing Campaigns", "linear-gradient(135deg,#F1A9C1,#FFD37D)"],
            ["Articles", "linear-gradient(135deg,#9ED0FF,#BCB9E0)"],
            ["Banker", "linear-gradient(135deg,#D5DA6D,#9ED0FF)"],
            ["Case Studies", "linear-gradient(135deg,#FD9E65,#F1A9C1)"]
          ];
          var active = 0;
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
          function render() {
            stack.innerHTML = items.map(function (it, i) {
              var q = pose(i - active);
              return '<button type="button" class="tab-window' + (i === active ? " front" : "") + '" data-i="' + i +
                '" aria-label="' + it[0] + ', bring to front" style="transform:translate(' + q.x + "px," + q.y + "px) rotate(" + q.r + "deg) scale(" + q.sc + ");opacity:" + q.op + ";z-index:" + q.z + ";pointer-events:" + (q.op ? "auto" : "none") +
                '"><span class="tab-bar"><span class="tab-icon">' + it[0][0] + "</span>" + it[0] + '<i aria-hidden="true">&#8599;</i></span><span class="ds-tab-body" style="background:' + it[1] + '"></span></button>';
            }).join("");
            stack.querySelectorAll(".tab-window").forEach(function (el) {
              el.addEventListener("click", function () { active = Number(el.getAttribute("data-i")); render(); });
            });
            if (dotsWrap) {
              dotsWrap.innerHTML = items.map(function (it, i) {
                return '<button type="button" aria-label="Show ' + it[0] + '"' + (i === active ? ' class="on"' : "") + "></button>";
              }).join("");
              dotsWrap.querySelectorAll("button").forEach(function (el, i) {
                el.addEventListener("click", function () { active = i; render(); });
              });
            }
          }
          render();
          addEventListener("resize", render);
        });
