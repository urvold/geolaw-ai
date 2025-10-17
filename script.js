const chatBox = document.getElementById("chatBox");
const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");

function addMessage(text, sender) {
  const div = document.createElement("div");
  div.classList.add("message", sender);
  div.innerText = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// Функция поиска по ФЗ-218
async function searchLaw(query) {
  try {
    const response = await fetch("laws/218fz.txt");
    const text = await response.text();
    const lowerQuery = query.toLowerCase();

    const results = text.split("\n").filter(line =>
      line.toLowerCase().includes(lowerQuery)
    ).slice(0, 3);

    if (results.length === 0) {
      return "Не нашёл прямого упоминания в ФЗ-218. Попробуй переформулировать вопрос.";
    }

    let answer = "📘 Нашёл в ФЗ-218:\n\n";
    results.forEach((r, i) => {
      answer += `${i + 1}. ${r.trim()}\n`;
    });
    answer += "\n💬 Пояснение: это выдержки из закона, регулирующего кадастровый учёт и регистрацию недвижимости.";

    return answer;
  } catch (e) {
    return "Ошибка при поиске закона. Проверь подключение к файлу.";
  }
}

sendBtn.addEventListener("click", async () => {
  const text = userInput.value.trim();
  if (!text) return;
  addMessage(text, "user");
  userInput.value = "";

  addMessage("Ищу ответ в ФЗ-218...", "ai");
  const reply = await searchLaw(text);
  addMessage(reply, "ai");
});

userInput.addEventListener("keypress", e => {
  if (e.key === "Enter") sendBtn.click();
});
