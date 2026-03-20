let rowCount = 0;

function loadCart() {
    let cart = JSON.parse(localStorage.getItem("billingCart")) || [];
    let table = document.getElementById("billingTable");

    table.innerHTML = "";
    rowCount = 0;

    cart.forEach((product, index) => {
        rowCount++;
        let row = `
<tr>
<td>${rowCount}</td>
<td><input class="form-control item" value="${product.name}"></td>
<td><input type="number" class="form-control qty" value="${product.qty}" onchange="calculateTotal()"></td>
<td>
<select class="form-control unit">
<option>Kg</option>
<option>Box</option>
<option>Packet</option>
<option>Piece</option>
</select>
</td>
<td><input type="number" class="form-control price" value="${product.price}" onchange="calculateTotal()"></td>
<td><input type="number" class="form-control discount" value="0" onchange="calculateTotal()"></td>
<td>
<select class="form-control tax" onchange="calculateTotal()">
<option value="0">NONE</option>
<option value="3%">GST@3%</option>
<option value="5%">GST@5%</option>
</select>
</td>
<td><input class="form-control amount" readonly></td>
<td><button class="btn btn-danger btn-sm" onclick="removeItem(${index})">Remove</button></td>
</tr>
`;
        table.innerHTML += row;
    });

    calculateTotal();
}

function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem("billingCart")) || [];
    cart.splice(index, 1);
    localStorage.setItem("billingCart", JSON.stringify(cart));
    loadCart();
}

function calculateTotal() {
    let qty = document.querySelectorAll(".qty");
    let price = document.querySelectorAll(".price");
    let discount = document.querySelectorAll(".discount");
    let tax = document.querySelectorAll(".tax");
    let amount = document.querySelectorAll(".amount");
    let total = 0;

    for (let i = 0; i < qty.length; i++) {
        let q = parseFloat(qty[i].value) || 0;
        let p = parseFloat(price[i].value) || 0;
        let d = parseFloat(discount[i].value) || 0;
        let t = parseFloat(tax[i].value) || 0;
        let subtotal = q * p;
        subtotal -= d;
        let taxAmount = subtotal * t;
        let final = subtotal + taxAmount;

        amount[i].value = final.toFixed(2);
        total += final;
    }

    document.getElementById("totalAmount").innerText = total.toFixed(2);
}

function generateInvoice() {
    const { jsPDF } = window.jspdf;
    let doc = new jsPDF();

    let items = document.querySelectorAll(".item");
    let qty = document.querySelectorAll(".qty");
    let price = document.querySelectorAll(".price");
    let amount = document.querySelectorAll(".amount");
    let unit = document.querySelectorAll(".unit");
    let tax = document.querySelectorAll(".tax");
    let discount = document.querySelectorAll(".discount");

    const billingName = document.querySelector("input[placeholder='Billing Name']").value;
    const phone = document.querySelector("input[placeholder='Phone']").value;
    const invoiceNumber = Math.floor(Math.random() * 9000) + 1000; // 4 random digit number

    // Get current date and time for invoice date
    const currentDate = new Date();
    const invoiceDate = currentDate.toLocaleString(); // Get date and time in the local format

    let tableData = [];
    let totalAmount = 0;

    for (let i = 0; i < items.length; i++) {
        let item = items[i].value;
        let q = qty[i].value;
        let p = price[i].value;
        let a = amount[i].value;
        let u = unit[i].value;
        let t = tax[i].value;
        let d = discount[i].value;

        tableData.push([i + 1, item, q, u, p, d, t, a]);
        totalAmount += parseFloat(a) || 0;
    }

    let logo = new Image();
    logo.src = "images/logo.png";

    logo.onload = function () {
        doc.addImage(logo, "PNG", 20, 10, 25, 25);

        // INVOICE DETAILS
        doc.setFontSize(18);
        doc.text("Agriculture Invoice", 90, 20);

        doc.setFontSize(10);
        doc.text(`Billing Name: ${billingName}`, 20, 45);
        doc.text(`Phone: ${phone}`, 20, 52);
        doc.text(`Invoice Number: ${invoiceNumber}`, 130, 45);
        doc.text(`Invoice Date: ${invoiceDate}`, 130, 52);

        // TABLE
        doc.autoTable({
            startY: 60,
            head: [["#", "Item Name", "Quantity", "Unit", "Price", "Discount", "Tax", "Amount"]],
            body: tableData,
            theme: "grid"
        });

        let finalY = doc.lastAutoTable.finalY + 10;
        doc.text("Total : " + totalAmount.toFixed(2), 140, finalY);
        doc.text("Terms & Conditions:", 20, finalY + 15);
        doc.text("Thanks for doing business with us!", 20, finalY + 22);
        doc.text("Authorized Signatory", 140, finalY + 35);

        // DOWNLOAD PDF
        doc.save("invoice.pdf");
    };
}

window.onload = loadCart;