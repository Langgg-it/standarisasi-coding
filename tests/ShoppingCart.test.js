const ShoppingCart = require('../src/ShoppingCart');

describe('ShoppingCart', () => {
  test('should add an item when addItem is called', () => {
    // Arrange
    const cart = new ShoppingCart();
    const item = { id: 1, name: 'Keyboard', price: 500000, quantity: 1 };

    // Act
    cart.addItem(item);

    // Assert
    expect(cart.items).toEqual([item]);
  });

  test('should add multiple items when addItem is called repeatedly', () => {
    // Arrange
    const cart = new ShoppingCart();
    const keyboard = {
      id: 1,
      name: 'Keyboard',
      price: 500000,
      quantity: 1,
    };
    const mouse = { id: 2, name: 'Mouse', price: 250000, quantity: 2 };

    // Act
    cart.addItem(keyboard);
    cart.addItem(mouse);

    // Assert
    expect(cart.items).toEqual([keyboard, mouse]);
  });

  test('should remove an existing item when removeItem is called', () => {
    // Arrange
    const cart = new ShoppingCart();
    cart.addItem({ id: 1, name: 'Keyboard', price: 500000, quantity: 1 });
    cart.addItem({ id: 2, name: 'Mouse', price: 250000, quantity: 1 });

    // Act
    cart.removeItem(1);

    // Assert
    expect(cart.items.map((item) => item.id)).toEqual([2]);
  });

  test('should keep items unchanged when removing a nonexistent item', () => {
    // Arrange
    const cart = new ShoppingCart();
    const item = { id: 1, name: 'Keyboard', price: 500000, quantity: 1 };
    cart.addItem(item);

    // Act
    cart.removeItem(999);

    // Assert
    expect(cart.items).toEqual([item]);
  });

  test('should return zero when calculating subtotal for an empty cart', () => {
    // Arrange
    const cart = new ShoppingCart();

    // Act
    const result = cart.calculateSubtotal();

    // Assert
    expect(result).toBe(0);
  });

  test('should calculate subtotal when the cart has one item', () => {
    // Arrange
    const cart = new ShoppingCart();
    cart.addItem({ id: 1, name: 'Keyboard', price: 500000, quantity: 2 });

    // Act
    const result = cart.calculateSubtotal();

    // Assert
    expect(result).toBe(1000000);
  });

  test('should calculate subtotal when the cart has multiple items', () => {
    // Arrange
    const cart = new ShoppingCart();
    cart.addItem({ id: 1, name: 'Keyboard', price: 500000, quantity: 2 });
    cart.addItem({ id: 2, name: 'Mouse', price: 250000, quantity: 3 });

    // Act
    const result = cart.calculateSubtotal();

    // Assert
    expect(result).toBe(1750000);
  });

  test('should calculate total without discount or tax when rates are zero', () => {
    // Arrange
    const cart = new ShoppingCart();
    cart.addItem({ id: 1, name: 'Keyboard', price: 500000, quantity: 2 });

    // Act
    const result = cart.calculateTotal(0, 0);

    // Assert
    expect(result).toBe(1000000);
  });

  test('should calculate total with a discount when discountRate is provided', () => {
    // Arrange
    const cart = new ShoppingCart();
    cart.addItem({ id: 1, name: 'Keyboard', price: 500000, quantity: 2 });

    // Act
    const result = cart.calculateTotal(0.1, 0);

    // Assert
    expect(result).toBe(900000);
  });

  test('should calculate total with tax when taxRate is provided', () => {
    // Arrange
    const cart = new ShoppingCart();
    cart.addItem({ id: 1, name: 'Keyboard', price: 500000, quantity: 2 });

    // Act
    const result = cart.calculateTotal(0, 0.11);

    // Assert
    expect(result).toBeCloseTo(1110000);
  });

  test('should calculate total with discount and tax when both rates are provided', () => {
    // Arrange
    const cart = new ShoppingCart();
    cart.addItem({ id: 1, name: 'Keyboard', price: 500000, quantity: 2 });

    // Act
    const result = cart.calculateTotal(0.1, 0.11);

    // Assert
    expect(result).toBeCloseTo(999000);
  });

  test('should return zero item count when the cart is empty', () => {
    // Arrange
    const cart = new ShoppingCart();

    // Act
    const result = cart.getItemCount();

    // Assert
    expect(result).toBe(0);
  });

  test('should return item quantity when the cart has one item', () => {
    // Arrange
    const cart = new ShoppingCart();
    cart.addItem({ id: 1, name: 'Keyboard', price: 500000, quantity: 2 });

    // Act
    const result = cart.getItemCount();

    // Assert
    expect(result).toBe(2);
  });

  test('should return total quantity when the cart has multiple items', () => {
    // Arrange
    const cart = new ShoppingCart();
    cart.addItem({ id: 1, name: 'Keyboard', price: 500000, quantity: 2 });
    cart.addItem({ id: 2, name: 'Mouse', price: 250000, quantity: 3 });

    // Act
    const result = cart.getItemCount();

    // Assert
    expect(result).toBe(5);
  });

  test('should remove all items when clear is called', () => {
    // Arrange
    const cart = new ShoppingCart();
    cart.addItem({ id: 1, name: 'Keyboard', price: 500000, quantity: 2 });
    cart.addItem({ id: 2, name: 'Mouse', price: 250000, quantity: 3 });

    // Act
    cart.clear();

    // Assert
    expect(cart.items).toEqual([]);
  });
});
