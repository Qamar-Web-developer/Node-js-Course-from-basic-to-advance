import express from "express";

const app = express();
const PORT = 4000;
app.use(express.json());
// app.use(express.static("public"));

app.get("/api", (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "http://127.0.0.1:5000");
  res.json({ message: "Hello, world get!" });
  
});

app.post("/api", (req, res) => {
  res.json({ message: "Hello, world post!" });
  res.setHeader("Access-Control-Allow-Origin", "http://127.0.0.1:5000");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
