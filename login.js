// Function to authenticate user login
function loginUser(email, password) {
  // Check if there is already a user logged in
  if (currentUsers.length > 0) {
      alert('Please log out before logging in again.');
      return false; // Login failed
  }

  for (let i = 0; i < users.length; i++) {
      if (users[i].email === email && users[i].password === password) {
          users[i].isLoggedIn = true;
          localStorage.setItem('users', JSON.stringify(users));
          // Update currentUsers array after login
          updateCurrentUsers();
          return true; // Login successful
      }
  }
  return false; // Login failed
}

// Login form submission event
document.getElementById('loginForm').addEventListener('submit', function(event) {
  event.preventDefault();
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  if (loginUser(email, password)) {
      alert('Login successful!');
      // Redirect or do something else after successful login
  } else {
    alert('Please try again or register first!!!')
      // Clear the form after login attempt
      document.getElementById('loginForm').reset();
      // No need to alert here, as loginUser function already alerts if login fails due to user already logged in
  }
});