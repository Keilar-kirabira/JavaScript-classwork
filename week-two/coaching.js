/*findout the difference between function declaration and function expressions */
//a.function declaration
/*
function greet() {
  console.log("Hello!");
}*/
//1.use function keyword, followed by the function's name
//2.It's hoisted, meaning you can call it before or after it's defined in your code.
function showName(){
    console.log("keilar");
}
showName();

calculate();
function calculate(){
    console.log(2+3);
}

greet();
function greet(){
    console.log("Goodmorning keilar")
}
/*
b.FUNCTION EXPRESSION
1.create a function and assign it to avariable.
2.not hoisted(must be declared before use)- you can only call it after it's defined.
3. can named or anonymous
4. stored in avariable, so it follows variable scoping rules.
 */
const welcome= function  greet(){
    console.log("hello Keilar")
}
welcome();

const math= function subtract(){
    console.log(20-5);
} 
math();
const weather= function(){
   /*function call*/ console.log("its cold");

}
weather();
// creating a template literal
const weather2= function(weatherCondition){
      console.log(`It's ${weatherCondition}`);
}
weather2("cold")
weather2("sunny")
/*

2.What are the limitations of using function expressions over functiondeclarations 
-No hoisting like function declarations, you must define them before calling

3.Advantages of function expressions over function declarations
*/