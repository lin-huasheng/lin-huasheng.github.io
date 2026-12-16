const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const previews = document.querySelectorAll('.motion-grid video');
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    const video = entry.target;
    if (entry.intersectionRatio < 0.25) {
      if (!video.paused) {
        video.dataset.autoPause = '1';
        video.pause();
      }
    } else if (!reducedMotion.matches && !video.dataset.stopped) {
      video.play().catch(() => {});
    }
  }
}, {threshold: 0.25});
for (const video of previews) {
  video.muted = true;
  video.addEventListener('pause', () => {
    if (!video.dataset.autoPause) video.dataset.stopped = '1';
    delete video.dataset.autoPause;
  });
  video.addEventListener('play', () => delete video.dataset.stopped);
  observer.observe(video);
}
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) previews.forEach(video => video.pause());
});
