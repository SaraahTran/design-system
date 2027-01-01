/* Code JS for: .compare-range */
        /* Before / after compare slider */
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
