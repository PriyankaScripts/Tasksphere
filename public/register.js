// public/js/register.js
// Handles registration form submission

document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('registerForm');
  if (form) {
    form.addEventListener('submit', async function(e) {
      e.preventDefault();
      const username = document.getElementById('username').value;
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      try {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, email, password })
        });
        const data = await res.json();
        if (res.ok) {
          alert('Registration successful! Please login.');
          window.location.href = '/login';
        } else {
          alert(data.message || 'Registration failed.');
        }
      } catch (err) {
        alert('An error occurred. Please try again.');
      }
    });
  }
});
