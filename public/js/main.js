document.getElementById("registerForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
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

// Add Task API handler example
// Assumes a form with id 'addTaskForm' and input with id 'taskTitle'
document.addEventListener('DOMContentLoaded', function() {
  const addTaskForm = document.getElementById('addTaskForm');
  if (addTaskForm) {
    addTaskForm.addEventListener('submit', async function(e) {
      e.preventDefault();
      const title = document.getElementById('taskTitle').value;
      try {
        const res = await fetch('/api/tasks', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ title })
        });
        const data = await res.json();
        if (res.ok) {
          alert('Task added!');
          // Optionally refresh task list or clear form
        } else {
          alert(data.message || 'Failed to add task');
        }
      } catch (err) {
        alert('Error: ' + err.message);
      }
    });
  }
});