/* ResizeObserver alone tracks the group (window resize
           included); a second window listener only duplicated
           the same layout reads on every resize frame */
        if (window.ResizeObserver) new ResizeObserver(placeIndicator).observe(group);
        else window.addEventListener("resize", placeIndicator);
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeIndicator);
        tabs.forEach(function (tab, index) {
          tab.addEventListener("click", function () {
            var previous = group.querySelector('button[aria-selected="true"]');
            if (previous === tab) return;
            var previousIndex = tabs.indexOf(previous);
            tabs.forEach(function (other) {
              other.setAttribute("aria-selected", other === tab ? "true" : "false");
            });
            placeIndicator();
            /* Pane crossfade, only for groups whose tabs name a pane */
            if (!tab.getAttribute("data-pane")) return;
            var movingRight = index > previousIndex;
            document.querySelectorAll("[data-pane-panel]").forEach(function (pane) {
              pane.classList.remove("tab-pane-in-right", "tab-pane-in-left",
                "tab-pane-out-left", "tab-pane-out-right", "is-leaving");
              if (pane.getAttribute("data-pane-panel") === tab.getAttribute("data-pane")) {
                pane.classList.add("is-active", movingRight ? "tab-pane-in-right" : "tab-pane-in-left");
                pane.removeAttribute("aria-hidden");
              } else if (pane.classList.contains("is-active")) {
                pane.classList.remove("is-active");
                pane.classList.add("is-leaving", movingRight ? "tab-pane-out-left" : "tab-pane-out-right");
                pane.setAttribute("aria-hidden", "true");
                window.setTimeout(function () {
                  pane.classList.remove("is-leaving", "tab-pane-out-left", "tab-pane-out-right");
                }, 360);
              }
            });
          });
        });
      });

      /* ---------- Rubber segment specimen ----------
         One segment selected. On change the thumb stretches to
         span the old and new segments (thinning to scaleY 0.78),
         squashes wider and shorter as it lands, rebounds once
         and settles, ReactBits Rubber Segment motion, 0.56s.
         The thumb is absolutely positioned over the segments, so
         animating its left/width never moves the labels.
         Colours come from CSS and switch with the mode (purple
         thumb in light mode, Tabs colours in dark mode).
         Reduced motion: the thumb jumps straight into place. */
      document.querySelectorAll(".rubber-segment").forEach(function (group) {
        var segments = Array.prototype.slice.call(group.querySelectorAll("button"));
        var thumb = group.querySelector(".rubber-thumb");
        var running = null;
        function selectedSegment() {
          return group.querySelector('button[aria-checked="true"]') || segments[0];
        }
        function placeThumb() {
          var selected = selectedSegment();
          if (!thumb || !selected || !selected.offsetWidth) return;
          if (running) { running.cancel(); running = null; }
          thumb.style.left = selected.offsetLeft + "px";
          thumb.style.width = selected.offsetWidth + "px";
          thumb.style.opacity = "1";
        }
        function selectSegment(segment, focus) {
          var previous = selectedSegment();
          if (previous === segment) return;
          var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          var fromLeft = previous.offsetLeft, fromWidth = previous.offsetWidth;
          segments.forEach(function (other) {
            other.setAttribute("aria-checked", other === segment ? "true" : "false");
          });
          if (focus) segment.focus();
          placeThumb();
          if (reduce || !thumb.animate) return;
          var toLeft = segment.offsetLeft, toWidth = segment.offsetWidth;
          var stretchLeft = Math.min(fromLeft, toLeft);
          var stretchWidth = Math.max(fromLeft + fromWidth, toLeft + toWidth) - stretchLeft;
          running = thumb.animate([
            { left: fromLeft + "px", width: fromWidth + "px", transform: "scaleY(1)", offset: 0 },
            { left: stretchLeft + "px", width: stretchWidth + "px", transform: "scaleY(0.78)", offset: 0.42 },
            { left: (toLeft - toWidth * 0.04) + "px", width: (toWidth * 1.08) + "px", transform: "scaleY(0.88)", offset: 0.68 },
            { left: (toLeft + toWidth * 0.015) + "px", width: (toWidth * 0.97) + "px", transform: "scaleY(1.05)", offset: 0.85 },
            { left: toLeft + "px", width: toWidth + "px", transform: "scaleY(1)", offset: 1 }
          ], { duration: 560, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
          running.onfinish = function () { running = null; };
        }
        placeThumb();
        if (window.ResizeObserver) new ResizeObserver(placeThumb).observe(group);
        else window.addEventListener("resize", placeThumb);
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeThumb);
        segments.forEach(function (segment, index) {
          segment.addEventListener("click", function () { selectSegment(segment, false); });
          segment.addEventListener("keydown", function (event) {
            var next = null;
            if (event.key === "ArrowRight" || event.key === "ArrowDown") next = segments[(index + 1) % segments.length];
            else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = segments[(index - 1 + segments.length) % segments.length];
            else if (event.key === "Home") next = segments[0];
            else if (event.key === "End") next = segments[segments.length - 1];
            if (next) { event.preventDefault(); selectSegment(next, true); }
          });
        });
      });

      /* ---------- Pill Menu specimen ----------
         One item selected, UI Components first, as in the Skills
         Library top menu. Thumb motion copied from its
         moveNavThumb: width to the selected item, translateX to
         its left edge, stretch scaleX(1.18) scaleY(0.84) on the
         move and settle to scale 1 after 190ms; placement without
         animation (first load, resize, font load) turns the
         transition off for one frame so the thumb never slides
         in from the left. Colours come from CSS and follow the
         mode and theme. Reduced motion: no stretch or squash. */
      document.querySelectorAll(".pill-menu").forEach(function (menu) {
        var items = Array.prototype.slice.call(menu.querySelectorAll("button"));
        var thumb = menu.querySelector(".pill-menu-thumb");
        var squashTimer = null;
        function selectedItem() {
          return menu.querySelector('button[aria-pressed="true"]') || items[0];
        }
        function moveThumb(animate) {
          var selected = selectedItem();
          if (!thumb || !selected || !selected.offsetWidth) return;
          var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          if (!animate || reduce) thumb.style.transition = "none";
          thumb.style.width = selected.offsetWidth + "px";
          thumb.style.opacity = "1";
          var x = selected.offsetLeft;
          if (animate && !reduce) {
            thumb.style.transform = "translateX(" + x + "px) scaleX(1.18) scaleY(.84)";
            window.clearTimeout(squashTimer);
            squashTimer = window.setTimeout(function () {
              thumb.style.transform = "translateX(" + x + "px) scaleX(1) scaleY(1)";
            }, 190);
          } else {
            thumb.style.transform = "translateX(" + x + "px)";
            requestAnimationFrame(function () { thumb.style.transition = ""; });
          }
        }
        function selectItem(item, focus) {
          if (selectedItem() === item) return;
          items.forEach(function (other) {
            other.setAttribute("aria-pressed", other === item ? "true" : "false");
          });
          if (focus) item.focus();
          moveThumb(true);
        }
        moveThumb(false);
        if (window.ResizeObserver) new ResizeObserver(function () { moveThumb(false); }).observe(menu);
        else window.addEventListener("resize", function () { moveThumb(false); });
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { moveThumb(false); });
        items.forEach(function (item, index) {
          item.addEventListener("click", function () { selectItem(item, false); });
          item.addEventListener("keydown", function (event) {
            var next = null;
            if (event.key === "ArrowRight" || event.key === "ArrowDown") next = items[(index + 1) % items.length];
            else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = items[(index - 1 + items.length) % items.length];
            else if (event.key === "Home") next = items[0];
            else if (event.key === "End") next = items[items.length - 1];
            if (next) { event.preventDefault(); selectItem(next, true); }
          });
        });
      });

      /* ---------- Animations specimen: entrance stagger + tick ----------
         Items start visible; the entrance plays once when the
         specimen scrolls into view (and again on Replay), so
         content is never left hidden if it is interrupted.
         Tapping an item ticks it, check draws, strikethrough
         sweeps, item dims (all CSS, transform/opacity only). */
      (function () {
        var list = document.getElementById("anim-list");
        if (!list) return;
        var playPending = false;
        function play() {
          /* Never start motion while off the space: hold it until
             Sarah is back, then play it in front of her. */
          if (document.hidden) { playPending = true; return; }
          playPending = false;
          list.classList.remove("play");
          void list.offsetWidth;
          list.classList.add("play");
        }
        document.addEventListener("visibilitychange", function () {
          if (!document.hidden && playPending) play();
        });
        if ("IntersectionObserver" in window) {
          var seen = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                play();
                if (!playPending) seen.disconnect();
              }
            });
          }, { threshold: 0.3 });
          seen.observe(list);
        } else {
          play();
        }
        var replay = document.getElementById("anim-replay");
        if (replay) replay.addEventListener("click", play);
        list.querySelectorAll(".anim-item").forEach(function (item) {
          item.addEventListener("click", function () {
            item.setAttribute("aria-pressed", item.getAttribute("aria-pressed") === "true" ? "false" : "true");
          });
        });
      })();

      /* ---------- Batch update specimens (1 Jan 2027) ---------- */
      (function () {
        var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
