const defaultCatalog = new Array(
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
);

const exactRules = new Array(
  { keys: new Array("яблок"), cat: "Продукты", icon: "🍎", unit: "1 кг" },
  { keys: new Array("банан"), cat: "Продукты", icon: "🍌", unit: "1 кг" },
  { keys: new Array("авокадо"), cat: "Продукты", icon: "🥑", unit: "1 шт" },
  { keys: new Array("апельсин", "мандарин", "лимон"), cat: "Продукты", icon: "🍊", unit: "1 кг" },
  { keys: new Array("груш"), cat: "Продукты", icon: "🍐", unit: "1 кг" },
  { keys: new Array("виноград"), cat: "Продукты", icon: "🍇", unit: "1 кг" },
  { keys: new Array("клубник", "малин", "ягод"), cat: "Продукты", icon: "🍓", unit: "500 г" },
  { keys: new Array("арбуз"), cat: "Продукты", icon: "🍉", unit: "1 шт" },
  { keys: new Array("помидор", "томат"), cat: "Продукты", icon: "🍅", unit: "1 кг" },
  { keys: new Array("огур"), cat: "Продукты", icon: "🥒", unit: "1 кг" },
  { keys: new Array("картош", "картофел"), cat: "Продукты", icon: "🥔", unit: "1 кг" },
  { keys: new Array("морков"), cat: "Продукты", icon: "🥕", unit: "1 кг" },
  { keys: new Array("лук"), cat: "Продукты", icon: "🧅", unit: "1 кг" },
  { keys: new Array("чеснок"), cat: "Продукты", icon: "🧄", unit: "1 шт" },
  { keys: new Array("перец"), cat: "Продукты", icon: "🫑", unit: "500 г" },
  { keys: new Array("капуст", "брокколи", "салат", "укроп", "петрушк"), cat: "Продукты", icon: "🥦", unit: "1 шт" },
  { keys: new Array("мяс", "фарш", "говядин", "свинин"), cat: "Продукты", icon: "🥩", unit: "1 кг" },
  { keys: new Array("куриц", "филе", "индейк"), cat: "Продукты", icon: "🍗", unit: "500 г" },
  { keys: new Array("рыб", "лосос", "семг", "форел"), cat: "Продукты", icon: "🐟", unit: "500 г" },
  { keys: new Array("пельмен", "вареник", "мант", "хинкал"), cat: "Продукты", icon: "🥟", unit: "800 г" },
  { keys: new Array("шаурм", "шаверм", "ролл", "буритто"), cat: "Продукты", icon: "🌯", unit: "1 шт" },
  { keys: new Array("фисташ", "кешью", "орех", "миндал", "семечк"), cat: "Продукты", icon: "🥜", unit: "200 г" },
  { keys: new Array("майонез", "кетчуп", "соус", "горчиц"), cat: "Продукты", icon: "🥫", unit: "250 г" },
  { keys: new Array("сыр"), cat: "Продукты", icon: "🧀", unit: "200 г" },
  { keys: new Array("творог", "сметан", "масл", "йогурт"), cat: "Продукты", icon: "🧈", unit: "200 г" },
  { keys: new Array("рис", "гречк", "макарон", "мук"), cat: "Продукты", icon: "🍝", unit: "1 кг" },
  { keys: new Array("хлеб", "батон", "булк", "лаваш"), cat: "Продукты", icon: "🍞", unit: "1 шт" },
  { keys: new Array("яйц"), cat: "Продукты", icon: "🥚", unit: "10 шт" },
  { keys: new Array("шоколад", "конфет", "печень", "торт"), cat: "Продукты", icon: "🍫", unit: "1 шт" },
  { keys: new Array("молок", "кефир", "ряженк"), cat: "Продукты", icon: "🥛", unit: "1 л" },
  { keys: new Array("вод"), cat: "Напитки", icon: "💧", unit: "1.5 л" },
  { keys: new Array("сок", "морс", "компот"), cat: "Напитки", icon: "🧃", unit: "1 л" },
  { keys: new Array("чай"), cat: "Напитки", icon: "🫖", unit: "1 уп" },
  { keys: new Array("кофе"), cat: "Напитки", icon: "☕", unit: "1 уп" },
  { keys: new Array("лимонад", "кол", "газировк"), cat: "Напитки", icon: "🥤", unit: "1 л" },
  { keys: new Array("мыл"), cat: "Бытовое", icon: "🧼", unit: "1 шт" },
  { keys: new Array("шампун", "гель", "бальзам", "крем"), cat: "Бытовое", icon: "🧴", unit: "300 мл" },
  { keys: new Array("бумаг", "салфетк"), cat: "Бытовое", icon: "🧻", unit: "1 уп" },
  { keys: new Array("губк", "тряпк", "порошок", "паст", "щетк"), cat: "Бытовое", icon: "🧽", unit: "1 шт" },
  { keys: new Array("батарейк", "аккумулятор", "зарядк", "кабель"), cat: "Бытовое", icon: "🔋", unit: "1 уп" },
  { keys: new Array("носк", "перчатк", "шапк", "футболк"), cat: "Бытовое", icon: "🧦", unit: "1 пара" },
  { keys: new Array("корм", "наполнител"), cat: "Бытовое", icon: "🐾", unit: "1 уп" },
  { keys: new Array("таблетк", "витамин", "лекарств", "бинт", "пластыр"), cat: "Аптека", icon: "💊", unit: "1 уп" },
  { keys: new Array("йод", "зеленк", "перекис", "капл", "спрей"), cat: "Аптека", icon: "🧪", unit: "1 шт" },
  { keys: new Array("градусник", "термометр"), cat: "Аптека", icon: "🌡️", unit: "1 шт" }
);

const fallbackIcons = new Array(
  { cat: "Продукты", icon: "🛒", unit: "1 шт" },
  { cat: "Продукты", icon: "🛍️", unit: "1 шт" },
  { cat: "Бытовое", icon: "📦", unit: "1 шт" }
);


function detectCustom(text) {
  const lower = text.toLowerCase().trim().replace(/ё/g, "е");
  for (const item of exactRules) {
    if (item.keys.some(k => lower.includes(k))) {
      return { cat: item.cat, icon: item.icon, unit: item.unit };
    }
  }
  let hash = 0;
  for (let i = 0; i < lower.length; i++) {
    hash = lower.charCodeAt(i) + ((hash << 5) - hash);
  }
  const picked = fallbackIcons.at(Math.abs(hash) % fallbackIcons.length);
  return { cat: picked.cat, icon: picked.icon, unit: picked.unit };
}
let catalog = JSON.parse(localStorage.getItem("buylist_catalog_v6")) || defaultCatalog;
let cart = JSON.parse(localStorage.getItem("buylist_cart_v6")) || new Array();
let history = JSON.parse(localStorage.getItem("buylist_history_v6")) || new Array();
let balance = localStorage.getItem("buylist_balance_v6") !== null ? parseInt(localStorage.getItem("buylist_balance_v6")) : 2000;
let activeCategory = "Все";
let discount = 0;
let buyMode = "В магазине";
let payMethod = "Картой";

const grid = document.getElementById("catalogGrid");
const searchInput = document.getElementById("searchInput");

function showToast(msg) {
  const container = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 2500);
}

function saveState() {
  localStorage.setItem("buylist_catalog_v6", JSON.stringify(catalog));
  localStorage.setItem("buylist_cart_v6", JSON.stringify(cart));
  localStorage.setItem("buylist_history_v6", JSON.stringify(history));
  localStorage.setItem("buylist_balance_v6", balance);
}

function renderCatalog() {
  const q = searchInput.value.toLowerCase().trim();
  const filtered = catalog.filter(item => {
    const matchCat = activeCategory === "Все" || item.cat === activeCategory;
    const matchText = item.name.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q);
    return matchCat && matchText;
  });

  grid.innerHTML = filtered.map(item => {
    const inCart = cart.find(c => c.id === item.id);
    const btnText = inCart ? "В списке (" + inCart.qty + ") ✓" : "В список";
    const btnStyle = inCart ? "background:#16a34a;color:#fff;" : "";

    return `
      <div class="card">
        <div class="card-img">${item.icon}</div>
        <div class="card-body">
          <h4 class="card-title">${item.name}</h4>
          <p class="card-desc">${item.desc}</p>
          <div class="card-footer">
            <span class="card-price">${item.price} ₽</span>
            <button class="btn-soft" style="${btnStyle}" onclick="addToCart(${item.id})">${btnText}</button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function addToCart(id, silent = false) {
  const product = catalog.find(p => p.id === id);
  if (!product) return;
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1, bought: false });
  }
  if (!silent) showToast(`${product.icon} Добавлено: ${product.name}`);
  updateUI();
}

function applyPreset(type) {
  const presets = {
    breakfast: new Array(1, 2, 5, 6),
    dinner: new Array(3, 4, 7),
    clean: new Array(9, 10, 11)
  };
  const labels = {
    breakfast: "🍳 Набор «На завтрак» добавлен в список!",
    dinner: "🍗 Набор «На ужин» добавлен в список!",
    clean: "🧼 Набор «Для уборки» добавлен в список!"
  };
  (presets[type] || new Array()).forEach(id => addToCart(id, true));
  showToast(labels[type]);
}

function addMoney(amount) {
  const sum = parseInt(amount) || 0;
  if (sum <= 0) return showToast("Введите корректную сумму!");
  balance += sum;
  showToast(`💳 Кошелёк пополнен на +${sum} ₽`);
  updateUI();
}

document.getElementById("topUpBtn").addEventListener("click", () => {
  document.getElementById("walletModal").classList.add("open");
});

document.getElementById("confirmDepositBtn").addEventListener("click", () => {
  const inp = document.getElementById("depositInput");
  addMoney(inp.value);
  inp.value = "";
  closeModals();
});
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
  showToast(`${info.icon} Добавлено: ${fullName}`);

  customName.value = "";
  customWeight.value = "";
  customPrice.value = "";
  customPreview.textContent = "🛍️";
  customWeight.placeholder = "Вес / шт (1 кг)";

  updateUI();
});

function changeQty(index, delta) {
  const item = cart.at(index);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart.splice(index, 1);
  updateUI();
}

function toggleBought(index) {
  const item = cart.at(index);
  if (!item) return;
  item.bought = !item.bought;
  updateUI();
}

function calcTotal() {
  const raw = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  return Math.round(raw * (1 - discount));
}

function updateUI() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalSum = calcTotal();

  document.getElementById("balanceDisplay").textContent = `${balance} ₽`;
  document.getElementById("walletModalBalance").textContent = `${balance} ₽`;
  document.getElementById("cartCount").textContent = totalCount;
  document.getElementById("cartTotalTop").textContent = `${totalSum} ₽`;
  document.getElementById("modalTotal").textContent = `${totalSum} ₽`;
  document.getElementById("historyCount").textContent = history.length;

  const cartBtn = document.getElementById("cartBtn");
  const budgetStatus = document.getElementById("budgetStatus");
  const modalBalanceHint = document.getElementById("modalBalanceHint");

  if (totalSum > balance) {
    cartBtn.classList.add("over-budget");
    budgetStatus.classList.add("warn");
    budgetStatus.textContent = `Не хватает ${totalSum - balance} ₽ ⚠️`;
    modalBalanceHint.innerHTML = `<span style="color:#dc2626;font-weight:700;">Недостаточно средств (баланс: ${balance} ₽). Пополните кошелёк!</span>`;
  } else {
    cartBtn.classList.remove("over-budget");
    budgetStatus.classList.remove("warn");
    budgetStatus.textContent = `Остаток после покупки: ${balance - totalSum} ₽ ✓`;
    modalBalanceHint.textContent = `Доступно на счёте: ${balance} ₽ • После оплаты останется: ${balance - totalSum} ₽`;
  }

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
          <span class="history-status">Оплачено ✓</span>
        </div>
        <div class="history-items">${order.summary}</div>
        <div class="history-meta">${order.mode}: ${order.place} • ${order.pay} • Списано: ${order.total} ₽</div>
      </div>
    `).join("");
  }

  saveState();
  renderCatalog();
}

document.getElementById("copyListBtn").addEventListener("click", () => {
  if (cart.length === 0) return showToast("Список пуст!");
  const lines = cart.map(i => `${i.bought ? "✅" : "⬜"} ${i.icon} ${i.name} ×${i.qty} — ${i.price * i.qty} ₽`);
  const text = `🛒 Мой список покупок BuyList:\n\n${lines.join("\n")}\n\n💰 Итого: ${calcTotal()} ₽`;
  navigator.clipboard.writeText(text).then(() => showToast("📋 Список скопирован для отправки!"));
});

document.getElementById("applyPromoBtn").addEventListener("click", () => {
  const code = document.getElementById("promoInput").value.trim().toUpperCase();
  if (code === "SALE15") {
    discount = 0.15;
    showToast("🎉 Скидка 15% применена!");
    updateUI();
  } else {
    showToast("❌ Неверный промокод. Попробуйте SALE15");
  }
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) return showToast("Добавьте товары в список!");
  const total = calcTotal();
  if (total > balance) {
    return showToast(`❌ Недостаточно средств! Пополните кошелёк на ${total - balance} ₽`);
  }

  balance -= total;
  const summary = cart.map(i => `${i.name} ×${i.qty}`).join(", ");
  history.unshift({
    num: Math.floor(1000 + Math.random() * 9000),
    summary,
    mode: buyMode,
    place: document.getElementById("storeInput").value || "Супермаркет",
    pay: payMethod,
    total
  });
  cart = new Array();
  discount = 0;
  document.getElementById("promoInput").value = "";
  updateUI();
  closeModals();
  showToast(`✅ Оплачено ${total} ₽! Остаток: ${balance} ₽`);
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

updateUI();
function withdrawMoney(amount) {
  const sum = parseInt(amount) || 0;
  if (sum <= 0) return showToast("Введите корректную сумму!");
  if (sum > balance) return showToast(`❌ Недостаточно средств! Баланс: ${balance} ₽`);
  balance -= sum;
  showToast(`💸 Списано -${sum} ₽. Остаток: ${balance} ₽`);
  updateUI();
}

document.getElementById("withdrawBtn").addEventListener("click", () => {
  document.getElementById("walletModal").classList.add("open");
});

document.getElementById("confirmWithdrawBtn").addEventListener("click", () => {
  const inp = document.getElementById("depositInput");
  withdrawMoney(inp.value);
  inp.value = "";
  closeModals();
});
