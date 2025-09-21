// ---------------- Breathing ----------------
let breathingInterval;
const circle = document.getElementById("breathing-circle");
const text = document.getElementById("breathing-text");

document.getElementById("start-breathing").addEventListener("click", () => {
  clearInterval(breathingInterval);
  startBreathing();
});

document.getElementById("stop-breathing").addEventListener("click", () => {
  clearInterval(breathingInterval);
  circle.classList.remove("inhale", "exhale");
  text.textContent = "Breathing stopped";
});

function startBreathing() {
  let inhale = true;
  function cycle() {
    if (inhale) {
      circle.classList.add("inhale");
      circle.classList.remove("exhale");
      text.textContent = "🌬️ Inhale...";
    } else {
      circle.classList.add("exhale");
      circle.classList.remove("inhale");
      text.textContent = "😮‍💨 Exhale...";
    }
    inhale = !inhale;
  }
  cycle();
  breathingInterval = setInterval(cycle, 4000);
}

// ---------------- Timer ----------------
let timerInterval;
let timeLeft = 0;

const timerDisplay = document.getElementById("timer-display");
const timerInput = document.getElementById("timer-input");

document.getElementById("start-timer").addEventListener("click", () => {
  const minutes = parseInt(timerInput.value);
  if (!minutes || minutes <= 0) {
    alert("⚠️ Please enter valid minutes!");
    return;
  }
  timeLeft = minutes * 60;
  startTimer();
});

document.getElementById("stop-timer").addEventListener("click", () => {
  clearInterval(timerInterval);
});

document.getElementById("reset-timer").addEventListener("click", () => {
  clearInterval(timerInterval);
  timeLeft = 0;
  updateTimerDisplay();
});

function startTimer() {
  clearInterval(timerInterval);
  updateTimerDisplay();
  timerInterval = setInterval(() => {
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      alert("⏱️ Time’s up!");
      incrementSession();
      return;
    }
    timeLeft--;
    updateTimerDisplay();
  }, 1000);
}

function updateTimerDisplay() {
  let m = Math.floor(timeLeft / 60);
  let s = timeLeft % 60;
  timerDisplay.textContent = 
    `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

// ---------------- Ambient Sounds ----------------
fetch("sounds.json")
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById("sound-buttons");
    data.sounds.forEach(sound => {
      const btn = document.createElement("button");
      btn.textContent = `Play ${sound.name}`;
      btn.classList.add("btn");
      let audio = new Audio(sound.file);
      let playing = false;

      btn.addEventListener("click", () => {
        if (!playing) {
          audio.loop = true;
          audio.play();
          btn.textContent = `Stop ${sound.name}`;
          playing = true;
        } else {
          audio.pause();
          audio.currentTime = 0;
          btn.textContent = `Play ${sound.name}`;
          playing = false;
        }
      });

      container.appendChild(btn);
    });
  })
  .catch(err => console.error("Error loading sounds:", err));

// ---------------- Session Tracker ----------------
function incrementSession() {
  let count = parseInt(localStorage.getItem("sessionCount") || "0");
  count++;
  localStorage.setItem("sessionCount", count);
  document.getElementById("session-count").textContent = count;
}

window.addEventListener("load", () => {
  document.getElementById("session-count").textContent = 
    localStorage.getItem("sessionCount") || "0";
});
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("newsletter-form");
  const emailInput = document.getElementById("newsletter-email");
  const msg = document.getElementById("newsletter-msg");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = emailInput.value.trim();

      if (email) {
        // Get existing subscribers or empty array
        let subscribers = JSON.parse(localStorage.getItem("subscribers")) || [];
        
        // Add new email
        subscribers.push(email);
        localStorage.setItem("subscribers", JSON.stringify(subscribers));

        msg.textContent = "Thank you for subscribing!";
        emailInput.value = "";
      } else {
        msg.textContent = "Please enter a valid email.";
      }
    });
  }
});
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

if (hamburger && navMenu) {
  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });
}