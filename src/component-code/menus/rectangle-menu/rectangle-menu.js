/* Code JS for: .pill-menu */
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
      /* The header-menu pill is the GitHub dropdown, not a
         specimen: its button must not become a pill item. */
      document.querySelectorAll(".pill-menu:not(.header-menu)").forEach(function (menu) {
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
