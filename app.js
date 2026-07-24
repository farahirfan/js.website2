// This is my first question
// Q1: City name input
// var city = prompt("Enter your city name:");
// if (city === "Karachi") {
//     alert("Welcome to city of lights");
// }

// // This is my second question
// // Q2: Gender input
// var gender = prompt("Enter your gender:");
// if (gender === "male") {
//     alert("Good Morning Sir");
// } else if (gender === "female") {
//     alert("Good Morning Ma'am");
// }

// // This is my third question
// // Q3: Traffic signal
// var signal = prompt("Enter traffic signal color:");
// if (signal === "Red") {
//     alert("Must Stop");
// } else if (signal === "Yellow") {
//     alert("Ready to move");
// } else if (signal === "Green") {
//     alert("Move now");
// }

// // This is my fourth question
// // Q4: Fuel check
// var fuel = +prompt("Enter remaining fuel in litres:");
// if (fuel < 0.25) {
//     alert("Please refill the fuel in your car");
// }

// // This is my fifth question
// // Q5: Condition checks
// var a = 4;
// if (++a === 5) {
//     alert("given condition for variable a is true");
// }

// var b = 82;
// if (b++ === 83) {
//     alert("given condition for variable b is true");
// }

// var c = 12;
// if (c++ === 13) {
//     alert("condition 1 is true");
// }
// if (c === 13) {
//     alert("condition 2 is true");
// }
// if (++c < 14) {
//     alert("condition 3 is true");
// }
// if (c === 14) {
//     alert("condition 4 is true");
// }

// var materialCost = 20000;
// var laborCost = 2000;
// var totalCost = materialCost + laborCost;
// if (totalCost === laborCost + materialCost) {
//     alert("The cost equals");
// }

// if (true) {
//     alert("True");
// }
// if (false) {
//     alert("False");
// }

// if ("car" < "cat") {
//     alert("car is smaller than cat");
// }

// // This is my sixth question
// // Q6: Marks sheet
// var sub1 = +prompt("Enter marks of subject 1:");
// var sub2 = +prompt("Enter marks of subject 2:");
// var sub3 = +prompt("Enter marks of subject 3:");
// var totalMarks = +prompt("Enter total marks:");
// var obtained = sub1 + sub2 + sub3;
// var percentage = (obtained / totalMarks) * 100;
// var grade, remarks;

// if (percentage >= 80) {
//     grade = "A-one"; remarks = "Excellent";
// } else if (percentage >= 70) {
//     grade = "A"; remarks = "Good";
// } else if (percentage >= 60) {
//     grade = "B"; remarks = "You need to improve";
// } else {
//     grade = "Fail"; remarks = "Sorry";
// }

// document.write("<h2>Marks Sheet</h2>");
// document.write("Total marks: " + totalMarks + "<br>");
// document.write("Marks obtained: " + obtained + "<br>");
// document.write("Percentage: " + percentage + "%<br>");
// document.write("Grade: " + grade + "<br>");
// document.write("Remarks: " + remarks + "<br>");

// // This is my seventh question
// // Q7: Guess game
// var secret = 7;
// var guess = +prompt("Guess the secret number (1-10):");
// if (guess === secret) {
//     alert("Bingo! Correct answer");
// } else if (guess + 1 === secret) {
//     alert("Close enough to the correct answer");
// }

// // This is my eighth question
// // Q8: Divisible by 3
// var num = +prompt("Enter a number:");
// if (num % 3 === 0) {
//     alert("Number is divisible by 3");
// }

// // This is my ninth question
// // Q9: Even or Odd
// var number = +prompt("Enter a number:");
// if (number % 2 === 0) {
//     alert("Even number");
// } else {
//     alert("Odd number");
// }

// // This is my tenth question
// // Q10: Temperature check
// var temp = +prompt("Enter temperature:");
// if (temp > 40) {
//     alert("It is too hot outside.");
// } else if (temp > 30) {
//     alert("The Weather today is Normal.");
// } else if (temp > 20) {
//     alert("Today's Weather is cool.");
// } else if (temp > 10) {
//     alert("OMG! Today's weather is so Cool.");
// }

// // This is my eleventh question
// // Q11: Simple Calculator
// var firstNum = +prompt("Enter first number:");
// var secondNum = +prompt("Enter second number:");
// var operation = prompt("Enter operation (+, -, *, /, %):");
// var result;

// if (operation === "+") {
//     result = firstNum + secondNum;
// } else if (operation === "-") {
//     result = firstNum - secondNum;
// } else if (operation === "*") {
//     result = firstNum * secondNum;
// } else if (operation === "/") {
//     result = firstNum / secondNum;
// } else if (operation === "%") {
//     result = firstNum % secondNum;
// }

// alert("Result: " + result);












// This is question 1
// Check whether input is number, uppercase or lowercase
// var char = prompt("Enter a character:");
// if (!isNaN(char)) {
//     console.log("Number");
// } else if (char >= 'A' && char <= 'Z') {
//     console.log("Uppercase letter");
// } else if (char >= 'a' && char <= 'z') {
//     console.log("Lowercase letter");
// } else {
//     console.log("Other character");
// }

// // This is question 2
// // Compare two integers
// var num1 = +prompt("Enter first integer:");
// var num2 = +prompt("Enter second integer:");
// if (num1 > num2) {
//     console.log("Larger number is: " + num1);
// } else if (num2 > num1) {
//     console.log("Larger number is: " + num2);
// } else {
//     console.log("Both numbers are equal");
// }

// // This is question 3
// // Check positive, negative or zero
// var number = +prompt("Enter a number:");
// if (number > 0) {
//     console.log("Positive");
// } else if (number < 0) {
//     console.log("Negative");
// } else {
//     console.log("Zero");
// }

// // This is question 4
// // Check if character is vowel
// var ch = prompt("Enter a single character:");
// if (ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u' ||
//     ch === 'A' || ch === 'E' || ch === 'I' || ch === 'O' || ch === 'U') {
//     console.log(true);
// } else {
//     console.log(false);
// }

// // This is question 5
// // Password validation
// var correctPassword = "abc123";
// var userPassword = prompt("Enter your password:");
// if (!userPassword) {
//     console.log("Please enter your password");
// } else if (userPassword === correctPassword) {
//     console.log("Correct! The password you entered matches the original password");
// } else {
//     console.log("Incorrect password");
// }

// // This is question 6
// // Fixing if/else statement
// var greeting;
// var hour = 13;
// if (hour < 18) {
//     greeting = "Good day";
// } else {
//     greeting = "Good evening";
// }
// console.log(greeting);

// // This is question 7
// // Time-based greeting
// var time = +prompt("Enter time in 24-hour format (e.g. 1900):");
// if (time >= 0 && time < 1200) {
//     console.log("Good morning!");
// } else if (time >= 1200 && time < 1700) {
//     console.log("Good afternoon!");
// } else if (time >= 1700 && time < 2100) {
//     console.log("Good evening!");
// } else if (time >= 2100 && time <= 2359) {
//     console.log("Good night!");
// } else {
//     console.log("Invalid time format");
// }















// Chapter 10 (if statements)

// Q1
// var city = "Karachi";
// if (city === "Karachi") {
//   console.log("The City OF Lights");
// }

// // Q2
// if (x === y) {
//   var z = prompt("Enter value of z?");
//   var newVar = z;
// }

// // Q3
// if (ZipCode === "10010") {
//   alert("Karachi");
// } else {
//   alert("Please write correct city");
// }

// // Q4
// var x = 1;
// if (x === 1) {
//   x = 2;
// }


// // Chapter 11 (Comparison Operators)

// // Q1
// if (a != b) {}

// // Q2
// if (x >= y) {}

// // Q3
// var num = 5;
// if (num != 10) {
//   num = 10;
// }

// // Q4
// if (5 != 10) {
//   alert("Congratulations!");
// }

// // Q5
// var firstName = prompt("Enter your first name");
// if (firstName != "farah") {
//   alert("No match");
// }


// // Chapter 12 (if ... else / else if)

// // Q1
// if (x >= y) {
//   alert("x is greater or equal");
// } else {
//   alert("x is smaller");
// }

// // Q2 (Marksheet)
// var marks = prompt("Enter your marks");
// var percentage = (marks / 100) * 100;

// if (percentage >= 80) {
//   alert("Grade A");
// } else if (percentage >= 60) {
//   alert("Grade B");
// } else if (percentage >= 40) {
//   alert("Grade C");
// } else {
//   alert("Fail");
// }

// // Q3
// if (a === 10) {
//   alert("a is 10");
// } else {
//   alert("The correct value of a is " + a);
// }

// // Q4
// var city = prompt("Enter your city");
// if (city === "Karachi") {
//   alert("It is Karachi");
// } else if (city === "Lahore") {
//   alert("It is Lahore");
// } else {
//   alert("Different city");
// }


// // Chapter 13 (Testing sets of conditions)

// // Q1
// if (a === b && c === d) {}

// // Q2
// if (a === b || c !== d) {}

// // Q3
// if ((name === "Hamza" || name === "Anas") && age < 60) {}

// // Q4
// var num1 = 5;
// var num2 = 10;
// if (num1 < num2 || num1 > num2) {
//   alert("Condition true");
// }

// // Q5
// var firstName = "Farah";
// var lastName = "irfan";

// var userFirst = prompt("Enter your first name");
// var userLast = prompt("Enter your last name");

// if (userFirst === firstName && userLast === lastName) {
//   alert("Names match!");
// }


// // Chapter 14 (Nested if statements)

// // Q1
// var password = prompt("Enter password");
// if (password !== "") {
//   if (password.length <= 5) {
//     alert("Password must be greater than 5");
//   } else {
//     alert("OK");
//   }
// }

// // Q2
// if (a === 1) {
//   if (c === "Max") {
//     alert("OK");
//   }
// }

// // Q3
// if (a === 1 && c === "Max") {
//   alert("OK");
// }

// // Q4
// var x = 5;
// var y = 5;

// if (x === y) {
//   if (x <= y) {
//     alert("Condition passed!");
//   }
// }





// ALL DONE