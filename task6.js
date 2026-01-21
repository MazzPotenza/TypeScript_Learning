var Roles;
(function (Roles) {
    Roles["Admin"] = "ADMIN";
    Roles["User"] = "USER";
    Roles["Guest"] = "GUEST";
})(Roles || (Roles = {}));
var UserWithRoles = Roles.Admin;
console.log(UserWithRoles);
var AppUsers = {
    name: "userName",
    role: Roles.User
};
console.log(AppUsers);
// type assertions
var addOrConcat = function (input1, input2, input3) {
    if (input3 === 'add') {
        return input1 + input2;
    }
    return '' + input1 + input2;
};
var myValue = addOrConcat(10, 5, 'concat');
var myValue1 = addOrConcat(10, 5, 'add');
console.log(myValue);
console.log(myValue1);
