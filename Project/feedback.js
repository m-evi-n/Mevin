const instructors = [
  "Dr. Aris Thorne - Physics",
  "Prof. Elena Vance - Ethics",
  "Marcus Wright - Communication",
  "Dr. Mira Solis - Mathematics",
  "Prof. Caleb Stone - Chemistry"
];

function initInstructorSearch() {
  const input = document.getElementById("instructor-search");
  const list = document.getElementById("instructor-list");
  if (!input || !list) return;

  function renderOptions(term = "") {
    const normalized = term.toLowerCase().trim();
    const filtered = instructors.filter((item) => item.toLowerCase().includes(normalized));

    list.innerHTML = "";
    filtered.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      li.addEventListener("click", () => {
        input.value = item;
        list.classList.remove("show");
      });
      list.appendChild(li);
    });

    list.classList.toggle("show", filtered.length > 0 && document.activeElement === input);
  }

  input.addEventListener("focus", () => renderOptions(input.value));
  input.addEventListener("input", (event) => renderOptions(event.target.value));

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".search-select")) {
      list.classList.remove("show");
    }
  });
}

function initSliderValue(inputId, valueId) {
  const input = document.getElementById(inputId);
  const value = document.getElementById(valueId);
  if (!input || !value) return;

  const update = () => {
    value.textContent = `${input.value}/10`;
  };

  input.addEventListener("input", update);
  update();
}

function initCommentCounter() {
  const comment = document.getElementById("comment");
  const count = document.getElementById("comment-count");
  if (!comment || !count) return;

  const update = () => {
    count.textContent = String(comment.value.length);
  };

  comment.addEventListener("input", update);
  update();
}

function initAnonymousToggle() {
  const toggle = document.getElementById("anonymous");
  const status = document.getElementById("identity-status");
  if (!toggle || !status) return;

  const update = () => {
    status.textContent = toggle.checked ? "IDENTITY HIDDEN" : "PUBLIC SUBMISSION";
  };

  toggle.addEventListener("change", update);
  update();
}

function initSubmit() {
  const button = document.getElementById("submit-btn");
  const comment = document.getElementById("comment");
  const instructorInput = document.getElementById("instructor-search");
  const anonymous = document.getElementById("anonymous");
  if (!button || !comment || !instructorInput || !anonymous) return;

  button.addEventListener("click", () => {
    if (!instructorInput.value.trim()) {
      alert("Please select an instructor before submitting.");
      return;
    }

    if (!comment.value.trim()) {
      alert("Please add a short comment before submitting.");
      return;
    }

    console.log("Feedback submitted", {
      instructor: instructorInput.value,
      clarity: document.getElementById("clarity")?.value,
      responsiveness: document.getElementById("responsive")?.value,
      material: document.getElementById("material")?.value,
      comment: comment.value,
      anonymous: anonymous.checked
    });

    alert("Feedback submitted successfully.");
  });
}

function initFeedbackPage() {
  initInstructorSearch();
  initSliderValue("clarity", "clarity-value");
  initSliderValue("responsive", "responsive-value");
  initSliderValue("material", "material-value");
  initCommentCounter();
  initAnonymousToggle();
  initSubmit();
}

document.addEventListener("DOMContentLoaded", initFeedbackPage);
