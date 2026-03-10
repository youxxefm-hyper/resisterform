const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  // Common fields for both Client and Freelancer
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  country: { type: String, required: true },
  city: { type: String, required: true },

  // Role: client or freelancer
  role: { type: String, enum: ["client", "freelancer"], required: true },

  // Freelancer-specific fields
  age: Number,
  birthYear: Number,
  specialty: String, // "web dev", "ai / ml", etc.
  skills: [String],  // array of skills from input + tags
  prevExp: Boolean,  // done freelance work before? yes=true, no=false
  sellTemplates: Boolean // yes=true, no=false

}, { timestamps: true });

module.exports = mongoose.model("users", UserSchema);