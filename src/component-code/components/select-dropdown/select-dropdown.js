/* Code JS for: .select-dropdown */
      /* ---------- Select Dropdown specimen ---------- (Sarah, 1 Jan 2027)
         The selecting kind: tap the trigger to open the panel,
         tap an option to select it (the trigger shows it, the
         option keeps its highlight, left bar and tick, and a
         clear x appears in the trigger to remove it). Arrow
         keys move the highlight, Enter/Space selects, Escape
         closes, tapping outside closes. The panel rolls on
         the dropdown motion token read live, reduced motion
         keeps the instant toggle. */
      document.querySelectorAll(".select-dropdown").forEach(function (root) {
        var trigger = root.querySelector(".select-dropdown-trigger");
        var panel = root.querySelector(".select-dropdown-panel");
        var value = root.querySelector(".select-dropdown-value");
        var clearBtn = root.querySelector(".select-dropdown-clear");
        var options = Array.prototype.slice.call(
          root.querySelectorAll(".select-dropdown-option"));
        if (!trigger || !panel || !value || !options.length) return;
        var placeholder = value.textContent;
        /* The specimen starts open to show the panel; only a
           panel the person opened themselves closes on an
           outside tap, so navigating here never hides it. */
        var interacted = false;
        var activeIndex = 0;
        options.forEach(function (option, i) {
          if (option.classList.contains("is-active")) activeIndex = i;
        });
        function setActive(index, scroll) {
          activeIndex = Math.max(0, Math.min(options.length - 1, index));
          options.forEach(function (option, i) {
            option.classList.toggle("is-active", i === activeIndex);
          });
          trigger.setAttribute("aria-activedescendant", options[activeIndex].id);
          if (scroll) options[activeIndex].scrollIntoView({ block: "nearest" });
        }
        var rollAnim = null;
        function roll(open) {
          var reduce = window.matchMedia &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          if (reduce || !panel.animate) { panel.hidden = !open; return; }
          if (rollAnim) rollAnim.cancel();
          if (open) panel.hidden = false;
          var style = getComputedStyle(document.documentElement);
          var duration = parseFloat(
            style.getPropertyValue("--motion-dropdown-duration")) || 300;
          var easing = style.getPropertyValue("--motion-dropdown-easing").trim() ||
            "cubic-bezier(.22,1,.36,1)";
          /* offsetHeight is the panel's full height incl.
             border; overflow hidden while rolling so the
             options roll with the panel instead of spilling
             out at full height straight away. */
          var full = panel.offsetHeight;
          var from = open ? 0 : full;
          var to = open ? full : 0;
          panel.style.overflow = "hidden";
          rollAnim = panel.animate(
            [{ height: from + "px", opacity: open ? 0 : 1 },
             { height: to + "px", opacity: open ? 1 : 0 }],
            { duration: duration, easing: easing }
          );
          rollAnim.onfinish = rollAnim.oncancel = function () {
            if (!open && !root.classList.contains("is-open"))
              panel.hidden = true;
            panel.style.overflow = "";
            rollAnim = null;
          };
        }
        function setOpen(open) {
          root.classList.toggle("is-open", open);
          trigger.setAttribute("aria-expanded", open ? "true" : "false");
          if (open) setActive(activeIndex, true);
          roll(open);
        }
        function isOpen() { return root.classList.contains("is-open"); }
        function select(option) {
          options.forEach(function (other) {
            other.setAttribute("aria-selected", other === option ? "true" : "false");
          });
          value.textContent = option.querySelector(
            ".select-dropdown-option-text").textContent;
          value.classList.remove("is-placeholder");
          root.classList.add("has-value");
          if (clearBtn) clearBtn.hidden = false;
          setActive(options.indexOf(option), false);
          setOpen(false);
          trigger.focus();
        }
        trigger.addEventListener("click", function () {
          interacted = true; setOpen(!isOpen());
        });
        options.forEach(function (option, i) {
          option.addEventListener("click", function () { select(option); });
          option.addEventListener("pointerenter", function () { setActive(i, false); });
        });
        if (clearBtn) clearBtn.addEventListener("click", function () {
          options.forEach(function (option) {
            option.setAttribute("aria-selected", "false");
          });
          value.textContent = placeholder;
          value.classList.add("is-placeholder");
          root.classList.remove("has-value");
          clearBtn.hidden = true;
          setActive(0, false);
          trigger.focus();
        });
        root.addEventListener("keydown", function (e) {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            if (!isOpen()) { interacted = true; setOpen(true); return; }
            setActive(activeIndex + (e.key === "ArrowDown" ? 1 : -1), true);
          } else if (e.key === "Home" && isOpen()) {
            e.preventDefault(); setActive(0, true);
          } else if (e.key === "End" && isOpen()) {
            e.preventDefault(); setActive(options.length - 1, true);
          } else if ((e.key === "Enter" || e.key === " ") && isOpen() &&
                     document.activeElement === trigger) {
            e.preventDefault(); select(options[activeIndex]);
          } else if (e.key === "Escape" && isOpen()) {
            e.preventDefault(); setOpen(false); trigger.focus();
          } else if (e.key === "Tab" && isOpen()) {
            setOpen(false);
          }
        });
        document.addEventListener("click", function (e) {
          if (interacted && isOpen() && !root.contains(e.target)) setOpen(false);
        });
      });
