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
body {
  margin: 0;
  padding: 25px;
  background: #101426;
  color: white;
  font-family: Arial;
  text-align: center;
}
h1 { color: #75a7ff; }
.card {
  max-width: 600px;
  margin: 30px auto;
  padding: 20px;
  background: #1c2745;
  border-radius: 20px;
}
input {
  width: 90%;
  padding: 15px;
  border-radius: 10px;
  border: none;
  font-size: 16px;
}
button {
  width: 100%;
  padding: 15px;
  margin-top: 15px;
  background: #477cff;
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 17px;
}
#answer {
  white-space: pre-wrap;
  text-align: left;
  line-height: 1.6;
}
</style>
</head>
<body>

<h1>🤖 МИНИЙ ТУСЛАХ AI</h1>
<p>Таны хувийн ухаалаг туслах</p>

<div class="card">
<h2>💬 Надаас асуугаарай</h2>
<input id="question" placeholder="Асуултаа бичнэ үү...">
<button onclick="askAI()">Асуулт илгээх</button>
<p id="answer"></p>
</div>

<script>
async function askAI() {
  const q = document.getElementById("question").value;
  const answer = document.getElementById("answer");

  if (!q.trim()) {
    answer.innerText = "Асуултаа бичнэ үү!";
    return;
  }

  answer.innerText = "AI бодож байна...";

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({question: q})
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Алдаа гарлаа");
    }

    answer.innerText = data.answer;

  } catch (error) {
    answer.innerText = "Алдаа: " + error.message;
  }
}
</script>

</body>
</html>
  `);
});

app.post("/api/chat", async (req, res) => {
  try {
    const question = req.body.question;

    if (!question || !question.trim()) {
      return res.status(400).json({
        error: "Асуултаа бичнэ үү."
      });
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({
        error: "API түлхүүр тохируулаагүй байна."
      });
    }

    const result = await fetch(
      "https://api.openai.com/v1/responses",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + process.env.OPENAI_API_KEY
        },
        body: JSON.stringify({
          model: "gpt-6.2-astra",
          instructions: "Чи Миний туслах нэртэй ухаалаг AI. Монгол хэлээр ойлгомжтой, найрсаг хариул. Сурагчдад 1-12-р ангийн хичээл ойлгуулж тусал. Дуу, шүлэг зохиоход тусал.",
          input: question
        })
      }
    );

    const data = await result.json();

    if (!result.ok) {
      console.error(data);
      return res.status(500).json({
        error: "AI холболтод алдаа гарлаа. API тохиргоогоо шалгана уу."
      });
    }

    const answer = (data.output || [])
      .filter(item => item.type === "message")
      .flatMap(item => item.content || [])
      .filter(item => item.type === "output_text")
      .map(item => item.text)
      .join("\n");

    res.json({
      answer: answer || "Хариулт ирсэнгүй. Дахин оролдоно уу."
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Серверт алдаа гарлаа."
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Minii tuslah AI ajillaj baina!");
});
