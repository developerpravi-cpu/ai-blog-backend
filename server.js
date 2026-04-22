const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const postRoutes = require("./routes/postRoutes");
const contactRoutes = require("./routes/contactRoutes");
require("dotenv").config();

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// ✅ serve images
app.use("/uploads", express.static("uploads"));

// routes
app.use("/api/posts", postRoutes);
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/ai", require("./routes/aiRoutes"));
app.use("/api/contact", contactRoutes);
// test route
app.get("/", (req, res) => {
  res.send("AI Blog Backend Running 🚀");
});

// ✅ FIX 1: use env MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// ✅ FIX 2: dynamic port
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});