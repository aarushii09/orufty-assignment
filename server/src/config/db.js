const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
    global.__DB_CONNECTED = true;
  } catch (error) {
    console.error("Database Connection Failed");
    console.error(error.message);
    // don't exit in development — allow an in-memory fallback for frontend dev
    global.__DB_CONNECTED = false;
  }
};

module.exports = connectDB;