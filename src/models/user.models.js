const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
  name: String,
  email: {
    type: String,
    unique: true,
  },
  age: Number,
});

const User = mongoose.model("User", userSchema);

module.exports = User;
