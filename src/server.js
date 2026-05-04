const http = require('http');
const { Server } = require('socket.io');
const app = require('./app');
const { initSocket } = require('./socket');

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});

initSocket(io);

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});