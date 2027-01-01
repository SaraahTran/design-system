/* Code JS for: .weather-scrub-range .compare-range .day-slider-input */
        /* Slider types */
        document.querySelectorAll("[data-weather-scrub]").forEach(function (wrap) {
          var range = wrap.querySelector(".weather-scrub-range");
          var tempEl = wrap.querySelector("[data-scrub-temp]");
          var timeEl = wrap.querySelector("[data-scrub-time]");
          var temps = [17,16,16,17,19,21,23,25,27,28,29,29,28,27,26,24,22,21,20,19,18,18,17,17];
          function sync() {
            var h = Number(range.value);
            tempEl.textContent = temps[h] + "°";
            timeEl.textContent = (h % 12 === 0 ? 12 : h % 12) + " " + (h < 12 ? "AM" : "PM");
          }
          range.addEventListener("input", sync); sync();
        });
        document.querySelectorAll("[data-compare]").forEach(function (wrap) {
          var range = wrap.querySelector(".compare-range");
          var before = wrap.querySelector("[data-compare-before]");
          var line = wrap.querySelector("[data-compare-line]");
          function sync() {
            before.style.clipPath = "inset(0 " + (100 - Number(range.value)) + "% 0 0)";
            line.style.left = range.value + "%";
          }
          range.addEventListener("input", sync); sync();
        });
        document.querySelectorAll(".day-slider-demo .day-slider-input").forEach(function (range) {
          var label = range.closest(".day-slider-demo").querySelector("[data-day-label]");
          range.addEventListener("input", function () { label.textContent = "Day " + range.value; });
        });


/* Code JS for: .m3-slider */
        /* Sliders: single + range */
        document.querySelectorAll(".m3-slider").forEach(function (root) {
          var min = Number(root.dataset.min || 0);
          var max = Number(root.dataset.max || 100);
          var handles = Array.prototype.slice.call(
            root.querySelectorAll(".m3-slider-handle"));
          var active = root.querySelector(".m3-slider-active");
          var values = handles.map(function (h, i) {
            return Number(i === 0 ? root.dataset.value
              : root.dataset.value2);
          });
          var block = root.closest(".m3-slider-block");
          function pct(v) { return ((v - min) / (max - min)) * 100; }
          function render() {
            handles.forEach(function (h, i) {
              h.style.left = pct(values[i]) + "%";
              h.setAttribute("aria-valuenow", String(values[i]));
              var bubble = h.querySelector(".m3-slider-bubble");
              if (bubble) bubble.textContent = String(values[i]);
            });
            if (active) {
              if (handles.length === 1) {
                active.style.left = "0%";
                active.style.width = pct(values[0]) + "%";
              } else {
                active.style.left = pct(values[0]) + "%";
                active.style.width =
                  (pct(values[1]) - pct(values[0])) + "%";
              }
            }
            if (block) {
              var single = block.querySelector("[data-slider-value]");
              if (single) single.textContent = String(values[0]);
              var range = block.querySelector("[data-range-value]");
              if (range) range.textContent =
                "$" + values[0] + " – $" + values[1];
            }
          }
          function setValue(i, v) {
            v = Math.round(Math.max(min, Math.min(max, v)));
            if (handles.length === 2) {
              if (i === 0) v = Math.min(v, values[1]);
              else v = Math.max(v, values[0]);
            }
            values[i] = v;
            render();
          }
          function valueFromEvent(e) {
            var rect = root.getBoundingClientRect();
            var ratio = (e.clientX - rect.left) / rect.width;
            return min + Math.max(0, Math.min(1, ratio)) * (max - min);
          }
          function nearestHandle(v) {
            if (handles.length === 1) return 0;
            return Math.abs(v - values[0]) <= Math.abs(v - values[1])
              ? 0 : 1;
          }
          var dragIndex = null;
          root.addEventListener("pointerdown", function (e) {
            var v = valueFromEvent(e);
            dragIndex = nearestHandle(v);
            root.setPointerCapture(e.pointerId);
            handles[dragIndex].classList.add("is-dragging");
            setValue(dragIndex, v);
            e.preventDefault();
          });
          root.addEventListener("pointermove", function (e) {
            if (dragIndex === null) return;
            setValue(dragIndex, valueFromEvent(e));
          });
          function endSlide() {
            if (dragIndex !== null)
              handles[dragIndex].classList.remove("is-dragging");
            dragIndex = null;
          }
          root.addEventListener("pointerup", endSlide);
          root.addEventListener("pointercancel", endSlide);
          handles.forEach(function (h, i) {
            h.addEventListener("keydown", function (e) {
              var step = e.shiftKey ? 10 : 1;
              if (e.key === "ArrowRight" || e.key === "ArrowUp") {
                setValue(i, values[i] + step); e.preventDefault();
              } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
                setValue(i, values[i] - step); e.preventDefault();
              } else if (e.key === "Home") {
                setValue(i, min); e.preventDefault();
              } else if (e.key === "End") {
                setValue(i, max); e.preventDefault();
              }
            });
          });
          render();
        });
