const WHATSAPP_NUMBER = "6281234567890";

let currentProduct = { name: "", price: 0 };

function formatDollar(angka) {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
    }).format(angka);
}

function openOrderModal(btn) {
    currentProduct.name = btn.getAttribute("data-name");
    currentProduct.price = parseFloat(btn.getAttribute("data-price"));

    document.getElementById("productName").innerText = currentProduct.name;
    document.getElementById("productPrice").innerText = "US" + formatDollar(currentProduct.price);

    document.getElementById("inputQty").value = 1;
    document.getElementById("inputCity").value = "";
    document.getElementById("inputNote").value = "";

    updatePreview();
    document.getElementById("waModal").style.display = "flex";
}

function closeOrderModal() {
    document.getElementById("waModal").style.display = "none";
}

function closeOnOverlay(event) {
    if (event.target.id === "waModal") {
        closeOrderModal();
    }
}

function updatePreview() {
    const qty = Math.max(1, parseInt(document.getElementById("inputQty").value) || 1);
    const city = document.getElementById("inputCity").value.trim();
    const note = document.getElementById("inputNote").value.trim();
    const totalPrice = currentProduct.price * qty;

    let message = `Hello bISHOP, i want to order:\n`;
    message += `• Product: *${currentProduct.name}*\n`;
    message += `• Count: ${qty} set\n`;
    message += `• Total Estimation: *${"US"+formatDollar(totalPrice)}*\n`;

    if (city) message += `• Adress: ${city}\n`;
    if (note) message += `• Note: ${note}\n`;

    message += `\nCould you please provide information regarding stock availability and shipping costs? Thank you!`;

    document.getElementById("messagePreview").innerText = message;
}

function sendToWhatsApp() {
    const text = document.getElementById("messagePreview").innerText;
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(waUrl, "_blank");
}
