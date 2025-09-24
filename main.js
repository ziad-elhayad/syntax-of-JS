
// 1)
// var num = window.prompt('enter a number');
// console.log(num);
// ---------------------------------------------------------------------------------
// 2)
// var num = window.prompt('enter a number');
// if(num%3==0 && num%4==0){
//     console.log('Yes');
// }else{
//     console.log('No')
// }
// --------------------------------------------------------------------------------------------
// 3)
// var num1 = window.prompt('enter number 1')
// var num2 = window.prompt('enter number 2')
// if(num1>num2){
//     console.log( 'Max is : ' , num1)
// }else if(num2>num1){
//     console.log('max is :' , num2)
// }else{
//     console.log('number' , num1 , '=' , 'number' , num2)
// } 
// ------------------------------------------------------------------------------------------------
// 4)
//    var num = window.prompt('enter number to check neg or pos');
//    if(num<0){
//     console.log('number ' , num , ' is negative')

//    }
//    else{
//     console.log('number ' , num , ' is positive')
//    }

//    --------------------------------------------------------------------------------------------------
// 5)
// var num1 = window.prompt('enter number 1')
// var num2 = window.prompt('enter number 2')
// var num3 = window.prompt('enter number 3')
// //find max
// if(num1 > num2 && num1 > num3){
//     console.log('the max num is' , num1)
// }
// else if(num2 >num3 && num2 >num1)
// {
//         console.log('the max num is' , num2)
// }
// else {
//         console.log('the max num is' , num3)
// }
// //find min
// if(num1 < num2 && num1 < num3){
//     console.log('the min num is' , num1)
// }
// else if(num2 <num3 && num2 <num1)
// {
//         console.log('the min num is' , num2)
// }
// else {
//         console.log('the min num is' , num3)
// }
// -----------------------------------------------------------------------------------------------------
//6)
// var num = window.prompt('enter number')
// if(num%2==0){
//     console.log('the number is even')
// }else{
//        console.log('the number is odd')
// }
//  ---------------------------------------------------------------------------------------------------------------
//7)
// var char=window.prompt('enter a char')
// if(char==='a'|| char==='o' || char ==='u' || char ==='e' || char ==='e'){
//     console.log('the char is vowel')
// }else{
//       console.log('the char is Consonant')
// }
// ---------------------------------------------------------------------------------------------------------------------
//8)
// var num = window.prompt('enter number');
// for(let i=1 ; i<=num ; i++){
//     console.log(i);
// }
//-----------------------------------------------------------------------------------------------------------------------------
//9)
//  var num = window.prompt('enter number');
//  for(var i =1 ; i <=12 ; i++){
//     console.log((num*i));
//  }
//10)
//  var num = window.prompt('enter number');
//  for (var i =1 ; i<=num ;i++){
//     if(i % 2 == 0){
//         console.log(i);
//     }
//  }
//  ----------------------------------------------------------------------------------------------------------------------------
//11)
// var base =window.prompt('enter base number')
// var exponent = window.prompt('enter exponent')
// var result = 1;
// for(var i = 1; i <= exponent ; i++){
//  result = result*base;   
// }
// console.log(result);
//---------------------------------------------------------------------------------------------------------------
//12)
// var s1 = window.prompt('Enter Marks of subject 1: ')
// var s2 = window.prompt('Enter Marks of subject 2: ')
// var s3 = window.prompt('Enter Marks of subject 3: ')
// var s4 = window.prompt('Enter Marks of subject 4: ')
// var s5 = window.prompt('Enter Marks of subject 5: ')
// let total = s1+s2+s3+s4+s5;
// var avg = total / 5;
// var percentage = (total / 500) * 100
// console.log(total) 
// console.log(avg)
// console.log(percentage)
//---------------------------------------------------------------------------------------------------------------------
//13)
    // var month = window.prompt("Enter month number :");
    // let days;
    // if (month == 1 || month == 3 || month == 5 || month == 7 || month == 8 || month == 10 || month == 12) {
    //   days = 31;
    // } else if (month == 4 || month == 6 || month == 9 || month == 11) {
    //   days = 30;
    // } else if (month == 2) {
    //   days = 28; 
    // } else {
    //   days = "Invalid month number!";
    // }
    // console.log("days in Month: " +days);
//-------------------------------------------------------------------------------------------------------------------------
//14)

// var physics = window.prompt("Enter marks of Physics: ");
// var chemistry = window.prompt("Enter marks of Chemistry: ");
// var biology = window.prompt("Enter marks of Biology: ");
// var mathematics = window.prompt("Enter marks of Mathematics: ");
// var computer = window.prompt("Enter marks of Computer: ");
// var total = physics + chemistry + biology + mathematics + computer;
// var percentage = (total / 500) * 100;
// var grade;
// if (percentage >= 90) {
//   grade = "A";
// } else if (percentage >= 80) {
//   grade = "B";
// } else if (percentage >= 70) {
//   grade = "C";
// } else if (percentage >= 60) {
//   grade = "D";
// } else if (percentage >= 40) {
//   grade = "E";
// } else {
//   grade = "F";
// }
// console.log("Total Marks: " + total);
// console.log("Percentage: " + percentage + "%");
// console.log("Grade: " + grade);
//--------------------------------------------------------------------------------------------------------------
//-----------------------------------switch cases --------------------------------------------------------
//1)
// var month = window.prompt("Enter month number (1-12): ");
// var days;

// switch (month) {
//   case 1: case 3: case 5: case 7: case 8: case 10: case 12:
//     days = 31;
//     break;
//   case 4: case 6: case 9: case 11:
//     days = 30;
//     break;
//   case 2:
//     days = 28;
//     break;
//   default:
//     days = "Invalid month number!";
// }
// console.log("days in Month: " + days);
//------------------------------------------------------------------------------------------------------------
//2)
// var ch = window.prompt("Enter an alphabet: ").toLowerCase();
// var result;

// switch (ch) {
//   case "a":
//   case "e":
//   case "i":
//   case "o":
//   case "u":
//     result = "Vowel";
//     break;
//   default:
//     result = "Consonant";
// }
// console.log("Character is: " + result);
//------------------------------------------------------------------------------------------------------------
//3)
// var num1 = window.prompt("Enter first number: ");
// var num2 = window.prompt("Enter second number: ");
// var result;
// switch (true) {
//   case (num1 > num2):
//     result = num1 + " is Maximum";
//     break;
//   case (num2 > num1):
//     result = num2 + " is Maximum";
//     break;
//   default:
//     result = "Both numbers are Equal";
// }
// console.log(result);
//------------------------------------------------------------------------------------------------------------

//4)
// var num = parseInt(window.prompt("Enter a number: "));
// var result;

// switch (true) {
//   case (num > 0):
//     result = "Positive";
//     break;
//   case (num < 0):
//     result = "Negative";
//     break;
//   default:
//     result = "Zero";
// }

// console.log("Number is: " + result);
//---------------------------------------------------------------------------------------------------
//5)
// var num1 = window.prompt("Enter first number: ");
// var num2 = window.prompt("Enter second number: ");
// var operator = window.prompt("Enter operator :");
// var result;

// switch (operator) {
//   case "+":
//     result = num1 + num2;
//     break;
//   case "-":
//     result = num1 - num2;
//     break;
//   case "*":
//     result = num1 * num2;
//     break;
//   case "/":
//     if (num2 == 0) {
//       result = "Error! Division by zero.";
//     } else {
//       result = num1 / num2;
//     }
//     break;
//   default:
//     result = "Invalid operator!";
// }
// console.log("Result: " + result);
