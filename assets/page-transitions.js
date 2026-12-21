(function () {
  var prefetched = Object.create(null);
  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var nativeTransitions = "onpagereveal" in window;
  var useFallback = !nativeTransitions && !reducedMotion;
  var leaving = false;
  var pillKey = "nav-active-pill";
  var flipStarted = false;
  var nativeTransitionRan = false;

  document.documentElement.style.backgroundColor = "#FFFDF7";
  if (document.body) document.body.style.backgroundColor = document.body.style.backgroundColor || "#FFFDF7";

  if (useFallback) {
    document.documentElement.classList.add("pt-fallback", "pt-enter");
  }

  function reveal() {
    leaving = false;
    document.documentElement.classList.remove("pt-leave", "pt-enter");
    document.documentElement.style.backgroundColor = "#FFFDF7";
  }

  function closestAnchor(node) {
    while (node && node !== document) {
      if (node.nodeType === 1 && node.tagName === "A") return node;
      node = node.parentNode;
    }
    return null;
  }

  function internalPage(anchor) {
    if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return null;
    var raw = anchor.getAttribute("href");
    if (!raw || raw.charAt(0) === "#") return null;
    if (/^(mailto:|tel:|javascript:)/i.test(raw)) return null;

    var url;
    try {
      url = new URL(anchor.href, location.href);
    } catch (err) {
      return null;
    }

    if (url.origin !== location.origin) return null;
    if (!/\.html$/i.test(url.pathname)) return null;
    return url;
  }

  function prefetch(url) {
    var key = url.pathname + url.search;
    if (prefetched[key]) return;
    if (key === location.pathname + location.search) return;
    prefetched[key] = true;
    var link = document.createElement("link");
    link.rel = "prefetch";
    link.href = url.pathname + url.search;
    link.as = "document";
    document.head.appendChild(link);
  }

  function warmFromEvent(event) {
    var anchor = closestAnchor(event.target);
    var url = anchor && internalPage(anchor);
    if (url) prefetch(url);
  }

  function activePill() {
    return document.querySelector(".navlinks a.on");
  }

  function savePill() {
    var el = activePill();
    if (!el) return;
    var rect = el.getBoundingClientRect();
    try {
      sessionStorage.setItem(pillKey, JSON.stringify({
        x: rect.left,
        y: rect.top,
        w: rect.width,
        h: rect.height
      }));
    } catch (err) {}
  }

  function readPill() {
    try {
      var raw = sessionStorage.getItem(pillKey);
      return raw ? JSON.parse(raw) : null;
    } catch (err) {
      return null;
    }
  }

  function clearPill() {
    try { sessionStorage.removeItem(pillKey); } catch (err) {}
  }

  function finishFlip(ghost) {
    document.documentElement.classList.remove("nav-pill-flip");
    if (ghost && ghost.parentNode) ghost.parentNode.removeChild(ghost);
    clearPill();
  }

  function runFlip() {
    if (flipStarted) return;
    flipStarted = true;
    if (reducedMotion || nativeTransitionRan) {
      clearPill();
      return;
    }
    var from = readPill();
    var el = activePill();
    if (!from || !el || !document.body) {
      clearPill();
      return;
    }
    var to = el.getBoundingClientRect();
    if (Math.abs(from.x - to.left) < 1 && Math.abs(from.y - to.top) < 1 && Math.abs(from.w - to.width) < 1) {
      clearPill();
      return;
    }

    document.documentElement.classList.add("nav-pill-flip");
    var ghost = document.createElement("div");
    ghost.className = "nav-pill-ghost";
    ghost.setAttribute("aria-hidden", "true");
    ghost.textContent = el.textContent;
    ghost.style.fontSize = getComputedStyle(el).fontSize;
    ghost.style.left = from.x + "px";
    ghost.style.top = from.y + "px";
    ghost.style.width = from.w + "px";
    ghost.style.height = from.h + "px";
    document.body.appendChild(ghost);
    ghost.getBoundingClientRect();
    ghost.style.transition = "left 420ms cubic-bezier(0.22, 1, 0.36, 1), top 420ms cubic-bezier(0.22, 1, 0.36, 1), width 420ms cubic-bezier(0.22, 1, 0.36, 1), height 420ms cubic-bezier(0.22, 1, 0.36, 1)";
    ghost.style.left = to.left + "px";
    ghost.style.top = to.top + "px";
    ghost.style.width = to.width + "px";
    ghost.style.height = to.height + "px";

    var finished = false;
    function done() {
      if (finished) return;
      finished = true;
      finishFlip(ghost);
    }
    ghost.addEventListener("transitionend", done);
    window.setTimeout(done, 520);
  }

  function scheduleFlip() {
    function start() {
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(runFlip);
      });
    }
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", start);
    } else {
      start();
    }
  }

  document.addEventListener("pointerenter", warmFromEvent, true);
  document.addEventListener("touchstart", warmFromEvent, { capture: true, passive: true });

  document.addEventListener("click", function (event) {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    var anchor = closestAnchor(event.target);
    var url = anchor && internalPage(anchor);
    if (!url) return;
    if (url.pathname === location.pathname && url.search === location.search) return;
    savePill();
  }, true);

  window.addEventListener("pageshow", reveal);
  window.addEventListener("pagehide", function () {
    savePill();
    document.documentElement.style.backgroundColor = "#FFFDF7";
  });

  window.addEventListener("pagereveal", function (event) {
    nativeTransitionRan = !!event.viewTransition;
    scheduleFlip();
  });

  if (!nativeTransitions) {
    scheduleFlip();
  } else {
    document.addEventListener("DOMContentLoaded", function () {
      window.setTimeout(function () {
        if (!flipStarted && !nativeTransitionRan) scheduleFlip();
      }, 60);
    });
  }

  if (!useFallback) {
    reveal();
    return;
  }

  function fadeIn() {
    requestAnimationFrame(function () {
      requestAnimationFrame(reveal);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", fadeIn);
  } else {
    fadeIn();
  }

  document.addEventListener("click", function (event) {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    var anchor = closestAnchor(event.target);
    var url = anchor && internalPage(anchor);
    if (!url) return;

    var samePage = url.pathname === location.pathname && url.search === location.search;
    if (samePage) return;

    event.preventDefault();
    if (leaving) return;
    leaving = true;
    prefetch(url);
    document.documentElement.style.backgroundColor = "#FFFDF7";
    document.documentElement.classList.add("pt-leave");
    window.setTimeout(function () {
      location.href = url.href;
    }, 160);
  });
})();
