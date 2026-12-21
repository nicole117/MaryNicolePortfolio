(function () {
  var phones = Array.prototype.slice.call(document.querySelectorAll("[data-phone]"));

  function sync(phone) {
    var video = phone.querySelector("video");
    phone.classList.toggle("is-paused", video.paused);
    phone.classList.toggle("is-unmuted", !video.muted);
    var playBtn = phone.querySelector(".pvplay");
    var muteBtn = phone.querySelector(".pvmute");
    playBtn.setAttribute("aria-label", video.paused ? "Play video" : "Pause video");
    muteBtn.setAttribute("aria-label", video.muted ? "Unmute video" : "Mute video");
  }

  function muteOthers(except) {
    phones.forEach(function (phone) {
      var video = phone.querySelector("video");
      if (video !== except && !video.muted) {
        video.muted = true;
        sync(phone);
      }
    });
  }

  phones.forEach(function (phone) {
    var video = phone.querySelector("video");
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    var playAttempt = video.play();
    if (playAttempt && playAttempt.catch) playAttempt.catch(function () {});

    phone.querySelector(".pvplay").addEventListener("click", function (event) {
      event.preventDefault();
      if (video.paused) {
        var attempt = video.play();
        if (attempt && attempt.catch) attempt.catch(function () {});
      } else {
        video.pause();
      }
      sync(phone);
    });

    phone.querySelector(".pvmute").addEventListener("click", function (event) {
      event.preventDefault();
      if (video.muted) {
        muteOthers(video);
        video.muted = false;
        if (video.paused) {
          var attempt = video.play();
          if (attempt && attempt.catch) attempt.catch(function () {});
        }
      } else {
        video.muted = true;
      }
      sync(phone);
    });

    video.addEventListener("play", function () { sync(phone); });
    video.addEventListener("pause", function () { sync(phone); });
    sync(phone);
  });
})();
