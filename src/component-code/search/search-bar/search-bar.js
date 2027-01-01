/* Code JS for: .std-search-bar .std-search-toggle */
      /* ---------- Search demos ---------- */
      /* Search: the icon toggles the bar, closing clears the
         text. The clear x inside each bar empties the text and
         the bar stays open. The reveal rolls down/up on the
         dropdown motion token (height + opacity, overflow
         hidden while rolling); reduced motion is instant. */
      var stdToggle = document.getElementById("std-search-toggle");
      var stdWrap = document.getElementById("std-search-wrap");
      var stdField = document.getElementById("std-search-field");
      if (stdToggle && stdWrap && stdField) {
        var stdIconSearch = stdToggle.querySelector(".std-icon-search");
        var stdIconClose = stdToggle.querySelector(".std-icon-close");
        var searchRoll = null;
        stdToggle.addEventListener("click", function () {
          var open = stdToggle.getAttribute("aria-expanded") === "true";
          if (open) {
            stdField.value = "";
            stdField.dispatchEvent(new Event("input", { bubbles: true }));
          }
          stdToggle.setAttribute("aria-expanded", open ? "false" : "true");
          stdToggle.setAttribute("aria-label", open ? "Open search" : "Close search");
          if (stdIconSearch) stdIconSearch.toggleAttribute("hidden", !open);
          if (stdIconClose) stdIconClose.toggleAttribute("hidden", open);
          var reduce = window.matchMedia &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          if (reduce || !stdWrap.animate) {
            stdWrap.hidden = open;
          } else {
            if (searchRoll) searchRoll.cancel();
            if (!open) stdWrap.hidden = false;
            var style = getComputedStyle(document.documentElement);
            var duration = parseFloat(
              style.getPropertyValue("--motion-dropdown-duration")) || 300;
            var easing = style.getPropertyValue("--motion-dropdown-easing").trim() ||
              "cubic-bezier(.22,1,.36,1)";
            var full = stdWrap.offsetHeight;
            stdWrap.style.overflow = "hidden";
            searchRoll = stdWrap.animate(
              [{ height: (open ? full : 0) + "px", opacity: open ? 1 : 0 },
               { height: (open ? 0 : full) + "px", opacity: open ? 0 : 1 }],
              { duration: duration, easing: easing }
            );
            searchRoll.onfinish = searchRoll.oncancel = function () {
              if (open && stdToggle.getAttribute("aria-expanded") === "false")
                stdWrap.hidden = true;
              stdWrap.style.overflow = "";
              searchRoll = null;
            };
          }
          if (!open) stdField.focus();
        });
      }
      document.querySelectorAll("[data-std-clear]").forEach(function (clearBtn) {
        var bar = clearBtn.closest(".std-search-bar");
        var field = bar ? bar.querySelector("input") : null;
        if (!field) return;
        field.addEventListener("input", function () { clearBtn.hidden = field.value === ""; });
        clearBtn.addEventListener("click", function () {
          field.value = "";
          clearBtn.hidden = true;
          field.focus();
        });
      });
