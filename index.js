     //Assissgnment 1
   //Question 1
alert("Welcome to our website!");
    //Question 2
alert ("Error! Please enter a valid password.");
    //Question 3
alert("Welcome to JS Land...\nHappy Coding!");
    //Question 4
alert("Welcome to JS Land...");
alert("Happy Coding!\nPrevent this page from creating additional dialogs.");
    //Question 5
alert("Welcome to my website");
    //Question 6
alert("Script in Head");
   //Question 7
alert("Script in Body");
   //Question 8
alert("Script Inside Html");
   //Question 9
alert("Script After Html");

//Assignment 2
    //Question 1
    var userName;
    //Question 2
    var myName = "Muhammad Huzaifa Khan";
alert(myName);
    //Question 3
var message;
var message = "Hello World";
alert(message);
    //Question 4
var name = "Muhammad Huzaifa Khan";
var age = "15 years old";
var course = "Smit";
var institute = "Web and Mobile Application Development";
alert(name);
alert(age);
alert(course);
alert(institute);
     //Question 5
var pizza = "PIZZA\nPIZZ\nPIZ\nPI\nP";
alert(pizza);
    //Question 6
var email = "huzaifakhan@example.com";
alert("My email address is " + email);
    //Question 7
var book = "A smarter way to learn JavaScript";
alert("I am trying to learn from the book " + book);
    //Question 8
document.write("Yah! I can write HTML content through JavaScript");
var design = "▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬";
alert(design);
document.write(design);
   //Assignment 3
   //Question 1
var age = +prompt("Enter your age:");
alert("You are " + age + " years old");
   //Question 2
var visitcount = +prompt("Enter your visit count:");
alert("You have visited this site " + visitcount + " times");
    //Question 3
var birthYear = +prompt("Enter your birth year:");
document.write("My birth year is " + birthYear + "<br>" + "Data type of my declared variable is number");
   //Question 4
var visitorName = +prompt("Enter your name:");
var productTitle = +prompt("Enter your product title:");
var quantity = +prompt("Enter your quantity:");
document.write(visitorName + " ordered " + quantity + " " + productTitle + " on XYZ Clothing store");
   

//Assignment 4
    //Question 1
var firstName = +prompt("Enter your first name:");
var age = +prompt("Enter your age:");
var city = +prompt("Enter your city name:");
document.write("Name: " + firstName + "<br>");
document.write("Age: " + age + "<br>");
document.write("City: " + city + "<br>");
    //Question 2
//Legal Variable Names
var name = "huzaifa";
var _age = 15;
var $price = 100;
var myName = "Huzaifa Khan";
var user123;

//Illegal Variable Names
// var 123user;
// var my-name;
// var var;
// var user name;
// var @email;

document.write("<h1>Legal Variable Names</h1>");
document.write("<p>Name: " + name + "</p>");
document.write("<p>Age: " + _age + "</p>");
document.write("<p>Price: " + $price + "</p>");
document.write("<p>My Name: " + myName + "</p>");
document.write("<p>User ID: " + user123 + "</p>");

document.write("<h1>Illegal Variable Names</h1>");
document.write("<p>123user: Invalid variable name</p>");
document.write("<p>my-name: Invalid variable name</p>");
document.write("<p>var: Invalid variable name</p>");
document.write("<p>user name: Invalid variable name</p>");
document.write("<p>@email: Invalid variable name</p>");
   //Question 3
document.write("<h1>Rules for naming JS variables</h1>");
document.write("<p>Variable names can only contain letters, numbers,$, and _.</p>");
document.write("<p>Variable names must begin with a letter,$, or _.</p>");
document.write("<p>Variable names are case sensitive.</p>");
document.write("<p>Variable names should not be JS keywords.</p>");
   //Assignment 5
   //Question 1
var num1 = 15;
var num2 = 5;
let sum = num1 + num2;
document.write("First Number: " + num1 + "<br>");
document.write("Second Number: " + num2 + "<br>");
document.write("Sum: " + sum + "<br>");
   //Question 2
var num1 = 15;
var num2 = 5;

document.write("First Number: " + num1 + "<br>");
document.write("Second Number: " + num2 + "<br>");

document.write("Addition: " + (num1 + num2) + "<br>");
document.write("Subtraction: " + (num1 - num2) + "<br>");
document.write("Multiplication: " + (num1 * num2) + "<br>");
document.write("Division: " + (num1 / num2) + "<br>");
document.write("Modulus: " + (num1 % num2) + "<br>");
   //Question 3
let number;
document.write("Value after variable declaration is: " + number + "<br>");
number = 5;
document.write("Initial value: " + number + "<br>");
number++;
document.write("Value after increment is: " + number + "<br>");
number += 7;
document.write("Value after addition is: " + number + "<br>");
number--;
document.write("Value after decrement is: " + number + "<br>");
document.write("The remainder is: "+(number % 3));
     //Question 4
var ticketPrice = 600;
var numberOfTickets = 5;
var totalCost = ticketPrice * numberOfTickets;
document.write("Total cost to buy " + numberOfTickets + " tickets to a movie is " + totalCost + " PKR");
    //Question 5
var number = +prompt("Enter a number to show its multiplication table:");
document.write("Multiplication Table of " + number + "<br>");
for (var i = 1; i <= 10; i++) {
    document.write(number + " x " + i + " = " + (number * i) + "<br>");
}
   //Question 6
var celsius = +prompt("Enter temperature in Celsius:");
var fahrenheit = (celsius * 9/5) + 32;
document.write(celsius + "°C is " + fahrenheit + "°F<br>");
var fahrenheitInput = +prompt("Enter temperature in Fahrenheit:");
var celsiusConverted = (fahrenheitInput - 32) * 5/9;
document.write(fahrenheitInput + "°F is " + celsiusConverted + "°C");
   //Question 7
var priceItem1 = 650;
var priceItem2 = 100;
var quantityItem1 = 3;
var quantityItem2 = 7;
var shippingCharges = 100;

let totalCost = (priceItem1 * quantityItem1) + (priceItem2 * quantityItem2) + shippingCharges;
document.write("<h1>Shopping Cart</h1>");
document.write("Price of item 1 is " + priceItem1 + "<br>");
document.write("Quantity of item 1 is " + quantityItem1 + "<br>");
document.write("Price of item 2 is " + priceItem2 + "<br>");
document.write("Quantity of item 2 is " + quantityItem2 + "<br>");
document.write("Shipping Charges " + shippingCharges + "<br><br>");
document.write("Total cost of your order is " + totalCost);
   //Question 8
var totalMarks = 980;
var obtainedMarks = +prompt("Enter your obtained marks:");
var percentage = (obtainedMarks / totalMarks) * 100;
document.write("Percentage: " + percentage + "%");
document.write("<h1>Marks Sheet</h1>");
document.write("Total Marks: " + totalMarks + "<br>");
document.write("Marks Obtained: " + obtainedMarks + "<br>");
document.write("Percentage: " + percentage + "%<br>");
  //Question 9
var usDollars = 10;
var saudiRiyals = 25;
var totalInPKR = (usDollars * 104.80) + (saudiRiyals * 28);
document.write("<h1>Currency in PKR</h1>");
document.write("Total Currency in PKR: " + totalInPKR);
   //Question 10
var number = 8;
let result = ((number + 5) * 10) / 2;
document.write("initial number: " + number + "<br>");
document.write("Final result: " + result);
   //Question 11
var currentYear = 2023;
var birthYear = +prompt("Enter your birth year:");
var age = currentYear - birthYear;
document.write("<h1>Age Calculator</h1>");
document.write("Current Year: " + currentYear + "<br>");
document.write("Birth Year: " + birthYear + "<br>");
document.write("they are either " + age + " years old or " + (age - 1) + " years old");
   //Assignment 6
   //Question 1
let a = 10;
document.write("The value of a is: " + a + "<br>");
document.write("The value of ++a is: " + (++a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");
document.write("The value of a++ is: " + (a++) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");
document.write("The value of --a is: " + (--a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");
document.write("The value of a-- is: " + (a--) + "<br>");
document.write("Now the value of a is: " + a );

   //Question 2
let a = 2;
let b = 1;

let result = --a - --b + ++b + b--;

document.write("a is: " + a + "<br>");
document.write("b is: " + b + "<br>");

document.write("Result is: " + result + "<br><br>");
document.write("Explanation</br><br><b>");
document.write("a = "+ a + "<br>");
document.write("b = "+ b + "<br>");
document.write("--a = "+ (--a) + "<br>");
document.write("--a - --b = "+ (--a - --b) + "<br>");
document.write("--a - --b + ++b = "+ (--a - --b + ++b) + "<br>");
document.write("--a - --b + ++b + b-- = "+ (--a - --b + ++b + b--) + "<br>");
  //Question 3
let name = +prompt("Enter your name:");
document.write("Hello " + name + "! Welcome to JavaScriptt.");
   //Question 4
let sub1 = prompt("Enter name of first subject:");
let sub2 = prompt("Enter name of second subject:");
let sub3 = prompt("Enter name of third subject:");
let totalMarks = 100;
let marks1 = +prompt("Enter obtained marks for " + sub1 + ":");
let marks2 = +prompt("Enter obtained marks for " + sub2 + ":");
let marks3 = +prompt("Enter obtained marks for " + sub3 + ":");

let totalObtainedMarks = marks1 + marks2 + marks3;
let percentage1 = (marks1 / totalMarks) * 100;
let percentage2 = (marks2 / totalMarks) * 100;
let percentage3 = (marks3 / totalMarks) * 100;
let overallPercentage = (totalObtainedMarks / (totalMarks * 3)) * 100;

document.write("<table border='1'>");
document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>");
document.write("<tr><td>" + sub1 + "</td><td>" + totalMarks + "</td><td>" + marks1 + "</td><td>" + percentage1.toFixed(2) + "%</td></tr>");
document.write("<tr><td>" + sub2 + "</td><td>" + totalMarks + "</td><td>" + marks2 + "</td><td>" + percentage2.toFixed(2) + "%</td></tr>");
document.write("<tr><td>" + sub3 + "</td><td>" + totalMarks + "</td><td>" + marks3 + "</td><td>" + percentage3.toFixed(2) + "%</td></tr>");
document.write("<tr><th>Total</th><th>" + (totalMarks * 3) + "</th><th>" + totalObtainedMarks + "</th><th>" + overallPercentage.toFixed(2) + "%</th></tr>");
   //Assignment 9-10
   //Question 1
var city = +prompt("Enter your city name:");
if (city.toLowerCase()==="Karachi"){
alert("Welcome to city of Lights:");
} 
    //Question 2
var gender = +prompt("Enter your gender:");
if (gender.toLowerCase()==="male"){
alert("Good Morning Sir");
}
if (gender.toLowerCase()==="female"){
alert("Good Morning Ma'am");
}
   //Question 3
var color = +prompt("Enter the color of traffic signal:");
if (color.toLowerCase()==="red"){
alert("Stop");
}
if (color.toLowerCase()==="yellow"){
alert("Ready to Stop");
}
if (color.toLowerCase()==="green"){
alert("Go");
}
   //Question 4
var fuel = +prompt("Enter remaining fuel in car (in litres):");
if (fuel < 0.25){
alert("Please refill the fuel in your car");
}
  //Question 5
var a = 4;
if (++a === 5){
alert("given condition for variable a is true");
}
var b = 82;
if (b++ === 83){
alert("given condition for variable b is true");
}
var c = 12;
if (c++ === 13){
alert("condition 1 is true");
}
if (c === 13){
alert("condition 2 is true");
}
if (++c < 14){
alert("condition 3 is true");
}
if(c === 14){
alert("condition 4 is true");
}
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost){
alert("The cost equals");
}
if (true){
alert("True");
}
if (false){
alert("False");
}
   //Question 6
var marks1 = +prompt("Enter marks obtained in subject 1:");
var marks2 = +prompt("Enter marks obtained in subject 2:");
var marks3 = +prompt("Enter marks obtained in subject 3:");
var totalMarks = +prompt("Enter total marks:");
var obtainedMarks = marks1 + marks2 + marks3;
var percentage = (obtainedMarks / totalMarks) * 100;
var grade, remarks;
if (percentage >= 80) {
    grade = "A-one";}
    if (percentage >= 70) {
    grade = "A";}
    if (percentage >= 60) {
    grade = "B";}
    if (percentage < 60) {
    grade = "Fail";}
document.write("<h1>Marks Sheet</h1>");
document.write("Total Marks: " + totalMarks + "<br>");
document.write("Marks Obtained: " + obtainedMarks + "<br>");
document.write("Percentage: " + percentage.toFixed(2) + "%<br>");
document.write("Grade: " + grade + "<br>");
document.write("Remarks: " + remarks + "<br>");
   //Question 7
var secretNumber = 7;
var userGuess = +prompt("Guess the secret number (between 1 and 10):");
if (userGuess === secretNumber) {
    alert("Bingo! Correct answer.");
} else if (userGuess === secretNumber + 1 || userGuess === secretNumber - 1) {
    alert("Close enough to the correct answer.");
}
else {
    alert("Try again!");
}
   //Question 8
   var number = +prompt("Enter a number to check if it is divisible by 3:");
if (number % 3 === 0) {
    alert(number + " is divisible by 3.");
} else {
    alert(number + " is not divisible by 3.");
}
var number = +prompt("Enter a number to check if it is even or odd:");
if (number % 2 === 0) {
    alert(number + " is an even number.");
} else {
    alert(number + " is an odd number.");
}
var temperature = +prompt("Enter the temperature:");
if (temperature > 40) {
    alert("It is too hot outside.");
} else if (temperature > 30) {
    alert("The weather today is normal.");
} else if (temperature > 20) {
    alert("Today's weather is cool.");
} else if (temperature > 10) {
    alert("OMG! Today's weather is so cool.");
}else if("It is very cool Today.");
    //Question 9
let num1 = parseFloat(prompt("Enter first number:"));
let num2 = parseFloat(prompt("Enter second number:"));
let op = prompt("Enter operation (+, -, *, /, %):");

if (op == "+") {
    alert("Result = " + (num1 + num2));
}

if (op == "-") {
    alert("Result = " + (num1 - num2));
}

if (op == "*") {
    alert("Result = " + (num1 * num2));
}

if (op == "/") {
    if (num2 != 0) {
        alert("Result = " + (num1 / num2));
    } else {
        alert("Error! Division by zero is not allowed.");
    }
}

if (op == "%") {
    if (num2 != 0) {
        alert("Result = " + (num1 % num2));
    } else {
        alert("Error! Modulus by zero is not allowed.");
    }
}
   //Assissgment 11-13
   //Question 1
   let ch = prompt("Enter a single character:");
let code = ch.charCodeAt(0);

if (code >= 48 && code <= 57) {
    alert("It is a number.");
} else if (code >= 65 && code <= 90) {
    alert("It is an uppercase letter.");
} else if (code >= 97 && code <= 122) {
    alert("It is a lowercase letter.");
} else {
    alert("Invalid input.");
}
  //Question 2
let num1 = parseInt(prompt("Enter first integer:"));
let num2 = parseInt(prompt("Enter second integer:"));

if (num1 > num2) {
    alert(num1 + " is larger.");
} else if (num2 > num1) {
    alert(num2 + " is larger.");
} else {
    alert("Both integers are equal.");
}
  //Question 3
  let num = parseFloat(prompt("Enter a number:"));

if (num > 0) {
    alert("The number is positive.");
} else if (num < 0) {
    alert("The number is negative.");
} else {
    alert("The number is zero.");
}
  //Question 4
let ch = prompt("Enter a single character:");

if (
    ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u" ||
    ch === "A" || ch === "E" || ch === "I" || ch === "O" || ch === "U"
) {
    alert(true);
} else {
    alert(false);
}
  //Question 5
  let correctPassword = "admin123";
let userPassword = prompt("Enter your password:");

if (userPassword === "") {
    alert("Please enter your password");
} else if (userPassword === correctPassword) {
    alert("Correct! The password you entered matches the original password.");
} else {
    alert("Incorrect password");
}
 //Question 6
 var greeting;
var hour = 13;

if (hour < 18) {
    greeting = "Good day";
} else {
    greeting = "Good evening";
}

alert(greeting);
  //Question 7
  let time = parseInt(prompt("Enter time in 24-hour format (e.g. 1900):"));

if (time >= 0 && time < 1200) {
    alert("Good Morning!");
} else if (time >= 1200 && time < 1700) {
    alert("Good Afternoon!");
} else if (time >= 1700 && time < 2100) {
    alert("Good Evening!");
} else if (time >= 2100 && time <= 2359) {
    alert("Good Night!");
} else {
    alert("Invalid time entered.");
}