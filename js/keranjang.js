
// Mengambil elemen HTML
const cartList = document.getElementById("cart-list");
const emptyCart = document.getElementById("empty-cart");
const totalItems = document.getElementById("total-items");
const totalPrice = document.getElementById("total-price");
const grandTotal = document.getElementById("grand-total");
const checkoutBtn = document.getElementById("checkout-btn");

// Mengambil data keranjang dari LocalStorage
function getCart() {
    return JSON.parse(localStorage.getItem("zaskyraCart")) || [];
}

// Menyimpan data keranjang
function saveCart(cart) {
    localStorage.setItem("zaskyraCart", JSON.stringify(cart));
}

// Menampilkan isi keranjang
function displayCart() {
    const cart = getCart();

    cartList.innerHTML = "";

    let total = 0;
    let quantityTotal = 0;

    if (cart.length === 0) {
        emptyCart.style.display = "block";
        checkoutBtn.disabled = true;
    } else {
        emptyCart.style.display = "none";
        checkoutBtn.disabled = false;
    }

    cart.forEach(item => {
        const product = getProductById(item.id);

        if (!product) return;

        const subtotal = product.price * item.quantity;

        total += subtotal;
        quantityTotal += item.quantity;

        const cartItem = document.createElement("div");
        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <img src="${product.image}"
                 alt="${product.name}"
                 onerror="this.src='https://placehold.co/200x200?text=Produk'">

            <div class="cart-item-info">
                <h3>${product.name}</h3>
                <p>${formatRupiah(product.price)}</p>

                <div class="quantity-control">
                    <button class="quantity-btn minus-btn"
                            data-id="${product.id}">−</button>

                    <span>${item.quantity}</span>

                    <button class="quantity-btn plus-btn"
                            data-id="${product.id}">+</button>
                </div>
            </div>

            <div class="cart-item-right">
                <strong>${formatRupiah(subtotal)}</strong>

                <button class="remove-cart-btn"
                        data-id="${product.id}">
                    Hapus
                </button>
            </div>
        `;

        cartList.appendChild(cartItem);
    });

    // Memperbarui ringkasan belanja
    totalItems.textContent = quantityTotal;
    totalPrice.textContent = formatRupiah(total);
    grandTotal.textContent = formatRupiah(total);
}

// Menambah jumlah produk
function increaseQuantity(id) {
    let cart = getCart();

    const item = cart.find(product => product.id === id);
    const product = getProductById(id);

    if (!item || !product) return;

    if (item.quantity >= product.stock) {
        showPopup(
            "Jumlah produk sudah mencapai batas stok!",
            "warning",
            "Stok Terbatas"
        );
        return;
    }

    item.quantity++;

    saveCart(cart);
    displayCart();

    showPopup(
        `Jumlah ${product.name} berhasil ditambahkan.`,
        "success",
        "Jumlah Diperbarui"
    );
}

// Mengurangi jumlah produk
function decreaseQuantity(id) {
    let cart = getCart();

    const item = cart.find(product => product.id === id);
    const product = getProductById(id);

    if (!item || !product) return;

    item.quantity--;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);

        saveCart(cart);
        displayCart();

        showPopup(
            `${product.name} telah dihapus karena jumlahnya menjadi nol.`,
            "info",
            "Produk Dihapus"
        );

        return;
    }

    saveCart(cart);
    displayCart();

    showPopup(
        `Jumlah ${product.name} berhasil dikurangi.`,
        "success",
        "Jumlah Diperbarui"
    );
}

// Menghapus produk dari keranjang
function removeProduct(id) {
    let cart = getCart();

    const product = getProductById(id);

    if (!product) return;

    cart = cart.filter(item => item.id !== id);

    saveCart(cart);
    displayCart();

    showPopup(
        `${product.name} berhasil dihapus dari keranjang.`,
        "success",
        "Produk Dihapus"
    );
}

// Mengatur tombol-tombol keranjang
cartList.addEventListener("click", function(event) {
    const button = event.target;
    const id = Number(button.dataset.id);

    if (button.classList.contains("plus-btn")) {
        increaseQuantity(id);
    }

    if (button.classList.contains("minus-btn")) {
        decreaseQuantity(id);
    }

    if (button.classList.contains("remove-cart-btn")) {
        removeProduct(id);
    }
});

// Melanjutkan ke halaman pesanan
checkoutBtn.addEventListener("click", function() {
    const cart = getCart();

    if (cart.length === 0) {
        showPopup(
            "Keranjang kamu masih kosong. Silakan pilih produk terlebih dahulu.",
            "warning",
            "Keranjang Kosong"
        );
        return;
    }

    window.location.href = "pesanan.html";
});

// Menampilkan keranjang saat halaman dibuka
displayCart();
