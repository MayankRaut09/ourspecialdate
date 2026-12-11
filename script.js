// =========================================================================
// OPTIONAL EMAIL NOTIFICATIONS (100% FREE VIA WEB3FORMS):
// 1. Go to https://web3forms.com, enter your email, and copy your Access Key.
// 2. Paste it between the quotes below so her choices email straight to you!
// =========================================================================
const WEB3FORMS_ACCESS_KEY = "";

// Put your 12-digit WhatsApp number (91 + 10-digit number, e.g. "919103339391")
const YOUR_WHATSAPP_NUMBER = "918104449391";

const canvas = document.getElementById("fx-canvas");
const ctx = canvas ? canvas.getContext("2d") : null;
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
const selectedCuteness = document.getElementById("selected-cuteness");
const customTimeWrap = document.getElementById("custom-time-wrap");
const customTimeInput = document.getElementById("custom-time-input");
const cuteSlider = document.getElementById("cute-slider");
const cuteEmoji = document.getElementById("cute-emoji");
const cutePercent = document.getElementById("cute-percent");
const cuteCaption = document.getElementById("cute-caption");
const suggestion = document.getElementById("suggestion");
const termThaklo = document.getElementById("term-thaklo");
const termKiss = document.getElementById("term-kiss");
const fingerprintBtn = document.getElementById("fingerprint-btn");
const ringFill = document.getElementById("ring-fill");
const fpIcon = document.getElementById("fp-icon");
const fpLabel = document.getElementById("fp-label");
const lockinModal = document.getElementById("lockin-modal");
const whatsappShareBtn = document.getElementById("whatsapp-share");
const copyPassBtn = document.getElementById("copy-pass");
const shareFeedback = document.getElementById("share-feedback");

let dodgeCount = 0;
let isSubmitting = false;
let formattedPassMessage = "";

const dodgeMessages = [
  "Hehe, that button seems a little shy. Try again! 💗",
  "Oops, too slow! 😉",
  "Nice try, but Saturday lunch is calling! ✨",
  "Error 404: 'No' not found 💕",
  "Okay, you're just teasing me now! 😂"
];

// =========================================================================
// CANVAS RESIZE & THREE CRISP VECTOR VISUAL EFFECTS
// =========================================================================
function resizeCanvas() {
  if (!canvas) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let activeParticles = [];
let animFrameId = null;

function drawHeart(c, size, color) {
  c.fillStyle = color;
  c.beginPath();
  const s = size * 0.5;
  c.moveTo(0, s * 0.4);
  c.bezierCurveTo(-s, -s * 0.4, -s * 1.4, s * 0.6, 0, s * 1.5);
  c.bezierCurveTo(s * 1.4, s * 0.6, s, -s * 0.4, 0, s * 0.4);
  c.fill();
}

function drawPetal(c, size, color) {
  c.fillStyle = color;
  c.beginPath();
  c.ellipse(0, 0, size * 0.42, size * 0.75, 0, 0, Math.PI * 2);
  c.fill();
}

function drawStar(c, radius, color) {
  c.fillStyle = color;
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? radius : radius * 0.42;
    const angle = (Math.PI * i) / 5 - Math.PI / 2;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) c.moveTo(x, y);
    else c.lineTo(x, y);
  }
  c.closePath();
  c.fill();
}

function runCanvasLoop() {
  if (!canvas || !ctx) return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  ctx.clearRect(0, 0, w, h);

  activeParticles = activeParticles.filter(
    p => p.alpha > 0.01 && p.y > -80 && p.y < h + 100 && p.x > -80 && p.x < w + 80
  );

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

    if (p.shape === "heart") {
      drawHeart(ctx, p.size, p.color);
    } else if (p.shape === "petal") {
      drawPetal(ctx, p.size, p.color);
    } else if (p.shape === "star") {
      drawStar(ctx, p.size * 0.65, p.color);
    } else {
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.52);
    }
    ctx.restore();
  });

  if (activeParticles.length > 0) {
    animFrameId = requestAnimationFrame(runCanvasLoop);
  } else {
    ctx.clearRect(0, 0, w, h);
    animFrameId = null;
  }
}

function startAnimation() {
  if (!animFrameId) {
    animFrameId = requestAnimationFrame(runCanvasLoop);
  }
}

// EFFECT 1 (When tapping YES): Floating Pink Hearts & Rose Petals Rising Upward
function launchFloatingHearts() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const colors = ["#ff4d6d", "#ff758f", "#e97898", "#ffb3c6", "#f72585"];

  for (let i = 0; i < 55; i++) {
    activeParticles.push({
      x: Math.random() * w,
      y: h + 15 + Math.random() * 120,
      vx: (Math.random() - 0.5) * 1.2,
      vy: -(2.6 + Math.random() * 3.4),
      gravity: -0.015,
      sway: 1.4 + Math.random() * 1.6,
      wobble: Math.random() * Math.PI * 2,
      size: 14 + Math.random() * 14,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: i % 3 === 0 ? "petal" : "heart",
      rotation: (Math.random() - 0.5) * 35,
      vRot: (Math.random() - 0.5) * 3,
      alpha: 1,
      decay: 0.006 + Math.random() * 0.004
    });
  }
  startAnimation();
}

// EFFECT 2 (When sealing with a kiss): Radial Golden Starlight & Sparkle Burst
function launchSparkleBurst() {
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  const colors = ["#ffd166", "#ffb703", "#ffe066", "#ff8fab", "#ffffff"];

  for (let i = 0; i < 60; i++) {
    const angle = (Math.PI * 2 * i) / 60 + (Math.random() - 0.5) * 0.25;
    const speed = 3.5 + Math.random() * 9.5;
    activeParticles.push({
      x: cx,
      y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      gravity: 0.06,
      sway: 0,
      wobble: 0,
      size: 12 + Math.random() * 14,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: "star",
      rotation: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 14,
      alpha: 1,
      decay: 0.014
    });
  }
  startAnimation();
}

// EFFECT 3 (When Official Pass appears): Twin Side Confetti Cannons
function launchSideCannons() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const colors = ["#e97898", "#ff4d6d", "#ffd166", "#06d6a0", "#4cc9f0", "#b5179e"];

  for (let side = 0; side < 2; side++) {
    const startX = side === 0 ? 10 : w - 10;
    const dir = side === 0 ? 1 : -1;

    for (let i = 0; i < 50; i++) {
      activeParticles.push({
        x: startX,
        y: h * 0.65,
        vx: dir * (4.5 + Math.random() * 10),
        vy: -(7.5 + Math.random() * 10.5),
        gravity: 0.32,
        sway: 0.8,
        wobble: Math.random() * 6,
        size: 10 + Math.random() * 8,
        color: colors[Math.floor(Math.random() * colors.length)],
        shape: i % 4 === 0 ? "heart" : "confetti",
        rotation: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 16,
        alpha: 1,
        decay: 0.009
      });
    }
  }
  startAnimation();
}

// Mini sparkle trail when dragging the Cuteness Slider
function spawnMiniSparkle(x, y) {
  const colors = ["#ffd166", "#ff758f", "#ffb3c6"];
  for (let i = 0; i < 3; i++) {
    activeParticles.push({
      x: x + (Math.random() - 0.5) * 20,
      y: y + (Math.random() - 0.5) * 10,
      vx: (Math.random() - 0.5) * 2,
      vy: -(1.5 + Math.random() * 2),
      gravity: 0.02,
      sway: 0.5,
      wobble: Math.random() * 5,
      size: 9 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: i % 2 === 0 ? "star" : "heart",
      rotation: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 10,
      alpha: 1,
      decay: 0.025
    });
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
    updateSubmitState();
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

// =========================================================================
// HOW CUTE AM I FEELING TODAY? SLIDER (No vibration, reliable emoji update)
// =========================================================================
const cuteTiers = [
  { max: 20, emoji: "😴", label: "Just woke up & still cute" },
  { max: 45, emoji: "🥺", label: "Cozy & needy mode" },
  { max: 70, emoji: "😊", label: "Pretty & ready for food" },
  { max: 90, emoji: "💃", label: "Extra gorgeous today" },
  { max: 100, emoji: "🥰", label: "Main character energy — dangerously cute today ✨" }
];

let lastTierEmoji = "🥰";

function handleCuteSliderUpdate() {
  if (!cuteSlider) return;
  const val = Number(cuteSlider.value);
  const tier = cuteTiers.find(t => val <= t.max) || cuteTiers[cuteTiers.length - 1];

  if (cuteEmoji) {
    cuteEmoji.textContent = tier.emoji;
    if (tier.emoji !== lastTierEmoji) {
      lastTierEmoji = tier.emoji;
      cuteEmoji.classList.remove("pop");
      void cuteEmoji.offsetWidth;
      cuteEmoji.classList.add("pop");
    }
  }
  if (cutePercent) cutePercent.textContent = `${val}%`;
  if (cuteCaption) cuteCaption.textContent = tier.label;
  if (selectedCuteness) selectedCuteness.value = `${val}% — ${tier.label}`;

  const rect = cuteSlider.getBoundingClientRect();
  const thumbX = rect.left + (rect.width * val) / 100;
  spawnMiniSparkle(thumbX, rect.top);
}

if (cuteSlider) {
  cuteSlider.addEventListener("input", handleCuteSliderUpdate);
  cuteSlider.addEventListener("change", handleCuteSliderUpdate);
}

// =========================================================================
// VALIDATION: PLAN + BOTH TERMS CHECKBOXES REQUIRED TO UNLOCK SEAL
// =========================================================================
suggestion.addEventListener("input", updateSubmitState);
if (termThaklo) termThaklo.addEventListener("change", updateSubmitState);
if (termKiss) termKiss.addEventListener("change", updateSubmitState);

function isSealUnlocked() {
  const hasChoice = selectedPlan.value.trim().length > 0 || suggestion.value.trim().length > 0;
  const agreedTerms = Boolean(termThaklo && termThaklo.checked && termKiss && termKiss.checked);
  return { hasChoice, agreedTerms, ready: hasChoice && agreedTerms };
}

function updateSubmitState() {
  const { hasChoice, agreedTerms, ready } = isSealUnlocked();

  if (fingerprintBtn) {
    fingerprintBtn.classList.toggle("is-locked", !ready);
  }

  if (!hasChoice && !agreedTerms) {
    fpLabel.textContent = "Pick a place & check both terms above to unlock 🔒";
  } else if (!hasChoice) {
    fpLabel.textContent = "Pick Mall date or Somewhere else at the top first 🔒";
  } else if (!agreedTerms) {
    fpLabel.textContent = "Check both Terms & Conditions above to unlock 📜";
  } else {
    fpLabel.textContent = "Hold finger here for 1.5s to seal with a kiss 💋";
  }
}

// =========================================================================
// HOLD FINGERPRINT TO SEAL WITH A KISS (1.5s Press & Hold + Vibration)
// =========================================================================
const CIRCUMFERENCE = 263.89;
const HOLD_DURATION = 1500;
let holdStartTime = null;
let holdAnimFrame = null;
let vibeInterval = null;

function triggerShortVibrate(pattern) {
  try {
    if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
      navigator.vibrate(pattern);
    }
  } catch (err) {
    // Ignore on browsers that block vibrate
  }
}

function startHold(e) {
  if (e && e.cancelable) e.preventDefault();
  if (!fingerprintBtn || isSubmitting) return;

  const { ready } = isSealUnlocked();
  if (!ready) {
    updateSubmitState();
    triggerShortVibrate([40, 40, 40]);
    fingerprintBtn.classList.remove("shake");
    void fingerprintBtn.offsetWidth;
    fingerprintBtn.classList.add("shake");
    return;
  }

  fingerprintBtn.classList.add("holding");
  fpLabel.textContent = "Keep holding... sealing with a kiss 💋";
  holdStartTime = performance.now();

  // Haptic heartbeat pulse while holding on Android phones
  triggerShortVibrate(45);
  vibeInterval = setInterval(() => {
    triggerShortVibrate(35);
  }, 260);

  function step(now) {
    const elapsed = now - holdStartTime;
    const progress = Math.min(elapsed / HOLD_DURATION, 1);
    const offset = CIRCUMFERENCE * (1 - progress);
    if (ringFill) ringFill.style.strokeDashoffset = offset;

    if (progress < 1) {
      holdAnimFrame = requestAnimationFrame(step);
    } else {
      completeKissSeal();
    }
  }
  holdAnimFrame = requestAnimationFrame(step);
}

function cancelHold() {
  if (isSubmitting) return;
  if (holdAnimFrame) {
    cancelAnimationFrame(holdAnimFrame);
    holdAnimFrame = null;
  }
  if (vibeInterval) {
    clearInterval(vibeInterval);
    vibeInterval = null;
  }
  triggerShortVibrate(0);
  if (fingerprintBtn) fingerprintBtn.classList.remove("holding");
  if (ringFill) ringFill.style.strokeDashoffset = CIRCUMFERENCE;
  updateSubmitState();
}

function completeKissSeal() {
  if (isSubmitting) return;
  isSubmitting = true;
  if (vibeInterval) {
    clearInterval(vibeInterval);
    vibeInterval = null;
  }

  triggerShortVibrate([100, 50, 150]);
  if (fpIcon) fpIcon.textContent = "💖";
  fpLabel.textContent = "Sealed! 💋";

  launchSparkleBurst();
  if (lockinModal) lockinModal.classList.remove("hidden");

  if (WEB3FORMS_ACCESS_KEY && WEB3FORMS_ACCESS_KEY.trim().length > 0) {
    const payload = {
      access_key: WEB3FORMS_ACCESS_KEY.trim(),
      subject: "💋 She Sealed Your Saturday Lunch Date!",
      from_name: "Saturday Date Website",
      "Date Choice": selectedPlan.value || "Not specified",
      "Food & Vibe": selectedCraving.value || "Not specified",
      "Pickup Time": selectedTime.value || "11:00 AM",
      "VIP Perk Claimed": selectedPerk.value || "None selected",
      "Cuteness Meter": selectedCuteness.value,
      "Terms Agreed": "No 'thaklo' + Kisses whenever you want",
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
}

if (fingerprintBtn) {
  fingerprintBtn.addEventListener("touchstart", startHold, { passive: false });
  fingerprintBtn.addEventListener("mousedown", startHold);

  fingerprintBtn.addEventListener("touchend", cancelHold);
  fingerprintBtn.addEventListener("touchcancel", cancelHold);
  fingerprintBtn.addEventListener("mouseup", cancelHold);
  fingerprintBtn.addEventListener("mouseleave", cancelHold);
}

// =========================================================================
// SHOW PERMANENT OFFICIAL SATURDAY PASS + WHATSAPP SHARE
// =========================================================================
function showConfirmationPass() {
  const plan = selectedPlan.value || "Saturday Lunch Adventure";
  const craving = selectedCraving.value;
  const time = selectedTime.value || "11:00 AM";
  const perk = selectedPerk.value;
  const cute = selectedCuteness.value;
  const note = suggestion.value.trim();

  document.getElementById("val-plan").textContent = plan;
  document.getElementById("val-time").textContent = time;
  document.getElementById("val-cute").textContent = cute;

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

  const lines = [
    "💋 *OFFICIAL SATURDAY LUNCH PASS (SEALED)* 💗",
    `• *Plan:* ${plan}`,
    craving ? `• *Food & Vibe:* ${craving}` : null,
    `• *Pickup Time:* ${time}`,
    perk ? `• *VIP Perk Claimed:* ${perk}` : null,
    `• *Cuteness Meter:* ${cute}`,
    note ? `• *Special Request:* "${note}"` : null,
    "• *Signed:* No 'thaklo' & unlimited kisses agreed ✅"
  ].filter(Boolean);

  formattedPassMessage = lines.join("\n");

  if (lockinModal) lockinModal.classList.add("hidden");
  plannerScreen.classList.add("hidden");
  successScreen.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
  launchSideCannons();
}

if (whatsappShareBtn) {
  whatsappShareBtn.addEventListener("click", () => {
    const encoded = encodeURIComponent(formattedPassMessage);
    const cleanPhone = (YOUR_WHATSAPP_NUMBER || "").replace(/\D/g, "");
    const url = cleanPhone
      ? `https://wa.me/${cleanPhone}?text=${encoded}`
      : `https://wa.me/?text=${encoded}`;
    window.location.href = url;
  });
}

if (copyPassBtn) {
  copyPassBtn.addEventListener("click", () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(formattedPassMessage).then(() => {
        copyPassBtn.textContent = "Copied! Paste in WhatsApp ✅";
        if (shareFeedback) shareFeedback.textContent = "Pass copied to clipboard! Paste it in our chat 💗";
        setTimeout(() => {
          copyPassBtn.textContent = "Copy Pass Text 📋";
        }, 2500);
      });
    }
  });
}
