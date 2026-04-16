const quizState = {
  activeTab: "catchup",
  statusFilter: "unfinished",
  difficultyFilter: "hard",
  searchTerm: "",
  runningCardId: null,
  highlight: {
    subject: "Krebs Cycle",
    percent: 75,
    level: "Intermediate",
    correct: 12,
    total: 15
  },
  subjects: [
    {
      id: "bio-cell",
      name: "Cellular Biology",
      topic: "Genetics, Mitosis, and Bioenergetics",
      completion: 88,
      strength: "Peak",
      difficulty: "hard",
      finished: false,
      meter: 89,
      color: "#ff8c33"
    },
    {
      id: "calc-2",
      name: "Advanced Calculus II",
      topic: "Differential Equations and Integration",
      completion: 42,
      strength: "Stable",
      difficulty: "medium",
      finished: false,
      meter: 45,
      color: "#5489ff"
    },
    {
      id: "history-modern",
      name: "Modern World History",
      topic: "The Industrial Revolution and Beyond",
      completion: 12,
      strength: "Needs Focus",
      difficulty: "hard",
      finished: false,
      meter: 14,
      color: "#ff5f68"
    },
    {
      id: "thermo",
      name: "Thermodynamics",
      topic: "Laws, Entropy, and Engine Cycles",
      completion: 100,
      strength: "Mastered",
      difficulty: "hard",
      finished: true,
      meter: 100,
      color: "#3ccf9b"
    }
  ]
};

function getStrengthClass(strength) {
  const normalized = strength.toLowerCase();
  if (normalized === "peak" || normalized === "mastered") return "peak";
  if (normalized === "stable") return "stable";
  return "focus";
}

function updateRing() {
  const ring = document.getElementById("ring");
  const value = document.getElementById("ring-value");
  const subject = document.getElementById("ring-subject");
  const meta = document.getElementById("ring-meta");
  if (!ring || !value || !subject || !meta) return;

  const { percent, level, correct, total } = quizState.highlight;
  ring.style.background = `conic-gradient(var(--accent) ${percent}%, #22365f 0)`;
  value.textContent = `${percent}%`;
  subject.textContent = quizState.highlight.subject;
  meta.textContent = `Level: ${level} · ${correct}/${total} Correct`;
}

function getFilteredSubjects() {
  return quizState.subjects.filter((item) => {
    const matchesStatus =
      quizState.statusFilter === "all" ||
      (quizState.statusFilter === "unfinished" && !item.finished);
    const matchesDifficulty =
      quizState.difficultyFilter === "all" || item.difficulty === quizState.difficultyFilter;
    const matchesSearch =
      quizState.searchTerm.length === 0 ||
      item.name.toLowerCase().includes(quizState.searchTerm) ||
      item.topic.toLowerCase().includes(quizState.searchTerm);
    return matchesStatus && matchesDifficulty && matchesSearch;
  });
}

function renderCards() {
  const cardsWrap = document.getElementById("subject-cards");
  if (!cardsWrap) return;
  const data = getFilteredSubjects();

  cardsWrap.innerHTML = "";
  if (data.length === 0) {
    cardsWrap.innerHTML = '<div class="empty">No subjects match this filter.</div>';
    return;
  }

  data.forEach((subject) => {
    const card = document.createElement("article");
    card.className = "subject-card";

    const meterClass = getStrengthClass(subject.strength);
    const running = subject.id === quizState.runningCardId;

    card.innerHTML = `
      <h3>${subject.name}</h3>
      <p>${subject.topic}</p>
      <div class="score-row">
        <span>COMPLETION</span>
        <strong>${subject.completion}%</strong>
      </div>
      <div class="meter"><span style="width:${subject.meter}%; background:${subject.color};"></span></div>
      <div class="meter-label">
        <span>STRENGTH METER</span>
        <span class="${meterClass}">${subject.strength.toUpperCase()}</span>
      </div>
      <button class="start-btn ${running ? "is-running" : ""}" data-id="${subject.id}" type="button">
        ${running ? "Launching..." : "Start Quiz"}
      </button>
    `;
    cardsWrap.appendChild(card);
  });
}

function setTab(tabId) {
  quizState.activeTab = tabId;
  const tabs = document.querySelectorAll(".tab");
  tabs.forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.tab === tabId);
  });

  const desc = document.getElementById("catchup-desc");
  const heading = document.getElementById("focus-subject");
  if (!desc || !heading) return;

  if (tabId === "mastery") {
    heading.textContent = "Subject Mastery";
    desc.textContent = "Review weak areas first and convert them into your next score boost.";
  } else {
    heading.textContent = "The Krebs Cycle";
    desc.textContent =
      "Yesterday's lecture notes are ready to be tested. Keep your momentum going!";
  }
}

function initTabs() {
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => setTab(tab.dataset.tab));
  });
}

function initFilters() {
  const filterButtons = document.querySelectorAll(".filter");
  const difficultyFilter = document.getElementById("difficulty-filter");
  if (!difficultyFilter) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      quizState.statusFilter = button.dataset.status;
      filterButtons.forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
      renderCards();
    });
  });

  difficultyFilter.addEventListener("change", () => {
    quizState.difficultyFilter = difficultyFilter.value;
    renderCards();
  });
}

function initSearch() {
  const input = document.getElementById("search-quizzes");
  if (!input) return;

  input.addEventListener("input", (event) => {
    quizState.searchTerm = event.target.value.trim().toLowerCase();
    renderCards();
  });
}

function initCardActions() {
  const cardsWrap = document.getElementById("subject-cards");
  if (!cardsWrap) return;

  cardsWrap.addEventListener("click", (event) => {
    const btn = event.target.closest(".start-btn");
    if (!btn) return;

    const id = btn.dataset.id;
    const subject = quizState.subjects.find((item) => item.id === id);
    if (!subject) return;

    quizState.runningCardId = id;
    quizState.highlight.subject = subject.name;
    quizState.highlight.percent = subject.completion;
    quizState.highlight.level = subject.completion >= 70 ? "Intermediate" : "Beginner";
    quizState.highlight.correct = Math.round((subject.completion / 100) * 15);
    quizState.highlight.total = 15;

    updateRing();
    renderCards();

    window.setTimeout(() => {
      quizState.runningCardId = null;
      renderCards();
    }, 850);
  });
}

function initCatchupActions() {
  const sprintBtn = document.getElementById("sprint-btn");
  const recapBtn = document.getElementById("recap-btn");
  if (!sprintBtn || !recapBtn) return;

  sprintBtn.addEventListener("click", () => {
    sprintBtn.textContent = "Sprint Started";
    sprintBtn.disabled = true;
    window.setTimeout(() => {
      sprintBtn.textContent = "The Sprint";
      sprintBtn.disabled = false;
    }, 1200);
  });

  recapBtn.addEventListener("click", () => {
    setTab("mastery");
  });
}

function initQuizPage() {
  updateRing();
  renderCards();
  initTabs();
  initFilters();
  initSearch();
  initCardActions();
  initCatchupActions();
}

document.addEventListener("DOMContentLoaded", initQuizPage);
