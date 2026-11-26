import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import WelcomeScreen from './components/WelcomeScreen'
import QuizScreen from './components/QuizScreen'
import ResultScreen from './components/ResultScreen'
import CipherScreen from './components/CipherScreen'
import InvitationScreen from './components/InvitationScreen'
import { questions } from './data/questions'
import { invitation } from './data/invitation'
import { clearProgress, initialProgress, loadProgress, saveProgress } from './utils/progress'
import './styles.css'

export default function App() {
  const [progress, setProgress] = useState(loadProgress)

  useEffect(() => saveProgress(progress), [progress])

  const hasProgress = progress.screen !== 'welcome'
  const score = useMemo(() => questions.reduce((sum, question) => sum + (progress.answers[question.id] === question.answer ? 1 : 0), 0), [progress.answers])

  function updateProgress(patch) {
    setProgress((current) => ({ ...current, ...patch }))
  }

  function start() {
    if (progress.screen === 'welcome') updateProgress({ screen: 'quiz' })
  }

  function answerQuestion(questionId, answerIndex) {
    setProgress((current) => ({ ...current, answers: { ...current.answers, [questionId]: answerIndex } }))
  }

  function nextQuestion() {
    if (progress.questionIndex < questions.length - 1) {
      updateProgress({ questionIndex: progress.questionIndex + 1 })
    } else {
      updateProgress({ screen: 'result' })
    }
  }

  function solveCipher() {
    updateProgress({ cipherSolved: true, screen: 'invitation' })
  }

  function reset() {
    clearProgress()
    setProgress(initialProgress)
  }

  const screenTitle = {
    welcome: 'The Graduation Challenge',
    quiz: 'Personal Quiz',
    result: 'Quiz Result',
    cipher: 'Caesar Cipher',
    invitation: 'You Are Invited',
  }[progress.screen]

  return (
    <main className="app-shell">
      <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
      <header className="site-header">
        <a className="brand-mark" href="#top" onClick={(event) => event.preventDefault()}><span className="brand-icon">✦</span> D.M.Q. <span className="brand-sub">GRADUATION 2026</span></a>
        <div className="header-actions">
          {progress.screen !== 'welcome' && progress.screen !== 'invitation' && <button className="icon-button" aria-label="Reset progress" title="Bắt đầu lại" onClick={reset}><RotateCcw size={16}/></button>}
        </div>
      </header>
      <div className="main-content" id="top">
        <AnimatePresence mode="wait">
          {progress.screen === 'welcome' && <WelcomeScreen key="welcome" playerName={progress.playerName} onNameChange={(playerName) => updateProgress({ playerName })} onStart={start} hasProgress={hasProgress}/>}
          {progress.screen === 'quiz' && <QuizScreen key={`quiz-${progress.questionIndex}`} questions={questions} questionIndex={progress.questionIndex} answers={progress.answers} onAnswer={answerQuestion} onNext={nextQuestion}/>}
          {progress.screen === 'result' && <ResultScreen key="result" score={score} total={questions.length} onContinue={() => updateProgress({ screen: 'cipher' })}/>}
          {progress.screen === 'cipher' && <CipherScreen key="cipher" attempts={progress.cipherAttempts} onAttempt={() => updateProgress({ cipherAttempts: progress.cipherAttempts + 1 })} onSolved={solveCipher}/>}
          {progress.screen === 'invitation' && progress.cipherSolved && <InvitationScreen key="invitation" invitation={invitation} playerName={progress.playerName} onReset={reset}/>}
        </AnimatePresence>
      </div>
      <footer className="site-footer"><span>{screenTitle}</span><span>MADE WITH LOVE FOR A SPECIAL DAY</span></footer>
    </main>
  )
}
