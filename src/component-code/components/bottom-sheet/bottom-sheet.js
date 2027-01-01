/* Code JS for: [data-sheet-open] .m3-sheet */
        /* Bottom sheet */
        var sheet = document.getElementById("bottom-sheet");
        var scrim = document.getElementById("sheet-scrim");
        var sheetOpen = document.getElementById("sheet-open");
        var lastFocus = null;
        function openSheet() {
          if (!sheet || !scrim) return;
          lastFocus = document.activeElement;
          sheet.hidden = false; scrim.hidden = false;
          sheet.style.transform = "";
          requestAnimationFrame(function () {
            sheet.classList.add("is-open");
            scrim.classList.add("is-open");
            var first = sheet.querySelector(".m3-sheet-action");
            if (first) first.focus();
          });
        }
        function closeSheet() {
          if (!sheet || !scrim) return;
          sheet.classList.remove("is-open");
          scrim.classList.remove("is-open");
          sheet.style.transform = "";
          setTimeout(function () {
            if (!sheet.classList.contains("is-open")) {
              sheet.hidden = true; scrim.hidden = true;
            }
          }, 320);
          if (lastFocus && lastFocus.focus) lastFocus.focus();
        }
        if (sheetOpen) sheetOpen.addEventListener("click", openSheet);
        if (scrim) scrim.addEventListener("click", closeSheet);
        if (sheet) {
          sheet.querySelectorAll("[data-sheet-close]").forEach(function (b) {
            b.addEventListener("click", closeSheet);
          });
          document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && !sheet.hidden) closeSheet();
          });
          /* Drag down to dismiss */
          var dragZone = document.getElementById("sheet-drag");
          var dragStartY = null, dragDy = 0;
          if (dragZone) {
            dragZone.addEventListener("pointerdown", function (e) {
              dragStartY = e.clientY; dragDy = 0;
              dragZone.setPointerCapture(e.pointerId);
              sheet.style.transition = "none";
            });
            dragZone.addEventListener("pointermove", function (e) {
              if (dragStartY === null) return;
              dragDy = Math.max(0, e.clientY - dragStartY);
              sheet.style.transform =
                "translate(-50%, " + dragDy + "px)";
            });
            function endDrag() {
              if (dragStartY === null) return;
              sheet.style.transition = "";
              if (dragDy > 90) closeSheet();
              else sheet.style.transform = "";
              dragStartY = null; dragDy = 0;
            }
            dragZone.addEventListener("pointerup", endDrag);
            dragZone.addEventListener("pointercancel", endDrag);
          }
        }
