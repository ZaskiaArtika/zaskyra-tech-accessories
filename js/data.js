
// ===================================
// DATA PRODUK ZASKYRA
// ===================================

const products = [
    {
        id: 1,
        name: "Fast Charging Adapter 20W",
        category: "Charger",
        price: 120000,
        stock: 55,
        image: "images/charger.jpg",
        description: "Adapter charger 20W dengan pengisian daya cepat."
    },

    {
        id: 2,
        name: "Wireless Earbuds Pro",
        category: "Headset",
        price: 205000,
        stock: 23,
        image: "images/headset.jpg",
        description: "Earbuds wireless dengan suara jernih dan desain modern."
    },

    {
        id: 3,
        name: "Soft Case Premium",
        category: "Casing",
        price: 35000,
        stock: 150,
        image: "images/casing.jpg",
        description: "Casing smartphone berbahan lembut dan nyaman digenggam."
    },

    {
        id: 4,
        name: "Type-C Fast Charging Cable",
        category: "Kabel Data",
        price: 65000,
        stock: 80,
        image: "images/kabel-data.jpg",
        description: "Kabel data Type-C untuk pengisian daya dan transfer data."
    },

    {
        id: 5,
        name: "Powerbank Slim 10000mAh",
        category: "Powerbank",
        price: 227000,
        stock: 18,
        image: "images/powerbank.jpg",
        description: "Powerbank berkapasitas 10000mAh dengan desain minimalis."
    },

    {
        id: 6,
        name: "Tempered Glass Premium",
        category: "Tempered Glass",
        price: 45000,
        stock: 107,
        image: "images/tempered-glass.jpg",
        description: "Pelindung layar smartphone dengan lapisan anti gores."
    },

    {
        id: 7,
        name: "Headset Stereo Wired",
        category: "Headset",
        price: 95000,
        stock: 24,
        image: "images/headset-wired.jpg",
        description: "Headset kabel dengan kualitas suara yang nyaman."
    },

    {
        id: 8,
        name: "Charger Wireless 15W",
        category: "Charger",
        price: 175000,
        stock: 18,
        image: "images/wireless-charger.jpg",
        description: "Charger wireless dengan desain praktis dan modern."
    },

    {
        id: 9,
        name: "Clear Case Anti Shock",
        category: "Casing",
        price: 75000,
        stock: 127,
        image: "images/clear-case.jpg",
        description: "Casing transparan dengan perlindungan anti benturan."
    },

    {
        id: 10,
        name: "Kabel Data Lightning",
        category: "Kabel Data",
        price: 60000,
        stock: 80,
        image: "images/kabel-lightning.jpg",
        description: "Kabel data Lightning untuk perangkat yang kompatibel."
    },

    {
        id: 11,
        name: "Powerbank Mini 5000mAh",
        category: "Powerbank",
        price: 185000,
        stock: 21,
        image: "images/powerbank-mini.jpg",
        description: "Powerbank mini yang mudah dibawa ke mana saja."
    },

    {
        id: 12,
        name: "Privacy Tempered Glass",
        category: "Tempered Glass",
        price: 55000,
        stock: 100,
        image: "images/privacy-glass.jpg",
        description: "Pelindung layar dengan fitur privasi dari samping."
    }
];


// ===================================
// FORMAT HARGA RUPIAH
// ===================================

function formatRupiah(price) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0
    }).format(price);
}


// ===================================
// MENGAMBIL DATA PRODUK BERDASARKAN ID
// ===================================

function getProductById(id) {
    return products.find(product => product.id === Number(id));
}


// ===================================
// MENGAMBIL DATA PRODUK BERDASARKAN KATEGORI
// ===================================

function getProductsByCategory(category) {

    if (category === "Semua") {
        return products;
    }

    return products.filter(product => product.category === category);
}
