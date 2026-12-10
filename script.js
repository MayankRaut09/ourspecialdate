// =========================================================================
// OPTIONAL EMAIL NOTIFICATIONS (100% FREE VIA WEB3FORMS):
// 1. Go to https://web3forms.com, enter your email, and copy your Access Key.
// 2. Paste it between the quotes below so her choices email straight to you!
// =========================================================================
const WEB3FORMS_ACCESS_KEY = "";

// Optional: Put your 10-digit Indian phone number with country code (e.g. "919876543210")
// so clicking the WhatsApp button opens directly into your chat! Leave "" to let her pick your contact.
const YOUR_WHATSAPP_NUMBER = "8104449391";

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
const whatsappShare = document.getElementById("whatsapp-share");

let dodgeCount = 0;
let isSubmitting = false;

const dodgeMessages = [
  "Hehe, that button seems a little shy. Try again! 💗",
  "Oops, too slow! 😉",
  "Nice try, but Saturday lunch is calling! ✨",
  "Error 404: 'No' not found 💕",
  "Okay, you're just teasing me now! 😂"
];

// =========================================================================
// THREE DISTINCT VISUAL EFFECTS (One for each stage!)
// =========================================================================
let activeParticles = [];
let animFrameId = null;

function runCanvasLoop() {
  const canvas = document.getElementById("fx-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  activeParticles = activeParticles.filter(p => p.alpha > 0 && p.y > -60 && p.y < canvas.height + 80);

  activeParticles.forEach(p => {
    p.x += p.vx + Math.sin(p.wobble) * (p.sway || 0);
    p.y += p.vy;
    p.vy += p.gravity;
    p.wobble += 0.06;
    p.rotation += p.vRot;
    p.alpha -= p.decay;

    ctx.save();
    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rotation * Math.PI) / 180);

    if (p.symbol) {
      ctx.font = `${p.size}px sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(p.symbol, 0, 0);
    } else {
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    }
    ctx.restore();
  });

  if (activeParticles.length > 0) {
    animFrameId = requestAnimationFrame(runCanvasLoop);
  } else {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    animFrameId = null;
  }
}

function startAnimation() {
  if (!animFrameId) runCanvasLoop();
}

// EFFECT 1 (When tapping YES): Floating Hearts & Rose Petals Rising Upward
function launchFloatingHearts() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const symbols = ["💗", "💖", "🌸", "💕", "🌺", "♥"];

  for (let i = 0; i < 42; i++) {
    activeParticles.push({
      x: Math.random() * w,
      y: h + 10 + Math.random() * 80,
      vx: (Math.random() - 0.5) * 1.4,
      vy: -(2.4 + Math.random() * 3.2),
      gravity: -0.015,
      sway: 1.2 + Math.random() * 1.5,
      wobble: Math.random() * Math.PI * 2,
      size: 16 + Math.random() * 14,
      symbol: symbols[Math.floor(Math.random() * symbols.length)],
      rotation: (Math.random() - 0.5) * 30,
      vRot: (Math.random() - 0.5) * 2.5,
      alpha: 1,
      decay: 0.007 + Math.random() * 0.004
    });
  }
  startAnimation();
}

// EFFECT 2 (When clicking Lock In): Radial Golden Starlight & Sparkle Burst
function launchSparkleBurst() {
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  const symbols = ["✨", "⭐", "💫", "🌟", "💛"];

  for (let i = 0; i < 48; i++) {
    const angle = (Math.PI * 2 * i) / 48 + (Math.random() - 0.5) * 0.2;
    const speed = 4 + Math.random() * 9;
    activeParticles.push({
      x: cx,
      y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      gravity: 0.08,
      sway: 0,
      wobble: 0,
      size: 13 + Math.random() * 13,
      symbol: symbols[Math.floor(Math.random() * symbols.length)],
      rotation: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 12,
      alpha: 1,
      decay: 0.016
    });
  }
  startAnimation();
}

// EFFECT 3 (When Official Pass appears): Twin Side Confetti Cannons
function launchSideCannons() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const colors = ["#e97898", "#ffb3c6", "#ff758f", "#ffd166", "#a2d2ff", "#cdb4db"];

  for (let side = 0; side < 2; side++) {
    const startX = side === 0 ? 0 : w;
    const dir = side === 0 ? 1 : -1;

    for (let i = 0; i < 40; i++) {
      activeParticles.push({
        x: startX,
        y: h * 0.65,
        vx: dir * (5 + Math.random() * 10),
        vy: -(7 + Math.random() * 10),
        gravity: 0.34,
        sway: 0.6,
        wobble: Math.random() * 6,
        size: 9 + Math.random() * 7,
        color: colors[Math.floor(Math.random() * colors.length)],
        symbol: Math.random() > 0.8 ? "🎉" : null,
        rotation: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 14,
        alpha: 1,
        decay: 0.011
      });
    }
  }
  startAnimation();
}

// =========================================================================
// INTERACTIONS
// =========================================================================

// YES button click: Effect 1 (Floating Hearts)
yesButton.addEventListener("click", () => {
  if (navigator.vibrate) navigator.vibrate([40, 30, 60]);
  launchFloatingHearts();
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

// Craving / Vibe Pills — MULTI-SELECT enabled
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

// Show Permanent Official Saturday Pass + Effect 3 (Twin Side Cannons)
function showConfirmationPass() {
  const plan = selectedPlan.value || "Saturday Lunch Adventure";
  const craving = selectedCraving.value;
  const time = selectedTime.value || "11:00 AM";
  const perk = selectedPerk.value;
  const note = suggestion.value.trim();

  document.getElementById("val-plan").textContent = plan;
  document.getElementById("val-time").textContent = time;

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

  // Build pre-filled WhatsApp message so she can send it in one tap
  const lines = [
    "🎟️ *OFFICIAL SATURDAY LUNCH PASS* 💗",
    `• *Plan:* ${plan}`,
    craving ? `• *Food & Vibe:* ${craving}` : null,
    `• *Pickup Time:* ${time}`,
    perk ? `• *VIP Perk Claimed:* ${perk}` : null,
    note ? `• *Special Request:* "${note}"` : null
  ].filter(Boolean);

  const encodedMsg = encodeURIComponent(lines.join("\n"));
  if (whatsappShare) {
    whatsappShare.href = YOUR_WHATSAPP_NUMBER
      ? `https://wa.me/${YOUR_WHATSAPP_NUMBER}?text=${encodedMsg}`
      : `https://api.whatsapp.com/send?text=${encodedMsg}`;
  }

  if (lockinModal) lockinModal.classList.add("hidden");
  plannerScreen.classList.add("hidden");
  successScreen.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
  launchSideCannons();
}

// Lock In Form Submit: Effect 2 (Sparkle Burst) + Optional Email Notification
if (dateForm) {
  dateForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    isSubmitting = true;

    if (navigator.vibrate) navigator.vibrate([50, 40, 80]);
    launchSparkleBurst();
    if (lockinModal) lockinModal.classList.remove("hidden");

    // Silent email delivery via Web3Forms if access key is configured
    if (WEB3FORMS_ACCESS_KEY && WEB3FORMS_ACCESS_KEY.trim().length > 0) {
      const payload = {
        access_key: WEB3FORMS_ACCESS_KEY.trim(),
        subject: "💗 She Locked In Your Saturday Lunch Date!",
        from_name: "Saturday Date Website",
        "Date Choice": selectedPlan.value || "Not specified",
        "Food & Vibe": selectedCraving.value || "Not specified",
        "Pickup Time": selectedTime.value || "11:00 AM",
        "VIP Perk Claimed": selectedPerk.value || "None selected",
        "Her Note": suggestion.value.trim() || "None"
      };

      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload)
      }).catch(() => {});
    }

    setTimeout(() => {
      showConfirmationPass();
    }, 1550);
  });
}
