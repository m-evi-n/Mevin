const pyqState = {
  accuracyBars: [35, 49, 41, 58, 74],
  subjects: [
    { name: "Physics", complete: 65, score: 82 },
    { name: "History", complete: 30, score: 74 },
    { name: "Biology", complete: 90, score: 95 },
    { name: "Math", complete: 45, score: 68 },
    { name: "Chemistry", complete: 12, score: null }
  ],
  pyqRows: [
    { year: "2024 (Shift 1)", subject: "Advanced Mathematics", difficulty: "Hard", status: "Unsolved", action: "View Paper" },
    { year: "2023 (Final)", subject: "Modern History", difficulty: "Medium", status: "Solved", action: "Re-attempt" },
    { year: "2022 (Shift 2)", subject: "Organic Chemistry", difficulty: "Hard", status: "Unsolved", action: "View Paper" },
    { year: "2021 (Final)", subject: "Physics Mechanics", difficulty: "Medium", status: "Solved", action: "Re-attempt" }
  ]
};

function renderAccuracyBars() {
  const barsWrap = document.getElementById("accuracy-bars");
  if (!barsWrap) return;

  barsWrap.innerHTML = "";
  const max = Math.max(...pyqState.accuracyBars);

  pyqState.accuracyBars.forEach((value) => {
    const bar = document.createElement("div");
    bar.style.height = `${(value / max) * 100}%`;
    barsWrap.appendChild(bar);
  });
}

function renderSubjectCards() {
  const grid = document.getElementById("subject-grid");
  if (!grid) return;

  grid.innerHTML = "";
  pyqState.subjects.forEach((subject) => {
    const scoreText = subject.score === null ? "N/A" : `${subject.score}%`;
    const card = document.createElement("article");
    card.className = "subject-item";
    card.innerHTML = `
      <h3>${subject.name}</h3>
      <small>${subject.complete}% Complete</small>
      <div class="metrics">
        <span>Complete</span>
        <span>${scoreText} Score</span>
      </div>
      <div class="progress"><span style="width:${subject.complete}%"></span></div>
      <button class="start-btn" type="button">Start Quiz</button>
    `;
    grid.appendChild(card);
  });
}

function renderPyqTable(rows = pyqState.pyqRows) {
  const tableBody = document.getElementById("pyq-table-body");
  if (!tableBody) return;

  tableBody.innerHTML = "";
  rows.forEach((row) => {
    const tr = document.createElement("tr");
    const difficultyClass = row.difficulty.toLowerCase();
    const solvedClass = row.status.toLowerCase() === "solved" ? "solved" : "";
    tr.innerHTML = `
      <td>${row.year}</td>
      <td>${row.subject}</td>
      <td><span class="tag ${difficultyClass}">${row.difficulty}</span></td>
      <td><span class="status ${solvedClass}">${row.status}</span></td>
      <td><a class="action-link" href="#">${row.action}</a></td>
    `;
    tableBody.appendChild(tr);
  });
}

function initNoticeDismiss() {
  const closeBtn = document.getElementById("close-notice");
  const notice = document.getElementById("notice");
  if (!closeBtn || !notice) return;

  closeBtn.addEventListener("click", () => {
    notice.style.display = "none";
  });
}

function initSort() {
  const sortBtn = document.getElementById("sort-btn");
  if (!sortBtn) return;

  let ascending = false;
  sortBtn.addEventListener("click", () => {
    ascending = !ascending;
    const sortedRows = [...pyqState.pyqRows].sort((a, b) => {
      if (ascending) return a.year.localeCompare(b.year);
      return b.year.localeCompare(a.year);
    });
    renderPyqTable(sortedRows);
  });
}

function initPyqPage() {
  renderAccuracyBars();
  renderSubjectCards();
  renderPyqTable();
  initNoticeDismiss();
  initSort();
}

document.addEventListener("DOMContentLoaded", initPyqPage);
