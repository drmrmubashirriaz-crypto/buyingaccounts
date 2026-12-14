/**
 * BuyingAccounts Directory — static helpers
 * Future chat: BuyingAccounts.mountChat('#ba-chat')
 */
(function () {
  var BA = (window.BuyingAccounts = window.BuyingAccounts || {});

  BA.mountChat = function (selector) {
    var el =
      typeof selector === "string" ? document.querySelector(selector) : selector;
    if (!el) return;
    el.hidden = false;
    el.innerHTML =
      "<p>Chat widget slot ready — wire your script, then call <code>BuyingAccounts.mountChat('#ba-chat')</code>.</p>";
  };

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

  function checkedValues(name) {
    return Array.prototype.map.call(
      document.querySelectorAll('input[name="' + name + '"]:checked'),
      function (el) {
        return el.value;
      }
    );
  }

  function overlaps(haystack, needles) {
    if (!needles.length) return false;
    return needles.some(function (n) {
      return haystack.indexOf(n) !== -1;
    });
  }

  function updateCount(visible) {
    var el = document.getElementById("listings-count");
    if (!el) return;
    el.textContent =
      "Showing " + visible + " shop" + (visible === 1 ? "" : "s");
  }

  function applyDirectoryFilters() {
    var list = document.getElementById("listings-list");
    if (!list) return;

    var types = checkedValues("type");
    var prices = checkedValues("price");
    var bests = checkedValues("best");
    var cards = Array.prototype.slice.call(list.querySelectorAll(".listing"));
    var visible = 0;

    cards.forEach(function (card) {
      var typeOk = overlaps(tokens(card.getAttribute("data-type")), types);
      var priceOk = overlaps(tokens(card.getAttribute("data-price")), prices);
      var bestOk = overlaps(tokens(card.getAttribute("data-best")), bests);
      var show = typeOk && priceOk && bestOk;
      card.classList.toggle("is-hidden", !show);
      if (show) visible += 1;
    });

    updateCount(visible);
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

  function wireFilters() {
    var inputs = document.querySelectorAll(
      '.dir-filters input[type="checkbox"]'
    );
    if (!inputs.length) return;

    Array.prototype.forEach.call(inputs, function (input) {
      input.addEventListener("change", applyDirectoryFilters);
    });

    var reset = document.getElementById("reset-filters");
    if (reset) {
      reset.addEventListener("click", function () {
        Array.prototype.forEach.call(inputs, function (input) {
          input.checked = true;
        });
        document.querySelectorAll(".chip").forEach(function (chip) {
          chip.classList.toggle(
            "is-on",
            chip.getAttribute("data-chip") === "all"
          );
        });
        applyDirectoryFilters();
      });
    }

    var sort = document.getElementById("sort-listings");
    if (sort) {
      sort.addEventListener("change", function () {
        sortListings();
        applyDirectoryFilters();
      });
    }

    document.querySelectorAll(".chip[data-chip]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        var value = chip.getAttribute("data-chip");
        document.querySelectorAll(".chip").forEach(function (c) {
          c.classList.toggle("is-on", c === chip);
        });

        Array.prototype.forEach.call(inputs, function (input) {
          if (value === "all") {
            input.checked = true;
            return;
          }
          if (input.name === "price") {
            input.checked = true;
            return;
          }
          if (value === "packs") {
            input.checked =
              input.nameAttribute("name") === "best"
                ? input.value === "packs"
                : true;
            return;
          }
          if (input.name === "type") {
            input.checked = input.value === value;
            return;
          }
          if (input.name === "best") {
            input.checked = true;
          }
        });

        applyDirectoryFilters();
      });
    });

    applyDirectoryFilters();
  }

  ready(function () {
    wireFilters();
  });
})();
