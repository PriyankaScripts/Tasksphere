const express = require("express");
const router = express.Router();
const Task = require("../models/Task"); // Import the Task model

router.post("/", async (req, res) => {
  try {
    const { title, description, dueDate, priority } = req.body;

    // Create a new task instance using the data from the request body
    const newTask = new Task({
      title,
      description,
      dueDate,
      priority,
    });

    // Save the new task to the database
    const savedTask = await newTask.save();
    
    // Send a JSON response back to the client
    res.status(201).json({ 
      message: "Task added successfully!", 
      task: savedTask 
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;