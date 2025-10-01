let tasks = [];

// Add task with reminder
function addTask() {
  const input = document.getElementById("taskInput");
  const reminderInput = document.getElementById("reminderInput");

  const taskText = input.value.trim();
  const reminderTime = reminderInput.value;

  if (taskText === "") return;

  tasks.push({ 
    text: taskText, 
    completed: false, 
    reminder: reminderTime ? new Date(reminderTime) : null,
    reminded: false
  });

  input.value = "";
  reminderInput.value = "";
  renderTasks();
}

// Toggle completion
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

// Edit task
function editTask(index) {
  const newTask = prompt("Edit Task:", tasks[index].text);
  if (newTask !== null && newTask.trim() !== "") {
    tasks[index].text = newTask.trim();
    renderTasks();
  }
}

// Delete task
function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

// Render task list
function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";

    const span = document.createElement("span");
    span.textContent = task.text;

    const actions = document.createElement("div");
    actions.className = "actions";

    // Reminder display
    if (task.reminder) {
      const reminderSpan = document.createElement("small");
      reminderSpan.style.color = "#00d4ff";
      reminderSpan.textContent = " ⏰ " + task.reminder.toLocaleString();
      span.appendChild(reminderSpan);
    }

    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = task.completed ? "Undo" : "Done";
    toggleBtn.className = "toggle";
    toggleBtn.onclick = () => toggleTask(index);

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "edit";
    editBtn.onclick = () => editTask(index);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete";
    deleteBtn.onclick = () => deleteTask(index);

    actions.appendChild(toggleBtn);
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(actions);
    list.appendChild(li);
  });

  updateProgress();
}

// Update progress bar
function updateProgress() {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const percent = total ? Math.round((completed / total) * 100) : 0;

  document.getElementById("progress").style.width = percent + "%";
  document.getElementById("progressText").textContent = percent + "% Completed";
}

// Check reminders every 5 seconds
setInterval(() => {
  const now = new Date();
  tasks.forEach(task => {
    if (task.reminder && !task.reminded && now >= task.reminder) {
      alert("⚡ Reminder: " + task.text);
      document.getElementById("reminderSound").play();
      task.reminded = true; // prevent repeated alerts
    }
  });
}, 5000);