/**difference between a property and methods of an object
 * properties are data about an object eg weight, height, colour and width.
 * methods are like functions or actions the objects can perform.
 *  * */
//TO SEE PROPERTIES
console.log(document.title);
console.log("my file is connected");
console.log(document.body);
console.log(document.head);
console.log(document.forms);
console.log(document.links);

// //TO SEE METHODS
let heading = document.getElementById("heading")
console.log(heading)
heading.textContent= "WELCOME TO MAYONDO"
heading.style.color= "blue"  // changes text color

let header = document.getElementById("first")
header.innerHTML ="<h2>for good quality products</h2>"

//EVENTS

//MORE DOM METHODS.
// document.getElementsByTagName()     //gets all elements with the given tag(returns html collection- is an array like object in JavaScript that represents a live collection of html elements from the DOM.)
// document.getElementsByClassName()  //gets all elements with the given class
// document.querySelector()   //This works exactly like CSS.  Selects the first element matching a css selector
// document.querySelectorAll  // this captures everthing.  selects all elements matching a css selector(returns a node list)

let subHeading=document.getElementsByTagName("h2")
console.log(subHeading)

// for(i=0;i<4; i++){
//     console.log(i)
// }
for(let i=0; i<subHeading.length;  i++){
    console.log(subHeading[i])
}

let paragraph = document.getElementsByClassName("about")
console.log(paragraph.length)

// // let thirdtitle = document.querySelector("h3") //  selects the first avaiable element


// // let thirdtitle = document.querySelector("#third-title") // it selects an  with 

// // let thirdtitle = document.querySelector(".thirdtitle")



// let headingsArray= document.querySelectorAll ("h2")
// headingsArray[1].className ="container"
// headingsArray[1].id ="sub-headings" 


// let headingsArray= document.querySelectorAll ("h2")
// headingsArray[1].setAttribute("class","container")
// headingsArray[1].setAttribute( "id","sub-headings")
// headingsArray[1].textContent="login"
// headingsArray[1].style.background= "green"



// document.createElement()