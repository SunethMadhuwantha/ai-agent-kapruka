require("dotenv").config();
const express = require("express");
const cors = require("cors");
const chatRoutes = require("./routes/chatRoutes");

const app = express(); // ✅ MUST come first

// Middleware
app.use(cors({
  origin: "http://localhost:3000",
}));

app.use(express.json());

// Routes
app.use("/api/chat", chatRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});