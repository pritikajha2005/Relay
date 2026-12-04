const express = require("express");
const { sendMessage, getMessages } = require("../controllers/message.controller");
const { protectRoute } = require("../middlewares/auth.middleware");

const router = express.Router();

router.post("/send/:receiverId", protectRoute, sendMessage);
router.get("/:userId", protectRoute, getMessages);

module.exports = router;    