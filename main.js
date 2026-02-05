document.addEventListener("DOMContentLoaded", function () {
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const cardContainer = document.querySelector(".cardContainer");
  const cardWidth = cardContainer.offsetWidth / 3; // Width of one card article
  const visibleCards = 3; // Number of visible cards at a time

  let currentPosition = 0; // Start at the first card position

  prevBtn.addEventListener("click", function () {
    currentPosition -= cardWidth;
    if (currentPosition < 0) {
      currentPosition = 0;
    }
    slideTo(currentPosition);
  });

  nextBtn.addEventListener("click", function () {
    const maxPosition = cardContainer.scrollWidth - cardContainer.clientWidth;
    currentPosition += cardWidth;
    if (currentPosition > maxPosition) {
      currentPosition = maxPosition;
    }
    slideTo(currentPosition);
  });

  // Function to slide the cards to a new position
  function slideTo(position) {
    cardContainer.style.transform = `translateX(-${position}px)`;
  }

  // Initially center the first three cards
  cardContainer.style.transform = `translateX(${currentPosition}px)`;
});

function resetLoginStatus() {
  // Retrieve user information from local storage
  let userInfo = JSON.parse(localStorage.getItem("users")) || [];

  // Reset the isLoggedIn property to false for all users
  userInfo.forEach(user => {
    user.isLoggedIn = false;
  });

  // Save the updated user information back to local storage
  localStorage.setItem("users", JSON.stringify(userInfo));
}

// Call the function to reset login status when the page loads
window.onload = resetLoginStatus;