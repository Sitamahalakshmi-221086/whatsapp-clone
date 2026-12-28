/*
const mongoose = require("mongoose");

async function connectDB() {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
        console.log("MongoDB connected");
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    }
}

module.exports = connectDB;


*/
const mongoose = require("mongoose");

async function connectDB() {
    const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/whatsapp_messenger";
    await mongoose.connect(uri);
    console.log("MongoDB connected");
    console.log("Database:", mongoose.connection.name);
}

module.exports = connectDB;