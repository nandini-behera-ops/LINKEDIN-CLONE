const { json } = require("express");
const User = require("../model/user");
const bcrypt = require("bcrypt");

const signup = async (req, res) => {
  try {
    const { firstName, lastName, userName, email, password } = req.body;
    const existEmail = await User.findOne({ email });
    if (existEmail) {
      return res.status(400).json({ message: "email already exist" });
    }
    const existUsername = await User.findOne({ userName });
    if (existUsername) {
      return res.status(400).json({ message: "username already exist" });
    }
    const hassedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      firstName,
      lastName,
      userName,
      email,
      password: hassedPassword,
    });
    (res.status(201), json(user));
  } catch (error) {
    return res.status(500).json({ message: error });
  }
};
