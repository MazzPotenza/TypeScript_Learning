import * as userService from "./user.service.js";
import { ApiError } from "./ApiError.js";
export const createUser = (req, res) => {
    try {
        const { name, email } = req.body;
        if (!name || !email) {
            throw new ApiError("Name and email are required", 400);
        }
        const user = userService.createUser(name, email);
        res.status(201).json({ message: "User created successfully", user });
    }
    catch (error) {
        if (error instanceof ApiError) {
            res.status(error.statusCode).json({ message: error.message });
        }
        else {
            res.status(500).json({ message: "Internal server error" });
        }
    }
};
export const getAllUsers = (req, res) => {
    try {
        if (userService.getUsers().length === 0) {
            throw new ApiError("No users found", 404);
        }
        res.json({ message: "Users fetched successfully", users: userService.getUsers() });
    }
    catch (error) {
        if (error instanceof ApiError) {
            res.status(error.statusCode).json({ message: error.message });
        }
        else {
            res.status(500).json({ message: "Internal server error" });
        }
    }
};
