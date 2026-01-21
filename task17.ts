abstract class Vehicle {
    abstract startEngine(): void; 

    stopEngine(): void {
        console.log("Engine stopped.");
    }
}

// const myVehicle = new Vehicle(); // Error: Cannot create an object of an abstract class.

class Car extends Vehicle {
    startEngine(): void { // Mandatory to implement 
        console.log("Car engine starts with keys");
    }
}

class Bike extends Vehicle {
    startEngine(): void { // Same abstract method (OVERRIDING)
        console.log("Bike engine starts with kick");
    }
}

const myCar = new Car();
myCar.startEngine();
myCar.stopEngine();

const myBike = new Bike();
myBike.startEngine();
myBike.stopEngine();
