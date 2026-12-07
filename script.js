// Group 13 CSC 215 - Customer Restaurant Website
const menuItems = [
  {
    id: 1,
    name: "Nigerian Jollof Rice & Chicken",
    category: "Rice",
    price: 4500,
    description: "Party-style jollof rice served with seasoned chicken.",
    image:
      "https://www.mealbake.com/media/recipes/authentic-nigerian-jollof-rice-with-roasted-chicken-699/authentic-nigerian-jollof-rice-with-roasted-chicken.webp",
  },
  {
    id: 2,
    name: "Fried Rice & Chicken",
    category: "Rice",
    price: 5000,
    description: "Colourful Nigerian fried rice with chicken.",
    image:
      "https://glovo.dhmedia.io/image/stores-glovo/stores/9f4f2ef666c59e161788adfb874aba3e1e3c14fb73c9619ee584920dc9d70750?t=W3siYXV0byI6eyJxIjoibG93In19LHsicmVzaXplIjp7Im1vZGUiOiJmaXQiLCJ3aWR0aCI6MTI4MCwiaGVpZ2h0IjoxMjB9fV0%3D",
  },
  {
    id: 3,
    name: "Egusi Soup & Pounded Yam",
    category: "Swallow",
    price: 5500,
    description: "Rich melon-seed soup served with smooth pounded yam.",
    image:
      "https://www.peppera.app/generated/landing/recipe-egusi-pounded-yam.webp",
  },
  {
    id: 4,
    name: "Beef Suya",
    category: "Grills",
    price: 4000,
    description:
      "Spicy Nigerian grilled beef with onions and fresh vegetables.",
    image:
      "https://assets-global.website-files.com/64109b6714f0c7767c05286e/6423d3543d198352a62264d8_home%20suya-p-800.jpg",
  },
  {
    id: 5,
    name: "Moi Moi & Eko",
    category: "Local Meals",
    price: 2500,
    description:
      "Steamed bean pudding served with soft fermented corn pudding.",
    image:
      "https://cdn.shopify.com/s/files/1/0618/7643/7079/files/ChatGPT_Image_Oct_2_2025_09_22_02_AM.png?v=1759393347",
  },
  {
    id: 6,
    name: "Jollof Rice & Plantain",
    category: "Rice",
    price: 4000,
    description: "A Nigerian favourite with sweet fried plantain.",
    image:
      "https://www.mealbake.com/media/recipes/authentic-nigerian-jollof-rice-with-roasted-chicken-699/authentic-nigerian-jollof-rice-with-roasted-chicken.webp",
  },
  {
    id: 7,
    name: "Amala, Ewedu & Gbegiri",
    category: "Swallow",
    price: 5000,
    description: "A classic Yoruba meal served with assorted stew.",
    image:
      "https://static.wixstatic.com/media/722a3b_186ce30dd9dc4963a26be465f98118f2~mv2.png",
  },
  {
    id: 8,
    name: "Peppered Gizzard",
    category: "Grills",
    price: 3000,
    description: "Tender gizzard tossed in spicy pepper sauce.",
    image:
      "https://assets-global.website-files.com/64109b6714f0c7767c05286e/6423d3543d198352a62264d8_home%20suya-p-800.jpg",
  },
  {
    id: 9,
    name: "Fresh Zobo",
    category: "Drinks",
    price: 1000,
    description: "A chilled Nigerian hibiscus drink.",
    image:
      "https://www.myactivekitchen.com/wp-content/uploads/2015/04/zobo-drink-hibscus-drink_image.600x900-4.jpg",
  },
];
let cart = [];
const menuGrid = document.getElementById("menuGrid"),
  cartPanel = document.getElementById("cartPanel"),
  cartBackdrop = document.getElementById("cartBackdrop"),
  cartItems = document.getElementById("cartItems"),
  cartCount = document.getElementById("cartCount"),
  cartSubtotal = document.getElementById("cartSubtotal"),
  toast = document.getElementById("toast");
function formatMoney(n) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(n);
}
function displayMenu(category = "All") {
  const items =
    category === "All"
      ? menuItems
      : menuItems.filter((x) => x.category === category);
  menuGrid.innerHTML = items
    .map(
      (x) =>
        `<article class="menu-card"><img class="food-photo" src="${x.image}" alt="${x.name}" loading="lazy"><div class="menu-card-content"><div class="menu-card-top"><h3>${x.name}</h3><span class="price">${formatMoney(x.price)}</span></div><p>${x.description}</p><button class="add-button" data-add="${x.id}">+ Add to order</button></div></article>`,
    )
    .join("");
}
function showToast(s) {
  toast.textContent = s;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}
function addToCart(id) {
  const x = menuItems.find((p) => p.id === id),
    found = cart.find((p) => p.id === id);
  if (found) found.quantity++;
  else cart.push({ ...x, quantity: 1 });
  updateCart();
  showToast(`${x.name} added to your order.`);
}
function changeQuantity(id, n) {
  const x = cart.find((p) => p.id === id);
  if (!x) return;
  x.quantity += n;
  if (x.quantity <= 0) cart = cart.filter((p) => p.id !== id);
  updateCart();
}
function updateCart() {
  const count = cart.reduce((s, x) => s + x.quantity, 0),
    total = cart.reduce((s, x) => s + x.price * x.quantity, 0);
  cartCount.textContent = count;
  cartSubtotal.textContent = formatMoney(total);
  document.getElementById("checkoutTotal").textContent = formatMoney(total);
  cartItems.innerHTML = cart.length
    ? cart
        .map(
          (x) =>
            `<div class="cart-item"><div><strong>${x.name}</strong><small>${formatMoney(x.price)} each</small><div class="quantity-controls"><button data-change="-1" data-id="${x.id}">−</button><span>${x.quantity}</span><button data-change="1" data-id="${x.id}">+</button></div></div><strong>${formatMoney(x.price * x.quantity)}</strong></div>`,
        )
        .join("")
    : '<p class="empty-cart">Your cart is empty. Add something delicious!</p>';
}
function openCart() {
  cartPanel.classList.add("open");
  cartBackdrop.classList.add("show");
  cartPanel.setAttribute("aria-hidden", "false");
}
function closeCart() {
  cartPanel.classList.remove("open");
  cartBackdrop.classList.remove("show");
  cartPanel.setAttribute("aria-hidden", "true");
}
document.getElementById("categoryTabs").addEventListener("click", (e) => {
  const b = e.target.closest("[data-category]");
  if (!b) return;
  document
    .querySelectorAll(".category-tab")
    .forEach((t) => t.classList.remove("active"));
  b.classList.add("active");
  displayMenu(b.dataset.category);
});
menuGrid.addEventListener("click", (e) => {
  const b = e.target.closest("[data-add]");
  if (b) addToCart(Number(b.dataset.add));
});
cartItems.addEventListener("click", (e) => {
  const b = e.target.closest("[data-change]");
  if (b) changeQuantity(Number(b.dataset.id), Number(b.dataset.change));
});
document.getElementById("openCart").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);
document.getElementById("checkoutButton").addEventListener("click", () => {
  if (!cart.length) return showToast("Please add an item before checkout.");
  closeCart();
  document.getElementById("checkoutDialog").showModal();
});
document
  .getElementById("closeCheckout")
  .addEventListener("click", () =>
    document.getElementById("checkoutDialog").close(),
  );
document.getElementById("checkoutForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!e.currentTarget.reportValidity()) return;
  showToast("Demo order submitted. Thank you!");
  cart = [];
  updateCart();
  e.currentTarget.reset();
  document.getElementById("checkoutDialog").close();
});
document.getElementById("reservationForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!e.currentTarget.reportValidity()) return;
  showToast("Reservation request recorded for this demo.");
  e.currentTarget.reset();
});
document.getElementById("menuToggle").addEventListener("click", () => {
  const n = document.getElementById("navigation"),
    open = n.classList.toggle("open");
  document
    .getElementById("menuToggle")
    .setAttribute("aria-expanded", String(open));
});
document.querySelectorAll(".navigation a").forEach((a) =>
  a.addEventListener("click", () => {
    document.getElementById("navigation").classList.remove("open");
    document
      .getElementById("menuToggle")
      .setAttribute("aria-expanded", "false");
  }),
);
document.getElementById("year").textContent = new Date().getFullYear();
displayMenu();
updateCart();
