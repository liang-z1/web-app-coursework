// storing data in variables
var users = [
  { id: 1, username: 'admin', email: 'admin@busapp.com', password: 'admin123', isAdmin: true },
  { id: 2, username: 'john', email: 'john@test.com', password: '123456', isAdmin: false },
  { id: 3, username: 'mary', email: 'mary@test.com', password: '123456', isAdmin: false }
];

var routes_data = [
  {
    id: 1,
    title: 'KL to Penang',
    description: 'Express bus KL Sentral to Penang',
    timeSlots: [
      { time: '08:00', maxSeats: 40 },
      { time: '14:00', maxSeats: 40 },
      { time: '20:00', maxSeats: 40 }
    ]
  },
  {
    id: 2,
    title: 'Penang to Ipoh',
    description: 'Coach to Ipoh',
    timeSlots: [
      { time: '09:00', maxSeats: 35 },
      { time: '15:00', maxSeats: 35 }
    ]
  },
  {
    id: 3,
    title: 'Ipoh to Cameron',
    description: 'Mountain route to Cameron Highlands',
    timeSlots: [
      { time: '07:00', maxSeats: 30 },
      { time: '12:00', maxSeats: 30 },
      { time: '17:00', maxSeats: 30 }
    ]
  }
];

var all_bookings = [
  { id: 1, userId: 2, username: 'john', routeId: 1, routeTitle: 'KL to Penang', timeSlot: '08:00', timestamp: '2025-10-30' },
  { id: 2, userId: 3, username: 'mary', routeId: 1, routeTitle: 'KL to Penang', timeSlot: '14:00', timestamp: '2025-10-30' },
  { id: 3, userId: 2, username: 'john', routeId: 2, routeTitle: 'Penang to Ipoh', timeSlot: '09:00', timestamp: '2025-10-31' }
];

var currentUser = null;
var nextUserId = 4;
var nextRouteId = 4;
var nextBookingId = 4;
var selectedRoute = null;
var editingRoute = null;
var myChart = null;

// Utility Functions
// show notification popup
function ShowNotif(msg, type) {
  console.log('notification:', msg);
  if (!type) type = 'success';
  var notif = document.getElementById('notification');
  notif.textContent = msg;
  notif.className = 'notification';
  if (type == 'error') {
    notif.className = 'notification error';
  }
  notif.classList.remove('hidden');
  setTimeout(function() {
    notif.classList.add('hidden');
  }, 3000);
}

function ShowPage(page_id) {
  console.log('showing page:', page_id);
  var pages = document.getElementsByClassName('page');
  for (var i = 0; i < pages.length; i++) {
    pages[i].classList.add('hidden');
  }
  document.getElementById(page_id).classList.remove('hidden');
  
  var header = document.getElementById('app-header');
  if (page_id == 'landing-page' || page_id == 'registration-page' || page_id == 'login-page') {
    header.classList.add('hidden');
  } else {
    header.classList.remove('hidden');
    UpdateHeader();
  }
}

function UpdateHeader() {
  if (currentUser) {
    document.getElementById('user-info').textContent = 'User: ' + currentUser.username + ' | ';
  }
}

function CountBookings(route_id) {
  var count = 0;
  for (var i = 0; i < all_bookings.length; i++) {
    if (all_bookings[i].routeId == route_id) {
      count++;
    }
  }
  console.log('bookings for route', route_id, '=', count);
  return count;
}

function GetSeats(route_id, time) {
  var route = null;
  for (var i = 0; i < routes_data.length; i++) {
    if (routes_data[i].id == route_id) {
      route = routes_data[i];
      break;
    }
  }
  if (!route) return 0;
  
  var slot = null;
  for (var j = 0; j < route.timeSlots.length; j++) {
    if (route.timeSlots[j].time == time) {
      slot = route.timeSlots[j];
      break;
    }
  }
  if (!slot) return 0;
  
  var booked = 0;
  for (var k = 0; k < all_bookings.length; k++) {
    if (all_bookings[k].routeId == route_id && all_bookings[k].timeSlot == time) {
      booked++;
    }
  }
  return slot.maxSeats - booked;
}

function CheckBooked(user_id, route_id, time) {
  for (var i = 0; i < all_bookings.length; i++) {
    if (all_bookings[i].userId == user_id && all_bookings[i].routeId == route_id && all_bookings[i].timeSlot == time) {
      return true;
    }
  }
  return false;
}

function DoRegister(e) {
  e.preventDefault();
  console.log('register clicked');
  
  var username = document.getElementById('reg-username').value;
  var email = document.getElementById('reg-email').value;
  var password = document.getElementById('reg-password').value;
  
  if (password.length < 6) {
    ShowNotif('Password too short', 'error');
    return;
  }
  
  // check if username exists
  for (var i = 0; i < users.length; i++) {
    if (users[i].username == username) {
      ShowNotif('Username already taken', 'error');
      return;
    }
  }
  
  var newUser = {
    id: nextUserId++,
    username: username,
    email: email,
    password: password,
    isAdmin: false
  };
  
  users.push(newUser);
  console.log('user created:', newUser);
  ShowNotif('Registration successful!');
  
  document.getElementById('register-form').reset();
  ShowPage('login-page');
}

function DoLogin(e) {
  e.preventDefault();
  console.log('login clicked');
  
  var username = document.getElementById('login-username').value;
  var password = document.getElementById('login-password').value;
  
  var user = null;
  for (var i = 0; i < users.length; i++) {
    if (users[i].username == username && users[i].password == password) {
      user = users[i];
      break;
    }
  }
  
  if (!user) {
    ShowNotif('Wrong username or password', 'error');
    return;
  }
  
  currentUser = user;
  console.log('logged in:', user);
  document.getElementById('login-form').reset();
  ShowNotif('Welcome ' + user.username);
  
  if (user.isAdmin) {
    ShowPage('admin-dashboard');
    ShowAdminDash();
  } else {
    ShowPage('user-dashboard');
    ShowRoutes();
  }
}

function DoLogout() {
  console.log('logout');
  currentUser = null;
  selectedRoute = null;
  editingRoute = null;
  ShowPage('landing-page');
  ShowNotif('Logged out');
}

function ShowRoutes() {
  console.log('showing routes');
  var container = document.getElementById('routes-container');
  
  if (routes_data.length == 0) {
    container.innerHTML = '<p>No routes available</p>';
    return;
  }
  
  var html = '<table border="1" width="100%">';
  html += '<tr><th>Route</th><th>Description</th><th>Times</th><th>Action</th></tr>';
  
  for (var i = 0; i < routes_data.length; i++) {
    var route = routes_data[i];
    html += '<tr>';
    html += '<td><b>' + route.title + '</b></td>';
    html += '<td>' + route.description + '</td>';
    html += '<td>' + route.timeSlots.length + ' slots</td>';
    html += '<td><button onclick="ViewRoute(' + route.id + ')">View</button></td>';
    html += '</tr>';
  }
  html += '</table>';
  container.innerHTML = html;
}

function ViewRoute(route_id) {
  console.log('viewing route', route_id);
  selectedRoute = null;
  for (var i = 0; i < routes_data.length; i++) {
    if (routes_data[i].id == route_id) {
      selectedRoute = routes_data[i];
      break;
    }
  }
  if (!selectedRoute) return;
  
  var container = document.getElementById('route-details-content');
  var html = '<h3>' + selectedRoute.title + '</h3>';
  html += '<p>' + selectedRoute.description + '</p>';
  html += '<hr>';
  html += '<h4>Time Slots:</h4>';
  html += '<table border="1" width="100%">';
  html += '<tr><th>Time</th><th>Seats</th><th>Action</th></tr>';
  
  for (var j = 0; j < selectedRoute.timeSlots.length; j++) {
    var slot = selectedRoute.timeSlots[j];
    var avail = GetSeats(route_id, slot.time);
    var booked = CheckBooked(currentUser.id, route_id, slot.time);
    
    html += '<tr>';
    html += '<td>' + slot.time + '</td>';
    html += '<td>' + avail + ' / ' + slot.maxSeats + '</td>';
    html += '<td>';
    if (booked) {
      html += '<button disabled>Booked</button>';
    } else if (avail == 0) {
      html += '<button class="danger-btn" disabled>Full</button>';
    } else {
      html += '<button onclick="BookNow(' + route_id + ', \'' + slot.time + '\')">Book</button>';
    }
    html += '</td>';
    html += '</tr>';
  }
  html += '</table>';
  container.innerHTML = html;
  
  ShowPage('route-details-page');
}

function BookNow(route_id, time) {
  console.log('booking ticket', route_id, time);
  
  if (CheckBooked(currentUser.id, route_id, time)) {
    ShowNotif('Already booked!', 'error');
    return;
  }
  
  var avail = GetSeats(route_id, time);
  if (avail == 0) {
    ShowNotif('No seats available', 'error');
    return;
  }
  
  var route = null;
  for (var i = 0; i < routes_data.length; i++) {
    if (routes_data[i].id == route_id) {
      route = routes_data[i];
      break;
    }
  }
  
  var booking = {
    id: nextBookingId++,
    userId: currentUser.id,
    username: currentUser.username,
    routeId: route.id,
    routeTitle: route.title,
    timeSlot: time,
    timestamp: '2025-10-30'
  };
  
  all_bookings.push(booking);
  console.log('booked!', booking);
  ShowNotif('Booking successful!');
  
  ViewRoute(route_id);
}

function ShowMyBookings() {
  console.log('my bookings');
  var container = document.getElementById('my-bookings-content');
  var myBookings = [];
  for (var i = 0; i < all_bookings.length; i++) {
    if (all_bookings[i].userId == currentUser.id) {
      myBookings.push(all_bookings[i]);
    }
  }
  
  if (myBookings.length == 0) {
    container.innerHTML = '<p>No bookings yet</p>';
    return;
  }
  
  var html = '<table border="1" width="100%">';
  html += '<tr><th>ID</th><th>Route</th><th>Time</th><th>Date</th></tr>';
  for (var i = 0; i < myBookings.length; i++) {
    var b = myBookings[i];
    html += '<tr>';
    html += '<td>#' + b.id + '</td>';
    html += '<td>' + b.routeTitle + '</td>';
    html += '<td>' + b.timeSlot + '</td>';
    html += '<td>' + b.timestamp + '</td>';
    html += '</tr>';
  }
  html += '</table>';
  container.innerHTML = html;
  
  ShowPage('my-bookings-page');
}

function ShowAdminDash() {
  console.log('admin dashboard');
  var content = document.getElementById('admin-content');
  var userCount = 0;
  for (var i = 0; i < users.length; i++) {
    if (!users[i].isAdmin) userCount++;
  }
  var html = '<table border="1" width="100%"><tr>';
  html += '<td align="center"><h3>' + all_bookings.length + '</h3><p>Bookings</p></td>';
  html += '<td align="center"><h3>' + routes_data.length + '</h3><p>Routes</p></td>';
  html += '<td align="center"><h3>' + userCount + '</h3><p>Users</p></td>';
  html += '</tr></table>';
  html += '<p>Select an option above</p>';
  content.innerHTML = html;
}

function ShowAdminRoutes() {
  console.log('admin routes');
  var container = document.getElementById('routes-list-admin');
  
  if (routes_data.length == 0) {
    container.innerHTML = '<p>No routes</p>';
    return;
  }
  
  var html = '';
  for (var i = 0; i < routes_data.length; i++) {
    var route = routes_data[i];
    html += '<div style="border: 1px solid black; padding: 10px; margin: 10px 0; background: white;">';
    html += '<h3>' + route.title + '</h3>';
    html += '<p>' + route.description + '</p>';
    html += '<p>Times: ';
    for (var j = 0; j < route.timeSlots.length; j++) {
      html += route.timeSlots[j].time + ' (' + route.timeSlots[j].maxSeats + ' seats) ';
    }
    html += '</p>';
    html += '<button class="secondary-btn" onclick="EditRoute(' + route.id + ')">Edit</button> ';
    html += '<button class="danger-btn" onclick="DeleteRoute(' + route.id + ')">Delete</button>';
    html += '</div>';
  }
  container.innerHTML = html;
  
  ShowPage('admin-routes-page');
}

function ShowCreateRoute() {
  console.log('new route');
  editingRoute = null;
  document.getElementById('route-form-title').textContent = 'Create Route';
  document.getElementById('route-form').reset();
  document.getElementById('route-id').value = '';
  document.getElementById('time-slots-container').innerHTML = '';
  AddSlot();
  ShowPage('create-route-page');
}

function EditRoute(route_id) {
  console.log('edit route', route_id);
  editingRoute = null;
  for (var i = 0; i < routes_data.length; i++) {
    if (routes_data[i].id == route_id) {
      editingRoute = routes_data[i];
      break;
    }
  }
  if (!editingRoute) return;
  
  document.getElementById('route-form-title').textContent = 'Edit Route';
  document.getElementById('route-id').value = editingRoute.id;
  document.getElementById('route-title').value = editingRoute.title;
  document.getElementById('route-description').value = editingRoute.description;
  
  var container = document.getElementById('time-slots-container');
  container.innerHTML = '';
  
  for (var i = 0; i < editingRoute.timeSlots.length; i++) {
    var slot = editingRoute.timeSlots[i];
    AddSlot(slot.time, slot.maxSeats);
  }
  
  ShowPage('create-route-page');
}

function DeleteRoute(route_id) {
  if (!confirm('Delete this route?')) {
    return;
  }
  console.log('deleting', route_id);
  var new_routes = [];
  for (var i = 0; i < routes_data.length; i++) {
    if (routes_data[i].id != route_id) {
      new_routes.push(routes_data[i]);
    }
  }
  routes_data = new_routes;
  ShowNotif('Route deleted');
  ShowAdminRoutes();
}

function AddSlot(time, seats) {
  if (!time) time = '';
  if (!seats) seats = 40;
  var container = document.getElementById('time-slots-container');
  var slotId = Date.now();
  
  var html = '<div id="slot-' + slotId + '" style="margin: 10px 0; padding: 10px; border: 1px solid #ccc;">';
  html += 'Time: <input type="text" class="time-input" value="' + time + '" placeholder="08:00"> ';
  html += 'Seats: <input type="number" class="seats-input" value="' + seats + '" min="1"> ';
  html += '<button type="button" class="danger-btn" onclick="RemoveSlot(' + slotId + ')">Remove</button>';
  html += '</div>';
  
  container.innerHTML += html;
}

function RemoveSlot(slotId) {
  var slot = document.getElementById('slot-' + slotId);
  if (slot) {
    slot.remove();
  }
}

function SaveRoute(e) {
  e.preventDefault();
  console.log('saving route');
  
  var routeId = document.getElementById('route-id').value;
  var title = document.getElementById('route-title').value;
  var desc = document.getElementById('route-description').value;
  
  var timeInputs = document.querySelectorAll('.time-input');
  var seatsInputs = document.querySelectorAll('.seats-input');
  
  if (timeInputs.length == 0) {
    ShowNotif('Add time slots', 'error');
    return;
  }
  
  var slots = [];
  for (var i = 0; i < timeInputs.length; i++) {
    var t = timeInputs[i].value;
    var s = parseInt(seatsInputs[i].value);
    if (!t || !s || s < 1) {
      ShowNotif('Fill all fields', 'error');
      return;
    }
    slots.push({ time: t, maxSeats: s });
  }
  
  if (routeId) {
    console.log('updating route');
    for (var i = 0; i < routes_data.length; i++) {
      if (routes_data[i].id == parseInt(routeId)) {
        routes_data[i].title = title;
        routes_data[i].description = desc;
        routes_data[i].timeSlots = slots;
        break;
      }
    }
    ShowNotif('Route updated');
  } else {
    console.log('new route');
    var newRoute = {
      id: nextRouteId++,
      title: title,
      description: desc,
      timeSlots: slots
    };
    routes_data.push(newRoute);
    ShowNotif('Route created');
  }
  
  ShowAdminRoutes();
}

function ShowReports() {
  console.log('reports');
  document.getElementById('total-bookings').textContent = all_bookings.length;
  document.getElementById('total-routes').textContent = routes_data.length;
  
  var counts = {};
  for (var i = 0; i < all_bookings.length; i++) {
    var b = all_bookings[i];
    if (counts[b.routeId]) {
      counts[b.routeId]++;
    } else {
      counts[b.routeId] = 1;
    }
  }
  
  var mostBooked = '-';
  var maxCount = 0;
  for (var routeId in counts) {
    if (counts[routeId] > maxCount) {
      maxCount = counts[routeId];
      for (var i = 0; i < routes_data.length; i++) {
        if (routes_data[i].id == parseInt(routeId)) {
          mostBooked = routes_data[i].title;
          break;
        }
      }
    }
  }
  document.getElementById('most-booked-route').textContent = mostBooked;
  
  MakeChart();
  
  var filterSelect = document.getElementById('filter-route');
  var opts = '<option value="">All Routes</option>';
  for (var i = 0; i < routes_data.length; i++) {
    opts += '<option value="' + routes_data[i].id + '">' + routes_data[i].title + '</option>';
  }
  filterSelect.innerHTML = opts;
  
  ShowBookingsTable();
  
  ShowPage('admin-reports-page');
}

function MakeChart() {
  console.log('making chart');
  var ctx = document.getElementById('bookings-chart');
  
  if (myChart) {
    myChart.destroy();
  }
  
  var counts = {};
  for (var i = 0; i < routes_data.length; i++) {
    var route = routes_data[i];
    var count = 0;
    for (var j = 0; j < all_bookings.length; j++) {
      if (all_bookings[j].routeId == route.id) {
        count++;
      }
    }
    counts[route.title] = count;
  }
  
  var labels = [];
  var data = [];
  for (var label in counts) {
    labels.push(label);
    data.push(counts[label]);
  }
  
  var colors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F'];
  
  myChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [{
        label: 'Bookings',
        data: data,
        backgroundColor: colors,
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
}

function ShowBookingsTable(filter) {
  console.log('bookings table', filter);
  var container = document.getElementById('bookings-table');
  
  var bookings = all_bookings;
  if (filter) {
    var filtered = [];
    for (var i = 0; i < all_bookings.length; i++) {
      if (all_bookings[i].routeId == parseInt(filter)) {
        filtered.push(all_bookings[i]);
      }
    }
    bookings = filtered;
  }
  
  if (bookings.length == 0) {
    container.innerHTML = '<p>No bookings</p>';
    return;
  }
  
  var html = '<table border="1" width="100%">';
  html += '<tr><th>ID</th><th>User</th><th>Route</th><th>Time</th><th>Date</th></tr>';
  for (var i = 0; i < bookings.length; i++) {
    var b = bookings[i];
    html += '<tr>';
    html += '<td>#' + b.id + '</td>';
    html += '<td>' + b.username + '</td>';
    html += '<td>' + b.routeTitle + '</td>';
    html += '<td>' + b.timeSlot + '</td>';
    html += '<td>' + b.timestamp + '</td>';
    html += '</tr>';
  }
  html += '</table>';
  container.innerHTML = html;
}

function ExportCSV() {
  console.log('export csv');
  var filter = document.getElementById('filter-route').value;
  var bookings = all_bookings;
  if (filter) {
    var filtered = [];
    for (var i = 0; i < all_bookings.length; i++) {
      if (all_bookings[i].routeId == parseInt(filter)) {
        filtered.push(all_bookings[i]);
      }
    }
    bookings = filtered;
  }
  
  var csv = 'ID,User,Route,Time,Date\n';
  for (var i = 0; i < bookings.length; i++) {
    var b = bookings[i];
    csv += b.id + ',' + b.username + ',' + b.routeTitle + ',' + b.timeSlot + ',' + b.timestamp + '\n';
  }
  
  var blob = new Blob([csv], { type: 'text/csv' });
  var url = window.URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url;
  a.download = 'bookings.csv';
  a.click();
  window.URL.revokeObjectURL(url);
  
  ShowNotif('Exported!');
}

// setup page
document.addEventListener('DOMContentLoaded', function() {
  console.log('app started');
  
  // landing page
  document.getElementById('go-to-login').addEventListener('click', function() {
    ShowPage('login-page');
  });
  document.getElementById('go-to-register').addEventListener('click', function() {
    ShowPage('registration-page');
  });
  
  // register
  document.getElementById('register-form').addEventListener('submit', DoRegister);
  document.getElementById('back-to-landing').addEventListener('click', function() {
    ShowPage('landing-page');
  });
  
  // login
  document.getElementById('login-form').addEventListener('submit', DoLogin);
  document.getElementById('back-to-landing-login').addEventListener('click', function() {
    ShowPage('landing-page');
  });
  
  // logout
  document.getElementById('logout-btn').addEventListener('click', DoLogout);
  
  // user pages
  document.getElementById('view-my-bookings').addEventListener('click', ShowMyBookings);
  document.getElementById('back-to-dashboard').addEventListener('click', function() {
    ShowPage('user-dashboard');
    ShowRoutes();
  });
  document.getElementById('back-to-dashboard-bookings').addEventListener('click', function() {
    ShowPage('user-dashboard');
    ShowRoutes();
  });
  
  // admin pages
  document.getElementById('manage-routes-btn').addEventListener('click', ShowAdminRoutes);
  document.getElementById('view-reports-btn').addEventListener('click', ShowReports);
  document.getElementById('back-to-admin').addEventListener('click', function() {
    ShowPage('admin-dashboard');
    ShowAdminDash();
  });
  
  // admin routes
  document.getElementById('create-route-btn').addEventListener('click', ShowCreateRoute);
  document.getElementById('back-to-routes-admin').addEventListener('click', ShowAdminRoutes);
  document.getElementById('route-form').addEventListener('submit', SaveRoute);
  document.getElementById('add-time-slot').addEventListener('click', function() {
    AddSlot();
  });
  
  // admin reports
  document.getElementById('back-to-admin-reports').addEventListener('click', function() {
    ShowPage('admin-dashboard');
    ShowAdminDash();
  });
  document.getElementById('filter-route').addEventListener('change', function(e) {
    ShowBookingsTable(e.target.value);
  });
  document.getElementById('export-csv').addEventListener('click', ExportCSV);
  
  // start
  console.log('ready');
  ShowPage('landing-page');
});

console.log('bus booking app loaded');