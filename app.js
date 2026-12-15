const productList = document.querySelector("#products");
let message = document.querySelector("#message");

if (!message) {
  message = document.createElement("p");
  message.id = "message";
  message.setAttribute("role", "status");
  productList.before(message);
}

const productImages = {
  P01: "./images/mug_photo.png",
  P02: "./images/pouch_photo.png",
  P03: "./images/note_photo.png",
};

async function loadProducts() {
  message.textContent = "";
  productList.replaceChildren();

  try {
    const response = await fetch("./products.json");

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

    const validProducts = products.filter(
      (product) =>
        product &&
        typeof product === "object" &&
        Number.isInteger(product.price) &&
        product.price >= 0,
    );

    if (validProducts.length === 0) {
      message.textContent = "등록된 상품이 없습니다.";
      return;
    }

    validProducts.forEach((product) => {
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
  } catch (error) {
    message.textContent = "상품 데이터를 불러오지 못했습니다.";
  }
}

loadProducts();
