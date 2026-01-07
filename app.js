import express from "express";
/* import posts from "./posts.js"; */
import fs from "fs";

const app = express();
const port = 3000;

app.use(express.static("public"));

app.get("/", (req, res) => {
  res.type("text").send("Server del mio blog");
});

app.get("/bacheca", (req, res) => {
  const posts = JSON.parse(fs.readFileSync("./posts.json"));
  const result = {
    count: posts.length,
    posts: posts,
  };

  res.json(result);
});

app.listen(port, () => {
  console.log(`il server è in ascolto sulla porta ${port}`);
});
