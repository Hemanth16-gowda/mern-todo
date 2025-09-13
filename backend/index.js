const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const cors = require("cors");   // <-- added this

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());   // <-- enable CORS

// Routes
app.use("/api/auth", require("./routes/auth"));   // Register & Login
app.use("/api/tasks", require("./routes/task"));  // Tasks CRUD

// Test route
app.get("/", (req, res) => {
  res.send("API is running and MongoDB connected...");
});

// Pick port from .env or default to 5000
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
