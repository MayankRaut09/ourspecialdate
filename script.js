const card = document.querySelector(".card");
const questionScreen = document.getElementById("question-screen");
const plannerScreen = document.getElementById("planner-screen");
const yesButton = document.getElementById("yes-button");
const noButton = document.getElementById("no-button");
const hint = document.getElementById("hint");
const choiceButtons = document.querySelectorAll(".choice");
const selectedPlan = document.getElementById("selected-plan");
const suggestion = document.getElementById("suggestion");
const submitButton = document.getElementById("submit-button");
const selectionHint = document.getElementById("selection-hint");
const dateForm = document.querySelector('form[name="date-plan"]');

let dodgeCount = 0;
const dodgeMessages = [
  "Hehe, that button seems a little shy. Try again! 💗",
  "Oops, too slow! 😉",
  "Nice try, but Saturday is calling! ✨",
  "Error 404: 'No' not found 💕",
  "Okay, you're just teasing me now! 😂"
];

yesButton.addEventListener("click", () => {
  questionScreen.classList.add("hidden");
  plannerScreen.classList.remove("hidden");
});

function dodgeNo(event) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }

  dodgeCount++;

  // Shrink "No" slightly and grow "YES" slightly with each tap (capped so layout stays clean)
  const noScale = Math.max(0.65, 1 - dodgeCount * 0.06);
  const yesScale = Math.min(1.25, 1 + dodgeCount * 0.04);
  noButton.style.transform = `scale(${noScale})`;
  yesButton.style.transform = `scale(${yesScale})`;

  // Move No button to be a direct child of .card so it can jump anywhere inside the card safely
  if (noButton.parentElement !== card) {
    card.appendChild(noButton);
  }

  const cardRect = card.getBoundingClientRect();
  const btnRect = noButton.getBoundingClientRect();
  const yesRect = yesButton.getBoundingClientRect();

  const padding = 20;
  const maxX = Math.max(padding, cardRect.width - btnRect.width - padding);
  const maxY = Math.max(padding, cardRect.height - btnRect.height - padding);

  let randomX, randomY, overlap;
  let attempts = 0;

  do {
    randomX = padding + Math.random() * (maxX - padding);
    randomY = padding + Math.random() * (maxY - padding);

    const futureLeft = cardRect.left + randomX;
    const futureTop = cardRect.top + randomY;

    // Keep a generous 20px buffer around the YES button for thumbs
    overlap = !(
      futureLeft + btnRect.width < yesRect.left - 20 ||
      futureLeft > yesRect.right + 20 ||
      futureTop + btnRect.height < yesRect.top - 20 ||
      futureTop > yesRect.bottom + 20
    );
    attempts++;
  } while (overlap && attempts < 25);

  noButton.style.position = "absolute";
  noButton.style.left = `${randomX}px`;
  noButton.style.top = `${randomY}px`;
  noButton.style.zIndex = "10";

  hint.textContent = dodgeMessages[(dodgeCount - 1) % dodgeMessages.length];
}

// Handles both mobile touch and desktop mouse
noButton.addEventListener("touchstart", dodgeNo, { passive: false });
noButton.addEventListener("mouseenter", dodgeNo);
noButton.addEventListener("click", dodgeNo);

choiceButtons.forEach(button => {
  button.addEventListener("click", () => {
    choiceButtons.forEach(item => item.classList.remove("selected"));
    button.classList.add("selected");
    selectedPlan.value = button.dataset.choice;
    updateSubmit();
  });
});

suggestion.addEventListener("input", updateSubmit);

function updateSubmit() {
  const hasChoice = selectedPlan.value.trim().length > 0;
  const hasSuggestion = suggestion.value.trim().length > 0;
  submitButton.disabled = !(hasChoice || hasSuggestion);
  selectionHint.textContent = hasChoice || hasSuggestion
    ? "Perfect! Send it over when you're ready. 💌"
    : "Pick an option or write your own idea.";
}

if (dateForm) {
  dateForm.addEventListener("submit", () => {
    sessionStorage.setItem("dateChoice", selectedPlan.value);
    sessionStorage.setItem("dateSuggestion", suggestion.value.trim());
  });
}
