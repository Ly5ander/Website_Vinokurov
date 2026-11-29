// Базовый каталог товаров
const defaultCatalog = [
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

// Расширенный словарь: точная иконка и единица измерения для популярных слов
const exactRules = [
  { keys: ["яблок"], cat: "Продукты", icon: "🍎", unit: "1 кг" },
  { keys: ["банан"], cat: "Продукты", icon: "🍌", unit: "1 кг" },
  { keys: ["апельсин", "мандарин", "лимон", "грейпфрут"], cat: "Продукты", icon: "🍊", unit: "1 кг" },
  { keys: ["груш"], cat: "Продукты", icon: "🍐", unit: "1 кг" },
  { keys: ["виноград"], cat: "Продукты", icon: "🍇", unit: "1 кг" },
  { keys: ["клубник", "малин", "ягод", "черешн", "вишн"], cat: "Продукты", icon: "🍓", unit: "500 г" },
  { keys: ["арбуз"], cat: "Продукты", icon: "🍉", unit: "1 шт" },
  { keys: ["дын"], cat: "Продукты", icon: "🍈", unit: "1 шт" },
  { keys: ["ананас"], cat: "Продукты", icon: "🍍", unit: "1 шт" },
  { keys: ["персик", "нектарин", "абрикос"], cat: "Продукты", icon: "🍑", unit: "1 кг" },
  { keys: ["киви"], cat: "Продукты", icon: "🥝", unit: "500 г" },
  { keys: ["помидор", "томат"], cat: "Продукты", icon: "🍅", unit: "1 кг" },
  { keys: ["огур"], cat: "Продукты", icon: "🥒", unit: "1 кг" },
  { keys: ["картош", "картофел"], cat: "Продукты", icon: "🥔", unit: "1 кг" },
  { keys: ["морков"], cat: "Продукты", icon: "🥕", unit: "1 кг" },
  { keys: ["лук"], cat: "Продукты", icon: "🧅", unit: "1 кг" },
  { keys: ["чеснок"], cat: "Продукты", icon: "🧄", unit: "1 шт" },
  { keys: ["перец"], cat: "Продукты", icon: "🫑", unit: "500 г" },
  { keys: ["баклажан"], cat: "Продукты", icon: "🍆", unit: "1 кг" },
  { keys: ["кукуруз"], cat: "Продукты", icon: "🌽", unit: "1 шт" },
  { keys: ["гриб", "шампиньон"], cat: "Продукты", icon: "🍄", unit: "400 г" },
  { keys: ["капуст", "брокколи", "салат", "зелен", "укроп", "петрушк"], cat: "Продукты", icon: "🥦", unit: "1 шт" },
  { keys: ["мяс", "фарш", "говядин", "свинин", "стейк", "шашлык"], cat: "Продукты", icon: "🥩", unit: "1 кг" },
  { keys: ["куриц", "филе", "индейк", "крылышк", "бедр", "окороч"], cat: "Продукты", icon: "🍗", unit: "500 г" },
  { keys: ["колбас", "сосиск", "ветчин", "бекон"], cat: "Продукты", icon: "🌭", unit: "400 г" },
  { keys: ["рыб", "лосос", "семг", "форел", "селед", "тунец"], cat: "Продукты", icon: "🐟", unit: "500 г" },
  { keys: ["кревет", "кальмар", "морепродукт"], cat: "Продукты", icon: "🦐", unit: "500 г" },
  { keys: ["сыр"], cat: "Продукты", icon: "🧀", unit: "200 г" },
  { keys: ["творог", "сметан", "масл", "йогурт"], cat: "Продукты", icon: "🧈", unit: "200 г" },
  { keys: ["сахар", "сол", "спец"], cat: "Продукты", icon: "🧂", unit: "1 кг" },
  { keys: ["рис", "гречк", "макарон", "спагетти", "мук", "овсянк", "круп"], cat: "Продукты", icon: "🍝", unit: "1 кг" },
  { keys: ["хлеб", "батон", "булк", "лаваш", "багет"], cat: "Продукты", icon: "🍞", unit: "1 шт" },
  { keys: ["круассан", "выпечк", "пирог"], cat: "Продукты", icon: "🥐", unit: "1 шт" },
  { keys: ["яйц"], cat: "Продукты", icon: "🥚", unit: "10 шт" },
  { keys: ["пельмен", "вареник"], cat: "Продукты", icon: "🥟", unit: "800 г" },
  { keys: ["пицц"], cat: "Продукты", icon: "🍕", unit: "1 шт" },
  { keys: ["бургер"], cat: "Продукты", icon: "🍔", unit: "1 шт" },
  { keys: ["шоколад", "конфет"], cat: "Продукты", icon: "🍫", unit: "1 шт" },
  { keys: ["печень", "пряник", "вафл"], cat: "Продукты", icon: "🍪", unit: "1 уп" },
  { keys: ["торт", "пирожн"], cat: "Продукты", icon: "🍰", unit: "1 шт" },
  { keys: ["морожен"], cat: "Продукты", icon: "🍦", unit: "1 шт" },
  { keys: ["чипс", "попкорн", "сухарик"], cat: "Продукты", icon: "🍿", unit: "1 уп" },
  { keys: ["орех", "семечк"], cat: "Продукты", icon: "🥜", unit: "200 г" },
  { keys: ["мед", "мёд", "варень", "джем"], cat: "Продукты", icon: "🍯", unit: "300 г" },
  { keys: ["молок", "кефир", "ряженк", "сливк"], cat: "Продукты", icon: "🥛", unit: "1 л" },
  { keys: ["вод"], cat: "Напитки", icon: "💧", unit: "1.5 л" },
  { keys: ["сок", "морс", "компот", "нектар"], cat: "Напитки", icon: "🧃", unit: "1 л" },
  { keys: ["чай"], cat: "Напитки", icon: "🫖", unit: "1 уп" },
  { keys: ["кофе", "капучино"], cat: "Напитки", icon: "☕", unit: "1 уп" },
  { keys: ["лимонад", "кол", "газировк", "энергетик", "спрайт", "фанта"], cat: "Напитки", icon: "🥤", unit: "1 л" },
  { keys: ["мыл", "шампун", "гель", "бальзам", "крем"], cat: "Бытовое", icon: "🧼", unit: "1 шт" },
  { keys: ["бумаг", "салфетк", "полотенц"], cat: "Бытовое", icon: "🧻", unit: "1 уп" },
  { keys: ["паст", "щетк"], cat: "Бытовое", icon: "🪥", unit: "1 шт" },
  { keys: ["порошок", "стирк", "капсул"], cat: "Бытовое", icon: "🧺", unit: "1 уп" },
  { keys: ["губк", "тряпк", "средств", "фейри", "пылесос", "швабр"], cat: "Бытовое", icon: "🧽", unit: "1 шт" },
  { keys: ["батарейк", "лампочк", "зарядк", "кабель", "наушник"], cat: "Бытовое", icon: "🔋", unit: "1 шт" },
  { keys: ["таблетк", "витамин", "лекарств", "парацетамол", "ибупрофен"], cat: "Аптека", icon: "💊", unit: "1 уп" },
  { keys: ["бинт", "пластыр", "ват"], cat: "Аптека", icon: "🩹", unit: "1 уп" },
  { keys: ["капл", "спрей", "маз", "сироп"], cat: "Аптека", icon: "🧴", unit: "1 шт" }
];

// Умный подбор иконки для ЛЮБОГО неизвестного слова (по хешу слова)
const fallbackIcons = [
  { cat: "Продукты", icon: "🥗", unit: "1 шт" },
  { cat: "Продукты", icon: "🍱", unit: "1 шт" },
  { cat: "Продукты", icon: "🥫", unit: "1 шт" },
  { cat: "Продукты", icon: "🥪", unit: "1 шт" },
  { cat: "Напитки", icon: "🧋", unit: "1 л" },
  { cat: "Бытовое", icon: "🧴", unit: "1 шт" },
  { cat: "Бытовое", icon: "📦", unit: "1 шт" },
  { cat: "Продукты", icon: "🛒", unit: "1 шт" }
];

function detectCustom(text) {
  const lower = text.toLowerCase().trim();
  for (const item of exactRules) {
    if (item.keys.some(k => lower.includes(k))) {
      return { cat: item.cat, icon: item.icon, unit: item.unit };
    }
  }
  // Для любого нового слова подбираем уникальную стабильную иконку
  let hash = 0;
  for (let i = 0; i < lower.length; i++) {
    hash = lower.charCodeAt(i) + ((hash << 5) - hash);
  }
  const picked = fallbackIcons[Math.abs(hash) % fallbackIcons.length];
  return { cat: picked.cat, icon: picked.icon, unit: picked.unit };
}
let catalog = JSON.parse(localStorage.getItem("buylist_catalog_v4")) || defaultCatalog;
let cart = JSON.parse(localStorage.getItem("buylist_cart_v4")) || [];
let history = JSON.parse(localStorage.getItem("buylist_history_v4")) || [];
let activeCategory = "Все";
let discount = 0;
let buyMode = "В магазине";
let payMethod = "Картой";

const grid = document.getElementById("catalogGrid");
const searchInput = document.getElementById("searchInput");

function saveState() {
  localStorage.setItem("buylist_catalog_v4", JSON.stringify(catalog));
  localStorage.setItem("buylist_cart_v4", JSON.stringify(cart));
  localStorage.setItem("buylist_history_v4", JSON.stringify(history));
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

const customName = document.getElementById("customName");
const customWeight = document.getElementById("customWeight");
const customPrice = document.getElementById("customPrice");
const customPreview = document.getElementById("customPreview");

customName.addEventListener("input", () => {
  const val = customName.value.trim();
  if (!val) {
    customPreview.textContent = "🛍️";
    customWeight.placeholder = "Вес / шт (1 кг)";
    return;
  }
  const detected = detectCustom(val);
  customPreview.textContent = detected.icon;
  customWeight.placeholder = detected.unit;
});

document.getElementById("customAddBtn").addEventListener("click", () => {
  const rawName = customName.value.trim();
  const price = Math.max(0, parseInt(customPrice.value) || 0);
  if (!rawName) return;

  const info = detectCustom(rawName);
  const weight = customWeight.value.trim() || info.unit;
  const fullName = `${rawName} (${weight})`;

  const newProduct = {
    id: Date.now(),
    name: fullName,
    desc: `Добавленный пользователем товар • Категория: ${info.cat}.`,
    price,
    cat: info.cat,
    icon: info.icon
  };

  catalog.unshift(newProduct);
  cart.push({ ...newProduct, qty: 1, bought: false });

  customName.value = "";
  customWeight.value = "";
  customPrice.value = "";
  customPreview.textContent = "🛍️";
  customWeight.placeholder = "Вес / шт (1 кг)";

  renderCatalog();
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
