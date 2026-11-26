const STORAGE_KEY = 'graduation-challenge-progress-v2'

export const initialProgress = {
  screen: 'welcome',
  playerName: '',
  questionIndex: 0,
  answers: {},
  cipherSolved: false,
  cipherAttempts: 0,
}

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return initialProgress
    const saved = JSON.parse(raw)
    return { ...initialProgress, ...saved }
  } catch {
    return initialProgress
  }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  } catch {
    // The experience still works if browser storage is unavailable.
  }
}

export function clearProgress() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Ignore storage errors and reset in memory.
  }
}
