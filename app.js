const productList = document.querySelector("#product-list");
const cartCount = document.querySelector("#cart-count");

const productImages = {
  P01: "./images/mug_photo.png",
  P02: "./images/pouch_photo.png",
  P03: "./images/note_photo.png",
};

let cartItems = 0;

async function loadProducts() {
  const response = await fetch("./products.json");

  if (!response.ok) {
    throw new Error("상품 정보를 불러올 수 없습니다.");
  }

  const products = await response.json();

  productList.innerHTML = products
    .map(
      (product) => `
        <article class="product-card">
          <img class="product-image" src="${productImages[product.id]}" alt="${product.name}">
          <div class="product-info">
            <h2 class="product-name">${product.name}</h2>
            <p class="product-price">${product.price.toLocaleString("ko-KR")}원</p>
            <button class="add-cart-button" type="button" data-product="${product.name}">
              장바구니 담기
            </button>
          </div>
        </article>
      `,
    )
    .join("");
}

productList.addEventListener("click", (event) => {
  const button = event.target.closest(".add-cart-button");

  if (!button) {
    return;
  }

  cartItems += 1;
  cartCount.textContent = cartItems;
  button.textContent = "담았습니다";

  window.setTimeout(() => {
    button.textContent = "장바구니 담기";
  }, 900);
});

loadProducts();
