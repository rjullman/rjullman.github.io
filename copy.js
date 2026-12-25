const button = document.querySelector('#clipboard');
const label = button.querySelector('#address');
const icon = button.querySelector('use');
const feedback = document.querySelector('.email [role="status"]');
const address = ['robert', 'j', 'ullman'].join('.') + '@' + ['gmail', 'com'].join('.');

label.textContent = address;
button.setAttribute('aria-label', 'Copy email address ' + address);
button.hidden = false;

let reset;
button.addEventListener('click', async event => {
  // Let visitors drag to select text without overwriting their clipboard.
  const selection = window.getSelection();
  if (event.detail && selection?.containsNode(label, true) && !selection.isCollapsed) return;

  clearTimeout(reset);
  button.dataset.feedback = '';
  try {
    await navigator.clipboard.writeText(address);
    icon.setAttribute('href', '#check');
    feedback.textContent = 'Copied!';
  } catch {
    // Clipboard access can be unavailable or denied by the browser.
    icon.setAttribute('href', '#copy');
    selection?.selectAllChildren(label);
    feedback.textContent = selection?.toString() === address
      ? 'Email selected. Copy manually.'
      : 'Select the address to copy it.';
  }
  // The links below the button can be offscreen on short displays.
  if (feedback.getBoundingClientRect().bottom > window.innerHeight) {
    feedback.classList.add('pinned');
  }
  reset = setTimeout(() => {
    feedback.classList.remove('pinned');
    feedback.textContent = '';
    icon.setAttribute('href', '#copy');
    delete button.dataset.feedback;
  }, 2200);
});
