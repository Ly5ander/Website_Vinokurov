const input = document.getElementById("itemInput");
const qtyInput = document.getElementById("qtyInput");
const categorySelect = document.getElementById("categorySelect");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("shoppingList");
const emptyState = document.getElementById("emptyState");
const counter = document.getElementById("counter");
const percentText = document.getElementById("percent");
const progressFill = document.getElementById("progressFill");
const filterBtns = document.querySelectorAll(".filter-btn");
const clearDoneBtn = document.getElementById("clearDoneBtn");
const themeToggle = document.getElementById("themeToggle");

let items = JSON.parse(localStorage.getItem("buylist_items")) || [
  { text: "Молоко", qty: 1, category: "Продукты", done: false },
  { text: "Губки для посуды", qty: 2, category: "Бытовое", done: true }
];
let currentFilter = "all";

// Восстановление тёмной темы
if (localStorage.getItem("buylist_theme") === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeToggle.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("buylist_theme", isDark ? "dark" : "light");
});

function save() {
  localStorage.setItem("buylist_items", JSON.stringify(items));
}

function render() {
  list.innerHTML = "";

  const filtered = items.filter(item => {
    if (currentFilter === "active") return !item.done;
    if (currentFilter === "done") return item.done;
    return true;
  });

  emptyState.style.display = filtered.length === 0 ? "block" : "none";

  filtered.forEach(item => {
    const realIndex = items.indexOf(item);
    const li = document.createElement("li");
    if (item.done) li.classList.add("done");

    li.innerHTML = `
      <div class="item-left">
        <input type="checkbox" ${item.done ? "checked" : ""} onchange="toggleItem(${realIndex})">
        <span class="item-text" title="Двойной клик для редактирования" ondblclick="editItem(${realIndex})">
          ${item.text} (${item.qty} шт.)
        </span>
        <span class="badge badge-${item.category}">${item.category}</span>
      </div>
      <button class="del-btn" title="Удалить" onclick="deleteItem(${realIndex})">✕</button>
    `;
    list.appendChild(li);
  });

  // Обновление счётчиков и прогресс-бара
  const total = items.length;
  const doneCount = items.filter(i => i.done).length;
  const percent = total === 0 ? 0 : Math.round((doneCount / total) * 100);

  counter.textContent = `Куплено: ${doneCount} из ${total}`;
  percentText.textContent = `${percent}%`;
  progressFill.style.width = `${percent}%`;

  document.getElementById("countAll").textContent = total;
  document.getElementById("countActive").textContent = total - doneCount;
  document.getElementById("countDone").textContent = doneCount;

  clearDoneBtn.style.display = doneCount > 0 ? "block" : "none";
  save();
}

function addItem() {
  const text = input.value.trim();
  const qty = Math.max(1, parseInt(qtyInput.value) || 1);
  const category = categorySelect.value;
  if (!text) return;

  items.unshift({ text, qty, category, done: false });
  input.value = "";
  qtyInput.value = 1;
  render();
}

function editItem(index) {
  const newText = prompt("Изменить название товара:", items[index].text);
  if (newText !== null && newText.trim() !== "") {
    items[index].text = newText.trim();
    render();
  }
}

function toggleItem(index) {
  items[index].done = !items[index].done;
  render();
}

function deleteItem(index) {
  items.splice(index, 1);
  render();
}

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    render();
  });
});

clearDoneBtn.addEventListener("click", () => {
  items = items.filter(item => !item.done);
  render();
});

addBtn.addEventListener("click", addItem);
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addItem();
});

render();
