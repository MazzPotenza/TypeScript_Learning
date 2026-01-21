// without partial
// let part: User = {} // show errors of properties
var optionalPart = {};
optionalPart.name = "MyName";
console.log(optionalPart);
// Omit (it will exclude id from the object)
var removePart = {
    name: "ABC",
    email: "abc@example.com"
};
console.log(removePart);
// pick (it select specific key from an object)
var selectPart = {
    name: "XYZ"
};
console.log(selectPart);
// Readonly (it will make properties as readonly means they cant be re assigned)
var fixedPart = {
    id: 1,
    name: "PQR",
    email: "pqr@example.com"
};
// fixedPart.email="new@example.com" // reassigning not allowed bcz of readonly
