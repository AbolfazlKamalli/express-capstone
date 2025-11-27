const userModel = require("../models/user");
const asyncHandler = require("../utils/asyncHandler");
const AppError = require("../utils/AppError");

/**
 * Get all users
 * @route GET /users
 */
const getAllUsers = asyncHandler(async (req, res) => {
  const users = userModel.getAll();
  res.json(users);
});

/**
 * Get user by ID
 * @route GET /users/:id
 */
const getUserById = asyncHandler(async (req, res, next) => {
  const id = parseInt(req.params.id);
  const user = userModel.getById(id);

  if (!user) {
    return next(new AppError("User not found", 404));
  }

  res.json(user);
});

/**
 * Create new user
 * @route POST /users
 */
const createUser = asyncHandler(async (req, res) => {
  const newUser = userModel.create({
    name: req.body.name,
    email: req.body.email,
  });

  res.status(201).json(newUser);
});

/**
 * Update user
 * @route PUT /users/:id
 */
const updateUser = asyncHandler(async (req, res, next) => {
  const id = parseInt(req.params.id);
  const updatedUser = userModel.update(id, req.body);

  if (!updatedUser) {
    return next(new AppError("User not found", 404));
  }

  res.json(updatedUser);
});

/**
 * Delete user
 * @route DELETE /users/:id
 */
const deleteUser = asyncHandler(async (req, res, next) => {
  const id = parseInt(req.params.id);
  const deletedUser = userModel.remove(id);

  if (!deletedUser) {
    return next(new AppError("User not found", 404));
  }

  res.json(deletedUser);
});

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
