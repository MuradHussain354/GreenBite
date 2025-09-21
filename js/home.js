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

const heroQuotes = [
  "Eat Green, Live Clean",
  "Fuel Your Body, Feed Your Soul",
  "Healthy Living, Happy Life",
  "Wellness Starts with Small Steps"
];

let quoteIndex = 0;
const quoteEl = document.getElementById("hero-quote");

setInterval(() => {
  quoteIndex = (quoteIndex + 1) % heroQuotes.length;
  quoteEl.textContent = heroQuotes[quoteIndex];
}, 4000); // changes every 4 seconds

const tips = [
  "Drink at least 8 glasses of water a day.",
  "Take a 10-minute walk after meals.",
  "Eat more fiber-rich foods like fruits and vegetables.",
  "Get at least 7–8 hours of sleep every night.",
  "Limit processed sugar for better energy levels."
];

const today = new Date().getDate(); // gets day of month
const tipIndex = today % tips.length;
document.getElementById("daily-tip").textContent = tips[tipIndex];

// Hamburger toggle for mobile menu
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

if (hamburger && navMenu) {
  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });
}
