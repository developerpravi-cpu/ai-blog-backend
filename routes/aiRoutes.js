const express = require("express");
const router = express.Router();
const ai = require("../controllers/aiController");

router.post("/generate", ai.generateBlog);
router.post("/ideas", ai.generateIdeas);
router.post("/improve", ai.improveContent);
router.post("/expand", ai.expandContent);

module.exports = router;