function createPhone(color, size, type){
    return{
        color: color,
        size: size,
        type: type,
    
        takePicture: function(){
            return this.type + "  1 + 2 + snap"
        },
        playMusic: function(){
            return this.type + " play + pause"
        },
        ring: function(){
            return this.type + " sound"
        }
    }
}
let phoneOne = createPhone("black", "large", "s24");
let phoneTwo = createPhone("white", "large", "16promax");

console.log("phoneOne:", phoneOne);
console.log(phoneOne.takePicture());
console.log(phoneOne.playMusic());
console.log(phoneOne.ring());

//no.1 Create a function to create a user object 
//no.2 Create three users using the function
//no.3 Logout the properties of each user object
//no.4 Call the methods of each user object

function createUser(name,email,password){
    return{
        name:name,
        email:email,
        password:password,

        logout:function(){
            return this .name+ "good bye"

        }
    }
}
let userOne =createUser("keilar","keilargmail.com",13245678910)
console.log(userOne)
console.log(userOne.logout())//calling the methods

let userTwo =createUser("Kelesy","kelesy@gmail.com",41236790);
console.log(userTwo)
console.log(userTwo.logout())

let userThree =createUser("Babirye","kato@gmail.com",41201777);
console.log(userThree)
console.log(userThree.logout())