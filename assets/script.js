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

// Clicking the hero video opens it in the lightbox from the start, with sound. The hero clip waits meanwhile.
document.querySelectorAll('[data-video-open]').forEach((opener) => {
  const clip = opener.parentElement.querySelector('video');
  const lightbox = document.querySelector('[data-lightbox]');
  const player = lightbox.querySelector('video');
  let resume = false;

  opener.addEventListener('click', () => {
    resume = !clip.paused;
    clip.pause();
    if (!player.src) player.src = clip.currentSrc || clip.src;
    player.currentTime = 0;
    player.muted = false;
    lightbox.showModal();
    player.play().catch(() => {}); // if the browser refuses, the controls are there
  });

  // The browser can send "close" late, so stop the sound on the click or Esc itself.
  const stop = () => {
    player.pause();
    if (resume) clip.play();
    resume = false;
  };
  lightbox.addEventListener('click', (event) => {
    if (event.target !== lightbox && !event.target.closest('[data-lightbox-close]')) return;
    stop();
    lightbox.close();
  });
  lightbox.addEventListener('cancel', stop);
  lightbox.addEventListener('close', stop);
});
