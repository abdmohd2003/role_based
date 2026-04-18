const userRepositories = require("../repositories/users");
const asyncHandler = require("../middlewares/asyncHandler");
const { createJwt } = require("../utils/jwtHelper");
const ErrorResponse = require("../utils/errorResponse");
const { verifyPassword, hashPassword } = require("../utils/passwordHelper");

// @desc Register new user
// @route POST /api/users/signup
// @access Public
const addNewUser = asyncHandler(async (req, res, next) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password) {
    return next(new ErrorResponse("Name, email and password are required", 400));
  }

  const allowedRoles = ["admin", "customer"];
  const userRole = role || "customer";

  if (!allowedRoles.includes(userRole)) {
    return next(new ErrorResponse("Role must be admin or customer", 400));
  }

  const existingUser = await userRepositories.getUserByEmail(email);

  if (existingUser) {
    return next(new ErrorResponse(`Email ${email} already exists`, 400));
  }

  const hashedPassword = await hashPassword(password);

  const newUser = await userRepositories.createUser(
    name,
    email,
    hashedPassword,
    userRole
  );

  const token = createJwt(newUser);

  res.status(201).json({
    success: true,
    data: {
      message: "New user added successfully",
      user: newUser,
    },
    token,
  });
});

// @desc Login user
// @route POST /api/users/login
// @access Public
const login = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return next(new ErrorResponse("Email and password are required", 400));
  }

  const user = await userRepositories.getUserByEmail(email);

  if (!user) {
    return next(new ErrorResponse("Invalid credentials", 400));
  }

  const isValid = await verifyPassword(password, user.password);

  if (!isValid) {
    return next(new ErrorResponse("Invalid credentials", 400));
  }

  const token = createJwt(user);

  res.status(200).json({
    success: true,
    data: {
      message: "Logged in successfully",
      name: user.name,
      email: user.email,
      role: user.role,
    },
    token,
  });
});

module.exports = { addNewUser, login };