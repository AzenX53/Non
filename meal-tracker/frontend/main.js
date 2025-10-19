import { backend } from "../../src/declarations/backend";

const dateInput = document.getElementById("dateInput");
const mealInput = document.getElementById("mealInput");
const list = document.getElementById("mealList");
const addBtn = document.getElementById("addBtn");

async function loadMeals() {
  const date = dateInput.value;
  if (!date) return;
  const meals = await backend.getMealsForDay(date);
  list.innerHTML = "";
  meals.forEach(m => {
    const li = document.createElement("li");
    li.textContent = m;
    list.appendChild(li);
  });
}

addBtn.onclick = async () => {
  const date = dateInput.value;
  const meal = mealInput.value;
  if (!date || !meal) return alert("Isi tanggal dan makanan!");
  await backend.addMeal(date, meal);
  mealInput.value = "";
  await loadMeals();
};

dateInput.onchange = loadMeals;
