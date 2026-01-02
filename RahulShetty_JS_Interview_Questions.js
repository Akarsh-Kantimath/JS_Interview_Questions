/*
00:21 - Can a JavaScript object hold a function as a property? Explain with an example. //

03:28 - What are anonymous functions in JavaScript? Define their syntax and implementation. //

07:22 - What is the difference between var, const, and let? Explain with an example. //

16:26 - Where are the push, pop, slice, shift, and unshift methods used when accessing array elements? //

23:19 - Is JavaScript Asynchronous? Prove with an example. //

27:53 - What are callback functions in JavaScript? //

38:09 - What are promises in JavaScript? Explain the difference between callback functions and promises with an example. //

49:15 - Create an inheritance relationship between a parent and child class. Invoke the parent constructor from the child class. Create main.js to call parent class methods from a child class object. //

55:21 - From the above code, explain how the super and these keywords help achieve the solution. //

01:00:05 - What is the difference between == and ===? //

01:03:32 - What is the difference between null and undefined in JavaScript? //

01:06:36 - A classic programming interview question that involves using array methods (filter, map, reduce), and JavaScript objects.
*/

//-------------------------------------------------------------------------------------------------------------------------------------
//Can a JavaScript object hold a function as a property? Explain with an example.

const person = {
    name: "Jhon",
    age: 30,
    greet: function () {
        return "I am " + this.name
    }
}
console.log(person.name);
console.log(person.greet());
console.log("*****1");

//-------------------------------------------------------------------------------------------------------------------------------------
//What are anonymous functions in JavaScript? Define their syntax and implementation.

function sayHello() {
    return "Hello, I am the world";
}
const helloMessage = sayHello();
console.log(helloMessage);

//anonymous function are those function without the names
const greet = function (name) {
    return "hello, I am " + name;
}
console.log(greet);
console.log("*****2");
//----------------------------------------------------------------------------------------------------------------------------------------

//What is the difference between var, const, and let? Explain with an example.

//'var' is function-scoped or globally-scoped and can be re-declared and updated.
function varExample() {
    var x = 1;
    if (true) {
        var x = 2;
        console.log(x);
    }
    console.log(x);
}
varExample();
console.log("*****3");

//'let' is block-scoped and can be updated but not re-declared within the same scope
function letExample() {
    let x = 1;
    if (true) {
        let x = 2;
        var y = 3;
        console.log(x); //2
    }
    console.log(y); //3
    console.log(x); //1
}
letExample();
console.log("*****4");

//'const' is block-scoped and cannot be updates or re-declared
function constExample() {
    const x = 1;
    if (true) {
        const x = 2;
        console.log(x);
    }
    console.log(x);
}
constExample();
console.log("*****5");
//-----------------------------------------------------------------------------------------------------------------------------

//Where are the push, pop, slice, shift, and unshift methods used when accessing array elements?

const fruits = ["Apple", "Banana", "Cherry", "Date"];

//Access elements by index
console.log(fruits[2]);

//Add element to the end of the array
fruits.push("Elachi");
console.log(fruits);

//Remove the last element from the array
fruits.pop();
console.log(fruits);

//Add elements to the beginning of the array
fruits.unshift("Zero");
console.log(fruits);

//Remove the first element from thr array
fruits.shift();
console.log(fruits);

//Find the index of an element
const index = fruits.indexOf("Banana");
console.log(index);

//Remove an element by index
const vehicles = ["Maruti", "BMW", "Audi", "Porshe", "RR", "Enfild", "Java", "KTM"];
vehicles.splice(1, 3);
console.log(vehicles); // [ 'Maruti', 'RR', 'Enfild', 'Java', 'KTM' ]
vehicles.splice(3);
console.log(vehicles); // ['Maruti', 'RR', 'Enfiled']

//to get the subString
let day = "Thursday";
let subDay = day.slice(1, 3); //hu
console.log(subDay);

//Interate over the array
fruits.forEach((fruit, index) => {
    console.log(`${index} : ${fruit}`);
    /* 
    0 : Apple
    1 : Banana
    2 : Cherry
    3 : Date
    */
})
console.log("*****6");
//---------------------------------------------------------------------------------------------------------------------------------

//Is JavaScript Asynchronous? Prove with an example.
console.log("Hi, I am 1st program");
console.log("Hi, I am 2nd program");
console.log("Hi, I am 3rd program");
console.log("Hi, I am 4th program");
setTimeout(() => console.log("Hi, I am 5th program"), 2000)
console.log("Hi, I am 6th program");
console.log("*****7")
//----------------------------------------------------------------------------------------------------------------------------------------

// What are callback functions in JavaScript? 
/* A callback function is a function that is passed as an argument to another function and is executed after some operation has been completed.
Callback are often used for asynchronous operations */

//with callback function, promises we can handle asynchronous operations.

// callback function
function fetchData(callback) {
    setTimeout(() => {
        console.log("*****8");
        console.log("Data fetched");
        const data = "sample data";
        callback(data);
    }, 2000)

}

function processData(data) {
    console.log("processing :", data);
}

function modifyData(data) {
    console.log("Modifying :", data);
}

fetchData(processData);
fetchData(modifyData);

console.log("*****9");


//with callback function, promises we can handle asynchronous operations.

// promises
function fetchdata1() {
    return new Promise((resolve, reject) => { //There are three promises resolve, pending, reject
        setTimeout(() => {
            console.log("*****10")
            console.log("Data fetched 1");
            const data1 = 0;
            if (0 > 1) {
                resolve(data1);
            } else {
                reject(" it's less than or equal to 1 ");
            }

        }, 2000)
    });
}

fetchdata1().then(function (data1) {
    console.log("Processing 1 :", data1) // Processing 1 : data1_value
})
    .catch(function (err) {
        console.log("Error :", err); // Error : data is less than or equal to 1
    });

// const data = await fetchdata1().catch(function(err){
//     console.log("Error :", err)
// })
// console.log("Processing :", data)

//---------------------------------------------------------------------------------------------------------------------------------------------

// Create an inheritance relationship between a parent and child class. Invoke the parent constructor from the child class. Create main.js to call parent class methods from a child class object.

/* check the main.js file along with person.js and student.js */

//----------------------------------------------------------------------------------------------------------------------------------------------

//What is the difference between == and ===?

//with == typeOf variable is neglected, only it validates the is the same character present or not
console.log("*****11")
console.log(5 == "5"); //true
//with === along with variable character comparision, it also checks the variables typeOf as well
console.log(5 === "5"); //flase
console.log("*****12");

//-------------------------------------------------------------------------------------------------------------------------------------------------

// What is the difference between null and undefined in JavaScript?
let a = null;
console.log(a); //null
console.log(typeof (a));

let b;
console.log(b); //undefined
console.log(typeof (b));

//------------------------------------------------------------------------------------------------------------------------------------------------

/* Create an array of objects representing students with their names and scores, and get the below result with optimized solution.
1. Filter students who passed the exam (score > 36).
2. Update passed students' names to uppercase.
3. Total of all passing students.
*/

const students = [{ name: "Alice", score: 25 },
{ name: "Bob", score: 55 },
{ name: "Charlie", score: 65 },
{ name: "David", score: 35 },
{ name: "Eve", score: 75 }
]

const passedStudents = students.filter(student => student.score >= 36);
console.log(passedStudents);

const nameToUpperCase = passedStudents.map(student => (student.name).toUpperCase());
console.log(nameToUpperCase);

let sum = 0;
const totalPassingScore = passedStudents.reduce(function (acc, student) {
    acc = acc + student.score
    return acc;
}, 0);
console.log(totalPassingScore);