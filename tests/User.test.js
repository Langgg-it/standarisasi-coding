const User = require('../src/User');

describe('User', () => {
  test('should create a user when valid data is provided', () => {
    // Arrange
    const name = 'Gilang Armadani';
    const email = 'gilang@example.com';
    const age = 25;

    // Act
    const user = new User(name, email, age);

    // Assert
    expect(user).toBeInstanceOf(User);
  });

  test('should throw an error when name is empty', () => {
    // Arrange
    const createUser = () => new User('', 'gilang@example.com', 25);

    // Act
    const action = createUser;

    // Assert
    expect(action).toThrow('Name must not be empty');
  });

  test('should throw an error when name contains only whitespace', () => {
    // Arrange
    const createUser = () => new User('   ', 'gilang@example.com', 25);

    // Act
    const action = createUser;

    // Assert
    expect(action).toThrow('Name must not be empty');
  });

  test('should throw an error when email format is invalid', () => {
    // Arrange
    const createUser = () => new User('Gilang Armadani', 'invalid-email', 25);

    // Act
    const action = createUser;

    // Assert
    expect(action).toThrow('Email format is invalid');
  });

  test('should throw an error when age is negative', () => {
    // Arrange
    const createUser = () =>
      new User('Gilang Armadani', 'gilang@example.com', -1);

    // Act
    const action = createUser;

    // Assert
    expect(action).toThrow('Age must be between 0 and 150');
  });

  test('should throw an error when age exceeds 150', () => {
    // Arrange
    const createUser = () =>
      new User('Gilang Armadani', 'gilang@example.com', 151);

    // Act
    const action = createUser;

    // Assert
    expect(action).toThrow('Age must be between 0 and 150');
  });

  test('should return the name when getName is called', () => {
    // Arrange
    const user = new User('Gilang Armadani', 'gilang@example.com', 25);

    // Act
    const result = user.getName();

    // Assert
    expect(result).toBe('Gilang Armadani');
  });

  test('should return the email when getEmail is called', () => {
    // Arrange
    const user = new User('Gilang Armadani', 'gilang@example.com', 25);

    // Act
    const result = user.getEmail();

    // Assert
    expect(result).toBe('gilang@example.com');
  });

  test('should return the age when getAge is called', () => {
    // Arrange
    const user = new User('Gilang Armadani', 'gilang@example.com', 25);

    // Act
    const result = user.getAge();

    // Assert
    expect(result).toBe(25);
  });
});
