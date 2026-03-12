const User = require("../models/user.models");

const fetchUsers = async (req, res) => {
  try {
    const users = await User.find();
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
    const { name, email, age } = req.body;
    await User.create({ name, email, age });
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

module.exports = {
  fetchUsers,
  createUser,
  updateUser,
  deleteUser,
};
