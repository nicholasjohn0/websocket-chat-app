socket.on("notification", (data) => {
  const el = document.getElementById("notifications");
  const item = document.createElement("div");
  item.textContent = data.message;
  el.prepend(item);
});
