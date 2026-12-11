
// Mengambil tempat untuk menampilkan produk unggulan
const featuredProducts = document.getElementById("featured-products");

// Memilih 4 produk unggulan
function getFeaturedProducts() {
    return products.slice(0, 4);
}

// Menampilkan produk unggulan ke halaman Beranda
function displayFeaturedProducts() {

    const featured = getFeaturedProducts();

    featuredProducts.innerHTML = "";

    featured.forEach(product => {

        const productCard = document.createElement("article");

        productCard.className = "product-card";

        productCard.innerHTML = `
            <img src="${product.image}"
                 alt="${product.name}"
                 onerror="this.src='https://placehold.co/400x300?text=Produk'">

            <div class="product-info">

                <span class="product-category">
                    ${product.category}
                </span>

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <h4>${formatRupiah(product.price)}</h4>

                <a href="produk.html" class="btn-primary">
                    Lihat Produk
                </a>

            </div>
        `;

        featuredProducts.appendChild(productCard);

    });

}

// Menjalankan fungsi ketika halaman dibuka
document.addEventListener("DOMContentLoaded", function() {

    displayFeaturedProducts();

});
