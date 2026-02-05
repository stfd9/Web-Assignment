// Initialize users array to store registered users
let users = JSON.parse(localStorage.getItem('users')) || [];
// Initialize currentUsers array to store currently logged-in users
let currentUsers = JSON.parse(localStorage.getItem('currentUsers')) || [];

// Function to update currentUsers array with logged-in users
function updateCurrentUsers() {
  currentUsers = users.filter(user => user.isLoggedIn === true);
  localStorage.setItem('currentUsers', JSON.stringify(currentUsers));
}