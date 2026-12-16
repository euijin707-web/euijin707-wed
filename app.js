import { filterProducts } from "./search.js";
import { addItem, removeItem, setQuantity, summarize } from "./cart.js";
import { loadCart, saveCart } from "./storage.js";

const productList = document.querySelector("#products");
const productCount = document.querySelector("#count");
let message = document.querySelector("#message");
const searchInput = document.querySelector("#search");
const resetButton = document.querySelector("#reset");
const cartList = document.querySelector("#cart");
const summary = document.querySelector("#summary");
const cartCount = document.querySelector("#cart-count");

const originalProducts = [];
const state = { cart: [] };

if (!message) {
  message = document.createElement("p");
  message.id = "message";
  message.setAttribute("role", "status");
  productList.before(message);
}

const productImages = {
  P01: new URL("./images/mug_photo.png", document.baseURI).href,
  P02: new URL("./images/pouch_photo.png", document.baseURI).href,
  P03: new URL("./images/note_photo.png", document.baseURI).href,
};

function renderProducts(products) {
  productCount.textContent = `상품 ${products.length}개`;
  productList.replaceChildren();

  products.forEach((product) => {
    const item = document.createElement("li");
    const card = document.createElement("article");
    card.className = "product-card";

    const image = document.createElement("img");
    image.className = "product-image";
    image.alt = typeof product.name === "string" ? product.name : "";
    if (productImages[product.id]) {
      image.src = productImages[product.id];
    }

    const info = document.createElement("div");
    info.className = "product-info";

    const name = document.createElement("h2");
    name.className = "product-name";
    name.textContent =
      typeof product.name === "string" ? product.name : "";

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = `${product.price.toLocaleString("ko-KR")}원`;

    const button = document.createElement("button");
    button.className = "add-cart-button";
    button.type = "button";
    button.dataset.productId = product.id;
    button.textContent =
      `${typeof product.name === "string" ? product.name : ""} 담기`;

    info.append(name, price, button);
    card.append(image, info);
    item.append(card);
    productList.append(item);
  });
}

function renderCart() {
  cartList.replaceChildren();

  if (state.cart.length === 0) {
    summary.textContent = "장바구니가 비어 있습니다.";
    cartCount.textContent = "0";
    return;
  }

  state.cart.forEach((item) => {
    const product = originalProducts.find(
      (candidate) => candidate.id === item.productId,
    );
    if (!product) {
      return;
    }

    const row = document.createElement("li");

    const name = document.createElement("p");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.textContent = `${product.price.toLocaleString("ko-KR")}원`;

    const label = document.createElement("label");
    label.htmlFor = `quantity-${product.id}`;
    label.textContent = `${product.name} 수량`;

    const quantity = document.createElement("input");
    quantity.id = `quantity-${product.id}`;
    quantity.type = "number";
    quantity.min = "1";
    quantity.max = "99";
    quantity.step = "1";
    quantity.value = String(item.quantity);
    quantity.dataset.productId = product.id;

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.dataset.productId = product.id;
    removeButton.textContent = `${product.name} 삭제`;

    row.append(name, price, label, quantity, removeButton);
    cartList.append(row);
  });

  const itemCount = state.cart.reduce(
    (total, item) => total + item.quantity,
    0,
  );
  cartCount.textContent = String(itemCount);
  const result = summarize(state.cart, originalProducts);
  summary.textContent =
    `소계 ${result.subtotal.toLocaleString("ko-KR")}원 · ` +
    `배송비 ${result.shipping.toLocaleString("ko-KR")}원 · ` +
    `합계 ${result.payable.toLocaleString("ko-KR")}원`;
}

function update(change) {
  try {
    const nextCart = change();
    state.cart = nextCart;
    saveCart(localStorage, state.cart);
    message.textContent = "";
  } catch (error) {
    const valueMatch = /^허용되지 않는 수량: (.*)$/.exec(error.message);
    const value = valueMatch ? valueMatch[1] : "";
    message.textContent = valueMatch
      ? `허용되지 않는 수량: ${value} (1~99 사이의 정수만 입력할 수 있습니다)`
      : error.message;
  }

  renderCart();
}

async function loadProducts() {
  message.textContent = "";
  productList.replaceChildren();

  try {
    const response = await fetch(
      new URL("./products.json", document.baseURI).href,
    );

    if (!response.ok) {
      message.textContent =
        `상품 데이터를 불러오지 못했습니다. (HTTP ${response.status})`;
      return;
    }

    const products = await response.json();

    if (!Array.isArray(products)) {
      message.textContent = "상품 데이터 형식이 올바르지 않습니다.";
      return;
    }

    originalProducts.push(
      ...products.filter(
        (product) =>
          product &&
          typeof product === "object" &&
          Number.isInteger(product.price) &&
          product.price >= 0,
      ),
    );

    const restoredCart = loadCart(localStorage, originalProducts);
    state.cart = restoredCart.cart;
    renderCart();
    if (restoredCart.warning) {
      message.textContent = restoredCart.warning;
    }

    if (originalProducts.length === 0) {
      if (!restoredCart.warning) {
        message.textContent = "등록된 상품이 없습니다.";
      }
      return;
    }

    renderProducts(originalProducts);
  } catch (error) {
    message.textContent = "상품 데이터를 불러오지 못했습니다.";
  }
}

searchInput.addEventListener("input", () => {
  const filteredProducts = filterProducts(originalProducts, searchInput.value);

  renderProducts(filteredProducts);

  if (filteredProducts.length === 0) {
    message.textContent =
      "검색 결과가 없습니다. 검색 초기화를 눌러 전체 상품을 보세요.";
  } else {
    message.textContent = "";
  }
});

resetButton.addEventListener("click", () => {
  searchInput.value = "";
  message.textContent = "";
  renderProducts(originalProducts);
});

productList.addEventListener("click", (event) => {
  const button = event.target.closest(".add-cart-button");
  if (!button) {
    return;
  }

  update(() => addItem(state.cart, button.dataset.productId, 1));
});

cartList.addEventListener("change", (event) => {
  const input = event.target.closest('input[type="number"]');
  if (!input) {
    return;
  }

  update(() =>
    setQuantity(state.cart, input.dataset.productId, Number(input.value)),
  );
});

cartList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-product-id]");
  if (!button) {
    return;
  }

  update(() => removeItem(state.cart, button.dataset.productId));
});

renderCart();
loadProducts();
