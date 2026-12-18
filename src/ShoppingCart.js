class ShoppingCart {
  constructor() {
    this.items = [];
  }

  addItem(item) {
    this.items.push(item);
  }

  removeItem(itemId) {
    this.items = this.items.filter((item) => item.id !== itemId);
  }

  calculateSubtotal() {
    return this.items.reduce(
      (subtotal, item) => subtotal + item.price * item.quantity,
      0
    );
  }

  calculateTotal(discountRate, taxRate) {
    const subtotal = this.calculateSubtotal();
    const discountedSubtotal = subtotal * (1 - discountRate);

    return discountedSubtotal * (1 + taxRate);
  }

  getItemCount() {
    return this.items.reduce((itemCount, item) => itemCount + item.quantity, 0);
  }

  clear() {
    this.items = [];
  }
}

module.exports = ShoppingCart;
