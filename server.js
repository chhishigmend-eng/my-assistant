const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send(`
    <h1>Сайн байна уу!</h1>
    <h2>Би бол Миний туслах AI</h2>
    <p>Таны хувийн ухаалаг туслах.</p>
  `);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Minii tuslah ajillaj baina!");
});
