interface UserType {
    id: number,
    name: string,
    age: number
}

interface TeacherType extends UserType {
    subject: string
}

var User : UserType = {
    id: 101,
    name: "Abc",
    age: 23
}

var Teacher : TeacherType = {
    id: 101,
    name: "Abc",
    age: 23,
    subject: "Java"
}

console.log(User);
console.log(Teacher);

type DataType = {name:string, address:string}

var UserA : DataType = {name: "XYZ", address: "XYZ Street"}

var UserB : DataType = {name: "PQR", address: "PQR Street"}