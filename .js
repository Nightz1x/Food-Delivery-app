const menuFilter = document.querySelector(".menu-filter");
const menuCount = document.querySelector("#menu-count");
const dishes = Array.from(menuFilter.querySelectorAll(".dish-card"));

function updateDishCount() {
  const category = menuFilter.querySelector('input[name="category"]:checked').value;
  const count = dishes.filter((dish) => {
    return category === "all" || dish.dataset.category === category;
  }).length;

  menuCount.textContent = `Showing ${count} ${count === 1 ? "dish" : "dishes"}.`;
}

menuFilter.addEventListener("change", updateDishCount);
updateDishCount();