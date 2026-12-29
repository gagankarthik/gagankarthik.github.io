const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const hover = !calm && matchMedia('(hover: hover)').matches;
const clamp = (n) => Math.min(1, Math.max(0, n));

/* A pinned scene: scroll position picks data-step, buttons jump to a step.
   draw(at) gets the exact position, 0 to buttons.length. */
function scene(el, buttons, draw) {
  const count = buttons.length;
  el.classList.add('live');
  const travel = () => el.offsetHeight - innerHeight;
  let raf = 0;
  const frame = () => {
    raf = requestAnimationFrame(frame);
    const at = clamp(-el.getBoundingClientRect().top / travel()) * count;
    const step = draw(at) ?? Math.min(count - 1, Math.floor(at));
    if (buttons[step].hasAttribute('aria-current')) return;
    el.dataset.step = step;
    buttons.forEach((b, i) => (i === step ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')));
  };
  new IntersectionObserver(([e]) => {
    cancelAnimationFrame(raf);
    if (e.isIntersecting) frame();
  }).observe(el);
  buttons.forEach((b, i) => b.addEventListener('click', () => {
    // aim a little inside the step so rounding never lands on the previous one
    const top = el.getBoundingClientRect().top + scrollY + travel() * (i ? (i + .3) / count : 0);
    scrollTo({ top, behavior: calm ? 'instant' : 'smooth' });
  }));
}

const intro = document.querySelector('.intro');
if (intro) {
  const rig = intro.querySelector('.rig');
  const buttons = [...intro.querySelectorAll('.stepper button')];
  scene(intro, buttons, (at) => {
    rig.style.setProperty('--turn', (at % 1).toFixed(3));
    buttons.forEach((b, i) => b.style.setProperty('--fill', clamp(at - i).toFixed(3)));
  });
  if (hover) {
    intro.addEventListener('pointermove', (e) => {
      rig.style.setProperty('--mx', (e.clientX / innerWidth - .5).toFixed(3));
      rig.style.setProperty('--my', (e.clientY / innerHeight - .5).toFixed(3));
    }, { passive: true });
  }
}

/* Product drum: each screen rests for the first half of its step, then turns to the next. */
const reel = document.querySelector('.reel');
if (reel) {
  const turn = reel.querySelector('.turn');
  const buttons = [...reel.querySelectorAll('.names button')];
  scene(reel, buttons, (at) => {
    const step = Math.min(buttons.length - 1, Math.floor(at));
    const t = step === buttons.length - 1 ? 0 : clamp((at - step - .5) / .5);
    const pos = step + (calm ? Math.round(t) : t * t * (3 - 2 * t));
    turn.style.setProperty('--pos', pos.toFixed(4));
    return Math.round(pos);
  });
}

/* Round footer button leans toward the pointer. */
const orb = document.querySelector('.orb');
if (orb && hover) {
  orb.addEventListener('pointermove', (e) => {
    const r = orb.parentElement.getBoundingClientRect();
    orb.style.setProperty('--dx', `${(e.clientX - r.left - orb.offsetLeft - orb.offsetWidth / 2) * .35}px`);
    orb.style.setProperty('--dy', `${(e.clientY - r.top - orb.offsetTop - orb.offsetHeight / 2) * .35}px`);
  });
  orb.addEventListener('pointerleave', () => orb.removeAttribute('style'));
}

/* Contact form: no backend, so it opens the visitor's mail client. */
const form = document.getElementById('contact-form');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const note = document.getElementById('cf-note');
  let firstBad = null;
  for (const el of form.querySelectorAll('input, textarea')) {
    const bad = !el.value.trim() || !el.checkValidity();
    el.setAttribute('aria-invalid', bad);
    document.getElementById(`${el.id}-err`).hidden = !bad;
    if (bad) firstBad ??= el;
  }
  if (firstBad) { note.textContent = ''; firstBad.focus(); return; }
  const [name, email, message] = ['name', 'email', 'message'].map((k) => form.elements[k].value.trim());
  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
  location.href = `mailto:mullapudi.gagankarthik@gmail.com?subject=${subject}&body=${body}`;
  note.textContent = 'Opening your email app. If nothing happens, write to the address on this page.';
});
