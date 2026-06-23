// Task Management Application
// Data Structure: Tasks are stored in memory during the session
// Note: localStorage is not available in sandboxed environment, using in-memory storage

// Task data storage
let tasks = {
  new: [],
  progress: [],
  finished: [],
  all: []
};

// Current view state
let currentView = 'new';

// Initialize application with sample data
function initializeApp() {
  // Load sample tasks
  tasks.new = [
    { id: generateId(), description: 'Complete project documentation', created: '2025-10-29' }
  ];
  
  tasks.progress = [
    { id: generateId(), description: 'Review code changes', created: '2025-10-28' }
  ];
  
  tasks.finished = [
    { id: generateId(), description: 'Submit weekly report', created: '2025-10-27' }
  ];
  
  // Update All tasks (should contain new + progress, not finished)
  updateAllTasks();
  
  // Update counts
  updateTaskCounts();
  
  // Show dashboard by default
  showDashboard();
}

// Generate unique ID for tasks
function generateId() {
  return 'task_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// Update All tasks collection (contains all non-finished tasks)
function updateAllTasks() {
  tasks.all = [...tasks.new, ...tasks.progress];
}

// Update task counts on dashboard cards
function updateTaskCounts() {
  document.getElementById('new-count').textContent = tasks.new.length;
  document.getElementById('progress-count').textContent = tasks.progress.length;
  document.getElementById('finished-count').textContent = tasks.finished.length;
  document.getElementById('all-count').textContent = tasks.all.length;
}

// Show dashboard view (4 cards)
function showDashboard() {
  document.getElementById('dashboard').style.display = 'block';
  document.getElementById('task-view').style.display = 'none';
  updateTaskCounts();
}

// Show task view for specific category
function showTaskView(category) {
  currentView = category;
  
  // Update title
  const titles = {
    new: 'New Task',
    progress: 'In Progress',
    finished: 'Finished',
    all: 'All Task'
  };
  
  document.getElementById('task-view-title').textContent = titles[category];
  
  // Hide dashboard, show task view
  document.getElementById('dashboard').style.display = 'none';
  document.getElementById('task-view').style.display = 'block';
  
  // Render tasks for this category
  renderTaskList(category);
}

// Render task list for specific category
function renderTaskList(category) {
  const taskList = document.getElementById('task-list');
  const taskData = tasks[category];
  
  // Clear existing tasks
  taskList.innerHTML = '';
  
  if (taskData.length === 0) {
    taskList.innerHTML = '<div class="empty-state">No tasks yet. Click "Add Task" to create one.</div>';
    return;
  }
  
  // Render each task
  taskData.forEach(task => {
    const taskItem = document.createElement('div');
    taskItem.className = 'task-item';
    taskItem.dataset.taskId = task.id;
    
    const taskText = document.createElement('div');
    taskText.className = 'task-text';
    taskText.textContent = task.description;
    
    taskItem.appendChild(taskText);
    
    // Add checkbox for all categories except 'finished'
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

// Show add task dialog
function showAddTaskDialog() {
  document.getElementById('add-task-dialog').style.display = 'flex';
  document.getElementById('task-input').value = '';
  document.getElementById('task-input').focus();
}

// Close add task dialog
function closeAddTaskDialog() {
  document.getElementById('add-task-dialog').style.display = 'none';
}

// Add new task
function addTask() {
  const input = document.getElementById('task-input');
  const description = input.value.trim();
  
  if (description === '') {
    alert('Please enter a task description');
    return;
  }
  
  const newTask = {
    id: generateId(),
    description: description,
    created: new Date().toISOString().split('T')[0]
  };
  
  // Determine which category to add to based on current view
  if (currentView === 'new' || currentView === 'all') {
    // Add to 'new' category
    tasks.new.push(newTask);
  } else if (currentView === 'progress') {
    // Add to 'progress' category
    tasks.progress.push(newTask);
  } else if (currentView === 'finished') {
    // Add directly to finished (no checkbox needed)
    tasks.finished.push(newTask);
  }
  
  // Update all tasks collection
  updateAllTasks();
  
  // Re-render current view
  renderTaskList(currentView);
  
  // Close dialog
  closeAddTaskDialog();
  
  // Update counts
  updateTaskCounts();
}

// Complete task (move to finished)
function completeTask(taskId, fromCategory) {
  // Find the task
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
    // Check both new and progress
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
  
  // Add to finished if task was found
  if (task) {
    tasks.finished.push(task);
    
    // Update all tasks collection
    updateAllTasks();
    
    // Re-render current view
    renderTaskList(currentView);
    
    // Update counts
    updateTaskCounts();
  }
}

// Handle Enter key in add task dialog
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
  
  // Close dialog on overlay click
  const dialogOverlay = document.getElementById('add-task-dialog');
  if (dialogOverlay) {
    dialogOverlay.addEventListener('click', function(e) {
      if (e.target === dialogOverlay) {
        closeAddTaskDialog();
      }
    });
  }
  
  // Initialize the application
  initializeApp();
});