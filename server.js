import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send(`
<!DOCTYPE html>
<html lang="mn">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Миний туслах AI</title>

<style>
* { box-sizing: border-box; }

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #101426;
  color: white;
}

header {
  padding: 22px;
  text-align: center;
  background: #19213b;
  font-size: 23px;
  font-weight: bold;
}

main {
  max-width: 650px;
  margin: 45px auto;
  padding: 20px;
  text-align: center;
}

.logo {
  font-size: 65px;
}

h1 {
  font-size: 32px;
  color: #75a7ff;
}

.subtitle {
  color: #b9c3dc;
  line-height: 1.7;
}

.card {
  background: #1c2745;
  padding: 25px;
  border-radius: 20px;
  margin-top: 30px;
}

input {
  width: 100%;
  padding: 17px;
  border-radius: 12px;
  border: none;
  font-size: 16px;
  margin-top: 15px;
}

button {
  width: 100%;
  padding: 16px;
  margin-top: 12px;
  background: #477cff;
  border: none;
  border-radius: 12px;
  color: white;
  font-size: 17px;
  font-weight: bold;
}

.features {
  margin-top: 30px;
  text-align: left;
  line-height: 2.5;
}

footer {
  color: #8995b5;
  padding: 30px;
  text-align: center;
}
</style>
</head>

<body>

<header>🤖 МИНИЙ ТУСЛАХ AI</header>

<main>

<div class="logo">✨</div>

<h1>Сайн байна уу!</h1>

<p class="subtitle">
Тавтай морилно уу.<br>
Би таны хувийн ухаалаг туслах.
</p>

<div class="card">
<h2>💬 Надаас асуугаарай</h2>

<input id="question"
placeholder="Асуух зүйлээ бичнэ үү...">

<button onclick="askAI()">Асуулт илгээх</button>

<p id="answer"></p>
</div>

<div class="features">
<h2>Миний боломжууд</h2>
📚 1–12-р ангийн хичээл<br>
🎵 Дуу, шүлэг зохиох<br>
🌍 Мэдээлэл, орчуулга<br>
💡 Шинэ санаа, зөвлөгөө<br>
🎤 Дуу хоолойгоор ярилцах
</div>

</main>

<footer>
© 2026 Миний туслах AI
</footer>

<script>
function askAI() {
  const q = document.getElementById("question").value;

  if (!q.trim()) {
    alert("Асуултаа бичнэ үү!");
    return;
  }

  document.getElementById("answer").innerText =
    "Таны асуулт: " + q +
    "\\nAI холболтыг дараагийн алхамд тохируулна.";
}
</script>

</body>
</html>
  `);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Minii tuslah AI ajillaj baina!");
});
