import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, X } from 'lucide-react'

export default function QuizScreen({ questions, questionIndex, answers, onAnswer, onNext }) {
  const question = questions[questionIndex]
  const selected = answers[question.id]
  const [showFeedback, setShowFeedback] = useState(selected !== undefined)
  const isCorrect = selected === question.answer
  const progress = ((questionIndex + 1) / questions.length) * 100

  function choose(index) {
    if (selected !== undefined) return
    onAnswer(question.id, index)
    setShowFeedback(true)
  }

  function next() {
    setShowFeedback(false)
    onNext()
  }

  return (
    <motion.section className="screen content-screen" initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }}>
      <div className="section-heading"><span className="section-number">CHAPTER 01</span><span className="section-label">HOW WELL DO YOU KNOW ME?</span></div>
      <div className="progress-meta"><span>YOUR QUIZ JOURNEY</span><span>{questionIndex + 1} / {questions.length}</span></div>
      <div className="progress-track"><motion.div className="progress-fill" animate={{ width: `${progress}%` }} /></div>
      <AnimatePresence mode="wait">
        <motion.div key={question.id} className="question-area" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
          <p className="question-overline">QUESTION {String(questionIndex + 1).padStart(2, '0')}</p>
          <h2 className="question-title">{question.question}</h2>
          <div className="answer-list">
            {question.options.map((option, index) => {
              const isSelected = selected === index
              const isAnswer = index === question.answer
              let stateClass = ''
              if (selected !== undefined && isAnswer) stateClass = 'answer-correct'
              else if (isSelected && !isCorrect) stateClass = 'answer-wrong'
              return (
                <button key={option} className={`answer-option ${stateClass}`} onClick={() => choose(index)} disabled={selected !== undefined}>
                  <span className="option-letter">{String.fromCharCode(65 + index)}</span><span>{option}</span>
                  {selected !== undefined && isAnswer && <Check size={18} className="answer-icon"/>}
                  {isSelected && !isCorrect && <X size={18} className="answer-icon"/>}
                </button>
              )
            })}
          </div>
          {showFeedback && selected !== undefined && (
            <motion.div className={`feedback-box ${isCorrect ? 'feedback-good' : 'feedback-bad'}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
              <strong>{isCorrect ? 'CHÍNH XÁC!' : 'CHƯA ĐÚNG RỒI!'}</strong>
              <p>{isCorrect ? question.correctNote : question.wrongNote}</p>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
      <div className="screen-actions">
        {selected !== undefined && <button className="primary-button full-button" onClick={next}>{questionIndex === questions.length - 1 ? 'XEM KẾT QUẢ' : 'CÂU TIẾP THEO'}<ArrowRight size={17}/></button>}
      </div>
    </motion.section>
  )
}
