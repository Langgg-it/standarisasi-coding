class User {
  constructor(name, email, age) {
    if (typeof name !== 'string' || name.trim().length === 0) {
      throw new Error('Name must not be empty');
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (typeof email !== 'string' || !emailPattern.test(email)) {
      throw new Error('Email format is invalid');
    }

    if (typeof age !== 'number' || age < 0 || age > 150) {
      throw new Error('Age must be between 0 and 150');
    }

    this.name = name;
    this.email = email;
    this.age = age;
  }

  getName() {
    return this.name;
  }

  getEmail() {
    return this.email;
  }

  getAge() {
    return this.age;
  }
}

module.exports = User;
