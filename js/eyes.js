
document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('header') || document.body;
  const container = document.createElement('div');
  container.id = 'eyes';
  container.innerHTML = `
    <div style="display:flex;justify-content:center;gap:20px;margin:20px 0;">
      <svg viewBox="0 0 120 120" class="eye" style="width:120px;height:120px;filter:drop-shadow(0 0 8px rgba(255,113,248,0.3));">
        <circle cx="60" cy="60" r="56" fill="white" stroke="#111" stroke-width="6"/>
        <circle class="pupil" cx="60" cy="60" r="20" fill="#111"/>
      </svg>
      <svg viewBox="0 0 120 120" class="eye" style="width:120px;height:120px;filter:drop-shadow(0 0 8px rgba(255,113,248,0.3));">
        <circle cx="60" cy="60" r="56" fill="white" stroke="#111" stroke-width="6"/>
        <circle class="pupil" cx="60" cy="60" r="20" fill="#111"/>
      </svg>
    </div>`;
  header.insertAdjacentElement('afterend', container);

  const eyes = Array.from(container.querySelectorAll('.eye'));
  const maxOffset = 22;
  function movePupils(x, y) {
    eyes.forEach(svg => {
      const rect = svg.getBoundingClientRect();
      const cx = rect.left + rect.width/2;
      const cy = rect.top + rect.height/2;
      const dx = x - cx;
      const dy = y - cy;
      const angle = Math.atan2(dy, dx);
      const px = 60 + Math.cos(angle) * maxOffset;
      const py = 60 + Math.sin(angle) * maxOffset;
      svg.querySelector('.pupil').setAttribute('cx', px);
      svg.querySelector('.pupil').setAttribute('cy', py);
    });
  }
  window.addEventListener('mousemove', e => movePupils(e.clientX, e.clientY), {passive:true});
  window.addEventListener('touchmove', e => {
    const t = e.touches[0]; if (t) movePupils(t.clientX, t.clientY);
  }, {passive:true});
  movePupils(window.innerWidth/2, window.innerHeight/2);
});
