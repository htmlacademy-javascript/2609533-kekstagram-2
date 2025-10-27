
// 1. Проверка длины строки
function isStringLengthValid(str, maxLength) {
  return str.length <= maxLength;
}

// 2. Проверка палиндрома
function isPalindrome(str) {
  const cleanStr = str.toLowerCase().replaceAll(' ', '');
  const reversedStr = cleanStr.split('').reverse().join('');
  return cleanStr === reversedStr;
}

// 3. Извлечение чисел из строки или числа
function extractDigits(input) {
  const str = String(input);
  const digits = str.match(/\d/g);
  return digits ? parseInt(digits.join(''), 10) : NaN;
}

// Функция для вывода результата на страницу
function printResult(title, value) {
  const p = document.createElement('p');
  p.innerHTML = `<strong>${title}</strong>: ${value}`;
  document.body.appendChild(p);
}

// Тесты для isStringLengthValid
printResult('isStringLengthValid("проверяемая строка", 20)', isStringLengthValid('проверяемая строка', 20));
printResult('isStringLengthValid("проверяемая строка", 18)', isStringLengthValid('проверяемая строка', 18));
printResult('isStringLengthValid("проверяемая строка", 10)', isStringLengthValid('проверяемая строка', 10));

// Тесты для isPalindrome
printResult('isPalindrome("топот")', isPalindrome('топот'));
printResult('isPalindrome("ДовОд")', isPalindrome('ДовОд'));
printResult('isPalindrome("Кекс")', isPalindrome('Кекс'));
printResult('isPalindrome("Лёша на полке клопа нашёл ")', isPalindrome('Лёша на полке клопа нашёл '));

// Тесты для extractDigits
printResult('extractDigits("2023 год")', extractDigits('2023 год'));
printResult('extractDigits("ECMAScript 2022")', extractDigits('ECMAScript 2022'));
printResult('extractDigits("1 кефир, 0.5 батона")', extractDigits('1 кефир, 0.5 батона'));
printResult('extractDigits("агент 007")', extractDigits('агент 007'));
printResult('extractDigits("а я томат")', extractDigits('а я томат'));
printResult('extractDigits(2023)', extractDigits(2023));
printResult('extractDigits(-1)', extractDigits(-1));
printResult('extractDigits(1.5)', extractDigits(1.5));
