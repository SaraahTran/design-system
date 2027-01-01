/* Code JS for: .filter-tag */
      /* Filter tag samples toggle selected on tap, like the
         Recipes/Restaurants/GeoGuessr filter pills. */
      document.querySelectorAll("#tags .filter-tag").forEach(function (tag) {
        tag.addEventListener("click", function () {
          var selected = tag.classList.toggle("is-selected");
          tag.setAttribute("aria-pressed", selected ? "true" : "false");
        });
      });
