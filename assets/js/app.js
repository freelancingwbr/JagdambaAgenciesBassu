// ==========================
// Default Products
// ==========================
let defaultProducts = {
    "Simply Salted 25g": { price: 4.25, carton: 10 },
    "Shing Bhujia 25g": { price: 5.25, carton: 12 },
    "Potato Chips 25g": { price: 8.25, carton: 16 }
};

let products = JSON.parse(localStorage.getItem("products")) || defaultProducts;


// ==========================
// Add Item Row
// ==========================
function addRow() {

    let container = document.getElementById("items");

    let options = "";
    for (let p in products) {
        options += `<option value="${p}">${p}</option>`;
    }

    let row = document.createElement("div");
    row.className = "itemRow";

    row.innerHTML = `
        <select onchange="updateRow(this)">${options}</select>
        <select onchange="updateRow(this)">
            <option value="Pieces">Pieces</option>
            <option value="Carton">Carton</option>
        </select>
        <input type="number" value="1" min="1" onchange="updateRow(this)">
        <input type="text" readonly>
        <input type="text" readonly>
        <button onclick="removeRow(this)">X</button>
    `;

    container.appendChild(row);

    updateRow(row.querySelector("select"));

    // Auto focus first dropdown
    row.querySelector("select").focus();
}


// ==========================
// Update Row Calculation
// ==========================
function updateRow(el) {

    let row = el.closest(".itemRow");

    let product = row.children[0].value;
    let type = row.children[1].value;
    let qty = parseInt(row.children[2].value) || 0;

    let price = products[product].price;
    let pieces = (type === "Carton") ? qty * products[product].carton : qty;

    let total = pieces * price;

    row.children[3].value = price.toFixed(2);
    row.children[4].value = total.toFixed(2);

    calculateGrand();
}


// ==========================
// Calculate Grand Total
// ==========================
function calculateGrand() {

    let total = 0;

    document.querySelectorAll(".itemRow").forEach(r => {
        total += parseFloat(r.children[4].value) || 0;
    });

    document.getElementById("grandTotal").innerText = total.toFixed(2);
}


// ==========================
// Remove Row
// ==========================
function removeRow(btn) {
    btn.parentElement.remove();
    calculateGrand();
}


// ==========================
// Preview Order
// ==========================
function preview() {

    let name = document.getElementById("customerName").value.trim();
    let mobile = document.getElementById("customerMobile").value.trim();
    let address = document.getElementById("customerAddress").value.trim();

    if (!name || !mobile || !address) {
        alert("Please fill all customer details");
        return;
    }

    let total = parseFloat(document.getElementById("grandTotal").innerText);

    if (isNaN(total) || total <= 0) {
        alert("Please add at least one item");
        return;
    }

    if (total < 1000) {
        alert("Minimum order ₹1000 required");
        return;
    }

    let id = "ORD" + Date.now();
    let date = new Date().toLocaleDateString();

    let text = "";
    text += "Order ID: " + id + "\n";
    text += "Date: " + date + "\n\n";

    text += "Customer Details\n";
    text += "Name: " + name + "\n";
    text += "Mobile: " + mobile + "\n";
    text += "Address: " + address + "\n\n";

    text += "Order Items\n";

    document.querySelectorAll(".itemRow").forEach((r, i) => {
        text += (i + 1) + ". " + r.children[0].value +
            " - " + r.children[2].value + " " + r.children[1].value +
            " = ₹" + r.children[4].value + "\n";
    });

    text += "\nGrand Total: ₹" + total.toFixed(2);

    document.getElementById("previewContent").innerText = text;
    document.getElementById("previewModal").style.display = "block";

    // Save to Order History
    let history = JSON.parse(localStorage.getItem("orderHistory")) || [];
    history.push({
        orderId: id,
        date: date,
        customer: name,
        total: total.toFixed(2),
        fullText: text
    });

    localStorage.setItem("orderHistory", JSON.stringify(history));
}


// ==========================
// Close Preview
// ==========================
function closePreview() {
    document.getElementById("previewModal").style.display = "none";
}


// ==========================
// WhatsApp
// ==========================

function sendWhatsApp() {

    let text = document.getElementById("previewContent").innerText;

    let distributorNumber = "917758876866";  // 👈 CHANGE THIS

    window.open("https://wa.me/" + distributorNumber + "?text=" + encodeURIComponent(text));
}

// ==========================
// PDF Download
// ==========================
function downloadPDF() {

    const { jsPDF } = window.jspdf;
    let doc = new jsPDF();

    let content = document.getElementById("previewContent").innerText;

    doc.text(content, 20, 20);
    doc.save("Invoice.pdf");
}


// ==========================
// Search Filter
// ==========================
function filterProducts() {

    let input = document.getElementById("searchBox").value.toLowerCase();

    document.querySelectorAll(".itemRow select:first-child").forEach(select => {
        for (let opt of select.options) {
            opt.style.display = opt.value.toLowerCase().includes(input) ? "" : "none";
        }
    });
}


// ==========================
// Load Default Row Properly
// ==========================
document.addEventListener("DOMContentLoaded", function () {
    addRow();
});
