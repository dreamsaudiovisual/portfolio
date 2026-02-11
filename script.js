function togglePortfolio(element) {
  const item = element.parentElement;
  const video = item.querySelector('.panel-video-player');

  // fecha os outros
  document.querySelectorAll('.portfolio-item').forEach(el => {
    if (el !== item) {
      el.classList.remove('active');

      const v = el.querySelector('.panel-video-player');
      if (v) {
        v.pause();
        v.currentTime = 0;
      }
    }
  });

  const isOpening = !item.classList.contains('active');
  item.classList.toggle('active');

  // autoplay ao abrir
  if (video && isOpening) {
    setTimeout(() => {
      video.play().catch(() => {});
    }, 300);
  }
}

function copyEmail() {
  const emailEl = document.getElementById("emailText");
  if (!emailEl) return;

  const email = emailEl.innerText;

  navigator.clipboard.writeText(email).then(() => {
    showToast("Email copiado");
  });
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.innerText = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}
