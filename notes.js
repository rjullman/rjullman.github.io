// Native popovers handle keyboard dismissal, outside clicks and focus order.
for (const trigger of document.querySelectorAll('.aside-link')) {
  const note = trigger.popoverTargetElement;
  if (!note) {
    trigger.replaceWith(trigger.textContent);
    continue;
  }
  function place() {
    if (!note.matches(':popover-open')) return;
    const anchor = trigger.getBoundingClientRect();
    const width = document.documentElement.clientWidth;
    const height = window.innerHeight;
    const middle = anchor.left + anchor.width / 2;
    const gap = 12;
    note.style.maxHeight = (height - 2 * gap) + 'px';
    const size = note.offsetHeight;
    const column = trigger.closest('main').getBoundingClientRect();
    if (column.left >= note.offsetWidth + 32 && size < height - 2 * gap) {
      const right = middle >= width / 2;
      const center = anchor.top + anchor.height / 2;
      const top = Math.max(gap, Math.min(center - size / 2, height - size - gap));
      note.style.left = (right ? column.right + 20 : column.left - note.offsetWidth - 20) + 'px';
      note.style.top = Math.round(top) + 'px';
      note.style.setProperty('--tip', Math.max(22, Math.min(center - top, size - 22)) + 'px');
      note.dataset.placed = right ? 'right' : 'left';
      return;
    }
    const left = Math.max(gap, Math.min(middle - note.offsetWidth / 2, width - note.offsetWidth - gap));
    const tip = Math.max(24, Math.min(middle - left, note.offsetWidth - 24));
    note.style.left = Math.round(left) + 'px';
    note.style.setProperty('--tip', tip + 'px');
    const above = anchor.top - size - 7;
    const below = anchor.bottom + 7;
    const fitsAbove = above >= gap;
    const fitsBelow = below + size <= height - gap;
    const side = fitsBelow ? 'below' : fitsAbove ? 'above' : 'center';
    const top = side === 'above' ? above : side === 'below' ? below : (height - size) / 2;
    note.style.top = Math.round(top) + 'px';
    note.dataset.placed = side;
  }
  note.addEventListener('beforetoggle', event => {
    if (event.newState === 'open') {
      trigger.dataset.active = '';
      requestAnimationFrame(place);
      window.addEventListener('resize', place);
      window.addEventListener('scroll', place, {passive: true});
    } else {
      delete trigger.dataset.active;
      delete note.dataset.placed;
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place);
    }
  });
}
