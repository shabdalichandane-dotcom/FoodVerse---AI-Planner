
// FOOD DATABASE
const foods = {
  apple: {
    name: "Apple",
    calories: "95 kcal",
    protein: "0.5 g",
    carbs: "25 g",
    fiber: "4.4 g",
    benefits: "Contains fiber and vitamin C.",
    recipe: "Apple fruit salad 🍎"
  },

  banana: {
    name: "Banana",
    calories: "105 kcal",
    protein: "1.3 g",
    carbs: "27 g",
    fiber: "3.1 g",
    benefits: "Provides potassium and energy.",
    recipe: "Banana smoothie 🍌"
  },

  rice: {
    name: "Rice",
    calories: "205 kcal",
    protein: "4.3 g",
    carbs: "45 g",
    fiber: "0.6 g",
    benefits: "Provides carbohydrates for energy.",
    recipe: "Vegetable fried rice 🍚"
  },

  egg: {
    name: "Egg",
    calories: "72 kcal",
    protein: "6.3 g",
    carbs: "0.4 g",
    fiber: "0 g",
    benefits: "Contains protein and essential nutrients.",
    recipe: "Boiled egg sandwich 🥪"
  },

  pizza: {
    name: "Pizza",
    calories: "266 kcal",
    protein: "11 g",
    carbs: "33 g",
    fiber: "2.3 g",
    benefits: "Provides carbohydrates, protein and fats.",
    recipe: "Homemade vegetable pizza 🍕"
  },

  salad: {
    name: "Salad",
    calories: "50 kcal",
    protein: "2 g",
    carbs: "10 g",
    fiber: "4 g",
    benefits: "Can provide fiber, vitamins and minerals.",
    recipe: "Fresh vegetable salad 🥗"
  }
};


// FOOD IMAGE PREVIEW
const foodImage = document.getElementById("foodImage");
const preview = document.getElementById("preview");

foodImage.addEventListener("change", function () {
  const file = this.files[0];

  if (file) {
    if (!file.type.startsWith("image/")) {
      alert("Please select an image.");
      return;
    }

    const reader = new FileReader();

    reader.onload = function (event) {
      preview.innerHTML = `
        <img src="${event.target.result}" alt="Uploaded food">
      `;
    };

    reader.readAsDataURL(file);
  }
});


// FOOD ANALYZER
function analyzeFood() {
  const foodName = document
    .getElementById("foodName")
    .value.trim().toLowerCase();

  const result = document.getElementById("result");

  if (!foodName) {
    result.innerHTML = "<p>Please enter a food name first!</p>";
    return;
  }

  const food = foods[foodName];

  if (food) {
    result.innerHTML = `
      <h3>🍽️ ${food.name}</h3>
      <p><b>Calories:</b> ${food.calories}</p>
      <p><b>Protein:</b> ${food.protein}</p>
      <p><b>Benefits:</b> ${food.benefits}</p>
    `;
  } else {
    result.innerHTML = `
      <p>Food not found in our sample database.</p>
      <p>Try Apple, Banana, Rice, Egg, Pizza or Salad.</p>
    `;
  }
}


// RECIPE SUGGESTION
function suggestRecipe() {
  const foodName = document
    .getElementById("foodName")
    .value.trim().toLowerCase();

  const result = document.getElementById("result");
  const food = foods[foodName];

  if (!food) {
    result.innerHTML = "<p>Please enter a supported food name first.</p>";
    return;
  }

  result.innerHTML = `
    <h3>👨‍🍳 Recipe Suggestion</h3>
    <p>${food.recipe}</p>
    <p>Explore ingredients and prepare your recipe!</p>
  `;
}


// FOOD GALLERY SEARCH
function searchFood() {
  const search = document
    .getElementById("foodSearch")
    .value.toLowerCase();

  const cards = document.querySelectorAll(".food-item");

  cards.forEach(card => {
    const name = card.querySelector("h3")
      .textContent.toLowerCase();

    card.style.display = name.includes(search) ? "block" : "none";
  });
}


// NUTRITION CALCULATOR
function calculateNutrition() {
  const selected = document.getElementById("nutritionFood").value;
  const output = document.getElementById("nutritionResult");

  if (!selected) {
    output.innerHTML = "<p>Please select a food first.</p>";
    return;
  }

  const food = foods[selected];

  output.innerHTML = `
    <h3>📊 Nutrition Information</h3>
    <p>🔥 Calories: ${food.calories}</p>
    <p>💪 Protein: ${food.protein}</p>
    <p>🌾 Carbohydrates: ${food.carbs}</p>
    <p>🥬 Fiber: ${food.fiber}</p>
  `;
}


// DAILY FOOD TIPS
const foodTips = [
  "Include different colorful fruits and vegetables in your meals.",
  "Drink water regularly throughout the day.",
  "Whole grains are a good source of dietary fiber.",
  "Include protein-rich foods in your meals.",
  "Try adding seasonal fruits to your daily meals.",
  "A balanced diet includes a variety of food groups."
];

function newTip() {
  const randomIndex = Math.floor(Math.random() * foodTips.length);

  document.getElementById("dailyTip").textContent =
    foodTips[randomIndex];
}


// BMI CALCULATOR
function calculateBMI() {
  const height = Number(document.getElementById("height").value);
  const weight = Number(document.getElementById("weight").value);

  const output = document.getElementById("bmiResult");

  if (!Number.isFinite(height) ||
      !Number.isFinite(weight) ||
      height <= 0 || weight <= 0) {
    output.innerHTML = "<p>Please enter valid height and weight.</p>";
    return;
  }

  if (height > 300 || weight > 500) {
    output.innerHTML = "<p>Please check your entered values.</p>";
    return;
  }

  const heightMeters = height / 100;
  const bmi = weight / (heightMeters * heightMeters);

  output.innerHTML = `
    <h3>Your BMI: ${bmi.toFixed(1)}</h3>
    <p>This is a numerical screening measure, not a diagnosis.</p>
  `;
}
