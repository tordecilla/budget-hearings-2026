(() => {
  let active, pinned = false;
  function close() {
    if (!active) return;
    active.nextElementSibling.hidden = true;
    active.setAttribute('aria-expanded', 'false');
    active = null;
    pinned = false;
  }
  function show(button) {
    if (button === active) return;
    close();
    active = button;
    const tip = document.getElementById(button.getAttribute('aria-describedby'));
    const box = button.getBoundingClientRect();
    tip.hidden = false;
    button.setAttribute('aria-expanded', 'true');
    tip.style.left = Math.max(12, Math.min(box.left, innerWidth - tip.offsetWidth - 12)) + 'px';
    tip.style.top = (box.bottom + tip.offsetHeight + 12 <= innerHeight
      ? box.bottom + 6 : box.top - tip.offsetHeight - 6) + 'px';
  }
  document.querySelectorAll('#bicam .decision-text').forEach(button => {
    button.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse' && !pinned) show(button);
    });
    button.addEventListener('pointerleave', () => {
      if (active === button && !pinned && !button.matches(':focus-visible')) close();
    });
    button.addEventListener('focus', () => {
      if (button.matches(':focus-visible')) show(button);
    });
    button.addEventListener('blur', () => {
      if (active === button) close();
    });
    button.addEventListener('click', () => {
      if (active === button && pinned) return close();
      show(button);
      pinned = true;
    });
  });
  document.addEventListener('pointerdown', event => {
    if (active && !active.contains(event.target)) close();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') close();
  });
  window.addEventListener('resize', close);
  window.addEventListener('scroll', close, {passive: true});
})();
