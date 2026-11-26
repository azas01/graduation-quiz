export const CIPHER_SHIFT = 9
export const CIPHER_MESSAGE = 'BNN HXD JC CQN LNANVXWH!'
export const CIPHER_ANSWER = 'SEE YOU AT THE CEREMONY!'

export function normalizeAnswer(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
}

export function decryptCaesar(value, shift = CIPHER_SHIFT) {
  return value.replace(/[A-Z]/g, (letter) => {
    const code = letter.charCodeAt(0) - 65
    return String.fromCharCode(((code - shift + 26) % 26) + 65)
  })
}
