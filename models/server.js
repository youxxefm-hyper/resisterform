const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ----- MONGODB -----
mongoose.connect("mongodb://localhost:27017/")
  .then(() => console.log("MongoDB connected!"))
  .catch(err => console.log("MongoDB connection error:", err));

// ----- USER SCHEMA -----
const UserSchema = new mongoose.Schema({
  type: String,       // client or freelancer
  firstName: String,
  lastName: String,
  phone: String,
  email: String,
  country: String,
  city: String,
  age: Number,
  birthYear: Number,
  specialty: String,
  skills: [String],
  prevExp: String,
  sellTemplates: String
});

const User = mongoose.model("users", UserSchema);

// ----- ROUTE -----
app.post("/api/register", async (req, res) => {
  try {
    const user = new User(req.body);
    console.log(req.body)
    await user.save();
    res.json({ success: true, message: "User registered!" });
  } catch (err) {
    console.log("Error saving user:", err);
    res.status(500).json({ success: false, message: "Error saving user" });
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));