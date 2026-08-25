const tokenGen = require("../config/token");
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
    if (password.length < 8) {
      return res
        .status(400)
        .json({ message: "password must be atleast of 8 characters" });
    }
    const hassedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      firstName,
      lastName,
      userName,
      email,
      password: hassedPassword,
    });
    const token = tokenGen(user._id);
    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
    });
    return res.status(201).json(user);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "signup Error" });
  }
};
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (user && (await bcrypt.compare(password, user.password))) {
      const token = tokenGen(user._id);
      res.cookie("token", token, {
        httpOnly: true,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        sameSite: "strict",
        secure: process.env.NODE_ENV === "production",
      });
      return res.status(200).json(user);
    } else {
      return res.status(401).json({ message: "Email or Password incorrect." });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Login Error" });
  }
};

module.exports = { signup, login };
