const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("connect to DB");
  } catch (error) {
    console.error("ERROR", error.message);
  }
};

module.exports = connectDB;
