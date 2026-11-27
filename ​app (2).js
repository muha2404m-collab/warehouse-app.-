// Заттар массиві (әр элемент — объект)
let inventory = [
  // Кеңсе тауарлары
  { id: 1, name: "Маркерлер", category: "Кеңсе тауарлары", qty: 12 },
  { id: 2, name: "Стикерлер", category: "Кеңсе тауарлары", qty: 20 },
  { id: 3, name: "Степлер", category: "Кеңсе тауарлары", qty: 4 },
  { id: 4, name: "Скотч", category: "Кеңсе тауарлары", qty: 0 },
  { id: 5, name: "Папкалар", category: "Кеңсе тауарлары", qty: 15 },
  { id: 6, name: "Қаламдар", category: "Кеңсе тауарлары", qty: 30 },

  // Техника
  { id: 7, name: "HDMI кабель", category: "Техника", qty: 5 },
  { id: 8, name: "Компьютер тышқаны", category: "Техника", qty: 6 },
  { id: 9, name: "Флешка", category: "Техника", qty: 9 },
  { id: 10, name: "Ұзартқыш (удлинитель)", category: "Техника", qty: 0 },
  { id: 11, name: "Батарейкалар", category: "Техника", qty: 24 },

  // Құрал-сайман
  { id: 12, name: "Балға", category: "Құрал-сайман", qty: 3 },
  { id: 13, name: "Изолента", category: "Құрал-сайман", qty: 7 },
  { id: 14, name: "Кілттер жинағы", category: "Құрал-сайман", qty: 2 },
  { id: 15, name: "Рулетка", category: "Құрал-сайман", qty: 5 },
  { id: 16, name: "Қолғаптар", category: "Құрал-сайман", qty: 0 },

  // Тұрмыстық заттар
  { id: 17, name: "Қоқыс пакеттері", category: "Тұрмыстық заттар", qty: 18 },
  { id: 18, name: "Сұйық сабын", category: "Тұрмыстық заттар", qty: 6 },
  { id: 19, name: "Қағаз сүлгілер", category: "Тұрмыстық заттар", qty: 10 },
  { id: 20, name: "Тазалау құралдары", category: "Тұрмыстық заттар", qty: 4 }
];

const itemForm = document.getElementById("itemForm");
const itemNameInput = document.getElementById("itemName");
const itemCategorySelect = document.getElementById("itemCategory");
const itemQtyInput = document.getElementById("itemQty");
const filterCategorySelect = document.getElementById("filterCategory");
const inventoryBody = document.getElementById("inventoryBody");
const emptyMessage = document.getElementById("emptyMessage");

const totalItemsCount = document.getElementById("totalItemsCount");
const totalUnitsCount = document.getElementById("totalUnitsCount");
const outOfStockCount = document.getElementById("outOfStockCount");

// Жаңа зат қосу
itemForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = itemNameInput.value.trim();
  const category = itemCategorySelect.value;
  const qty = parseInt(itemQtyInput.value, 10);

  if (!name || isNaN(qty) || qty < 0) {
    return;
  }

  const newItem = {
    id: Date.now(),
    name: name,
    category: category,
    qty: qty
  };

  inventory.push(newItem);
  itemForm.reset();
  itemQtyInput.value = 1;

  render();
});

// Санат сүзгісі өзгергенде кестені жаңарту
filterCategorySelect.addEventListener("change", render);

// Санын өзгерту (+1 немесе -1)
function changeQty(id, delta) {
  const item = inventory.find((entry) => entry.id === id);
  if (!item) return;

  const nextQty = item.qty + delta;
  item.qty = nextQty < 0 ? 0 : nextQty;

  render();
}

// Затты жою
function deleteItem(id) {
  inventory = inventory.filter((entry) => entry.id !== id);
  render();
}

// Статистиканы есептеу
function updateStats() {
  totalItemsCount.textContent = inventory.length;

  const totalUnits = inventory.reduce((sum, item) => sum + item.qty, 0);
  totalUnitsCount.textContent = totalUnits;

  const zeroItems = inventory.filter((item) => item.qty === 0).length;
  outOfStockCount.textContent = zeroItems;
}

// Кестені экранға шығару
function render() {
  updateStats();

  const selectedCategory = filterCategorySelect.value;
  const filteredItems =
    selectedCategory === "all"
      ? inventory
      : inventory.filter((item) => item.category === selectedCategory);

  inventoryBody.innerHTML = "";

  if (filteredItems.length === 0) {
    emptyMessage.style.display = "block";
    return;
  }

  emptyMessage.style.display = "none";

  filteredItems.forEach((item) => {
    const isZero = item.qty === 0;
    const row = document.createElement("tr");
    if (isZero) {
      row.classList.add("out-of-stock");
    }

    row.innerHTML = `
      <td>${escapeHtml(item.name)}</td>
      <td>${escapeHtml(item.category)}</td>
      <td><strong>${item.qty}</strong></td>
      <td>
        <span class="badge ${isZero ? "badge-zero" : "badge-ok"}">
          ${isZero ? "Таусылды" : "Қоймада бар"}
        </span>
      </td>
      <td>
        <div class="actions-cell">
          <button type="button" class="btn btn-small" onclick="changeQty(${item.id}, 1)">+1</button>
          <button type="button" class="btn btn-small" onclick="changeQty(${item.id}, -1)">-1</button>
          <button type="button" class="btn btn-small btn-delete" onclick="deleteItem(${item.id})">Жою</button>
        </div>
      </td>
    `;

    inventoryBody.appendChild(row);
  });
}

// Мәтіндегі арнайы таңбаларды қауіпсіз шығару
function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// Алғашқы көрсету
render();
