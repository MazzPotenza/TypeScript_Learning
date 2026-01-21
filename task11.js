// typeof usage
var userData = {
    id: 2,
    name: "myName",
    email: "email@example.com"
};
var newUser = {
    id: 212,
    name: "myName2",
    email: "myname@example.com"
};
// now it will accept only number | string datatype
// it prevents typo in key
// both together
function getValue(obj, key) {
    return obj[key];
}
