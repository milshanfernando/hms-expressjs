const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const config = require("./service/config");

const guestRoutes = require("./routes/guests");
const roomRoutes = require("./routes/rooms");
const reservationRoutes = require("./routes/reservations");

const app = express();
const PORT = config.port;

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// Routes
app.use("/api/guests", guestRoutes);
app.use("/api/rooms", roomRoutes);
app.use("/api/reservations", reservationRoutes);

// MongoDB Connection
mongoose
  .connect(
    "mongodb+srv://milshanfernandomf:kuia5EKv4XgrZtl5@cluster0.qstshqb.mongodb.net/hotel_db"
  ) // ✅ FIXED
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.log(err));
