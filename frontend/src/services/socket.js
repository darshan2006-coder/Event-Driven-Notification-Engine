import { io } from "socket.io-client";

const USER_ID =
  "a232756f-d6f7-4f25-995e-eba1c664a210";

export const socket = io(
  "http://localhost:5000",
  {
    query: {
      userId: USER_ID
    }
  }
);