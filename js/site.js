(function () {
  var lastPointer = "mouse";

  document.addEventListener("pointerdown", function (event) {
    lastPointer = event.pointerType || "mouse";
  }, true);

  function clearFlips(except) {
    document.querySelectorAll("a.flip.is-flipped").forEach(function (card) {
      if (card !== except) card.classList.remove("is-flipped");
    });
  }

  document.querySelectorAll("a.flip").forEach(function (card) {
    card.addEventListener("click", function (event) {
      if (lastPointer !== "touch" && lastPointer !== "pen") return;
      if (!card.classList.contains("is-flipped")) {
        event.preventDefault();
        clearFlips(card);
        card.classList.add("is-flipped");
      }
    });
  });

  document.addEventListener("click", function (event) {
    if (!event.target.closest("a.flip")) clearFlips();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") clearFlips();
  });

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealSelector = [
    "section h1",
    "section h2",
    "section .h2",
    "section .kick",
    "section .bio",
    "section .desc",
    "section p",
    ".fact",
    ".job",
    ".ecard",
    ".svc",
    ".scard",
    ".tool",
    ".brandsec",
    "a.flip",
    ".stat",
    ".step",
    ".step-expand",
    ".reel",
    ".gsec",
    ".gstats",
    ".phonevid",
    ".gridshot",
    ".gdshow",
    ".adcard",
    ".plat"
  ].join(",");

  function inHero(node) {
    return !!(node.closest && (node.closest(".hero") || node.closest(".ghero") || node.closest("nav") || node.closest("footer")));
  }

  function markReveals() {
    if (reduce || !("IntersectionObserver" in window)) return;
    var nodes = document.querySelectorAll(revealSelector);
    var groups = [];
    nodes.forEach(function (node) {
      if (node.dataset.revealBound === "1") return;
      if (inHero(node)) return;
      if (node.parentElement && node.parentElement.closest(revealSelector)) return;
      node.dataset.revealBound = "1";
      node.classList.add("reveal");
      var parent = node.parentElement;
      var index = 0;
      if (parent) {
        index = Array.prototype.indexOf.call(parent.children, node);
      }
      node.style.setProperty("--reveal-delay", Math.min(index, 6) * 70 + "ms");
      var rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        node.classList.add("is-in");
      } else {
        groups.push(node);
      }
    });
    if (!markReveals.observer) {
      markReveals.observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          markReveals.observer.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    }
    groups.forEach(function (node) { markReveals.observer.observe(node); });
  }

  function revealVisible() {
    document.querySelectorAll(".reveal:not(.is-in)").forEach(function (node) {
      var rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
        node.classList.add("is-in");
      }
    });
  }

  function showAboutPhotos(photos) {
    photos.forEach(function (photo) {
      photo.classList.add("is-in");
    });
  }

  function animateAboutPhotos() {
    var photos = Array.prototype.slice.call(document.querySelectorAll(".about .pol"));
    if (!photos.length || photos[0].dataset.photoBound === "1") return;
    photos.forEach(function (photo) { photo.dataset.photoBound = "1"; });
    if (reduce || !("IntersectionObserver" in window)) {
      showAboutPhotos(photos);
      return;
    }
    photos.forEach(function (photo) { photo.classList.add("photo-enter"); });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.2, rootMargin: "0px 0px -6% 0px" });
    photos.forEach(function (photo) { observer.observe(photo); });
    function revealPhotosInView() {
      photos.forEach(function (photo) {
        if (photo.classList.contains("is-in")) return;
        var rect = photo.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
          photo.classList.add("is-in");
        }
      });
    }
    window.addEventListener("scroll", revealPhotosInView, { passive: true });
    window.setTimeout(revealPhotosInView, 900);
    window.setTimeout(function () { showAboutPhotos(photos); }, 4000);
  }

  window.refreshPortfolioMotion = markReveals;
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      markReveals();
      animateAboutPhotos();
    });
  } else {
    markReveals();
    animateAboutPhotos();
  }
  window.addEventListener("pageshow", function () {
    markReveals();
    revealVisible();
    animateAboutPhotos();
  });
  window.addEventListener("scroll", revealVisible, { passive: true });
  window.setTimeout(revealVisible, 900);
})();
