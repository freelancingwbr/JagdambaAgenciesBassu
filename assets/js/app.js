// ==========================
// Default Products
// ==========================
let defaultProducts = {
    "Simply Salted - 12 pcs "   : { price: 54.00, carton: 16 },
    "Tomato Chips - 12 pcs" : { price: 54.00, carton: 16 },
    "Cream & Onion Chips - 12 Pcs": { price: 54.00, carton: 16 },
    "Salted Chips 10Rs - 10 pcs": { price: 85.00, carton: 12 },
    "Tomato Chips 10Rs - 10 pcs": { price: 85.00, carton: 12 },
    "Cream & Onion Chips 10Rs - 10 pcs": { price: 85.00, carton: 12 },
    "Crunchex – Chilli Tadka 10Rs - 10 pcs": { price: 85.00, carton: 12 },
    "Crunchex – Simply Salted 10Rs - 10 pcs": { price: 85.00, carton: 12 },
     "Salted Chips 40Rs - 24 pcs": { price: 34.00, carton: 24 },
    "Tomato Chips 40Rs - 24 pcs": { price: 85.00, carton: 24 },
    "Cream & Onion Chips 40Rs - 24 pcs": { price: 85.00, carton: 24 },
    "Crunchex – Chilli Tadka 40Rs - 24 pcs": { price: 85.00, carton: 24 },
    "Crunchex – Simply Salted 40Rs - 24 pcs": { price: 85.00, carton: 24 },
    "Farali Chevdo - 16 pcs"    : { price: 68.00, carton: 15 },
    "Punjabi Tadka - 16 pcs"    : { price: 68.00, carton: 15 },
    "Tikha Mitha - 16 pcs"  : { price: 68.00, carton: 15 },
    "Masala Shenga - 16 pcs"    : { price: 68.00, carton: 18 },
    "Limbu Shenga - 16 pcs" : { price: 68.00, carton: 18 },
    "Aloo Shev - 16 pcs"    : { price: 68.00, carton: 15 },
    "Classic Shev - 16 pcs" : { price: 68.00, carton: 15 },
    "Moong Daal  - 12 pcs"  : { price: 72.00, carton: 16 },
    "Amaze Nacho - 12 pcs"  : { price: 51.00, carton: 16 },
    "Besan papdi - 12 pcs"  : { price: 51.00, carton: 16 },
    
    "Masala Shev Murmura - 12 pcs"  : { price: 51.00, carton: 20 },
    "Shev Murmura (Salted) - 12 pcs"    : { price: 51.00, carton: 20 },
    "Bhel - 12 pcs" : { price: 51.00, carton: 20 },
    "Wheels - 10 pcs"   : { price: 43.00, carton: 12 },
    "Masala Ponga - 10 pcs" : { price: 43.00, carton: 12 },
    "Plain Ponga - 10 pcs"  : { price: 43.00, carton: 12 },
    "Chakodi - 12 pcs"  : { price: 43.00, carton: 12 },
    "Noodle Sticks - 12 pcs"    : { price: 51.00, carton: 12 },
    "Funney - 12 pcs"   : { price: 51.00, carton: 12 },
    "Chataka Pataka(Tomato) - 12 pcs"   : { price: 51.00, carton: 20 },
    "Chataka Pataka(Masala) - 12 pcs"   : { price: 51.00, carton: 20 },
    "Chataka Pataka(Black) - 12 pcs"    : { price: 51.00, carton: 20 },
    "Chataka Pataka(Lasunia) - 12 pcs"  : { price: 51.00, carton: 20 },
    "Tikha Mitha 230gm -20" : { price: 765.00, carton: 20 },
    "Tikha Mitha 500gm -10" : { price: 765.00, carton: 10 },
        
    "Gippy Noodles(Masala) - 10 pcs"    : { price: 85.00, carton: 10 },
    "Gippy Noodles(Hot Red) - 10 pcs"   : { price: 85.00, carton: 10 },
    "Gippy Noodles(Shejwan) - 10 pcs"   : { price: 127.50, carton: 10 },
    
    "Dynamite Choclate - 1 pcs" : { price: 100.00, carton: 12 },
    "Imli Choclate - 1 pcs" : { price: 170.00, carton: 16 },
    "Lollypop - 1 pcs"  : { price: 200.00, carton: 12 },
    "Jelly Toys - 1 pcs"    : { price: 200.00, carton: 12 },
    "Tomato Chips - 12 pcs" : { price: 54.00, carton: 16 },
    
     "Soan Papdi(Sundar) - 1 pcs"   : { price: 200.00, carton: 6 },
     "Cake - 12 pcs"    : { price: 50.00, carton: 24 }
};

let products = JSON.parse(localStorage.getItem("products")) || defaultProducts;

// ==========================
// Close Dropdowns on Outside Click
// ==========================
document.addEventListener("click", function (e) {
    document.querySelectorAll(".product-select").forEach(select => {
        // If the user clicks anywhere else on the screen, shrink the box
        if (e.target !== select) {
            select.size = 1;
        }
    });
});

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

    // Swapped onfocus for onmousedown to prevent the double-menu bug
    row.innerHTML = `
        <div class="select-container">
            <select class="product-select" 
                onmousedown="if(this.size <= 1) { this.size = 6; }" 
                onchange="this.size = 1; this.blur(); updateRow(this)">
                ${options}
            </select>
        </div>
        <select class="type-select" onchange="updateRow(this)">
            <option value="patti">patti</option>
            <option value="Carton">Carton</option>
        </select>
        <input class="qty-input" type="number" value="1" min="1" onchange="updateRow(this)" onkeyup="updateRow(this)">
        <input class="price-input" type="text" readonly>
        <input class="total-input" type="text" readonly>
        <button onclick="removeRow(this)">X</button>
    `;

    container.appendChild(row);

    updateRow(row.querySelector(".product-select"));
}

// ==========================
// Update Row Calculation
// ==========================
function updateRow(el) {
    let row = el.closest(".itemRow");

    let product = row.querySelector(".product-select").value;
    let type = row.querySelector(".type-select").value;
    let qty = parseInt(row.querySelector(".qty-input").value) || 0;

    if (products[product]) {
        let price = products[product].price;
        let patti = (type === "Carton") ? qty * products[product].carton : qty;

        let total = patti * price;

        row.querySelector(".price-input").value = price.toFixed(2);
        row.querySelector(".total-input").value = total.toFixed(2);
    }

    calculateGrand();
}

// ==========================
// Calculate Grand Total
// ==========================
function calculateGrand() {
    let total = 0;

    document.querySelectorAll(".itemRow").forEach(r => {
        total += parseFloat(r.querySelector(".total-input").value) || 0;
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
        let product = r.querySelector(".product-select").value;
        let qty = r.querySelector(".qty-input").value;
        let type = r.querySelector(".type-select").value;
        let rowTotal = r.querySelector(".total-input").value;
        
        text += (i + 1) + ". " + product + " - " + qty + " " + type + " = ₹" + rowTotal + "\n";
    });

    text += "\nGrand Total: ₹" + total.toFixed(2);

    document.getElementById("previewContent").innerText = text;
    document.getElementById("previewModal").style.display = "block";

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
    let distributorNumber = "917758876866";  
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

    document.querySelectorAll(".product-select").forEach(select => {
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
