const questionScreen = document.getElementById("question-screen");
const plannerScreen = document.getElementById("planner-screen");
const yesButton = document.getElementById("yes-button");
const noButton = document.getElementById("no-button");
const buttonArea = document.getElementById("button-area");
const hint = document.getElementById("hint");
const choiceButtons = document.querySelectorAll(".choice");
const selectedPlan = document.getElementById("selected-plan");
const suggestion = document.getElementById("suggestion");
const submitButton = document.getElementById("submit-button");
const selectionHint = document.getElementById("selection-hint");

yesButton.addEventListener("click", () => {
  questionScreen.classList.add("hidden");
  plannerScreen.classList.remove("hidden");
});

function dodgeNo() {
  const area = buttonArea.getBoundingClientRect();
  const button = noButton.getBoundingClientRect();
  const maxX = Math.max(0, area.width - button.width);
  const maxY = 90;
  noButton.style.position = "absolute";
  noButton.style.left = `${Math.random() * maxX}px`;
  noButton.style.top = `${Math.random() * maxY - 15}px`;
  hint.textContent = "Hehe, that button seems a little shy. Try again! 💗";
}
noButton.addEventListener("mouseenter", dodgeNo);
noButton.addEventListener("touchstart", (event) => { event.preventDefault(); dodgeNo(); }, { passive:false });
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
