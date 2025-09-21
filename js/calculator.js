document.addEventListener("DOMContentLoaded", () => {
  // ===== Calculator =====
  const form = document.getElementById("calc-form");
  const resultsSection = document.getElementById("results-section");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const age = parseInt(document.getElementById("age").value);
      const gender = document.getElementById("gender").value;
      const height = parseInt(document.getElementById("height").value);
      const weight = parseInt(document.getElementById("weight").value);
      const activity = parseFloat(document.getElementById("activity").value);

      if (isNaN(age) || !gender || isNaN(height) || isNaN(weight) || isNaN(activity)) {
        alert("⚠️ Please fill in all fields correctly.");
        return;
      }

      // BMR Calculation
      let bmr;
      if (gender === "male") {
        bmr = 10 * weight + 6.25 * height - 5 * age + 5;
      } else {
        bmr = 10 * weight + 6.25 * height - 5 * age - 161;
      }

      // TDEE
      const tdee = bmr * activity;

      // Macros
      const carbs = (tdee * 0.5) / 4;
      const protein = (tdee * 0.2) / 4;
      const fat = (tdee * 0.3) / 9;

      // Update DOM
      document.getElementById("bmr-result").textContent = Math.round(bmr);
      document.getElementById("tdee-result").textContent = Math.round(tdee);
      document.getElementById("carbs-result").textContent = Math.round(carbs);
      document.getElementById("protein-result").textContent = Math.round(protein);
      document.getElementById("fat-result").textContent = Math.round(fat);

      resultsSection.style.display = "block";

      // Save to localStorage
      localStorage.setItem(
        "lastCalculation",
        JSON.stringify({ age, gender, height, weight, activity, bmr, tdee, carbs, protein, fat })
      );
    });
  }

  // ===== Newsletter =====
  const newsletterForm = document.getElementById("newsletter-form");
  const emailInput = document.getElementById("newsletter-email");
  const msg = document.getElementById("newsletter-msg");

  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = emailInput.value.trim();

      if (email && email.includes("@")) {
        let subscribers = JSON.parse(localStorage.getItem("subscribers")) || [];

        if (!subscribers.includes(email)) {
          subscribers.push(email);
          localStorage.setItem("subscribers", JSON.stringify(subscribers));
          msg.textContent = "✅ Thanks for subscribing!";
        } else {
          msg.textContent = "ℹ️ You are already subscribed.";
        }

        emailInput.value = "";
      } else {
        msg.textContent = "⚠️ Please enter a valid email.";
      }
    });
  }

  // ===== Mobile Menu =====
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });
  }
});
