const elements = document.querySelectorAll(
  '.hero-tag, .hero h1, .hero p, .hero-actions, .hero-stats, .service-card, .tracking-box, .pricing-card, .form-card, .contact-card, .testimonial-card, .value-card'
);

let delay = 0;

elements.forEach((el) => {
  el.classList.add('fade-in');
  if (delay < 4) {
    el.classList.add(`delay-${delay}`);
    delay += 1;
  } else {
    delay = 0;
  }
});

const scrollToSection = (selector) => {
  const target = document.querySelector(selector);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

const getQuoteBtn = document.getElementById('btn-get-quote');
if (getQuoteBtn) {
  getQuoteBtn.addEventListener('click', () => scrollToSection('#pricing'));
}

const getStartedBtn = document.getElementById('btn-get-started');
if (getStartedBtn) {
  getStartedBtn.addEventListener('click', () => scrollToSection('#services'));
}

const trackPackageBtn = document.getElementById('btn-track-package');
if (trackPackageBtn) {
  trackPackageBtn.addEventListener('click', () => {
    scrollToSection('#track');
    const input = document.getElementById('tracking-input');
    if (input) {
      input.focus();
    }
  });
}

const trackSubmitBtn = document.getElementById('btn-track-submit');
if (trackSubmitBtn) {
  trackSubmitBtn.addEventListener('click', () => {
    const input = document.getElementById('tracking-input');
    const value = input ? input.value.trim() : '';
    const id = value || 'LGS123456789';
    const msg = document.getElementById('tracking-message');
    if (msg) {
      msg.textContent = `Tracking update for ${id}: In transit, arriving in 2 business days.`;
      msg.classList.add('show');
    }
    const results = document.getElementById('tracking-results');
    const trackingId = document.getElementById('tracking-id');
    const progress = document.getElementById('tracking-progress');
    const progressLabel = document.getElementById('tracking-progress-label');
    const history = document.getElementById('tracking-history');
    const status = document.getElementById('tracking-status');
    const origin = document.getElementById('tracking-origin');
    const destination = document.getElementById('tracking-destination');
    const eta = document.getElementById('tracking-eta');
    const location = document.getElementById('tracking-location');

    if (trackingId) trackingId.textContent = id;
    if (status) status.textContent = 'In Transit';
    if (origin) origin.textContent = 'Shanghai, China';
    if (destination) destination.textContent = 'Los Angeles, USA';
    if (eta) eta.textContent = '2025-08-15';
    if (location) location.textContent = 'Pacific Ocean - En Route';
    if (progress && progressLabel) {
      const pct = 65;
      progress.style.width = `${pct}%`;
      progressLabel.textContent = `${pct}%`;
    }
    if (history) {
      history.innerHTML = `
        <div class="history-item">
          <div class="history-title">Departed</div>
          <div class="history-meta">Shanghai Port • 2025-08-12 09:30</div>
        </div>
        <div class="history-item">
          <div class="history-title">In Transit</div>
          <div class="history-meta">Pacific Ocean • 2025-08-13 14:20</div>
        </div>
        <div class="history-item">
          <div class="history-title">In Transit</div>
          <div class="history-meta">Approaching LA Port • 2025-08-14 18:45</div>
        </div>
        <div class="history-item highlight">
          <div class="history-title">Estimated Arrival</div>
          <div class="history-meta">Los Angeles • 2025-08-15 10:00</div>
        </div>
      `;
    }
    if (results) {
      results.classList.add('show');
    }
  });
}

const submitRequestBtn = document.getElementById('btn-submit-request');
if (submitRequestBtn) {
  submitRequestBtn.addEventListener('click', () => {
    const msg = document.getElementById('quote-message');
    if (msg) {
      msg.textContent = 'Request submitted! Our team will reach out within 24 hours.';
      msg.classList.add('show');
    }
  });
}
