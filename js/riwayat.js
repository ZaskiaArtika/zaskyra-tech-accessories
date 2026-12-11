
const historyList = document.getElementById("history-list");
const emptyHistory = document.getElementById("empty-history");

// Mengambil riwayat pesanan dari LocalStorage
function getOrderHistory() {
    return JSON.parse(localStorage.getItem("zaskyraOrders")) || [];
}

// Format harga Rupiah
function formatHistoryPrice(price) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0
    }).format(price);
}

// Menampilkan riwayat pesanan
function displayHistory() {
    const orders = getOrderHistory();

    historyList.innerHTML = "";

    if (orders.length === 0) {
        emptyHistory.style.display = "block";
        return;
    }

    emptyHistory.style.display = "none";

    // Menampilkan pesanan terbaru terlebih dahulu
    orders.slice().reverse().forEach(order => {

        const orderCard = document.createElement("div");
        orderCard.className = "history-card";

        const productDetails = order.products.map(product => `
            <div class="history-product">
                <span>${product.name} (${product.quantity}x)</span>
                <strong>${formatHistoryPrice(product.subtotal)}</strong>
            </div>
        `).join("");

        orderCard.innerHTML = `
            <div class="history-card-header">
                <div>
                    <span class="history-label">Nomor Pesanan</span>
                    <h3>${order.orderId}</h3>
                </div>

                <span class="history-status">
                    ${order.status}
                </span>
            </div>

            <div class="history-date">
                Tanggal: ${order.date}
            </div>

            <div class="history-products">
                ${productDetails}
            </div>

            <div class="history-payment">
                <span>Metode Pembayaran</span>
                <strong>${order.paymentMethod}</strong>
            </div>

            <div class="history-total">
                <span>Total Pembayaran</span>
                <strong>${formatHistoryPrice(order.total)}</strong>
            </div>

            <button class="history-detail-btn">
                Lihat Detail Pesanan
            </button>

            <div class="history-customer" style="display:none;">
                <p><strong>Nama:</strong> ${order.customer.name}</p>
                <p><strong>Nomor HP:</strong> ${order.customer.phone}</p>
                <p><strong>Email:</strong> ${order.customer.email}</p>
                <p><strong>Alamat:</strong> ${order.customer.address}</p>
            </div>
        `;

        const detailButton = orderCard.querySelector(".history-detail-btn");
        const customerDetail = orderCard.querySelector(".history-customer");

        detailButton.addEventListener("click", function() {
            const isHidden = customerDetail.style.display === "none";

            customerDetail.style.display = isHidden ? "block" : "none";

            detailButton.textContent = isHidden
                ? "Tutup Detail"
                : "Lihat Detail Pesanan";
        });

        historyList.appendChild(orderCard);
    });
}

// Menjalankan fungsi ketika halaman dibuka
displayHistory();
