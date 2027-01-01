/* Code JS for: .ds-date-sheet [data-date-sheet] */
        /* Date Picker: full Select date sheet, Dashboard picker
           values. Month and year lists scroll, the centred row
           is selected, Cancel returns to the confirmed month,
           OK confirms. */
        document.querySelectorAll("[data-date-sheet]").forEach(function (sheet) {
          var monthList = sheet.querySelector("[data-date-months]");
          var yearList = sheet.querySelector("[data-date-years]");
          var status = sheet.querySelector("[data-date-status]");
          var months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
          var confirmed = { month: 0, year: 2027 };
          var pending = { month: confirmed.month, year: confirmed.year };
          function buttons(list) { return Array.prototype.slice.call(list.querySelectorAll("button")); }
          function render() {
            buttons(monthList).forEach(function (b) {
              b.setAttribute("aria-pressed", Number(b.getAttribute("data-date-month-option")) === pending.month ? "true" : "false");
            });
            buttons(yearList).forEach(function (b) {
              b.setAttribute("aria-pressed", Number(b.getAttribute("data-date-year-option")) === pending.year ? "true" : "false");
            });
            sheet.setAttribute("data-date-pending", months[pending.month] + " " + pending.year);
          }
          function centre(list, btn, smooth) {
            if (!btn) return;
            var top = btn.offsetTop - (list.clientHeight - btn.offsetHeight) / 2;
            if (list.scrollTo) list.scrollTo({ top: top, behavior: smooth ? "smooth" : "auto" });
            else list.scrollTop = top;
          }
          function centrePending(smooth) {
            centre(monthList, monthList.querySelector("[aria-pressed='true']"), smooth);
            centre(yearList, yearList.querySelector("[aria-pressed='true']"), smooth);
          }
          buttons(monthList).forEach(function (b) {
            b.addEventListener("click", function () {
              pending.month = Number(b.getAttribute("data-date-month-option"));
              render(); centre(monthList, b, true);
            });
          });
          buttons(yearList).forEach(function (b) {
            b.addEventListener("click", function () {
              pending.year = Number(b.getAttribute("data-date-year-option"));
              render(); centre(yearList, b, true);
            });
          });
          [[monthList, "month", "data-date-month-option"], [yearList, "year", "data-date-year-option"]].forEach(function (cfg) {
            var list = cfg[0], key = cfg[1], attr = cfg[2], timer = null;
            list.addEventListener("scroll", function () {
              window.clearTimeout(timer);
              timer = window.setTimeout(function () {
                if (!list.offsetParent) return;
                var centreY = list.scrollTop + list.clientHeight / 2;
                var best = null, bestDist = Infinity;
                buttons(list).forEach(function (b) {
                  var d = Math.abs((b.offsetTop + b.offsetHeight / 2) - centreY);
                  if (d < bestDist) { bestDist = d; best = b; }
                });
                if (best && pending[key] !== Number(best.getAttribute(attr))) {
                  pending[key] = Number(best.getAttribute(attr));
                  render();
                }
              }, 120);
            }, { passive: true });
          });
          sheet.querySelector("[data-date-cancel]").addEventListener("click", function () {
            pending = { month: confirmed.month, year: confirmed.year };
            render(); centrePending(true);
            if (status) status.textContent = months[confirmed.month] + " " + confirmed.year + " selected";
          });
          sheet.querySelector("[data-date-ok]").addEventListener("click", function () {
            confirmed = { month: pending.month, year: pending.year };
            render(); centrePending(true);
            sheet.setAttribute("data-date-selected", months[confirmed.month] + " " + confirmed.year);
            if (status) status.textContent = months[confirmed.month] + " " + confirmed.year + " selected";
          });
          render();
          sheet.setAttribute("data-date-selected", months[confirmed.month] + " " + confirmed.year);
          if ("IntersectionObserver" in window) {
            new IntersectionObserver(function (entries) {
              entries.forEach(function (en) { if (en.isIntersecting) centrePending(false); });
            }, { threshold: 0.2 }).observe(sheet);
          } else centrePending(false);
          window.addEventListener("resize", function () { centrePending(false); });
        });
