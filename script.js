// Md. Tanjim Hossain — Portfolio interactions
(() => {
  const progressBar = document.getElementById("progress-bar");

  function updateProgress() {
    if (!progressBar) return;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progressBar.style.width = `${progress}%`;
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  // Reveal elements as they enter the viewport.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  // Count-up statistics.
  const counters = document.querySelectorAll(".counter");
  const animateCounter = element => {
    if (element.dataset.counted) return;
    element.dataset.counted = "true";
    const target = Number(element.dataset.target || element.textContent);
    const decimals = Number(element.dataset.decimals || 0);
    const duration = 1200;
    const start = performance.now();
    const step = now => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = (target * eased).toFixed(decimals);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(counter => counterObserver.observe(counter));
  } else {
    counters.forEach(animateCounter);
  }

  // Project and site image lightbox.
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-img");

  window.openLightbox = function (src) {
    if (!lightbox || !lightboxImage) return;
    lightboxImage.src = src;
    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
  };

  window.closeLightbox = function () {
    if (!lightbox) return;
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
    if (lightboxImage) lightboxImage.src = "";
  };

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") window.closeLightbox();
  });

  if (lightboxImage) {
    lightboxImage.addEventListener("click", event => event.stopPropagation());
  }
})();
