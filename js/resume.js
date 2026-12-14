/* Resume page: buttons with data-copy put their value on the clipboard and say "Copied" briefly. */
(function () {
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
    }
    return legacyCopy(text);
  }

  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:0;left:0;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      ok ? resolve() : reject(new Error("copy failed"));
    });
  }

  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    const label = btn.querySelector(".r-btn-label");
    const original = label ? label.textContent : "";
    let timer;
    btn.addEventListener("click", function () {
      copyText(btn.dataset.copy).then(function () {
        if (label) label.textContent = "Copied!";
        btn.classList.add("is-copied");
        clearTimeout(timer);
        timer = setTimeout(function () {
          if (label) label.textContent = original;
          btn.classList.remove("is-copied");
        }, 1600);
      }).catch(function () {});
    });
  });
})();
