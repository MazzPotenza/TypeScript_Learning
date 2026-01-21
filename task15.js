var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
// Public access modifier example in TypeScript
var Animal = /** @class */ (function () {
    function Animal(name) {
        this.name = name;
    }
    Animal.prototype.makeSound = function () {
        console.log("".concat(this.name, " makes a sound."));
    };
    return Animal;
}());
var dog = new Animal("Dog");
console.log(dog.name);
dog.makeSound();
// Private access modifier example in TypeScript
var Car = /** @class */ (function () {
    function Car(speed) {
        this.speed = speed;
    }
    Car.prototype.getSpeed = function () {
        return this.speed;
    };
    Car.prototype.accelerate = function (amount) {
        this.speed += amount;
    };
    Car.prototype.increaseSpeed = function (amount) {
        this.accelerate(amount);
    };
    return Car;
}());
var myCar = new Car(50);
console.log(myCar.getSpeed());
myCar.increaseSpeed(20);
console.log(myCar.getSpeed());
// console.log(myCar.speed); // Error
// Protected access modifier example in TypeScript
var Person = /** @class */ (function () {
    function Person(age) {
        this.age = age;
    }
    return Person;
}());
var Student = /** @class */ (function (_super) {
    __extends(Student, _super);
    function Student() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Student.prototype.getAge = function () {
        return this.age;
    };
    return Student;
}(Person));
var student = new Student(20);
console.log(student.getAge());
// console.log(student.age); // Error
// Readonly access modifier example in TypeScript
var Book = /** @class */ (function () {
    function Book(title) {
        this.title = title;
    }
    return Book;
}());
var myBook = new Book("TypeScript Guide");
console.log(myBook.title);
// myBook.title = "New Title"; // Error
