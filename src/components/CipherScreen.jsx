import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, LockKeyhole, Lightbulb, CheckCircle2, ExternalLink } from 'lucide-react'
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
      setFeedback('Ting! Ting! Ting! 🥳🎉 Cục dàng đã giải đúng thông điệp, bấm nút bên dưới để nhận quà nha!')
      onSolved()
    } else {
      setFeedback('Gòi xong giải sai rồi, chúc cục dàng may mắn lần sau 😔')
    }
  }

  return (
    <motion.section
      className="screen content-screen cipher-screen"
      initial={{ opacity: 0, x: 18 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -18 }}
    >
      <div className="section-heading">
        <span className="section-number">CHAPTER 02</span>
        <span className="section-label">A LITTLE SECRET</span>
      </div>

      <div className="cipher-lock">
        <LockKeyhole size={23} strokeWidth={1.4} />
      </div>

      <p className="question-overline">THỬ THÁCH CUỐI CÙNG</p>

      <h2 className="question-title cipher-title">
        Can you crack<br />the code?
      </h2>

      <p className="cipher-intro">
        Bước cuối rồi cục dàng hãy giải mã thông điệp dưới đây để biết tui muốn nói gì nhóe 🥰
      </p>

      <div className="cipher-message-card">
        <span className="cipher-caption">ENCRYPTED MESSAGE</span>
        <div className="cipher-text">{CIPHER_MESSAGE}</div>
        <span className="cipher-caption">A LITTLE SECRET FROM QUIN</span>
      </div>

      <div className="hint-card">
        <div className="hint-icon">
          <Lightbulb size={18} />
        </div>
        <div>
          <strong>MỘT CHÚT GỢI Ý</strong>
          <p>
            Đây là Caesar Cipher với Shift là số chủ đạo trong thần số học của tui gọi là số X.
            Mỗi chữ cái đã được dịch về phía trước X vị trí.
            Để giải mã, bạn chỉ cần dịch ngược lại X vị trí.
          </p>
        </div>
      </div>

      <div className="cipher-guide">
        <p>
          Vẫn chưa hiểu cách giải mã? Nè xem link này đi  {' '}
          <a
            href="https://www.geeksforgeeks.org/ethical-hacking/caesar-cipher-in-cryptography/"
            target="_blank"
            rel="noopener noreferrer"
          >
             hướng dẫn Caesar Cipher <ExternalLink size={13} />
          </a>
        </p>

        <p className="cipher-encouragement">
          Xem link kia hoi ko có đi tra google hay dùng tool nha🙂🔪
        </p>
      </div>

      <form className="cipher-form" onSubmit={checkAnswer}>
        <label htmlFor="cipher-answer">YOUR DECODED MESSAGE</label>

        <input
          id="cipher-answer"
          value={answer}
          onChange={(event) => {
            setAnswer(event.target.value)
            setFeedback('')
          }}
          placeholder="Nhập thông điệp bạn giải được..."
          autoComplete="off"
          disabled={solved}
        />

        {!solved ? (
          <button
            className="primary-button full-button"
            type="submit"
            disabled={!answer.trim()}
          >
            KIỂM TRA ĐÁP ÁN <ArrowRight size={17} />
          </button>
        ) : (
          <button
            className="primary-button full-button"
            type="button"
            onClick={onSolved}
          >
            KHÁM PHÁ BẤT NGỜ NÀO <ArrowRight size={17} />
          </button>
        )}
      </form>

      {feedback && (
        <motion.div
          className={`cipher-feedback ${solved ? 'cipher-success' : 'cipher-error'}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {solved && <CheckCircle2 size={18} />}
          <span>{feedback}</span>
        </motion.div>
      )}

      <p className="attempt-count">
        SỐ LẦN THỬ: {attempts} · KHÔNG GIỚI HẠN
      </p>
    </motion.section>
  )
}
