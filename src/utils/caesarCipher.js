export const CIPHER_SHIFT = 9
export const CIPHER_MESSAGE = 'HXD JAN RWERCNM CX VH PAJMDJCRXW'
export const CIPHER_ANSWER = 'YOU ARE INVITED TO MY GRADUATION'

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
