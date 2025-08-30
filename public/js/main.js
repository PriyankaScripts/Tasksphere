// Add Task API handler for the dashboard page
const addTaskForm = document.getElementById('add-task-form');
if (addTaskForm) {
  addTaskForm.addEventListener('submit', async function(e) {
    e.preventDefault();

    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;
    const dueDate = document.getElementById('dueDate').value;
    const priority = document.getElementById('priority').value;

    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, dueDate, priority })
      });

      const text = await res.text(); // 👀 get raw response
      console.log("Raw response:", text);

      try {
        const data = JSON.parse(text); // try parsing JSON
        console.log("Parsed JSON:", data);
        if (res.ok) {
          alert('Task added!');
          addTaskForm.reset();
        } else {
          alert(data.message || 'Failed to add task');
        }
      } catch (err) {
        console.error("❌ Not JSON, got HTML instead:", text);
        alert("❌ Server did not return JSON");
      }

    } catch (err) {
      alert('Error: ' + err.message);
    }
  });
}
