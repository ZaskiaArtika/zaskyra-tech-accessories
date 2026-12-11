
// Mengambil elemen HTML
const orderForm = document.getElementById("order-form");
const orderProductList = document.getElementById("order-product-list");
const orderTotalItems = document.getElementById("order-total-items");
const orderTotalPrice = document.getElementById("order-total-price");

// Mengambil data keranjang
function getOrderCart() {
    return JSON.parse(localStorage.getItem("zaskyraCart")) || [];
}

// Menampilkan ringkasan pesanan
function displayOrderSummary() {
    const cart = getOrderCart();

    orderProductList.innerHTML = "";

    let total = 0;
    let quantityTotal = 0;

    cart.forEach(item => {
        const product = getProductById(item.id);

        if (!product) return;

        const subtotal = product.price * item.quantity;

        total += subtotal;
        quantityTotal += item.quantity;

        const productItem = document.createElement("div");
        productItem.className = "order-product";

        productItem.innerHTML = `
            <div>
                <h4>${product.name}</h4>
                <p>${item.quantity} x ${formatRupiah(product.price)}</p>
            </div>

            <strong>${formatRupiah(subtotal)}</strong>
        `;

        orderProductList.appendChild(productItem);
    });

    orderTotalItems.textContent = quantityTotal;
    orderTotalPrice.textContent = formatRupiah(total);

    if (cart.length === 0) {
        orderProductList.innerHTML = `
            <p>Belum ada produk yang dipesan.</p>
            <a href="produk.html">Lihat Produk</a>
        `;

        orderForm.querySelector("button[type='submit']").disabled = true;
    } else {
        orderForm.querySelector("button[type='submit']").disabled = false;
    }
}

// Menyimpan pesanan
orderForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const cart = getOrderCart();

    // Memeriksa keranjang
    if (cart.length === 0) {
        showPopup(
            "Keranjang masih kosong. Silakan pilih produk terlebih dahulu.",
            "warning",
            "Keranjang Kosong",
            "Lihat Produk",
            function() {
                window.location.href = "produk.html";
            }
        );
        return;
    }

    // Mengambil data pembeli
    const customerName = document.getElementById("customer-name").value.trim();
    const customerPhone = document.getElementById("customer-phone").value.trim();
    const customerEmail = document.getElementById("customer-email").value.trim();
    const customerAddress = document.getElementById("customer-address").value.trim();
    const paymentMethod = document.getElementById("payment-method").value;

    // Validasi data pembeli
    if (!customerName || !customerPhone || !customerEmail || !customerAddress || !paymentMethod) {
        showPopup(
            "Mohon lengkapi semua data pesanan sebelum melanjutkan.",
            "warning",
            "Data Belum Lengkap"
        );
        return;
    }

    // Memeriksa stok produk
    for (const item of cart) {
        const product = getProductById(item.id);

        if (!product || item.quantity > product.stock) {
            showPopup(
                "Stok produk tidak mencukupi. Silakan periksa kembali keranjang kamu.",
                "error",
                "Stok Tidak Mencukupi"
            );
            return;
        }
    }

    // Menghitung total pembayaran
    let total = 0;

    const orderDetails = cart.map(item => {
        const product = getProductById(item.id);

        total += product.price * item.quantity;

        return {
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: item.quantity,
            subtotal: product.price * item.quantity
        };
    });

    // Membuat objek pesanan
    const order = {
        orderId: "ZKY" + Date.now(),
        customer: {
            name: customerName,
            phone: customerPhone,
            email: customerEmail,
            address: customerAddress
        },
        paymentMethod: paymentMethod,
        products: orderDetails,
        total: total,
        date: new Date().toLocaleString("id-ID"),
        status: "Menunggu Konfirmasi"
    };

    // Mengambil riwayat pesanan
    let orderHistory = JSON.parse(localStorage.getItem("zaskyraOrders")) || [];

    // Menambahkan pesanan baru
    orderHistory.push(order);

    // Menyimpan pesanan ke LocalStorage
    localStorage.setItem("zaskyraOrders", JSON.stringify(orderHistory));

    // Mengosongkan keranjang
    localStorage.removeItem("zaskyraCart");

    // Mengosongkan formulir
    orderForm.reset();

    // Menampilkan ringkasan keranjang kosong
    displayOrderSummary();

    // Menampilkan popup pesanan berhasil
    showPopup(
        "Pesanan kamu berhasil dibuat dan disimpan. Terima kasih sudah berbelanja di Zaskyra!",
        "success",
        "Pesanan Berhasil!",
        "Kembali ke Beranda",
        function() {
            window.location.href = "index.html";
        }
    );
});

// Menampilkan ringkasan ketika halaman dibuka
displayOrderSummary();
