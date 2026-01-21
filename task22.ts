// Basic try..catch example
function divide(a: number, b: number): number {
    try {
        return a / b;
    } catch (error) {
        console.error("Error: ", error);
        return NaN;
    }
}

console.log(divide(10, 2));
console.log(divide(10, 0));

// Typed error handling
function parseJSON(jsonString: string): object | null {
    try {
        return JSON.parse(jsonString);
    } catch (error) {
        if (error instanceof SyntaxError) {
            console.error("Syntax Error: Invalid JSON format.");
        } else {
            console.error("Unknown Error: ", error);
        }
        return null;
    }
}

console.log(parseJSON('{"name": "abcd", "age": 30}'));
console.log(parseJSON('Invalid JSON String'));

// Custom error class
class CustomError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "CustomError";
    }
}

function riskyOperation() {
    let randomNum = Math.random();
    if (randomNum < 0.5) {
        throw new CustomError("Random number is less than 0.5");
    }
    console.log("Operation completed successfully.");
}

try {
    riskyOperation();
} catch (error) {
    if (error instanceof CustomError) {
        console.error("Custom Error: ", error.message);
    } else {
        console.error("Unknown Error: ", error);
    }
}
