// service layer for user management operations
import { User } from "./user.model.js";

let users: User[] = [];

export function createUser(name: string, email: string): User {
  const newUser: User = {
    id: users.length + 1, // start id with 1 then increment set default 1 so not 0
    name,
    email,
  };
  users.push(newUser);
  return newUser;
}

export function getUsers(): User[] {
  return users;
}

export function getUserById(id: number): User | undefined {
  return users.find(user => user.id === id);
}
