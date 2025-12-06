const express = require("express");
const router = express.Router();
const Room = require("../models/Room");

// Get all rooms
router.get("/", async (req, res) => {
  const rooms = await Room.find();
  res.json(rooms);
});

// Add room
router.post("/", async (req, res) => {
  const room = new Room(req.body);
  await room.save();
  res.json(room);
});

// Update room
router.put("/:id", async (req, res) => {
  const updatedRoom = await Room.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(updatedRoom);
});

// Delete room
router.delete("/:id", async (req, res) => {
  await Room.findByIdAndDelete(req.params.id);
  res.json({ message: "Room deleted" });
});

module.exports = router;
