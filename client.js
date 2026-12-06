const socket = io("http://localhost:3000");
socket.on("message", (msg) => console.log("Received:", msg));
function send(msg) { socket.emit("message", msg); }
