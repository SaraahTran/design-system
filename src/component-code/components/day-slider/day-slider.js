/* Code JS for: .day-slider-input */
        /* Day slider */
        document.querySelectorAll(".day-slider-demo .day-slider-input").forEach(function (range) {
          var label = range.closest(".day-slider-demo").querySelector("[data-day-label]");
          range.addEventListener("input", function () { label.textContent = "Day " + range.value; });
        });
