/* =========================================
   SAVORA RESTAURANT
   Interactive JavaScript program
========================================= */

// ELEMENT SELECTORS
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const header = document.getElementById("header");

const filterButtons = document.getElementById(".filter-btn");
const foodCards = document.getElementById(".food-card");

const reservationForm = document.getElementById("reservationForm");
const formMessage = document.getElementById("formMessage");

//1. MOBILE NAVIGATION

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen );

});

//CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click",() => {

        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");

    });

});

//2. HEADER SCROLL EFFECT

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.background = "rgba(17, 17, 15, 0.97)";

    } else {

        header.style.background = "rgba(23, 23, 21, 0.88)";

    }
});

//3. MENU CATEGORY FILTERING
filterButtons.forEach(button => {

    button.addEventListener("click", () =>{

        //Remove active class from all buttons
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        //Activate selected button
        button.classList.add("active");

        //Get selected category
        const selectCategory = button.dataset.filter;

        //Filter food cards
        foodCards.forEach(card => {

            const cardCategory = card.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === cardCategory

            ) {
                card.style.display = "block";
            } else {

                card.style.display = "none";
            }
        });
    });
});

//4. RESERVATION DATE VALIDATION

const bookingDate = document.getElementById("bookingDate");

const today = new Date();

const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T") [0];

bookingDate.min = localDate;

//5. RESERVATION FORM VALIDATION
reservationForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("guestname").ariaValueMax.trim();
    const email = document.getElementById("guestEmail").ariaValueMax.trim();
    const date = bookingDate.value;

    const guest = document.getElementById("getCount").value;

    //Check empty fields
    if (!name || !email || !date || !guests) {

        formMessage.textContent = "Please complete all reservation fields";

        return
    }

    //Validate email format

    const emailPattern = /^[^\s@]+[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        formMessage.textContent = "Please enter a valid email address";

        return;
    }

    //Validate booking date

    if(date < localDate) {
        formMessage.textContent = "Please select valid future date";

        return;
    }

    //Display demonstration confirmation

    formMessage.textContent = 'Thankyou, ${name} ! Your reservation request has been validated Backend confirmation will e added later.';

    //Reset form

    reservationForm.reset();

    //Restore minimum booking date

    bookingDate = localDate;
    
});

//6. AUTOMATIC COPYRIGHT YEAR
document.getElementById("year").textContent = new Date().getFullYear();

//7. ACTIVE NAVIGATION ON SCROLL

const sections = document.querySelectorAll("main section[id]");

const navItems = document.querySelectorAll(".nav-links a");

const observer = new IntersectionObserver((entries) =>{
    entries.forEach(entry => {

        if(entry.isIntersecting) {
            navItems.forEach(link => {
                link.classList.remove("active");

                if (
                    link.getAttribute("href") ===
                    '#$(entry.target.id)'
                ) {
                    link.classList.add("active");
                }
            });
        }
    });

}, {
    threshold: 0.35

});

sections.forEach(section => {

    observer.observe(section);
});

console.log("SAVORA RESTAURANT website initialized successfully");

//==================================================================
//           SCROLL VIEW ENGINE 
//=================================================================

const revealElements = document.querySelectorAll(
    ".section-heading, .about-grid, .food-card, .gallery-item, .reservation-content, .experience-conteent"
);

//Stagger  the food cards
document.querySelectorAll(".food-card").forEach((card, index) => {
    card.style.setProperty("--delay", '${index * 0.15}s');
});

//Add reveal classes
revealElements.forEach(element => {
    element.classList.add("reveal");
});

//Observe Elements

const revealObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if(entry.isIntersecting) {

            entry.target.classList.add("visible");

            observe.unobserve(entry.target);
        }
    });
} , {
    threshold: 0.15
});

revealElements.forEach(element => {
    revealObserver.observer(element);
});

console.log("SAVORA animation engine loaded");

//====================================================
//        INTERACTIVE LIGHTBOX
//====================================================
const galleryImages = Array.from(
    document.querySelectorAll(".gallery-item img")
);
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightBoxNext");

const lightboxCounter = document.getElementById("lightboxNext");

let currentImageIndex = 0;

function showGalleryImage(index) {
    currentImageIndex = (index + galleryImages.length) % galleryImages.length;

    const selectedImage = galleryImages[currentImageIndex];

    lightboxImage.src = selectedImage.src;
    lightboxImage.alt = selectedImage.alt;

    lightboxCounter.textContent = '${currentImageIndex + 1} / ${galleryImages.length}';
}

function openLightBox() {
    showGalleryImage(index);

    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    lightboxClose.focus()
}

function closeLightbox() {
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";
}
galleryImages.forEach((image, index) => {
    image.parentElement.addEventListener("click", () => {
        openLightBox(index);
    });
});

lightboxClose.addEventListener("click", closeLightbox);

lightboxNext.addEventListener("click", () => {
    showGalleryImage(currentImageIndex + 1);
});

lightboxPrev.addEventListener("click", ()=> {
    showGalleryImage(currentImageIndex + 1);
});

lightbox.addEventListener("click", event => {

    if(event.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener("keydown", event => {

    if(!lightbox.classList.contains("active")) return;

    if(event.key == "Escape") closeLightbox();

    if (event.key == "ArrowRight") {
        showGalleryImage(currentImageIndex + 1);
    }

    if(event.key == "ArrowLeft") {
        showGalleryImage(currentImageIndex - 1);
    }
});

console.log("SAVORA gallery lightbox initialized");

//*================================================
  
//          ORDERING ENGINE 

//=================================================

//CART ELEMENTS
const cartTrigger = document.getElementById("cartTrigger");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartClose = document.getElementById("cartClose");

const cartItemsConatiner = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartSubtotal = document.getElementById("cartSubtotal");

const checkouButton = document.getElementById("checkoutButton");
const continueShopping = document.getElementById("continueShopping");

const checkoutModal = document.getElementById("checkoutModal");
const checkoutClose = document.getElementById("checkoutClose");
const checkoutForm = document.getElementById("checkoutForm");
const checkoutTotal = document.getElementById("checkoutTotal");
const checkoutMessage = document.getElementById("checkoutMessage");

//CURRENCY FORMATTER

const currencyFormatter = new Intl.NumberFormat("en-KE" , {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0
});

function formatCurrency(amount) {
    return currencyFormatter.format(amount);
}

//LOAD CART FROM LOCAL STORAGE

const STORAGE_KEY = "savora_cart";

function loadCart () {
    try{

        const savedCart = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || "[]"
        );

        if (!Array.isArray(savedCart)) return [];

        return savedCart.filter(item => 
            typeof item.id === "string" &&
            typeof item.name === "string" &&
            typeof itemprice === "number" &&
            Number.isFinite(item.price) &&
            item.price >= 0 &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0 &&
            item.quantity <= 99
        );
    }catch (error) {

        console.error("Unable to load saved cart:", error);

        return [];
    }
}

let cart = loadCart ();


//SAVE CART

function saveCart() {

    try{

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(cart)
        );

    }catch (error) {

        console.error("Unable to save cart:" , error);
    }
}

// OPEN CART

function openCart () {

    cartDrawer.classList.add("active");
    cartOverlay.classList.add("active");

    document.body.classList.add("cart-open");
}

//CLOSE CART
function closeCart () {

    cartDrawer.classList.remove("active");
    cartOverlay.classList.remove("active");

    document.body.classList.remove("cart-open");
}

//CART EVENTS
cartTrigger.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);
continueShopping.addEventListener("click", closeCart);

//ADD PRODUCT TO CART
document.querySelectorAll(".add-to-cart").forEach(button => {
    button.addEventListener("click", () => {
        const id = button.dataset.id;
        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        if(!id || !name || !Number.isFinite(price) || price <= 0) {
            return;
        }
        const existingProduct = cart.find(item => item.id === id);

        if (existingProduct) {

            if(existingProduct.quantity >= 99) {
                alert("Maximum quantity reached.");
                return;
            }

            existingProduct.quantity++;
        } else {
            cart.push({
                id,
                name,
                price,
                quantity: 1
            });
        }
        saveCart();
        renderCart();

        //BUTTON FEEDBACK
        const originalText = button.innerHTML;
        button.innerHTML = "Added successfully";

        setTimeout(() => {
            button.innerHTML = originalText;
        }, 1000);
    });
});

//UPDATE QUANTITY
function updateQuantity (id,change) {
    const product = cart.find(item => item.id === id);

    if(!product) return;

    product.quantity += change;

    if (product.quantity <= 0) {
        cart = cart.filter(item =>item.id !== id);
    }

    if(product.quantity > 99) {
        product.quantity = 99;
    }

    saveCart();
    renderCart();


}

//REMOVE PRODUCT
function removeProduct () {

    cart = cartfilter(item => item.id !==id);

    saveCart();
    renderCart();

}

//CALCULATE TOTALS

function calculateSubtotal () {

    return cart.reduce((total, item) => {

        return total + item.price * item.quantity;
    }, 0);
}

//RENDER CART
function renderCart() {
    const totalQuantity = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const subTotal = calculateSubtotal();
    cartCount.textContent = totalQuantity;
    cartSubtotal.textContent = formatCurrency(subTotal);
    checkoutTotal.textContent = formatCurrency(subTotal);

    checkouButton.disabled = cart.length === 0;

    if (cart.length === 0) {

        cartItemsConatiner.innerHTML =
        <div class="empty-cart">
            <span class="empty-cart-icon">.|</span>
            <h3>YOUR CART IS EMPTY</h3>
            <p>Discover our signature dishes and add someting delicious</p>
        </div>    
        ;
        return;

    }

    cartItemsConatiner.innerHTML = cart.map(item =>
        <div class="cart-item">
            <div>

                <h4>${escapeHTML(item.name)}</h4>
                <p class="cart-itrm-price">
                    ${formatCurrency(item.price * item.quantity)}
                </p>
                <div class="quantity-controls">
                    <button type="button" data-action="decrease" data-id="${escapeHTML(item.id)}"
                         aria-label ="Decrease quantity">
                    </button> 

                    <span>${item.quantity}</span>

                    <button type="button" data-action="increase" data-id="${escapeHTML(item.id)}"
                         aria-label ="Increase quantity">
                    </button>
                </div>

                <button type="button" class="remove-item" data-action="remove" data-id="${escapeHTML(item.id)}">
                         Remove Item
                    </button>
            </div>
            <strong>${formatCurrency(item.price * item.quantity)}</strong>

        </div>
    ).join("");

}

//SAFE HTML TEXT

function escapeHTML(value) {
    return string(value).replace(/[&<>"']/g, charater => {

        const entities = {
            "&": "*&amp",
            "<": "&lt",
            ">": "&gt",
            '"': "&quot",
            "'": "&#39"
        };
        return entities[character];
    });
}

//CART QUANTITY BUTTON EVENTS
cartItemsConatiner.addEventListener("click", event => {

    const button = event.target.close("button[data-action]");

    if(!button) return;

    const id = button.dataset.id;
    const action = button.dataset.action;

    if(action === "increase") {
        updateQuantity(id, 1);
    }

    if(action === "decrease") {
        updateQuantity(id, -1);
    }

    if(action === "remove") {
        removeProduct(id);
    }
});

//OPEN CHECKOUT
checkoutButton.addEventListener("click", () => {

    if (cart.lenth === 0) return;

    closeCart();

    checkoutModal.classList.add("active");

    checkoutModal.setAttribute("aria-hidden", "false");

    checkoutMessage.textContent = "";
});

//CLOSE CHECKOUT
function closeCheckout() {

    checkoutModal.classList.remove("active");

    checkoutModal.setAttribute("aria-hidden", "true");
}

checkoutClose.addEventListener("click", closeCheckout);

//CHECKOUT FORM
checkoutForm.addEventListener("submit", event => {

    event.preventDefault();

    if (cart.Length === 0) {

        checkoutMessage.textContent = "Your cart is empty.";

        return;
    }

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const address = document.getElementById("deliveryAddress").value.trim();
    const payment = document.getElementById("paymentMethod").value.trim();

    const phonePattern = /^(?:\+254|0)[17] [0-9]{8}$/;

    if (!phonePattern.test(phone)) {

        checkoutMessage.textContent = "Enter a valid kenya mobile number";

        return;
    }

    if(!name || !address || !payment) {

        checkoutMessage.textContent = "Please complete all checkout fields.";

        return;
    }

    //DEMONSTRATION ONLY
    //No actual payment or server side order submission

    const orderReference = "SAV-" + Date.now().toString().slice(-8);

    const orderTotal = calculateSubtotal();

    checkoutMessage.textContent = 'Demo checkout! Reference: ${orderReference}, Total: ${formatCurrency(orderTotal)}.No payment has been processed';

    console.log("Demo order:", {
        reference: orderReference,
        customer: name,
        phone,
        address,
        payment,
        items: [...cart],
        total: orderTotal
    });
});

//INITIALIZE CART
renderCart();

console.log("SAVORA ordering engine initialized successfully");