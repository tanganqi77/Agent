const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');

let tasks = [];

function loadTasks() {
  const saved = localStorage.getItem('tasks');
  if (saved) {
    tasks = JSON.parse(saved);
  }
  renderTasks();
}

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
  const hasTasks = tasks.length > 0;
  emptyState.style.display = hasTasks ? 'none' : 'block';
  
  taskList.innerHTML = '';
  
  if (hasTasks) {
    tasks.forEach((task, index) => {
      const li = document.createElement('li');
      li.className = `task-item ${task.completed ? 'completed' : ''}`;
      li.innerHTML = `
        <span class="task-text">${task.text}</span>
        <button class="delete-btn" data-index="${index}">×</button>
      `;
      li.addEventListener('click', () => toggleComplete(index));
      taskList.appendChild(li);
    });
  } else {
    taskList.appendChild(emptyState);
    emptyState.style.display = 'block';
  }
}

function addTask() {
  const text = taskInput.value.trim();
  if (text) {
    tasks.push({ text, completed: false });
    taskInput.value = '';
    saveTasks();
    renderTasks();
  }
}

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTask();
});

taskList.addEventListener('click', (e) => {
  if (e.target.classList.contains('delete-btn')) {
    e.stopPropagation();
    const index = parseInt(e.target.dataset.index);
    deleteTask(index);
  }
});

loadTasks();
