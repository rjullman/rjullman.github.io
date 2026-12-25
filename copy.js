const button = document.querySelector('#clipboard');
if (window.isSecureContext && navigator.clipboard?.writeText) {
  const address = document.querySelector('.email a').textContent;
  const status = button.querySelector('[role="status"]');
  let timer;
  button.hidden = false;
  button.addEventListener('click', async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(address);
      status.textContent = 'Copied!';
    } catch {
      status.textContent = 'Select the address to copy it';
    }
    timer = setTimeout(() => { status.textContent = ''; }, 2300);
  });
}
