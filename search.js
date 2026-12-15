export function normalizeQuery(text) {
  return text.trim().toLowerCase();
}

export function filterProducts(products, text) {
  const query = normalizeQuery(text);

  if (query === "") {
    return products.slice();
  }

  return products.filter((product) => {
    const name =
      typeof product.name === "string" ? product.name : "";
    return name.toLowerCase().includes(query);
  });
}
