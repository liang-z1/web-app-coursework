let tasks = { new: [], progress: [], finished: [], all: [] };
let currentView = 'new';

async function initializeApp() {
  const response = await fetch('/api/tasks');
  const data = await response.json();
  tasks.new = data.new;
  tasks.progress = data.progress;
  tasks.finished = data.finished;
  updateAllTasks();
  updateTaskCounts();
  showDashboard();
}

function generateId() {
  return 'task_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

function updateAllTasks() {
  tasks.all = [...tasks.new, ...tasks.progress];
}

function updateTaskCounts() {
  document.getElementById('new-count').textContent = tasks.new.length;
  document.getElementById('progress-count').textContent = tasks.progress.length;
  document.getElementById('finished-count').textContent = tasks.finished.length;
  document.getElementById('all-count').textContent = tasks.all.length;
}

function showDashboard() {
  document.getElementById('dashboard').style.display = 'block';
  document.getElementById('task-view').style.display = 'none';
  updateTaskCounts();
}

function showTaskView(category) {
  currentView = category;
  const titles = { new: 'New Task', progress: 'In Progress', finished: 'Finished', all: 'All Task' };
  document.getElementById('task-view-title').textContent = titles[category];
  document.getElementById('dashboard').style.display = 'none';
  document.getElementById('task-view').style.display = 'block';
  renderTaskList(category);
}

function renderTaskList(category) {
  const taskList = document.getElementById('task-list');
  const taskData = tasks[category];
  taskList.innerHTML = '';
  if (taskData.length === 0) {
    taskList.innerHTML = '<div class="empty-state">No tasks yet. Click "Add Task" to create one.</div>';
    return;
  }
  taskData.forEach(task => {
    const taskItem = document.createElement('div');
    taskItem.className = 'task-item';
    taskItem.dataset.taskId = task.id;
    const taskText = document.createElement('div');
    taskText.className = 'task-text';
    taskText.textContent = task.description;
    taskItem.appendChild(taskText);
    if (category !== 'finished') {
      const checkbox = document.createElement('div');
      checkbox.className = 'task-checkbox';
      checkbox.onclick = () => completeTask(task.id, category);
      checkbox.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
          <path d="M5 12l5 5L20 7"></path>
        </svg>
      `;
      taskItem.appendChild(checkbox);
    }
    taskList.appendChild(taskItem);
  });
}

function showAddTaskDialog() {
  document.getElementById('add-task-dialog').style.display = 'flex';
  document.getElementById('task-input').value = '';
  document.getElementById('task-input').focus();
}

function closeAddTaskDialog() {
  document.getElementById('add-task-dialog').style.display = 'none';
}

async function createNewTask(description) {
  const response = await fetch('/api/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ description: description })
  });
  const newTask = await response.json();
  tasks.new.unshift(newTask);
  updateAllTasks();
  updateTaskCounts();
}

async function addTask() {
  const input = document.getElementById('task-input');
  const description = input.value.trim();
  if (description === '') {
    alert('Please enter a task description');
    return;
  }
  await createNewTask(description);
  renderTaskList(currentView);
  closeAddTaskDialog();
}

function completeTask(taskId, fromCategory) {
  let task = null;
  let taskIndex = -1;
  if (fromCategory === 'new') {
    taskIndex = tasks.new.findIndex(t => t.id === taskId);
    if (taskIndex !== -1) {
      task = tasks.new.splice(taskIndex, 1)[0];
    }
  } else if (fromCategory === 'progress') {
    taskIndex = tasks.progress.findIndex(t => t.id === taskId);
    if (taskIndex !== -1) {
      task = tasks.progress.splice(taskIndex, 1)[0];
    }
  } else if (fromCategory === 'all') {
    taskIndex = tasks.new.findIndex(t => t.id === taskId);
    if (taskIndex !== -1) {
      task = tasks.new.splice(taskIndex, 1)[0];
    } else {
      taskIndex = tasks.progress.findIndex(t => t.id === taskId);
      if (taskIndex !== -1) {
        task = tasks.progress.splice(taskIndex, 1)[0];
      }
    }
  }
  if (task) {
    tasks.finished.push(task);
    updateAllTasks();
    renderTaskList(currentView);
    updateTaskCounts();
  }
}

document.addEventListener('DOMContentLoaded', function() {
  const taskInput = document.getElementById('task-input');
  if (taskInput) {
    taskInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        addTask();
      }
    });
  }
  const dialogOverlay = document.getElementById('add-task-dialog');
  if (dialogOverlay) {
    dialogOverlay.addEventListener('click', function(e) {
      if (e.target === dialogOverlay) {
        closeAddTaskDialog();
      }
    });
  }
  initializeApp();
});