export const MIN_QTY = 1;
export const MAX_QTY = 99;
export const FREE_SHIPPING_MIN = 30000;
export const SHIPPING_FEE = 3000;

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

export function toLines(cart, products) {
  return cart.map((item) => {
    const product = products.find(
      (candidate) => candidate.id === item.productId,
    );

    if (!product) {
      throw new Error(`존재하지 않는 상품: ${item.productId}`);
    }

    return {
      productId: item.productId,
      name: product.name,
      price: product.price,
      qty: item.quantity,
    };
  });
}

export function total(lines) {
  return lines.reduce((subtotal, line) => {
    if (!isValidQuantity(line.qty)) {
      throw new RangeError(`허용되지 않는 수량: ${line.qty}`);
    }

    return subtotal + line.price * line.qty;
  }, 0);
}

export function shippingFee(subtotal) {
  if (subtotal === 0) {
    return 0;
  }

  return subtotal >= FREE_SHIPPING_MIN ? 0 : SHIPPING_FEE;
}

export function summarize(cart, products) {
  const lines = toLines(cart, products);
  const subtotal = total(lines);
  const discount = 0;
  const shipping = shippingFee(subtotal);
  const payable = subtotal - discount + shipping;

  return { subtotal, discount, shipping, payable };
}
