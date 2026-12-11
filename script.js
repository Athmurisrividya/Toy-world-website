// ==================================
// TOY WORLD - JAVASCRIPT PROGRAM
// ==================================

// Shopping cart
let cart = [];

// Toy purchase function
function buyToy(toyName) {

    let confirmBuy = confirm(
        "Do you want to buy " + toyName + "?"
    );

    if (confirmBuy) {

        cart.push(toyName);

        alert(
            "🎉 Congratulations!\n\n" +
            toyName + " added to your cart!\n\n" +
            "Total toys in cart: " + cart.length
        );

        updateCart();
    }
}

// Update shopping cart
function updateCart() {

    console.log("Your Shopping Cart:");

    cart.forEach(function(toy, index) {

        console.log((index + 1) + ". " + toy);

    });

    console.log("Total Items: " + cart.length);
}

// Welcome message
window.addEventListener("load", function() {

    console.log("Welcome to Toy World!");

});

// Navigation message
function showWelcome() {

    alert(
        "🧸 Welcome to Toy World!\n" +
        "Find your favourite toys here!"
    );

}

// Contact message
function contactUs() {

    alert(
        "Thank you for visiting Toy World!\n" +
        "Email: toyworld@example.com"
    );

}

// View cart
function viewCart() {

    if (cart.length === 0) {

        alert("Your shopping cart is empty!");

    } else {

        alert(
            "🛒 YOUR SHOPPING CART\n\n" +
            cart.join("\n") +
            "\n\nTotal Toys: " + cart.length
        );

    }
}