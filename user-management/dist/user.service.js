let users = [];
export function createUser(name, email) {
    const newUser = {
        id: users.length + 1, // start id with 1 then increment set default 1 so not 0
        name,
        email,
    };
    users.push(newUser);
    return newUser;
}
export function getUsers() {
    return users;
}
export function getUserById(id) {
    return users.find(user => user.id === id);
}
