// Function to register a new user
function registerUser(username, nric, email, password) {
  // Check if username or email already exists
  for (let i = 0; i < users.length; i++) {
      if (users[i].username === username) {
          alert('Username already exists. Please choose a different username.');
          return; // Exit the function without registering the user
      }
      if (users[i].email === email) {
          alert('Email address already registered. Please use a different email.');
          return; // Exit the function without registering the user
      }
  }

  // If username and email are unique, proceed with registration
  const newUser = {
      username: username,
      nric: nric,
      email: email,
      password: password,
      isLoggedIn: false
  };
  users.push(newUser); // Assuming users array is declared and initialized elsewhere in your code
  localStorage.setItem('users', JSON.stringify(users));
}

// Register form submission event
document.getElementById('registerForm').addEventListener('submit', function(event) {
  event.preventDefault();
  const username = document.getElementById('username').value;
  const nric = document.getElementById('nric').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  registerUser(username, nric, email, password);
  // Clear the form after registration
  document.getElementById('registerForm').reset();
});