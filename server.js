const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("MrAli AI Server is running!");
});

app.get("/api/status", (req, res) => {
  res.json({ status: "online" });
});

app.post("/api/generate", (req, res) => {
  res.status(503).json({
    message: "AI video provider is not connected yet."
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("MrAli AI server running on port " + PORT);
});
