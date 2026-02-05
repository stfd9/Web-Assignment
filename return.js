// var urlParams = new URLSearchParams(window.location.search);
// var selectedTransport = urlParams.get('selectedTransport');
// var departureDate = urlParams.get('departureDate');
// document.getElementById("selectedDepartureDate").textContent = departureDate;
// // Function to update the type of transport

// var urlParams = new URLSearchParams(window.location.search);
// var departureDate = urlParams.get('departureDate');
// var returnDate = urlParams.get('returnDate');
// var fromOption = urlParams.get('fromOption');
// var toOption = urlParams.get('toOption');

// document.getElementById("selectedDepartureDate").textContent = departureDate;
// document.getElementById("selectedReturnDate").textContent = returnDate;
// document.getElementById("fromOption").textContent = toOption;
// document.getElementById("toOption").textContent = fromOption;

// function updateTypeTransport(transport) {
//     document.getElementById("typeTransport").textContent = transport;
// }

// // Function to update the route
// function updateRoute(fromOption, toOption) {
//     document.getElementById("route").textContent = `${toOption} - ${fromOption}`;
// }

// // Function to get query parameters from URL
// function getQueryParameter(name) {
//     const urlParams = new URLSearchParams(window.location.search);
//     return urlParams.get(name);
// }

// var urlParams = new URLSearchParams(window.location.search);
// var selectedTransport = getQueryParameter("selectedTransport");
// var fromOption = getQueryParameter("fromValue");
// var toOption = getQueryParameter("toValue");
// var departureDate = getQueryParameter("departureDate");

// // Update the content with the selected values
// updateTypeTransport(selectedTransport);
// updateRoute(fromOption, toOption);
// document.getElementById("selectedDepartureDate").textContent = departureDate;

// var fromValue = urlParams.get('fromValue');
// var toValue = urlParams.get('toValue');
// var pricePerStop = parseFloat(urlParams.get('pricePerStop'));
// var price = parseFloat(urlParams.get('price'));

// let seatsContainer = document.querySelector(".all-seats");

// // Define an array to store the booked seat IDs
// var bookedSeats = ["S1", "S2", "S3", "S4", "S5", "S6", "S7", "S8", "S9", "S3", "S3", "S3", "S3", "S3", "S3", "S3", "S3", "S3", "S3", "S3", "S3", "S3", "S3", "S3", "S3", "S3", "S3", "S3", "S3", "S3", "S3", "S3", "S3", "S3"]; // Example: replace with your actual booked seat IDs

// for (var i = 0; i < 10; i++) {
//     let seatId = "S" + (i + 1);
//     // Check if the current seat is not booked
//     if (!bookedSeats.includes(seatId)) {
//         let seatElement = document.createElement("div");
//         seatElement.innerHTML = `
//         <input type="checkbox" id="${seatId}" />
//         <label for="${seatId}" class="seat"></label>
//     `;
//         seatsContainer.appendChild(seatElement);
//     }
// }

// let tickets = seatsContainer.querySelectorAll("input");
// tickets.forEach(ticket => {
//     ticket.addEventListener("change", () => {
//         let amount = parseFloat(document.querySelector(".amount").innerHTML);
//         let count = parseInt(document.querySelector(".count").innerHTML);

//         if (ticket.checked) {
//             count += 1;
//             amount += price; // Increase price by pricePerStop
//             ticket.nextElementSibling.classList.add("selected"); // Add selected class for styling
//         } else {
//             count -= 1;
//             amount -= price; // Decrease price by pricePerStop
//             ticket.nextElementSibling.classList.remove("selected"); // Remove selected class
//         }
//         document.querySelector(".amount").innerHTML = amount.toFixed(2);
//         document.querySelector(".count").innerHTML = count;
//     });
// });
