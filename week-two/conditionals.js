
//TYPES OF CONTROL FLOW OF STATMENT

/*CONDITIONAL STATEMENT-DECISION MAKING
1. If statement
2.If-else-if-else chain
3.If-else statement
4.nested if statement
5.switch statement
6.Ternary Operator
7. If statement with logical operators in conditions
8.Ternary operator
 */
/*
 Loops iteration/reapting statements
   1.for loop
   2.while loop
   3.do-while loop
   */
 //Exception Handling
 /*
 .Debugging
 .try--catch  */
 /**
  Transfer control
  .return
  .break
  .continue */ 
  //Write if statement, if someone is an adult you allow the to vote
  let age=prompt("please enter your age:");
  age=Number(age);
  isNaN()
  if(isNaN(age)||age<o){
    window.alert('Please enter valid age')
  }
  else{
    if(age >=18){
        window.alert('You are an adult you can vote!')
    }
    window.alert("You are a minor can't vote")
  }
  //SWITCH STATEMENT
  // switch(expression){
  //   case value1:
  //       //write code when expression is === value1 
  //       break
  //   case value2:
  //       //write code when expression=== value2
  //       break
  //   case value3:
  //       //write code when expression=== value3
  //   default:
  //       //write code  non of the code matches          
  // }
  let paymentType =prompt("Enter Pyment Method:(cash,mobile money,bank)")
    switch(paymentType){
    case 'Cash':
       alert("process cash payment on the counter") 
        break;
    case "Mobile Money":
          alert("verify your phone details before delivering") 
        //write code when expression=== value2                              
        break;
    case "Bank":
          alert("confirm before procceding") 
        //write code when expression=== value3
        break;
    default:
          alert("unknow method please check again") 
        //write code  non of the code matches          
  }
  //if wood store in ware house
  //if it funiture display in showroom
  let product=prompt("EnterProduct Type:(wood or funiture")
  switch(product){
    case "wood":
        alert("wood is available") 
        break;
    case "furniture":
        alert("funiture is available")
        break;

    default:
        alert("please enter a valid product type")
        //how to use switch to know if anumber is positive,negative,zero||! a number
  }
  //TERNARY OPERATOR
  // condition
  // ? valueIfTrue
  // : valueIfFalse;
//The above can be written in one line
  let stock= 5
  let message= stock>0
  ?"instock"
  :"out os stock";
  console.log(message);