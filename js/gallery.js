(function () {
  var BRANDS = {
    chia: { name: "Chia Puddies", logo: "assets/client_chia.png", back: "chia-puddies", bg: "#FFF8F0", accent: "#FB5517", ink: "#C2410C", pill: "#FCE3D2", btn: "#FB5517", btnfg: "#18181B", statsBg: "#FB5517", statsFg: "#FFFFFF" },
    nakoko: { name: "Nakoko", logo: "assets/client_nakoko.png", back: "nakoko", bg: "#F4EFFA", accent: "#5C2A87", ink: "#5C2A87", pill: "#E7DDF4", btn: "#5C2A87", btnfg: "#FFFFFF", statsBg: "#5C2A87", statsFg: "#FFFFFF" },
    butter: { name: "Butter Studio", logo: "assets/client_butter.png", back: "butter-studio", bg: "#FFF8D6", accent: "#FCD727", ink: "#18181B", pill: "#FFFFFF", btn: "#FCD727", btnfg: "#18181B", statsBg: "#FCD727", statsFg: "#18181B" },
    creme: { name: "Crème & Cone", logo: "assets/client_creme.png", back: "creme-cone", bg: "#FFF1F3", accent: "#F77279", ink: "#C43D4A", pill: "#FBDDE2", btn: "#F77279", btnfg: "#18181B", statsBg: "#F77279", statsFg: "#18181B" },
    peak360: { name: "Peak360", logo: "assets/client_peak360.png", back: "peak360", bg: "#F1F2FD", accent: "#6032EF", ink: "#6032EF", pill: "#E1E2FA", btn: "#6032EF", btnfg: "#FFFFFF", statsBg: "#6032EF", statsFg: "#FFFFFF" },
    strongcore: { name: "Strongcore", logo: "assets/client_strongcore.png", back: "strongcore", bg: "#EEF2F7", accent: "#132238", ink: "#132238", pill: "#FFFFFF", gold: "#D4A44C", btn: "#132238", btnfg: "#D4A44C", statsBg: "#132238", statsFg: "#FBCF41" },
    agrader: { name: "AGrader", logo: "assets/client_agrader.png", back: "agrader", bg: "#EEF6FC", accent: "#F85736", ink: "#C2410C", pill: "#FFF0E5", btn: "#F85736", btnfg: "#18181B", statsBg: "#F85736", statsFg: "#18181B" }
  };

  var FLOWS = {
    butter: {
      sections: [{
        heading: "TIKTOK-INSPIRED CONTENT",
        items: [
          { video: "butter/copy-9e19f82c-b796-4dfe-ae54-bd048a0716c4-8.mp4", poster: "butter/copy-9e19f82c-b796-4dfe-ae54-bd048a0716c4-8.jpg", title: "STREET INTERVIEW", caption: "Conducted street interviews to engage passersby and create fun, authentic content that resonates with viewers." },
          { video: "butter/bs-6.mp4", poster: "butter/bs-6.jpg", title: "MOVING OUT ANNOUNCEMENT", caption: "A heartfelt moving out announcement by using a popular and relatable TikTok trend." },
          { video: "butter/butter-studio-8.mp4", poster: "butter/butter-studio-8.jpg", title: "PROMO", caption: "Used a fun TikTok trend to hype up a promo and boost engagement." }
        ]
      }],
      stats: [
        "Within the first month of managing Butter Studio’s Instagram, performance improved drastically — with views, reach and content interaction increasing by 103.6%, 125%, and 486.5% respectively.",
        "Organic views grew by 244.9% (186,683 organic views out of 334,115 total)."
      ],
      analytics: { src: "assets/analytics/butter.png", alt: "Butter Studio Instagram performance analytics" }
    },
    nakoko: {
      sections: [{
        heading: "PRODUCT FOCUSED REELS",
        items: [
          { video: "nakoko/nakoko-2.mp4", poster: "nakoko/nakoko-2.jpg", title: "CRAVE-WORTHY ACAI VID", caption: "Made a tempting video of an açaí cup that gets viewers craving it instantly." },
          { video: "nakoko/nakoko-4.mp4", poster: "nakoko/nakoko-4.jpg", title: "TOPPING HIGHLIGHT", caption: "A product-focused video spotlighting the hazelnut drizzle to highlight our premium toppings." },
          { video: "nakoko/nakoko-underscore.mp4", poster: "nakoko/nakoko-underscore.jpg", title: "INTERACTIVE VIDEO", caption: "An interactive video that engaged audiences through screenshot participation." }
        ]
      }],
      stats: [
        "Achieved 22,168 views in September with zero ad spend.",
        "88.9% of the views are from non-followers, showing strong brand visibility beyond our existing audience.",
        "Reach has also increased by 135.1% compared to the previous month."
      ],
      analytics: { src: "assets/analytics/nakoko.png", alt: "Nakoko Instagram views analytics", tall: true }
    },
    chia: {
      sections: [
        {
          heading: "PRODUCT FOCUSED REELS",
          items: [
            { video: "chia/tcp.mp4", poster: "chia/tcp.jpg", title: "50% OFF MATCHA BOWLS", caption: "A promo video for the Matcha Chia Pudding Bowl using fast-cut clips to keep it engaging and eye-catching." },
            { video: "chia/tcp-6.mp4", poster: "chia/tcp-6.jpg", title: "CHOCO CHIA BOWL", caption: "A product video for the Choco Chia Bowl, highlighting its preparation to showcase freshness and quality." }
          ]
        },
        {
          heading: "BRAND STORYTELLING AND Q&A",
          items: [
            { video: "chia/tcp-2.mp4", poster: "chia/tcp-2.jpg", title: "BEHIND-THE-COUNTERS", caption: "A behind-the-scenes video showing the chia puddings and toppings behind the counters to give viewers an inside look at our process." },
            { video: "chia/tcp-7.mp4", poster: "chia/tcp-7.jpg", title: "Q&A WITH THE OWNER", caption: "A Q&A educational video that is directed for first-time Chia Puddies customers, recommending which bowls to try and the best times to visit." }
          ]
        }
      ],
      stats: [
        "In April, our content interactions, reach and views were 6.8K, 194K and 607.8K respectively. These numbers were a significant increase from the previous month.",
        "This demonstrates strong audience engagement, growing brand visibility, and expanding content reach."
      ],
      analytics: { src: "assets/analytics/chia.png", alt: "Chia Puddies Instagram performance analytics" }
    },
    creme: {
      sections: [{
        heading: "CONTENT REELS",
        items: [
          { video: "creme/candc-13.mp4", poster: "creme/candc-13.jpg", title: "PRODUCT CONTENT", caption: "A product-focused video highlighting our Milo & Cookies Gelato and handcrafted waffle cone to showcase quality!" },
          { video: "creme/candc-10.mp4", poster: "creme/candc-10.jpg", title: "CAFE LOCATION", caption: "Created a fun, trend-inspired video to highlight the café location." },
          { video: "creme/candc-8.mp4", poster: "creme/candc-8.jpg", title: "STAFF Q&A", caption: "Produced a staff Q&A video to create a more engaging connection with viewers." }
        ]
      }],
      stats: [
        "With zero ad spend, we managed to achieve 10,260 views with 83.5% from non-followers.",
        "We also reached 5,523 accounts, highlighting strong organic discovery and audience engagement."
      ],
      analytics: { src: "assets/analytics/creme.png", alt: "Crème and Cone Instagram views analytics", tall: true }
    },
    peak360: {
      sections: [{
        heading: "CONTENT PRODUCED",
        items: [
          { video: "peak360/peak360-4.mp4", poster: "peak360/peak360-4.jpg", title: "GYM TOUR", caption: "Showcasing the gym’s premium facilities and state-of-the-art equipment." },
          { video: "peak360/peak360-3.mp4", poster: "peak360/peak360-3.jpg", title: "DEADLIFT IN 5 STEPS", caption: "A step-by-step educational video that focuses on proper form, demonstrating How to Deadlift in 5 Steps." },
          { video: "peak360/img-2394.mp4", poster: "peak360/img-2394.jpg", title: "FREE PT TRIAL", caption: "A promotional video campaign offering a free personal training trial for Father’s Day." }
        ]
      }]
    },
    strongcore: {
      sections: [{
        heading: "STRONGCORE PRODUCT VIDEOS",
        items: [
          { video: "strongcore/around-the-world-test-updated.mp4", poster: "strongcore/around-the-world-test-updated.jpg", title: "Around the World Test", caption: "" },
          { video: "strongcore/compact-talking-head-revamped-frt-9x16.mp4", poster: "strongcore/compact-talking-head-revamped-frt-9x16.jpg", title: "COMPACT Talking Head", caption: "" },
          { video: "strongcore/studio-black-unboxing-v6.mp4", poster: "strongcore/studio-black-unboxing-v6.jpg", title: "STUDIO Black Unboxing", caption: "" },
          { video: "strongcore/studio-challenges-day-2.mp4", poster: "strongcore/studio-challenges-day-2.jpg", title: "STUDIO Speed Test Challenge", caption: "" },
          { video: "strongcore/studio-pink-unboxing-v23.mp4", poster: "strongcore/studio-pink-unboxing-v23.jpg", title: "STUDIO Pink Unboxing", caption: "" }
        ]
      }]
    },
    agrader: {
      sections: [{
        heading: "AGRADER CONTENT VIDEOS",
        items: [
          { video: "agrader/13-years-of-agrader.mp4", poster: "agrader/13-years-of-agrader.jpg", title: "13 Years of AGrader", caption: "" },
          { video: "agrader/childerens-merchandise.mp4", poster: "agrader/childerens-merchandise.jpg", title: "Children's Merchandise", caption: "" },
          { video: "agrader/whats-new-in-agrader-app-9x16-ig-fb-yt.mp4", poster: "agrader/whats-new-in-agrader-app-9x16-ig-fb-yt.jpg", title: "What's New in AGrader App", caption: "" }
        ]
      }]
    }
  };

  var params = new URLSearchParams(location.search);
  var slug = params.get("brand") || "chia";
  var brand = BRANDS[slug];
  var grid = document.getElementById("gallery-grid");
  var status = document.getElementById("gallery-status");

  function setTheme(info) {
    document.body.style.background = info.bg;
    document.documentElement.style.setProperty("--gbg", info.bg);
    document.documentElement.style.setProperty("--gaccent", info.accent);
    document.documentElement.style.setProperty("--gink", info.ink);
    document.documentElement.style.setProperty("--gpill", info.pill);
    document.documentElement.style.setProperty("--gstatsbg", info.statsBg);
    document.documentElement.style.setProperty("--gstatsfg", info.statsFg);
    document.title = info.name + " Videos — Mary Nicole Lumanlan";
  }

  function renderSwitch(active) {
    var row = document.getElementById("brand-switch");
    row.innerHTML = "";
    Object.keys(BRANDS).forEach(function (key) {
      var a = document.createElement("a");
      a.className = "bpill" + (key === active ? " on" : "");
      a.href = "gallery.html?brand=" + key;
      a.dataset.brand = key;
      a.style.setProperty("--pillbg", BRANDS[key].btn);
      a.style.setProperty("--pillfg", BRANDS[key].btnfg);
      a.textContent = BRANDS[key].name;
      row.appendChild(a);
    });
  }

  if (!brand) {
    setTheme(BRANDS.chia);
    renderSwitch("");
    status.textContent = "Choose a brand gallery below.";
    document.getElementById("brand-title").textContent = "Brand Videos";
    document.getElementById("brand-count").textContent = "7 Galleries";
    document.getElementById("back-link").href = "content-creation.html";
    return;
  }

  setTheme(brand);
  document.body.dataset.brand = slug;
  renderSwitch(slug);
  document.getElementById("brand-title").textContent = brand.name;
  document.getElementById("back-link").href = "content-creation.html#" + brand.back;
  var logo = document.getElementById("brand-logo");
  logo.src = brand.logo;
  logo.alt = brand.name + " logo";
  logo.parentElement.classList.remove("chip");

  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6.5v11l9-5.5z" fill="#18181B"/></svg>';
  var PAUSE = '<svg class="ico-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 6h3.4v12H7zm6.6 0H17v12h-3.4z" fill="#18181B"/></svg>';
  var PLAY_SM = '<svg class="ico-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6.5v11l9-5.5z" fill="#18181B"/></svg>';
  var MUTED = '<svg class="ico-muted" viewBox="0 0 24 24" fill="none" stroke="#18181B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10v4h3l4 3V7L7 10H4z"/><path d="m16 10 4 4m0-4-4 4"/></svg>';
  var SOUND = '<svg class="ico-sound" viewBox="0 0 24 24" fill="none" stroke="#18181B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10v4h3l4 3V7L7 10H4z"/><path d="M16 9.5a4 4 0 0 1 0 5"/><path d="M18.5 7.5a7 7 0 0 1 0 9"/></svg>';

  function pauseOthers(except) {
    document.querySelectorAll("#gallery-grid video").forEach(function (video) {
      if (video !== except && !video.paused) video.pause();
    });
  }

  function bindReel(card, item, index) {
    var video = card.querySelector("video");
    if (!video) return;
    var playBtn = card.querySelector(".reelplay");
    var pauseBtn = card.querySelector(".reelpause");
    var muteBtn = card.querySelector(".reelmute");
    var label = item.title || ("reel " + index);

    function sync() {
      card.classList.toggle("is-playing", !video.paused);
      card.classList.toggle("is-unmuted", !video.muted && !video.paused);
      playBtn.setAttribute("aria-label", video.paused ? "Play " + label : "Pause " + label);
      pauseBtn.setAttribute("aria-label", video.paused ? "Play " + label : "Pause " + label);
      muteBtn.setAttribute("aria-label", video.muted ? "Unmute " + label : "Mute " + label);
    }

    function start() {
      pauseOthers(video);
      video.muted = false;
      var attempt = video.play();
      if (attempt && attempt.catch) attempt.catch(function () {});
      sync();
    }

    function toggle() {
      if (video.paused) start();
      else video.pause();
      sync();
    }

    playBtn.addEventListener("click", toggle);
    pauseBtn.addEventListener("click", function (event) {
      event.stopPropagation();
      toggle();
    });
    muteBtn.addEventListener("click", function (event) {
      event.stopPropagation();
      video.muted = !video.muted;
      sync();
    });
    video.addEventListener("click", toggle);
    video.addEventListener("play", function () {
      pauseOthers(video);
      sync();
    });
    video.addEventListener("pause", sync);
    video.addEventListener("ended", function () {
      video.currentTime = 0;
      sync();
    });
  }

  function reelCard(item, index) {
    var card = document.createElement("article");
    card.className = "reel";
    var media;
    if (item.image) {
      media = '<div class="reelstill"><img src="' + item.image + '" alt="' + (item.title || brand.name) + '"></div>';
    } else {
      media =
        '<div class="reelphone">' +
          '<video playsinline preload="metadata" poster="assets/videos/' + item.poster + '" aria-label="' + (item.title || brand.name) + '">' +
            '<source src="__cursor/assets/videos/' + item.video + '" type="video/mp4">' +
          "</video>" +
          '<button class="reelplay" type="button" aria-label="Play ' + item.title + '">' + PLAY + "</button>" +
          '<div class="reelctrl">' +
            '<button class="reelbtn reelpause" type="button" aria-label="Pause ' + item.title + '">' + PLAY_SM + PAUSE + "</button>" +
            '<button class="reelbtn reelmute" type="button" aria-label="Mute ' + item.title + '">' + MUTED + SOUND + "</button>" +
          "</div>" +
        "</div>";
    }
    var copy = "";
    if (item.title || item.caption) {
      copy = '<div class="reelcopy">' +
        (item.title ? "<h3>" + item.title + "</h3>" : "") +
        (item.caption ? "<p>" + item.caption + "</p>" : "") +
      "</div>";
    }
    card.innerHTML = media + copy;
    bindReel(card, item, index);
    return card;
  }

  var flow = FLOWS[slug];
  var count = 0;
  flow.sections.forEach(function (section) {
    section.items.forEach(function (item) { if (item.video) count += 1; });
  });
  document.getElementById("brand-count").textContent = count + (count === 1 ? " Video" : " Videos");
  status.hidden = true;
  grid.innerHTML = "";
  grid.className = "flow";

  flow.sections.forEach(function (section) {
    var block = document.createElement("section");
    block.className = "gsec";
    var heading = document.createElement("h2");
    heading.textContent = section.heading;
    block.appendChild(heading);
    if (section.intro) {
      var intro = document.createElement("p");
      intro.className = "gintro";
      intro.textContent = section.intro;
      block.appendChild(intro);
    }
    var row = document.createElement("div");
    row.className = "grow" + (section.items.length === 2 ? " two" : "");
    section.items.forEach(function (item, index) {
      row.appendChild(reelCard(item, index + 1));
    });
    block.appendChild(row);
    grid.appendChild(block);
  });

  if (flow.stats && flow.stats.length) {
    var stats = document.createElement("section");
    stats.className = "gstats" + (flow.analytics ? " has-shot" : "");
    stats.innerHTML = "<h2>Performance stats</h2>" + flow.stats.map(function (line) {
      return "<p>" + line + "</p>";
    }).join("");
    if (flow.analytics) {
      stats.innerHTML += '<figure class="ganalytics' + (flow.analytics.tall ? " tall" : "") + '"><img src="' + flow.analytics.src + '" alt="' + flow.analytics.alt + '"></figure>';
    }
    grid.appendChild(stats);
  }

  if (window.refreshPortfolioMotion) window.refreshPortfolioMotion();
})();
