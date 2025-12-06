const mongoose = require("mongoose");

const allocatedRoomSchema = new mongoose.Schema({
  propertyId: Number,
  room: Number,
  type: String,
  guestName: String,
  guestId: String,
  checkIn: Date,
  checkOut: Date,
  dueAmount: Number,
  status: String,
});

module.exports = mongoose.model("AllocatedRoom", allocatedRoomSchema);
