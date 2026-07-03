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
