let numbers: number[] = [1, 2, 3];
let names: string[] = ["name1", "name2"];

let numbers1: Array<number> = [4,5,6,7];
let names1: Array<string> = ["name3", "name4", "name5"];

let numbers2 = [8, 9, 10];
let names2 = ["name6", "name7"];
numbers2.push(11)
names2.push("name8")

for (var i=0; i<=numbers2.length-1; i++ ){
    console.log(numbers2[i]);
}

for (var i=0; i<=names2.length-1; i++ ){
    console.log(names2[i]);
}

// readonly array
let names3: readonly number[] = [1,2,3,4,5]
// names3.push(6)

// Objects
// const car = {
//     brand: "Hyundai",
//     price: 500,
//     isSuv: false
// }

var users: {
    name: string,
    age: number,
} = {
    name: "User1",
    age: 26,
}
users.name="UserUpdated"
console.log(users)