const express = require("express");
const router = express.Router();

const usersController = require("../controllers/users");

// Register user
// POST /api/users/signup
router.post("/signup", usersController.addNewUser);

// Login user
// POST /api/users/login
router.post("/login", usersController.login);

module.exports = router;