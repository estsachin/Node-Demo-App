// controllers/userController.js
import User from "../models/userModel.js";

// Create User
export const createUser = async (req, res) => {
  try {
    console.log("aaaa", req.body);
    const user = await User.create(req.body);
    res
      .status(201)
      .json({ success: true, message: "User created", data: user });
  } catch (e) {
    console.error("Error creating user:", e.message);
    res.status(400).json({ error: e.message });
  }
};

// Get Users
export const getUsers = async (_req, res) => {
  console.log("Fetching users...");
  const users = await User.find();
  res.json(users);
};

// Update User
export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedUser = await User.findByIdAndUpdate(id, req.body, {
      new: true, // return updated doc
      runValidators: true, // validate before saving
    });

    if (!updatedUser) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    res.json({ success: true, message: "User updated", data: updatedUser });
  } catch (e) {
    console.error("Error updating user:", e.message);
    res.status(400).json({ error: e.message });
  }
};

// Delete User
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    res.json({ success: true, message: "User deleted" });
  } catch (e) {
    console.error("Error deleting user:", e.message);
    res.status(400).json({ error: e.message });
  }
};

// const User = require("../models/userModel");

// const createUser = async (req, res) => {
//   try {
//     const user = await User.create(req.body);
//     res.status(201).json(user);
//   } catch (e) {
//     res.status(400).json({ error: e.message });
//   }
// };

// const getUsers = async (_req, res) => {
//   const users = await User.find();
//   res.json(users);
// };

// module.exports = { createUser, getUsers };
