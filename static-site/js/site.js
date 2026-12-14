/**
 * BuyingAccounts Guides — static helpers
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

  function spyToc() {
    var links = Array.prototype.slice.call(
      document.querySelectorAll(".toc a[href^='#']")
    );
    if (!links.length || !("IntersectionObserver" in window)) return;

    var map = {};
    links.forEach(function (a) {
      var id = a.getAttribute("href").slice(1);
      var section = document.getElementById(id);
      if (section) map[id] = a;
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = entry.target.id;
          links.forEach(function (a) {
            a.classList.toggle("is-active", a.getAttribute("href") === "#" + id);
          });
        });
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
    );

    Object.keys(map).forEach(function (id) {
      observer.observe(document.getElementById(id));
    });
  }

  ready(function () {
    spyToc();
    // Later: BA.mountChat("#ba-chat");
  });
})();
