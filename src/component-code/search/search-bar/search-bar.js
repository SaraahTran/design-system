/* Search: the icon toggles the bar, closing clears the
         text. The clear x inside each bar empties the text and
         the bar stays open. */
      var stdToggle = document.getElementById("std-search-toggle");
      var stdWrap = document.getElementById("std-search-wrap");
      var stdField = document.getElementById("std-search-field");
      if (stdToggle && stdWrap && stdField) {
        var stdIconSearch = stdToggle.querySelector(".std-icon-search");
        var stdIconClose = stdToggle.querySelector(".std-icon-close");
        stdToggle.addEventListener("click", function () {
          var open = stdToggle.getAttribute("aria-expanded") === "true";
          if (open) {
            stdField.value = "";
            stdField.dispatchEvent(new Event("input", { bubbles: true }));
          }
          stdToggle.setAttribute("aria-expanded", open ? "false" : "true");
          stdToggle.setAttribute("aria-label", open ? "Open search" : "Close search");
          stdWrap.hidden = open;
          if (stdIconSearch) stdIconSearch.toggleAttribute("hidden", !open);
          if (stdIconClose) stdIconClose.toggleAttribute("hidden", open);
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

      /* ---------- Dropdown component specimen ----------
         Drops down with the dropdown motion token
         (--motion-dropdown-duration / --motion-dropdown-easing,
         300ms cubic-bezier(.22,1,.36,1)): height and opacity
         roll, read live from the token so the token is the
         one source; reduced motion keeps the instant toggle. */
      var dropdownToggle = document.getElementById("dropdown-toggle");
      if (dropdownToggle) {
        dropdownToggle.addEventListener("click", function () {
          var expanded = dropdownToggle.getAttribute("aria-expanded") === "true";
          var panel = document.getElementById(dropdownToggle.getAttribute("aria-controls"));
          dropdownToggle.setAttribute("aria-expanded", expanded ? "false" : "true");
          if (!panel || panel.dataset.rolling) return;
          var reduce = window.matchMedia &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          if (reduce || !panel.animate) { panel.hidden = expanded; return; }
          panel.dataset.rolling = "1";
          if (!expanded) panel.hidden = false;
          var style = getComputedStyle(document.documentElement);
          var duration = parseFloat(
            style.getPropertyValue("--motion-dropdown-duration")) || 300;
          var easing = style.getPropertyValue("--motion-dropdown-easing").trim() ||
            "cubic-bezier(.22,1,.36,1)";
          var from = expanded ? panel.scrollHeight : 0;
          var to = expanded ? 0 : panel.scrollHeight;
          panel.style.overflow = "hidden";
          var anim = panel.animate(
            [{ height: from + "px", opacity: expanded ? 1 : 0 },
             { height: to + "px", opacity: expanded ? 0 : 1 }],
            { duration: duration, easing: easing }
          );
          anim.onfinish = anim.oncancel = function () {
            if (expanded) panel.hidden = true;
            panel.style.overflow = "";
            delete panel.dataset.rolling;
          };
        });
      }

      /* ---------- Tabs component specimen ----------
         One selected per group. The selected pill is a single
         indicator that slides between tabs (Watchlist animation):
         translateX to the selected tab's left edge, scaleX to its
         width, transform-origin left centre, transform only.
         The Watched / Want to watch panes crossfade with a soft
         slide in the direction of travel; panes are stacked, so
         nothing jumps. Colours come from CSS and switch with the
         mode (light in light mode, Watchlist dark in dark mode). */
      document.querySelectorAll(".pill-tabs").forEach(function (group) {
        var tabs = Array.prototype.slice.call(group.querySelectorAll("button"));
        var indicator = group.querySelector(".pill-tab-indicator");
        function placeIndicator() {
          if (!indicator || !tabs.length) return;
          var selected = group.querySelector('button[aria-selected="true"]') || tabs[0];
          var first = tabs[0];
          if (!selected || !first.offsetWidth) return;
          indicator.style.width = first.offsetWidth + "px";
          indicator.style.transform =
            "translateX(" + selected.offsetLeft + "px) scaleX(" +
            (selected.offsetWidth / first.offsetWidth) + ")";
          indicator.style.opacity = "1";
        }
        placeIndicator();
        requestAnimationFrame(function () { group.classList.add("is-ready"); });
