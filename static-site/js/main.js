/**
 * BuyingAccounts static site helpers.
 *
 * Future chat: call BuyingAccounts.mountChat('#ba-chat') once you drop in
 * a chat script. For now this is a no-op stub so one line can enable it later.
 */
(function () {
  const BuyingAccounts = (window.BuyingAccounts = window.BuyingAccounts || {});

  BuyingAccounts.mountChat = function mountChat(selector) {
    const el =
      typeof selector === "string" ? document.querySelector(selector) : selector;
    if (!el) return;
    el.innerHTML =
      '<p class="chat-slot">Chat coming later — drop in one script and call <code>BuyingAccounts.mountChat(\'#ba-chat\')</code>.</p>';
  };

  BuyingAccounts.ready = function ready(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else {
      fn();
    }
  };

  BuyingAccounts.ready(function () {
    // Smooth-scroll in-page anchors
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function (e) {
        const id = link.getAttribute("href");
        if (!id || id === "#") return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    // Optional: mount chat stub if a slot exists
    if (document.querySelector("#ba-chat")) {
      // Leave empty until AI chat is ready. Uncomment later:
      // BuyingAccounts.mountChat("#ba-chat");
    }
  });
})();
