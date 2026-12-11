const CAL_EMBED_SELECTOR = '[data-cal-embed]';

const MODAL_HTML = `
  <div class="pvg-overlay" data-pvg-overlay hidden>
    <div class="vfy-card pvg-card" role="dialog" aria-modal="true" aria-labelledby="pvg-title">
      <button class="pvg-close" type="button" aria-label="Close" data-pvg-close>&times;</button>
      <h2 class="pvg-title" id="pvg-title">Book a Launchpoint demo</h2>
      <div data-pvg-step="form">
        <p class="vfy-sub">Tell us where to send your calendar invite and a product specialist will walk you through creator sourcing, verification, and automated payouts.</p>
        <label class="vfy-label" for="pvg-email">Work email</label>
        <input id="pvg-email" class="vfy-input" type="email" autocomplete="email" placeholder="you@company.com" data-pvg-email />
        <label class="vfy-label" for="pvg-company">Company</label>
        <input id="pvg-company" class="vfy-input" type="text" autocomplete="organization" placeholder="Company name" data-pvg-company />
        <button class="button button-dark vfy-action" type="button" data-pvg-submit>Continue to schedule</button>
        <p class="vfy-note">Launch with thousands of vetted creators in days, not months.</p>
      </div>
      <div data-pvg-step="done" hidden>
        <p class="vfy-sub" data-pvg-confirm>Your demo request is ready.</p>
        <a class="button button-dark vfy-action" href="https://cal.com/forms/888481e9-90ab-4c1e-a089-8106d634f498" target="_blank" rel="noopener" data-pvg-cal-link>Open booking calendar</a>
        <button class="vfy-resend" type="button" data-pvg-reset>Edit email</button>
      </div>
      <p class="vfy-error" data-pvg-error hidden></p>
    </div>
  </div>
`;

let modalInstance = null;

function ensureModal() {
  if (modalInstance) return modalInstance;
  const wrapper = document.createElement('div');
  wrapper.innerHTML = MODAL_HTML;
  const overlay = wrapper.firstElementChild;
  document.body.appendChild(overlay);

  const elements = {
    overlay,
    steps: {
      form: overlay.querySelector('[data-pvg-step="form"]'),
      done: overlay.querySelector('[data-pvg-step="done"]'),
    },
    email: overlay.querySelector('[data-pvg-email]'),
    company: overlay.querySelector('[data-pvg-company]'),
    submit: overlay.querySelector('[data-pvg-submit]'),
    confirm: overlay.querySelector('[data-pvg-confirm]'),
    calLink: overlay.querySelector('[data-pvg-cal-link]'),
    reset: overlay.querySelector('[data-pvg-reset]'),
    error: overlay.querySelector('[data-pvg-error]'),
  };

  function showStep(step) {
    for (const [key, node] of Object.entries(elements.steps)) {
      node.hidden = key !== step;
    }
    elements.error.hidden = true;
  }

  function showError(msg) {
    elements.error.textContent = msg;
    elements.error.hidden = false;
  }

  function close() {
    overlay.hidden = true;
    document.body.style.overflow = '';
  }

  elements.submit.addEventListener('click', () => {
    const email = elements.email.value.trim();
    if (!email || !email.includes('@')) {
      showError('Enter a valid work email to continue.');
      return;
    }
    const calUrl = new URL('https://cal.com/forms/888481e9-90ab-4c1e-a089-8106d634f498');
    calUrl.searchParams.set('email', email);
    elements.calLink.href = calUrl.toString();
    elements.confirm.textContent = `Demo details prepared for ${email}. Pick a time on our calendar to confirm your walkthrough.`;
    showStep('done');
  });

  elements.reset.addEventListener('click', () => {
    showStep('form');
    elements.email.focus();
  });

  elements.email.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') elements.submit.click();
  });

  elements.company.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') elements.submit.click();
  });

  overlay.querySelector('[data-pvg-close]').addEventListener('click', close);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !overlay.hidden) close();
  });

  modalInstance = { elements, showStep, close };
  return modalInstance;
}

function openDemoModal(prefillEmail = '') {
  const modal = ensureModal();
  modal.elements.overlay.hidden = false;
  document.body.style.overflow = 'hidden';
  if (prefillEmail) {
    modal.elements.email.value = String(prefillEmail);
    modal.showStep('form');
    modal.elements.company.focus();
  } else {
    modal.showStep('form');
    modal.elements.email.focus();
  }
}

document.addEventListener('submit', (e) => {
  const form = e.target;
  if (e.defaultPrevented || !(form instanceof HTMLFormElement) || !form.matches('.hero-intake')) return;
  e.preventDefault();
  const email = new FormData(form).get('email');
  openDemoModal(email ? String(email) : '');
});

document.addEventListener('click', (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const trigger = e.target instanceof Element ? e.target.closest(CAL_EMBED_SELECTOR) : null;
  if (!trigger) return;
  e.preventDefault();
  openDemoModal();
});
