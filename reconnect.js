let socket;
function connect() {
  socket = io("http://localhost:3000");
  socket.on("connect", () => console.log("Connected"));
  socket.on("disconnect", () => {
    console.log("Disconnected, retrying...");
    setTimeout(connect, 2000);
  });
}
connect();
