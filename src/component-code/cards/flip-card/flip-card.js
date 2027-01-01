/* Code JS for: [data-flight-flip] .flight-flip-demo */
        /* Flip Card: Travel FlipFlightCard behaviour. Tap flips
           front to boarding-pass back and back again, stub tears
           mid-flip at 380ms, a swipe over 12px does not flip. */
        document.querySelectorAll("[data-flight-flip]").forEach(function (card) {
          var inner = card.querySelector("[data-flight-inner]");
          var front = card.querySelector("[data-flight-front]");
          var back = card.querySelector("[data-flight-back]");
          var stub = card.querySelector("[data-pass-stub]");
          var flipped = false, downX = null, tearTimer = null;
          function flip() {
            if (tearTimer) clearTimeout(tearTimer);
            if (!flipped) {
              tearTimer = setTimeout(function () {
                if (stub) { stub.classList.remove("stub-tear"); void stub.offsetWidth; stub.classList.add("stub-tear"); }
              }, 380);
            }
            flipped = !flipped;
            inner.classList.toggle("flipped", flipped);
            card.setAttribute("aria-pressed", flipped ? "true" : "false");
            card.setAttribute("aria-label", flipped
              ? "Flip Card boarding pass, Melbourne to Sydney. Tap to flip back to the front."
              : "Flip Card front, Melbourne to Sydney, 1 Jan 2026. Tap to flip to the boarding pass.");
            front.setAttribute("aria-hidden", flipped ? "true" : "false");
            back.setAttribute("aria-hidden", flipped ? "false" : "true");
            card.setAttribute("data-flipped", flipped ? "true" : "false");
          }
          card.addEventListener("pointerdown", function (e) { downX = e.clientX; });
          card.addEventListener("click", function (e) {
            if (downX !== null && Math.abs(e.clientX - downX) > 12) return;
            flip();
          });
        });
