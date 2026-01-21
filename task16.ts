// inheritance example
class Person {
    name: string;

    constructor(name: string) {
        this.name = name;
    }
}

class Employee extends Person {
    department: string;

    constructor(name: string, department: string) {
        super(name);
        this.department = department;
    }
    getDetails(): string {
        return `Name: ${this.name}, Department: ${this.department}`;
    }
}

const employee = new Employee("EmpName", "IT");
console.log(employee.getDetails());

// method overriding
class Animal {
    makeSound(): string {
        return "Some generic sound";
    }
}

class Dog extends Animal {
    makeSound(): string {
        return "Woof!";
    }
}

const dog = new Dog();
console.log(dog.makeSound());