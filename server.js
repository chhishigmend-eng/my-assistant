import express from "express";

const app = express();

app.use(express.json({ limit: "15mb" }));

app.get("/", (req, res) => {
  res.send(`
<!DOCTYPE html>
<html lang="mn">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Миний туслах AI</title>
<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 20px;
  min-height: 100vh;
  font-family: Arial, sans-serif;
  text-align: center;
  color: white;
  background: linear-gradient(135deg, #240052, #7500d9, #c000ff);
}

h1 {
  font-size: 34px;
  color: #ffffff;
  text-shadow: 0 0 15px #ff7bff;
  margin-top: 25px;
}

h2 {
  color: #ffffff;
}

p {
  font-size: 17px;
}

.card {
  max-width: 600px;
  margin: 30px auto;
  padding: 25px;
  background: rgba(255,255,255,0.16);
  border: 1px solid rgba(255,255,255,0.3);
  border-radius: 25px;
  box-shadow: 0 8px 30px rgba(0,0,0,0.25);
}

input {
  width: 100%;
  padding: 16px;
  border-radius: 15px;
  border: none;
  font-size: 17px;
}

button {
  width: 100%;
  padding: 16px;
  margin-top: 15px;
  background: linear-gradient(90deg, #ff45d4, #743cff);
  color: white;
  border: none;
  border-radius: 15px;
  font-size: 18px;
  font-weight: bold;
}

#answer {
  white-space: pre-wrap;
  text-align: left;
  line-height: 1.6;
  margin-top: 20px;
  color: white;
}
.menu-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  max-width: 700px;
  margin: 25px auto;
}

.menu-btn {
  margin: 0;
  padding: 18px 8px;
  border-radius: 18px;
  background: linear-gradient(135deg, #a855f7, #ec4899);
  color: white;
  font-size: 15px;
}</style>
</head>
<body>

<h1>🤖 МИНИЙ ТУСЛАХ AI</h1>
<p>Таны хувийн ухаалаг туслах</p>

<div class="card">
<h2>💬 Надаас асуугаарай</h2>
<input id="question" placeholder="Асуултаа бичнэ үү...">
<button onclick="askAI()">Асуулт илгээх</button>
<button onclick="startVoice()">🎤 Дуугаар асуух</button>
<p id="answer"></p>
</div>
<div class="card">
<h2>📚 Сургалтын хэсэг</h2>

<details>
<summary>1-р анги</summary>
<p>Монгол хэл</p>
<details>
<summary>🔢 Математик — Хичээлүүд</summary>

<h3>1. Тоо таних</h3>
<p>1-ээс 100 хүртэлх тоог сурцгаая.</p>

<h3>2. Нэмэх үйлдэл</h3>
<p>2 + 3 = ?</p>
<details>
<summary>Хариуг харах</summary>
<p>Хариу: 5</p>
</details>

<h3>3. Хасах үйлдэл</h3>
<p>5 - 2 = ?</p>
<details>
<summary>Хариуг харах</summary>
<p>Хариу: 3</p>
</details>

<h3>4. Дасгал</h3>
<p>3 + 4 = ?</p>
<details>
<summary>Хариуг харах</summary>
<p>Хариу: 7</p>
</details>
<h3>🎮 Өөрийгөө сорих</h3>

<p id="mathQuestion">3 + 4 = ?</p>

<input
id="mathAnswer"
type="number"
placeholder="Хариугаа бичээрэй"
>

<button onclick="checkGrade1Math()">
Шалгах
</button>

<p id="mathResult"></p>
<p>⭐ Оноо: <span id="mathScore">0</span></p>

<script>
let grade1Score = 0;
let correctAnswer = 0;

function newGrade1Question() {
  let a = Math.floor(Math.random() * 10) + 1;
  let b = Math.floor(Math.random() * 10) + 1;

  let operation = Math.random() < 0.5 ? "+" : "-";

  if (operation === "-" && a < b) {
    [a, b] = [b, a];
  }

  correctAnswer = operation === "+" ? a + b : a - b;

  document.getElementById("mathQuestion").innerText =
    a + " " + operation + " " + b + " = ?";

  document.getElementById("mathAnswer").value = "";
  document.getElementById("mathResult").innerText = "";
}

function checkGrade1Math() {
  const answer = document.getElementById("mathAnswer").value;
  const result = document.getElementById("mathResult");

  if (answer === "") {
    result.innerText = "Хариугаа бичээрэй!";
    return;
  }

  if (Number(answer) === correctAnswer) {
    grade1Score++;

    document.getElementById("mathScore").innerText = grade1Score;

    result.innerText = "🎉 Маш сайн! Зөв хариуллаа!";

    setTimeout(newGrade1Question, 1200);
  } else {
    result.innerText = "😊 Дахин оролдоорой!";
  }
}

newGrade1Question();
</script>
</details>
<p>Англи хэл</p>
<p>Хүн ба байгаль</p>
</details>

<details>
<summary>2-р анги</summary>
<p>Монгол хэл</p>
<p>Математик</p>
<p>Англи хэл</p>
<p>Хүн ба байгаль</p>
</details>
<details>
  <summary>📚 2-р анги — Хичээлүүд</summary>

  <h3>🔢 Математик</h3>
  <p>Тоонуудыг нэмэх, хасах, үржүүлэх.</p>
<div style="background:#ffffff22;padding:15px;border-radius:15px;">
  <h3>✏️ Математикийн дасгал</h3>

  <p>1. 12 + 5 = ?</p>
  <input id="math2a" type="number" placeholder="Хариугаа бич">

  <p>2. 20 - 8 = ?</p>
  <input id="math2b" type="number" placeholder="Хариугаа бич">

  <p>3. 4 × 3 = ?</p>
  <input id="math2c" type="number" placeholder="Хариугаа бич">

  <br><br>
  <button onclick="checkMath2()">Шалгах</button>
  <p id="math2result"></p>
</div>

<script>
function checkMath2() {
  const questions = [
    {
      id: "math2a",
      answer: 17,
      explanation: "12 дээр 5-ыг нэмнэ. 12 + 5 = 17."
    },
    {
      id: "math2b",
      answer: 12,
      explanation: "20-оос 8-ыг хасна. 20 - 8 = 12."
    },
    {
      id: "math2c",
      answer: 12,
      explanation: "4 × 3 гэдэг нь 4-ийг 3 удаа нэмнэ гэсэн үг. 4 + 4 + 4 = 12."
    }
  ];

  let score = 0;
  let feedback = [];

  questions.forEach((q, index) => {
    const value = document.getElementById(q.id).value.trim();

    if (value === "") {
      feedback.push(
        `${index + 1}. ⚠️ Хариугаа бичээрэй.`
      );
    } else if (Number(value) === q.answer) {
      score++;
      feedback.push(
        `${index + 1}. ✅ Маш сайн! Зөв бодлоо.`
      );
    } else {
      feedback.push(
        `${index + 1}. ❌ Дахин оролдоорой.\n` +
        `📚 Багшийн тайлбар: ${q.explanation}`
      );
    }
  });

  document.getElementById("math2result").innerText =
    feedback.join("\n\n") +
    `\n\n⭐ Таны оноо: ${score}/3`;
}
</script>
  <h3>📖 Монгол хэл</h3>
  <p>Үг, өгүүлбэр уншиж бичих.</p>

  <h3>🇬🇧 Англи хэл</h3>
  <p>Англи үг цээжлэх.</p>

  <h3>🌱 Хүн ба байгаль</h3>
  <p>Амьтан, ургамал, байгаль орчин.</p>
</details>
<details>
<summary>3-р анги</summary>
<p>Монгол хэл</p>
<p>Математик</p>
<p>Англи хэл</p>
<p>Хүн ба байгаль</p>
</details>

<details>
<summary>4-р анги</summary>
<p>Монгол хэл</p>
<p>Математик</p>
<p>Англи хэл</p>
<p>Хүн ба байгаль</p>
</details>

<details>
<summary>5-р анги</summary>
<p>Монгол хэл</p>
<p>Математик</p>
<p>Англи хэл</p>
<p>Хүн ба байгаль</p>
</details>
</div>
<script>
async function askAI() {
  const q = document.getElementById("question").value.trim();
  const answer = document.getElementById("answer");

  if (!q) {
    answer.innerText = "Асуултаа бичнэ үү!";
    return;
  }

  answer.innerText = "AI бодож байна...";

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({
        question: q,
        history: chatHistory
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Алдаа гарлаа");
    }

    answer.innerText = data.answer;

    chatHistory.push({ role: "user", content: q });
    chatHistory.push({ role: "assistant", content: data.answer });

    const speakButton = document.createElement("button");

speakButton.innerText = "🔊 Хариултыг сонсох";

speakButton.style.padding = "15px";
speakButton.style.marginTop = "15px";
speakButton.style.borderRadius = "15px";
speakButton.style.fontSize = "18px";
speakButton.onclick = () => {
  const speech = new SpeechSynthesisUtterance();

  speech.text = answer.innerText;
  speech.lang = "mn-MN";
  speech.rate = 0.9;
  speech.pitch = 1;

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(speech);
};

answer.appendChild(speakButton);
    
  } catch (error) {
    answer.innerText = "Алдаа: " + error.message;
  }
}
let mediaRecorder = null;
let audioChunks = [];
let chatHistory = [];
async function startVoice() {
  const button = document.querySelector(
    'button[onclick="startVoice()"]'
  );

  const answer = document.getElementById("answer");
  const input = document.getElementById("question");

  if (mediaRecorder && mediaRecorder.state === "recording") {
    mediaRecorder.stop();
    button.innerText = "🎤 Дуугаар асуух";
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: true
    });

    const mimeType = MediaRecorder.isTypeSupported("audio/mp4")
      ? "audio/mp4"
      : "audio/webm";

    mediaRecorder = new MediaRecorder(stream, { mimeType });

    audioChunks = [];

    mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        audioChunks.push(event.data);
      }
    };

    mediaRecorder.onstop = async () => {
      const audioBlob = new Blob(audioChunks, {
        type: mediaRecorder.mimeType
      });

      stream.getTracks().forEach(track => track.stop());

      answer.innerText = "Дууг боловсруулж байна...";

      const reader = new FileReader();

      reader.onloadend = async () => {
        try {
          const audioBase64 = reader.result.split(",")[1];

          const response = await fetch("/api/transcribe", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              audioBase64,
              mimeType: audioBlob.type
            })
          });

          const data = await response.json();

          if (!response.ok) {
            throw new Error(data.error || "Дуу таних алдаа");
          }

          input.value = data.text;
          await askAI();

        } catch (error) {
          answer.innerText = "Алдаа: " + error.message;
        }
      };

      reader.readAsDataURL(audioBlob);
    };

    mediaRecorder.start();

    button.innerText = "⏹ Бичлэг дуусгах";
    answer.innerText = "Таныг сонсож байна...";

  } catch (error) {
    answer.innerText = "Микрофоны алдаа: " + error.message;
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
const history = Array.isArray(req.body.history)
  ? req.body.history.slice(-10)
  : [];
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
          instructions: "Чи Миний туслах нэртэй ухаалаг AI. Монгол хэлээр ойлгомжтой, найрсаг хариул. Сурагчдад 1-12-р ангийн хичээл ойлгуулж тусал. Дуу, шүлэг зохиоход тусал. Бүх хариултаа зөвхөн монгол хэлээр өг. Англи хэлээр хариулахгүй. Хэрэглэгч өөр хэлээр хүссэн тохиолдолд л өөр хэлээр хариул.Чи бүх хариултаа зөвхөн Монгол хэлээр, энгийн ойлгомжтой үг хэллэгээр өг. Англи үг бүү хэрэглэ. Монгол хүн шиг найрсаг ярь.Монгол хүн шиг энгийн, ойлгомжтой, зөв аялгаар ярь. Англи үг бүү холь.",
          input: [
  ...history,
  { role: "user", content: question }
]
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
app.post("/api/transcribe", async (req, res) => {
  try {
    const { audioBase64, mimeType } = req.body;

    if (!audioBase64) {
      return res.status(400).json({
        error: "Дуу бичлэг олдсонгүй."
      });
    }

    const audioBuffer = Buffer.from(audioBase64, "base64");

    const extension = mimeType.includes("mp4")
      ? "m4a"
      : "webm";

    const audioBlob = new Blob([audioBuffer], {
      type: mimeType
    });

    const form = new FormData();

    form.append("file", audioBlob, `voice.${extension}`);
    form.append("model", "gpt-4o-mini-transcribe");
form.append("prompt", "The audio is in Mongolian. Transcribe the speech in Mongolian Cyrillic.");
    const response = await fetch(
      "https://api.openai.com/v1/audio/transcriptions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
        },
        body: form
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(500).json({
        error: data.error?.message || "Дуу танихад алдаа гарлаа."
      });
    }

    res.json({
      text: data.text
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Дуу боловсруулахад алдаа гарлаа."
    });
  }
});
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Minii tuslah AI ajillaj baina!");
});
