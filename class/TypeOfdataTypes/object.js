// Object Literal
let user = {
    name: "Ganesh",
    age: 21,
    email: "gm983468@gmail.com",
    city: "Sangli",
    isLogin: true,
    lastLoginDate: ["Mon", "Tue"],
    "Full name": "Ganesh Mali"
};

// Accessing object properties
console.log("User object:", user);
console.log("Age:", user.age);
console.log("Last login dates:", user.lastLoginDate);
console.log("Full Name:", user["Full name"]);

// Updating object property
user.email = "gm9834@gmail.com";
console.log("Updated Email:", user.email);

// Freezing the object
Object.freeze(user);

// This change will NOT work because object is frozen
user.email = "ganeshmali005@gmail.com";
console.log("Email after freeze:", user.email);

// -------------------------------
// Symbol Example
const mysql = Symbol("JS");

let myObj1 = {
    [mysql]: "1"
};

console.log("Object with Symbol key:", myObj1);
console.log("Type of myObj1:", typeof myObj1);

// Access Symbol value
console.log("Symbol value:", myObj1[mysql]);

// -------------------------------
// Adding methods to object
user.greeting = function () {
    console.log("Hello JS");
};

user.greetingWithName = function () {
    console.log(`Hello ${this.name}`);
};

// Calling methods
user.greeting();
user.greetingWithName();

// Printing final object
console.log("Final User Object:", user);
