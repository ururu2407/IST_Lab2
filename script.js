// Наші абетки (використовуються для визначення індексів літер)
const ukrAlt = "абвгґдеєжзиіїйклмнопрстуфхцчшщьюя";
const engAlt = "abcdefghijklmnopqrstuvwxyz";

// --- ФУНКЦІЯ ШИФРУ ЦЕЗАРЯ ---
function processCaesar(isEncrypt) {
  const text = document.getElementById("inputText").value;
  let shift = parseInt(document.getElementById("caesarKey").value);
  if (!isEncrypt) shift = -shift; // Для розшифрування робимо зсув назад

  let result = "";
  for (let char of text) {
    let isUpper = char === char.toUpperCase();
    let lowChar = char.toLowerCase();

    // Визначаємо, до якого алфавіту належить символ
    let alphabet = ukrAlt.includes(lowChar)
      ? ukrAlt
      : engAlt.includes(lowChar)
        ? engAlt
        : null;

    if (alphabet) {
      // Математична формула: (старий_індекс + зсув) MOD довжина_алфавіту
      let newIdx = (alphabet.indexOf(lowChar) + shift) % alphabet.length;
      if (newIdx < 0) newIdx += alphabet.length; // Обробка від'ємних значень
      let resChar = alphabet[newIdx];
      result += isUpper ? resChar.toUpperCase() : resChar;
    } else {
      result += char; // Пробіли та знаки залишаємо без змін
    }
  }
  document.getElementById("caesarResult").innerText = result;
}

// --- ФУНКЦІЯ ШИФРУ ВІЖЕНЕРА ---
function processVigenere(isEncrypt) {
  const text = document.getElementById("inputText").value;
  const key = document.getElementById("vigenereKey").value.toLowerCase();
  if (!key) return alert("Введіть слово-ключ!");

  let result = "";
  let keyIndex = 0; // Окремий індекс для прокрутки ключа

  for (let char of text) {
    let isUpper = char === char.toUpperCase();
    let lowChar = char.toLowerCase();
    let alphabet = ukrAlt.includes(lowChar)
      ? ukrAlt
      : engAlt.includes(lowChar)
        ? engAlt
        : null;

    if (alphabet) {
      // Беремо літеру ключа по циклу (modulo довжина ключа)
      let kChar = key[keyIndex % key.length];
      let kShift = alphabet.indexOf(kChar);
      if (kShift === -1) kShift = 0; // Якщо літери ключа нема в алфавіті тексту

      let shift = isEncrypt ? kShift : -kShift;
      let newIdx = (alphabet.indexOf(lowChar) + shift) % alphabet.length;
      if (newIdx < 0) newIdx += alphabet.length;

      result += isUpper ? alphabet[newIdx].toUpperCase() : alphabet[newIdx];
      keyIndex++; // Ключ зсувається тільки на буквах
    } else {
      result += char;
    }
  }
  document.getElementById("vigenereResult").innerText = result;
}

// --- ФУНКЦІЯ ГАМУВАННЯ ---
// На відміну від першої версії, ця використовує абетку для уникнення "квадратиків"
function processGamma(isEncrypt) {
  const text = document.getElementById("inputText").value;
  const gamma = document.getElementById("gammaKey").value;
  if (!gamma) return alert("Введіть гаму!");

  let result = "";
  // Використовуємо модуло 65536 (стандарт для UTF-16 символів в JS)
  for (let i = 0; i < text.length; i++) {
    let textCode = text.charCodeAt(i);
    let gammaCode = gamma.charCodeAt(i % gamma.length);

    let finalCode;
    if (isEncrypt) {
      finalCode = (textCode + gammaCode) % 65536;
    } else {
      finalCode = (textCode - gammaCode + 65536) % 65536;
    }
    result += String.fromCharCode(finalCode);
  }
  document.getElementById("gammaResult").innerText = result;
}
