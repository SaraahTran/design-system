/* Code JS for: .weather-scrub-range */
        /* Weather scrub slider */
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
