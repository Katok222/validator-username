export class Validator {
  validateUsername(username) {
    // 1) разрешены только латинские буквы, цифры, _ и -
    if (!/^[a-zA-Z0-9_-]+$/.test(username)) {
      return false;
    }

    // 2) первый символ не цифра, _ или -
    const firstChar = username[0];
    if (/[\d_-]/.test(firstChar)) {
      return false;
    }

    // 3) последний символ не _ или -
    const lastChar = username[username.length - 1];
    if (/[_-]/.test(lastChar)) {
      return false;
    }

    // 4) не более 3 цифр подряд
    if (/\d{4,}/.test(username)) {
      return false;
    }

    return true;
  }
}
