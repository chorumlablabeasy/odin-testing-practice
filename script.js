const capitalize = (word) => {
  if (!word) {
    return ""
  }

  const wordArr = word.split("")
  wordArr[0] = wordArr[0].toUpperCase()

  const finalWord = wordArr.join("")

  return finalWord
}

const reverseString = (word) => {
  if (!word) {
    return ""
  }

  const reverseWord = word.split('').reverse().join('')

  return reverseWord
}

const calculator = {
  add: (a, b) => a + b,

  subtract: (a, b) => a - b,

  multiply: (a, b) => a * b,

  divide: (a, b) => {
    if (b === 0) {
      return "Hata: Sıfıra bölme"
    }

    return a / b
  }
}

// caesarCipher fonksiyonu için yardımcı fonksiyonlar ve değişkenler
const LOWER_CASE_ALPHABET = 'abcdefghijklmnopqrstuvwxyz';
const UPPER_CASE_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

const isLetter = (char) => {
  return LOWER_CASE_ALPHABET.includes(char) || UPPER_CASE_ALPHABET.includes(char)
}

const shiftChar = (char, num) => {
  if (LOWER_CASE_ALPHABET.includes(char)) {
    let index = LOWER_CASE_ALPHABET.indexOf(char)
    let newIndex = index + num

    if (newIndex >= LOWER_CASE_ALPHABET.length) {
      newIndex = newIndex - LOWER_CASE_ALPHABET.length
    }

    char = LOWER_CASE_ALPHABET[newIndex]

    return char
  } else {
    let index = UPPER_CASE_ALPHABET.indexOf(char)
    let newIndex = index + num
    
    if (newIndex >= UPPER_CASE_ALPHABET.length) {
      newIndex = newIndex - UPPER_CASE_ALPHABET.length
    }

    char = UPPER_CASE_ALPHABET[newIndex]

    return char
  }
}
// Ana caesarCipher fonksiyonu
const caesarCipher = (string, num) => {
  if (typeof(string) !== "string" || typeof(num) !== "number" || num < 0) {
    return "Hata: Negatif bir kaydırma faktörü girildi!"
  }

  const finalStringArr = string.split("").map((char) => {
    if (isLetter(char)) {
      return shiftChar(char, num);
    } else {
      return char;
    }
  });

  return finalStringArr.join("")
}

// analyzeArray fonksiyonu için yardımcı fonksiyonlar
const averageCal = (arr) => {
  const total = arr.reduce((accumulator, currentValue) => {
    return accumulator + currentValue
  })

  const average = total / arr.length

  return average
}

// Ana analyzeArray fonksiyonu
const analyzeArray = (arr) => {
  return {
    average: averageCal(arr),
    min: Math.min(...arr),
    max: Math.max(...arr),
    length: arr.length
  }
}

export { capitalize, reverseString, calculator, caesarCipher, analyzeArray }