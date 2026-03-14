const User = require("../models/user.models");
const jwt = require("jsonwebtoken");

const fetchUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json({
      status: "SUCCESS",
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      status: "FAILED",
      message: "Something went wrong",
    });
  }
};

const createUser = async (req, res) => {
  try {
    const { name, email, password, age } = req.body;
    await User.create({ name, email, password, age });
    res.json({
      status: "SUCCESS",
      message: "User created successfully!",
    });
  } catch (error) {
    res.status(500).json({
      status: "FAILED",
      message: "Something went wrong",
    });
  }
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, age } = req.body;

    const user = await User.findById(id);
    if (!user) {
      res.status(404).json({
        status: "FAILED",
        message: "User not found",
      });
    }

    if (name) user.name = name;
    if (age) user.age = age;

    await user.save();

    res.json({
      status: "SUCCESS",
      message: "User updated successfully!",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      status: "FAILED",
      message: "Something went wrong",
    });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    await User.findByIdAndDelete(id);
    res.json({
      status: "SUCCESS",
      message: "User deleted successfully!",
    });
  } catch (error) {
    res.status(500).json({
      status: "FAILED",
      message: "Something went wrong",
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email, password });
    if (!user) {
      return res.status(401).json({
        status: "FAILED",
        message: "Invalid credentials",
      });
    }

    const userInfo = {
      name: user.name,
      email: user.email,
      age: user.age,
    };

    const tokenExpiresInSecs = 60 * 60; // Expires in an hour

    const token = jwt.sign(userInfo, "ILoveNodejs", {
      expiresIn: tokenExpiresInSecs,
    });

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: tokenExpiresInSecs * 1000,
    });

    res.json({
      status: "SUCCESS",
      message: "User was logged in successfully!",
      data: userInfo,
    });
  } catch (error) {
    res.status(500).json({
      status: "FAILED",
      message: "Something went wrong",
    });
  }
};

const logoutUser = (req, res) => {
  res.clearCookie("token");
  res.json({
    status: "SUCCESS",
    message: "User was logged out successfully!",
  });
};

const getCurrentUser = (req, res) => {
  const user = req.user;
  res.json({
    status: "SUCCESS",
    data: user,
  });
};

module.exports = {
  fetchUsers,
  createUser,
  updateUser,
  deleteUser,
  loginUser,
  logoutUser,
  getCurrentUser,
};
