/**
 * BuyingAccounts Directory
 * Filters start OFF. No checks = show all shops.
 * Any checked filters = shop must match ALL checked tags.
 * Changing a filter jumps to #listings.
 */
(function () {
  function ready(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else {
      fn();
    }
  }

  function tokens(str) {
    return (str || "")
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);
  }

  function checkedFilterValues() {
    return Array.prototype.map.call(
      document.querySelectorAll('.dir-filters input[type="checkbox"]:checked'),
      function (el) {
        return el.value;
      }
    );
  }

  function updateCount(visible, total) {
    var el = document.getElementById("listings-count");
    if (!el) return;
    if (!visible && checkedFilterValues().length) {
      el.textContent = "Showing 0 shops (no match)";
      return;
    }
    el.textContent =
      "Showing " +
      visible +
      " of " +
      total +
      " shop" +
      (total === 1 ? "" : "s");
  }

  function jumpToListings() {
    var target = document.getElementById("listings");
    if (!target) return;
    var header = document.querySelector(".topbar");
    var offset = (header ? header.offsetHeight : 0) + 16;
    // Wait a frame so filter show/hide layout settles, then jump.
    window.requestAnimationFrame(function () {
      var y =
        target.getBoundingClientRect().top + window.pageYOffset - offset;
      var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({
        top: Math.max(0, y),
        behavior: reduce ? "auto" : "smooth",
      });
      try {
        history.replaceState(null, "", "#listings");
      } catch (e) {}
    });
  }

  function applyDirectoryFilters(opts) {
    opts = opts || {};
    var list = document.getElementById("listings-list");
    if (!list) return;

    var needed = checkedFilterValues();
    var cards = Array.prototype.slice.call(list.querySelectorAll(".listing"));
    var visible = 0;

    cards.forEach(function (card) {
      var tags = tokens(card.getAttribute("data-filters") || "");
      var show =
        !needed.length ||
        needed.every(function (tag) {
          return tags.indexOf(tag) !== -1;
        });
      card.classList.toggle("is-hidden", !show);
      if (show) visible += 1;
    });

    updateCount(visible, cards.length);

    var empty = document.getElementById("filter-empty");
    if (empty) {
      empty.hidden = !(needed.length && visible === 0);
    }

    if (opts.jump) jumpToListings();
  }

  function sortListings() {
    var list = document.getElementById("listings-list");
    var select = document.getElementById("sort-listings");
    if (!list || !select) return;

    var mode = select.value;
    var cards = Array.prototype.slice.call(list.querySelectorAll(".listing"));

    cards.sort(function (a, b) {
      if (mode === "name") {
        return (a.getAttribute("data-name") || "").localeCompare(
          b.getAttribute("data-name") || ""
        );
      }
      if (mode === "score") {
        return (
          parseFloat(b.getAttribute("data-score") || "0") -
          parseFloat(a.getAttribute("data-score") || "0")
        );
      }
      return (
        parseInt(a.getAttribute("data-rank") || "99", 10) -
        parseInt(b.getAttribute("data-rank") || "99", 10)
      );
    });

    cards.forEach(function (card) {
      list.appendChild(card);
    });
  }

  function clearFilters(jump) {
    document
      .querySelectorAll('.dir-filters input[type="checkbox"]')
      .forEach(function (input) {
        input.checked = false;
      });
    document.querySelectorAll(".chip").forEach(function (chip) {
      chip.classList.toggle(
        "is-on",
        chip.getAttribute("data-chip") === "all"
      );
    });
    applyDirectoryFilters({ jump: !!jump });
  }

  function wireFilters() {
    var inputs = document.querySelectorAll(
      '.dir-filters input[type="checkbox"]'
    );
    if (!inputs.length) return;

    Array.prototype.forEach.call(inputs, function (input) {
      input.checked = false;
      input.addEventListener("change", function () {
        applyDirectoryFilters({ jump: true });
      });
    });

    var reset = document.getElementById("reset-filters");
    if (reset) {
      reset.addEventListener("click", function () {
        clearFilters(true);
      });
    }

    var sort = document.getElementById("sort-listings");
    if (sort) {
      sort.addEventListener("change", function () {
        sortListings();
        applyDirectoryFilters({ jump: false });
      });
    }

    document.querySelectorAll(".chip[data-chip]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        var value = chip.getAttribute("data-chip");
        document.querySelectorAll(".chip").forEach(function (c) {
          c.classList.toggle("is-on", c === chip);
        });

        Array.prototype.forEach.call(inputs, function (input) {
          input.checked = false;
        });

        if (value !== "all") {
          var match = document.querySelector(
            '.dir-filters input[type="checkbox"][value="' + value + '"]'
          );
          if (match) match.checked = true;
        }

        applyDirectoryFilters({ jump: true });
      });
    });

    applyDirectoryFilters({ jump: false });
  }

  ready(wireFilters);
})();
