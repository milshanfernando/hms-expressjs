const express = require("express");
const router = express.Router();
const AllocatedRoom = require("../models/AllocatedRoom");

// Get all reservations
router.get("/", async (req, res) => {
  const reservations = await AllocatedRoom.find();
  res.json(reservations);
});

// Add reservation
router.post("/", async (req, res) => {
  const reservation = new AllocatedRoom(req.body);
  await reservation.save();
  res.json(reservation);
});

// Update reservation
router.put("/:id", async (req, res) => {
  const updatedReservation = await AllocatedRoom.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updatedReservation);
});

// Delete reservation
router.delete("/:id", async (req, res) => {
  await AllocatedRoom.findByIdAndDelete(req.params.id);
  res.json({ message: "Reservation deleted" });
});

module.exports = router;
