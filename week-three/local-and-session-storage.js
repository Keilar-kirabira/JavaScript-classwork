/**
 * WEB STORAGE API OBJECTS
 * window.localStorage and window.sessionStorage
 * 
 * LocalStorage;
 * web storage feature that allows you to store data in a user's browser persistently.
 * Session Storage;
 * stores data temporarily.
 *
 * Both store strings as key-value pairs
 */
//Basic Methods
// localStorage
// Store data
localStorage.setItem("username", "Keilar");

// Retrieve data
let name1 = localStorage.getItem("username");
console.log(name1); // Output: Keilar

// Remove a specific item
localStorage.removeItem("username");

// Clear all data
localStorage.clear();



//sessionStorage
// Store data
sessionStorage.setItem("username", "Kelesy");

// Retrieve data
let name2 = sessionStorage.getItem("username");
console.log(name2); // Output: Kelesy

// Remove a specific item
sessionStorage.removeItem("username");

// Clear all data in this tab's session
sessionStorage.clear();


/**
 * local storage cannot store objects directly;
 *  you need to convert them to strings using JSON.stringify() and parse them back with JSON.parse()
 */
let user = { name: "Michelle", age: 19 ,maritalstatus:"single"};
localStorage.setItem("user", JSON.stringify(user));

//retriving data
let retrievedUser = JSON.parse(localStorage.getItem("user"));
console.log(retrievedUser.name); // Output: Michelle
console.log(retrievedUser.age);
console.log(retrievedUser.maritalstatus);