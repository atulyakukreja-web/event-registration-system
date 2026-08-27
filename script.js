const events = [
    {
        id: 1,
        title: "Future of Digital India",
        category: "Technology",
        date: "2026-08-28",
        time: "6:30 PM",
        venue: "Sayaji Garden Auditorium, Vadodara",
        seats: 250,
        price: 0,
        color: "#356b4f",
        desc: "An evening of conversations about emerging technology, digital transformation, artificial intelligence and the future of India's technology ecosystem."
    },
    {
        id: 2,
        title: "Startup Growth Summit",
        category: "Business",
        date: "2026-09-05",
        time: "10:00 AM",
        venue: "Grand Mercure, Ahmedabad",
        seats: 180,
        price: 499,
        color: "#a96843",
        desc: "Meet founders, investors and operators discussing funding, product-market fit, marketing and sustainable startup growth."
    },
    {
        id: 3,
        title: "Design Beyond Screens",
        category: "Design",
        date: "2026-09-12",
        time: "11:00 AM",
        venue: "Creative Hub, Ahmedabad",
        seats: 120,
        price: 299,
        color: "#5d668d",
        desc: "A hands-on design conference exploring visual systems, user experience, typography and creative problem solving."
    },
    {
        id: 4,
        title: "Learn Without Limits",
        category: "Education",
        date: "2026-09-19",
        time: "9:30 AM",
        venue: "MS University Convention Hall, Vadodara",
        seats: 300,
        price: 199,
        color: "#6c8153",
        desc: "A student-focused education event covering learning strategies, digital skills, career planning and opportunities."
    },
    {
        id: 5,
        title: "Indie Music Night",
        category: "Music",
        date: "2026-09-25",
        time: "7:00 PM",
        venue: "Riverfront Stage, Ahmedabad",
        seats: 500,
        price: 799,
        color: "#765274",
        desc: "An evening featuring independent musicians, live performances, local artists and a celebration of new Indian music."
    },
    {
        id: 6,
        title: "Campus Sports Meet",
        category: "Sports",
        date: "2026-10-02",
        time: "8:00 AM",
        venue: "University Sports Complex, Vadodara",
        seats: 400,
        price: 149,
        color: "#477287",
        desc: "A competitive campus sports meet featuring athletics, football, cricket and team events for students and young athletes."
    }
];

let registrations = JSON.parse(
    localStorage.getItem("eventRegistrations") || "[]"
);

let cancelId = null;

function save() {
    localStorage.setItem(
        "eventRegistrations",
        JSON.stringify(registrations)
    );
}

function isRegistered(id) {
    return registrations.some(
        registration => registration.eventId === id
    );
}

function formatDate(date) {
    const d = new Date(date + "T00:00:00");

    return {
        day: String(d.getDate()).padStart(2, "0"),
        month: d.toLocaleString("en", {
            month: "short"
        }),
        full: d.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        })
    };
}

function renderEvents() {
    const q = document
        .getElementById("search")
        .value
        .toLowerCase()
        .trim();

    const cat =
        document.getElementById("category").value;

    const sort =
        document.getElementById("eventSort").value;

    let list = events.filter(
        event =>
            (cat === "All" ||
                event.category === cat) &&
            `${event.title} ${event.venue} ${event.category}`
                .toLowerCase()
                .includes(q)
    );

    if (sort === "date") {
        list.sort((a, b) =>
            a.date.localeCompare(b.date)
        );
    }

    if (sort === "name") {
        list.sort((a, b) =>
            a.title.localeCompare(b.title)
        );
    }

    if (sort === "price") {
        list.sort((a, b) =>
            a.price - b.price
        );
    }

    document.getElementById("eventGrid").innerHTML =
        list
            .map(event => {
                const d = formatDate(event.date);
                const registered = isRegistered(event.id);

                return `
                    <article class="event-card">

                        <div
                            class="event-image"
                            style="background:${event.color}"
                        >
                            <span class="category">
                                ${event.category}
                            </span>

                            <div class="date">
                                <b>${d.day}</b>
                                <small>${d.month}</small>
                            </div>
                        </div>

                        <div class="event-info">
                            <h3>
                                ${escapeHtml(event.title)}
                            </h3>

                            <div class="venue">
                                📍 ${escapeHtml(event.venue)}
                            </div>

                            <div class="event-meta">
                                <span>
                                    ◷ ${event.time}
                                </span>

                                <b>
                                    ${
                                        event.price
                                            ? `₹${event.price}`
                                            : "FREE"
                                    }
                                </b>
                            </div>

                            <div class="event-actions">
                                <button
                                    onclick="showDetails(${event.id})"
                                >
                                    Details
                                </button>

                                <button
                                    class="${
                                        registered
                                            ? "registered"
                                            : "register"
                                    }"
                                    onclick="${
                                        registered
                                            ? "scrollToRegistrations()"
                                            : `openRegistration(${event.id})`
                                    }"
                                >
                                    ${
                                        registered
                                            ? "✓ Registered"
                                            : "+ Register"
                                    }
                                </button>
                            </div>
                        </div>

                    </article>
                `;
            })
            .join("");

    document.getElementById("eventEmpty").style.display =
        list.length ? "none" : "block";

    updateStats();
}

function openRegistration(id = null) {
    if (id === null) {
        window.scrollTo({
            top:
                document.getElementById("events")
                    .offsetTop - 80,
            behavior: "smooth"
        });

        showToast("Choose an event to register");
        return;
    }

    const event = events.find(
        x => x.id === id
    );

    if (isRegistered(id)) {
        showToast(
            "You are already registered for this event"
        );
        return;
    }

    const d = formatDate(event.date);

    document.getElementById("eventId").value = id;

    document.getElementById(
        "selectedEvent"
    ).innerHTML = `
        <b>
            ${escapeHtml(event.title)}
        </b>

        <span>
            ${d.full} · ${event.time} ·
            ${escapeHtml(event.venue)}
        </span>
    `;

    document
        .getElementById("registrationForm")
        .reset();

    document.getElementById("eventId").value = id;

    document
        .getElementById("registrationModal")
        .classList.add("show");

    setTimeout(
        () =>
            document
                .getElementById("name")
                .focus(),
        50
    );
}

function closeRegistration() {
    document
        .getElementById("registrationModal")
        .classList.remove("show");
}

document
    .getElementById("registrationForm")
    .addEventListener("submit", e => {
        e.preventDefault();

        const eventId = Number(
            document.getElementById("eventId").value
        );

        const event = events.find(
            x => x.id === eventId
        );

        registrations.push({
            id: Date.now(),
            eventId,
            name: document
                .getElementById("name")
                .value
                .trim(),
            email: document
                .getElementById("email")
                .value
                .trim(),
            phone: document
                .getElementById("phone")
                .value
                .trim(),
            seats: Number(
                document.getElementById("seats").value
            )
        });

        save();
        closeRegistration();
        renderEvents();
        renderRegistrations();

        showToast(
            `Registration confirmed for ${event.title}`
        );
    });

function renderRegistrations() {
    const el =
        document.getElementById("registrationList");

    if (!registrations.length) {
        el.innerHTML = `
            <div
                style="text-align:center;color:#999;padding:45px;font-size:12px"
            >
                You have no registrations yet.
                Register for an event above.
            </div>
        `;

        return;
    }

    el.innerHTML = registrations
        .map(registration => {
            const event = events.find(
                x => x.id === registration.eventId
            );

            const d = formatDate(event.date);

            return `
                <div class="registration-item">

                    <div
                        class="reg-image"
                        style="background:${event.color}"
                    >
                        ${escapeHtml(event.title)}
                    </div>

                    <div>
                        <h3>
                            ${escapeHtml(event.title)}
                        </h3>

                        <p>
                            ${d.full} · ${event.time} ·
                            ${escapeHtml(event.venue)}
                        </p>

                        <span class="reg-tag">
                            ✓ ${registration.seats}
                            Seat${
                                registration.seats > 1
                                    ? "s"
                                    : ""
                            }
                            · ${escapeHtml(
                                registration.name
                            )}
                        </span>
                    </div>

                    <button
                        class="cancel-registration"
                        onclick="askCancel(${registration.id})"
                    >
                        Cancel
                    </button>

                </div>
            `;
        })
        .join("");
}

function showDetails(id) {
    const event = events.find(
        x => x.id === id
    );

    const d = formatDate(event.date);

    document.getElementById(
        "detailsContent"
    ).innerHTML = `
        <div class="details">

            <div
                class="detail-art"
                style="background:${event.color}"
            >
                ${escapeHtml(event.title)}
            </div>

            <div>
                <p class="eyebrow">
                    ${event.category} · ${d.full}
                </p>

                <h2>
                    ${escapeHtml(event.title)}
                </h2>

                <div class="meta">
                    📍 ${escapeHtml(event.venue)}
                    <br>
                    ◷ ${event.time} ·
                    ${event.seats} seats ·
                    ${
                        event.price
                            ? "₹" + event.price
                            : "Free"
                    }
                </div>

                <p class="description">
                    ${escapeHtml(event.desc)}
                </p>

                <button
                    class="primary"
                    onclick="closeDetails();openRegistration(${event.id})"
                >
                    ${
                        isRegistered(event.id)
                            ? "Already Registered"
                            : "Register for Event →"
                    }
                </button>
            </div>

        </div>
    `;

    document
        .getElementById("detailsModal")
        .classList.add("show");
}

function closeDetails() {
    document
        .getElementById("detailsModal")
        .classList.remove("show");
}

function askCancel(id) {
    cancelId = id;

    document
        .getElementById("cancelModal")
        .classList.add("show");
}

function closeCancel() {
    cancelId = null;

    document
        .getElementById("cancelModal")
        .classList.remove("show");
}

function confirmCancel() {
    registrations = registrations.filter(
        registration =>
            registration.id !== cancelId
    );

    save();
    renderEvents();
    renderRegistrations();
    closeCancel();

    showToast("Registration cancelled");
}

function updateStats() {
    document.getElementById("eventCount").textContent =
        events.length;

    document.getElementById(
        "registrationCount"
    ).textContent = registrations.length;

    document.getElementById("seatCount").textContent =
        registrations.reduce(
            (sum, registration) =>
                sum + registration.seats,
            0
        );
}

function scrollToRegistrations() {
    document
        .getElementById("registrations")
        .scrollIntoView({
            behavior: "smooth"
        });
}

function showToast(msg) {
    const t =
        document.getElementById("toast");

    t.textContent = msg;

    t.classList.add("show");

    clearTimeout(window.toast);

    window.toast = setTimeout(
        () => t.classList.remove("show"),
        1700
    );
}

function escapeHtml(s) {
    return String(s).replace(
        /[&<>"']/g,
        c =>
            ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            })[c]
    );
}

document
    .getElementById("registrationModal")
    .addEventListener("click", e => {
        if (e.target.id === "registrationModal") {
            closeRegistration();
        }
    });

document
    .getElementById("detailsModal")
    .addEventListener("click", e => {
        if (e.target.id === "detailsModal") {
            closeDetails();
        }
    });

document
    .getElementById("cancelModal")
    .addEventListener("click", e => {
        if (e.target.id === "cancelModal") {
            closeCancel();
        }
    });

renderEvents();
renderRegistrations();