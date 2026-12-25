require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const courseRouter = require("./routes/courseRouter");

const app = express();
const PORT = 3000;

app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use("/courses", courseRouter);

app.use((req, res) => {
  res.status(404).json({ error: `Cannot ${req.method} ${req.url}` });
});

const uri = process.env.MONGODB_URI;

const databaseConnect = async () => {
  try {
    await mongoose.connect(uri);
    console.log("Successful Connection to MongoDB");
  } catch (error) {
    console.log(error);
  }
};

databaseConnect();

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
