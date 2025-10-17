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

sendBtn.addEventListener("click", () => {
  const text = userInput.value.trim();
  if (!text) return;
  addMessage(text, "user");
  userInput.value = "";

  // временный ответ-заглушка от ИИ
  setTimeout(() => {
    const reply = "Это тестовая версия GeoLaw AI. В будущем я буду искать ответ по законам и приказам кадастровой деятельности 📚";
    addMessage(reply, "ai");
  }, 600);
});

userInput.addEventListener("keypress", e => {
  if (e.key === "Enter") sendBtn.click();
});
