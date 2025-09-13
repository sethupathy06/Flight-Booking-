// 🔹 Mock data for available flights (added source & destination)
const flights = [
    { id: 1, name: "Flight: Air India", time: "10.00 AM", cost: "RS:10000", source: "Delhi", destination: "Mumbai" },
    { id: 2, name: "Flight: Air Decan", time: "12.00 PM", cost: "RS:15000", source: "Chennai", destination: "Bangalore" },
    { id: 3, name: "Flight: Indigo", time: "2.00 PM", cost: "RS:8000", source: "Coimbatore", destination: "Madurai" },
];

// 🔹 Mock booked seats
const bookedSeats = ["A1", "A2", "B1"];


// Show and hide sections
function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.style.display = 'none');

    const target = document.getElementById(sectionId);
    if (target) {
        target.style.display = 'block';
    } else {
        console.error("❌ No section found for id:", sectionId);
    }
}

let currentUser = null;

// Handle login form submit
document.getElementById("login-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (username && password) {
        // ✅ Save user
        currentUser = username;

        // Update UI
        document.getElementById("login-status").textContent = "Login successful!";
        document.getElementById("login-status").style.color = "green";

        document.getElementById("login-section").style.display = "none";
        document.getElementById("logout-section").style.display = "block";
        document.getElementById("welcome-user").textContent = `Welcome, ${currentUser}!`;
    } else {
        document.getElementById("login-status").textContent = "Please enter valid credentials.";
        document.getElementById("login-status").style.color = "red";
    }
});

// Logout function
function logoutUser() {
    currentUser = null;

    // Reset UI
    document.getElementById("login-form").reset();
    document.getElementById("login-section").style.display = "block";
    document.getElementById("logout-section").style.display = "none";
    document.getElementById("login-status").textContent = "You have logged out.";
    document.getElementById("login-status").style.color = "blue";
}

// Prevent booking without login
function checkAvailability() {
    if (!currentUser) {
        alert("⚠️ Please login first before booking a flight!");
        return;
    }
    // ⬇ keep your original booking code here...
    
    const source = document.getElementById('source').value.trim();
    const destination = document.getElementById('destination').value.trim();
    const date = document.getElementById('date').value;
    const passengers = document.getElementById('passengers').value;

    if (!source || !destination || !date || !passengers) {
        alert("Please fill in all fields.");
        return;
    }

    // Clear previous options
    const flightSelect = document.getElementById('flight-select');
    flightSelect.innerHTML = '';

    // 🔹 Filter flights by source & destination
    const filteredFlights = flights.filter(flight =>
        flight.source.toLowerCase() === source.toLowerCase() &&
        flight.destination.toLowerCase() === destination.toLowerCase()
    );

    // Display available flights
    filteredFlights.forEach(flight => {
        const option = document.createElement('option');
        option.value = flight.id;
        option.textContent = `${flight.name} | ${flight.source} → ${flight.destination} | Time: ${flight.time} | Cost: ${flight.cost}`;
        flightSelect.appendChild(option);
    });

    // Show flight options if any
    if (flightSelect.options.length > 0) {
        document.getElementById('flight-options').style.display = 'block';
    } else {
        alert("No flights available for the selected route.");
    }
}

function goToSeatSelection() {
    document.getElementById('flight-options').style.display = 'none';
    document.getElementById('seat-selection').style.display = 'block';
    createSeatMap();
}

function createSeatMap() {
    const seatMap = document.getElementById('seat-map');
    seatMap.innerHTML = ''; // Clear previous seats

    const rows = ['A', 'B', 'C']; // Example rows
    const seatsPerRow = 3;

    rows.forEach(row => {
        for (let i = 1; i <= seatsPerRow; i++) {
            const seat = document.createElement('div');
            seat.textContent = `${row}${i}`;
            seat.className = 'seat';
            if (bookedSeats.includes(seat.textContent)) {
                seat.classList.add('booked'); // Mark booked seats
            } else {
                seat.onclick = function () {
                    seat.classList.toggle('selected'); // Toggle seat selection
                };
            }
            seatMap.appendChild(seat);
        }
    });
}

function proceedToPayment() {
    const selectedSeats = document.querySelectorAll('.seat.selected');
    if (selectedSeats.length === 0) {
        alert("Please select at least one seat!");
        return;
    }

    document.getElementById('seat-selection').style.display = 'none';
    document.getElementById('payment').style.display = 'block';
}

function confirmBooking() {
    const cardNumber = document.getElementById('card-number').value;
    const cardName = document.getElementById('card-name').value;
    const cardExpiry = document.getElementById('card-expiry').value;
    const cardCVV = document.getElementById('card-cvv').value;

    // Validate that all payment fields are filled
    if (!cardNumber || !cardName || !cardExpiry || !cardCVV) {
        alert("Please fill in all payment details!");
        return;
    }

    // Optional: Additional validation
    if (cardNumber.length !== 16) {
        alert("Card number must be 16 digits.");
        return;
    }
    if (cardCVV.length !== 3) {
        alert("CVV must be 3 digits.");
        return;
    }

    // Proceed with booking
    const selectedSeats = Array.from(document.querySelectorAll('.seat.selected')).map(seat => seat.textContent);
    const ticketDetails = `👤 User: ${currentUser}\n
                          Source: ${document.getElementById('source').value}, 
                          Destination: ${document.getElementById('destination').value}, 
                          Date: ${document.getElementById('date').value}, 
                          Passengers: ${document.getElementById('passengers').value}, 
                          Seats: ${selectedSeats.join(', ')}`;

    document.getElementById('payment').style.display = 'none';
    document.getElementById('ticket').style.display = 'block';
    document.getElementById('ticket-details').textContent = ticketDetails;
}

// 🔹 Contact form
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        if (name === "" || email === "" || message === "") {
            document.getElementById('form-status').innerHTML = "Please fill out all fields.";
            document.getElementById('form-status').style.color = "red";
        } else {
            document.getElementById('form-status').innerHTML = "Thank you for contacting us, " + name + "!";
            document.getElementById('form-status').style.color = "green";
            contactForm.reset();
        }
    });
}
