/* Code JS for: .dropdown-specimen */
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
