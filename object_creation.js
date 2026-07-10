// Object Creation in JavaScript
// There are several ways to create objects in JavaScript. Here are some of the most common methods:

// 1. Object Literals       
let person1 = {
    name: "John",
    age: 30,
    city: "New York",
    isActive: true
};  
console.log(person1);
console.log("Name: " + person1.name);
console.log("Age: " + person1.age);
console.log("City: " + person1.city);
console.log("Is Active: " + person1.isActive);

// 2. Using the Object() Constructor
let person2 = new Object();
person2.name = "Jane";
person2.age = 25;
person2.city = "Los Angeles";
person2.isActive = false;
console.log(person2);
console.log("Name: " + person2.name);
console.log("Age: " + person2.age);
console.log("City: " + person2.city);
console.log("Is Active: " + person2.isActive);

// 3. Using a Constructor Function
function Person(name, age, city, isActive) {
    this.name = name;
    this.age = age;
    this.city = city;
    this.isActive = isActive;
}
let person3 = new Person("Bob", 35, "Chicago", true);
console.log(person3);
console.log("Name: " + person3.name);
console.log("Age: " + person3.age);
console.log("City: " + person3.city);
console.log("Is Active: " + person3.isActive);

// 4. Using Object.create()
let personProto = {
    greet: function() {
        console.log("Hello, my name is " + this.name);
    }
};
let person4 = Object.create(personProto);
person4.name = "Alice";
person4.age = 28;
person4.city = "San Francisco";
console.log(person4);
console.log("Name: " + person4.name);
console.log("Age: " + person4.age);
console.log("City: " + person4.city);
person4.greet();

// 5. Using ES6 Classes
class PersonClass {
    constructor(name, age, city, isActive) {
        this.name = name;
        this.age = age;
        this.city = city;
        this.isActive = isActive;
    }   
}
let person5 = new PersonClass("Charlie", 40, "Seattle", false);
console.log(person5);
console.log("Name: " + person5.name);
console.log("Age: " + person5.age);
console.log("City: " + person5.city);
console.log("Is Active: " + person5.isActive);

let Emp1 = {id: 101, name: "John", salary: 50000,isActive: true,SkillSet:["JavaScript","React","Node.js"],Address:{city:"New York",state:"NY",zip:10001}};
console.log(Emp1);
console.log("ID: " + Emp1.id);
console.log("Name: " + Emp1.name);
console.log("Salary: " + Emp1.salary);
console.log("Is Active: " + Emp1.isActive);
console.log("Skill Set: " + Emp1.SkillSet.join(", "));
console.log("Address: " + Emp1.Address.city + ", " + Emp1.Address.state + " " + Emp1.Address.zip);
Emp1.SkillSet.push("TypeScript");
console.log("Updated Skill Set: " + Emp1.SkillSet.join(", "));
Emp1.SkillSet.forEach(skill=>console.log("Skill: " + skill));

// create array of objects

let Emp1 = {
    id: 101,
    name: "John",
    salary: 50000,
    isActive: true,
    SkillSet: ["JavaScript", "React", "Node.js"],
    Address: { city: "New York", state: "NY", zip: 10001 }
};

let Emp2 = {
    id: 102,
    name: "Alice",
    salary: 55000,
    isActive: true,
    SkillSet: ["Python", "Django", "SQL"],
    Address: { city: "Chicago", state: "IL", zip: 60601 }
};

let Emp3 = {
    id: 103,
    name: "Michael",
    salary: 62000,
    isActive: false,
    SkillSet: ["Java", "Spring Boot", "MySQL"],
    Address: { city: "Dallas", state: "TX", zip: 75201 }
};

let Emp4 = {
    id: 104,
    name: "Sophia",
    salary: 58000,
    isActive: true,
    SkillSet: ["HTML", "CSS", "JavaScript"],
    Address: { city: "Los Angeles", state: "CA", zip: 90001 }
};

let Emp5 = {
    id: 105,
    name: "David",
    salary: 70000,
    isActive: true,
    SkillSet: ["C#", ".NET", "Azure"],
    Address: { city: "Seattle", state: "WA", zip: 98101 }
};

let Emp6 = {
    id: 106,
    name: "Emma",
    salary: 65000,
    isActive: false,
    SkillSet: ["React", "Redux", "TypeScript"],
    Address: { city: "Boston", state: "MA", zip: 2108 }
};

let Emp7 = {
    id: 107,
    name: "James",
    salary: 72000,
    isActive: true,
    SkillSet: ["Go", "Docker", "Kubernetes"],
    Address: { city: "Austin", state: "TX", zip: 73301 }
};

let Emp8 = {
    id: 108,
    name: "Olivia",
    salary: 60000,
    isActive: true,
    SkillSet: ["Angular", "TypeScript", "Firebase"],
    Address: { city: "Miami", state: "FL", zip: 33101 }
};

let Emp9 = {
    id: 109,
    name: "William",
    salary: 68000,
    isActive: false,
    SkillSet: ["PHP", "Laravel", "MongoDB"],
    Address: { city: "Phoenix", state: "AZ", zip: 85001 }
};

let Emp10 = {
    id: 110,
    name: "Charlotte",
    salary: 75000,
    isActive: true,
    SkillSet: ["Node.js", "Express", "MongoDB"],
    Address: { city: "San Francisco", state: "CA", zip: 94101 }
};

