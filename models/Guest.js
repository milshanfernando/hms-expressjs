const mongoose = require("mongoose");

const guestSchema = new mongoose.Schema({
  name: { type: String, required: true },
  id: { type: String, required: true },
  nationality: String,
  email: String,
  phone: String,
  proof: [String],
});

module.exports = mongoose.model("Guest", guestSchema);
