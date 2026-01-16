import { Validator } from '../src/Validator.js';

describe('Validator', () => {
  const validator = new Validator();

  test('допустимые имена', () => {
    expect(validator.validateUsername('John')).toBe(true);
    expect(validator.validateUsername('Alice_123')).toBe(true);
    expect(validator.validateUsername('user-01')).toBe(true);
  });

  test('имя начинается или заканчивается недопустимым символом', () => {
    expect(validator.validateUsername('1John')).toBe(false);
    expect(validator.validateUsername('John_')).toBe(false);
    expect(validator.validateUsername('-Alice')).toBe(false);
    expect(validator.validateUsername('Bob-')).toBe(false);
  });

  test('имя содержит более 3 цифр подряд', () => {
    expect(validator.validateUsername('User1234')).toBe(false);
    expect(validator.validateUsername('A1B2C3456')).toBe(false);
  });

  test('имя с недопустимыми символами', () => {
    expect(validator.validateUsername('Анна')).toBe(false);
    expect(validator.validateUsername('user!@#')).toBe(false);
    expect(validator.validateUsername('John Doe')).toBe(false);
  });
});

