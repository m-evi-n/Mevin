const navButtons = document.querySelectorAll(".nav-btn");
navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    navButtons.forEach((item) => item.classList.remove("active"));
    btn.classList.add("active");
  });
});

const dashboardNavButton = document.getElementById("dashboard-nav-btn");
const pyqNavButton = document.getElementById("pyq-nav-btn");
const flashcardNavButton = document.getElementById("flashcard-nav-btn");
const subjectNavButton = document.getElementById("subject-nav-btn");
const quizNavButton = document.getElementById("quiz-nav-btn");
const chatbotNavButton = document.getElementById("chatbot-nav-btn");
const feedbackNavButton = document.getElementById("feedback-nav-btn");

if (dashboardNavButton) {
  dashboardNavButton.addEventListener("click", () => {
    window.location.href = "index.html";
  });
}

if (pyqNavButton) {
  pyqNavButton.addEventListener("click", () => {
    window.location.href = "pyq.html";
  });
}

if (flashcardNavButton) {
  flashcardNavButton.addEventListener("click", () => {
    window.location.href = "flashcard.html";
  });
}

if (subjectNavButton) {
  subjectNavButton.addEventListener("click", () => {
    window.location.href = "subject.html";
  });
}

if (quizNavButton) {
  quizNavButton.addEventListener("click", () => {
    window.location.href = "quiz.html";
  });
}

if (chatbotNavButton) {
  chatbotNavButton.addEventListener("click", () => {
    window.location.href = "chatbot.html";
  });
}

if (feedbackNavButton) {
  feedbackNavButton.addEventListener("click", () => {
    window.location.href = "feedback.html";
  });
}

const searchInput = document.getElementById("search-input");
const subjectCards = document.querySelectorAll(".subject-card");
searchInput.addEventListener("input", (event) => {
  const term = event.target.value.toLowerCase().trim();
  subjectCards.forEach((card) => {
    const name = card.dataset.name || "";
    card.classList.toggle("hidden", term && !name.includes(term));
  });
});

const chatWidget = document.getElementById("chat-widget");
const chatToggle = document.getElementById("chat-toggle");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const chatBody = document.getElementById("chat-body");

chatToggle.addEventListener("click", () => {
  chatWidget.classList.toggle("min");
});

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = chatInput.value.trim();
  if (!text) return;

  const userMessage = document.createElement("div");
  userMessage.className = "msg user";
  userMessage.textContent = text;
  chatBody.appendChild(userMessage);

  const assistantMessage = document.createElement("div");
  assistantMessage.className = "msg assistant";
  assistantMessage.textContent = "Try revising this topic for 20 minutes and then attempt one PYQ.";
  chatBody.appendChild(assistantMessage);

  chatInput.value = "";
  chatBody.scrollTop = chatBody.scrollHeight;
});

const resumeButton = document.getElementById("resume-btn");
resumeButton.addEventListener("click", () => {
  resumeButton.textContent = "Opening Session...";
  setTimeout(() => {
    resumeButton.textContent = "Resume Session \u27A4";
  }, 900);
});
