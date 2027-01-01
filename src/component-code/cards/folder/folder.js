/* Code JS for: [data-folder] .mini-folder */
        document.querySelectorAll("[data-folder]").forEach(function (folder) {
          folder.addEventListener("click", function () {
            var open = folder.getAttribute("data-open") === "true";
            folder.setAttribute("data-open", open ? "false" : "true");
            folder.setAttribute("aria-expanded", open ? "false" : "true");
          });
        });
