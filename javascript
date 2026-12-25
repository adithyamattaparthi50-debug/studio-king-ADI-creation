/* =====================================
   EDITX STUDIO - COMPLETE JAVASCRIPT
===================================== */

"use strict";

/*
  CONFIGURATION
  Replace this sample number before publishing.
*/

const WHATSAPP_NUMBER = "91 7842648008";
const Unstragam_id = "_call_me_king_adithya_01";

const ORDER_KEY = "editx_orders_v2";
const PORTFOLIO_KEY = "editx_portfolio_v2";

/* SERVICE DATABASE */

const services = [
    {
        id: 1,
        name: "Poster Design",
        price: 30,
        icon: "🎨",
        description: "Creative posters for events, businesses and social media."
    },
    {
        id: 2,
        name: "Thumbnail Design",
        price: 40,
        icon: "🖼️",
        description: "Attractive thumbnails for YouTube and social media."
    },
    {
        id: 3,
        name: "Photo Editing",
        price: 40,
        icon: "📷",
        description: "Photo enhancement and basic creative adjustments."
    },
    {
        id: 4,
        name: "Short Video Editing",
        price: 30,
        icon: "🎬",
        description: "Simple editing for short videos."
    },
    {
        id: 5,
        name: "Instagram Reel Editing",
        price: 50,
        icon: "📱",
        description: "Creative short-form reels with effects."
    },
    {
        id: 6,
        name: "Video Editing",
        price: 80,
        icon: "🎞️",
        description: "Transitions, music and basic video effects."
    },
    {
        id: 7,
        name: "Advanced Video Editing",
        price: 100,
        icon: "✨",
        description: "Advanced creative editing and visual effects."
    }
];

/* HELPER FUNCTIONS */

const $ = function(id) {
    return document.getElementById(id);
};

function createElement(tag, className, content) {
    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (content !== undefined) {
        element.textContent = content;
    }

    return element;
}

function getData(key) {
    try {
        const data = JSON.parse(localStorage.getItem(key));
        return Array.isArray(data) ? data : [];
    } catch (error) {
        console.warn("Storage read failed:", error);
        return [];
    }
}

function saveData(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.warn("Storage write failed:", error);
        return false;
    }
}

let orders = getData(ORDER_KEY);
let portfolio = getData(PORTFOLIO_KEY);
let toastTimer;

/* NOTIFICATION */

function showToast(message) {
    const toast = $("toast");

    toast.textContent = message;
    toast.hidden = false;

    clearTimeout(toastTimer);

    toastTimer = setTimeout(function() {
        toast.hidden = true;
    }, 3000);
}

/* SERVICE DISPLAY */

function renderServices() {
    const list = $("serviceList");
    const dropdown = $("selectedService");

    list.replaceChildren();
    dropdown.replaceChildren();

    services.forEach(function(service) {
        const card = createElement("article", "service-card");

        const icon = createElement(
            "div",
            "service-icon",
            service.icon
        );

        const title = createElement("h3", "", service.name);

        const description = createElement(
            "p",
            "",
            service.description
        );

        const price = createElement(
            "div",
            "price",
            "₹" + service.price
        );

        price.appendChild(
            createElement("small", "", " onwards")
        );

        const button = createElement(
            "button",
            "btn",
            "Book Now"
        );

        button.type = "button";

        button.addEventListener("click", function() {
            dropdown.value = String(service.id);
            updatePrice();

            $("booking").scrollIntoView({
                behavior: "smooth"
            });
        });

        card.append(
            icon,
            title,
            description,
            price,
            button
        );

        list.appendChild(card);

        const option = document.createElement("option");

        option.value = String(service.id);
        option.textContent =
            service.name + " — ₹" + service.price;

        dropdown.appendChild(option);
    });

    updatePrice();
}

/* PRICE CALCULATION */

function updatePrice() {
    const selectedId = Number($("selectedService").value);

    const service = services.find(function(item) {
        return item.id === selectedId;
    });

    $("estimatedPrice").textContent =
        service ? "₹" + service.price : "₹0";
}

/* ORDER ID GENERATION */

function generateOrderId() {
    if (
        window.crypto &&
        typeof window.crypto.randomUUID === "function"
    ) {
        return "EX-" + window.crypto.randomUUID()
            .slice(0, 8)
            .toUpperCase();
    }

    return "EX-" +
        Date.now().toString(36).toUpperCase() +
        "-" +
        Math.floor(Math.random() * 10000);
}

/* BOOKING SYSTEM */

function submitOrder(event) {
    event.preventDefault();

    const name = $("customerName").value.trim();
    const phone = $("customerPhone").value.trim();
    const email = $("customerEmail").value.trim();
    const requirements = $("requirements").value.trim();
    const deliveryDate = $("deliveryDate").value;

    const serviceId = Number($("selectedService").value);

    const service = services.find(function(item) {
        return item.id === serviceId;
    });

    const message = $("orderMessage");
    message.hidden = false;

    if (
        !name ||
        !/^\d{10}$/.test(phone) ||
        !requirements ||
        !service ||
        !deliveryDate
    ) {
        message.textContent = "Please enter valid details.";
        return;
    }

    const order = {
        id: generateOrderId(),
        name: name,
        phone: phone,
        email: email,
        service: service.name,
        price: service.price,
        requirements: requirements,
        deliveryDate: deliveryDate,
        status: "Pending",
        createdAt: new Date().toLocaleString()
    };

    orders.unshift(order);

    const saved = saveData(ORDER_KEY, orders);

    message.textContent = saved
        ? "Order submitted successfully! Your Order ID: " + order.id
        : "Order created temporarily. Browser storage is unavailable. Order ID: " + order.id;

    event.target.reset();

    updatePrice();
    renderOrders();

    showToast("Order created: " + order.id);
}

/* DASHBOARD */

function updateDashboard() {
    $("totalOrders").textContent = orders.length;

    $("pendingOrders").textContent =
        orders.filter(function(order) {
            return order.status === "Pending";
        }).length;

    $("activeOrders").textContent =
        orders.filter(function(order) {
            return order.status === "In Progress";
        }).length;

    $("completedOrders").textContent =
        orders.filter(function(order) {
            return order.status === "Completed";
        }).length;
}

/* ORDER MANAGEMENT */

const orderStatuses = [
    "Pending",
    "Accepted",
    "In Progress",
    "Completed",
    "Cancelled"
];

function renderOrders() {
    const list = $("orderList");
    const filter = $("orderFilter").value;

    list.replaceChildren();

    updateDashboard();

    const filteredOrders = orders.filter(function(order) {
        return filter === "All" || order.status === filter;
    });

    if (filteredOrders.length === 0) {
        list.appendChild(
            createElement(
                "div",
                "empty",
                "No matching orders found."
            )
        );

        return;
    }

    filteredOrders.forEach(function(order) {
        const card = createElement("article", "order-card");

        const top = createElement("div", "order-top");

        const title = createElement("h3", "", order.service);

        const statusClass =
            "status-" + order.status.toLowerCase().replace(/\s+/g, "-");

        const badge = createElement(
            "span",
            "status " + statusClass,
            order.status
        );

        top.append(title, badge);

        const id = createElement(
            "div",
            "order-id",
            "Order ID: " + order.id
        );

        const customer = createElement(
            "p",
            "",
            "Customer: " + order.name
        );

        const phone = createElement(
            "p",
            "",
            "Mobile: " + order.phone
        );

        const price = createElement(
            "p",
            "",
            "Starting price: ₹" + order.price
        );

        const requirements = createElement(
            "p",
            "",
            "Requirements: " + order.requirements
        );

        const date = createElement(
            "p",
            "",
            "Delivery date: " + order.deliveryDate
        );

        const label = createElement(
            "label",
            "",
            "Update Status"
        );

        const select = document.createElement("select");

        orderStatuses.forEach(function(status) {
            const option = document.createElement("option");

            option.value = status;
            option.textContent = status;

            select.appendChild(option);
        });

        select.value = order.status;

        select.addEventListener("change", function() {
            order.status = select.value;

            if (saveData(ORDER_KEY, orders)) {
                showToast("Order status updated.");
            } else {
                showToast("Updated temporarily. Storage unavailable.");
            }

            renderOrders();
        });

        const actions = createElement("div", "order-actions");

        const remove = createElement(
            "button",
            "btn danger",
            "Delete Order"
        );

        remove.type = "button";

        remove.addEventListener("click", function() {
            if (confirm("Delete this order?")) {
                orders = orders.filter(function(item) {
                    return item.id !== order.id;
                });

                saveData(ORDER_KEY, orders);
                renderOrders();
                showToast("Order deleted.");
            }
        });

        actions.appendChild(remove);

        card.append(
            top,
            id,
            customer,
            phone,
            price,
            requirements,
            date,
            label,
            select,
            actions
        );

        if (order.email) {
            card.insertBefore(
                createElement("p", "", "Email: " + order.email),
                price
            );
        }

        list.appendChild(card);
    });
}

/* PORTFOLIO */

function submitPortfolio(event) {
    event.preventDefault();

    const title = $("projectTitle").value.trim();
    const category = $("projectCategory").value;
    const link = $("projectLink").value.trim();

    let url;

    try {
        url = new URL(link);

        if (url.protocol !== "https:") {
            throw new Error("Only HTTPS is allowed.");
        }
    } catch (error) {
        showToast("Enter a valid HTTPS project link.");
        return;
    }

    if (!title) {
        showToast("Enter a project title.");
        return;
    }

    portfolio.unshift({
        id: generateOrderId(),
        title: title,
        category: category,
        url: url.href
    });

    const saved = saveData(PORTFOLIO_KEY, portfolio);

    event.target.reset();
    renderPortfolio();

    showToast(
        saved
            ? "Portfolio project added."
            : "Project added temporarily. Storage unavailable."
    );
}

function renderPortfolio() {
    const list = $("portfolioList");

    list.replaceChildren();

    if (portfolio.length === 0) {
        list.appendChild(
            createElement(
                "div",
                "empty",
                "No portfolio projects added yet."
            )
        );

        return;
    }

    portfolio.forEach(function(project) {
        const card = createElement(
            "article",
            "service-card portfolio-card"
        );

        const cover = createElement(
            "div",
            "portfolio-cover",
            "▶"
        );

        const title = createElement("h3", "", project.title);

        const category = createElement(
            "p",
            "",
            project.category
        );

        const link = createElement(
            "a",
            "",
            "View Project ↗"
        );

        link.href = project.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        const remove = createElement(
            "button",
            "btn danger",
            "Remove Project"
        );

        remove.type = "button";

        remove.addEventListener("click", function() {
            if (confirm("Remove this project?")) {
                portfolio = portfolio.filter(function(item) {
                    return item.id !== project.id;
                });

                saveData(PORTFOLIO_KEY, portfolio);
                renderPortfolio();

                showToast("Portfolio project removed.");
            }
        });

        card.append(
            cover,
            title,
            category,
            link,
            remove
        );

        list.appendChild(card);
    });
}

/* CSV EXPORT */

function csvCell(value) {
    let text = String(value ?? "");

    // Prevent spreadsheet formula interpretation.
    if (/^[\s]*[=+\-@]/.test(text)) {
        text = "'" + text;
    }

    return '"' + text.replace(/"/g, '""') + '"';
}

function exportOrders() {
    if (orders.length === 0) {
        showToast("No orders available to export.");
        return;
    }

    const rows = [
        [
            "Order ID",
            "Customer",
            "Mobile",
            "Email",
            "Service",
            "Starting Price",
            "Requirements",
            "Delivery Date",
            "Status",
            "Created At"
        ]
    ];

    orders.forEach(function(order) {
        rows.push([
            order.id,
            order.name,
            order.phone,
            order.email,
            order.service,
            order.price,
            order.requirements,
            order.deliveryDate,
            order.status,
            order.createdAt
        ]);
    });

    const csv = rows.map(function(row) {
        return row.map(csvCell).join(",");
    }).join("\r\n");

    const blob = new Blob(
        ["\uFEFF" + csv],
        { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "editx-orders.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(function() {
        URL.revokeObjectURL(url);
    }, 1000);

    showToast("Order export started.");
}

/* CLEAR ORDERS */

function clearOrders() {
    if (orders.length === 0) {
        showToast("No orders to clear.");
        return;
    }

    if (confirm("Delete all locally saved orders?")) {
        orders = [];

        saveData(ORDER_KEY, orders);

        renderOrders();

        showToast("All local orders cleared.");
    }
}

/* WHATSAPP CONTACT */

function openWhatsApp() {
    if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {
        showToast("Configure a valid WhatsApp number.");
        return;
    }

    const message =
        "Hello EditX Studio! I am interested in your editing services.";

    const url =
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(message);

    const newWindow = window.open(
        url,
        "_blank",
        "noopener,noreferrer"
    );

    if (!newWindow) {
        // A browser may return null when noopener is used.
        // No automatic message sending is performed.
    }
}

/* EVENT LISTENERS */

$("selectedService").addEventListener(
    "change",
    updatePrice
);

$("bookingForm").addEventListener(
    "submit",
    submitOrder
);

$("portfolioForm").addEventListener(
    "submit",
    submitPortfolio
);

$("orderFilter").addEventListener(
    "change",
    renderOrders
);

$("exportOrders").addEventListener(
    "click",
    exportOrders
);

$("clearOrders").addEventListener(
    "click",
    clearOrders
);

$("whatsappBtn").addEventListener(
    "click",
    openWhatsApp
);

/* START APPLICATION */

renderServices();
renderPortfolio();
renderOrders();
