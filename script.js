let total = 0;

function addToCart(productName, price) {
    let cartItems = document.getElementById("cartItems");

    let li = document.createElement("li");
    li.textContent = productName + " - ₹" + price;

    cartItems.appendChild(li);

    total += price;
    document.getElementById("total").textContent = total;
}