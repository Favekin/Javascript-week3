 //Task 1: Make a simple AJAX request ( fetch API) to any server your instructor will assign to you. Inspect the response and display the response status to a “response” div. If the request was successful, display “Successful AJAX request”, else display “Request failed, check internet connectivity.

 
 const url = "https://jsonplaceholder.typicode.com/posts/1";

  // Make AJAX request using Fetch API
  fetch(url)
    .then(response => {
      const responseDiv = document.getElementById("response");
      responseDiv.innerHTML = `Response Status: ${response.status}`;

      if (response.ok) {
        responseDiv.innerHTML += "<br>✅ Successful AJAX request";
      } else {
        responseDiv.innerHTML += "<br>❌ Request failed, check internet connectivity.";
      }
    })
    .catch(error => {
      // Handle network or fetch-related errors
      document.getElementById("response").innerHTML =
        "❌ Request failed, check internet connectivity.";
      console.error("Fetch error:", error);
    });




//Task 2: Make a POST request to any server URL your instructor will assign to you. If the request was successful, display a unique successful message to the request status div, and change the background colour from grey to green. If the request failed display a unique failure message in the status div and change the background colour to red.


    // Select the status div
const statusDiv = document.getElementById("status");

// Set initial background color
statusDiv.style.backgroundColor = "grey";
statusDiv.textContent = "Waiting to send request...";

// Replace this with the URL your instructor gives you
const url = "https://jsonplaceholder.typicode.com/posts";

// Example data to send
const data = {
  name: "Student Test",
  message: "This is a POST request using Fetch API"
};

// Make POST request using Fetch API
fetch(url, {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(data)
})
.then(response => {
  if (response.ok) {
    statusDiv.textContent = "✅ POST request successful! Data was sent successfully.";
    statusDiv.style.backgroundColor = "green";
  } else {
    statusDiv.textContent = "❌ POST request failed! Server responded with an error.";
    statusDiv.style.backgroundColor = "red";
  }
})
.catch(error => {
  console.error("Error:", error);
  statusDiv.textContent = "❌ Request failed — check your internet connection.";
  statusDiv.style.backgroundColor = "red";
});





//Task 3: Make a GET request to a food recipe server and use the data to develop a single page food recipe web page that would display the food picture, recipe data, and apply pagination


// Create basic page structure dynamically
document.body.style.fontFamily = "Arial, sans-serif";
document.body.style.backgroundColor = "#fafafa";
document.body.style.margin = "20px";
document.body.style.textAlign = "center";

// Page title
const title = document.createElement("h1");
title.textContent = "🍲 Food Recipe Browser";
document.body.appendChild(title);

// Container for recipes
const recipesContainer = document.createElement("div");
recipesContainer.id = "recipes";
recipesContainer.style.display = "grid";
recipesContainer.style.gridTemplateColumns = "repeat(auto-fit, minmax(220px, 1fr))";
recipesContainer.style.gap = "20px";
recipesContainer.style.marginTop = "20px";
document.body.appendChild(recipesContainer);

// Pagination controls
const paginationDiv = document.createElement("div");
paginationDiv.className = "pagination";
paginationDiv.style.marginTop = "30px";

const prevBtn = document.createElement("button");
prevBtn.textContent = "Previous";
prevBtn.style.padding = "8px 12px";
prevBtn.style.margin = "3px";
prevBtn.style.borderRadius = "4px";
prevBtn.style.border = "none";
prevBtn.style.cursor = "pointer";
prevBtn.style.backgroundColor = "#4CAF50";
prevBtn.style.color = "white";

const pageInfo = document.createElement("span");
pageInfo.id = "pageInfo";
pageInfo.style.margin = "0 10px";

const nextBtn = document.createElement("button");
nextBtn.textContent = "Next";
nextBtn.style.padding = "8px 12px";
nextBtn.style.margin = "3px";
nextBtn.style.borderRadius = "4px";
nextBtn.style.border = "none";
nextBtn.style.cursor = "pointer";
nextBtn.style.backgroundColor = "#4CAF50";
nextBtn.style.color = "white";

paginationDiv.appendChild(prevBtn);
paginationDiv.appendChild(pageInfo);
paginationDiv.appendChild(nextBtn);
document.body.appendChild(paginationDiv);

// --- Fetch and display data ---
let recipes = [];
let currentPage = 1;
const recipesPerPage = 6;

// Make GET request to food API
fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=")
  .then(response => {
    if (!response.ok) throw new Error("Network error");
    return response.json();
  })
  .then(data => {
    recipes = data.meals || [];
    renderRecipes();
  })
  .catch(error => {
    console.error("Error fetching recipes:", error);
    recipesContainer.textContent = "❌ Failed to load recipes. Check your internet connection.";
  });

// --- Function to render recipes with pagination ---
function renderRecipes() {
  recipesContainer.innerHTML = "";

  const start = (currentPage - 1) * recipesPerPage;
  const end = start + recipesPerPage;
  const paginatedRecipes = recipes.slice(start, end);

  paginatedRecipes.forEach(meal => {
    const recipeDiv = document.createElement("div");
    recipeDiv.style.backgroundColor = "white";
    recipeDiv.style.padding = "15px";
    recipeDiv.style.borderRadius = "8px";
    recipeDiv.style.boxShadow = "0 2px 5px rgba(0,0,0,0.1)";
    recipeDiv.style.transition = "transform 0.2s";
    recipeDiv.addEventListener("mouseover", () => recipeDiv.style.transform = "scale(1.03)");
    recipeDiv.addEventListener("mouseout", () => recipeDiv.style.transform = "scale(1)");

    const img = document.createElement("img");
    img.src = meal.strMealThumb;
    img.alt = meal.strMeal;
    img.style.width = "100%";
    img.style.borderRadius = "8px";

    const name = document.createElement("h3");
    name.textContent = meal.strMeal;
    name.style.color = "#333";

    const category = document.createElement("p");
    category.innerHTML = `<strong>Category:</strong> ${meal.strCategory}`;

    const origin = document.createElement("p");
    origin.innerHTML = `<strong>Origin:</strong> ${meal.strArea}`;

    recipeDiv.appendChild(img);
    recipeDiv.appendChild(name);
    recipeDiv.appendChild(category);
    recipeDiv.appendChild(origin);

    recipesContainer.appendChild(recipeDiv);
  });

  pageInfo.textContent = `Page ${currentPage} of ${Math.ceil(recipes.length / recipesPerPage)}`;
  prevBtn.disabled = currentPage === 1;
  nextBtn.disabled = currentPage === Math.ceil(recipes.length / recipesPerPage);

  // Disable button style when not clickable
  [prevBtn, nextBtn].forEach(btn => {
    btn.style.backgroundColor = btn.disabled ? "#ccc" : "#4CAF50";
    btn.style.cursor = btn.disabled ? "not-allowed" : "pointer";
  });
}

// Pagination controls
prevBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    renderRecipes();
  }
});

nextBtn.addEventListener("click", () => {
  if (currentPage < Math.ceil(recipes.length / recipesPerPage)) {
    currentPage++;
    renderRecipes();
  }
});
