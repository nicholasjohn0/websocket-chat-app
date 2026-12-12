const history = [];
io.on("connection", (socket) => {
  socket.emit("history", history);
  socket.on("message", (msg) => {
    history.push(msg);
    if (history.length > 100) history.shift();
    io.emit("message", msg);
  });
});
