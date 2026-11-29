const input = document.getElementById("itemInput");
const qtyInput = document.getElementById("qtyInput");
const categorySelect = document.getElementById("categorySelect");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("shoppingList");
const counter = document.getElementById("counter");
const filterBtns = document.querySelectorAll(".filter-btn");
const clearDoneBtn = document.getElementById("clearDoneBtn");

// Загружаем сохранённый список из localStorage
let items = JSON.parse(localStorage.getItem("buylist_items")) || [
  { text: "Молоко", qty: 1, category: "Продукты", done: false },
  { text: "Хлеб", qty: 2, category: "Продукты", done: false }
];
let currentFilter = "all";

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

  filtered.forEach(item => {
    const realIndex = items.indexOf(item);
    const li = document.createElement("li");
    if (item.done) li.classList.add("done");

    li.innerHTML = `
      <label class="item-info">
        <input type="checkbox" ${item.done ? "checked" : ""} onchange="toggleItem(${realIndex})">
        <span class="item-text">${item.text} (${item.qty} шт.)</span>
        <span class="badge">${item.category}</span>
      </label>
      <button class="del-btn" onclick="deleteItem(${realIndex})">✕</button>
    `;
    list.appendChild(li);
  });

  const doneCount = items.filter(i => i.done).length;
  counter.textContent = `Куплено: ${doneCount} из ${items.length}`;
  save();
}

function addItem() {
  const text = input.value.trim();
  const qty = parseInt(qtyInput.value) || 1;
  const category = categorySelect.value;
  if (!text) return;

  items.push({ text, qty, category, done: false });
  input.value = "";
  qtyInput.value = 1;
  render();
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
