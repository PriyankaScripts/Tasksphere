document.getElementById("registerForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password }),
    });

    const data = await res.json();
    if (res.ok) {
      alert("✅ Registration successful! Please log in.");
      window.location.href = "/login";
    } else {
      alert("❌ " + (data.message || "Registration failed"));
    }
  } catch (err) {
    alert("❌ Error: " + err.message);
  }
});
