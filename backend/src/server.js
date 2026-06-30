const http = require("http");
const { Server } = require("socket.io");

const app = require("./app");
const sequelize = require("./config/db");
require("./models");
const {initializeSocket } = require("./socket");
const { connectRabbitMQ } = require("./queues/connection");
const { startSMSConsumer } = require("./queues/smsConsumer");

const PORT = process.env.PORT || 5000;

async function startServer() {

  try {

    await sequelize.authenticate();
    console.log("✅ PostgreSQL Connected");

    await sequelize.sync({ alter: true });
    console.log("✅ Database tables synchronized");

    // HTTP Server
    const server =
      http.createServer(app);

    // Socket.IO Server
    const io = new Server(server, {
      cors: {
        origin: "*"
      }
    });

    initializeSocket(io);

        io.on("connection", (socket) => {

      const userId =
        socket.handshake.query.userId;

      if (userId) {

        socket.join(`user:${userId}`);

        console.log(
          `👤 User ${userId} joined room user:${userId}`
        );
      }

      console.log(
        `🟢 Client Connected: ${socket.id}`
      );

      socket.on("disconnect", () => {

        console.log(
          `🔴 Client Disconnected: ${socket.id}`
        );
      });

    });


    await connectRabbitMQ();
    await startSMSConsumer();

    console.log("🐇 RabbitMQ Consumer Started");

    server.listen(PORT, () => {
      console.log(
        `🚀 Server running at http://localhost:${PORT}`
      );
    });

  } catch (error) {

    console.error(
      "❌ Database Connection Failed"
    );

    console.error(error.message);
  }
}

startServer();