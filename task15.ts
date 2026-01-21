// Public access modifier example in TypeScript
class Animal {
    public name: string;

    constructor(name: string) {
        this.name = name;
    }
    public makeSound(): void {
        console.log(`${this.name} makes a sound.`);
    }
}
const dog = new Animal("Dog");
console.log(dog.name);
dog.makeSound();

// Private access modifier example in TypeScript
class Car {
    private speed: number;

    constructor(speed: number) {
        this.speed = speed;
    }

    public getSpeed(): number {
        return this.speed;
    }
    private accelerate(amount: number): void {
        this.speed += amount;
    }
    public increaseSpeed(amount: number): void {
        this.accelerate(amount);
    }
}
const myCar = new Car(50);
console.log(myCar.getSpeed());
myCar.increaseSpeed(20);
console.log(myCar.getSpeed());
// console.log(myCar.speed); // Error

// Protected access modifier example in TypeScript
class Person {
    protected age: number;

    constructor(age: number) {
        this.age = age;
    }
}
class Student extends Person {
    public getAge(): number {
        return this.age;
    }
}
const student = new Student(20);
console.log(student.getAge());
// console.log(student.age); // Error

// Readonly access modifier example in TypeScript
class Book {
    public readonly title: string;

    constructor(title: string) {
        this.title = title;
    }
}
const myBook = new Book("TypeScript Guide");
console.log(myBook.title);
// myBook.title = "New Title"; // Error