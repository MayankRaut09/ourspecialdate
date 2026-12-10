const card = document.querySelector(".card");
const questionScreen = document.getElementById("question-screen");
const plannerScreen = document.getElementById("planner-screen");
const successScreen = document.getElementById("success-screen");
const yesButton = document.getElementById("yes-button");
const noButton = document.getElementById("no-button");
const hint = document.getElementById("hint");
const choiceButtons = document.querySelectorAll(".choice");
const selectedPlan = document.getElementById("selected-plan");
const selectedCraving = document.getElementById("selected-craving");
const selectedTime = document.getElementById("selected-time");
const selectedPerk = document.getElementById("selected-perk");
const customTimeWrap = document.getElementById("custom-time-wrap");
const customTimeInput = document.getElementById("custom-time-input");
const suggestion = document.getElementById("suggestion");
const submitButton = document.getElementById("submit-button");
const selectionHint = document.getElementById("selection-hint");
const dateForm = document.getElementById("date-form");
const lockinModal = document.getElementById("lockin-modal");

let dodgeCount = 0;
let isSubmitting = false;

const dodgeMessages = [
  "Hehe, that button seems a little shy. Try again! 💗",
  "Oops, too slow! 😉",
  "Nice try, but Saturday lunch is calling! ✨",
  "Error 404: 'No' not found 💕",
  "Okay, you're just teasing me now! 😂"
];

// Confetti & Hearts Burst Animation
function launchConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const symbols = ["💗", "💖", "✨", "🌸", "♥"];
  const colors = ["#e97898", "#ffb3c6", "#ff758f", "#ffc2d1", "#c9184a"];
  const particles = [];

  for (let i = 0; i < 65; i++) {
    particles.push({
      x: canvas.width / 2 + (Math.random() - 0.5) * 140,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 14,
      vy: (Math.random() - 1.2) * 13,
      size: 10 + Math.random() * 12,
      color: colors[Math.floor(Math.random() * colors.length)],
      symbol: Math.random() > 0.45 ? symbols[Math.floor(Math.random() * symbols.length)] : null,
      rotation: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 10,
      alpha: 1
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.35;
      p.rotation += p.vRot;
      p.alpha -= 0.013;

      if (p.alpha > 0) {
        alive = true;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);

        if (p.symbol) {
          ctx.font = `${p.size}px sans-serif`;
          ctx.fillText(p.symbol, -p.size / 2, p.size / 2);
        } else {
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        }
        ctx.restore();
      }
    });

    if (alive) requestAnimationFrame(animate);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  animate();
}

// YES button click: hide question AND runaway No button, trigger confetti
yesButton.addEventListener("click", () => {
  if (navigator.vibrate) navigator.vibrate([40, 30, 60]);
  launchConfetti();
  questionScreen.classList.add("hidden");
  noButton.classList.add("hidden");
  plannerScreen.classList.remove("hidden");
});

// Mobile & Desktop runaway No button
function dodgeNo(event) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }
  if (plannerScreen && !plannerScreen.classList.contains("hidden")) return;

  if (navigator.vibrate) navigator.vibrate(35);
  dodgeCount++;

  const noScale = Math.max(0.65, 1 - dodgeCount * 0.06);
  const yesScale = Math.min(1.22, 1 + dodgeCount * 0.04);
  noButton.style.transform = `scale(${noScale})`;
  yesButton.style.transform = `scale(${yesScale})`;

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

    overlap = !(
      futureLeft + btnRect.width < yesRect.left - 22 ||
      futureLeft > yesRect.right + 22 ||
      futureTop + btnRect.height < yesRect.top - 22 ||
      futureTop > yesRect.bottom + 22
    );
    attempts++;
  } while (overlap && attempts < 25);

  noButton.style.position = "absolute";
  noButton.style.left = `${randomX}px`;
  noButton.style.top = `${randomY}px`;
  noButton.style.zIndex = "10";

  hint.textContent = dodgeMessages[(dodgeCount - 1) % dodgeMessages.length];
}

noButton.addEventListener("touchstart", dodgeNo, { passive: false });
noButton.addEventListener("mouseenter", dodgeNo);
noButton.addEventListener("click", dodgeNo);

// Main Date Option Cards
choiceButtons.forEach(button => {
  button.addEventListener("click", () => {
    choiceButtons.forEach(item => item.classList.remove("selected"));
    button.classList.add("selected");
    selectedPlan.value = button.dataset.choice;
    updateSubmit();
  });
});

// Craving / Vibe Pills — MULTI-SELECT enabled!
document.querySelectorAll("#craving-pills .pill").forEach(pill => {
  pill.addEventListener("click", () => {
    pill.classList.toggle("selected");
    const chosen = Array.from(document.querySelectorAll("#craving-pills .pill.selected"))
      .map(p => p.dataset.value);
    selectedCraving.value = chosen.join(", ");
  });
});

// Pickup Time Pills + "You decide!" custom text box
document.querySelectorAll("#time-pills .pill").forEach(pill => {
  pill.addEventListener("click", () => {
    document.querySelectorAll("#time-pills .pill").forEach(p => p.classList.remove("selected"));
    pill.classList.add("selected");

    if (pill.id === "custom-time-btn") {
      customTimeWrap.classList.remove("hidden");
      customTimeInput.focus();
      const typed = customTimeInput.value.trim();
      selectedTime.value = typed ? `Her pick: ${typed}` : "You decide! 🕒";
    } else {
      customTimeWrap.classList.add("hidden");
      selectedTime.value = pill.dataset.value;
    }
  });
});

if (customTimeInput) {
  customTimeInput.addEventListener("input", () => {
    const typed = customTimeInput.value.trim();
    selectedTime.value = typed ? `Her pick: ${typed}` : "You decide! 🕒";
  });
}

// VIP Date Perk Buttons
document.querySelectorAll("#perk-pills .perk-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const alreadySelected = btn.classList.contains("selected");
    document.querySelectorAll("#perk-pills .perk-btn").forEach(b => b.classList.remove("selected"));
    if (!alreadySelected) {
      btn.classList.add("selected");
      selectedPerk.value = btn.dataset.value;
    } else {
      selectedPerk.value = "";
    }
  });
});

suggestion.addEventListener("input", updateSubmit);

function updateSubmit() {
  const hasChoice = selectedPlan.value.trim().length > 0;
  const hasSuggestion = suggestion.value.trim().length > 0;
  submitButton.disabled = !(hasChoice || hasSuggestion);
  selectionHint.textContent = hasChoice || hasSuggestion
    ? "Looking good! Lock it in whenever you're ready 💌"
    : "Pick a main option (or write your idea) to unlock!";
}

// Populate and show the permanent confirmation pass in-place (works both locally AND on Netlify!)
function showConfirmationPass() {
  const plan = selectedPlan.value;
  const craving = selectedCraving.value;
  const time = selectedTime.value;
  const perk = selectedPerk.value;
  const note = suggestion.value.trim();

  document.getElementById("val-plan").textContent = plan || "Saturday Lunch Adventure";
  document.getElementById("val-time").textContent = time || "11:00 AM";

  if (craving) {
    document.getElementById("row-craving").classList.remove("hidden");
    document.getElementById("val-craving").textContent = craving;
  }
  if (perk) {
    document.getElementById("row-perk").classList.remove("hidden");
    document.getElementById("val-perk").textContent = perk;
  }
  if (note) {
    document.getElementById("row-note").classList.remove("hidden");
    document.getElementById("val-note").textContent = `"${note}"`;
  }

  if (lockinModal) lockinModal.classList.add("hidden");
  plannerScreen.classList.add("hidden");
  successScreen.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
  launchConfetti();
}

// Submit to Netlify silently via fetch (if hosted over http/https), then reveal permanent Date Pass
if (dateForm) {
  dateForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    isSubmitting = true;

    if (navigator.vibrate) navigator.vibrate([50, 40, 80]);
    launchConfetti();
    if (lockinModal) lockinModal.classList.remove("hidden");

    // Send data to Netlify Forms in the background when hosted online
    if (window.location.protocol.startsWith("http")) {
      const formData = new FormData(dateForm);
      fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formData).toString()
      }).catch(() => {
        // Silently ignore if offline/local preview
      });
    }

    // After the 1.5s progress bar finishes, show the permanent confirmation screen
    setTimeout(() => {
      showConfirmationPass();
    }, 1550);
  });
}
