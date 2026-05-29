// Search for recipes
document.getElementById('searchBtn').addEventListener('click', searchRecipes);

function searchRecipes() {
    const query = document.getElementById('searchInput').value.trim();
    if (!query) return; // Don't search if input is empty

    const apiUrl = `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`;
    
    fetch(apiUrl)
        .then(response => response.json())
        .then(data => displayRecipes(data.meals))
        .catch(error => {
            console.error('Error fetching data:', error);
            alert('Failed to fetch recipes. Please try again later.');
        });
}

// Display the list of recipe cards
function displayRecipes(recipes) {
    const recipesContainer = document.getElementById('recipes');
    recipesContainer.innerHTML = ''; // Clear previous results

    if (!recipes) {
        recipesContainer.innerHTML = '<p>No recipes found. Try another name or ingredient.</p>';
        return;
    }

    recipes.forEach(recipe => {
        const recipeCard = document.createElement('div');
        recipeCard.classList.add('recipe-card');

        recipeCard.innerHTML = `
            <img src="${recipe.strMealThumb}" alt="${recipe.strMeal}">
            <h3>${recipe.strMeal}</h3>
            <p>Click for details</p>
        `;

        // Add event listener to fetch detailed information when clicked
        recipeCard.addEventListener('click', () => fetchRecipeDetails(recipe.idMeal));

        recipesContainer.appendChild(recipeCard);
    });
}

// Fetch detailed recipe data and display in a modal
function fetchRecipeDetails(id) {
    const apiUrl = `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`;
    
    fetch(apiUrl)
        .then(response => response.json())
        .then(data => displayRecipeDetails(data.meals[0]))
        .catch(error => {
            console.error('Error fetching details:', error);
            alert('Failed to fetch recipe details. Please try again later.');
        });
}

// Display the recipe details in a modal
function displayRecipeDetails(recipe) {
    // Create the overlay and modal container
    const overlay = document.createElement('div');
    overlay.classList.add('recipe-details-overlay');
    
    const detailsContainer = document.createElement('div');
    detailsContainer.classList.add('recipe-details');

    detailsContainer.innerHTML = `
        <h2>${recipe.strMeal}</h2>
        <img src="${recipe.strMealThumb}" alt="${recipe.strMeal}">
        <h3>Ingredients:</h3>
        <ul>
            ${generateIngredientsList(recipe)}
        </ul>
        <h3>Instructions:</h3>
        <p>${recipe.strInstructions}</p>
        <button class="closeBtn">Close</button>
    `;

    // Append the details to the overlay
    overlay.appendChild(detailsContainer);
    document.body.appendChild(overlay);

    // Close the modal when the close button is clicked
    const closeBtn = document.querySelector('.closeBtn');
    closeBtn.addEventListener('click', () => {
        overlay.remove(); // Remove the overlay and modal from the DOM
    });

    // Close the modal if the overlay itself is clicked
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.remove();
        }
    });
}

// Generate the list of ingredients
function generateIngredientsList(recipe) {
    const ingredients = [];
    
    // Loop through the ingredient fields (ingredient1, ingredient2, etc.)
    for (let i = 1; i <= 20; i++) {
        const ingredient = recipe[`strIngredient${i}`];
        const measure = recipe[`strMeasure${i}`];
        if (ingredient) {
            ingredients.push(`<li>${ingredient} - ${measure}</li>`);
        } else {
            break;
        }
    }

    return ingredients.join('');
}
