import { io } from "socket.io-client";

const USER_ID =
  "3c92ee82-81f9-45a1-b1c0-e8863c04731e";

export const socket = io(
  "http://localhost:5000",
  {
    query: {
      userId: USER_ID
    }
  }
);