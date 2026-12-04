const Message = require("../models/message.model");

const sendMessage = async (req, res) => {
    try {
        const { text, image } = req.body;
        const { receiverId } = req.params;

        const senderId = req.userId;

        const newMessage = new Message({
            senderId,
            receiverId,
            text,
            image,
        });

        await newMessage.save();

        res.status(201).json(newMessage);

    } catch (error) {
        console.log("Error in sendMessage controller:", error.message);

        res.status(500).json({
            message: "Internal server error",
        });
    }
};

const getMessages = async (req, res) => {
    try {
        const { userId } = req.params;
        const senderId = req.userId;

        const messages = await Message.find({
            $or: [
                { senderId: senderId, receiverId: userId },
                { senderId: userId, receiverId: senderId }
            ]
        }).sort({ createdAt: 1 });

        res.status(200).json(messages);

    } catch (error) {
        console.log("Error in getMessages controller:", error.message);

        res.status(500).json({
            message: "Internal server error"
        });
    }
};

module.exports = { sendMessage, getMessages };