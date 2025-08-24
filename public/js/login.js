// public/js/login.js
// Handles login form submission

document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('loginForm');
  if (form) {
    form.addEventListener('submit', async function(e) {
      e.preventDefault();
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });
        const data = await res.json();
        if (res.ok) {
          alert('Login successful! Redirecting to dashboard...');
          window.location.href = '/dashboard';
        } else {
          alert(data.msg || 'Login failed.');
        }
      } catch (err) {
        alert('An error occurred. Please try again.');
      }
    });
  }
});
