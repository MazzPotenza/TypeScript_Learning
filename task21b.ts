export const firstName: string = "Sample";
export const lastName: string = "User";
export const age: number = 30;

export class SampleClass {
    greet() {
        console.log("Hello from SampleClass!");
    }
}

export interface SampleInterface {
    id: number;
    name: string;
}

export function sampleFunction(): void {
    console.log("This is a sample function.");
}

// arrow function example
export const add = (a: number, b: number): number => {
    return a + b;
}

// multiple exports example 
// export { firstName, lastName, age, SampleClass, SampleInterface, sampleFunction, add };
