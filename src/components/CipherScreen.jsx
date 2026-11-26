import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, LockKeyhole, Lightbulb, CheckCircle2 } from 'lucide-react'
import { CIPHER_ANSWER, CIPHER_MESSAGE, CIPHER_SHIFT, normalizeAnswer } from '../utils/caesarCipher'

export default function CipherScreen({ attempts, onAttempt, onSolved }) {
  const [answer, setAnswer] = useState('')
  const [feedback, setFeedback] = useState('')
  const [solved, setSolved] = useState(false)

  function checkAnswer(event) {
    event.preventDefault()
    if (!answer.trim() || solved) return
    onAttempt()
    if (normalizeAnswer(answer) === normalizeAnswer(CIPHER_ANSWER)) {
      setSolved(true)
      setFeedback('Mã đã được giải thành công!')
      onSolved()
    } else {
      setFeedback('Chưa chính xác. Hãy thử dịch từng chữ cái lùi lại 9 vị trí nhé.')
    }
  }

  return (
    <motion.section className="screen content-screen cipher-screen" initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }}>
      <div className="section-heading"><span className="section-number">CHAPTER 02</span><span className="section-label">A SECRET MESSAGE AWAITS</span></div>
      <div className="cipher-lock"><LockKeyhole size={23} strokeWidth={1.4}/></div>
      <p className="question-overline">THE CAESAR CIPHER</p>
      <h2 className="question-title cipher-title">Can you crack<br/>the code?</h2>
      <p className="cipher-intro">Một thông điệp đang được mã hóa. Hãy dùng gợi ý bên dưới để khám phá nội dung bí mật.</p>
      <div className="cipher-message-card">
        <span className="cipher-caption">ENCRYPTED MESSAGE</span>
        <div className="cipher-text">{CIPHER_MESSAGE}</div>
        <span className="cipher-caption">A MESSAGE JUST FOR YOU</span>
      </div>
      <div className="hint-card"><div className="hint-icon"><Lightbulb size={18}/></div><div><strong>YOUR HINT</strong><p>Shift = {CIPHER_SHIFT}. Mỗi chữ cái đã được dịch về phía trước {CIPHER_SHIFT} vị trí. Hãy dịch ngược lại {CIPHER_SHIFT} vị trí để tìm thông điệp gốc.</p></div></div>
      <form className="cipher-form" onSubmit={checkAnswer}>
        <label htmlFor="cipher-answer">YOUR DECODED MESSAGE</label>
        <input id="cipher-answer" value={answer} onChange={(event) => { setAnswer(event.target.value); setFeedback('') }} placeholder="Nhập thông điệp đã giải mã..." autoComplete="off" disabled={solved}/>
        {!solved ? <button className="primary-button full-button" type="submit" disabled={!answer.trim()}>CHECK ANSWER <ArrowRight size={17}/></button> : <button className="primary-button full-button" type="button" onClick={onSolved}>REVEAL MY INVITATION <ArrowRight size={17}/></button>}
      </form>
      {feedback && <motion.div className={`cipher-feedback ${solved ? 'cipher-success' : 'cipher-error'}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>{solved && <CheckCircle2 size={18}/>}<span>{feedback}</span></motion.div>}
      <p className="attempt-count">SỐ LẦN THỬ: {attempts} · KHÔNG GIỚI HẠN</p>
    </motion.section>
  )
}
