

const Message = require("../models/Message");

// POST - Create message
async function createMessage(req, res) {
  try {
    const chatId = Number(req.body?.chatId);
    const text = req.body?.text;

    if (!Number.isInteger(chatId) || typeof text !== "string" || !text.trim()) {
      return res.status(400).json({ error: "A valid chatId and non-empty text are required" });
    }

    const newMessage = await Message.create({
      chatId,
      sender: "Me",
      status: "sent",
      text: text.trim(),
    });

    return res.status(201).json(newMessage);
  } catch (error) {
    console.error("Error creating message:", error);
    res.status(500).json({ error: "Failed to create message" });
  }
}


// GET - Get messages for one chat
async function getMessages(req, res) {
  try {
    const chatId = Number(req.params.chatId);

    if (!Number.isInteger(chatId)) {
      return res.status(400).json({ error: "chatId must be an integer" });
    }

    const messages = await Message.find({ chatId })
      .sort({ createdAt: 1 });

    return res.json(messages);
  } catch (error) {
    console.error("Error getting messages:", error);
    res.status(500).json({ error: "Failed to get messages" });
  }
}

async function updateMessageStatus(req, res) {
  try {
    const messageId = req.params.id;
    const newStatus = req.body?.status;
    const validStatuses = ["sent", "delivered", "read"];

    if (!validStatuses.includes(newStatus)) {
      return res.status(400).json({ error: "status must be sent, delivered, or read" });
    }

    const updatedMessage = await Message.findByIdAndUpdate(
      messageId,
      {
        status: newStatus,
      },
      {
        new: true,
      }
    );

    if (!updatedMessage) {
      return res.status(404).json({
        error: "Message not found",
      });
    }

    return res.json(updatedMessage);

  } catch (error) {
    console.error("Error updating message:", error);

    res.status(500).json({
      error: "Failed to update message",
    });
  }
}



module.exports = {
  createMessage,
  getMessages,
  updateMessageStatus,
};