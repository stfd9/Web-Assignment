// Function to calculate user's age
function calculateAge(nric) {
    let currentYear = (new Date()).getFullYear();
    let nricYear = parseInt(nric.substring(0, 2));
    let interpretedYear;

    if (nricYear >= 4 && nricYear <= 24) {
        interpretedYear = 2000 + nricYear;
    } else if (nricYear >= 25 && nricYear <= 99) {
        interpretedYear = 1900 + nricYear;
    } else {
        // Invalid NRIC format, return null
        return null;
    }

    return currentYear - interpretedYear;
}

// Function to display user profile
function displayProfile() {
    // Retrieve currentUsers array from local storage
    let currentUsers = JSON.parse(localStorage.getItem("currentUsers")) || [];

    // Check if there are any current users logged in
    if (currentUsers.length > 0) {
        // Get the first user from the array
        let currentUser = currentUsers[0];

        // Populate the HTML elements with user information
        document.getElementById("userName").innerText = currentUser.username || "Guest";
        document.getElementById("profileName").innerText = currentUser.username || "Guest";
        document.getElementById("profileNRIC").innerText = currentUser.nric || "-";
        document.getElementById("profileAge").innerText = calculateAge(currentUser.nric) || "-";
        document.getElementById("profileEmail").innerText = currentUser.email || "-";
    } else {
        // If no user is logged in, display default values for the guest profile
        document.getElementById("userName").innerText = "Guest";
        document.getElementById("profileName").innerText = "Guest";
        document.getElementById("profileNRIC").innerText = "-";
        document.getElementById("profileAge").innerText = "-";
        document.getElementById("profileEmail").innerText = "-";
    }
}

// Function to logout user
function logout() {
    // Retrieve currentUsers array from local storage
    let currentUsers = JSON.parse(localStorage.getItem("currentUsers")) || [];

    // Check if there are any current users logged in
    if (currentUsers.length > 0) {
        // Get the logged-in user
        let currentUser = currentUsers[0];

        // Update isLoggedIn status to false for the user in currentUsers array
        currentUser.isLoggedIn = false;

        // Retrieve users array from local storage
        let users = JSON.parse(localStorage.getItem("users")) || [];

        // Find and update isLoggedIn status to false for the corresponding user in users array
        for (let i = 0; i < users.length; i++) {
            if (users[i].username === currentUser.username &&
                users[i].nric === currentUser.nric &&
                users[i].email === currentUser.email &&
                users[i].password === currentUser.password) {
                users[i].isLoggedIn = false;
                break; // Exit loop once the user is found and updated
            }
        }

        // Update local storage with the modified users and currentUsers arrays
        localStorage.setItem("currentUsers", JSON.stringify(currentUsers));
        localStorage.setItem("users", JSON.stringify(users));

        // Remove the user from currentUsers array
        localStorage.removeItem("currentUsers");

        // Display profile as guest after logout
        displayProfile();
    }
}

// Call the function to display profile information when the page loads
window.onload = displayProfile;