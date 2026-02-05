
var fromOptions = {
    "KTM": [
        "BAGAN SERAI",
        "BATU GAJAH",
        "BEHRANG",
        "IPOH",
        "KAMPAR",
        "KUALA KANGSAR",
        "PADANG RENGAS",
        "PARIT BUNTAR",
        "SLIM RIVER",
        "SUNGAI SIPUT",
        "SUNGKAI",
        "TAIPING",
        "TANJONG MALIM",
        "TAPAH ROAD"
    ],
    "Intercity": [
        "TUMPAT",
        "KAMPUNG KOK PASIR",
        "WAKAF BAHRU",
        "BUNUT SUSU",
        "PASIR MAS",
        "CHICA TINGGI",
        "TO'UBAN",
        "SUNGAI KELADI",
        "BUKIT PANAU",
        "TANAH MERAH",
        "TEMANGAN",
        "SUNGAI NAL",
        "KUALA KRAI",
        "PAHI",
        "MENEK URAI",
        "KG BARU SG MENGKUANG",
        "ULU TEMIANG",
        "KG BARU BUKIT ABU",
        "KUALA GRIS",
        "DABONG",
        "KEMUBU",
        "SRI JAYA",
        "SRI MAHLIGAI",
        "SRI BINTANG",
        "SUNGAI TASIN",
        "JEREK BARU",
        "BERTAM",
        "BERTAM BARU",
        "LIMAU KASTURI",
        "SUNGAI SIRIAN",
        "KAMPUNG SUNGAI SIRIAN",
        "SUNGAI KOYAN",
        "PAN MALAYAN",
        "GUA MUSANG",
        "LAPAN TUPAI",
        "MENTARA BARU",
        "MERAPOH",
        "TELOK GUNONG",
        "KUBANG RASA",
        "SUNGAI TEMAU",
        "CHEGAH PERAH",
        "AUR GADING",
        "DURA",
        "KAMPUNG BERKAM",
        "BUKIT BENTONG",
        "TELANG",
        "PADANG TUNGKU",
        "KUALA LIPIS",
        "KERAMBIT",
        "MELA",
        "JERANTUT",
        "JENDERAK",
        "KUALA KRAU",
        "MENTAKAB",
        "MENGKARAK",
        "TRIANG",
        "KEMAYAN",
        "BAHAU",
        "GEMAS",
        "SEGAMAT",
        "LABIS",
        "BEKOK",
        "PALOH",
        "KLUANG",
        "RENGAM",
        "LAYANG-LAYANG",
        "KULAI",
        "KEMPAS BARU",
        "JB SENTRAL",
        "WOODLANDS"
    ],
    "ETS": [
        "PADANG BESAR",
        "ARAU",
        "ANAK BUKIT",
        "ALOR SETAR",
        "GURUN",
        "SUNGAI PETANI",
        "TASEK GELUGOR",
        "BUTTERWORTH",
        "BUKIT MERTAJAM",
        "NIBONG TERBAL",
        "PARIT BUNTAR",
        "BAGAN SERAI",
        "TAIPING",
        "PADANG RENGAS",
        "KUALA KANGSAR",
        "SUNGAI SIPUT",
        "IPOH",
        "BATU GAJAH",
        "KAMPAR",
        "TAPAH ROAD",
        "SUNGKAI",
        "SLIM RIVER",
        "TANJUNG MALIM",
        "KUALA KUBU BAHRU",
        "BATANG KALI",
        "RAWANG",
        "SUNGAI BULOH",
        "KEPONG SENTRAL",
        "KUALA LUMPUR",
        "KL SENTRAL",
        "BANDAR TASEK SELANTAN",
        "KAJANG",
        "SEREMBAN",
        "PULAU SEBANG",
        "BATANG MELAKA",
        "GEMAS"
    ]
};

function selectTripType() {
    var oneTripRadio = document.getElementById('oneTrip');
    var roundTripRadio = document.getElementById('roundTrip');
    var departureDateInput = document.getElementById('departureDate');
    var returnDateInput = document.getElementById('returnDate');
    var returnDateDisplay = document.getElementById('return-display');

    if (oneTripRadio.checked) {
        departureDateInput.disabled = false;
        returnDateInput.disabled = true;
        returnDateInput.style.display = 'none'; // Hide return date input
        returnDateDisplay.style.display = 'none' // Hide return date display

        localStorage.setItem('tripType', 'One-Trip');
    } else if (roundTripRadio.checked) {
        departureDateInput.disabled = false;
        returnDateInput.disabled = false;
        returnDateInput.style.display = 'block'; // Show return date input
        returnDateDisplay.style.display = 'inline' // Show return date display

        localStorage.setItem('tripType', 'Round-Trip');
    }

}

window.onload = function () {
    selectTripType(); // Call selectTripType function to set initial value of tripTypePage
};




function updateFromOptions() {
    var selectedTransport = document.querySelector('input[name="typeTransport"]:checked');
    var fromSelect = document.getElementById("from");
    fromSelect.innerHTML = ""; // Clear existing options

    if (selectedTransport) {
        selectedTransport = selectedTransport.value; // Get the value of the selected transportation type

        fromOptions[selectedTransport].forEach(function (option) {
            var optionElement = document.createElement("option");
            optionElement.value = option;
            optionElement.textContent = option;
            fromSelect.appendChild(optionElement);
        });
    } else {
        // No transportation type selected, display a default message
        var defaultOption = document.createElement("option");
        defaultOption.value = "";
        defaultOption.textContent = "Please select a transportation type";
        fromSelect.appendChild(defaultOption);
    }
}

//show the messages "Please select a transportation type"
window.onload = function () {
    updateFromOptions(); // Call updateFromOptions when the page loads
    updateToOptions(); // Call updateToOptions when the page loads
    document.getElementById("from").onchange = function () {
        updateToOptions(); // Call updateToOptions whenever the "From" dropdown selection changes
        updateToInputBox(); // Call updateToInputBox whenever the "From" dropdown selection changes
    };
    document.getElementById("to").onchange = function () {
        display(); // Call updateToInputBox whenever the "To" dropdown selection changes
    };
};

function displayTransportOpt() {
    updateFromOptions(); // Call the function to update "From" options
    updateToOptions(); // Call the function to update "To" options
}



//for the passenger can select from fromOptions
function updateFromInputBox() {
    var selectedValue = document.getElementById("from").value;
}

var transportationPrices = {
    "KTM": 1.2,
    "Intercity": 15,
    "ETS": 7
};

function updateToOptions() {
    var selectedTransport = document.querySelector('input[name="typeTransport"]:checked');
    var fromSelect = document.getElementById("from");
    var toSelect = document.getElementById("to");
    toSelect.innerHTML = ""; // Clear existing options

    if (selectedTransport) {
        selectedTransport = selectedTransport.value; // Get the value of the selected transportation type

        var fromValue = fromSelect.value; // Get the selected "From" option
        var fromIndex = fromOptions[selectedTransport].indexOf(fromValue);

        if (fromIndex !== -1) {
            var fromStation = fromSelect.options[fromSelect.selectedIndex].text;
            var filteredToOptions = fromOptions[selectedTransport].filter(function (option) {
                return option !== fromStation;
            });

            var pricePerStop = transportationPrices[selectedTransport]; // Get price based on selected transportation type

            var departureDate = new Date(document.getElementById("departureDate").value);
            var sevenDaysAfterDeparture = new Date(departureDate);
            sevenDaysAfterDeparture.setDate(sevenDaysAfterDeparture.getDate() + 7);

            filteredToOptions.forEach(function (option) {
                var optionElement = document.createElement("option");
                var toIndex = fromOptions[selectedTransport].indexOf(option);
                var price = (Math.abs(toIndex - fromIndex) * pricePerStop).toFixed(2); // Assuming price per stop is RM5
                optionElement.value = option;
                optionElement.textContent = option;
                toSelect.appendChild(optionElement);

                if (toIndex > fromIndex && new Date().getTime() <= sevenDaysAfterDeparture.getTime()) {
                    optionElement.value = option;
                    optionElement.textContent = option;
                    toSelect.appendChild(optionElement);
                }
            });
        } else {
            // No transportation type selected, display a default message
            var defaultOption = document.createElement("option");
            defaultOption.value = "";
            defaultOption.textContent = "Please select a transportation type";
            toSelect.appendChild(defaultOption);
        }
    }
}

function updateToInputBox() {
    var selectedValue = document.getElementById("to").value;

    // Get the departure date value
    var departureDate = new Date(document.getElementById("departureDate").value);

    // Get the returnDate input element
    var returnDateInput = document.getElementById("returnDate");

    // Disable the return date input to prevent selecting dates before the departure date
    returnDateInput.min = departureDate.toISOString().split('T')[0];

    // Reset the return date value if it's before the departure date
    if (returnDateInput.value && new Date(returnDateInput.value) < departureDate) {
        returnDateInput.value = "";
    }
}
function selectSeat() {
    var tripType = localStorage.getItem('tripType');
    var selectedTransport = document.querySelector('input[name="typeTransport"]:checked').value;
    var fromValue = document.getElementById("from").value;
    var toValue = document.getElementById("to").value;
    var pricePerStop = transportationPrices[selectedTransport]; // Get price per stop based on selected transportation type
    var departureDate = document.getElementById("departureDate").value;
    var returnDate = document.getElementById("returnDate").value;

    if (document.getElementById('roundTrip').checked) {
        // Check if return date is before departure date
        if (returnDate < departureDate) {
            alert("Please select a return date that is after the departure date.");
            return; // Exit the function if return date is before departure date
        }
    }

    var fromIndex = fromOptions[selectedTransport].indexOf(fromValue);
    var toIndex = fromOptions[selectedTransport].indexOf(toValue);
    var distance = Math.abs(toIndex - fromIndex);
    var price = distance * pricePerStop; // Calculate the total price based on distance and price per stop

    // Store ticketing data in localStorage
    localStorage.setItem('ticketing_data', JSON.stringify({
        'typeTransport': selectedTransport,
        'fromOption': fromValue,
        'toOption': toValue,
        'departureDate': departureDate,
        'returnDate': returnDate,
        'typeTrip': tripType,
        'price': price // Store the calculated price

    }));

    // Determine the appropriate seat selection page based on the selected transportation type
    var seatSelectionPage;
    if (selectedTransport === "KTM") {
        seatSelectionPage = "seat1.html";
    } else if (selectedTransport === "Intercity") {
        seatSelectionPage = "seat2.html";
    } else if (selectedTransport === "ETS") {
        seatSelectionPage = "seat3.html";
    }

    // Construct URL with parameters
    var url = seatSelectionPage;
    url += "?tripType=" + encodeURIComponent(tripType);
    url += "?selectedTransport=" + encodeURIComponent(selectedTransport);
    url += "&fromValue=" + encodeURIComponent(fromValue);
    url += "&toValue=" + encodeURIComponent(toValue);
    url += "&pricePerStop=" + encodeURIComponent(pricePerStop);
    url += "&price=" + encodeURIComponent(price);
    url += "&departureDate=" + encodeURIComponent(departureDate);
    url += "&returnDate=" + encodeURIComponent(returnDate); // Include return date
    // Redirect to the seat selection page for the departure trip
    window.location.href = url;
}

function checkCurrentUser() {
    var currentUser = localStorage.getItem('currentUsers');
    if (!currentUser) {
        // Redirect to the login page
        window.location.href = "login.html";
    }
}

// Call the function when the page loads
window.onload = function () {
    checkCurrentUser();
};