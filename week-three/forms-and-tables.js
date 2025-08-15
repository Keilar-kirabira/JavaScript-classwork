const form = document.getElementById("userform");
// const name= document.getElementById("name")
// const email = document.getElementById("email")
// const age= document.getElementById("age")
const tablebody = document.querySelector("#userTable tbody");

form.addEventListener("submit", submitForm);

function submitForm(event) {
    event.preventDefault();// when you put it in your sumbit form js won't sumbitBtn to refresh but it will do its work 
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const age = document.getElementById("age").value;

   //create a new row
   const newRow = document.createElement("tr");
   newRow.innerHTML =`<td>${name}</td>  <td>${email}</td> <td>${age}</td>   `
   //attach to table
   tablebody.appendChild(newRow); 
  form.reset();   //clears the form so that it goes back to normal
}
//  form.addEventListener("submit", sumbitForm())//wrong donot put panthresses when a function is inside another function
