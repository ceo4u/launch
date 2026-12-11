const video = document.querySelector('[data-hero-video]');
const playButton = document.querySelector('[data-hero-play]');

if (video && playButton) {
  video.removeAttribute('controls');

  playButton.addEventListener('click', () => {
    video.controls = true;
    video.focus({ preventScroll: true });
    video.play().catch(() => {});
  });

  video.addEventListener('play', () => {
    playButton.hidden = true;
  });

  video.addEventListener('ended', () => {
    video.controls = false;
    video.currentTime = 0;
    playButton.hidden = false;
  });
}
