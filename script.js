const input = document.getElementById("itemInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("shoppingList");
const counter = document.getElementById("counter");

let items = [
  { text: "Молоко", done: false },
  { text: "Хлеб", done: true }
];

function render() {
  list.innerHTML = "";
  items.forEach((item, index) => {
    const li = document.createElement("li");
    if (item.done) li.classList.add("done");

    li.innerHTML = `
      <label>
        <input type="checkbox" ${item.done ? "checked" : ""} onchange="toggleItem(${index})">
        <span>${item.text}</span>
      </label>
      <button class="del-btn" onclick="deleteItem(${index})">✕</button>
    `;
    list.appendChild(li);
  });

  const doneCount = items.filter(i => i.done).length;
  counter.textContent = `Куплено: ${doneCount} из ${items.length}`;
}

function addItem() {
  const text = input.value.trim();
  if (!text) return;
  items.push({ text, done: false });
  input.value = "";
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

addBtn.addEventListener("click", addItem);
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addItem();
});

render();
