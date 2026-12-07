const cars = [
    {
        id: "porsche911",
        name: "Porsche 911",
        type: "Sports coupe · Carrera / Turbo / GT3",
        description: "The Porsche 911 blends iconic design, everyday comfort, and impressive performance. Choose it for a sporty drive with a refined interior and responsive handling.",
        specs: ["Layout: Rear-engine", "Body: Sports coupe", "Seats: 2+2", "Style: Performance luxury"],
        price: 18000,
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80"
    },
    {
        id: "corvette",
        name: "Chevrolet Corvette",
        type: "American sports car · Stingray / E-Ray / Z06",
        description: "The Chevrolet Corvette is a bold American sports car known for its dramatic styling and powerful performance. It is a great choice for drivers who want a head-turning weekend ride.",
        specs: ["Layout: Mid-engine on current models", "Body: Sports coupe", "Seats: 2", "Style: High-performance"],
        price: 16000,
        image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80"
    },
    {
        id: "astonvantage",
        name: "Aston Martin Vantage",
        type: "British luxury sports car",
        description: "The Aston Martin Vantage combines elegant British design with a muscular stance and a driver-focused cabin. It offers a luxury feel with an aggressive sports-car character.",
        specs: ["Origin: United Kingdom", "Body: Sports coupe", "Seats: 2", "Style: Luxury performance"],
        price: 22000,
        image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=900&q=80"
    },
    {
        id: "bmwm4",
        name: "BMW M2 / M4 Competition",
        type: "Performance coupe",
        description: "The BMW M2 and M4 Competition are performance-focused coupes with sharp styling and strong acceleration. They suit drivers looking for a balance of daily usability and sporty handling.",
        specs: ["Origin: Germany", "Body: Performance coupe", "Seats: 4", "Style: Sport-focused"],
        price: 14000,
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=80"
    },
    {
        id: "porsche718",
        name: "Porsche 718 Cayman / Boxster",
        type: "Mid-engine sports car",
        description: "The Porsche 718 Cayman and Boxster are compact sports cars celebrated for balanced handling. The Cayman has a coupe roof, while the Boxster offers open-top driving.",
        specs: ["Layout: Mid-engine", "Body: Coupe / convertible", "Seats: 2", "Style: Balanced handling"],
        price: 15000,
        image: "images.jpg"
    },
    {
        id: "supra",
        name: "Toyota GR Supra",
        type: "Turbocharged sports coupe",
        description: "The Toyota GR Supra is a modern rear-wheel-drive sports coupe with bold proportions and a turbocharged engine. It is designed for an engaging drive and a distinctive road presence.",
        specs: ["Origin: Japan", "Body: Sports coupe", "Seats: 2", "Style: Turbo performance"],
        price: 10000,
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80"
    },
    {
        id: "lotusemira",
        name: "Lotus Emira",
        type: "Lightweight mid-engine sports car",
        description: "The Lotus Emira focuses on driver connection, a low-slung shape, and nimble handling. Its exotic styling makes it stand out among modern sports cars.",
        specs: ["Origin: United Kingdom", "Layout: Mid-engine", "Seats: 2", "Style: Driver-focused"],
        price: 17000,
        image: "2025_Lotus_Emira_V6_in_Vivid_Red,_front_right.jpg"
    },
    {
        id: "mustang",
        name: "Ford Mustang GT / Dark Horse",
        type: "American muscle car · 4 seats",
        description: "The Ford Mustang GT and Dark Horse bring classic American muscle-car attitude with a modern cabin and bold road presence. It is a practical option for a spirited drive with room for passengers.",
        specs: ["Origin: United States", "Body: Muscle coupe", "Seats: 4", "Style: V8 performance on GT models"],
        price: 12000,
        image: "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?auto=format&fit=crop&w=900&q=80"
    },
    {
        id: "lexuslc",
        name: "Lexus LC",
        type: "Luxury grand touring coupe",
        description: "The Lexus LC is a luxurious grand-touring coupe with striking design, a carefully finished interior, and a comfortable character for longer drives.",
        specs: ["Origin: Japan", "Body: Grand touring coupe", "Seats: 4", "Style: Luxury touring"],
        price: 16000,
        image: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=900&q=80"
    },
    {
        id: "mx5",
        name: "Mazda MX-5 Miata",
        type: "Lightweight convertible roadster",
        description: "The Mazda MX-5 Miata is a small, lightweight roadster that puts fun and responsive handling first. Its open-top design is ideal for relaxed scenic drives.",
        specs: ["Origin: Japan", "Body: Convertible roadster", "Seats: 2", "Style: Lightweight and agile"],
        price: 5000,
        image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80"
    }
];

const STORAGE_KEY = "zeroboostBookings";

const peso = value => "₱" + Number(value).toLocaleString("en-PH");

function todayISO() {
    const now = new Date();
    const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 10);
}

const carSelect = document.getElementById("carSelect");
const pickup = document.getElementById("pickupDate");
const ret = document.getElementById("returnDate");
const form = document.getElementById("bookingForm");
const formNotice = document.getElementById("formNotice");
const editingId = document.getElementById("editingId");


function renderCars() {
    const grid = document.getElementById("carGrid");

    grid.innerHTML = cars.map(car => `
        <article class="car-card">

            <button class="car-image-button" type="button"
                onclick="showCarDetails('${car.id}')">
                <img src="${car.image}" alt="${car.name}" loading="lazy"
                    onerror="this.onerror=null;this.src='https://placehold.co/900x600/171b24/ffffff?text=Sports+Car';">
            </button>

            <div class="car-info">
                <button class="car-title-button" type="button"
                    onclick="showCarDetails('${car.id}')">
                    <h3>${car.name}</h3>
                </button>

                <p>${car.type}</p>

                <div class="car-bottom">
                    <div class="price">
                        ${peso(car.price)} <small>/ day</small>
                    </div>

                    <button class="btn secondary" type="button"
                        onclick="showCarDetails('${car.id}')">
                        View Details
                    </button>

                    <button class="btn" type="button"
                        onclick="chooseCar('${car.id}')">
                        Book Now
                    </button>
                </div>
            </div>
        </article>
    `).join("");

    carSelect.innerHTML =
        '<option value="">Choose a vehicle</option>' +
        cars.map(car => `
            <option value="${car.id}">
                ${car.name} — ${peso(car.price)}/day
            </option>
        `).join("");
}


function showCarDetails(id) {
    const car = getCar(id);

    if (!car) return;

    document.getElementById("detailName").textContent = car.name;
    document.getElementById("detailType").textContent = car.type;
    document.getElementById("detailDescription").textContent = car.description;
    document.getElementById("detailPrice").textContent = peso(car.price);

    document.getElementById("detailImage").src = car.image;
    document.getElementById("detailImage").alt = car.name;

    document.getElementById("detailSpecs").innerHTML =
        car.specs.map(spec => `
            <div class="detail-spec">${escapeHTML(spec)}</div>
        `).join("");

    document.getElementById("detailBookButton").onclick = function() {
        closeCarDetails();
        chooseCar(car.id);
    };

    const modal = document.getElementById("carDetailsModal");

    modal.classList.add("open");
    document.body.classList.add("modal-open");
}


function closeCarDetails() {
    document.getElementById("carDetailsModal").classList.remove("open");
    document.body.classList.remove("modal-open");
}

document.getElementById("closeDetails").addEventListener("click", closeCarDetails);

document.getElementById("carDetailsModal").addEventListener("click", function(event) {
    if (event.target.id === "carDetailsModal") {
        closeCarDetails();
    }
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeCarDetails();
    }
});


function chooseCar(id) {
    carSelect.value = id;
    updatePrice();

    document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
    });
}


function getCar(id) {
    return cars.find(car => car.id === id);
}


function getBookings() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        return Array.isArray(saved) ? saved : [];
    } catch {
        return [];
    }
}


function saveBookings(bookings) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
}


function rentalDays() {
    if (!pickup.value || !ret.value) {
        return 0;
    }

    const start = new Date(pickup.value + "T00:00:00");
    const end = new Date(ret.value + "T00:00:00");

    return Math.round((end - start) / 86400000);
}


function updatePrice() {
    const car = getCar(carSelect.value);
    const days = rentalDays();

    document.getElementById("dailyRate").textContent =
        car ? peso(car.price) : peso(0);

    document.getElementById("duration").textContent =
        `${Math.max(0, days)} day${days === 1 ? "" : "s"}`;

    document.getElementById("totalPrice").textContent =
        car && days > 0 ? peso(car.price * days) : peso(0);

    ret.min = pickup.value || todayISO();
}


function showNotice(message, type) {
    formNotice.textContent = message;
    formNotice.className = `notice show ${type}`;
}

function clearNotice() {
    formNotice.textContent = "";
    formNotice.className = "notice";
}


function resetForm() {
    form.reset();

    editingId.value = "";

    pickup.min = todayISO();
    ret.min = todayISO();

    document.getElementById("submitBtn").textContent = "Confirm Booking";

    updatePrice();
    clearNotice();
}


function overlaps(aStart, aEnd, bStart, bEnd) {
    return aStart < bEnd && bStart < aEnd;
}


function renderBookings() {
    const query = document.getElementById("searchBookings").value
        .trim()
        .toLowerCase();

    const bookings = getBookings().filter(b =>
        [b.reference, b.name, b.email, b.carName].some(value =>
            String(value || "").toLowerCase().includes(query)
        )
    ).sort((a, b) => b.createdAt - a.createdAt);

    const rows = document.getElementById("bookingRows");

    document.getElementById("emptyBookings").style.display =
        bookings.length ? "none" : "block";

    rows.innerHTML = bookings.map(b => `
        <tr>
            <td><strong>${escapeHTML(b.reference)}</strong></td>

            <td>
                ${escapeHTML(b.name)}
                <br>
                <small>${escapeHTML(b.phone)}</small>
            </td>

            <td>${escapeHTML(b.carName)}</td>

            <td>
                ${escapeHTML(b.pickup)}
                <br>
                to ${escapeHTML(b.returnDate)}
            </td>

            <td>${peso(b.total)}</td>

            <td>
                <span class="status">${escapeHTML(b.status)}</span>
            </td>

            <td>
                ${b.status === "Confirmed" ? `
                    <button class="table-btn"
                        onclick="editBooking('${b.id}')">
                        Edit
                    </button>

                    <button class="table-btn cancel"
                        onclick="cancelBooking('${b.id}')">
                        Cancel
                    </button>
                ` : "—"}
            </td>
        </tr>
    `).join("");
}


function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[char]));
}


form.addEventListener("submit", function(event) {
    event.preventDefault();

    clearNotice();

    const name = document.getElementById("customerName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();

    const car = getCar(carSelect.value);
    const days = rentalDays();

    if (!name || !email || !phone || !car) {
        return showNotice("Please complete all required fields.", "error");
    }

    if (pickup.value < todayISO()) {
        return showNotice("Pickup date cannot be in the past.", "error");
    }

    if (days <= 0) {
        return showNotice("Return date must be after the pickup date.", "error");
    }

    const bookings = getBookings();
    const currentId = editingId.value;

    const conflict = bookings.some(b =>
        b.id !== currentId &&
        b.carId === car.id &&
        b.status === "Confirmed" &&
        overlaps(pickup.value, ret.value, b.pickup, b.returnDate)
    );

    if (conflict) {
        return showNotice(
            "This car already has a booking for those dates. Please choose different dates or another car.",
            "error"
        );
    }

    const old = bookings.find(b => b.id === currentId);

    const booking = {
        id: currentId || String(Date.now()),

        reference: old
            ? old.reference
            : "ZB-" + Math.random().toString(36).slice(2, 8).toUpperCase(),

        name: name,
        email: email,
        phone: phone,
        carId: car.id,
        carName: car.name,
        pickup: pickup.value,
        returnDate: ret.value,
        days: days,
        total: car.price * days,
        notes: document.getElementById("notes").value.trim(),
        status: "Confirmed",
        createdAt: old ? old.createdAt : Date.now()
    };

    if (old) {
        const index = bookings.findIndex(b => b.id === currentId);

        bookings[index] = booking;

        saveBookings(bookings);
        resetForm();
        renderBookings();

        showNotice(
            `Booking updated successfully. Reference: ${booking.reference}`,
            "success"
        );

    } else {
        bookings.push(booking);

        saveBookings(bookings);
        resetForm();
        renderBookings();

        showNotice(
            `Booking confirmed! Your reference number is ${booking.reference}. Estimated total: ${peso(booking.total)}.`,
            "success"
        );
    }
});


function editBooking(id) {
    const booking = getBookings().find(b => b.id === id);

    if (!booking || booking.status !== "Confirmed") {
        return;
    }

    editingId.value = booking.id;

    document.getElementById("customerName").value = booking.name;
    document.getElementById("email").value = booking.email;
    document.getElementById("phone").value = booking.phone;

    carSelect.value = booking.carId;

    pickup.value = booking.pickup;
    ret.value = booking.returnDate;

    document.getElementById("notes").value = booking.notes || "";

    document.getElementById("submitBtn").textContent = "Save Changes";

    updatePrice();

    showNotice(
        `Editing booking ${booking.reference}. Update the form and save your changes.`,
        "success"
    );

    document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
    });
}


function cancelBooking(id) {
    const bookings = getBookings();

    const booking = bookings.find(b => b.id === id);

    if (!booking || booking.status !== "Confirmed") {
        return;
    }

    if (!confirm(`Cancel booking ${booking.reference} for ${booking.carName}?`)) {
        return;
    }

    const updatedBookings = bookings.filter(item => item.id !== id);

    saveBookings(updatedBookings);
    renderBookings();
}


document.getElementById("searchBookings").addEventListener("input", renderBookings);


document.getElementById("clearSearch").addEventListener("click", function() {
    document.getElementById("searchBookings").value = "";
    renderBookings();
});


document.getElementById("resetBtn").addEventListener("click", resetForm);


pickup.addEventListener("change", updatePrice);
ret.addEventListener("change", updatePrice);
carSelect.addEventListener("change", updatePrice);


pickup.min = todayISO();
ret.min = todayISO();

renderCars();
updatePrice();
renderBookings();