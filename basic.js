const body = document.querySelector("body"),
  nav = document.querySelector("nav"),
  footer = document.querySelector("footer"),
  modeToggle = document.querySelector(".dark_light"),
  openToggle = document.querySelector("profile_icon"),
  siderbarClose = document.querySelector(".sidebarClose"),
  sidebarOpen = document.querySelector(".sidebarOpen");   

//open and close the side bar//
sidebarOpen.addEventListener("click", () => {
  nav.classList.add("active");
});

sidebarOpen.addEventListener("click", () => {
  footer.classList.add("active");
});

sidebarOpen.addEventListener("click", () => {
  body.classList.add("active");
});

body.addEventListener("click", e => {
  let clickedElm = e.target;

  if (!clickedElm.classList.contains("sidebarOpen") && !clickedElm.classList.contains("menu")) {
    nav.classList.remove("active");
  }

  if (!clickedElm.classList.contains("sidebarOpen") && !clickedElm.classList.contains("menu")) {
    footer.classList.remove("active");
  }

});
