/*Task 1
Imagine you are building an online store. Create three variables for a product name, its price, and its category (e.g., "Electronics"). Use a template literal to output: "New Arrival: [productName] ([category]) is now on sale for €[price]."*/

// 1. Create the variables
const productName = "Noise-Cancelling Headphones";
//const price = 149.99;
//const category = "Electronics";

// 2. Use a template literal to create the output string
//const announcement = `New Arrival: ${productName} (${category}) is now on sale for €${price}.`;

// 3. Output the result
//console.log(announcement);

/*
Task 2
Create a string variable with the text: "JavaScript is super fun!"
•	Output its total length
•	Output the first character using [] notation
•	Output the last character using [] notation and the .length property
*/

const textString = "JavaScript is super fun!";

console.log("The length is: " + textString.length);
console.log(textString[0]);
console.log(textString[textString.length - 1]);

/*
Task 3
Create a variable called userEmail with the value " JoHn.Doe@Gmail.com " (note the spaces and mixed case).
•	Chain methods to remove the leading and trailing spaces and convert the email to all lowercase letters (standard email format).
*/

const userEmail = " JoHn.Doe@Gmail.com ";

const cleanMail = userEmail.trim().toLowerCase();

console.log(cleanMail);

/*
Task 4
Create a function declaration that calculates a product’s final price. It has three parameters: the product’s original price, and a fixed discount amount, and tax added.
Call the function with the arguments 100 for original price, 20 for the fixed discount, and 20% for tax added.
*/

function finalPrice(originalPrice, fixedDiscount, taxAdded) {

    const discountedPrice = originalPrice - fixedDiscount;

    const taxAmount = discountedPrice * (taxAdded / 100);

    return discountedPrice + taxAmount;

}

const resultPrice = finalPrice(100, 20, 20);

console.log("The final price is: " + resultPrice);

/*
Task 5
Create a variable called currentSpeed and set it to 0.
•	You step on the gas: use a compound assignment operator to increase speed by 30.
•	You hit a turbo boost pad: use a compound assignment operator to multiply the speed by 3.
•	You hit a small bump: use the decrement operator to reduce speed by 1.
•	Output the final speed to the console.
*/

let currentSpeed = 0;

currentSpeed += 30;

currentSpeed *= 3;

currentSpeed--;

console.log("The current speed is: " + currentSpeed);


/*
Task 6
Write a function declaration that takes two parameters which represent the grade average and the attendance percentage, and checks if the student qualifies (grades 80 or higher AND attendance over 90). 
Call the function with argument values of 85 and 95.
Output appropriate success and failure messages to the console.
*/

function checking(avgGrade, attendance) {
    if (avgGrade > 80 & attendance > 90)
        return "passed";
    else
        return "failed";
}

const resultStudent = checking(85, 95);

console.log("The student " + resultStudent);

/*
Task 7
Create a new <h3> heading with the text "My Favourite Links". Append it to the body of a linked web page.
*/

/*
const newHeading = document.createElement('h3');

newHeading.textContent = "My Favourite Links";

document.body.appendChild(newHeading);*/

console.log("This cod of DOM only works in browser1");

/*
Task 8
In a linked HTML file, add a new <h2> tag with an ID of "sub-heading".
Use JavaScript to change its text to "Updated via JS" and change its colour to blue.
*/

/*
document.body.innerHTML = '<h2 id="sub-heading">Original Text</h2>';

const myHeading = document.getElementById('sub-heading');


myHeading.textContent = "Updated via JS";


myHeading.style.color = "blue";*/

console.log("This cod of DOM only works in browser2");

/*
Task 9
Assume your JavaScript file is linked to an HTML web page. The web page has a <div> tag with an id of “paraText” and some sample text.
The page also has two buttons labelled "Turn Green" and "Turn Red."
•	Write an event handler function for the "Turn Green" button so that, when clicked, it will change the background colour of the <div> to green.
•	Write an event handler function for the "Turn Red" button so that, when clicked, it will change the background colour of the <div> to red.
*/

/*
document.body.innerHTML = `<div id="paraText" style="padding: 20px; border: 1px solid black;">Sample text</div>
<br>
<button id="btnGreen">Turn Green</button>
<button id="btnRed">Turn Red</button>
`;

const myDiv = document.getElementById("paraText");
const greenButton = document.getElementById("btnGreen");
const redButton = document.getElementById("btnRed");

greenButton.addEventListener("click", function () {
    myDiv.style.backgroundColor = "green";
});

redButton.addEventListener("click", function () {
    myDiv.style.backgroundColor = "red";
});*/

console.log("This cod of DOM only works in browser3");

/*
Task 10
Create an object called objProduct with sample properties for name, price, and category. Use object destructuring to:
- Extract all properties to individual variables
- Extract only name and price, with price renamed to productPrice
- Output the extracted values to the console.
*/

const objProduct = {
    name: "Iphone 17 Pro",
    price: 1300,
    category: "Electronic"
};

const {name, price, category} = objProduct;

console.log("The extraxted data are: ", name, price, category);

{
const { name, price: productPrice } = objProduct;

console.log("price renamed:", productPrice);
console.log("Name:", name);
}

/*
Task 11
Create an array called arrWorkWeek containing the strings "Monday", "Tuesday", "Wednesday", "Thursday", and "Friday".
•	Log the length of the work week to the console.
•	Use destructuring to extract "Monday" and "Wednesday" into variables, while skipping over "Tuesday".
*/


const arrWorkWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];


console.log("Week days:", arrWorkWeek.length);


const [monday, , wednesday] = arrWorkWeek;


console.log("Day 1:", monday);    
console.log("Day 3:", wednesday); 

/*
Task 12
Your JavaScript code contains the following array of objects:
const cart = [
    { item: "Laptop", price: 800, quantity: 1 },
    { item: "Monitor", price: 150, quantity: 2 },
    { item: "Mouse", price: 20, quantity: 5 }
];
Write a .forEach() loop that calculates the total cost for each line item (price multiplied by quantity). Output a string like: "You bought [quantity] x [item] for a total of $[total]".
*/

const cart = [
    { item: "Laptop", price: 800, quantity: 1 },
    { item: "Monitor", price: 150, quantity: 2 },
    { item: "Mouse", price: 20, quantity: 5 }
];


cart.forEach(product => {
    
    const total = product.price * product.quantity;

    
    console.log(`You bought ${product.quantity} x ${product.item} for a total of $${total}`);
});
