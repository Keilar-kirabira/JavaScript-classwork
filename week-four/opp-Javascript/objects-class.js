// Constructor Functions used as blueprints where new creates objects linked to the function's prototype.


// constructor function is a function that constructs our objects or creates them. So the constructor bases on the user class to create a new user object.
// class User {
//    constructor(){

//    }
// }

// var userOne = new User();
/**the "new " keyword creates a new empty object{}
 * sets the value of "this" to be the new empty object
 * calls the constructor method
 */
class User {
    constructor(email,name){
        this.email =email;
        this. name =name;
    }
}
var userOne = new User("keilar@gmail.com","keilar");
var userTwo = new User("kelesy@gmail.com","kelesy");
console.log(userOne);
console.log(userTwo);