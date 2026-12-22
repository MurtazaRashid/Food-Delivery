
function getCart() {
    return JSON.parse(localStorage.getItem("foodCart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("foodCart", JSON.stringify(cart));
}

// PAGE 1: LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const name = document.getElementById("customerName").value;
        const email = document.getElementById("email").value;

        localStorage.setItem("customerName", name);
        localStorage.setItem("customerEmail", email);

        window.location.href = "menu.html";
    });
}

// PAGE 2: FOOD MENU
const welcomeName = document.getElementById("welcomeName");

if (welcomeName) {
    welcomeName.textContent =
        localStorage.getItem("customerName") || "Customer";

    displayCart();
}

function addToCart(name, price) {
    let cart = getCart();

    let item = cart.find(product => product.name === name);

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    saveCart(cart);
    displayCart();
}

function changeQuantity(name, amount) {
    let cart = getCart();

    let item = cart.find(product => product.name === name);

    if (item) {
        item.quantity += amount;

        if (item.quantity <= 0) {
            cart = cart.filter(product => product.name !== name);
        }
    }

    saveCart(cart);
    displayCart();
}

function displayCart() {
    const cartItems = document.getElementById("cartItems");
    const totalElement = document.getElementById("total");

    if (!cartItems || !totalElement) return;

    let cart = getCart();
    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "No items added yet.";
    } else {
        cartItems.innerHTML = "";

        cart.forEach(item => {
            let subtotal = item.price * item.quantity;
            total += subtotal;

            cartItems.innerHTML += `
                <div class="cart-line">
                    <span>${item.name} - Rs. ${subtotal}</span>
                    <span>
                        <button onclick="changeQuantity('${item.name}',-1)">-</button>
                        ${item.quantity}
                        <button onclick="changeQuantity('${item.name}',1)">+</button>
                    </span>
                </div>
            `;
        });
    }

    totalElement.textContent = "Total: Rs. " + total;
}

function goToPayment() {
    if (getCart().length === 0) {
        alert("Please add food to your cart first!");
        return;
    }

    window.location.href = "payment.html";
}

// PAGE 3: PAYMENT
const paymentForm = document.getElementById("paymentForm");

if (paymentForm) {
    const name = localStorage.getItem("customerName") || "";

    document.getElementById("deliveryName").value = name;

    let cart = getCart();
    let total = 0;

    const paymentItems = document.getElementById("paymentItems");

    cart.forEach(item => {
        let subtotal = item.price * item.quantity;
        total += subtotal;

        paymentItems.innerHTML += `
            <p>${item.name} x ${item.quantity} = Rs. ${subtotal}</p>
        `;
    });

    document.getElementById("paymentTotal").textContent =
        "Total: Rs. " + total;

    paymentForm.addEventListener("submit", function(e) {
        e.preventDefault();

        if (getCart().length === 0) {
            alert("Your cart is empty!");
            window.location.href = "menu.html";
            return;
        }

        const method = document.querySelector(
            'input[name="payment"]:checked'
        ).value;

        const customer = document.getElementById("deliveryName").value;

        document.getElementById("successMessage").innerHTML = `
            <h2>🎉 Order Placed Successfully!</h2>
            <p>Thank you, ${customer}!</p>
            <p>Payment Method: ${method}</p>
            <p>Total Amount: Rs. ${total}</p>
            <p>Your delicious food is on its way!</p>
            <button onclick="finishOrder()">Back to Home</button>
        `;

        paymentForm.style.display = "none";
        localStorage.removeItem("foodCart");
    });
}

function finishOrder() {
    window.location.href = "index.html";
}
function logoutUser() {

    localStorage.removeItem("customerName");
    localStorage.removeItem("customerEmail");
    localStorage.removeItem("foodCart");

    window.location.replace(
        new URL("index.html", window.location.href).href
    );

}