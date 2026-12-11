
// Mengambil elemen tempat produk akan ditampilkan
const productList = document.getElementById("product-list");
const productCount = document.getElementById("product-count");
const emptyProduct = document.getElementById("empty-product");

// Mengambil data kategori dari URL
const urlParams = new URLSearchParams(window.location.search);
const selectedCategory = urlParams.get("kategori");

// Menampilkan produk
function displayProducts(productData) {
    productList.innerHTML = "";

    productCount.textContent = `${productData.length} produk ditemukan`;

    if (productData.length === 0) {
        emptyProduct.style.display = "block";
        return;
    }

    emptyProduct.style.display = "none";

    productData.forEach(product => {
        const productCard = document.createElement("article");
        productCard.className = "product-card";

        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}"
                 onerror="this.src='https://placehold.co/400x300?text=Produk'">

            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <h4>${formatRupiah(product.price)}</h4>
                <p>Stok: ${product.stock}</p>

                <button class="add-cart-btn"
                        data-id="${product.id}"
                        ${product.stock <= 0 ? "disabled" : ""}>
                    ${product.stock <= 0 ? "Stok Habis" : "Tambah ke Keranjang"}
                </button>
            </div>
        `;

        productList.appendChild(productCard);
    });
}

// Mengambil produk berdasarkan pencarian dan filter
function filterProducts() {
    const keyword = document.getElementById("search-product").value.toLowerCase();
    const category = document.getElementById("category-filter").value;
    const sort = document.getElementById("sort-product").value;

    let filteredProducts = products.filter(product => {
        const matchName = product.name.toLowerCase().includes(keyword);
        const matchCategory = category === "Semua" || product.category === category;

        return matchName && matchCategory;
    });

    // Mengurutkan produk
    if (sort === "termurah") {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sort === "termahal") {
        filteredProducts.sort((a, b) => b.price - a.price);
    } else if (sort === "nama") {
        filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
    }

    displayProducts(filteredProducts);
}

// Menambahkan produk ke keranjang
function addToCart(productId) {
    const product = getProductById(productId);

    if (!product) {
        showPopup(
            "Produk tidak ditemukan.",
            "error",
            "Terjadi Kesalahan"
        );
        return;
    }

    let cart = JSON.parse(localStorage.getItem("zaskyraCart")) || [];

    const existingProduct = cart.find(item => item.id === product.id);

    if (existingProduct) {
        if (existingProduct.quantity >= product.stock) {
            showPopup(
                "Jumlah produk sudah mencapai batas stok!",
                "warning",
                "Stok Terbatas"
            );
            return;
        }

        existingProduct.quantity++;
    } else {
        cart.push({
            id: product.id,
            quantity: 1
        });
    }

    localStorage.setItem("zaskyraCart", JSON.stringify(cart));

    showPopup(
        `${product.name} berhasil ditambahkan ke keranjang!`,
        "success",
        "Berhasil Ditambahkan"
    );
}

// Menjalankan fitur saat halaman dibuka
$(document).ready(function () {

    // Menampilkan kategori dari URL jika tersedia
    if (selectedCategory) {
        document.getElementById("category-filter").value = selectedCategory;
    }

    filterProducts();

    // Fitur pencarian menggunakan jQuery
    $("#search-product").on("input", function () {
        filterProducts();
    });

    // Filter kategori
    $("#category-filter").on("change", function () {
        filterProducts();
    });

    // Mengurutkan produk
    $("#sort-product").on("change", function () {
        filterProducts();
    });

    // Tombol kategori
    $(".filter-btn").on("click", function () {
        const category = $(this).data("category");

        $("#category-filter").val(category);
        filterProducts();

        $(".filter-btn").removeClass("active");
        $(this).addClass("active");
    });

    // Tombol tambah ke keranjang
    $("#product-list").on("click", ".add-cart-btn", function () {
        const productId = $(this).data("id");
        addToCart(productId);
    });

    // Tombol reset filter
    $("#reset-filter").on("click", function () {
        $("#search-product").val("");
        $("#category-filter").val("Semua");
        $("#sort-product").val("default");

        $(".filter-btn").removeClass("active");
        filterProducts();
    });
});
