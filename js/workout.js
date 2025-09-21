let workoutData = [];
let timerInterval;
let currentTime = 0;

// Fetch workouts from JSON
fetch('workout.json')
  .then(response => response.json())
  .then(data => workoutData = data)
  .catch(err => console.error("Error loading workout data:", err));

document.getElementById("workout-form").addEventListener("submit", function(e) {
  e.preventDefault();

  const bodyPart = document.getElementById("bodyPart").value;
  const equipment = document.getElementById("equipment").value;
  const difficulty = document.getElementById("difficulty").value;

  if (!bodyPart || !equipment || !difficulty) {
    alert("⚠️ Please select all fields!");
    return;
  }

  // Filter workouts
  const filtered = workoutData.filter(w =>
    w.bodyPart === bodyPart &&
    w.equipment === equipment &&
    w.difficulty === difficulty
  );

  if (filtered.length === 0) {
    alert("No workouts found! Try different options.");
    return;
  }

  // Save preferences to localStorage
  localStorage.setItem("lastWorkoutPrefs", JSON.stringify({ bodyPart, equipment, difficulty }));

  // Display workouts
  const cardsContainer = document.getElementById("workout-cards");
  cardsContainer.innerHTML = "";
  filtered.forEach(workout => {
    const card = document.createElement("div");
    card.classList.add("workout-card");
    card.innerHTML = `
      <h3>${workout.name}</h3>
      <img src="${workout.image}" alt="${workout.name}">
      <p>${workout.description}</p>
      <button class="btn-start" data-time="${workout.time}">Start</button>
    `;
    cardsContainer.appendChild(card);
  });

  addStartEventListeners();
});

function addStartEventListeners() {
  document.querySelectorAll(".btn-start").forEach(btn => {
    btn.addEventListener("click", function() {
      const time = parseInt(this.getAttribute("data-time"));
      startTimer(time);
    });
  });
}

function startTimer(duration) {
  clearInterval(timerInterval);
  currentTime = duration;
  const timerDisplay = document.getElementById("timer");

  timerInterval = setInterval(() => {
    let minutes = Math.floor(currentTime / 60);
    let seconds = currentTime % 60;
    timerDisplay.textContent = 
      `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

    if (currentTime <= 0) {
      clearInterval(timerInterval);
      alert("⏱️ Time’s up!");
    }
    currentTime--;
  }, 1000);
}

// Newsletter form handling (reusable from other pages)
document.getElementById("newsletter-form").addEventListener("submit", function(e) {
  e.preventDefault();
  const email = document.getElementById("newsletter-email").value;
  if (!email.includes("@")) {
    alert("Please enter a valid email!");
    return;
  }
  localStorage.setItem("newsletterEmail", email);
  document.getElementById("newsletter-msg").textContent = "✅ Subscribed successfully!";
  this.reset();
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