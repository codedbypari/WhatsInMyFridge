
// What's in My Fridge? - No API required!

const recipes = [
  {
    id: 1,
    name: "Tomato Cheese Sandwich",
    emoji: "🥪",
    time: 10,
    servings: 1,
    diet: ["vegetarian"],
    ingredients: ["bread", "tomato", "cheese", "butter"],
    instructions: [
      "Slice the tomato and cheese.",
      "Spread butter on the bread.",
      "Add tomato and cheese between two slices.",
      "Toast in a pan until golden and the cheese melts.",
      "Serve warm."
    ]
  },
  {
    id: 2,
    name: "Vegetable Fried Rice",
    emoji: "🍚",
    time: 20,
    servings: 2,
    diet: ["vegetarian", "vegan"],
    ingredients: ["rice", "carrot", "peas", "onion", "soy sauce"],
    instructions: [
      "Cook the rice and let it cool.",
      "Chop the carrot and onion.",
      "Heat oil in a pan and cook the vegetables.",
      "Add rice and soy sauce.",
      "Stir-fry for a few minutes and serve."
    ]
  },
  {
    id: 3,
    name: "Potato Sandwich",
    emoji: "🥔",
    time: 20,
    servings: 2,
    diet: ["vegetarian"],
    ingredients: ["potato", "bread", "onion", "butter"],
    instructions: [
      "Boil and mash the potatoes.",
      "Chop the onion and mix it with the potatoes.",
      "Spread the mixture onto bread.",
      "Add butter to a pan and toast the sandwich.",
      "Serve hot."
    ]
  },
  {
    id: 4,
    name: "Fresh Garden Salad",
    emoji: "🥗",
    time: 10,
    servings: 2,
    diet: ["vegetarian", "vegan"],
    ingredients: ["tomato", "cucumber", "carrot", "lemon"],
    instructions: [
      "Wash all the vegetables.",
      "Chop the tomato, cucumber and carrot.",
      "Mix everything in a bowl.",
      "Add lemon juice and a little salt.",
      "Toss and serve fresh."
    ]
  },
  {
    id: 5,
    name: "Banana Pancakes",
    emoji: "🥞",
    time: 15,
    servings: 2,
    diet: ["vegetarian"],
    ingredients: ["banana", "milk", "flour", "egg"],
    instructions: [
      "Mash the banana in a bowl.",
      "Add flour, milk and egg.",
      "Mix until you have a smooth batter.",
      "Pour small portions into a lightly greased pan.",
      "Cook both sides until golden."
    ]
  },
  {
    id: 6,
    name: "Garlic Tomato Pasta",
    emoji: "🍝",
    time: 25,
    servings: 2,
    diet: ["vegetarian", "vegan"],
    ingredients: ["pasta", "tomato", "garlic", "onion", "olive oil"],
    instructions: [
      "Boil pasta according to its packet instructions.",
      "Chop the tomato, onion and garlic.",
      "Heat olive oil in a pan.",
      "Cook the vegetables until soft.",
      "Add the pasta, mix well and serve."
    ]
  },
  {
    id: 7,
    name: "Vegetable Omelette",
    emoji: "🍳",
    time: 10,
    servings: 1,
    diet: ["vegetarian"],
    ingredients: ["egg", "onion", "tomato", "cheese"],
    instructions: [
      "Beat the eggs in a bowl.",
      "Chop the onion and tomato.",
      "Mix the vegetables into the eggs.",
      "Pour into a heated pan.",
      "Add cheese and cook until the egg is set."
    ]
  },
  {
    id: 8,
    name: "Chickpea Salad",
    emoji: "🫘",
    time: 10,
    servings: 2,
    diet: ["vegetarian", "vegan"],
    ingredients: ["chickpeas", "tomato", "onion", "cucumber", "lemon"],
    instructions: [
      "Drain and rinse the cooked chickpeas.",
      "Chop the tomato, onion and cucumber.",
      "Add everything to a bowl.",
      "Squeeze lemon juice over the mixture.",
      "Mix and enjoy."
    ]
  },
  {
    id: 9,
    name: "Spinach Potato Curry",
    emoji: "🍛",
    time: 30,
    servings: 3,
    diet: ["vegetarian", "vegan"],
    ingredients: ["potato", "spinach", "onion", "tomato", "garlic"],
    instructions: [
      "Peel and chop the potatoes.",
      "Chop the onion, tomato and garlic.",
      "Cook the onion and garlic in a pan with oil.",
      "Add tomato, potato and spices.",
      "Add a little water and cook until the potatoes soften.",
      "Stir in spinach and cook for a few more minutes."
    ]
  },
  {
    id: 10,
    name: "Peanut Butter Banana Toast",
    emoji: "🍌",
    time: 5,
    servings: 1,
    diet: ["vegetarian", "vegan"],
    ingredients: ["bread", "banana", "peanut butter"],
    instructions: [
      "Toast the bread.",
      "Spread peanut butter over it.",
      "Slice the banana.",
      "Place banana slices on top.",
      "Enjoy immediately."
    ]
  },
  {
    id: 11,
    name: "Simple Vegetable Soup",
    emoji: "🍲",
    time: 30,
    servings: 3,
    diet: ["vegetarian", "vegan"],
    ingredients: ["carrot", "potato", "onion", "tomato", "peas"],
    instructions: [
      "Chop all the vegetables.",
      "Heat a little oil in a pot.",
      "Cook the onion for a few minutes.",
      "Add the remaining vegetables and water.",
      "Simmer until all vegetables are tender.",
      "Season and serve warm."
    ]
  },
  {
    id: 12,
    name: "Cheese Garlic Toast",
    emoji: "🧀",
    time: 10,
    servings: 2,
    diet: ["vegetarian"],
    ingredients: ["bread", "cheese", "garlic", "butter"],
    instructions: [
      "Mix softened butter with chopped garlic.",
      "Spread the garlic butter on bread.",
      "Add grated cheese on top.",
      "Toast in a pan or oven until golden.",
      "Serve warm."
    ]
  }
];

// Get elements from HTML
const ingredientInput = document.getElementById("ingredientInput");
const addIngredientBtn = document.getElementById("addIngredientBtn");
const ingredientList = document.getElementById("ingredientList");
const ingredientCount = document.getElementById("ingredientCount");
const findRecipesBtn = document.getElementById("findRecipesBtn");
const dietFilter = document.getElementById("dietFilter");
const timeFilter = document.getElementById("timeFilter");
const recipeContainer = document.getElementById("recipeContainer");
const resultCount = document.getElementById("resultCount");
const message = document.getElementById("message");
const favoritesContainer = document.getElementById("favoritesContainer");
const recipeModal = document.getElementById("recipeModal");
const modalBody = document.getElementById("modalBody");
const closeModalBtn = document.getElementById("closeModalBtn");

// App data
let myIngredients = [];
let favoriteIds = loadFavorites();

// Make ingredient names easier to compare
function normalizeIngredient(ingredient) {
  return ingredient.trim().toLowerCase();
}

// Add an ingredient
function addIngredient() {
  const ingredient = normalizeIngredient(ingredientInput.value);

  if (!ingredient) {
    ingredientInput.focus();
    return;
  }

  if (myIngredients.includes(ingredient)) {
    message.textContent = "That ingredient is already in your list.";
    return;
  }

  myIngredients.push(ingredient);
  ingredientInput.value = "";

  renderIngredients();
  message.textContent = "Ingredient added! Find your recipes when you're ready.";
  ingredientInput.focus();
}

// Show ingredient tags
function renderIngredients() {
  ingredientList.innerHTML = "";
  ingredientCount.textContent = myIngredients.length;

  if (myIngredients.length === 0) {
    ingredientList.innerHTML =
      '<p class="empty-hint">Your ingredients will appear here.</p>';
    return;
  }

  myIngredients.forEach((ingredient) => {
    const tag = document.createElement("span");
    tag.className = "ingredient-tag";

    const name = document.createElement("span");
    name.textContent = ingredient;

    const removeBtn = document.createElement("button");
    removeBtn.className = "remove-ingredient";
    removeBtn.type = "button";
    removeBtn.textContent = "×";
    removeBtn.setAttribute("aria-label", `Remove ${ingredient}`);
    removeBtn.addEventListener("click", () => {
      myIngredients = myIngredients.filter(item => item !== ingredient);
      renderIngredients();
    });

    tag.append(name, removeBtn);
    ingredientList.appendChild(tag);
  });
}

// Find matching recipes
function findRecipes() {
  if (myIngredients.length === 0) {
    message.textContent = "Please add at least one ingredient first.";
    recipeContainer.innerHTML = "";
    resultCount.textContent = "0 recipes";
    return;
  }

  const selectedDiet = dietFilter.value;
  const maxTime = timeFilter.value === "any"
    ? Infinity
    : Number(timeFilter.value);

  const matches = recipes
    .map(recipe => {
      const matchedIngredients = recipe.ingredients.filter(item =>
        myIngredients.includes(item)
      );

      return {
        ...recipe,
        matchedIngredients,
        matchCount: matchedIngredients.length
      };
    })
    .filter(recipe => {
      const dietMatches =
        selectedDiet === "all" || recipe.diet.includes(selectedDiet);

      return dietMatches && recipe.time <= maxTime;
    })
    .filter(recipe => recipe.matchCount > 0)
    .sort((a, b) => {
      if (b.matchCount !== a.matchCount) {
        return b.matchCount - a.matchCount;
      }
      return a.time - b.time;
    });

  renderRecipes(matches, recipeContainer);

  resultCount.textContent =
    `${matches.length} ${matches.length === 1 ? "recipe" : "recipes"} found`;

  if (matches.length === 0) {
    message.textContent =
      "No matching recipes yet. Try adding more ingredients or changing your filters.";
  } else {
    message.textContent =
      "Here are some recipes you can make with your ingredients! 🍽️";
  }
}

// Create a recipe card safely
function createRecipeCard(recipe) {
  const card = document.createElement("article");
  card.className = "recipe-card";

  const visual = document.createElement("div");
  visual.className = "recipe-visual";
  visual.textContent = recipe.emoji;

  const body = document.createElement("div");
  body.className = "recipe-card-body";

  const title = document.createElement("h3");
  title.textContent = recipe.name;

  const meta = document.createElement("p");
  meta.className = "recipe-meta";
  meta.textContent = `⏱ ${recipe.time} min  •  🍽 ${recipe.servings} servings`;

  const match = document.createElement("p");
  match.className = "match-info";
  match.textContent =
    `${recipe.matchCount ?? recipe.ingredients.length} ingredients matched`;

  const actions = document.createElement("div");
  actions.className = "card-actions";

  const viewBtn = document.createElement("button");
  viewBtn.className = "view-btn";
  viewBtn.type = "button";
  viewBtn.textContent = "View recipe";
  viewBtn.addEventListener("click", () => openRecipe(recipe.id));

  const favoriteBtn = document.createElement("button");
  favoriteBtn.className = "favorite-btn";
  favoriteBtn.type = "button";
  favoriteBtn.textContent = favoriteIds.includes(recipe.id)
    ? "♥ Saved"
    : "♡ Favourite";

  if (favoriteIds.includes(recipe.id)) {
    favoriteBtn.classList.add("active");
  }

  favoriteBtn.addEventListener("click", () => {
    toggleFavorite(recipe.id);
  });

  actions.append(viewBtn, favoriteBtn);
  body.append(title, meta, match, actions);
  card.append(visual, body);

  return card;
}

// Display a list of recipe cards
function renderRecipes(recipeArray, container) {
  container.innerHTML = "";

  if (recipeArray.length === 0) {
    const empty = document.createElement("div");
    empty.className = "no-results";
    empty.textContent = container === favoritesContainer
      ? "You haven't saved any favourites yet. Tap ♡ Favourite on a recipe to save it."
      : "No recipes to show. Try adding more ingredients.";
    container.appendChild(empty);
    return;
  }

  recipeArray.forEach(recipe => {
    container.appendChild(createRecipeCard(recipe));
  });
}

// Open recipe details
function openRecipe(recipeId) {
  const recipe = recipes.find(item => item.id === recipeId);

  if (!recipe) return;

  modalBody.innerHTML = "";

  const title = document.createElement("h2");
  title.id = "modalTitle";
  title.textContent = `${recipe.emoji} ${recipe.name}`;

  const meta = document.createElement("p");
  meta.className = "recipe-meta";
  meta.textContent =
    `⏱ ${recipe.time} minutes  •  🍽 ${recipe.servings} servings`;

  const ingredientsHeading = document.createElement("h3");
  ingredientsHeading.textContent = "Ingredients";

  const ingredientUl = document.createElement("ul");

  recipe.ingredients.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    ingredientUl.appendChild(li);
  });

  const instructionsHeading = document.createElement("h3");
  instructionsHeading.textContent = "Instructions";

  const instructionsOl = document.createElement("ol");

  recipe.instructions.forEach(step => {
    const li = document.createElement("li");
    li.textContent = step;
    instructionsOl.appendChild(li);
  });

  modalBody.append(
    title,
    meta,
    ingredientsHeading,
    ingredientUl,
    instructionsHeading,
    instructionsOl
  );

  recipeModal.hidden = false;
  closeModalBtn.focus();
}

// Close recipe details
function closeRecipe() {
  recipeModal.hidden = true;
}

// Load saved favourites
function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem("fridgeFavorites") || "[]");
    return Array.isArray(saved)
      ? saved.filter(id => recipes.some(recipe => recipe.id === id))
      : [];
  } catch {
    return [];
  }
}

// Save favourites
function saveFavorites() {
  try {
    localStorage.setItem("fridgeFavorites", JSON.stringify(favoriteIds));
  } catch {
    message.textContent = "Your browser couldn't save favourites.";
  }
}

// Add or remove a favourite
function toggleFavorite(recipeId) {
  if (favoriteIds.includes(recipeId)) {
    favoriteIds = favoriteIds.filter(id => id !== recipeId);
  } else {
    favoriteIds.push(recipeId);
  }

  saveFavorites();
  renderFavorites();
  findRecipes();
}

// Display favourites
function renderFavorites() {
  const favorites = recipes.filter(recipe =>
    favoriteIds.includes(recipe.id)
  );

  renderRecipes(favorites, favoritesContainer);
}

// Event listeners
addIngredientBtn.addEventListener("click", addIngredient);

ingredientInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    addIngredient();
  }
});

findRecipesBtn.addEventListener("click", findRecipes);

dietFilter.addEventListener("change", () => {
  if (myIngredients.length > 0) findRecipes();
});

timeFilter.addEventListener("change", () => {
  if (myIngredients.length > 0) findRecipes();
});

closeModalBtn.addEventListener("click", closeRecipe);

recipeModal.addEventListener("click", event => {
  if (event.target === recipeModal) closeRecipe();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !recipeModal.hidden) {
    closeRecipe();
  }
});

// Start the app
renderIngredients();
renderFavorites();
