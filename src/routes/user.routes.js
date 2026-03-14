const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");

const {
  fetchUsers,
  createUser,
  updateUser,
  deleteUser,
  loginUser,
  logoutUser,
  getCurrentUser,
} = require("../controllers/user.controllers");

const isLoggedIn = (req, res, next) => {
  try {
    const { token } = req.cookies;
    const user = jwt.verify(token, "ILoveNodejs");
    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({
      status: "FAILED",
      message: "You are not logged in, please login first!",
    });
  }
};

// Public route
router.get("/", fetchUsers);
router.post("/", createUser);

router.post("/login", loginUser);
router.post("/logout", logoutUser);
router.get("/current-user", isLoggedIn, getCurrentUser);

// Private route
router.patch("/:id", isLoggedIn, updateUser);
router.delete("/:id", isLoggedIn, deleteUser);

module.exports = router;
