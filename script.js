const prices = {
  "Ouro 18K": 400,
  "Ouro 750": 420,
  "Ouro 24K": 750,
  "Ouro Branco": 750,
  "Ouro 99": 620,
};

const products = [
  {
    name: "Corrente Royal",
    description: "Corrente trabalhada em ouro 18K, acabamento polido e design sofisticado.",
    weight: 10,
    type: "Ouro 18K",
    image: "assets/product-1.svg",
  },
  {
    name: "Aliança Lumi",
    description: "Aliança feminina em ouro branco com brilho intenso e elegância clássica.",
    weight: 5,
    type: "Ouro Branco",
    image: "assets/product-2.svg",
  },
  {
    name: "Corrente Imperial",
    description: "Corrente longa de 20g em ouro 24K, para um visual marcante.",
    weight: 20,
    type: "Ouro 24K",
    image: "assets/product-3.svg",
  },
  {
    name: "Pingente Coração",
    description: "Pingente de coração em ouro 750, ideal para presente e combinações exclusivas.",
    weight: 10,
    type: "Ouro 750",
    image: "assets/product-1.svg",
  },
  {
    name: "Pingente BL",
    description: "Pingente personalizado BL em ouro 750 com acabamento luxuoso.",
    weight: 9,
    type: "Ouro 750",
    image: "assets/product-2.svg",
  },
  {
    name: "Corrente Elite",
    description: "Corrente de 45g em ouro 750, sólido e prestigiado para coleções especiais.",
    weight: 45,
    type: "Ouro 750",
    image: "assets/product-3.svg",
  },
  {
    name: "Aliança Aurora",
    description: "Aliança mista em ouro 18K com acabamento suave e design moderno.",
    weight: 4,
    type: "Ouro 18K",
    image: "assets/product-1.svg",
  },
  {
    name: "Brinco Shine",
    description: "Brinco delicado em ouro 18K com peso leve e acabamento brilhante.",
    weight: 0.5,
    type: "Ouro 18K",
    image: "assets/product-2.svg",
  },
  {
    name: "Dedeira Prestige",
    description: "Dedeira em ouro 99 com superfície texturizada e toque premium.",
    weight: 4,
    type: "Ouro 99",
    image: "assets/product-3.svg",
  },
];

const productGrid = document.getElementById("productGrid");
const categoryButtons = document.querySelectorAll(".filter-btn");
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");
const backToTop = document.getElementById("backToTop");
const header = document.getElementById("header");

function formatPrice(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
  });
}

function calculatePrice(product) {
  const rate = prices[product.type] || 0;
  return product.weight * rate;
}

function createProductCard(product) {
  const price = calculatePrice(product);
  const card = document.createElement("article");
  card.className = "product-card reveal";
  card.innerHTML = `
    <img src="${product.image}" alt="Imagem do produto ${product.name}" />
    <div class="product-card-content">
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <div class="product-meta">
        <span>${product.weight}g</span>
        <span>${product.type}</span>
      </div>
      <p class="product-price">${formatPrice(price)}</p>
    </div>
  `;
  return card;
}

function displayProducts(category = "all") {
  productGrid.innerHTML = "";
  const filtered = products.filter((product) => category === "all" || product.type === category);
  const fragment = document.createDocumentFragment();

  filtered.forEach((product) => {
    fragment.appendChild(createProductCard(product));
  });

  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "section-header";
    empty.innerHTML = "<p>Nenhum produto encontrado para esta categoria.</p>";
    fragment.appendChild(empty);
  }

  productGrid.appendChild(fragment);
  revealVisibleElements();
}

function handleCategoryClick(event) {
  const button = event.currentTarget;
  categoryButtons.forEach((btn) => btn.classList.remove("active"));
  button.classList.add("active");
  displayProducts(button.dataset.category);
}

function toggleMenu() {
  mainNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", mainNav.classList.contains("open"));
}

function updateHeaderScroll() {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
    backToTop.classList.add("visible");
  } else {
    header.classList.remove("scrolled");
    backToTop.classList.remove("visible");
  }
}

function revealVisibleElements() {
  const revealElements = document.querySelectorAll(".reveal");
  revealElements.forEach((element) => {
    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.85) {
      element.classList.add("visible");
    }
  });
}

function initScrollReveal() {
  revealVisibleElements();
  window.addEventListener("scroll", revealVisibleElements, { passive: true });
}

function initEvents() {
  categoryButtons.forEach((button) => button.addEventListener("click", handleCategoryClick));
  navToggle.addEventListener("click", toggleMenu);
  window.addEventListener("scroll", updateHeaderScroll, { passive: true });
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  mainNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => mainNav.classList.remove("open")));
}

function init() {
  displayProducts();
  initEvents();
  initScrollReveal();
  updateHeaderScroll();
}

init();
