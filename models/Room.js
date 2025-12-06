const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema({
  roomNumber: { type: Number, required: true, unique: true },
  type: String,
  status: String,
  price: Number,
  cleaningStatus: String,
  allocatedGuest: String,
  guestId: String,
  bookFrom: String,
  fromDate: Date,
  toDate: Date,
});

module.exports = mongoose.model("Room", roomSchema);
