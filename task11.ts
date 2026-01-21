// typeof usage
let userData={
    id:2,
    name:"myName",
    email: "email@example.com"
}

type UserType = typeof userData // extract type from the value

let newUser: UserType = {
    id: 212,
    name: "myName2",
    email: "myname@example.com"
}

// keyof usage
type UserType2 = {
    id: number,
    name: string,
    email: string
}

type userKeys = keyof UserType2 
// now it will accept only number | string datatype
// it prevents typo in key

// both together
function getValue(obj: typeof userData,key: keyof typeof userData){
    return obj[key];
}