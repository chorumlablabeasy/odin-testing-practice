import { capitalize, reverseString, calculator, caesarCipher, analyzeArray } from "./script";

test('Kelimenin ilk harfini büyük harfe çevirmeli', () => {
  const input = "ankara"
  const expected = "Ankara"

  const result = capitalize(input)

  expect(result).toBe(expected)
})

test('Kelimeyi terse çevirmeli', () => {
  const input = "ankara"
  const expected = "arakna"

  const result = reverseString(input)

  expect(result).toBe(expected)
})

describe('Hesap makinesi', () => {
  test('İki sayıyı doğru şekilde toplamalı', () => {
    expect(calculator.add(1, 2)).toBe(3)
  })

  test('İki sayıyı doğru şekilde çıkarmalı', () => {
    expect(calculator.subtract(4, 2)).toBe(2)
  })

  test('İki sayıyı doğru şekilde çarpmalı', () => {
    expect(calculator.multiply(2, 4)).toBe(8)
  })

  test('İki sayıyı doğru bir şekilde bölmeli', () => {
    expect(calculator.divide(10, 2)).toBe(5)
  })
})

test('Verilen string ifadeyi sezar şifresine dönüştürmeli', () => {
  const input = "Hello, World!"
  const expected = "Khoor, Zruog!"

  const result = caesarCipher(input, 3)

  expect(result).toBe(expected)
})

test('Verilen sayılan oluşan diziyi analiz edip ona ait özellikleri dönmeli', () => {
  const input = [1, 8, 3, 4, 2, 6]
  
  const object = {
    average: 4,
    min: 1,
    max: 8,
    length: 6
  }

  const result = analyzeArray(input)

  expect(result).toStrictEqual(object)
})