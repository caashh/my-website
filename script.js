const titleInput = document.getElementById('artifact-title');
const categoryInput = document.getElementById('artifact-category');
const imageInput = document.getElementById('artifact-image');
const addBtn = document.getElementById('add-btn');
const gallery = document.getElementById('gallery');
const searchInput = document.getElementById('search');
const counter = document.getElementById('counter');
const categoryTabs = document.getElementById('category-tabs');
const banner = document.getElementById('banner');
const themeToggle = document.getElementById('theme-toggle');

const modal = document.getElementById('modal');
const modalClose = document.getElementById('modal-close');
const modalImage = document.getElementById('modal-image');
const modalTitle = document.getElementById('modal-title');
const modalCategory = document.getElementById('modal-category');

const categories = new Set();
let activeCategory = 'all';
let bannerTimer = null;

// --- НОВОЕ: Стартовые артефакты ---
const initialArtifacts = [
  { title: 'Древняя амфора', category: 'Керамика', image: "C:\Users\User\Desktop\5 семак\верстка\практика11\images\artifact-1.webp" },
  { title: 'Золотая монета', category: 'Металл', image: "C:\Users\User\Desktop\5 семак\верстка\практика11\images\artifact-2.webp" },
  { title: 'Старинный свиток', category: 'Тексты', image: "C:\Users\User\Desktop\5 семак\верстка\практика11\images\artifact-3.webp" }
];

function showBanner(message) {
  banner.textContent = message;
  banner.classList.remove('hidden');
  clearTimeout(bannerTimer);
  bannerTimer = setTimeout(() => {
    banner.classList.add('hidden');
  }, 2500);
}

function updateCounter() {
  const cards = gallery.querySelectorAll('.card');
  const visibleCards = Array.from(cards).filter(
    (card) => !card.classList.contains('is-hidden')
  );
  counter.textContent = `Артефактов: ${cards.length} (показано: ${visibleCards.length})`;
}

function applyFilter() {
  const query = searchInput.value.trim().toLowerCase();
  const cards = gallery.querySelectorAll('.card');

  cards.forEach((card) => {
    const matchesSearch =
      !query ||
      card.dataset.title.includes(query) ||
      card.dataset.category.includes(query);

    const matchesCategory =
      activeCategory === 'all' || card.dataset.categoryName === activeCategory;

    card.classList.toggle('is-hidden', !(matchesSearch && matchesCategory));
  });
  updateCounter();
}

function addCategoryTab(category) {
  if (categories.has(category)) return;
  categories.add(category);

  const tab = document.createElement('button');
  tab.type = 'button';
  tab.className = 'tab';
  tab.textContent = category;
  tab.dataset.category = category;

  tab.addEventListener('click', () => {
    activeCategory = category;
    document.querySelectorAll('.tab').forEach((item) => item.classList.remove('active'));
    tab.classList.add('active');
    applyFilter();
  });

  categoryTabs.appendChild(tab);
}

function createAllTab() {
  const allTab = document.createElement('button');
  allTab.type = 'button';
  allTab.className = 'tab active';
  allTab.textContent = 'Все';
  allTab.dataset.category = 'all';

  allTab.addEventListener('click', () => {
    activeCategory = 'all';
    document.querySelectorAll('.tab').forEach((item) => item.classList.remove('active'));
    allTab.classList.add('active');
    applyFilter();
  });

  categoryTabs.appendChild(allTab);
}

function openModal(title, category, imageUrl) {
  modalImage.setAttribute('src', imageUrl);
  modalImage.setAttribute('alt', title);
  modalTitle.textContent = title;
  modalCategory.textContent = `Категория: ${category}`;
  modal.classList.remove('hidden');
}

function closeModal() {
  modal.classList.add('hidden');
  modalImage.removeAttribute('src');
  modalTitle.textContent = '';
  modalCategory.textContent = '';
}

// --- НОВОЕ: Вынесли создание карточки в отдельную функцию ---
function createCard(title, category, imageUrl) {
  const card = document.createElement('div');
  card.classList.add('card');
  card.dataset.title = title.toLowerCase();
  card.dataset.category = category.toLowerCase();
  card.dataset.categoryName = category;

  const img = document.createElement('img');
  img.setAttribute('src', imageUrl);
  img.setAttribute('alt', title);
  img.setAttribute('loading', 'lazy'); // Добавили lazy loading для оптимизации

  const cardTitle = document.createElement('h3');
  cardTitle.textContent = title;

  const cardCategory = document.createElement('p');
  cardCategory.className = 'card-category';
  cardCategory.textContent = category;

  const actions = document.createElement('div');
  actions.className = 'card-actions';

  const favoriteBtn = document.createElement('button');
  favoriteBtn.type = 'button';
  favoriteBtn.className = 'favorite-btn';
  favoriteBtn.textContent = '☆ В избранное';

  const deleteBtn = document.createElement('button');
  deleteBtn.type = 'button';
  deleteBtn.className = 'delete-btn';
  deleteBtn.textContent = 'Удалить';

  favoriteBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    if (card.classList.contains('favorite')) {
      card.classList.remove('favorite');
      favoriteBtn.textContent = '☆ В избранное';
    } else {
      card.classList.add('favorite');
      favoriteBtn.textContent = '★ В избранном';
    }
  });

  deleteBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    card.remove();
    applyFilter();
  });

  card.addEventListener('click', () => openModal(title, category, imageUrl));
  
  card.addEventListener('mouseover', () => card.classList.add('hovered'));
  card.addEventListener('mouseout', () => card.classList.remove('hovered'));

  actions.append(favoriteBtn, deleteBtn);
  card.append(img, cardTitle, cardCategory, actions);
  gallery.appendChild(card);

  addCategoryTab(category);
}

// Обработчик кнопки "Добавить"
addBtn.addEventListener('click', () => {
  const title = titleInput.value.trim();
  const category = categoryInput.value.trim() || 'Без категории';
  const imageUrl = imageInput.value.trim();

  if (!title || !imageUrl) {
    showBanner('Заполните название и URL изображения.');
    return;
  }

  createCard(title, category, imageUrl);

  titleInput.value = '';
  categoryInput.value = '';
  imageInput.value = '';

  applyFilter();
});

searchInput.addEventListener('input', applyFilter);

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-theme');
});

modalClose.addEventListener('click', closeModal);

modal.addEventListener('click', (event) => {
  if (event.target === modal) closeModal();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeModal();
});

// --- ИНИЦИАЛИЗАЦИЯ ПРИ ЗАГРУЗКЕ СТРАНИЦЫ ---
createAllTab();

// Загружаем 3 стартовых артефакта
initialArtifacts.forEach(artifact => {
  createCard(artifact.title, artifact.category, artifact.image);
});

// Обновляем счетчик после загрузки
applyFilter();