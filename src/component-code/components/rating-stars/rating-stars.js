/* Code JS for: [data-rating] .rating-stars */
        /* Rating stars: Restaurants RatingStars behaviour.
           Ten stars, peek wave on hover or press-drag, release
           commits, tap cycle full to half to clear, committed
           star pops to 1.3 over 300ms. */
        document.querySelectorAll("[data-rating]").forEach(function (group) {
          var stars = Array.prototype.slice.call(group.querySelectorAll("[data-rating-star]"));
          var note = group.parentElement.querySelector("[data-rating-note]");
          var value = 8.5, hover = null, settled = false, pressing = null;
          var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          function isExact(a, b) { return Math.abs(a - b) < 0.001; }
          function render() {
            var previewing = hover !== null && !settled;
            var shown = previewing ? hover : value;
            stars.forEach(function (s, i) {
              var n = i + 1;
              var isFull = shown >= n - 0.001;
              var isHalf = !previewing && !isFull && shown > n - 1 + 0.001 && shown < n - 0.001;
              var isTopFull = isExact(value, n), isTopHalf = isExact(value, n - 0.5);
              var fill = s.querySelector(".rating-star-fill");
              if (fill) fill.style.clipPath = isFull ? "inset(0 0 0 0)" : (isHalf ? "inset(0 50% 0 0)" : "inset(0 100% 0 0)");
              var glyph = s.querySelector(".rating-star-glyph");
              if (glyph) glyph.style.filter = (isFull || isHalf) ? "drop-shadow(0 2px 4px rgba(245, 179, 1, 0.18))" : "none";
              var lift = s.querySelector(".rating-star-lift");
              if (lift) {
                var lifted = previewing && !reduce && hover !== null && n <= hover;
                lift.style.transform = lifted
                  ? "translateY(" + (-6 * Math.max(0.25, 1 - (hover - n) * 0.22)) + "px) scale(" + (n === hover ? 1.15 : 1) + ")"
                  : "translateY(0px) scale(1)";
              }
              s.setAttribute("aria-checked", (isTopFull || isTopHalf) ? "true" : "false");
              s.setAttribute("aria-label", isTopFull
                ? "Rated " + n + " out of 10, tap again for a half star"
                : isTopHalf ? "Rated " + (n - 0.5) + " out of 10, tap again to clear"
                : "Rate " + n + " out of 10");
            });
            if (note) note.textContent = value ? value + " / 10" : "";
            group.setAttribute("data-rating-value", String(value));
          }
          function setHover(n) {
            if (n === hover) return;
            hover = n;
            if (n !== null) settled = false;
            render();
          }
          function starAt(x, y) {
            var best = null, bestDist = Infinity, bestDy = Infinity;
            stars.forEach(function (el, i) {
              var r = el.getBoundingClientRect();
              var dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height / 2);
              var dist = dx * dx + dy * dy;
              if (dist < bestDist) { bestDist = dist; bestDy = Math.abs(dy); best = i + 1; }
            });
            return bestDy > 48 ? null : best;
          }
          function commitTap(n) {
            if (isExact(value, n)) value = n - 0.5;
            else if (isExact(value, n - 0.5)) value = 0;
            else value = n;
            settled = true;
            render();
            var glyph = stars[n - 1] && stars[n - 1].querySelector(".rating-star-glyph");
            if (glyph && !reduce && glyph.animate) {
              glyph.getAnimations().forEach(function (a) { a.cancel(); });
              glyph.animate([
                { transform: "scale(1)", easing: "cubic-bezier(0.23, 1, 0.32, 1)" },
                { transform: "scale(1.3)", offset: 0.35, easing: "cubic-bezier(0.23, 1, 0.32, 1)" },
                { transform: "scale(1)" }
              ], { duration: 300 });
            }
          }
          group.addEventListener("pointerdown", function (e) {
            e.stopPropagation();
            if (!e.isPrimary || e.button !== 0 || pressing !== null) return;
            try { group.setPointerCapture(e.pointerId); } catch (err) {}
            pressing = e.pointerId;
            setHover(starAt(e.clientX, e.clientY));
          });
          group.addEventListener("pointermove", function (e) {
            e.stopPropagation();
            if (pressing !== null && e.pointerId !== pressing) return;
            if (pressing === null && e.pointerType !== "mouse") return;
            setHover(starAt(e.clientX, e.clientY));
          });
          group.addEventListener("pointerup", function (e) {
            e.stopPropagation();
            if (pressing === null || e.pointerId !== pressing) return;
            pressing = null;
            if (hover !== null) commitTap(hover);
            if (e.pointerType !== "mouse") setHover(null); else render();
          });
          group.addEventListener("pointercancel", function (e) {
            e.stopPropagation();
            if (e.pointerId !== pressing) return;
            pressing = null; setHover(null);
          });
          group.addEventListener("pointerleave", function () {
            if (pressing === null) setHover(null);
          });
          stars.forEach(function (s, i) {
            s.addEventListener("click", function (e) { if (e.detail === 0) commitTap(i + 1); });
          });
          render();
        });
