const WebSocket = require("ws");

const PORT = process.env.PORT || 3000;
const wss = new WebSocket.Server({ port: PORT });

const rooms = {};

wss.on("connection", ws => {
  ws.on("message", message => {
    const data = JSON.parse(message);

    if (!rooms[data.room]) rooms[data.room] = [];
    rooms[data.room].push(ws);

    rooms[data.room].forEach(client => {
      if (client !== ws && client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify(data));
      }
    });
  });

  ws.on("close", () => {
    for (const room in rooms) {
      rooms[room] = rooms[room].filter(client => client !== ws);
    }
  });
});

console.log("Signaling server running on port", PORT);
