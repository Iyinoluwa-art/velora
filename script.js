
/* =========================================================
   VELORA — PREMIUM LUXURY E-COMMERCE
   Main JavaScript application
   =========================================================

   FEATURES
   1. 60 products across six categories
   2. Product search and filtering
   3. NGN and USD price display
   4. Five persistent colour themes
   5. Shopping cart and quantity management
   6. Local storage persistence
   7. Demo customer accounts
   8. Product detail dialogs
   9. Contact and newsletter forms
   10. Checkout email preparation

   ========================================================= */


/* =========================================================
   1. CONFIGURATION
   ========================================================= */

const CONFIG = {
    currencyRate: 1550,
    defaultCurrency: "NGN",
    productsPerPage: 12,
    businessEmail: "velora@gmail.com",
    businessPhone: "08036612554"
};

const STORAGE = {
    theme: "velora_theme",
    customer: "velora_customer",
    guestCart: "velora_cart_guest",
    newsletter: "velora_newsletter"
};


/* =========================================================
   2. PRODUCT IMAGE LIBRARY
   Images are hosted by Unsplash.
   ========================================================= */

const imageLibrary = [
    "photo-1539109136881-3be0616acf4b",
    "photo-1529139574466-a303027c1d8b",
    "photo-1483985988355-763728e1935b",
    "photo-1490481651871-ab68de25d43d",
    "photo-1591047139829-d91fecb6caea",
    "photo-1543076447-215ad9ba6923",
    "photo-1551232864-3f0890e580d9",
    "photo-1551488831-00ddcb6c6bd3",
    "photo-1566206091558-7f218b696731",
    "photo-1525507119028-ed4c629a60a3",
    "photo-1584917865442-de89df76afd3",
    "photo-1590874103328-eac38a683ce7",
    "photo-1548036328-c9fa89d128fa",
    "photo-1584917865442-de89df76afd3",
    "photo-1566150905458-1bf1fc113f0d",
    "photo-1591561954557-26941169b49e",
    "photo-1600185365483-26d7a4cc7519",
    "photo-1542291026-7eec264c27ff",
    "photo-1543163521-1bf539c55dd2",
    "photo-1519741497674-611481863552",
    "photo-1523275335684-37898b6baf30",
    "photo-1524805444758-089113d48a6d",
    "photo-1434056886845-dac89ffe9b56",
    "photo-1508685096489-7aacd43bd3b1",
    "photo-1611652022419-a9419f74343d",
    "photo-1611591437281-460bfbe1220a",
    "photo-1535632066927-ab7c9ab60908",
    "photo-1605100804763-247f67b3557e",
    "photo-1596462502278-27bfdc403348",
    "photo-1522335789203-aabd1fc54bc9",
    "photo-1608248543803-ba4f8c70ae0b",
    "photo-1598440947619-2c35fc9aa908"
];

function getImage(index) {
    const image = imageLibrary[index % imageLibrary.length];

    return `https://images.unsplash.com/${image}?auto=format&fit=crop&w=700&q=80`;
}


/* =========================================================
   3. PRODUCT DATABASE — 60 PRODUCTS
   ========================================================= */

const productData = [

    // CLOTHING — 10 PRODUCTS

    ["Signature Tailored Blazer","Clothing",125000,"A refined tailored blazer for sophisticated everyday dressing.",0],
    ["Classic Evening Dress","Clothing",145000,"An elegant evening silhouette for special occasions.",1],
    ["Premium Silk Blouse","Clothing",78000,"A versatile blouse with a refined finish.",2],
    ["Modern Wide-Leg Trousers","Clothing",85000,"Contemporary trousers designed for effortless elegance.",3],
    ["Luxury Knitwear Sweater","Clothing",95000,"A timeless knitwear essential.",4],
    ["Structured Two-Piece Set","Clothing",160000,"A coordinated look with modern tailoring.",5],
    ["Minimalist Summer Dress","Clothing",110000,"An understated warm-weather wardrobe essential.",6],
    ["Classic Denim Jacket","Clothing",99000,"A versatile layer with timeless appeal.",7],
    ["Elegant Satin Skirt","Clothing",72000,"A polished piece for day-to-evening styling.",8],
    ["Premium Casual Shirt","Clothing",65000,"A clean-cut shirt for a relaxed luxury look.",9],

    // HANDBAGS — 10 PRODUCTS

    ["The Heritage Tote","Handbags",185000,"A spacious everyday handbag with a timeless silhouette.",10],
    ["Signature Shoulder Bag","Handbags",210000,"An elegant shoulder bag for everyday occasions.",11],
    ["Classic Leather Crossbody","Handbags",155000,"A versatile crossbody silhouette.",12],
    ["Evening Clutch Bag","Handbags",98000,"A refined companion for evening occasions.",13],
    ["Structured Mini Bag","Handbags",135000,"A compact structured design.",14],
    ["Everyday Luxury Satchel","Handbags",175000,"An elegant and practical everyday bag.",15],
    ["Quilted Chain Bag","Handbags",225000,"A sophisticated quilted design with chain detailing.",10],
    ["Modern Bucket Bag","Handbags",145000,"A contemporary bucket silhouette.",11],
    ["Executive Work Tote","Handbags",195000,"A polished carryall for professional settings.",12],
    ["Weekend Travel Bag","Handbags",240000,"A spacious travel companion.",13],

    // SHOES — 10 PRODUCTS

    ["Classic Leather Loafers","Shoes",115000,"A polished footwear essential.",16],
    ["Signature White Sneakers","Shoes",95000,"Clean everyday sneakers with a modern profile.",17],
    ["Elegant Evening Heels","Shoes",130000,"Refined heels for special occasions.",18],
    ["Minimalist Leather Sandals","Shoes",75000,"Simple and versatile warm-weather footwear.",19],
    ["Premium Ankle Boots","Shoes",155000,"A timeless boot with contemporary styling.",16],
    ["Statement Platform Heels","Shoes",145000,"A statement silhouette for elevated outfits.",17],
    ["Everyday Ballet Flats","Shoes",68000,"Comfortable and elegant everyday flats.",18],
    ["Luxury Running Sneakers","Shoes",125000,"Sport-inspired footwear for active days.",19],
    ["Classic Oxford Shoes","Shoes",120000,"A timeless formal footwear choice.",16],
    ["Modern Slingback Pumps","Shoes",118000,"A sophisticated slingback silhouette.",17],

    // WATCHES — 10 PRODUCTS

    ["Heritage Gold Watch","Watches",285000,"A classic gold-tone watch design.",20],
    ["Minimal Silver Watch","Watches",245000,"A clean and understated timepiece.",21],
    ["Classic Leather Watch","Watches",195000,"A timeless watch with a leather-style strap.",22],
    ["Modern Chronograph Watch","Watches",325000,"A contemporary chronograph-inspired design.",23],
    ["Elegant Rose Gold Watch","Watches",275000,"A refined rose-gold-inspired timepiece.",20],
    ["Midnight Dial Watch","Watches",260000,"A bold watch with a dark dial.",21],
    ["Everyday Classic Watch","Watches",180000,"A versatile everyday accessory.",22],
    ["Luxury Mesh Watch","Watches",235000,"A sleek mesh-style watch design.",23],
    ["Statement Gold Timepiece","Watches",350000,"An elegant statement accessory.",20],
    ["Contemporary Square Watch","Watches",220000,"A modern square-case inspired design.",21],

    // ACCESSORIES — 10 PRODUCTS

    ["Signature Gold Earrings","Accessories",42000,"Elegant earrings for everyday styling.",24],
    ["Classic Pendant Necklace","Accessories",55000,"A refined necklace for layered looks.",25],
    ["Luxury Bracelet","Accessories",48000,"An elegant finishing touch.",26],
    ["Statement Sunglasses","Accessories",65000,"A sophisticated eyewear-inspired accessory.",27],
    ["Premium Leather Belt","Accessories",58000,"A versatile wardrobe accessory.",28],
    ["Silk Style Scarf","Accessories",35000,"A stylish accessory for multiple looks.",29],
    ["Elegant Jewellery Set","Accessories",85000,"A coordinated jewellery-inspired set.",30],
    ["Classic Card Holder","Accessories",39000,"A compact everyday essential.",31],
    ["Signature Hair Accessory","Accessories",28000,"An elegant finishing detail.",24],
    ["Minimalist Fashion Ring","Accessories",45000,"A refined jewellery-inspired design.",25],

    // BEAUTY — 10 PRODUCTS

    ["VELORA Radiance Serum","Beauty",42000,"A beauty collection-inspired skincare serum.",29],
    ["Hydrating Face Cream","Beauty",35000,"A moisturising skincare essential.",30],
    ["Luxury Fragrance Collection","Beauty",78000,"A fragrance-inspired luxury collection.",31],
    ["Silk Touch Body Lotion","Beauty",28000,"A daily body-care essential.",29],
    ["Velvet Finish Lip Colour","Beauty",18000,"A makeup-inspired beauty essential.",30],
    ["Gentle Cleansing Wash","Beauty",22000,"A gentle cleansing product concept.",31],
    ["Glow Essentials Set","Beauty",65000,"A coordinated beauty-inspired collection.",29],
    ["Premium Hand Cream","Beauty",16000,"A handbag-friendly hand-care essential.",30],
    ["Daily Beauty Ritual Kit","Beauty",55000,"A curated daily beauty collection.",31],
    ["Signature Body Mist","Beauty",32000,"A refreshing fragrance-inspired body mist.",29]
];

const products = productData.map((item, index) => ({
    id: index + 1,
    name: item[0],
    category: item[1],
    price: item[2],
    description: item[3],
    image: getImage(item[4]),
    sizes: item[1] === "Clothing" || item[1] === "Shoes"
        ? ["S", "M", "L", "XL"]
        : [],
    colors: ["Classic", "Black", "Neutral"]
}));


/* =========================================================
   4. APPLICATION STATE
   ========================================================= */

let currentTheme = localStorage.getItem(STORAGE.theme) || "ivory";

let currentCustomer = localStorage.getItem(STORAGE.customer) || "";

let cart = [];

let visibleProducts = CONFIG.productsPerPage;

let selectedProduct = null;

let activeCategory = "All";


/* =========================================================
   5. DOM HELPERS
   ========================================================= */

const $ = (selector) => document.querySelector(selector);

const $$ = (selector) => document.querySelectorAll(selector);

function money(amount) {
    const naira = new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 0
    }).format(amount);

    const dollars = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 2
    }).format(amount / CONFIG.currencyRate);

    return `${naira} <small>${dollars}</small>`;
}

function moneyInline(amount) {
    const naira = new Intl.NumberFormat("en-NG", {
        maximumFractionDigits: 0
    }).format(amount);

    const dollars = new Intl.NumberFormat("en-US", {
        maximumFractionDigits: 2
    }).format(amount / CONFIG.currencyRate);

    return `₦${naira} / $${dollars}`;
}

function showToast(message) {
    const toast = $("#toast");

    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(showToast.timer);

    showToast.timer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2600);
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}


/* =========================================================
   6. THEME MANAGEMENT
   ========================================================= */

function applyTheme(theme) {

    const validThemes = [
        "ivory",
        "midnight",
        "emerald",
        "rose",
        "ocean"
    ];

    if (!validThemes.includes(theme)) {
        theme = "ivory";
    }

    currentTheme = theme;

    document.body.dataset.theme = theme;

    localStorage.setItem(STORAGE.theme, theme);

    $$("[data-theme-choice]").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.themeChoice === theme
        );
    });
}

$$("[data-theme-choice]").forEach(button => {

    button.addEventListener("click", () => {
        applyTheme(button.dataset.themeChoice);

        showToast("Your VELORA colour theme has been updated.");
    });

});


/* =========================================================
   7. CART STORAGE
   ========================================================= */

function getCartStorageKey() {

    if (!currentCustomer) {
        return STORAGE.guestCart;
    }

    const emailKey = encodeURIComponent(
        currentCustomer.toLowerCase()
    );

    return `velora_cart_${emailKey}`;
}

function saveCart() {

    try {
        localStorage.setItem(
            getCartStorageKey(),
            JSON.stringify(cart)
        );
    } catch (error) {
        showToast("Unable to save your bag on this device.");
    }
}

function loadCart() {

    try {
        cart = JSON.parse(
            localStorage.getItem(getCartStorageKey()) || "[]"
        );

        if (!Array.isArray(cart)) {
            cart = [];
        }

    } catch (error) {
        cart = [];
    }

    cart = cart.filter(item => {
        const product = products.find(p => p.id === item.id);

        return product && Number.isInteger(item.quantity) && item.quantity > 0;
    });

    saveCart();

    renderCart();
}


/* =========================================================
   8. PRODUCT DISPLAY
   ========================================================= */

function renderProducts() {

    const grid = $("#productGrid");

    if (!grid) return;

    const search = ($("#searchInput")?.value || "")
        .trim()
        .toLowerCase();

    const category = $("#categoryFilter")?.value || activeCategory;

    const sort = $("#sortFilter")?.value || "featured";

    let filtered = products.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(search) ||
            product.category.toLowerCase().includes(search) ||
            product.description.toLowerCase().includes(search);

        const matchesCategory =
            category === "All" || product.category === category;

        return matchesSearch && matchesCategory;

    });

    if (sort === "low") {
        filtered.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
        filtered.sort((a, b) => b.price - a.price);
    }

    if (sort === "az") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    const shown = filtered.slice(0, visibleProducts);

    $("#resultsLine").textContent =
        `Showing ${shown.length} of ${filtered.length} products`;

    grid.innerHTML = "";

    if (filtered.length === 0) {

        grid.innerHTML = `
            <p class="empty-message">
                No products found. Try another search.
            </p>
        `;

        $("#loadMore").hidden = true;

        return;
    }

    shown.forEach(product => {

        const card = document.createElement("article");

        card.className = "product-card";

        card.innerHTML = `

            <div class="product-photo">

                <img
                    src="${product.image}"
                    alt="${escapeHTML(product.name)}"
                    loading="lazy"
                    onerror="this.onerror=null;this.src='https://placehold.co/600x700/e9e0d3/554637?text=VELORA'"
                >

                <span class="product-tag">
                    ${escapeHTML(product.category)}
                </span>

            </div>

            <div class="product-info">

                <span class="product-category">
                    ${escapeHTML(product.category)}
                </span>

                <h3>
                    ${escapeHTML(product.name)}
                </h3>

                <p>
                    ${escapeHTML(product.description)}
                </p>

                <div class="price">
                    ${money(product.price)}
                </div>

                <div class="card-actions">

                    <button
                        class="details-btn"
                        data-details="${product.id}"
                    >
                        Details
                    </button>

                    <button
                        class="add-btn"
                        data-add="${product.id}"
                    >
                        Add to bag +
                    </button>

                </div>

            </div>
        `;

        grid.appendChild(card);

    });

    $("#loadMore").hidden = filtered.length <= visibleProducts;
}


/* =========================================================
   9. PRODUCT SEARCH AND FILTERS
   ========================================================= */

$("#searchInput")?.addEventListener("input", () => {
    visibleProducts = CONFIG.productsPerPage;
    renderProducts();
});

$("#categoryFilter")?.addEventListener("change", () => {
    activeCategory = $("#categoryFilter").value;
    visibleProducts = CONFIG.productsPerPage;
    renderProducts();
});

$("#sortFilter")?.addEventListener("change", () => {
    visibleProducts = CONFIG.productsPerPage;
    renderProducts();
});

$("#loadMore")?.addEventListener("click", () => {

    visibleProducts += CONFIG.productsPerPage;

    renderProducts();

});

$("#searchFocus")?.addEventListener("click", () => {

    $("#searchInput")?.focus();

    $("#shop")?.scrollIntoView({
        behavior: "smooth"
    });

});


/* =========================================================
   10. CATEGORY SHORTCUTS
   ========================================================= */

$$("[data-category]").forEach(button => {

    button.addEventListener("click", () => {

        const category = button.dataset.category;

        $("#categoryFilter").value = category;

        activeCategory = category;

        visibleProducts = CONFIG.productsPerPage;

        renderProducts();

        $("#shop").scrollIntoView({
            behavior: "smooth"
        });

    });

});


/* =========================================================
   11. PRODUCT DETAILS
   ========================================================= */

function showProductDetails(id) {

    const product = products.find(p => p.id === Number(id));

    if (!product) return;

    selectedProduct = product;

    const sizeOptions = product.sizes.length
        ? `
            <label>
                Select size

                <select id="detailSize">
                    ${product.sizes.map(size =>
                        `<option value="${size}">${size}</option>`
                    ).join("")}
                </select>
            </label>
        `
        : "";

    $("#productDetail").innerHTML = `

        <div class="detail-layout">

            <img
                src="${product.image}"
                alt="${escapeHTML(product.name)}"
            >

            <div>

                <p class="eyebrow">
                    ${escapeHTML(product.category)}
                </p>

                <h2>
                    ${escapeHTML(product.name)}
                </h2>

                <div class="price">
                    ${money(product.price)}
                </div>

                <p>
                    ${escapeHTML(product.description)}
                </p>

                <p>
                    <strong>Availability:</strong>
                    Enquire to confirm stock.
                </p>

                ${sizeOptions}

                <button
                    class="primary-btn full"
                    id="detailAdd"
                >
                    Add to shopping bag
                </button>

            </div>

        </div>
    `;

    $("#productDialog").showModal();

    $("#detailAdd").addEventListener("click", () => {

        const size = $("#detailSize")?.value || "";

        addToCart(product.id, size);

        $("#productDialog").close();

    });

}


/* =========================================================
   12. ADD PRODUCTS TO CART
   ========================================================= */

function addToCart(id, size = "") {

    const product = products.find(p => p.id === Number(id));

    if (!product) return;

    const existing = cart.find(item =>
        item.id === product.id && item.size === size
    );

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: product.id,
            quantity: 1,
            size
        });
    }

    saveCart();

    renderCart();

    showToast(`${product.name} added to your bag.`);
}


/* =========================================================
   13. CART ACTIONS
   ========================================================= */

function updateQuantity(id, change, size = "") {

    const item = cart.find(entry =>
        entry.id === Number(id) && entry.size === size
    );

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(entry => entry !== item);
    }

    saveCart();

    renderCart();

}

function removeFromCart(id, size = "") {

    cart = cart.filter(item =>
        !(item.id === Number(id) && item.size === size)
    );

    saveCart();

    renderCart();

    showToast("Product removed from your bag.");

}


/* =========================================================
   14. RENDER SHOPPING CART
   ========================================================= */

function renderCart() {

    const container = $("#cartItems");

    if (!container) return;

    const count = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    $("#cartCount").textContent = count;

    let subtotal = 0;

    container.innerHTML = "";

    if (cart.length === 0) {

        container.innerHTML = `
            <div class="empty-cart">
                <h3>Your bag is waiting.</h3>
                <p class="tiny">
                    Discover something you love.
                </p>
                <a href="#shop" class="text-link" id="emptyShopLink">
                    Explore collection →
                </a>
            </div>
        `;

        $("#cartSubtotal").textContent = "₦0 / $0";

        return;
    }

    cart.forEach(item => {

        const product = products.find(p => p.id === item.id);

        if (!product) return;

        const lineTotal = product.price * item.quantity;

        subtotal += lineTotal;

        const row = document.createElement("div");

        row.className = "cart-row";

        row.innerHTML = `

            <img
                src="${product.image}"
                alt="${escapeHTML(product.name)}"
            >

            <div>

                <h4>
                    ${escapeHTML(product.name)}
                </h4>

                <small>
                    ${moneyInline(product.price)}
                    ${item.size ? ` · Size ${escapeHTML(item.size)}` : ""}
                </small>

                <div class="qty-controls">

                    <button
                        data-decrease="${product.id}"
                        data-size="${escapeHTML(item.size)}"
                        aria-label="Decrease quantity"
                    >−</button>

                    <span>${item.quantity}</span>

                    <button
                        data-increase="${product.id}"
                        data-size="${escapeHTML(item.size)}"
                        aria-label="Increase quantity"
                    >+</button>

                </div>

            </div>

            <button
                class="remove-item"
                data-remove="${product.id}"
                data-size="${escapeHTML(item.size)}"
                aria-label="Remove product"
            >×</button>

        `;

        container.appendChild(row);

    });

    $("#cartSubtotal").textContent = moneyInline(subtotal);

}


/* =========================================================
   15. CART DRAWER
   ========================================================= */

function openCart() {

    $("#cartDrawer").classList.add("open");

    $("#overlay").classList.add("show");

    $("#cartDrawer").setAttribute("aria-hidden", "false");

}

function closeCart() {

    $("#cartDrawer").classList.remove("open");

    $("#overlay").classList.remove("show");

    $("#cartDrawer").setAttribute("aria-hidden", "true");

}

$("#cartOpen")?.addEventListener("click", openCart);

$("#overlay")?.addEventListener("click", closeCart);

$$("[data-close]").forEach(button => {
    button.addEventListener("click", closeCart);
});


/* =========================================================
   16. PRODUCT AND CART EVENT DELEGATION
   ========================================================= */

document.addEventListener("click", event => {

    const addButton = event.target.closest("[data-add]");

    if (addButton) {
        addToCart(Number(addButton.dataset.add));
        return;
    }

    const detailsButton = event.target.closest("[data-details]");

    if (detailsButton) {
        showProductDetails(detailsButton.dataset.details);
        return;
    }

    const increaseButton = event.target.closest("[data-increase]");

    if (increaseButton) {
        updateQuantity(
            increaseButton.dataset.increase,
            1,
            increaseButton.dataset.size
        );
        return;
    }

    const decreaseButton = event.target.closest("[data-decrease]");

    if (decreaseButton) {
        updateQuantity(
            decreaseButton.dataset.decrease,
            -1,
            decreaseButton.dataset.size
        );
        return;
    }

    const removeButton = event.target.closest("[data-remove]");

    if (removeButton) {
        removeFromCart(
            removeButton.dataset.remove,
            removeButton.dataset.size
        );
    }

});


/* =========================================================
   17. ACCOUNT / DEMO SIGN-IN
   ========================================================= */

function updateAccountButton() {

    const button = $("#accountOpen");

    if (!button) return;

    button.textContent = currentCustomer
        ? "My account"
        : "Sign in";

}

$("#accountOpen")?.addEventListener("click", () => {

    $("#accountEmail").value = currentCustomer;

    $("#accountDialog").showModal();

});

$("#accountForm")?.addEventListener("submit", event => {

    event.preventDefault();

    const email = $("#accountEmail").value.trim().toLowerCase();

    if (!email) return;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

        $("#accountMessage").textContent =
            "Please enter a valid email address.";

        return;
    }

    currentCustomer = email;

    localStorage.setItem(STORAGE.customer, email);

    loadCart();

    updateAccountButton();

    $("#accountMessage").textContent =
        "Your demo account is ready.";

    showToast("Welcome to VELORA.");

    setTimeout(() => {
        $("#accountDialog").close();
    }, 700);

});

$("#signOut")?.addEventListener("click", () => {

    currentCustomer = "";

    localStorage.removeItem(STORAGE.customer);

    loadCart();

    updateAccountButton();

    $("#accountDialog").close();

    showToast("You have signed out. Your guest bag remains saved.");

});


/* =========================================================
   18. CHECKOUT — EMAIL ENQUIRY
   ========================================================= */

$("#checkoutOpen")?.addEventListener("click", () => {

    if (cart.length === 0) {

        showToast("Your shopping bag is empty.");

        return;
    }

    closeCart();

    $("#checkoutDialog").showModal();

});

$("#checkoutForm")?.addEventListener("submit", event => {

    event.preventDefault();

    if (cart.length === 0) {

        $("#checkoutMessage").textContent =
            "Your shopping bag is empty.";

        return;
    }

    const form = new FormData(event.currentTarget);

    const name = form.get("name").trim();
    const email = form.get("email").trim();
    const phone = form.get("phone").trim();
    const address = form.get("address").trim();
    const country = form.get("country").trim();
    const currency = form.get("currency");

    const lines = cart.map(item => {

        const product = products.find(p => p.id === item.id);

        return product
            ? `${product.name} | Quantity: ${item.quantity} | ${item.size ? "Size: " + item.size + " | " : ""}${moneyInline(product.price * item.quantity)}`
            : "";

    }).filter(Boolean);

    const subtotal = cart.reduce((total, item) => {

        const product = products.find(p => p.id === item.id);

        return total + (product ? product.price * item.quantity : 0);

    }, 0);

    const body = `VELORA ORDER ENQUIRY

CUSTOMER DETAILS

Name: ${name}
Email: ${email}
Phone: ${phone}
Delivery address: ${address}
Country: ${country}
Preferred currency: ${currency}

ORDER DETAILS

${lines.join("\n")}

Subtotal: ${moneyInline(subtotal)}

Please confirm product availability, delivery charges and final order details.

IMPORTANT: This is an order enquiry, not a completed payment.

VELORA fashion company`;

    const subject = encodeURIComponent(
        `VELORA Order Enquiry - ${name}`
    );

    const mailBody = encodeURIComponent(body);

    const mailto =
        `mailto:${CONFIG.businessEmail}?subject=${subject}&body=${mailBody}`;

    $("#checkoutMessage").textContent =
        "Opening your email application to prepare the order enquiry.";

    window.location.href = mailto;

});


/* =========================================================
   19. CONTACT FORM
   ========================================================= */

$("#contactForm")?.addEventListener("submit", event => {

    event.preventDefault();

    const form = new FormData(event.currentTarget);

    const name = form.get("name").trim();
    const email = form.get("email").trim();
    const subject = form.get("subject").trim();
    const message = form.get("message").trim();

    const body = `
Name: ${name}
Email: ${email}

Message:
${message}
`;

    const mailto =
        `mailto:${CONFIG.businessEmail}` +
        `?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(body)}`;

    $("#contactMessage").textContent =
        "Opening your email application to prepare your message.";

    window.location.href = mailto;

});


/* =========================================================
   20. NEWSLETTER
   ========================================================= */

$("#newsletterForm")?.addEventListener("submit", event => {

    event.preventDefault();

    const email = $("#newsletterEmail").value.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

        $("#newsletterMessage").textContent =
            "Please enter a valid email address.";

        return;
    }

    let subscribers = [];

    try {
        subscribers = JSON.parse(
            localStorage.getItem(STORAGE.newsletter) || "[]"
        );
    } catch (error) {
        subscribers = [];
    }

    if (!subscribers.includes(email)) {

        subscribers.push(email);

        localStorage.setItem(
            STORAGE.newsletter,
            JSON.stringify(subscribers)
        );

    }

    $("#newsletterMessage").textContent =
        "Thank you for your interest in VELORA!";

    event.currentTarget.reset();

});


/* =========================================================
   21. MOBILE NAVIGATION
   ========================================================= */

$("#menuToggle")?.addEventListener("click", () => {

    const nav = $("#mainNav");

    const isOpen = nav.classList.toggle("open");

    $("#menuToggle").setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    $("#menuToggle").setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

    $("#menuToggle").textContent = isOpen ? "×" : "☰";

});

$$("#mainNav a").forEach(link => {

    link.addEventListener("click", () => {

        $("#mainNav").classList.remove("open");

        $("#menuToggle").setAttribute("aria-expanded", "false");

        $("#menuToggle").textContent = "☰";

    });

});


/* =========================================================
   22. DIALOG CLOSE BUTTONS
   ========================================================= */

$$("[data-dialog-close]").forEach(button => {

    button.addEventListener("click", () => {

        const dialog = button.closest("dialog");

        dialog?.close();

    });

});

$$("dialog").forEach(dialog => {

    dialog.addEventListener("click", event => {

        if (event.target === dialog) {
            dialog.close();
        }

    });

});


/* =========================================================
   23. KEYBOARD SUPPORT
   ========================================================= */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeCart();

        $("#mainNav")?.classList.remove("open");

    }

});


/* =========================================================
   24. FOOTER YEAR
   ========================================================= */

$("#year").textContent = new Date().getFullYear();


/* =========================================================
   25. APPLICATION INITIALISATION
   ========================================================= */

function initialiseVelora() {

    // Restore theme
    applyTheme(currentTheme);

    // Restore customer shopping bag
    loadCart();

    // Update account interface
    updateAccountButton();

    // Render product catalogue
    renderProducts();

    // Display catalogue count
    console.info(
        `VELORA initialised successfully: ${products.length} products loaded.`
    );

}

initialiseVelora();


/* =========================================================
   END OF VELORA APPLICATION
   ========================================================= */
