document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("recipes-container");
  const categoryFilter = document.getElementById("category-filter");
  const searchBar = document.getElementById("search-bar");
  const modal = document.getElementById("recipe-modal");
  const closeModal = document.getElementById("close-modal");

  let recipes = [];

  // ===== Render Recipe Cards =====
  const renderRecipes = (list) => {
    container.innerHTML = "";
    list.forEach(recipe => {
      const card = document.createElement("div");
      card.className = "recipe-card";
      card.innerHTML = `
        <img src="${recipe.img}" alt="${recipe.title}">
        <h3>${recipe.title}</h3>
        <p>${recipe.desc}</p>
        <button data-id="${recipe.id}">View Recipe</button>
      `;
      container.appendChild(card);
    });
  };

  // ===== Apply Filters =====
  const applyFilters = () => {
    const category = categoryFilter.value;
    const search = searchBar.value.toLowerCase();
    let filtered = recipes.filter(r =>
      (category === "all" || r.category.toLowerCase() === category.toLowerCase()) &&
      r.title.toLowerCase().includes(search)
    );
    renderRecipes(filtered);
  };

  // ===== Fetch Recipes JSON =====
  fetch("recipes.json")
    .then(res => res.json())
    .then(data => {
      recipes = data;
      renderRecipes(recipes);

      // Filters
      categoryFilter.addEventListener("change", applyFilters);
      searchBar.addEventListener("input", applyFilters);
    })
    .catch(err => console.error("Error loading recipes:", err));

  // ===== Modal Handling =====
  container.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      const id = e.target.dataset.id;
      const recipe = recipes.find(r => r.id == id);
      if (recipe) {
        document.getElementById("modal-title").textContent = recipe.title;
        document.getElementById("modal-img").src = recipe.img;
        document.getElementById("modal-img").alt = recipe.title;
        document.getElementById("modal-desc").textContent = recipe.desc;

        // Ingredients
        const ingList = document.getElementById("modal-ingredients");
        ingList.innerHTML = recipe.ingredients.map(i => `<li>${i}</li>`).join("");

        // Steps
        const stepList = document.getElementById("modal-steps");
        stepList.innerHTML = recipe.steps.map(s => `<li>${s}</li>`).join("");

        // Nutrition
        const nutTable = document.getElementById("modal-nutrition");
        nutTable.innerHTML = `
          <tr><th>Calories</th><td>${recipe.nutrition.calories}</td></tr>
          <tr><th>Protein</th><td>${recipe.nutrition.protein}</td></tr>
          <tr><th>Fat</th><td>${recipe.nutrition.fat}</td></tr>
          <tr><th>Carbs</th><td>${recipe.nutrition.carbs}</td></tr>
        `;

        modal.style.display = "flex";
      }
    }
  });

  closeModal.addEventListener("click", () => {
    modal.style.display = "none";
  });

  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });

  // ===== Hamburger Menu =====
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");
  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });
  }

  // ===== Newsletter Form =====
  const form = document.getElementById("newsletter-form");
  const emailInput = document.getElementById("newsletter-email");
  const msg = document.getElementById("newsletter-msg");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = emailInput.value.trim();
      if (email) {
        let subscribers = JSON.parse(localStorage.getItem("subscribers")) || [];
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
