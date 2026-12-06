const express = require("express");
const router = express.Router();

const {
  getAllUsers,
  deleteUser,
} = require("../controllers/manageUsersController");

// Get All Users
router.get("/", getAllUsers);

// Delete User
router.delete("/:id", deleteUser);

module.exports = router;