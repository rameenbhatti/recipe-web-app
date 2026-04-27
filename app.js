// Common functions for the Recipe App

function loadFeaturedRecipes() {
  const container = document.getElementById('featuredRecipes');
  const featured = [];
  // Pick one from each category
  Object.keys(recipes).forEach(category => {
    if (recipes[category].length > 0) {
      featured.push(recipes[category][0]); // First recipe from each
    }
  });

  featured.forEach(recipe => {
    const card = document.createElement('div');
    card.className = 'col-md-4 mb-4';
    card.innerHTML = `
      <div class="card shadow card h-100">
        <img src="${recipe.image}" class="card-img-top" alt="${recipe.name}" style="height: 250px; object-fit: cover;">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${recipe.name}</h5>
          <a href="detail.html?category=${Object.keys(recipes).find(cat => recipes[cat].includes(recipe))}&recipe=${encodeURIComponent(recipe.name)}" class="btn btn-primary mt-auto">View Recipe</a>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}