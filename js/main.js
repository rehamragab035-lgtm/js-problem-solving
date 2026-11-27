                                                      /*--JS Problem solving--*/

/*-- (1) -- */
/*var userName = prompt("Enter Your name");
var age = prompt("Enter Your age");
var year = 2026 - age;

var message = " Hello " + userName  + " ! You are " + age + " years old and you were born around " + year ;

console.log(message);*/

/*-- (2) -- */
/*var egp = prompt("Enter amount in EGP");

var usd = egp / 47.22;

var eur = egp / 54.35;

var gbp = egp / 54.35;

var message =  egp  + " EGP = $ "  + usd.toFixed(2) + " USD , € " + eur.toFixed(2) + " EUR , £ " +  gbp.toFixed(2) + " GBP " ;

console.log(message);*/

/*-- (3) -- */

/*var num = Number(prompt(" Enter a number "));
if (num % 2=== 0) {
    console.log(num + " is an even number ");
}
else {
     console.log(num + " is an odd number ");
}*/

/*-- (4) -- */
/*var hour = 14 ;
if (hour <= 11) {
    console.log( " Good afternoon! ");
}
else if (hour <= 17) {
     console.log( " Good morning! ");
}

else {
     console.log( " Good evening! ");
}*/

/*-- (5) -- */

/*var score1 = Number(prompt(" Enter score 1 "));
var score2 = Number(prompt(" Enter score 2 "));
var score3 = Number(prompt(" Enter score 3 "));

var average = ( score1 + score2 + score3 ) / 3 ;
 
if ( average >= 50 ) {
    console.log(" Average: " + average.toFixed(2) + " , Status: Pass");
}
else {
    console.log(" Average: " + average.toFixed(2) + " , Status: Fail");
}*/

/*-- (6) -- */

/*var num1 = Number(prompt(" Enter a first number "));
var num2 = Number(prompt(" Enter a second number "));
var operator = prompt(" Enter operator (+, -, *, /)");

var result;

switch (operator) {
    case "+":
        result = num1 + num2;
        break;
    case "-":
        result = num1 - num2;
        break; case "*":
        result = num1 * num2;
        break;
    case "/":
        result = num1 / num2;
        break;
    default:
        result = "Invalid operator"
}

console.log(num1 + "" + operator + "" + num2 + "=" + result);*/

/*-- (7) -- */

/*var num =  Number(prompt("Enter a  number"));
for (var i = 1; i <= 10; i++) {
    console.log(num + "x" + i + "=" + (num * i));
}*/

/*-- (8) -- */

/*var result = "";
for (var i = 2; i <= 10; i += 2) {
    result = result + i;
}
console.log(result);*/

/*-- (9) -- */

/*var result = 1;
for (var i = 5; i >= 1; i--) {
    result = result * i;
}
console.log(result);*/

/*-- (10) -- */

/*var n = 1;
while (n * n <= 50) {
    n++;
}
console.log(n);*/

/*-- (11) -- */

/*var num1 = Number(prompt("Enter first number"));
var num2 = Number(prompt("Enter second number"));

num1 = num1 + num2;
num2 = num1 - num2;
num1 = num1 - num2;

console.log("After Swapping: num1=" + num1 + " , num2=" + num2);*/

/*-- (12) -- */

/*var age = Number(prompt("Enter your age"));
var answer = prompt("Do you have a ticket? (yes/no)");

var hasTicket = answer === "yes";
var access = age >= 18 || hasTicket;

console.log("Access granted: " + access);*/

/*-- (13) -- */

/*var a = Number(prompt("Enter a"));
var b = Number(prompt("Enter b"));
var c = Number(prompt("Enter c"));

var largest;

if (a > b) {
    if (a > c) {
        largest = a;
    }
    else {
        largest = c;
    }
}
else {
    if (b > c) {
        largest = b;
    }
    else {
        largest = c;
    }
}

console.log("Largest number is: " + largest);*/

/*-- (14) -- */

/*var hours = Number(prompt("Hours worked"));
var rate = Number(prompt("Hourly rate"));
var regular , overtime;

if (hours > 40) {
    regular = 40 * rate;
    overtime = (hours - 40) * rate * 1.5;
}
else {
    regular = hours * rate;
    overtime = 0;
}
 
var total = regular + overtime;
console.log("Regular; $" +  regular + " , Overtime: $" + overtime + " ,  total: $" + total);*/

/*-- (15) -- */

/*var weight = Number(prompt("Weight (Kg)"));
var height = Number(prompt("Height (m)"));

var bmi = weight / (height * height);
var category;
if (bmi < 18.5) {
    category = "Underweight";
}
else if (bmi < 25){
      category = "Normal weight";
}
else if (bmi < 30){
      category = "Over weight";
}
else{
    category = "Obese";
}
console.log("BMI: " + bmi.toFixed(2) + " - " + category)*/

/*-- (16) -- */

/*var amount = Number(prompt("Enter purchase amount"));

var tax = amount * 0.10;
var discount = 0;
 if (amount >100) {
    discount = amount * 0.05;
 }

 var final = amount + tax - discount;
 console.log("Subtotal: $" + amount + " , Tax: $" + tax + " , Discount: $" + discount + " , Final: $" + final);*/

/*-- (17) -- */

/*var operation = Number(prompt("Enter operation  (1: Balance, 2: Withdraw, 3: Deposit)"));
var curentBalance = Number(prompt("Enter current balance"));
switch (operation) {
    case 1:
        console.log("Your balance is: $" + curentBalance);
        break;
        case 2:
            var withdrawAmount = Number(prompt("Enter amount"));
          curentBalance = curentBalance - withdrawAmount ;
          console.log("Withdrew $" + withdrawAmount + " . New balance: $" + curentBalance);
          break;
            case 3:
            var depositAmount = Number(prompt("Enter amount"));
          curentBalance = curentBalance - depositAmount ;
          console.log("Deposited $" + depositAmount + " . New balance: $" + curentBalance);
          break;
          default:
            console.log("Invalid operation");

}*/

/*-- (18) -- */

/*var result = "";
for (var i = 1; i <= 100; i++) {
if (i % 15 === 0){
    result += "FizzBuzz ";
}
else if (i % 3 === 0){
    result += "Fizz ";
}
else if (i % 5 === 0){
    result += "Buzz ";
}
else {
    result += i + " ";
}
}
console.log(result);*/

/*-- (19) -- */

/*var row = Number(prompt("Enter number of row"));
for (var i = 1; i<= row; i++) {
    var line = "";
    for (var j = 1; j <= i; j++){
        line += "*";
    }
    console.log(line)
}*/

/*-- (20) -- */

/*var num = prompt("Enter a number");
var sum = 0;
for(var i = 0; i < num.length; i++) {
    sum = sum + Number(num[i]);
}
console.log("Sum of digits: " + sum);*/































































