const { io } = require("socket.io-client");

const socket = io("http://localhost:5000", {
  reconnection: false
});

socket.on("connect", () => {
  console.log("🟢 Connected:", socket.id);
});

socket.on("notification", (data) => {
  console.log("🔔 Notification:", data);
});

socket.on("disconnect", () => {
  console.log("🔴 Disconnected");
});