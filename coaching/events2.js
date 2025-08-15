const orderform = document.getElementById("orderform");
orderform.style.backgroundColor ="pink";


const furniture = document.getElementById("furniture");
const customer = document.getElementById("customer");
const total =document.getElementById("total");
const placeOrder =document.getElementById("orderBtn");

function updateTotal(){
   const price = Number(document.getElementById("price").value);
   const quantity = Number(document.getElementById("quantity").value);

   const cost = price * quantity;
   
   total.textContent =`Total: UGX ${cost.toLocaleString()}`;
}
function finishOrder(){
    window.alert("You have passed over me!");
}

quantity.addEventListener("input", updateTotal);
price.addEventListener("input",updateTotal);
placeOrder.addEventListener("mouseover", finishOrder);