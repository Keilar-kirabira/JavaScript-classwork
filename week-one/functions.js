// /*function name(){
//     //write any code here
//     //you can either use return
//     //or
//     //console.log 
// }
// function Name(parameters){
//     //write any code here
//     //you can either use return
//     //or
//     //console.log 
// }
// Name(arguments)*/

// // function addTwoNumbers(){
// //     let x=5;
// //     let y=7;
// //     let sum =x+y;
// //     return sum
// //   //  console.log(sum);

// // }
// // console.log(addTwoNumbers())
// //addTwoNumbers()

// function addTwoNumbers(x,y){
    
//     let sum= x+y;
//     return sum;
// }
// console.log(addTwoNumbers(20,8))
// console.log(addTwoNumbers(10,18))
// console.log(addTwoNumbers(30,8))
// console.log(addTwoNumbers(40,8))

// function SquareNumber(x){
//     return x*x;
// }
// console.log(SquareNumber(2));

// //calculating total cost
// //unitprice means only for one table
// // 2 tables each for350000, so you add transport.m
// function calculateTotalcost(quantity ,unitprice){
// const transportFee=5000
// let subtotalcost =quantity * unitprice
// let total=subtotalcost +transportFee
// return total
// }
// console.log(calculateTotalcost(2,350000));


// 2













// //FUNCTION WITH STRINGS
// //declaring them globally;
// //1.let FirstName="Keilar";
// //2.let LastName="Kirabira";
// //let space=""
// function printFullName(){
//  let FirstName="Keilar";
// let LastName="Kirabira";
// let Space=" "
// let FullName=FirstName+Space+LastName
// return FullName   
// }
// console.log(printFullName())

// //ARRAYS
// /*
// let actions =[]
// function greet(){
//     console.log('hello')
// }
// function calculate(){
//     console.log(1+1);
// }
// function thankYou(){
//     console.log('thank you for using our system')
// }*/
// let actions =[function greet(){
//     console.log('hello')
// },
// function calculate(){
//     console.log(1+1)
// },
// function thankYou(){
//     console.log('thank you for using our system')
// }]
// actions[0]();
// actions[1]();
// actions[2]();
// console.log(actions)


//FUNCTIONS with objects
let unitprice
let quantity
let address
let productname
let transportFee
let vatfee
let paymentMethod
let calculateSubTotal
let calculateunitprice

let order={
    unitprice:500000,
    quantity:3,
    calculateSubTotal:function(){
        return this.unitprice* this.quantity}
}
order.unitprice
order.quantity
order.calculateSubTotal()

let car={
name:"rangerover",
weight:1000,
start:function(){
    return 'vroom'
}
}
car.name
car.weight
car.start()
console.log(car.name+car.weight)

let firstname = "kelsey"

let kato ={
    weight:49,
    age:20,
    firstname:"kato",
    walk: function(){
        return firstname+ "is walking"
    }
}
console.log(kato.walk())
console.log(this)
let babirye ={
    weight:49,
    age:20,
    firstname:"babirye",
    walk:function(){
        return this.firstname+"walking"
    }
}
console.log(babirye.walk())

//no.2 model a user object
//with properties;emailusername,gender
//with methods;login,logout
//create 2 user objects Bob,Alice
//display the properties of the user objects
//call the different methods of the user objects
let Bob={
    emailusername:"bob@gmail.com",
    username:"bob",
    gender:"male",
    //method is like a function
    login: function(){
        return this.username +" has logged in!";
    },
    logout: function(){
        return this.username +" has logged out!"
    }
}
console.log(Bob.login());
console.log(Bob.logout());













