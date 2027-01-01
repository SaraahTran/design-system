/* Code JS for: .m3-field */
        /* Text fields: floating label + email error state */
        document.querySelectorAll(".m3-field").forEach(function (field) {
          var input = field.querySelector(".m3-field-input");
          if (!input) return;
          function syncFloat() {
            field.classList.toggle("is-floating",
              document.activeElement === input || input.value.length > 0);
          }
          input.addEventListener("focus", syncFloat);
          input.addEventListener("blur", syncFloat);
          input.addEventListener("input", syncFloat);
          syncFloat();
        });
        var email = document.getElementById("field-email");
        var emailSupport = document.getElementById("field-email-support");
        if (email && emailSupport) {
          var emailField = email.closest(".m3-field");
          function validateEmail() {
            var v = email.value.trim();
            var bad = v.length > 0 && v.indexOf("@") === -1;
            if (emailField) emailField.classList.toggle("is-error", bad);
            emailSupport.classList.toggle("is-error", bad);
            emailSupport.textContent = bad
              ? "Enter a valid email address"
              : "We only email about your account";
            if (bad) email.setAttribute("aria-invalid", "true");
            else email.removeAttribute("aria-invalid");
          }
          email.addEventListener("blur", validateEmail);
          email.addEventListener("input", function () {
            if (emailField && emailField.classList.contains("is-error"))
              validateEmail();
          });
        }
