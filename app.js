// Chapter 5 – Math Expressions (Practice)

// Q1
document.write(`Question 1 <br>`);
document.write(`Basic Calculation <br>`);

var num_1 = +prompt('Type first value');
var num_2 = +prompt('Type second value');

var addNum = `The result of adding ${num_1} and ${num_2} comes out to be ${num_1 + num_2} <br>`;
document.write(addNum);

// Q2 (a)
document.write(`<br> Question 2 <br>`);
document.write(`Different Operations <br>`);

var num_3 = prompt('Enter another number');
var num_4 = prompt('Enter one more number');

var subNUm = `After subtraction of ${num_3} from ${num_4}, answer is ${num_3 - num_4} <br>`;
document.write(subNUm);

// Q2 (b)
var num_5 = prompt('Provide a value');
var num_6 = prompt('Provide second value');

var MultiplyNUm = `Multiplying ${num_5} with ${num_6} gives ${num_5 * num_6} <br>`;
document.write(MultiplyNUm);

// Q2 (c)
var num_7 = prompt('Enter a number for division');
var num_8 = prompt('Enter divisor');

var divideNUm = `Division result of ${num_7} by ${num_8} is ${num_7 / num_8} <br>`;
document.write(divideNUm);

// Q3
document.write(`<br>Question 3 <br>`);

var a;
document.write(`Variable value right after declaration is ${a} <br>`);

a = 5;
document.write(`After assigning value, variable contains ${a} <br>`);

a++;
document.write(`Value after increment becomes ${a} <br>`);

a += 7;
document.write(`After adding 7, new value is ${a} <br>`);

a--;
document.write(`After decrement, value changes to ${a} <br>`);

a %= 3;
document.write(`After modulus operation with 3, remainder is ${a} <br>`);

// Q4
document.write(`<br>Question 4 <br>`);

var ticket_price = 600;
ticket_price *= 5;

document.write(`Buying 5 tickets will cost you ${ticket_price} PKR <br>`);

// Q5
document.write(`<br>Question 5 <br>`);
document.write(`Multiplication Table of 4 <br>`);

var table = 4;
document.write(`${table} x 1 = ${table * 1} <br>`);
document.write(`${table} x 2 = ${table * 2} <br>`);
document.write(`${table} x 3 = ${table * 3} <br>`);
document.write(`${table} x 4 = ${table * 4} <br>`);
document.write(`${table} x 5 = ${table * 5} <br>`);
document.write(`${table} x 6 = ${table * 6} <br>`);
document.write(`${table} x 7 = ${table * 7} <br>`);
document.write(`${table} x 8 = ${table * 8} <br>`);
document.write(`${table} x 9 = ${table * 9} <br>`);
document.write(`${table} x 10 = ${table * 10} <br>`);

// Q6
document.write(`<br>Question 6 <br>`);
document.write(`Temperature Conversion <br>`);

var celsiusValue = prompt('Enter temperature in Celsius');
var Fahrenheit = (celsiusValue * 9 / 5) + 32;

document.write(`Temperature ${celsiusValue}°C converts to ${Fahrenheit}°F <br>`);

var Fahrenheit = prompt('Enter temperature in Fahrenheit');
var celsius = (Fahrenheit - 32) * 5 / 9;

document.write(`Temperature ${Fahrenheit}°F converts to ${celsius}°C <br>`);

// Q7
document.write(`<br>Question 7 <br>`);
document.write(`Shopping Summary <br>`);

var item_1 = 650;
var Quantity_of_item_1 = 3;
var item_2 = 100;
var Quantity_of_item_2 = 7;
var shipping_charges = 100;

document.write(`Item 1 price: ${item_1} <br>`);
document.write(`Item 1 quantity: ${Quantity_of_item_1} <br>`);
document.write(`Item 2 price: ${item_2} <br>`);
document.write(`Item 2 quantity: ${Quantity_of_item_2} <br>`);
document.write(`Delivery charges: ${shipping_charges} <br>`);

document.write(`Final bill amount is ${(item_1 * Quantity_of_item_1) + (item_2 * Quantity_of_item_2) + shipping_charges} <br>`);

// Q8
document.write(`<br>Question 8 <br>`);
document.write(`Result Sheet <br>`);

var Total_marks = prompt(`Enter total marks`);
document.write(`Total Marks: ${Total_marks} <br>`);

var Obtain_marks = prompt(`Enter obtained marks`);
document.write(`Marks Obtained: ${Obtain_marks} <br>`);

var percentage = (Obtain_marks / Total_marks) * 100;
document.write(`Your percentage score is ${percentage}% <br>`);

// Q9
document.write(`<br>Question 9 <br>`);
document.write(`Money Exchange <br>`);

var us_dollor = prompt(`Enter amount in US Dollars`);

var us_dollor_to_PKR = us_dollor * 280;
var us_dollor_to_Riyal = us_dollor * 3.75;

document.write(`${us_dollor} USD equals ${us_dollor_to_PKR} PKR and ${us_dollor_to_Riyal} SAR <br>`);

// Q10
document.write(`<br>Question 10 <br>`);
document.write(`Number Calculation <br>`);

var numb = prompt(`Enter any number`);
var calculation = numb + 5 * 10 / 2;

document.write(`After performing all steps, final value is ${numb} <br>`);

// Q11
document.write(`<br>Question 11 <br>`);
document.write(`Age Finder <br>`);

var Birth_year = prompt(`Enter your birth year`);
document.write(`Birth year entered: ${Birth_year} <br>`);

var today_year = prompt(`Enter current year`);
document.write(`Current year entered: ${today_year} <br>`);

var your_calculated_age = today_year - Birth_year;
document.write(`Your calculated age is ${your_calculated_age} <br>`);

// Q12
document.write(`<br>Question 12 <br>`);
document.write(`Circle Calculations <br>`);

var complete_circle_size = prompt('Enter diameter of the circle');
var radius = complete_circle_size / 2;

var circumference = 2 * 3.142 * radius;
radius = radius * radius;

var area_of_circle = 3.142 * radius;

document.write(`<br> Diameter entered: ${complete_circle_size}`);
document.write(`<br> Radius of circle: ${radius}`);
document.write(`<br> Circle circumference: ${circumference}`);
document.write(`<br> Area of circle: ${area_of_circle} <br>`);

// Q13
document.write(`<br>Question 13 <br>`);
document.write(`Lifetime Snack Estimator <br>`);

var favbicuite = prompt(`Enter your favorite snack`);
var currentAge = prompt(`Enter your current age`);
var estimateAge = prompt(`Enter expected age limit`);
var amount_of_per_day = prompt(`How many snacks you eat daily`);

var calc = (estimateAge - currentAge) * amount_of_per_day;

document.write(`Your favorite snack is ${favbicuite} <br>`);
document.write(`Based on estimation, you will need ${calc} snacks in future`);
