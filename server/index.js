import express from "express";
import http from "http";
import cors from "cors";
import { Server } from "socket.io";

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",   // TEMP DEBUG MODE (important)
    methods: ["GET", "POST"],
  },
  transports: ["websocket", "polling"],
});

io.on("connection", (socket) => {
  console.log("CONNECTED:", socket.id);

  socket.on("join-room", (roomId) => {
    socket.join(roomId);
    console.log("JOINED:", roomId);
  });
});

server.listen(3001, "0.0.0.0", () => {
  console.log("SERVER RUNNING ON 3001");
});