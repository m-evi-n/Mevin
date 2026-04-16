const state = {
  weeklyScores: [42, 56, 84, 64, 100, 74],
  weeklyLabels: ["WK 1", "WK 2", "WK 3", "WK 4", "WK 5", "WK 6"],
  barColors: ["#2e323d", "#3a3f4a", "#4a4f59", "#3d424c", "#555b67", "var(--accent)"],
  completionTotal: 72,
  subjects: [
    { name: "Math", progress: 80, color: "#7d7eff" },
    { name: "Science", progress: 65, color: "#ff6a00" },
    { name: "English", progress: 92, color: "#2f9bff" },
    { name: "History", progress: 45, color: "#8a8f99" }
  ],
  pyqTasks: [
    {
      topic: "PHYSICS - MECHANICS",
      title: "Calculate the tension in a string of a simple pendulum if...",
      failedOn: "Oct 12",
      priority: "high"
    },
    {
      topic: "CHEMISTRY - ORGANIC",
      title: "Identify the major product in the following reaction sequence...",
      failedOn: "Oct 10",
      priority: "medium"
    }
  ],
  lastViewed: {
    name: "Biotechnology",
    chapter: "Chapter 4.2"
  },
  recentItems: [
    { name: "Quantum_Physics_Notes.pdf", opened: "Opened 2 hours ago" },
    { name: "Revision_Checklist.docx", opened: "Opened yesterday" },
    { name: "Chemistry_MCQs.pdf", opened: "Opened 3 days ago" }
  ]
};

function initNavState() {
  const navItems = document.querySelectorAll(".nav-item");
  navItems.forEach((item) => {
    item.addEventListener("click", () => {
      navItems.forEach((nav) => nav.classList.remove("is-active"));
      item.classList.add("is-active");
    });
  });
}

function initChartBars() {
  const chart = document.getElementById("bar-chart");
  if (!chart) return;
  chart.innerHTML = "";

  const max = Math.max(...state.weeklyScores);
  state.weeklyScores.forEach((score, index) => {
    const item = document.createElement("div");
    item.className = "bar-item";

    const bar = document.createElement("div");
    bar.className = "bar";
    if (index === state.weeklyScores.length - 1) {
      bar.classList.add("is-current");
    }
    bar.style.background = state.barColors[index];
    bar.style.height = `${(score / max) * 100}%`;

    const label = document.createElement("small");
    label.textContent = state.weeklyLabels[index];

    item.appendChild(bar);
    item.appendChild(label);
    chart.appendChild(item);
  });
}

function initDonutProgress() {
  const donut = document.getElementById("donut-chart");
  const value = document.getElementById("donut-value");
  const legend = document.getElementById("subject-legend");
  if (!donut || !value || !legend) return;

  const total = state.completionTotal;
  donut.style.background = `conic-gradient(var(--accent) ${total}%, #2b303c 0)`;
  value.textContent = `${total}%`;

  legend.innerHTML = "";
  state.subjects.forEach((subject) => {
    const item = document.createElement("li");
    item.innerHTML = `<span class="legend-dot" style="background:${subject.color}"></span>${subject.name} (${subject.progress}%)`;
    legend.appendChild(item);
  });
}

function renderPyqTasks() {
  const list = document.getElementById("task-list");
  if (!list) return;
  list.innerHTML = "";

  state.pyqTasks.forEach((task) => {
    const taskCard = document.createElement("article");
    taskCard.className = "task";
    taskCard.innerHTML = `
      <div class="task-top">
        <div>
          <small>${task.topic}</small>
          <p class="task-title">${task.title}</p>
        </div>
        <span class="priority ${task.priority}">${task.priority.toUpperCase()}</span>
      </div>
      <p class="task-meta">Failed on: ${task.failedOn}</p>
      <button class="retry-btn" type="button">Re-attempt</button>
    `;
    list.appendChild(taskCard);
  });
}

function renderLastViewed() {
  const container = document.getElementById("last-viewed");
  if (!container) return;
  container.innerHTML = `
    <div class="last-viewed-item">
      <span class="subject-icon">&#129514;</span>
      <div>
        <strong>${state.lastViewed.name}</strong>
        <p class="task-meta">${state.lastViewed.chapter}</p>
      </div>
    </div>
  `;
}

function renderRecentList(items = state.recentItems) {
  const container = document.getElementById("recent-list");
  if (!container) return;
  container.innerHTML = "";

  items.forEach((file) => {
    const item = document.createElement("article");
    item.className = "recent-item";
    item.innerHTML = `
      <p>${file.name}</p>
      <small>${file.opened}</small>
    `;
    container.appendChild(item);
  });
}

function initAnnouncementClose() {
  const closeButton = document.getElementById("announcement-close");
  const announcement = document.getElementById("announcement");
  if (!closeButton || !announcement) return;

  closeButton.addEventListener("click", () => {
    announcement.style.display = "none";
  });
}

function initSearch() {
  const searchInput = document.getElementById("search-input");
  if (!searchInput) return;

  searchInput.addEventListener("input", (event) => {
    const term = event.target.value.toLowerCase().trim();
    if (!term) {
      renderRecentList(state.recentItems);
      return;
    }

    const filtered = state.recentItems.filter((item) => item.name.toLowerCase().includes(term));
    renderRecentList(filtered);
  });
}

function initChatWidget() {
  const widget = document.getElementById("chat-widget");
  const toggleButton = document.getElementById("chat-toggle");
  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");
  const chatBody = document.getElementById("chat-body");
  if (!widget || !toggleButton || !chatForm || !chatInput || !chatBody) return;

  toggleButton.addEventListener("click", () => {
    widget.classList.toggle("is-minimized");
  });

  chatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;

    const userMessage = document.createElement("div");
    userMessage.className = "message user";
    userMessage.textContent = text;
    chatBody.appendChild(userMessage);

    const assistantMessage = document.createElement("div");
    assistantMessage.className = "message assistant";
    assistantMessage.textContent = "Great question. Try revising key formulas first, then attempt 3 PYQs.";
    chatBody.appendChild(assistantMessage);

    chatInput.value = "";
    chatBody.scrollTop = chatBody.scrollHeight;
  });
}

function initPyqNavigation() {
  const pyqButton = document.getElementById("pyq-nav-btn");
  if (!pyqButton) return;

  pyqButton.addEventListener("click", () => {
    window.location.href = "pyq.html";
  });
}

function initFlashcardNavigation() {
  const flashcardButton = document.getElementById("flashcard-nav-btn");
  if (!flashcardButton) return;

  flashcardButton.addEventListener("click", () => {
    window.location.href = "flashcard.html";
  });
}

function initAcademicNavigation() {
  const academicButton = document.getElementById("academic-nav-btn");
  if (!academicButton) return;

  academicButton.addEventListener("click", () => {
    window.location.href = "subject.html";
  });
}

function initQuizNavigation() {
  const quizButton = document.getElementById("quiz-nav-btn");
  if (!quizButton) return;

  quizButton.addEventListener("click", () => {
    window.location.href = "quiz.html";
  });
}

function initChatbotNavigation() {
  const chatbotButton = document.getElementById("chatbot-nav-btn");
  if (!chatbotButton) return;

  chatbotButton.addEventListener("click", () => {
    window.location.href = "chatbot.html";
  });
}

function initFeedbackNavigation() {
  const feedbackButton = document.getElementById("feedback-nav-btn");
  if (!feedbackButton) return;

  feedbackButton.addEventListener("click", () => {
    window.location.href = "feedback.html";
  });
}

function initDashboard() {
  initNavState();
  initPyqNavigation();
  initFlashcardNavigation();
  initAcademicNavigation();
  initQuizNavigation();
  initChatbotNavigation();
  initFeedbackNavigation();
  initChartBars();
  initDonutProgress();
  renderPyqTasks();
  renderLastViewed();
  renderRecentList();
  initAnnouncementClose();
  initSearch();
  initChatWidget();
}

document.addEventListener("DOMContentLoaded", initDashboard);
