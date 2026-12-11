const onlineUsers = new Set();
io.on("connection", (socket) => {
  onlineUsers.add(socket.id);
  io.emit("presence", [...onlineUsers]);
  socket.on("disconnect", () => {
    onlineUsers.delete(socket.id);
    io.emit("presence", [...onlineUsers]);
  });
});
