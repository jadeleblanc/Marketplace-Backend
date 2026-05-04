const express = require("express");
const {
    getMessages,
    sendMessage,
    markAsRead,
    deleteMessage
} = require("../controllers/MessageController");
const { protect } = require("../Middleware/AuthMiddleware");
    
const router = express.Router();
router.get("/:listingId", protect, getMessages);
router.post("/", protect, sendMessage);
router.put("/:id/read", protect, markAsRead);
router.delete("/:id", protect, deleteMessage);  

module.exports = router;