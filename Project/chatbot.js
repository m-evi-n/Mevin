const chatFeed = document.getElementById("chatFeed");
const input = document.getElementById("chatInput");
const sendBtn = document.getElementById("sendBtn");
const chips = document.querySelectorAll(".chip");
const closeBanner = document.getElementById("closeBanner");
const banner = document.getElementById("banner");

const mockReplies = [
  "Great question. Start by identifying the rate function, then integrate it over the interval to get total change.",
  "You can think of this as area under the curve. If the rate is velocity, area gives displacement.",
  "Let's break it down step by step and then try a quick practice question."
];

function scrollToBottom() {
  chatFeed.scrollTop = chatFeed.scrollHeight;
}

function createMessage(content, isUser = false) {
  const message = document.createElement("article");
  message.className = `message ${isUser ? "user-message" : "ai-message"}`;
  const paragraph = document.createElement("p");
  paragraph.textContent = content;
  message.appendChild(paragraph);
  return message;
}

function createTypingBubble() {
  const bubble = document.createElement("article");
  bubble.className = "message ai-message typing";
  bubble.id = "typingBubble";
  bubble.innerHTML = "<span></span><span></span><span></span>";
  return bubble;
}

function sendMessage(text) {
  const cleaned = text.trim();
  if (!cleaned) return;

  chatFeed.appendChild(createMessage(cleaned, true));
  input.value = "";
  scrollToBottom();

  const typing = createTypingBubble();
  chatFeed.appendChild(typing);
  scrollToBottom();

  setTimeout(() => {
    const typingBubble = document.getElementById("typingBubble");
    if (typingBubble) typingBubble.remove();

    const reply = mockReplies[Math.floor(Math.random() * mockReplies.length)];
    chatFeed.appendChild(createMessage(reply));
    scrollToBottom();
  }, 1100);
}

sendBtn.addEventListener("click", () => sendMessage(input.value));

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    sendMessage(input.value);
  }
});

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    input.value = chip.textContent.trim();
    input.focus();
  });
});

closeBanner.addEventListener("click", () => {
  banner.style.display = "none";
});
