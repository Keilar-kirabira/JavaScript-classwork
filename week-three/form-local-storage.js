document.addEventListener("DOMContentLoaded", () => {                       //arrow function
    const form = document.getElementById("orderForm");
    const orderList = document.getElementById("orderList");

    // Load existing orders from localStorage
    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    displayOrders();

    // Form submission event
    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.getElementById("name").value;
        const phone = document.getElementById("phone").value;
        const product = document.getElementById("product").value;
        const quantity = document.getElementById("quantity").value;

        const newOrder = { name, phone, product, quantity };

        // Add order to array & save to localStorage
        orders.push(newOrder);
        localStorage.setItem("orders", JSON.stringify(orders));

        // Refresh list. calls the displayorders()function to update the displayed list with the new order 
        displayOrders();

        // Clear form
        form.reset();
    });

    // Function to display orders
    function displayOrders() {
        orderList.innerHTML = "";
        orders.forEach((order, index) => {
            const li = document.createElement("li");
            li.textContent = `${order.name} - ${order.product} (x${order.quantity}) - ${order.phone}`;
            orderList.appendChild(li);
        });
    }
});
/**
 * DOMContentLoaded is a browser event that fires when the HTML document has been fully loaded and parsed, but before images, stylesheets, and other resources have finished loading un like the load event.
 */