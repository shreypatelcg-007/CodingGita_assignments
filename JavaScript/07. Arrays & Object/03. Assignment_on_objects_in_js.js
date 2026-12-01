// SECTION 1: WHAT IS AN OBJECT?


// Q1. Create a book object

let book = {
    title: "The Alchemist",
    author: "Paulo Coelho",
    pages: 208
};

console.log(book);


// Q2. String, number and boolean

let details = {
    name: "Rahul",
    age: 20,
    isStudent: true
};

console.log(details);


// Q3. Person object with different data types

let person = {
    name: "Rahul",
    age: 20,
    isStudent: true,
    hobbies: ["Cricket", "Music", "Reading"],
    address: {
        city: "Delhi",
        pincode: 110001
    }
};

console.log(person);


// Q4. Object with all six types of values

let employee = {
    name: "Amit",
    age: 25,
    isWorking: true,
    skills: ["HTML", "CSS", "JavaScript"],
    address: {
        city: "Mumbai",
        state: "Maharashtra"
    },
    greet: function() {
        return "Hello, I am Amit";
    }
};

console.log(employee);
console.log(employee.greet());


// Q5. Student object with greeting method

let student = {
    name: "Rahul",

    greet: function() {
        return "Hello " + this.name;
    }
};

console.log(student.greet());


// SECTION 2: WHY DO WE NEED OBJECTS?

// Q1. Convert variables into one object

let person2 = {
    name: "Rahul",
    age: 20,
    city: "Delhi"
};

console.log(person2);


// Q2. Product object

let product = {
    name: "Laptop",
    price: 50000,
    availability: true
};

console.log(product);


// Q3. Why objects are better

// Objects store related information together.
// They make code organized, readable and easy to manage.


// Q4. Student and book objects

let student2 = {
    name: "Amit",
    age: 20,
    marks: 85
};

let book2 = {
    title: "JavaScript Basics",
    author: "John",
    pages: 300
};

console.log(student2);
console.log(book2);


// Q5. Convert five car variables into an object

let brand = "Toyota";
let model = "Fortuner";
let color = "Black";
let price = 3500000;
let isAvailable = true;

let car = {
    brand: brand,
    model: model,
    color: color,
    price: price,
    isAvailable: isAvailable
};

console.log(car);



// SECTION 3: CREATING OBJECTS

// Q1. Object literal syntax

let student3 = {
    name: "Rahul",
    age: 20,
    course: "JavaScript"
};

console.log(student3);


// Q2. Empty object using new Object()

let student4 = new Object();

student4.name = "Rahul";
student4.age = 20;
student4.course = "BCA";

console.log(student4);


// Q3. Constructor function for Car

function Car(brand, model) {
    this.brand = brand;
    this.model = model;
}

let car1 = new Car("Toyota", "Fortuner");
let car2 = new Car("Mahindra", "Thar");

console.log(car1);
console.log(car2);


// Q4. Employee using object literal and constructor

let employee1 = {
    name: "Amit",
    age: 25,
    salary: 30000
}; 

function Employee(name, age, salary) {
    this.name = name;
    this.age = age;
    this.salary = salary;
}

let employee2 = new Employee("Amit", 25, 30000);

console.log(employee1);
console.log(employee2);


// Q5. Three students using constructor and array

function Student(name, marks) {
    this.name = name;
    this.marks = marks;
}

let students = [
    new Student("Rahul", 85),
    new Student("Amit", 90),
    new Student("Priya", 95)
];

console.log(students);


// SECTION 4: ACCESSING OBJECT PROPERTIES


// Q1. Access name and age using dot notation

let student5 = {
    name: "Rahul",
    age: 20
};

console.log(student5.name);
console.log(student5.age);


// Q2. Property with space using bracket notation

let student6 = {
    "full name": "Rahul Patel",
    age: 20
};

console.log(student6["full name"]);


// Q3. Property name stored in a variable

let student7 = {
    name: "Rahul",
    age: 20
};

let key = "name";

console.log(student7[key]);


// Q4. Five properties using dot and bracket notation

let student8 = {
    name: "Rahul",
    age: 20,
    city: "Delhi",
    course: "BCA",
    marks: 90
};

// Dot notation
console.log(student8.name);
console.log(student8.age);
console.log(student8.city);
console.log(student8.course);
console.log(student8.marks);

// Bracket notation
console.log(student8["name"]);
console.log(student8["age"]);
console.log(student8["city"]);
console.log(student8["course"]);
console.log(student8["marks"]);


// Q5. Correct and incorrect property access

let student9 = {
    name: "Rahul",
    age: 20
};

let key2 = "name";

// Correct
console.log(student9[key2]);

// Incorrect
console.log(student9.key2);



