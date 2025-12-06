const express = require("express");
const router = express.Router();
const Guest = require("../models/Guest");

// Get all guests
router.get("/", async (req, res) => {
  const guests = await Guest.find();
  res.json(guests);
});

// Get guest by ID
router.get("/:id", async (req, res) => {
  const guest = await Guest.findById(req.params.id);
  res.json(guest);
});

// Add guest
router.post("/", async (req, res) => {
  const newGuest = new Guest(req.body);
  await newGuest.save();
  res.json(newGuest);
});

// Update guest
router.put("/:id", async (req, res) => {
  const updatedGuest = await Guest.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(updatedGuest);
});

// Delete guest
router.delete("/:id", async (req, res) => {
  await Guest.findByIdAndDelete(req.params.id);
  res.json({ message: "Guest deleted" });
});

module.exports = router;
