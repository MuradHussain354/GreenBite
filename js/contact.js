// Contact Form Handling
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const successMsg = document.getElementById("formSuccess");

  if (!name || !email || !message) {
    alert("⚠️ Please fill in all fields.");
    return;
  }

  // Save feedback locally
  const feedbackList = JSON.parse(localStorage.getItem("feedbackList")) || [];
  feedbackList.push({ name, email, message, date: new Date().toISOString() });
  localStorage.setItem("feedbackList", JSON.stringify(feedbackList));

  // Reset form
  this.reset();

  // Show inline success message
  successMsg.textContent = "✅ Thanks! Your feedback was saved locally.";
  successMsg.style.display = "block";
});

// FAQ Handling
fetch("faqs.json")
  .then(res => res.json())
  .then(data => {
    const faqContainer = document.getElementById("faqContainer");
    data.faqs.forEach(faq => {
      const item = document.createElement("div");
      item.classList.add("faq-item");

      const question = document.createElement("button");
      question.classList.add("faq-question");
      question.textContent = faq.q;

      const answer = document.createElement("div");
      answer.classList.add("faq-answer");
      answer.textContent = faq.a;

      question.addEventListener("click", () => {
        answer.style.display =
          answer.style.display === "block" ? "none" : "block";
      });

      item.appendChild(question);
      item.appendChild(answer);
      faqContainer.appendChild(item);
    });
  })
  .catch(err => console.error("Error loading FAQ:", err));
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