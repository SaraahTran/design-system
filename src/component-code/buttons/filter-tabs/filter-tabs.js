/* Code JS for: .tab-gradient .tab */
      /* Gradient filter tabs: clicking one fills it solid and returns
         the others to the gradient outline */
      var gradientTabs = document.querySelectorAll("#demo-tabs-gradient .tab-gradient");
      gradientTabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
          gradientTabs.forEach(function (other) {
            other.setAttribute("aria-pressed", other === tab ? "true" : "false");
          });
        });
      });

      /* Solid filter tabs toggle on tap */
      var btnTabs = document.querySelectorAll("#demo-tabs-solid .tab");
      btnTabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
          tab.setAttribute("aria-pressed", tab.getAttribute("aria-pressed") === "true" ? "false" : "true");
        });
      });
