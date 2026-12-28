
const express = require("express");

const router = express.Router();

const {
  createMessage,
  getMessages,
  updateMessageStatus,
} = require("../Controllers/messageController");


router.get("/messages/:chatId", getMessages);

router.post("/messages", createMessage);

router.patch("/messages/:id/status", updateMessageStatus);


module.exports = router;