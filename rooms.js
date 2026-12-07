io.on("connection", (socket) => {
  socket.on("joinRoom", (room) => {
    socket.join(room);
    socket.to(room).emit("userJoined", socket.id);
  });
  socket.on("roomMessage", ({ room, msg }) => {
    io.to(room).emit("message", msg);
  });
});
