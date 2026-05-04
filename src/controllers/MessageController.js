const Message = require("../models/Message");

// GET /api/messages/:listingId
exports.getMessages = async (req, res) => {
    try {
        const messages = await Message.find({ listing: req.params.listingId, $or: [{ sender: req.user.id }, { receiver: req.user.id }] })
        .populate('sender', 'name avatar')
        .populate('receiver', 'name avatar')
        .sort({ createdAt: 1 });

        res.json({ messages });
    } catch (error) {
        res.status(500).json({ message: "Error fetching messages", error: error.message });
    }
};

// POST /api/messages
exports.sendMessage = async (req, res) => {
    try {
        const { listingId, receiverId, content } = req.body;

        const message = await Message.create ({
            listing: listingId,
            sender: req.user.id,
            receiver: receiverId,
            content,
        });

        const populated = await message.populate([
            { path: 'sender', select: 'name avatar' },
            { path: 'receiver', select: 'name avatar' }
        ]);

        res.status(201).json(populated);
    } catch (error) {
        res.status(500).json({ message: "Error sending message", error: error.message });
    }
};

// PUT /api/messages/:id/read
exports.markAsRead = async (req, res) => {
    try {
        const message = await Message.findById(req.params.id);

        if (!message) {
            return res.status(404).json({ message: "Message not found" });
        }
        if (message.receiver.toString() !== req.user.id) {
            return res.status(403).json({ message: "Unauthorized" });
        }

        message.read = true;
        await message.save();

        res.json(message);

    } catch (error) {
        res.status(500).json({ message: "Error server", error: error.message });
    }
};

// DELETE /api/messages/:id
exports.deleteMessage = async (req, res) => {
    try {
        const message = await Message.findById(req.params.id);

        if (!message) {
            return res.status(404).json({ message: "Message not found" });
        }

        if (message.sender.toString() !== req.user.id) {
            return res.status(403).json({ message: "Unauthorized" });
        }

        await message.deleteOne();
        res.json({ message: "Message deleted" });
    } catch (error) {
        res.status(500).json({ message: "Error server", error: error.message });
    }
};