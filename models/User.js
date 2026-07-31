const mongoose = require("mongoose");

// Define the schema for a User
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
  },
});

// Export the model so it can be used in server.js
module.exports = mongoose.model("User", userSchema);