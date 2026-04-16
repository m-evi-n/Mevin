const flashcardState = {
  streakDays: 12,
  memorizedPoints: 4850,
  takeaways: [
    "Wave-particle duality explains how light and matter exhibit both wave and particle behavior.",
    "The Schrodinger equation describes how a quantum state changes over time.",
    "Heisenberg uncertainty limits precise position and momentum measurement.",
    "Quantum entanglement links particles across distance through correlated states.",
    "Observation can collapse a superposed quantum state to a single outcome."
  ],
  decks: [
    { title: "Cell Biology 101", cards: 45, lastStudied: "2d ago", mastery: 82 },
    { title: "Earth Sciences", cards: 120, lastStudied: "yesterday", mastery: 34 },
    { title: "Pure Mathematics", cards: 88, lastStudied: "new deck", mastery: 10 }
  ],
  chapterPoints: [
    { chapter: "Atomic Structure", points: 42 },
    { chapter: "Chemical Bonding", points: 38 },
    { chapter: "Thermodynamics", points: 58 }
  ]
};

function formatNumber(num) {
  return new Intl.NumberFormat("en-US").format(num);
}

function renderHeaderStats() {
  const streakValue = document.getElementById("streak-value");
  const pointsValue = document.getElementById("points-value");
  if (!streakValue || !pointsValue) return;
  streakValue.textContent = flashcardState.streakDays;
  pointsValue.textContent = formatNumber(flashcardState.memorizedPoints);
}

function renderTakeaways() {
  const takeawayList = document.getElementById("takeaway-list");
  if (!takeawayList) return;

  takeawayList.innerHTML = "";
  flashcardState.takeaways.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    takeawayList.appendChild(li);
  });
}

function renderDecks() {
  const deckGrid = document.getElementById("deck-grid");
  if (!deckGrid) return;

  deckGrid.innerHTML = "";
  flashcardState.decks.forEach((deck) => {
    const card = document.createElement("article");
    card.className = "deck-card";
    card.innerHTML = `
      <small>${deck.cards} Cards - Last studied ${deck.lastStudied}</small>
      <h4>${deck.title}</h4>
      <p class="mastery">Mastery ${deck.mastery}%</p>
      <div class="mastery-line">
        <span class="mastery-fill" style="width:${deck.mastery}%"></span>
      </div>
      <button class="review-btn" type="button">Review</button>
    `;
    deckGrid.appendChild(card);
  });

  const createDeck = document.createElement("article");
  createDeck.className = "deck-create";
  createDeck.innerHTML = `<button type="button">+ Create New Deck</button>`;
  deckGrid.appendChild(createDeck);
}

function renderChapterPoints() {
  const chapterList = document.getElementById("chapter-list");
  if (!chapterList) return;

  chapterList.innerHTML = "";
  flashcardState.chapterPoints.forEach((row, index) => {
    const item = document.createElement("div");
    item.className = "chapter-row";
    item.innerHTML = `
      <span class="chapter-name">${String(index + 1).padStart(2, "0")} ${row.chapter}</span>
      <span class="chapter-points">${row.points} Points</span>
    `;
    chapterList.appendChild(item);
  });
}

function initSidebarNavigation() {
  const dashboardButton = document.getElementById("dashboard-nav-btn");
  const pyqButton = document.getElementById("pyq-nav-btn");
  const subjectButton = document.getElementById("subject-nav-btn");
  const quizButton = document.getElementById("quiz-nav-btn");
  const chatbotButton = document.getElementById("chatbot-nav-btn");
  const feedbackButton = document.getElementById("feedback-nav-btn");

  if (dashboardButton) {
    dashboardButton.addEventListener("click", () => {
      window.location.href = "index.html";
    });
  }

  if (pyqButton) {
    pyqButton.addEventListener("click", () => {
      window.location.href = "pyq.html";
    });
  }

  if (subjectButton) {
    subjectButton.addEventListener("click", () => {
      window.location.href = "subject.html";
    });
  }

  if (quizButton) {
    quizButton.addEventListener("click", () => {
      window.location.href = "quiz.html";
    });
  }

  if (chatbotButton) {
    chatbotButton.addEventListener("click", () => {
      window.location.href = "chatbot.html";
    });
  }

  if (feedbackButton) {
    feedbackButton.addEventListener("click", () => {
      window.location.href = "feedback.html";
    });
  }
}

function initFlashcardPage() {
  initSidebarNavigation();
  renderHeaderStats();
  renderTakeaways();
  renderDecks();
  renderChapterPoints();
}

document.addEventListener("DOMContentLoaded", initFlashcardPage);
