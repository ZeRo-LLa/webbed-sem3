const API_URL = "http://localhost:3000/cars";

async function loadCars() {
  const list = document.getElementById("list");
  if (!list) return;

  const res = await fetch(API_URL);
  const cars = await res.json();

  window.cars = cars;
  renderCars(cars);
}

function renderCars(arr) {
  const list = document.getElementById("list");
  if (!list) return;

  list.innerHTML = "";

  arr.forEach(car => {
    list.insertAdjacentHTML(
      "beforeend",
      `<div class="car-card">
        <h2>${car.team} — ${car.model}</h2>
        <p><strong>HP:</strong> ${car.horsepower}</p>
        <p><strong>Max Speed:</strong> ${car.maxSpeed}</p>
        <button onclick="window.location.href='edit.html?id=${car.id}'">Edit</button>
      </div>`
    );
  });
}

const sortBtn = document.getElementById("sortBtn");
if (sortBtn) {
  sortBtn.addEventListener("click", () => {
    const sorted = [...window.cars].sort((a, b) => b.maxSpeed - a.maxSpeed);
    renderCars(sorted);
  });
}

const searchInput = document.getElementById("searchInput");
if (searchInput) {
  searchInput.addEventListener("input", () => {
    const q = searchInput.value.toLowerCase();
    const filtered = window.cars.filter(c => c.team.toLowerCase().includes(q));
    renderCars(filtered);
  });
}

const countBtn = document.getElementById("countBtn");
if (countBtn) {
  countBtn.addEventListener("click", () => {
    const total = window.cars.reduce((sum, c) => sum + c.horsepower, 0);
    document.getElementById("result").innerText = "Total HP: " + total;
  });
}

const createForm = document.getElementById("createForm");
if (createForm) {
  createForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const newCar = {
      team: team.value,
      model: model.value,
      horsepower: Number(horsepower.value),
      maxSpeed: Number(maxSpeed.value)
    };

    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newCar)
    });

    alert("Car created!");
    window.location.href = "index.html";
  });
}

function getID() {
  return Number(new URLSearchParams(window.location.search).get("id"));
}

const editForm = document.getElementById("editForm");

if (editForm) {
  const id = getID();

  loadCar(id);

  async function loadCar(id) {
    const res = await fetch(`${API_URL}/${id}`);
    const car = await res.json();

    editTeam.value = car.team;
    editModel.value = car.model;
    editHorsepower.value = car.horsepower;
    editMaxSpeed.value = car.maxSpeed;
  }

  editForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const updated = {
      team: editTeam.value,
      model: editModel.value,
      horsepower: Number(editHorsepower.value),
      maxSpeed: Number(editMaxSpeed.value)
    };

    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated)
    });

    alert("Car updated!");
    window.location.href = "index.html";
  });

  deleteBtn.addEventListener("click", async (e) => {
    e.preventDefault();

    if (!confirm("Delete?")) return;

    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    alert("Deleted!");
    window.location.href = "index.html";
  });
}

loadCars();
