let io;

function initializeSocket(socketInstance) {
  io = socketInstance;
}

function getIO() {

  if (!io) {
    throw new Error(
      "Socket.IO not initialized"
    );
  }

  return io;
}

module.exports = {
  initializeSocket,
  getIO
};