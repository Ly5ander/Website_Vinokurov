// Каталог популярных товаров
const catalog = [
  { id: 1, name: "Молоко 3.2% (1 л)", desc: "Пастеризованное коровье молоко высшего сорта.", price: 95, cat: "Продукты", icon: "🥛" },
  { id: 2, name: "Хлеб зерновой (400 г)", desc: "Свежий нарезной хлеб с семенами подсолнечника и льна.", price: 65, cat: "Продукты", icon: "🍞" },
  { id: 3, name: "Бананы спелые (1 кг)", desc: "Сладкие отборные бананы из Эквадора.", price: 140, cat: "Продукты", icon: "🍌" },
  { id: 4, name: "Филе куриное (500 г)", desc: "Охлаждённое филе грудки без кожи и костей.", price: 260, cat: "Продукты", icon: "🍗" },
  { id: 5, name: "Яйца куриные С1 (10 шт)", desc: "Свежие фермерские яйца первой категории.", price: 125, cat: "Продукты", icon: "🥚" },
  { id: 6, name: "Сыр Гауда (200 г)", desc: "Полутвёрдый сливочный сыр, выдержка 4 недели.", price: 210, cat: "Продукты", icon: "🧀" },
  { id: 7, name: "Сок апельсиновый (1 л)", desc: "100% натуральный сок с мякотью без добавления сахара.", price: 150, cat: "Напитки", icon: "🧃" },
  { id: 8, name: "Вода минеральная (1.5 л)", desc: "Природная артезианская негазированная вода.", price: 55, cat: "Напитки", icon: "💧" },
  { id: 9, name: "Мыло жидкое (300 мл)", desc: "Увлажняющее крем-мыло с экстрактом алоэ вера.", price: 130, cat: "Бытовое", icon: "🧼" },
  { id: 10, name: "Бумага туалетная (4 рул)", desc: "Мягкая трёхслойная бумага из 100% целлюлозы.", price: 180, cat: "Бытовое", icon: "🧻" },
  { id: 11, name: "Губки для посуды (5 шт)", desc: "Двухслойные поролоновые губки с абразивным слоем.", price: 85, cat: "Бытовое", icon: "🧽" },
  { id: 12, name: "Витамин C (20 таб)", desc: "Шипучие таблетки для поддержки иммунитета.", price: 290, cat: "Аптека", icon: "💊" }
];

// Словарь для автоопределения своих слов
const keywords = [
  { keys: ["молок", "сыр", "хлеб", "банан", "яблок", "мяс", "куриц", "яйц", "картош", "помидор", "огур", "макарон", "шоколад"], cat: "Продукты", icon: "🍏" },
  { keys: ["вод", "сок", "чай", "кофе", "кол", "лимонад", "пив"], cat: "Напитки", icon: "🥤" },
  { keys: ["мыл", "шампун", "порошок", "губк", "тряпк", "паст", "щетк", "бумаг", "салфетк", "пылесос"], cat: "Бытовое", icon: "🧼" },
  { keys: ["таблетк", "витамин", "лекарств", "бинт", "пластыр", "капл"], cat: "Аптека", icon: "💊" }
];

function detectCustom(text) {
  const lower = text.toLowerCase();
  for (const item of keywords) {
    if (item.keys.some(k => lower.includes(k))) return { cat: item.cat, icon: item.icon };
  }
  return { cat: "Продукты", icon: "🛍️" };
}

let cart = JSON.parse(localStorage.getItem("buylist_cart")) || [];
let history = JSON.parse(localStorage.getItem("buylist_history")) || [];
let activeCategory = "Все";
let discount = 0;
let buyMode = "В магазине";
let payMethod = "Картой";

const grid = document.getElementById("catalogGrid");
const searchInput = document.getElementById("searchInput");

function saveState() {
  localStorage.setItem("buylist_cart", JSON.stringify(cart));
  localStorage.setItem("buylist_history", JSON.stringify(history));
}

function renderCatalog() {
  const q = searchInput.value.toLowerCase().trim();
  const filtered = catalog.filter(item => {
    const matchCat = activeCategory === "Все" || item.cat === activeCategory;
    const matchText = item.name.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q);
    return matchCat && matchText;
  });

  grid.innerHTML = filtered.map(item => `
    <div class="card">
      <div class="card-img">${item.icon}</div>
      <div class="card-body">
        <h4 class="card-title">${item.name}</h4>
        <p class="card-desc">${item.desc}</p>
        <div class="card-footer">
          <span class="card-price">${item.price} ₽</span>
          <button class="btn-soft" onclick="addToCart(${item.id})">В список</button>
        </div>
      </div>
    </div>
  `).join("");
}

function addToCart(id) {
  const product = catalog.find(p => p.id === id);
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1, bought: false });
  }
  updateUI();
}

// Добавление своего товара
const customName = document.getElementById("customName");
const customPrice = document.getElementById("customPrice");
const customPreview = document.getElementById("customPreview");

customName.addEventListener("input", () => {
  customPreview.textContent = customName.value.trim() ? detectCustom(customName.value).icon : "🛍️";
});

document.getElementById("customAddBtn").addEventListener("click", () => {
  const name = customName.value.trim();
  const price = Math.max(0, parseInt(customPrice.value) || 0);
  if (!name) return;

  const info = detectCustom(name);
  cart.push({
    id: Date.now(),
    name,
    price,
    cat: info.cat,
    icon: info.icon,
    qty: 1,
    bought: false
  });
  customName.value = "";
  customPrice.value = "";
  customPreview.textContent = "🛍️";
  updateUI();
});

function changeQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  updateUI();
}

function toggleBought(index) {
  cart[index].bought = !cart[index].bought;
  updateUI();
}

function calcTotal() {
  const raw = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  return Math.round(raw * (1 - discount));
}

function updateUI() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalSum = calcTotal();

  document.getElementById("cartCount").textContent = totalCount;
  document.getElementById("cartTotalTop").textContent = `${totalSum} ₽`;
  document.getElementById("modalTotal").textContent = `${totalSum} ₽`;
  document.getElementById("historyCount").textContent = history.length;

  const cartList = document.getElementById("cartItemsList");
  if (cart.length === 0) {
    cartList.innerHTML = `<p style="color:#64748b;text-align:center;">Список пока пуст. Выберите товары из каталога!</p>`;
  } else {
    cartList.innerHTML = cart.map((item, idx) => `
      <div class="cart-row">
        <label class="cart-row-left ${item.bought ? "checked" : ""}">
          <input type="checkbox" ${item.bought ? "checked" : ""} onchange="toggleBought(${idx})">
          <span>${item.icon} ${item.name} (${item.price} ₽)</span>
        </label>
        <div class="qty-controls">
          <button onclick="changeQty(${idx}, -1)">-</button>
          <span>${item.qty}</span>
          <button onclick="changeQty(${idx}, 1)">+</button>
        </div>
      </div>
    `).join("");
  }

  const historyList = document.getElementById("historyList");
  if (history.length === 0) {
    historyList.innerHTML = `<p style="color:#64748b;text-align:center;">У вас пока нет сохранённых чеков.</p>`;
  } else {
    historyList.innerHTML = history.map(order => `
      <div class="history-card">
        <div class="history-top">
          <span>Чек #${order.num}</span>
          <span class="history-status">Куплено ✓</span>
        </div>
        <div class="history-items">${order.summary}</div>
        <div class="history-meta">${order.mode}: ${order.place} • ${order.pay} • Итого: ${order.total} ₽</div>
      </div>
    `).join("");
  }

  saveState();
}

// Промокод
document.getElementById("applyPromoBtn").addEventListener("click", () => {
  const code = document.getElementById("promoInput").value.trim().toUpperCase();
  if (code === "SALE15") {
    discount = 0.15;
    alert("Скидка 15% применена!");
    updateUI();
  } else {
    alert("Неверный промокод. Попробуйте SALE15");
  }
});

// Оформление чека
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) return alert("Добавьте товары в список!");
  const summary = cart.map(i => `${i.name} ×${i.qty}`).join(", ");
  history.unshift({
    num: Math.floor(1000 + Math.random() * 9000),
    summary,
    mode: buyMode,
    place: document.getElementById("storeInput").value || "Супермаркет",
    pay: payMethod,
    total: calcTotal()
  });
  cart = [];
  discount = 0;
  document.getElementById("promoInput").value = "";
  updateUI();
  closeModals();
  document.getElementById("historyModal").classList.add("open");
});

// Фильтры и переключатели
document.querySelectorAll(".cat-pill").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".cat-pill").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.cat;
    renderCatalog();
  });
});

document.querySelectorAll(".mode-pill").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".mode-pill").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    buyMode = btn.dataset.mode;
  });
});

document.querySelectorAll(".pay-pill").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".pay-pill").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    payMethod = btn.dataset.pay;
  });
});

searchInput.addEventListener("input", renderCatalog);

// Модальные окна
document.getElementById("cartBtn").addEventListener("click", () => {
  document.getElementById("cartModal").classList.add("open");
});
document.getElementById("historyBtn").addEventListener("click", () => {
  document.getElementById("historyModal").classList.add("open");
});
function closeModals() {
  document.querySelectorAll(".modal-backdrop").forEach(m => m.classList.remove("open"));
}

renderCatalog();
updateUI();
