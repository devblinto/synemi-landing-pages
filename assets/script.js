// Dummy calendar only: lets a date and a time be highlighted. Remove with the placeholder.
document.querySelectorAll('[data-pick]').forEach((group) => {
  group.addEventListener('click', (event) => {
    const button = event.target.closest('button:not([disabled])');
    if (!button) return;
    group.querySelectorAll('[aria-pressed="true"]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    button.setAttribute('aria-pressed', 'true');
  });
});

// Hero video: autoplays muted; the button pauses it, and reduced-motion visitors start paused.
document.querySelectorAll('[data-video-toggle]').forEach((button) => {
  const video = button.parentElement.querySelector('video');
  const sync = () => {
    button.classList.toggle('is-paused', video.paused);
    button.setAttribute('aria-label', video.paused ? 'Play video' : 'Pause video');
  };
  video.addEventListener('play', sync);
  video.addEventListener('pause', sync);
  button.addEventListener('click', () => (video.paused ? video.play() : video.pause()));
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    video.autoplay = false;
    video.pause();
  }
  sync();
});
