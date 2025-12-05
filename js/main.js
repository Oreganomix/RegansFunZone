
document.addEventListener('DOMContentLoaded', () => {
  // Footer year
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Fake visit counter
  const k = 'regan_fun_visits';
  let v = parseInt(localStorage.getItem(k) || '0', 10) + 1;
  localStorage.setItem(k, v);
  const slot = document.getElementById('visits');
  if (slot) slot.textContent = v.toString();

  // Contact form handler
  const contact = document.getElementById('contact-form');
  if (contact) {
    contact.addEventListener('submit', e => {
      e.preventDefault();
      const msg = contact.querySelector('.form-msg');
      if (!contact.checkValidity()) {
        msg.textContent = 'Please fill out all required fields correctly.';
        msg.style.color = '#ffca3a';
        contact.reportValidity();
        return;
      }
      msg.textContent = '✨ Form is ready to submit! (No backend wired yet.)';
      msg.style.color = '#7ef08a';
      contact.reset();
    });
  }

  // Anonymous feedback handler
  const fb = document.getElementById('feedback-form');
  if (fb) {
    fb.addEventListener('submit', e => {
      e.preventDefault();
      const msg = fb.querySelector('.form-msg');
      if (!fb.checkValidity()) {
        msg.textContent = 'Please pick a category and write your suggestion.';
        msg.style.color = '#ffca3a';
        fb.reportValidity();
        return;
      }
      msg.textContent = '🎉 Thanks for the anonymous note! (Stored locally only.)';
      msg.style.color = '#7ef08a';
      const notes = JSON.parse(localStorage.getItem('anon_notes') || '[]');
      const data = Object.fromEntries(new FormData(fb).entries());
      notes.push({ ...data, at: new Date().toISOString() });
      localStorage.setItem('anon_notes', JSON.stringify(notes));
      fb.reset();
    });
  }
});
