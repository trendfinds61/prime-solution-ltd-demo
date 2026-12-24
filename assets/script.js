(function () {
  "use strict";

  var WHATSAPP_NUMBER = "447490331922";
  var EMAIL = "primesolutionltd5@gmail.com";

  // Mobile menu
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  var form = document.getElementById("enquiry-form");
  if (!form) return;

  var serviceSelect = document.getElementById("field-service");
  var errorBox = document.getElementById("form-error");

  // Pre-select service from URL: contact.html?service=Van%20Insurance
  (function () {
    if (!serviceSelect) return;
    var wanted = null;
    try { wanted = new URLSearchParams(window.location.search).get("service"); } catch (e) { wanted = null; }
    if (!wanted) return;
    for (var i = 0; i < serviceSelect.options.length; i++) {
      if (serviceSelect.options[i].value === wanted) {
        serviceSelect.selectedIndex = i;
        break;
      }
    }
  })();

  // Pre-select service from CTA buttons: data-service="Car Insurance" etc.
  document.querySelectorAll("[data-service]").forEach(function (el) {
    el.addEventListener("click", function () {
      var wanted = el.getAttribute("data-service");
      if (serviceSelect && wanted) {
        for (var i = 0; i < serviceSelect.options.length; i++) {
          if (serviceSelect.options[i].value === wanted) {
            serviceSelect.selectedIndex = i;
            break;
          }
        }
      }
    });
  });

  function val(id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : "";
  }

  function collect() {
    return {
      name: val("field-name"),
      business: val("field-business"),
      phone: val("field-phone"),
      email: val("field-email"),
      service: serviceSelect ? serviceSelect.value : "",
      details: val("field-details"),
      message: val("field-message")
    };
  }

  function validate(d) {
    var missing = [];
    if (!d.name) missing.push("your name");
    if (!d.phone) missing.push("your phone number");
    if (!d.service) missing.push("the required service");
    if (missing.length) {
      errorBox.textContent = "Please add " + missing.join(", ") + " so we can help you.";
      errorBox.classList.add("show");
      errorBox.focus();
      return false;
    }
    errorBox.classList.remove("show");
    return true;
  }

  function buildText(d) {
    var lines = [
      "Hello Prime Solution Ltd, I would like to make an enquiry.",
      "",
      "Name: " + d.name,
      "Business Name: " + (d.business || "-"),
      "Phone Number: " + d.phone,
      "Email Address: " + (d.email || "-"),
      "Required Service: " + d.service,
      "Vehicle / Business Details: " + (d.details || "-"),
      "Message: " + (d.message || "-")
    ];
    return lines.join("\n");
  }

  // Main submit -> WhatsApp
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var d = collect();
    if (!validate(d)) return;
    var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(buildText(d));
    window.open(url, "_blank", "noopener");
  });

  // Secondary -> Email
  var emailBtn = document.getElementById("email-submit");
  if (emailBtn) {
    emailBtn.addEventListener("click", function () {
      var d = collect();
      if (!validate(d)) return;
      var subject = "Website Enquiry: " + d.service + " - " + d.name;
      var url = "mailto:" + EMAIL +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(buildText(d));
      window.location.href = url;
    });
  }
})();
