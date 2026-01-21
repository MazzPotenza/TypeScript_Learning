// partial
interface User {
    id: number,
    name: string,
    email: string
}

// without partial
// let part: User = {} // show errors of properties

let optionalPart: Partial<User> = {}

optionalPart.name= "MyName"

console.log(optionalPart);


// Omit (it will exclude id from the object)
let removePart: Omit<User, 'id'> = {
    name: "ABC",
    email: "abc@example.com"
}

console.log(removePart);

// pick (it select specific key from an object)
let selectPart: Pick<User, 'name'> ={
    name: "XYZ"
}

console.log(selectPart);

// Readonly (it will make properties as readonly means they cant be re assigned)
let fixedPart: Readonly<User> = {
    id: 1,
    name: "PQR",
    email: "pqr@example.com"
}

// fixedPart.email="new@example.com" // reassigning not allowed bcz of readonly