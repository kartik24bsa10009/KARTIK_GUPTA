document.addEventListener('DOMContentLoaded', function () {
  const statusEl = document.getElementById('status');
  if (statusEl) {
    statusEl.textContent = 'Server time: ' + new Date().toLocaleString();
  }

  const regBtn = document.getElementById('regBtn');
  if (regBtn) {
    regBtn.addEventListener('click', function (e) {
      e.preventDefault();
      const msg = document.getElementById('regMsg');
      msg.textContent = 'Registration submitted successfully! Confirmation will be sent via email.';
    });
  }
});
