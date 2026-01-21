enum Roles {
    Admin = "ADMIN",
    User = "USER",
    Guest = "GUEST"
}

var UserWithRoles : Roles = Roles.Admin

console.log(UserWithRoles);

const AppUsers = {
    name: "userName",
    role: Roles.User
}

console.log(AppUsers);

// type assertions
const addOrConcat = (input1: number, input2: number, input3: 'add' | 'concat'): number | string => {
    if (input3 === 'add') {
        return input1 + input2;
    }
    return '' + input1 + input2
}

let myValue: string = addOrConcat(10,5,'concat') as string
let myValue1 = addOrConcat(10,5,'add')

console.log(myValue);
console.log(myValue1);