/* Code JS for: .rubber-segment */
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
          ], { duration: parseFloat(getComputedStyle(document.documentElement)
              .getPropertyValue("--motion-rubber-duration")) || 560,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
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
