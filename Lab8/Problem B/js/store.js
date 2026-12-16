/* SHOPPING CART VARIABLES */

// Store all selected products
let cart = [];

// Get HTML elements
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");


/* ADD TO CART FUNCTION */

// Select all Add to Cart buttons
const addButtons = document.querySelectorAll(".add-to-cart");

addButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get product information
        const productName = button.dataset.name;
        const productPrice = Number(button.dataset.price);

        // Add product into cart array
        cart.push({
            name: productName,
            price: productPrice
        });

        // Update cart counter
        updateCart();

        // Display confirmation toast
        showToast(productName);

    });

});


/* UPDATE SHOPPING CART */

function updateCart() {

    // Update number of products
    cartCount.textContent = cart.length;

    // Clear previous cart list
    cartItems.innerHTML = "";

    // Calculate total price
    let total = 0;

    // Check whether cart is empty
    if (cart.length === 0) {

        const emptyMessage = document.createElement("li");

        emptyMessage.className =
            "list-group-item text-muted";

        emptyMessage.textContent =
            "Your cart is empty.";

        cartItems.appendChild(emptyMessage);

    } else {

        // Display each product
        cart.forEach(function(product) {

            const item = document.createElement("li");

            item.className =
                "list-group-item d-flex justify-content-between";

            const name = document.createElement("span");
            name.textContent = product.name;

            const price = document.createElement("strong");
            price.textContent =
                "RM " + product.price.toFixed(2);

            item.appendChild(name);
            item.appendChild(price);

            cartItems.appendChild(item);

            // Add product price to total
            total += product.price;

        });
    }

    // Display total price
    cartTotal.textContent = total.toFixed(2);

}


/* TOAST NOTIFICATION */
function showToast(productName) {

    // Get toast elements
    const toastElement =
        document.getElementById("cartToast");

    const toastMessage =
        document.getElementById("toastMessage");

    // Display product name in message
    toastMessage.textContent =
        productName + " has been added to your cart!";

    // Create and show Bootstrap toast
    const toast =
        bootstrap.Toast.getOrCreateInstance(toastElement);

    toast.show();

}


/* CHECKOUT BUTTON */

const checkoutButton =
    document.getElementById("checkoutButton");

checkoutButton.addEventListener("click", function() {

    if (cart.length === 0) {

        alert("Your shopping cart is empty!");

    } else {

        alert("Thank you for shopping at TechZone!");

        // Clear cart after checkout
        cart = [];

        // Update cart display
        updateCart();

        // Close shopping cart modal
        const modalElement =
            document.getElementById("cartModal");

        const modal =
            bootstrap.Modal.getInstance(modalElement);

        modal.hide();

    }

});


/* CONTACT FORM */
const contactForm =
    document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
// Prevent page from refreshing
    event.preventDefault();

    alert("Thank you! Your message has been received.");

    // Clear form fields
    contactForm.reset();

});


/* INITIAL CART DISPLAY */
// Display empty cart when page loads
updateCart();