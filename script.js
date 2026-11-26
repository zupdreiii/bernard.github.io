

const products = [

    {
        id: "Wireless-mouse",
        name:  "Roboto Mouse",
        category: "mouse",
        categoryLabel: "Gaming mouse",
        price: 1490,
        description:
            "Lightweight aim with a precise 26K sensor and lag-free wireless.",
        badge: "BEST SELLER",
        image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYzH_X_E87e8K5OHU67yHuD_vrzSnuvMnDpEGdyjGcypMR4E2i-0xV30G7&s=10",
        imageAlt:
            "Ergonomic computer mouse on a dark desk"
    },

    {
        id: "Ultra Precision",
        name: "Back Bernard Sleeves",
        category: "accessory",
        categoryLabel: "Mobile gaming accessory",
        price: 150,
        description:
            "Breathable, low-friction sleeves for smooth touchscreen swipes.",
        badge: "MOBILE GAMING",
        image:
            "https://digitalwalker.ph/cdn/shop/files/black_shark_e-sports_finger_sleeve_700x700.png?v=1683802103",
        imageAlt:
            "Smartphone used for mobile gaming"
    },

    {
        id: "Gaming Chair Support",
        name: "Bernard Gaming Chair",
        category: "accessory",
        categoryLabel: "Gaming accessory",
        price: 2640,
        description:
            "Feel relaxed even long gaming sessions.",
        badge: "MOBILE GAMING",
        image:
            "https://media.4rgos.it/s/Argos/8776381_R_SET/1?w=540&h=540&qlt=75&fmt=webp",
        imageAlt:
            "Support your lower back"
    },
    
    {
        id: "RGB Mechanical Keyboard",
        name: "RGB Gaming keyboard",
        category: "keyboard",
        categoryLabel: "Mechanical keyboard",
        price: 1940,
        description:
            "The smooth keys, Customizable RGB colors, Aims for FPS games.",
        badge: "PLAYER FAVORITE",
        image:
            "https://m.media-amazon.com/images/I/51mwmNEyJPL.jpg",
        imageAlt:
            "Mechanical keyboard with colorful keycaps"
    },
        
    {
        id: "striker-keyboard",
        name: "Striker 75 Mechanical",
        category: "keyboard",
        categoryLabel: "Mechanical keyboard",
        price: 4290,
        description:
            "Compact hot-swap keys with a satisfying, quiet mechanical feel.",
        badge: "PLAYER FAVORITE",
        image:
            "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
        imageAlt:
            "Mechanical keyboard with colorful keycaps"
    },

    {
        id: "aegis-headset",
        name: "Aegis Pro Headset",
        category: "audio",
        categoryLabel: "Gaming audio",
        price: 3590,
        description:
            "Clear team chat and immersive sound in a comfy all-day fit.",
        badge: "",
        image:
            "https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=800&q=80",
        imageAlt:
            "Over-ear gaming headset"
    },

    {
        id: "control-mat",
        name: "Control XL Desk Mat",
        category: "mouse",
        categoryLabel: "Desk setup",
        price: 890,
        description:
            "A smooth, stable surface with room for your whole loadout.",
        badge: "",
        image:
            "https://images.unsplash.com/photo-1616763355548-1b606f439f86?auto=format&fit=crop&w=800&q=80",
        imageAlt:
            "Minimal desk setup with a large desk mat"
    },

    {
        id: "Backbone Pro",
        name: "Backbone Controller",
        category: "controller",
        categoryLabel: "Controller",
        price: 2990,
        description:
            "Easy to connect, Handheld gaming experience.",
        badge: "NEW ARRIVAL",
        image:
            "https://backbone.com/cdn/shop/files/Backbone_Pro_XBOXHero.png?v=1762796995&width=850",
        imageAlt:
            "Wireless game controller"
    },

    {
        id: "arc-controller",
        name: "Arc Wireless Controller",
        category: "controller",
        categoryLabel: "Controller",
        price: 2990,
        description:
            "Responsive controls, a comfortable grip, and easy wireless play.",
        badge: "NEW ARRIVAL",
        image:
            "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=800&q=80",
        imageAlt:
            "Wireless game controller"
    },

    {
        id: "clearcast-mic",
        name: "Clearcast USB Microphone",
        category: "audio",
        categoryLabel: "Streaming audio",
        price: 2490,
        description:
            "Crisp voice capture for streams, calls, and late-night squads.",
        badge: "",
        image:
            "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80",
        imageAlt:
            "Studio microphone ready for streaming"
    },

    
    {
        id: "arc-charge-dock",
        name: "Arc Duo Controller Charging Dock",
        category: "accessory",
        categoryLabel: "Controller accessory",
        price: 1490,
        description:
            "Keep two wireless controllers charged and ready for the next round.",
        badge: "",
        image:
            "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=800&q=80",
        imageAlt:
            "Gaming desk setup with a controller"
    }

];


const storageKeys = {

    cart: "levelup-gear-cart-v1",

    orders: "levelup-gear-orders-v1",

    theme: "levelup-gear-theme"

};

const productGrid =
    document.querySelector("#product-grid");

const productCount =
    document.querySelector("#product-count");

const storeMessage =
    document.querySelector("#store-message");

const cartPanel =
    document.querySelector("#cart-panel");

const cartBackdrop =
    document.querySelector("#cart-backdrop");

const cartItems =
    document.querySelector("#cart-items");

const cartEmpty =
    document.querySelector("#cart-empty");

const cartFooter =
    document.querySelector("#cart-footer");

const cartCount =
    document.querySelector("#cart-count");

const cartSubtotal =
    document.querySelector("#cart-subtotal");

const openCartButton =
    document.querySelector("#open-cart");

const themeToggle =
    document.querySelector("#theme-toggle");

const productSearch =
    document.querySelector("#product-search");

const orderSearch =
    document.querySelector("#order-search");

const orderStatusFilter =
    document.querySelector("#order-status-filter");

const recordsContainer =
    document.querySelector("#records-container");

const checkoutModal =
    document.querySelector("#checkout-modal");

const checkoutForm =
    document.querySelector("#checkout-form");

const confirmationModal =
    document.querySelector("#confirmation-modal");

const editOrderModal =
    document.querySelector("#edit-order-modal");


let cart = {};

let orders = [];

let activeCategory = "all";

let storageAvailable = true;


function formatPrice(amount) {

    return `PHP ${Number(amount).toLocaleString("en-PH")}`;

}


function readStorage(key, fallback) {

    try {

        const value =
            localStorage.getItem(key);

        if (!value) {
            return fallback;
        }

        return JSON.parse(value);

    } catch (error) {

        console.error(
            `Unable to read ${key}:`,
            error
        );

        return fallback;

    }

}


function saveStorage(key, value) {

    try {

        localStorage.setItem(
            key,
            JSON.stringify(value)
        );

        return true;

    } catch (error) {

        console.error(
            `Unable to save ${key}:`,
            error
        );

        storageAvailable = false;

        return false;

    }

}

function showStoreMessage(
    message,
    isError = false
) {

    storeMessage.textContent =
        message;

    storeMessage.hidden = false;

    storeMessage.classList.toggle(
        "is-error",
        isError
    );

}


function setTheme(theme) {

    const isDark =
        theme === "dark";

    document.documentElement.dataset.theme =
        isDark ? "dark" : "light";

    themeToggle.setAttribute(
        "aria-pressed",
        String(isDark)
    );

    themeToggle.setAttribute(
        "aria-label",
        `Use ${isDark ? "light" : "dark"} mode`
    );

    document.querySelector("#theme-icon")
        .textContent =
        isDark ? "☾" : "☀";

    document.querySelector("#theme-label")
        .textContent =
        isDark ? "Dark mode" : "Light mode";

    document.querySelector("#theme-color-meta")
        .content =
        isDark ? "#090c12" : "#f4f6f9";

}


let savedTheme = "dark";

try {

    savedTheme =
        localStorage.getItem(
            storageKeys.theme
        ) === "light"
            ? "light"
            : "dark";

} catch {

    savedTheme = "dark";

}

setTheme(savedTheme);


themeToggle.addEventListener(
    "click",
    () => {

        const nextTheme =
            document.documentElement.dataset.theme === "dark"
                ? "light"
                : "dark";

        setTheme(nextTheme);

        saveStorage(
            storageKeys.theme,
            nextTheme
        );

    }
);


function loadCart() {

    const saved =
        readStorage(
            storageKeys.cart,
            {}
        );

    if (
        !saved ||
        typeof saved !== "object" ||
        Array.isArray(saved)
    ) {

        cart = {};

        return;

    }

    cart = {};

    Object.entries(saved)
        .forEach(([productId, quantity]) => {

            const productExists =
                products.some(
                    product =>
                        product.id === productId
                );

            if (
                productExists &&
                Number.isInteger(quantity) &&
                quantity > 0
            ) {

                cart[productId] =
                    quantity;

            }

        });

}


function saveCart() {

    saveStorage(
        storageKeys.cart,
        cart
    );

    renderCart();

}


function createProductCard(product) {

    const card =
        document.createElement("article");

    card.className =
        "product-card";


    const imageWrap =
        document.createElement("div");

    imageWrap.className =
        "product-image-wrap";


    const image =
        document.createElement("img");

    image.src =
        product.image;

    image.alt =
        product.imageAlt;

    image.loading =
        "lazy";


    imageWrap.appendChild(image);


    if (product.badge) {

        const badge =
            document.createElement("span");

        badge.className =
            "product-badge";

        badge.textContent =
            product.badge;

        imageWrap.appendChild(badge);

    }


    const body =
        document.createElement("div");

    body.className =
        "product-body";


    const category =
        document.createElement("p");

    category.className =
        "product-category";

    category.textContent =
        product.categoryLabel;


    const name =
        document.createElement("h3");

    name.textContent =
        product.name;


    const description =
        document.createElement("p");

    description.className =
        "product-description";

    description.textContent =
        product.description;


    const footer =
        document.createElement("div");

    footer.className =
        "product-footer";


    const price =
        document.createElement("strong");

    price.className =
        "product-price";

    price.textContent =
        formatPrice(product.price);


    const addButton =
        document.createElement("button");

    addButton.className =
        "add-button";

    addButton.type =
        "button";

    addButton.dataset.add =
        product.id;

    addButton.setAttribute(
        "aria-label",
        `Add ${product.name} to cart`
    );

    addButton.textContent =
        "Add to cart";


    footer.append(
        price,
        addButton
    );


    body.append(
        category,
        name,
        description,
        footer
    );


    card.append(
        imageWrap,
        body
    );


    return card;

}



function renderProducts() {

    const searchTerm =
        productSearch.value
            .trim()
            .toLowerCase();


    const filteredProducts =
        products.filter(product => {

            const categoryMatch =
                activeCategory === "all" ||
                product.category === activeCategory;


            const searchMatch =
                !searchTerm ||
                product.name
                    .toLowerCase()
                    .includes(searchTerm) ||
                product.categoryLabel
                    .toLowerCase()
                    .includes(searchTerm) ||
                product.description
                    .toLowerCase()
                    .includes(searchTerm);


            return (
                categoryMatch &&
                searchMatch
            );

        });


    productGrid.replaceChildren(
        ...filteredProducts.map(
            createProductCard
        )
    );


    productCount.textContent =
        `${filteredProducts.length} ${filteredProducts.length === 1
            ? "item"
            : "items"
        }`;


    if (!filteredProducts.length) {

        const empty =
            document.createElement("p");

        empty.className =
            "empty-records";

        empty.textContent =
            "No products match your search.";

        productGrid.appendChild(empty);

    }

}


document
    .querySelector(".category-filters")
    .addEventListener(
        "click",
        event => {

            const button =
                event.target.closest(
                    "[data-category]"
                );

            if (!button) {
                return;
            }


            activeCategory =
                button.dataset.category;


            document
                .querySelectorAll(
                    ".filter-button"
                )
                .forEach(filter => {

                    const active =
                        filter === button;

                    filter.classList.toggle(
                        "is-active",
                        active
                    );

                    filter.setAttribute(
                        "aria-pressed",
                        String(active)
                    );

                });


            renderProducts();

        }
    );


productSearch.addEventListener(
    "input",
    renderProducts
);


productGrid.addEventListener(
    "click",
    event => {

        const button =
            event.target.closest(
                "[data-add]"
            );

        if (!button) {
            return;
        }


        const productId =
            button.dataset.add;


        const product =
            products.find(
                item =>
                    item.id === productId
            );


        if (!product) {
            return;
        }


        cart[productId] =
            (cart[productId] || 0) + 1;


        saveCart();


        showStoreMessage(
            `${product.name} was added to your cart.`
        );

    }
);



function renderCart() {

    cartItems.replaceChildren();


    const entries =
        products
            .filter(
                product =>
                    cart[product.id]
            )
            .map(product => ({

                product,

                quantity:
                    cart[product.id]

            }));


    const itemCount =
        entries.reduce(
            (total, entry) =>
                total + entry.quantity,
            0
        );


    const subtotal =
        entries.reduce(
            (total, entry) =>
                total +
                entry.product.price *
                entry.quantity,
            0
        );


    cartCount.textContent =
        String(itemCount);


    openCartButton.setAttribute(
        "aria-label",
        `Open shopping cart, ${itemCount} ${itemCount === 1
            ? "item"
            : "items"
        }`
    );


    if (!entries.length) {

        cartEmpty.hidden =
            false;

        cartFooter.hidden =
            true;

        return;

    }


    cartEmpty.hidden =
        true;

    cartFooter.hidden =
        false;


    entries.forEach(
        ({ product, quantity }) => {

            const item =
                document.createElement("article");

            item.className =
                "cart-item";


            const image =
                document.createElement("img");

            image.src =
                product.image;

            image.alt =
                "";

            image.loading =
                "lazy";


            const details =
                document.createElement("div");

            details.className =
                "cart-item-details";


            const title =
                document.createElement("h3");

            title.textContent =
                product.name;


            const price =
                document.createElement("p");

            price.textContent =
                formatPrice(
                    product.price
                );


            const controls =
                document.createElement("div");

            controls.className =
                "quantity-controls";


            const decrease =
                document.createElement("button");

            decrease.type =
                "button";

            decrease.dataset.cartAction =
                "decrease";

            decrease.dataset.productId =
                product.id;

            decrease.textContent =
                "−";


            const quantityText =
                document.createElement("span");

            quantityText.textContent =
                quantity;


            const increase =
                document.createElement("button");

            increase.type =
                "button";

            increase.dataset.cartAction =
                "increase";

            increase.dataset.productId =
                product.id;

            increase.textContent =
                "+";


            controls.append(
                decrease,
                quantityText,
                increase
            );


            details.append(
                title,
                price,
                controls
            );


            const remove =
                document.createElement("button");

            remove.type =
                "button";

            remove.className =
                "remove-item";

            remove.dataset.cartAction =
                "remove";

            remove.dataset.productId =
                product.id;

            remove.textContent =
                "Remove";


            item.append(
                image,
                details,
                remove
            );


            cartItems.appendChild(item);

        }
    );


    cartSubtotal.textContent =
        formatPrice(subtotal);

}


cartItems.addEventListener(
    "click",
    event => {

        const button =
            event.target.closest(
                "[data-cart-action]"
            );

        if (!button) {
            return;
        }


        const productId =
            button.dataset.productId;

        const action =
            button.dataset.cartAction;


        if (!cart[productId]) {
            return;
        }


        if (action === "increase") {

            cart[productId] += 1;

        }


        if (action === "decrease") {

            cart[productId] -= 1;

            if (cart[productId] <= 0) {
                delete cart[productId];
            }

        }


        if (action === "remove") {

            delete cart[productId];

        }


        saveCart();

    }
);


function openCart() {

    cartPanel.classList.add(
        "is-open"
    );

    cartPanel.setAttribute(
        "aria-hidden",
        "false"
    );

    cartBackdrop.hidden =
        false;

    document.body.classList.add(
        "cart-open"
    );


    document.querySelector(
        "#close-cart"
    ).focus();

}


function closeCart() {

    cartPanel.classList.remove(
        "is-open"
    );

    cartPanel.setAttribute(
        "aria-hidden",
        "true"
    );

    cartBackdrop.hidden =
        true;

    document.body.classList.remove(
        "cart-open"
    );

}


openCartButton.addEventListener(
    "click",
    openCart
);


document
    .querySelector("#close-cart")
    .addEventListener(
        "click",
        closeCart
    );


document
    .querySelector("#continue-shopping")
    .addEventListener(
        "click",
        closeCart
    );


cartBackdrop.addEventListener(
    "click",
    closeCart
);


function loadOrders() {

    const saved =
        readStorage(
            storageKeys.orders,
            []
        );


    orders =
        Array.isArray(saved)
            ? saved
            : [];

}


function saveOrders() {

    saveStorage(
        storageKeys.orders,
        orders
    );

}

function generateReference() {

    const date =
        new Date();

    const datePart =
        date.toISOString()
            .slice(0, 10)
            .replaceAll("-", "");


    const randomPart =
        Math.floor(
            1000 +
            Math.random() * 9000
        );


    return `LUG-${datePart}-${randomPart}`;

}


function calculateCartTotals() {

    const subtotal =
        Object.entries(cart)
            .reduce(
                (total, [productId, quantity]) => {

                    const product =
                        products.find(
                            item =>
                                item.id === productId
                        );

                    if (!product) {
                        return total;
                    }

                    return total +
                        product.price *
                        quantity;

                },
                0
            );


    const delivery =
        subtotal === 0
            ? 0
            : subtotal >= 3500
                ? 0
                : 150;


    return {

        subtotal,

        delivery,

        total:
            subtotal + delivery

    };

}


function renderCheckoutSummary() {

    const summary =
        document.querySelector(
            "#checkout-summary-items"
        );


    summary.replaceChildren();


    Object.entries(cart)
        .forEach(
            ([productId, quantity]) => {

                const product =
                    products.find(
                        item =>
                            item.id === productId
                    );


                if (!product) {
                    return;
                }


                const row =
                    document.createElement("div");

                row.className =
                    "checkout-summary-item";


                const name =
                    document.createElement("span");

                name.textContent =
                    `${product.name} × ${quantity}`;


                const price =
                    document.createElement("strong");

                price.textContent =
                    formatPrice(
                        product.price *
                        quantity
                    );


                row.append(
                    name,
                    price
                );


                summary.appendChild(row);

            }
        );


    const totals =
        calculateCartTotals();


    document.querySelector(
        "#checkout-subtotal"
    ).textContent =
        formatPrice(
            totals.subtotal
        );


    document.querySelector(
        "#checkout-delivery"
    ).textContent =
        totals.delivery === 0
            ? "FREE"
            : formatPrice(
                totals.delivery
            );


    document.querySelector(
        "#checkout-total"
    ).textContent =
        formatPrice(
            totals.total
        );

}

function openCheckout() {

    if (
        Object.keys(cart).length === 0
    ) {

        showStoreMessage(
            "Your cart is empty. Add at least one product before checking out.",
            true
        );

        return;

    }


    renderCheckoutSummary();


    checkoutModal.hidden =
        false;


    document.body.classList.add(
        "cart-open"
    );


    document.querySelector(
        "#customer-name"
    ).focus();

}


function closeCheckout() {

    checkoutModal.hidden =
        true;

    document.body.classList.remove(
        "cart-open"
    );

}


document.querySelector(
    "#checkout-button"
).addEventListener(
    "click",
    openCheckout
);


document.querySelector(
    "#close-checkout"
).addEventListener(
    "click",
    closeCheckout
);


document.querySelector(
    "#cancel-checkout"
).addEventListener(
    "click",
    closeCheckout
);


function clearFormErrors() {

    document
        .querySelectorAll(
            ".field-error"
        )
        .forEach(
            element => {
                element.textContent = "";
            }
        );

}


function setFieldError(
    id,
    message
) {

    const element =
        document.querySelector(
            `#${id}-error`
        );


    if (element) {
        element.textContent =
            message;
    }

}


function validateCheckoutForm() {

    clearFormErrors();


    let valid = true;


    const name =
        document.querySelector(
            "#customer-name"
        ).value.trim();


    const email =
        document.querySelector(
            "#customer-email"
        ).value.trim();


    const phone =
        document.querySelector(
            "#customer-phone"
        ).value.trim();


    const city =
        document.querySelector(
            "#customer-city"
        ).value.trim();


    const address =
        document.querySelector(
            "#customer-address"
        ).value.trim();


    const postal =
        document.querySelector(
            "#customer-postal"
        ).value.trim();


    const payment =
        document.querySelector(
            "#payment-method"
        ).value;


    const terms =
        document.querySelector(
            "#terms-checkbox"
        ).checked;


    if (name.length < 2) {

        setFieldError(
            "customer-name",
            "Please enter your full name."
        );

        valid = false;

    }


    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (!emailPattern.test(email)) {

        setFieldError(
            "customer-email",
            "Please enter a valid email address."
        );

        valid = false;

    }


    if (phone.length < 10) {

        setFieldError(
            "customer-phone",
            "Please enter a valid phone number."
        );

        valid = false;

    }


    if (!city) {

        setFieldError(
            "customer-city",
            "City is required."
        );

        valid = false;

    }


    if (address.length < 5) {

        setFieldError(
            "customer-address",
            "Please enter a complete delivery address."
        );

        valid = false;

    }


    if (postal.length < 4) {

        setFieldError(
            "customer-postal",
            "Please enter a valid postal code."
        );

        valid = false;

    }


    if (!payment) {

        setFieldError(
            "customer-payment",
            "Please select a payment method."
        );

        valid = false;

    }


    if (!terms) {

        document.querySelector(
            "#checkout-form-message"
        ).textContent =
            "Please confirm that you understand this is a simulated transaction.";

        valid = false;

    }


    return valid;

}

checkoutForm.addEventListener(
    "submit",
    event => {

        event.preventDefault();


        document.querySelector(
            "#checkout-form-message"
        ).textContent =
            "";


        if (
            !validateCheckoutForm()
        ) {
            return;
        }


        const totals =
            calculateCartTotals();


        if (
            totals.subtotal <= 0
        ) {

            document.querySelector(
                "#checkout-form-message"
            ).textContent =
                "Your order cannot be submitted because your cart is empty.";

            return;

        }


        const order = {

            id:
                crypto.randomUUID
                    ? crypto.randomUUID()
                    : `${Date.now()}-${Math.random()}`,

            reference:
                generateReference(),

            customer: {

                name:
                    document.querySelector(
                        "#customer-name"
                    ).value.trim(),

                email:
                    document.querySelector(
                        "#customer-email"
                    ).value.trim(),

                phone:
                    document.querySelector(
                        "#customer-phone"
                    ).value.trim(),

                city:
                    document.querySelector(
                        "#customer-city"
                    ).value.trim(),

                address:
                    document.querySelector(
                        "#customer-address"
                    ).value.trim(),

                postalCode:
                    document.querySelector(
                        "#customer-postal"
                    ).value.trim()

            },

            paymentMethod:
                document.querySelector(
                    "#payment-method"
                ).value,

            notes:
                document.querySelector(
                    "#order-notes"
                ).value.trim(),

            items:
                Object.entries(cart)
                    .map(
                        ([productId, quantity]) => {

                            const product =
                                products.find(
                                    item =>
                                        item.id === productId
                                );


                            return {

                                productId,

                                name:
                                    product.name,

                                price:
                                    product.price,

                                quantity

                            };

                        }
                    ),

            subtotal:
                totals.subtotal,

            delivery:
                totals.delivery,

            total:
                totals.total,

            status:
                "Pending",

            createdAt:
                new Date().toISOString()

        };


        orders.unshift(order);

        saveOrders();


        cart = {};

        saveCart();


        closeCheckout();


        checkoutForm.reset();


        showConfirmation(order);


        renderOrders();

    }
);


function showConfirmation(order) {

    document.querySelector(
        "#confirmation-reference"
    ).textContent =
        order.reference;


    document.querySelector(
        "#confirmation-total"
    ).textContent =
        formatPrice(
            order.total
        );


    document.querySelector(
        "#confirmation-text"
    ).textContent =
        `Thank you, ${order.customer.name}. Your order has been recorded successfully.`;


    confirmationModal.hidden =
        false;


    document.body.classList.add(
        "cart-open"
    );

}


function closeConfirmation() {

    confirmationModal.hidden =
        true;

    document.body.classList.remove(
        "cart-open"
    );

}


document.querySelector(
    "#confirmation-close"
).addEventListener(
    "click",
    closeConfirmation
);

function getStatusClass(status) {

    return `status-${status
        .toLowerCase()
        .replaceAll(" ", "-")}`;

}


function renderOrders() {

    recordsContainer.replaceChildren();


    const searchTerm =
        orderSearch.value
            .trim()
            .toLowerCase();


    const statusFilter =
        orderStatusFilter.value;


    const filteredOrders =
        orders.filter(order => {

            const matchesSearch =
                !searchTerm ||
                order.reference
                    .toLowerCase()
                    .includes(searchTerm) ||
                order.customer.name
                    .toLowerCase()
                    .includes(searchTerm) ||
                order.customer.email
                    .toLowerCase()
                    .includes(searchTerm);


            const matchesStatus =
                statusFilter === "all" ||
                order.status === statusFilter;


            return (
                matchesSearch &&
                matchesStatus
            );

        });


    if (!filteredOrders.length) {

        const empty =
            document.createElement("div");

        empty.className =
            "empty-records";

        empty.textContent =
            orders.length
                ? "No orders match your search or filter."
                : "No saved orders yet.";

        recordsContainer.appendChild(
            empty
        );

        return;

    }


    const table =
        document.createElement("table");

    table.className =
        "records-table";


    const thead =
        document.createElement("thead");


    const headerRow =
        document.createElement("tr");


    [
        "Reference",
        "Customer",
        "Date",
        "Total",
        "Status",
        "Actions"
    ].forEach(text => {

        const th =
            document.createElement("th");

        th.textContent =
            text;

        headerRow.appendChild(th);

    });


    thead.appendChild(
        headerRow
    );


    const tbody =
        document.createElement("tbody");


    filteredOrders.forEach(order => {

        const row =
            document.createElement("tr");


        const reference =
            document.createElement("td");

        reference.textContent =
            order.reference;


        const customer =
            document.createElement("td");

        customer.innerHTML =
            `${escapeHTML(order.customer.name)}<br>
             <small>${escapeHTML(order.customer.email)}</small>`;


        const date =
            document.createElement("td");

        date.textContent =
            new Date(
                order.createdAt
            ).toLocaleDateString(
                "en-PH"
            );


        const total =
            document.createElement("td");

        total.textContent =
            formatPrice(
                order.total
            );


        const status =
            document.createElement("td");


        const statusBadge =
            document.createElement("span");

        statusBadge.className =
            `status ${getStatusClass(order.status)}`;

        statusBadge.textContent =
            order.status;


        status.appendChild(
            statusBadge
        );


        const actions =
            document.createElement("td");


        const actionWrapper =
            document.createElement("div");

        actionWrapper.className =
            "record-actions";


        const editButton =
            document.createElement("button");

        editButton.className =
            "small-button";

        editButton.type =
            "button";

        editButton.dataset.editOrder =
            order.id;

        editButton.textContent =
            "Edit";


        const cancelButton =
            document.createElement("button");

        cancelButton.className =
            "small-button";

        cancelButton.type =
            "button";

        cancelButton.dataset.cancelOrder =
            order.id;

        cancelButton.textContent =
            "Cancel";


        const deleteButton =
            document.createElement("button");

        deleteButton.className =
            "small-button danger";

        deleteButton.type =
            "button";

        deleteButton.dataset.deleteOrder =
            order.id;

        deleteButton.textContent =
            "Delete";


        actionWrapper.append(
            editButton,
            cancelButton,
            deleteButton
        );


        actions.appendChild(
            actionWrapper
        );


        row.append(
            reference,
            customer,
            date,
            total,
            status,
            actions
        );


        tbody.appendChild(
            row
        );

    });


    table.append(
        thead,
        tbody
    );


    recordsContainer.appendChild(
        table
    );

}


function escapeHTML(value) {

    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");

}


orderSearch.addEventListener(
    "input",
    renderOrders
);


orderStatusFilter.addEventListener(
    "change",
    renderOrders
);



recordsContainer.addEventListener(
    "click",
    event => {

        const editButton =
            event.target.closest(
                "[data-edit-order]"
            );


        const cancelButton =
            event.target.closest(
                "[data-cancel-order]"
            );


        const deleteButton =
            event.target.closest(
                "[data-delete-order]"
            );


        if (editButton) {

            openEditOrder(
                editButton.dataset.editOrder
            );

        }


        if (cancelButton) {

            cancelOrder(
                cancelButton.dataset.cancelOrder
            );

        }


        if (deleteButton) {

            deleteOrder(
                deleteButton.dataset.deleteOrder
            );

        }

    }
);



function cancelOrder(orderId) {

    const order =
        orders.find(
            item =>
                item.id === orderId
        );


    if (!order) {
        return;
    }


    if (
        order.status === "Cancelled"
    ) {

        return;

    }


    const confirmed =
        window.confirm(
            `Cancel order ${order.reference}?`
        );


    if (!confirmed) {
        return;
    }


    order.status =
        "Cancelled";


    order.updatedAt =
        new Date().toISOString();


    saveOrders();

    renderOrders();

}


function deleteOrder(orderId) {

    const order =
        orders.find(
            item =>
                item.id === orderId
        );


    if (!order) {
        return;
    }


    const confirmed =
        window.confirm(
            `Delete order ${order.reference} permanently?`
        );


    if (!confirmed) {
        return;
    }


    orders =
        orders.filter(
            item =>
                item.id !== orderId
        );


    saveOrders();

    renderOrders();

}

function openEditOrder(orderId) {

    const order =
        orders.find(
            item =>
                item.id === orderId
        );


    if (!order) {
        return;
    }


    document.querySelector(
        "#edit-order-id"
    ).value =
        order.id;


    document.querySelector(
        "#edit-customer-name"
    ).value =
        order.customer.name;


    document.querySelector(
        "#edit-customer-email"
    ).value =
        order.customer.email;


    document.querySelector(
        "#edit-customer-phone"
    ).value =
        order.customer.phone;


    document.querySelector(
        "#edit-address"
    ).value =
        order.customer.address;


    document.querySelector(
        "#edit-status"
    ).value =
        order.status;


    editOrderModal.hidden =
        false;


    document.body.classList.add(
        "cart-open"
    );

}


function closeEditOrder() {

    editOrderModal.hidden =
        true;

    document.body.classList.remove(
        "cart-open"
    );

}


document.querySelector(
    "#close-edit-order"
).addEventListener(
    "click",
    closeEditOrder
);


document.querySelector(
    "#cancel-edit-order"
).addEventListener(
    "click",
    closeEditOrder
);


document.querySelector(
    "#edit-order-form"
).addEventListener(
    "submit",
    event => {

        event.preventDefault();


        const orderId =
            document.querySelector(
                "#edit-order-id"
            ).value;


        const order =
            orders.find(
                item =>
                    item.id === orderId
            );


        if (!order) {
            return;
        }


        const name =
            document.querySelector(
                "#edit-customer-name"
            ).value.trim();


        const email =
            document.querySelector(
                "#edit-customer-email"
            ).value.trim();


        const phone =
            document.querySelector(
                "#edit-customer-phone"
            ).value.trim();


        const address =
            document.querySelector(
                "#edit-address"
            ).value.trim();


        const status =
            document.querySelector(
                "#edit-status"
            ).value;


        if (
            name.length < 2 ||
            !email.includes("@") ||
            phone.length < 10 ||
            address.length < 5
        ) {

            window.alert(
                "Please enter valid customer information."
            );

            return;

        }


        order.customer.name =
            name;

        order.customer.email =
            email;

        order.customer.phone =
            phone;

        order.customer.address =
            address;

        order.status =
            status;

        order.updatedAt =
            new Date().toISOString();


        saveOrders();

        renderOrders();

        closeEditOrder();


        showStoreMessage(
            `Order ${order.reference} was updated successfully.`
        );

        window.location.hash =
            "records";

    }
);

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key !== "Escape"
        ) {
            return;
        }


        if (
            cartPanel.classList.contains(
                "is-open"
            )
        ) {

            closeCart();

        }


        if (
            !checkoutModal.hidden
        ) {

            closeCheckout();

        }


        if (
            !confirmationModal.hidden
        ) {

            closeConfirmation();

        }


        if (
            !editOrderModal.hidden
        ) {

            closeEditOrder();

        }

    }
);


document.querySelector(
    "#year"
).textContent =
    new Date()
        .getFullYear();


loadCart();

loadOrders();

renderProducts();

renderCart();

renderOrders();