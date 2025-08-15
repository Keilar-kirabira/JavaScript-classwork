/**what are events?
 * are triggered actions by a user or a browser which can esult into signals, notifications etc
 * 
 * KEYWORDS USED IN EVENTS
 * 1. event listening, click-(buttons are always watching/listening to an event)
 * 2. event handling,   that function which happens after listening and triggering it's called an eventhandler.
 */
// let button = document.getElementById("keilar"); // For selecting the abutton

// button.addEventListener("click", function(){    // this line is for adding a function to the button
//     
//     console.log("You have clicked a button" );
// })// takes two parameters, event and handler


// let price =  document.getElementById("price"). value;
// let quantity= document.getElementById("quantity"). value;
// let total= document.getElementById("total");
// let calcBtn = document.getElementById("calcbtn")

// function updateTotal(){
//     let cost=price * quantity;
//     cost.toLocaleString();
//     total.textcontent = `Total : UGX ${cost} `
//     return;
// }

// calcBtn.addEventListener("click", updateTotal)   // problem: declaring price and cost outside the function

// let total1 = document.getElementById("total");
// let calcBtn1 = document.getElementById("calcBtn");


// function updateTotal() {
//     let price = Number(document.getElementById("price").value);
//     let quantity = Number(document.getElementById("quantity").value);

//     let cost = price * quantity;
//     total.textContent = `Total: UGX ${cost.toLocaleString()}`;
// }

// calcBtn.addEventListener("click",updateTotal);

let orderform = document.getElementById("orderform");
orderform.style.backgroundColor ="grey"


const furniture = document.getElementById("furniture");
const customer = document.getElementById("customer");
const total =document.getElementById("total");
const calcBtn =document.getElementById("calcBtn");

function updateTotal(){
   const price = Number(document.getElementById("price").value);
   const quantity = Number(document.getElementById("quantity").value);

   const cost = price * quantity;
   
   total.textContent =`Total: UGX ${cost.toLocaleString()}`;
}

quantity.addEventListener("input", updateTotal);
price.addEventListener("input", updateTotal);
