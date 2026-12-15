export const MIN_QTY = 1;
export const MAX_QTY = 99;

export function isValidQuantity(qty) {
  return Number.isInteger(qty) && qty >= MIN_QTY && qty <= MAX_QTY;
}

export function addItem(cart, productId, qty = 1) {
  if (!isValidQuantity(qty)) {
    throw new RangeError(`허용되지 않는 수량: ${qty}`);
  }

  const existingItem = cart.find((item) => item.productId === productId);

  if (existingItem) {
    const newQuantity = existingItem.quantity + qty;
    if (!isValidQuantity(newQuantity)) {
      throw new RangeError(`허용되지 않는 수량: ${newQuantity}`);
    }

    return cart.map((item) =>
      item.productId === productId
        ? { ...item, quantity: newQuantity }
        : { ...item },
    );
  }

  return [...cart.map((item) => ({ ...item })), { productId, quantity: qty }];
}

export function setQuantity(cart, productId, qty) {
  if (!isValidQuantity(qty)) {
    throw new RangeError(`허용되지 않는 수량: ${qty}`);
  }

  return cart.map((item) =>
    item.productId === productId
      ? { ...item, quantity: qty }
      : { ...item },
  );
}

export function removeItem(cart, productId) {
  return cart
    .filter((item) => item.productId !== productId)
    .map((item) => ({ ...item }));
}
