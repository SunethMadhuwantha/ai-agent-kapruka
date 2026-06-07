const express = require("express");
const router = express.Router();
const chatService = require("../services/chatService");

router.post("/", async (req, res) => {
  try {
    const { message } = req.body;

    const response = await chatService.handleChat(message);

    res.json({
      success: true,
      data: response
    });
  } catch (err) {
  console.error("ERROR:", err);

  res.status(500).json({
    success: false,
    error: err.message
  });
}
});

module.exports = router;