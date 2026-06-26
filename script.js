// ================================
// COFFEE SHOP BILLING SYSTEM
// ================================

// Item Prices
const prices = {
    "Espresso": 100,
    "Cappuccino": 120,
    "Latte": 130,
    "Americano": 110,
    "Mocha": 140,
    "Cold Coffee": 150,
    "Tea": 50,
    "Sandwich": 90,
    "Burger": 150,
    "French Fries": 80,
    "Pizza": 250,
    "Cake": 120,
    "Cookies": 60
};

let grandTotal = 0;

// --------------------
// Bill Number
// --------------------
let billNo = localStorage.getItem("billNo");

if (billNo == null) {
    billNo = 1001;
} else {
    billNo = parseInt(billNo);
}

document.getElementById("billNo").value = billNo;

// --------------------
// Date & Time
// --------------------
function updateDateTime() {
    const now = new Date();

    document.getElementById("dateTime").value =
        now.toLocaleDateString() + " " +
        now.toLocaleTimeString();
}

updateDateTime();
setInterval(updateDateTime, 1000);

// --------------------
// Add Item
// --------------------
function addItem() {

    let item = document.getElementById("item").value;
    let qty = parseInt(document.getElementById("qty").value);

    if (item == "") {
        alert("Please Select Item");
        return;
    }

    if (isNaN(qty) || qty <= 0) {
        alert("Enter Quantity");
        return;
    }

    let price = prices[item];
    let total = price * qty;

    grandTotal += total;

    let tbody = document.querySelector("#orderTable tbody");

    let row = tbody.insertRow();

    row.insertCell(0).innerHTML = item;
    row.insertCell(1).innerHTML = price;
    row.insertCell(2).innerHTML = qty;
    row.insertCell(3).innerHTML = total;

    document.getElementById("grandTotal").innerHTML =
        "Grand Total : ₹" + grandTotal;

    document.getElementById("item").selectedIndex = 0;
    document.getElementById("qty").value = "";
}

// --------------------
// Remove Last Item
// --------------------
function removeItem() {

    let tbody = document.querySelector("#orderTable tbody");

    if (tbody.rows.length == 0) {
        alert("No Item Found");
        return;
    }

    let lastRow = tbody.rows[tbody.rows.length - 1];

    grandTotal -= parseInt(lastRow.cells[3].innerHTML);

    tbody.deleteRow(tbody.rows.length - 1);

    document.getElementById("grandTotal").innerHTML =
        "Grand Total : ₹" + grandTotal;
}

// --------------------
// Clear Order
// --------------------
function clearOrder() {

    document.querySelector("#orderTable tbody").innerHTML = "";

    grandTotal = 0;

    document.getElementById("grandTotal").innerHTML =
        "Grand Total : ₹0";

    document.getElementById("receipt").innerHTML = "";
}

// --------------------
// Generate Bill
// --------------------
function generateBill() {

    let tbody = document.querySelector("#orderTable tbody");

    if (tbody.rows.length == 0) {
        alert("Please Add Items");
        return;
    }

    let bill = "";

    bill += "------------------------------------------\n";
    bill += "          ☕ COFFEE SHOP\n";
    bill += "------------------------------------------\n";
    bill += "Bill No : " + billNo + "\n";
    bill += "Date : " +
        document.getElementById("dateTime").value + "\n\n";

    bill += "Item\tQty\tPrice\tTotal\n";
    bill += "------------------------------------------\n";

    for (let i = 0; i < tbody.rows.length; i++) {

        let r = tbody.rows[i];

        bill +=
            r.cells[0].innerHTML + "\t" +
            r.cells[2].innerHTML + "\t" +
            r.cells[1].innerHTML + "\t" +
            r.cells[3].innerHTML + "\n";
    }

    bill += "------------------------------------------\n";
    bill += "Grand Total : ₹" + grandTotal + "\n";
    bill += "------------------------------------------\n";
    bill += "Thank You! Visit Again ☕";

    document.getElementById("receipt").innerHTML =
        "<pre>" + bill + "</pre>";
}

// --------------------
// New Customer
// --------------------
function newCustomer() {

    clearOrder();

    billNo++;

    localStorage.setItem("billNo", billNo);

    document.getElementById("billNo").value = billNo;

    updateDateTime();
}