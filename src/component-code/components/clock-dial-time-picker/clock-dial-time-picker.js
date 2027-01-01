/* Code JS for: .time-scroll-field .time-dial .time-picker */
      /* ---------- Time pickers (added 31 Dec 2026) ----------
         Material Design 3 Expressive scroll time picker and dial
         time picker, interactive specimens. Scroll: inline
         looping hour/minute scroll fields, AM/PM period selector,
         swap to input picker for typing. Dial: tap/drag picks
         hour then minute, selectors switch editing unit, AM/PM,
         swap to input and back. Keyboard: scroll fields and dial
         are spinbutton/slider with arrow keys. Colours follow
         the header theme via CSS variables. */
      (function () {
        function pad2(n) { return (n < 10 ? "0" : "") + n; }

        function setupTimePicker(root, kind) {
          if (!root) return;
          var state = { hour: 7, minute: 0, period: "AM", unit: "hour" };
          var periodBtns = root.querySelectorAll(".time-period-btn");
          var inputs = {
            hour: root.querySelector('[data-input="hour"]'),
            minute: root.querySelector('[data-input="minute"]')
          };
          var scrollMode = root.querySelector(".time-scroll-mode");
          var dialMode = root.querySelector(".time-dial-mode");
          var inputMode = root.querySelector(".time-input-mode");
          var mainMode = scrollMode || dialMode;

          function syncPeriod() {
            periodBtns.forEach(function (btn) {
              btn.setAttribute("aria-pressed",
                btn.getAttribute("data-period") === state.period ? "true" : "false");
            });
          }
          function syncInputs() {
            if (inputs.hour) inputs.hour.value = String(state.hour);
            if (inputs.minute) inputs.minute.value = pad2(state.minute);
          }
          periodBtns.forEach(function (btn) {
            btn.addEventListener("click", function () {
              state.period = btn.getAttribute("data-period");
              syncPeriod();
            });
          });
          root.querySelectorAll("[data-mode-toggle]").forEach(function (btn) {
            btn.addEventListener("click", function () {
              var toInput = inputMode.hidden;
              inputMode.hidden = !toInput;
              mainMode.hidden = toInput;
              if (toInput) {
                syncInputs();
                if (inputs.hour) inputs.hour.focus();
              } else if (kind === "scroll") {
                centreScrollFields(false);
              }
            });
          });
          ["hour", "minute"].forEach(function (unit) {
            var input = inputs[unit];
            if (!input) return;
            input.addEventListener("change", function () {
              var value = parseInt(input.value, 10);
              if (isNaN(value)) { syncInputs(); return; }
              if (unit === "hour") {
                state.hour = Math.min(12, Math.max(1, value));
              } else {
                state.minute = Math.min(59, Math.max(0, value));
              }
              syncInputs();
              syncAll();
            });
          });

          /* ---- Scroll fields (looping) ---- */
          var ROW = 56;
          var scrollFields = {};
          function buildScrollField(unit, values, format) {
            var field = root.querySelector('[data-scroll="' + unit + '"]');
            if (!field) return;
            var copies = 3;
            var html = "";
            for (var c = 0; c < copies; c++) {
              values.forEach(function (v) {
                html += '<div class="time-scroll-row" data-value="' + v + '">' + format(v) + "</div>";
              });
            }
            field.innerHTML = html;
            scrollFields[unit] = { field: field, values: values, format: format };
            var settleTimer = null;
            field.addEventListener("scroll", function () {
              if (field.dataset.centring === "1") return;
              if (settleTimer) clearTimeout(settleTimer);
              settleTimer = setTimeout(function () { settleScrollField(unit); }, 90);
            }, { passive: true });
            field.addEventListener("click", function (e) {
              var row = e.target.closest(".time-scroll-row");
              if (!row) return;
              setUnitValue(unit, parseInt(row.getAttribute("data-value"), 10), true);
            });
            field.addEventListener("keydown", function (e) {
              var delta = 0;
              if (e.key === "ArrowDown") delta = 1;
              else if (e.key === "ArrowUp") delta = -1;
              else if (e.key === "PageDown") delta = 5;
              else if (e.key === "PageUp") delta = -5;
              else return;
              e.preventDefault();
              var list = values;
              var idx = list.indexOf(state[unit]);
              var next = list[(idx + delta % list.length + list.length) % list.length];
              setUnitValue(unit, next, true);
            });
          }
          function centreScrollField(unit, smooth) {
            var entry = scrollFields[unit];
            if (!entry) return;
            var idx = entry.values.indexOf(state[unit]);
            var target = (entry.values.length + idx) * ROW - ROW;
            entry.field.dataset.centring = "1";
            entry.field.scrollTo({ top: target, behavior: smooth ? "smooth" : "auto" });
            setTimeout(function () { entry.field.dataset.centring = ""; }, smooth ? 350 : 50);
            markSelectedRow(unit);
          }
          function centreScrollFields(smooth) {
            centreScrollField("hour", smooth);
            centreScrollField("minute", smooth);
          }
          function markSelectedRow(unit) {
            var entry = scrollFields[unit];
            if (!entry) return;
            entry.field.querySelectorAll(".time-scroll-row").forEach(function (row) {
              row.classList.toggle("is-selected",
                parseInt(row.getAttribute("data-value"), 10) === state[unit]);
            });
            entry.field.setAttribute("aria-valuenow", String(state[unit]));
            entry.field.setAttribute("aria-valuetext", entry.format(state[unit]));
          }
          function settleScrollField(unit) {
            var entry = scrollFields[unit];
            var idx = Math.round((entry.field.scrollTop + ROW) / ROW);
            var value = entry.values[((idx % entry.values.length) + entry.values.length) % entry.values.length];
            state[unit] = value;
            /* Recentre into the middle copy so looping never ends */
            centreScrollField(unit, false);
            syncInputs();
          }
          function setUnitValue(unit, value, smooth) {
            state[unit] = value;
            if (kind === "scroll") centreScrollField(unit, smooth);
            syncInputs();
            syncAll();
          }

          /* ---- Clock dial ---- */
          var dial = root.querySelector("[data-dial]");
          var selectors = root.querySelectorAll(".time-selector");
          function dialValues() {
            if (state.unit === "hour") return [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
            return [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];
          }
          function renderDial() {
            if (!dial) return;
            var size = dial.clientWidth || 256;
            var centre = size / 2;
            var radius = centre - 24;
            var values = dialValues();
            var current = state[state.unit];
            var angle = state.unit === "hour"
              ? (current % 12) * 30
              : current * 6;
            var rad = (angle - 90) * Math.PI / 180;
            var hx = centre + radius * Math.cos(rad);
            var hy = centre + radius * Math.sin(rad);
            var html = "";
            values.forEach(function (v, i) {
              var a = (i * 30 - 90) * Math.PI / 180;
              var x = centre + radius * Math.cos(a);
              var y = centre + radius * Math.sin(a);
              var label = state.unit === "hour" ? String(v) : pad2(v);
              html += '<span class="time-dial-number" style="left:' + x + "px;top:" + y + 'px">' + label + "</span>";
            });
            html += '<span class="time-dial-track" style="height:' + radius + "px;transform:rotate(" + (angle + 180) + 'deg)"></span>';
            html += '<span class="time-dial-centre"></span>';
            html += '<span class="time-dial-handle" style="left:' + hx + "px;top:" + hy + 'px">' +
              (state.unit === "hour" ? String(current) : pad2(current)) + "</span>";
            dial.innerHTML = html;
            dial.setAttribute("aria-label", state.unit === "hour" ? "Hour" : "Minute");
            dial.setAttribute("aria-valuemin", state.unit === "hour" ? "1" : "0");
            dial.setAttribute("aria-valuemax", state.unit === "hour" ? "12" : "59");
            dial.setAttribute("aria-valuenow", String(current));
            dial.setAttribute("aria-valuetext",
              state.unit === "hour" ? String(current) : pad2(current));
            selectors.forEach(function (btn) {
              var unit = btn.getAttribute("data-unit");
              btn.setAttribute("aria-pressed", unit === state.unit ? "true" : "false");
              btn.textContent = unit === "hour" ? String(state.hour) : pad2(state.minute);
            });
          }
          function dialPick(e) {
            var rect = dial.getBoundingClientRect();
            var x = e.clientX - rect.left - rect.width / 2;
            var y = e.clientY - rect.top - rect.height / 2;
            var angle = Math.atan2(y, x) * 180 / Math.PI + 90;
            if (angle < 0) angle += 360;
            if (state.unit === "hour") {
              var hour = Math.round(angle / 30) % 12;
              state.hour = hour === 0 ? 12 : hour;
            } else {
              state.minute = Math.round(angle / 6) % 60;
            }
            renderDial();
            syncInputs();
          }
          if (dial && "ResizeObserver" in window) {
            var lastDialWidth = 0;
            new ResizeObserver(function () {
              var w = dial.clientWidth;
              if (w && Math.abs(w - lastDialWidth) > 1) {
                lastDialWidth = w;
                renderDial();
              }
            }).observe(dial);
          }
          if (dial) {
            var dragging = false;
            dial.addEventListener("pointerdown", function (e) {
              dragging = true;
              dial.setPointerCapture(e.pointerId);
              dialPick(e);
              e.preventDefault();
            });
            dial.addEventListener("pointermove", function (e) {
              if (dragging) dialPick(e);
            });
            dial.addEventListener("pointerup", function () {
              if (!dragging) return;
              dragging = false;
              /* Material behaviour: after picking the hour, the
                 dial switches to minutes */
              if (state.unit === "hour") {
                state.unit = "minute";
                renderDial();
              }
            });
            dial.addEventListener("keydown", function (e) {
              var delta = 0;
              if (e.key === "ArrowRight" || e.key === "ArrowUp") delta = 1;
              else if (e.key === "ArrowLeft" || e.key === "ArrowDown") delta = -1;
              else return;
              e.preventDefault();
              if (state.unit === "hour") {
                state.hour = ((state.hour - 1 + delta + 12) % 12) + 1;
              } else {
                state.minute = (state.minute + delta + 60) % 60;
              }
              renderDial();
              syncInputs();
            });
            selectors.forEach(function (btn) {
              btn.addEventListener("click", function () {
                state.unit = btn.getAttribute("data-unit");
                renderDial();
              });
            });
            window.addEventListener("resize", renderDial);
          }

          function syncAll() {
            syncPeriod();
            if (kind === "dial") renderDial();
            if (kind === "scroll") {
              markSelectedRow("hour");
              markSelectedRow("minute");
            }
          }

          if (kind === "scroll") {
            var hours = [];
            for (var h = 1; h <= 12; h++) hours.push(h);
            var minutes = [];
            for (var m = 0; m < 60; m++) minutes.push(m);
            buildScrollField("hour", hours, function (v) { return String(v); });
            buildScrollField("minute", minutes, pad2);
            /* Centre once laid out; also when scrolled into view
               the field keeps its scroll position */
            requestAnimationFrame(function () { centreScrollFields(false); });
          }
          syncAll();
          syncInputs();
        }

        setupTimePicker(document.getElementById("scroll-time-picker"), "scroll");
        setupTimePicker(document.getElementById("dial-time-picker"), "dial");
      })();
