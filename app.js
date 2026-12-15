import { filterProducts } from "./search.js";

const productList = document.querySelector("#products");
let message = document.querySelector("#message");
const searchInput = document.querySelector("#search");
const resetButton = document.querySelector("#reset");

const originalProducts = [];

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
    button.textContent =
      `${typeof product.name === "string" ? product.name : ""} 담기`;

    info.append(name, price, button);
    card.append(image, info);
    item.append(card);
    productList.append(item);
  });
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

    if (originalProducts.length === 0) {
      message.textContent = "등록된 상품이 없습니다.";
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

loadProducts();
