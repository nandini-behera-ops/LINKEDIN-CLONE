const express = require("express");
const cookieParser = require("cookie-parser");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
dotenv.config();
const app = express();
const PORT = process.env.PORT || 8000;
app.get("/", (req, res) => {
  res.send("i am root");
});
app.use(express.json());
app.use(cookieParser());
app.use("/api/auth", require("./routes/authRoutes"));

app.listen(PORT, () => {
  connectDB();
  console.log(`server running at port ${PORT}`);
});
