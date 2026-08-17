const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
dotenv.config();
const app = express();
const PORT = process.env.PORT || 8000;
app.get("/", (req, res) => {
  res.send("i am root");
});

app.listen(PORT, () => {
  connectDB();
  console.log(`server running at port ${PORT}`);
});
