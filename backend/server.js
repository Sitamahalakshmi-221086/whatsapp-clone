const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const messageRoutes = require("./Routes/messageRoutes");
const chats = require("./chats.js");

const app = express();
const port = process.env.PORT || 5050;


// ==============================
// MIDDLEWARE
// ==============================

app.use(cors());
app.use(express.json());


// ==============================
// GET CHATS
// ==============================

app.get("/api/chats", (req, res) => {
  res.json(chats);
});


// ==============================
// MESSAGE ROUTES
// ==============================

app.use("/api", messageRoutes);


// ==============================
// START SERVER AFTER DATABASE CONNECTION
// ==============================

async function startServer() {
  try {
    await connectDB();
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exitCode = 1;
  }
}

startServer();