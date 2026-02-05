let total = 0;

function addToCart(item, price) {
    const li = document.createElement("li");
    li.textContent = item + " - ₹" + price;
    document.getElementById("cartItems").appendChild(li);
    total += price;
    document.getElementById("total").textContent = total;
}
