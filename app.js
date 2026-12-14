(function () {
  "use strict";

  var yearEl = document.getElementById("yr");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  var nav = document.getElementById("site-nav");
  var navToggle = document.querySelector(".nav-toggle");

  if (nav && navToggle) {
    var closeNav = function () {
      navToggle.setAttribute("aria-expanded", "false");
    };

    navToggle.hidden = false;
    navToggle.addEventListener("click", function () {
      var isOpen = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isOpen));
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        closeNav();
      }
    });
    navToggle.closest("header").addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true" && navToggle.offsetWidth) {
        closeNav();
        navToggle.focus();
      }
    });
  }

  // Interactive before/after comparison slider + presets
  var ba = document.getElementById("ba");
  var presetButtons = document.querySelectorAll(".preset-btn");

  if (ba) {
    var range = ba.querySelector('input[type="range"]');

    var finishes = document.querySelectorAll(".finish");
    var after = ba.querySelector(".after");
    var label = ba.querySelector(".tag-right");
    finishes.forEach(function (button) {
      button.addEventListener("click", function () {
        finishes.forEach(function (option) {
          option.setAttribute("aria-pressed", String(option === button));
        });
        after.style.filter = "url(#tone-" + button.dataset.stain + ")";
        after.alt = button.textContent + " color simulation on sealed concrete";
        label.textContent = button.textContent;
        if (Number(range.value) > 90) setPosition(50);
      });
    });

    var syncPresets = function (value) {
      var num = Math.round(Number(value));
      presetButtons.forEach(function (btn) {
        var target = Number(btn.getAttribute("data-pos"));
        btn.classList.toggle("is-active", target === num);
      });
    };

    var setPosition = function (value) {
      var clamped = Math.max(0, Math.min(100, Number(value)));
      range.value = String(clamped);
      ba.style.setProperty("--pos", clamped + "%");
      ba.querySelector(".tag-left").hidden = clamped < 30;
      label.hidden = clamped > 65;
      range.setAttribute("aria-valuetext", clamped + "% bare, " + (100 - clamped) + "% color preview");
      syncPresets(clamped);
    };

    range.addEventListener("input", function () {
      setPosition(range.value);
    });

    range.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        var delta = e.key === "ArrowRight" ? 5 : -5;
        setPosition(parseFloat(range.value) + delta);
      }
    });

    presetButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var pos = btn.getAttribute("data-pos");
        if (pos !== null) {
          setPosition(pos);
        }
      });
    });

    setPosition(range.value);
  }

  // Quick Quote Email Builder
  var quoteForm = document.getElementById("quote-form");
  var copyBtn = document.getElementById("copy-summary");
  var statusEl = document.getElementById("quote-status");

  var buildSummary = function () {
    var space = document.getElementById("space-type").value;
    var state = document.getElementById("state-select").value;
    var city = document.getElementById("city-input").value.trim();
    var sqft = document.getElementById("sqft-input").value.trim();
    var notes = document.getElementById("notes-input").value.trim();

    var lines = [
      "Hi Real Concrete Staining,",
      "",
      "I'd like a free quote / on-site inspection for my concrete:",
      "- Space: " + space,
      "- Location: " + (city ? city + ", " + state : state),
      "- Approx. Size: " + (sqft || "Not measured yet")
    ];

    if (notes) {
      lines.push("- Notes: " + notes);
    }

    lines.push("", "Please let me know when you have time to take a look. Thanks!");
    return {
      subject: "Concrete Staining Quote - " + space + " (" + (city ? city + ", " + state : state) + ")",
      body: lines.join("\n")
    };
  };

  if (quoteForm) {
    quoteForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var summary = buildSummary();
      var mailto =
        "mailto:contact@real-concrete-staining.com?subject=" +
        encodeURIComponent(summary.subject) +
        "&body=" +
        encodeURIComponent(summary.body);

      if (statusEl) {
        statusEl.textContent = "Opening an email draft. Send it from your email app when it’s ready.";
      }
      window.location.href = mailto;
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var summary = buildSummary();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(summary.body).then(
          function () {
            if (statusEl) {
              statusEl.textContent = "Project summary copied—paste it into an email or text to (417) 208-9147.";
            }
          },
          function () {
            if (statusEl) {
              statusEl.textContent = "Could not copy automatically—use Open Quote Email or call (417) 208-9147.";
            }
          }
        );
      } else if (statusEl) {
        statusEl.textContent = "Use Open Quote Email or call (417) 208-9147.";
      }
    });
  }
})();
