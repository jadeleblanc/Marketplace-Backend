const Message = require("./models/Message");

const initSocket = (io) => {
    
    io.on('connection', (socket) => {
        console.log('User connected: ' + socket.id);
    
        // Join a room by listing
        socket.on('join:listing', (listingId) => {
            socket.join(listingId);
        });

        // New message
        socket.on('message:send', async (data) => {
            const { listingId, message } = data;
            io.to(listingId).emit('message:new', message);
        });

        // Mark message as read
        socket.on('message:read', (data) => {
            const { listingId, messageId } = data;
            io.to(listingId).emit('message:read', { messageId });
        });


        // Status changed
        socket.on('listing:update', (data) => {
            const { listingId, status } = data;
            io.to(listingId).emit('listing:updated', status);
        });

        // Notification general
        socket.on('notification:send', (data) => {
            const { receierSocketId, notification } = data;
            io.to(receierSocketId).emit('notification:new', notification);
        });

        socket.on('disconnect', () => {
            console.log('User disconnected: ' + socket.id);
        });
    });
};

module.exports = { initSocket };