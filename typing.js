socket.on("typing", (user) => {
  document.getElementById("status").textContent = `${user} is typing...`;
  setTimeout(() => {
    document.getElementById("status").textContent = "";
  }, 1500);
});
