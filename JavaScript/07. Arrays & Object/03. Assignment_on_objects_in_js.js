// SECTION 1: WHAT IS AN OBJECT?


// Q1. 

let book = {
    title: "The Alchemist",
    author: "Paulo Coelho",
    pages: 208
};

console.log(book);


// Q2. 

let details = {
    name: "Rahul",
    age: 20,
    isStudent: true
};

console.log(details);


// Q3. 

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


// Q4. 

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


// Q5. 

let student = {
    name: "Rahul",

    greet: function() {
        return "Hello " + this.name;
    }
};

console.log(student.greet());


// SECTION 2: WHY DO WE NEED OBJECTS?

// Q1. 

let person2 = {
    name: "Rahul",
    age: 20,
    city: "Delhi"
};

console.log(person2);


// Q2. 

let product = {
    name: "Laptop",
    price: 50000,
    availability: true
};

console.log(product);


// Q3. 

// Objects store related information together.
// They make code organized, readable and easy to manage.


// Q4. 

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


// Q5. 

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

// Q1. 

let student3 = {
    name: "Rahul",
    age: 20,
    course: "JavaScript"
};

console.log(student3);


// Q2. 

let student4 = new Object();

student4.name = "Rahul";
student4.age = 20;
student4.course = "BCA";

console.log(student4);


// Q3. 

function Car(brand, model) {
    this.brand = brand;
    this.model = model;
}

let car1 = new Car("Toyota", "Fortuner");
let car2 = new Car("Mahindra", "Thar");

console.log(car1);
console.log(car2);


// Q4. 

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


// Q5. 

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


// Q1. 

let student5 = {
    name: "Rahul",
    age: 20
};

console.log(student5.name);
console.log(student5.age);


// Q2.

let student6 = {
    "full name": "Rahul Patel",
    age: 20
};

console.log(student6["full name"]);


// Q3. 

let student7 = {
    name: "Rahul",
    age: 20
};

let key = "name";

console.log(student7[key]);


// Q4. 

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


// Q5. 

let student9 = {
    name: "Rahul",
    age: 20
};

let key2 = "name";

// Correct
console.log(student9[key2]);

// Incorrect
console.log(student9.key2);

// SECTION 5: ADDING NEW PROPERTIES

// Q1. 

let student10 = {
    name: "Rahul",
    age: 20
};

student10.city = "Delhi";

console.log(student10);


// Q2. 

let student11 = {
    name: "Rahul",
    age: 20
};

student11["full name"] = "Rahul Patel";

console.log(student11);


// Q3. 

let student12 = {};

student12.name = "Rahul";
student12.age = 20;
student12.city = "Delhi";
student12.marks = 90;

console.log(student12);


// Q4. 

let student13 = {
    name: "Rahul"
};

student13.age = 20;
student13["full name"] = "Rahul Patel";

console.log(student13);


// Q5. 

let student14 = {};

student14.name = "Rahul";
student14.age = 20;

student14["home city"] = "Delhi";
student14["total marks"] = 90;

console.log(student14);


// SECTION 6: UPDATING PROPERTY VALUES


// Q1. 

let student15 = {
    name: "Rahul",
    age: 20
};

student15.age = 21;

console.log(student15);


// Q2. 

let student16 = {
    name: "Rahul",
    age: 20,
    city: "Delhi"
};

student16.age = 21;
student16["city"] = "Mumbai";

console.log(student16);


// Q3. 

let student17 = {
    name: "Rahul",
    age: 20,
    marks: 80
};

console.log("Before Update:");
console.log(student17);

student17.age = 21;
student17.marks = 95;

console.log("After Update:");
console.log(student17);


// Q4. 

let student18 = {
    age: 20
};

console.log(student18.age);

student18.age = "Twenty";

console.log(student18.age);


// Q5. 

let student19 = {
    name: "Rahul",
    age: 20,
    city: "Delhi"
};

let newAge = Number(prompt("Enter new age:"));
let newCity = prompt("Enter new city:");

student19.age = newAge;
student19.city = newCity;

console.log(student19);


// SECTION 7: DELETING PROPERTIES

// Q1. 

let student20 = {
    name: "Rahul",
    age: 20,
    city: "Delhi"
};

delete student20.age;

console.log(student20);


// Q2. 

let student21 = {
    name: "Rahul",
    age: 20
};

delete student21.marks;

console.log(student21);


// Q3. 

let student22 = {
    name: "Rahul",
    age: 20,
    city: "Delhi",
    marks: 90
};

delete student22.age;
delete student22.city;

console.log(student22);


// Q4. 

let student23 = {
    name: "Rahul",
    age: 20,
    city: "Delhi"
};

if ("age" in student23) {
    delete student23.age;
}

console.log(student23);


// Q5. 

let student24 = {
    name: "Rahul",
    age: 20
};

delete student24.age;

console.log(student24.age);


// SECTION 8: OBJECTS CAN STORE ANYTHING


// Q1. 

let student25 = {
    name: "Rahul",
    subjects: ["Maths", "English", "Science"]
};

console.log(student25);
console.log(student25.subjects);


// Q2. 

let student26 = {
    name: "Rahul",

    address: {
        city: "Delhi",
        pincode: 110001
    }
};

console.log(student26);


// Q3. 

let product2 = {
    name: "Mobile",
    price: 25000,

    colors: ["Black", "White", "Blue"],

    manufacturer: {
        name: "OnePlus",
        country: "India"
    }
};

console.log(product2);


// Q4. 

let student27 = {
    name: "Rahul",
    age: 20,

    getDetails: function() {
        return "My name is " + this.name + " and my age is " + this.age;
    }
};

console.log(student27.getDetails());


// Q5. 

let person3 = {
    name: "Rahul",
    age: 20,

    hobbies: ["Cricket", "Music"],

    address: {
        city: "Delhi",
        country: "India"
    },

    greet: function() {
        return "Hello " + this.name;
    }
};

console.log(person3.name);
console.log(person3.age);
console.log(person3.hobbies);
console.log(person3.address.city);
console.log(person3.greet());

console.log(person5.getFullName());
console.log(person5.checkAdult());


