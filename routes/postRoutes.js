const express = require("express");
const router = express.Router();
const multer = require("multer");

const {
  createPost,
  getPosts,
  getSinglePost,
  updatePost,
} = require("../controllers/postController");

// 🔹 multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

// ✅ FIXED ROUTES
router.post("/", upload.single("image"), createPost); // 🔥 IMPORTANT
router.get("/", getPosts);
router.get("/:id", getSinglePost);
router.put("/:id", upload.single("image"), updatePost);
module.exports = router;