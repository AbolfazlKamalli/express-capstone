const express = require("express");
const router = express.Router();
const userController = require("../controllers/user");
const {
  validateUser,
  userValidationRules,
  userUpdateValidationRules,
  checkValidation,
} = require("../middleware/validation");

// GET routes
router.get("/", userController.getAllUsers);
router.get("/:id", userController.getUserById);

// POST - Create user with validation
router.post(
  "/",
  userValidationRules,
  checkValidation,
  userController.createUser
);

// PUT - Update user with validation
router.put(
  "/:id",
  userUpdateValidationRules,
  checkValidation,
  userController.updateUser
);

// DELETE route
router.delete("/:id", userController.deleteUser);

module.exports = router;
