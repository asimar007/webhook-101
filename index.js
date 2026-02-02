const express = require("express");
const axios = require("axios");

// ====== RECEIVER (port 3001) ======
const receiver = express();
receiver.use(express.json());

receiver.post("/webhook", (req, res) => {
  console.log("📥 Webhook received:", req.body);
  res.json({ received: true });
});

receiver.listen(3001, () => {
  console.log("📡 Receiver running on http://localhost:3001");
});

// ====== SENDER (port 3000) ======
const sender = express();
sender.use(express.json());

sender.post("/trigger", async (req, res) => {
  const payload = { event: "user.created", data: req.body };

  console.log("📤 Sending webhook...");
  await axios.post("http://localhost:3001/webhook", payload);

  res.json({ sent: true, payload });
});

sender.listen(3000, () => {
  console.log("🚀 Sender running on http://localhost:3000");
  console.log("\n💡 Test it:");
  console.log(
    'curl -X POST http://localhost:3000/trigger -H "Content-Type: application/json" -d \'{"userName": "Asim Sk"}\''
  );
});
