// In-memory data storage
let users = [
  { id: 1, username: 'admin', email: 'admin@busapp.com', password: 'admin123', isAdmin: true },
  { id: 2, username: 'john_doe', email: 'john@example.com', password: 'password123', isAdmin: false },
  { id: 3, username: 'jane_smith', email: 'jane@example.com', password: 'password123', isAdmin: false },
  { id: 4, username: 'ali_ahmad', email: 'ali@example.com', password: 'password123', isAdmin: false }
];

let routes = [
  {
    id: 1,
    title: 'Kuala Lumpur to Penang',
    description: 'Direct express bus service from KL Sentral to Penang Sentral',
    timeSlots: [
      { time: '08:00 AM', maxSeats: 40 },
      { time: '12:00 PM', maxSeats: 40 },
      { time: '04:00 PM', maxSeats: 40 },
      { time: '08:00 PM', maxSeats: 40 }
    ]
  },
  {
    id: 2,
    title: 'Penang to Ipoh',
    description: 'Comfortable coach service connecting Penang to Ipoh',
    timeSlots: [
      { time: '09:00 AM', maxSeats: 35 },
      { time: '02:00 PM', maxSeats: 35 },
      { time: '06:00 PM', maxSeats: 35 }
    ]
  },
  {
    id: 3,
    title: 'Ipoh to Cameron Highlands',
    description: 'Scenic route to Cameron Highlands with mountain views',
    timeSlots: [
      { time: '07:00 AM', maxSeats: 30 },
      { time: '11:00 AM', maxSeats: 30 },
      { time: '03:00 PM', maxSeats: 30 }
    ]
  }
];

let bookings = [
  { id: 1, userId: 2, username: 'john_doe', routeId: 1, routeTitle: 'Kuala Lumpur to Penang', timeSlot: '08:00 AM', timestamp: '2025-10-28 14:30:00' },
  { id: 2, userId: 3, username: 'jane_smith', routeId: 1, routeTitle: 'Kuala Lumpur to Penang', timeSlot: '12:00 PM', timestamp: '2025-10-28 15:45:00' },
  { id: 3, userId: 4, username: 'ali_ahmad', routeId: 1, routeTitle: 'Kuala Lumpur to Penang', timeSlot: '08:00 AM', timestamp: '2025-10-29 09:15:00' },
  { id: 4, userId: 2, username: 'john_doe', routeId: 2, routeTitle: 'Penang to Ipoh', timeSlot: '09:00 AM', timestamp: '2025-10-29 10:20:00' },
  { id: 5, userId: 3, username: 'jane_smith', routeId: 3, routeTitle: 'Ipoh to Cameron Highlands', timeSlot: '07:00 AM', timestamp: '2025-10-29 11:30:00' },
  { id: 6, userId: 4, username: 'ali_ahmad', routeId: 1, routeTitle: 'Kuala Lumpur to Penang', timeSlot: '04:00 PM', timestamp: '2025-10-29 13:45:00' },
  { id: 7, userId: 2, username: 'john_doe', routeId: 3, routeTitle: 'Ipoh to Cameron Highlands', timeSlot: '11:00 AM', timestamp: '2025-10-30 08:00:00' }
];

let currentUser = null;
let nextUserId = 5;
let nextRouteId = 4;
let nextBookingId = 8;
let selectedRoute = null;
let editingRoute = null;
let bookingsChart = null;

// Utility Functions
function showNotification(message, type = 'success') {
  const notification = document.getElementById('notification');
  notification.textContent = message;
  notification.className = `notification ${type}`;
  setTimeout(() => {
    notification.classList.add('hidden');
  }, 3000);
}

function showPage(pageId) {
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });
  document.getElementById(pageId).classList.add('active');
  
  // Show/hide header based on page
  const header = document.getElementById('app-header');
  if (pageId === 'landing-page' || pageId === 'registration-page' || pageId === 'login-page') {
    header.classList.add('hidden');
  } else {
    header.classList.remove('hidden');
    updateHeaderInfo();
  }
}

function updateHeaderInfo() {
  if (currentUser) {
    document.getElementById('user-info').textContent = `👤 ${currentUser.username}`;
  }
}

function getBookingCountForRoute(routeId) {
  return bookings.filter(b => b.routeId === routeId).length;
}

function getAvailableSeats(routeId, timeSlot) {
  const route = routes.find(r => r.id === routeId);
  if (!route) return 0;
  
  const slot = route.timeSlots.find(s => s.time === timeSlot);
  if (!slot) return 0;
  
  const bookedCount = bookings.filter(b => b.routeId === routeId && b.timeSlot === timeSlot).length;
  return slot.maxSeats - bookedCount;
}

function hasUserBooked(userId, routeId, timeSlot) {
  return bookings.some(b => b.userId === userId && b.routeId === routeId && b.timeSlot === timeSlot);
}

// Authentication Functions
function handleRegister(e) {
  e.preventDefault();
  
  const username = document.getElementById('reg-username').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const password = document.getElementById('reg-password').value;
  
  // Validation
  if (password.length < 6) {
    showNotification('Password must be at least 6 characters long', 'error');
    return;
  }
  
  if (users.some(u => u.username === username)) {
    showNotification('Username already exists', 'error');
    return;
  }
  
  if (users.some(u => u.email === email)) {
    showNotification('Email already registered', 'error');
    return;
  }
  
  // Create new user
  const newUser = {
    id: nextUserId++,
    username,
    email,
    password,
    isAdmin: false
  };
  
  users.push(newUser);
  showNotification('Registration successful! Please login.', 'success');
  
  // Clear form and go to login
  document.getElementById('register-form').reset();
  showPage('login-page');
}

function handleLogin(e) {
  e.preventDefault();
  
  const username = document.getElementById('login-username').value.trim();
  const password = document.getElementById('login-password').value;
  
  const user = users.find(u => u.username === username && u.password === password);
  
  if (!user) {
    showNotification('Invalid username or password', 'error');
    return;
  }
  
  currentUser = user;
  document.getElementById('login-form').reset();
  showNotification(`Welcome back, ${user.username}!`, 'success');
  
  if (user.isAdmin) {
    showPage('admin-dashboard');
    renderAdminDashboard();
  } else {
    showPage('user-dashboard');
    renderUserDashboard();
  }
}

function handleLogout() {
  currentUser = null;
  selectedRoute = null;
  editingRoute = null;
  showPage('landing-page');
  showNotification('Logged out successfully', 'success');
}

// User Dashboard Functions
function renderUserDashboard() {
  const container = document.getElementById('routes-container');
  
  if (routes.length === 0) {
    container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">🚌</div><p>No routes available at the moment</p></div>';
    return;
  }
  
  container.innerHTML = routes.map(route => `
    <div class="route-card" onclick="viewRouteDetails(${route.id})">
      <h3>${route.title}</h3>
      <p>${route.description}</p>
      <div class="route-card-footer">
        <span>${route.timeSlots.length} time slots available</span>
        <span class="route-badge">${getBookingCountForRoute(route.id)} bookings</span>
      </div>
    </div>
  `).join('');
}

function viewRouteDetails(routeId) {
  selectedRoute = routes.find(r => r.id === routeId);
  if (!selectedRoute) return;
  
  const container = document.getElementById('route-details-content');
  
  const timeSlotsHtml = selectedRoute.timeSlots.map(slot => {
    const availableSeats = getAvailableSeats(routeId, slot.time);
    const isFullyBooked = availableSeats === 0;
    const hasBooked = hasUserBooked(currentUser.id, routeId, slot.time);
    
    return `
      <div class="time-slot-card ${isFullyBooked ? 'fully-booked' : ''}">
        <div class="time-slot-time">⏰ ${slot.time}</div>
        <div class="time-slot-seats">
          <span class="${isFullyBooked ? 'seats-full' : 'seats-available'}">
            ${availableSeats} / ${slot.maxSeats} seats available
          </span>
        </div>
        ${hasBooked ? 
          '<button class="btn btn-secondary btn-full-width" disabled>Already Booked</button>' :
          (isFullyBooked ? 
            '<button class="btn btn-danger btn-full-width" disabled>Fully Booked</button>' :
            `<button class="btn btn-primary btn-full-width" onclick="bookTicket(${routeId}, '${slot.time}')">Book Now</button>`
          )
        }
      </div>
    `;
  }).join('');
  
  container.innerHTML = `
    <h2>${selectedRoute.title}</h2>
    <p>${selectedRoute.description}</p>
    <h3>Available Time Slots</h3>
    <div class="time-slots-grid">
      ${timeSlotsHtml}
    </div>
  `;
  
  showPage('route-details-page');
}

function bookTicket(routeId, timeSlot) {
  if (hasUserBooked(currentUser.id, routeId, timeSlot)) {
    showNotification('You have already booked this time slot', 'warning');
    return;
  }
  
  const availableSeats = getAvailableSeats(routeId, timeSlot);
  if (availableSeats === 0) {
    showNotification('This time slot is fully booked', 'error');
    return;
  }
  
  const route = routes.find(r => r.id === routeId);
  const now = new Date();
  const timestamp = now.toISOString().replace('T', ' ').substring(0, 19);
  
  const newBooking = {
    id: nextBookingId++,
    userId: currentUser.id,
    username: currentUser.username,
    routeId: route.id,
    routeTitle: route.title,
    timeSlot: timeSlot,
    timestamp: timestamp
  };
  
  bookings.push(newBooking);
  showNotification('Ticket booked successfully!', 'success');
  
  // Refresh route details
  viewRouteDetails(routeId);
}

function renderMyBookings() {
  const container = document.getElementById('my-bookings-content');
  const userBookings = bookings.filter(b => b.userId === currentUser.id);
  
  if (userBookings.length === 0) {
    container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📋</div><p>You have no bookings yet</p></div>';
    return;
  }
  
  container.innerHTML = userBookings.map(booking => `
    <div class="booking-card">
      <div class="booking-header">
        <div class="booking-title">${booking.routeTitle}</div>
        <div class="booking-time-badge">${booking.timeSlot}</div>
      </div>
      <div class="booking-details">
        <div>📅 Booked on: ${booking.timestamp}</div>
        <div>🎫 Booking ID: #${booking.id}</div>
      </div>
    </div>
  `).join('');
  
  showPage('my-bookings-page');
}

// Admin Dashboard Functions
function renderAdminDashboard() {
  const content = document.getElementById('admin-content');
  content.innerHTML = `
    <div class="stats-container">
      <div class="stat-card">
        <div class="stat-value">${bookings.length}</div>
        <div class="stat-label">Total Bookings</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${routes.length}</div>
        <div class="stat-label">Total Routes</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${users.filter(u => !u.isAdmin).length}</div>
        <div class="stat-label">Registered Users</div>
      </div>
    </div>
    <div style="text-align: center; padding: 40px;">
      <p style="font-size: 18px; color: var(--color-text-secondary);">Select an option from the menu above to manage routes or view reports</p>
    </div>
  `;
}

function renderAdminRoutes() {
  const container = document.getElementById('routes-list-admin');
  
  if (routes.length === 0) {
    container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">🚌</div><p>No routes created yet</p></div>';
    return;
  }
  
  container.innerHTML = routes.map(route => `
    <div class="route-item">
      <div class="route-item-content">
        <h3>${route.title}</h3>
        <p>${route.description}</p>
        <div class="route-time-slots">
          ${route.timeSlots.map(slot => `<span class="time-badge">${slot.time} (${slot.maxSeats} seats)</span>`).join('')}
        </div>
      </div>
      <div class="route-item-actions">
        <button class="btn btn-secondary btn-sm" onclick="editRoute(${route.id})">Edit</button>
        <button class="btn btn-danger btn-sm" onclick="deleteRoute(${route.id})">Delete</button>
      </div>
    </div>
  `).join('');
  
  showPage('admin-routes-page');
}

function showCreateRouteForm() {
  editingRoute = null;
  document.getElementById('route-form-title').textContent = 'Create New Route';
  document.getElementById('route-form').reset();
  document.getElementById('route-id').value = '';
  document.getElementById('time-slots-container').innerHTML = '';
  addTimeSlot();
  showPage('create-route-page');
}

function editRoute(routeId) {
  editingRoute = routes.find(r => r.id === routeId);
  if (!editingRoute) return;
  
  document.getElementById('route-form-title').textContent = 'Edit Route';
  document.getElementById('route-id').value = editingRoute.id;
  document.getElementById('route-title').value = editingRoute.title;
  document.getElementById('route-description').value = editingRoute.description;
  
  const container = document.getElementById('time-slots-container');
  container.innerHTML = '';
  
  editingRoute.timeSlots.forEach(slot => {
    addTimeSlot(slot.time, slot.maxSeats);
  });
  
  showPage('create-route-page');
}

function deleteRoute(routeId) {
  if (!confirm('Are you sure you want to delete this route? All bookings for this route will remain in history.')) {
    return;
  }
  
  routes = routes.filter(r => r.id !== routeId);
  showNotification('Route deleted successfully', 'success');
  renderAdminRoutes();
}

function addTimeSlot(time = '', maxSeats = 40) {
  const container = document.getElementById('time-slots-container');
  const slotId = Date.now();
  
  const slotHtml = `
    <div class="time-slot-input" id="slot-${slotId}">
      <div class="form-group">
        <label class="form-label">Time</label>
        <input type="text" class="form-control time-input" placeholder="e.g., 08:00 AM" value="${time}" required>
      </div>
      <div class="form-group">
        <label class="form-label">Max Seats</label>
        <input type="number" class="form-control seats-input" value="${maxSeats}" min="1" required>
      </div>
      <button type="button" class="btn btn-danger" onclick="removeTimeSlot(${slotId})">Remove</button>
    </div>
  `;
  
  container.insertAdjacentHTML('beforeend', slotHtml);
}

function removeTimeSlot(slotId) {
  const slot = document.getElementById(`slot-${slotId}`);
  if (slot) {
    slot.remove();
  }
}

function handleRouteFormSubmit(e) {
  e.preventDefault();
  
  const routeId = document.getElementById('route-id').value;
  const title = document.getElementById('route-title').value.trim();
  const description = document.getElementById('route-description').value.trim();
  
  const timeSlots = [];
  const timeInputs = document.querySelectorAll('.time-input');
  const seatsInputs = document.querySelectorAll('.seats-input');
  
  if (timeInputs.length === 0) {
    showNotification('Please add at least one time slot', 'error');
    return;
  }
  
  for (let i = 0; i < timeInputs.length; i++) {
    const time = timeInputs[i].value.trim();
    const maxSeats = parseInt(seatsInputs[i].value);
    
    if (!time || !maxSeats || maxSeats < 1) {
      showNotification('Please fill all time slot fields correctly', 'error');
      return;
    }
    
    timeSlots.push({ time, maxSeats });
  }
  
  if (routeId) {
    // Edit existing route
    const route = routes.find(r => r.id === parseInt(routeId));
    if (route) {
      route.title = title;
      route.description = description;
      route.timeSlots = timeSlots;
      showNotification('Route updated successfully', 'success');
    }
  } else {
    // Create new route
    const newRoute = {
      id: nextRouteId++,
      title,
      description,
      timeSlots
    };
    routes.push(newRoute);
    showNotification('Route created successfully', 'success');
  }
  
  renderAdminRoutes();
}

function renderAdminReports() {
  // Update statistics
  document.getElementById('total-bookings').textContent = bookings.length;
  document.getElementById('total-routes').textContent = routes.length;
  
  // Find most booked route
  const routeBookingCounts = {};
  bookings.forEach(b => {
    routeBookingCounts[b.routeId] = (routeBookingCounts[b.routeId] || 0) + 1;
  });
  
  let mostBookedRoute = '-';
  let maxCount = 0;
  for (const [routeId, count] of Object.entries(routeBookingCounts)) {
    if (count > maxCount) {
      maxCount = count;
      const route = routes.find(r => r.id === parseInt(routeId));
      mostBookedRoute = route ? route.title : '-';
    }
  }
  document.getElementById('most-booked-route').textContent = mostBookedRoute;
  
  // Render chart
  renderBookingsChart();
  
  // Populate filter dropdown
  const filterSelect = document.getElementById('filter-route');
  filterSelect.innerHTML = '<option value="">All Routes</option>' + 
    routes.map(r => `<option value="${r.id}">${r.title}</option>`).join('');
  
  // Render bookings table
  renderBookingsTable();
  
  showPage('admin-reports-page');
}

function renderBookingsChart() {
  const ctx = document.getElementById('bookings-chart');
  
  // Destroy existing chart if any
  if (bookingsChart) {
    bookingsChart.destroy();
  }
  
  // Prepare data
  const routeBookingCounts = {};
  routes.forEach(route => {
    routeBookingCounts[route.title] = bookings.filter(b => b.routeId === route.id).length;
  });
  
  const labels = Object.keys(routeBookingCounts);
  const data = Object.values(routeBookingCounts);
  const colors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325', '#944454', '#13343B'];
  
  bookingsChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [{
        label: 'Number of Bookings',
        data: data,
        backgroundColor: colors.slice(0, labels.length),
        borderColor: colors.slice(0, labels.length),
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              return `Bookings: ${context.parsed.y}`;
            }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            stepSize: 1
          }
        }
      }
    }
  });
}

function renderBookingsTable(filterRouteId = '') {
  const container = document.getElementById('bookings-table');
  
  let filteredBookings = bookings;
  if (filterRouteId) {
    filteredBookings = bookings.filter(b => b.routeId === parseInt(filterRouteId));
  }
  
  if (filteredBookings.length === 0) {
    container.innerHTML = '<div class="empty-state"><p>No bookings found</p></div>';
    return;
  }
  
  const tableHtml = `
    <table class="table">
      <thead>
        <tr>
          <th>Booking ID</th>
          <th>User</th>
          <th>Route</th>
          <th>Time Slot</th>
          <th>Booking Date</th>
        </tr>
      </thead>
      <tbody>
        ${filteredBookings.map(booking => `
          <tr>
            <td>#${booking.id}</td>
            <td>${booking.username}</td>
            <td>${booking.routeTitle}</td>
            <td>${booking.timeSlot}</td>
            <td>${booking.timestamp}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
  
  container.innerHTML = tableHtml;
}

function exportBookingsCSV() {
  const filterRouteId = document.getElementById('filter-route').value;
  let filteredBookings = bookings;
  if (filterRouteId) {
    filteredBookings = bookings.filter(b => b.routeId === parseInt(filterRouteId));
  }
  
  let csv = 'Booking ID,Username,Route,Time Slot,Booking Date\n';
  filteredBookings.forEach(booking => {
    csv += `${booking.id},${booking.username},"${booking.routeTitle}",${booking.timeSlot},${booking.timestamp}\n`;
  });
  
  // Create blob and download
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'bookings_export.csv';
  a.click();
  window.URL.revokeObjectURL(url);
  
  showNotification('Bookings exported successfully', 'success');
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
  // Landing page
  document.getElementById('go-to-login').addEventListener('click', () => showPage('login-page'));
  document.getElementById('go-to-register').addEventListener('click', () => showPage('registration-page'));
  
  // Registration
  document.getElementById('register-form').addEventListener('submit', handleRegister);
  document.getElementById('back-to-landing').addEventListener('click', () => showPage('landing-page'));
  
  // Login
  document.getElementById('login-form').addEventListener('submit', handleLogin);
  document.getElementById('back-to-landing-login').addEventListener('click', () => showPage('landing-page'));
  
  // Logout
  document.getElementById('logout-btn').addEventListener('click', handleLogout);
  
  // User dashboard
  document.getElementById('view-my-bookings').addEventListener('click', renderMyBookings);
  document.getElementById('back-to-dashboard').addEventListener('click', () => {
    showPage('user-dashboard');
    renderUserDashboard();
  });
  document.getElementById('back-to-dashboard-bookings').addEventListener('click', () => {
    showPage('user-dashboard');
    renderUserDashboard();
  });
  
  // Admin dashboard
  document.getElementById('manage-routes-btn').addEventListener('click', renderAdminRoutes);
  document.getElementById('view-reports-btn').addEventListener('click', renderAdminReports);
  document.getElementById('back-to-admin').addEventListener('click', () => {
    showPage('admin-dashboard');
    renderAdminDashboard();
  });
  
  // Admin routes
  document.getElementById('create-route-btn').addEventListener('click', showCreateRouteForm);
  document.getElementById('back-to-routes-admin').addEventListener('click', renderAdminRoutes);
  document.getElementById('route-form').addEventListener('submit', handleRouteFormSubmit);
  document.getElementById('add-time-slot').addEventListener('click', () => addTimeSlot());
  
  // Admin reports
  document.getElementById('back-to-admin-reports').addEventListener('click', () => {
    showPage('admin-dashboard');
    renderAdminDashboard();
  });
  document.getElementById('filter-route').addEventListener('change', (e) => {
    renderBookingsTable(e.target.value);
  });
  document.getElementById('export-csv').addEventListener('click', exportBookingsCSV);
  
  // Initialize
  showPage('landing-page');
});