import { motion } from 'framer-motion'
import { ArrowRight, Award } from 'lucide-react'

export default function ResultScreen({ score, total, onContinue }) {
  const message = score === total ? 'Bạn đúng là người hiểu tôi nhất!' : score >= Math.ceil(total * 0.6) ? 'Bạn cũng hiểu tôi khá nhiều đấy!' : 'Có vẻ chúng ta cần thêm nhiều dịp gặp nhau rồi!'
  return (
    <motion.section className="screen result-screen" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
      <div className="result-seal"><Award size={35} strokeWidth={1.3}/></div>
      <p className="question-overline">CHAPTER 01 · COMPLETED</p>
      <h2 className="result-title">Well done!</h2>
      <div className="score-display"><span>{score}</span><small> / {total}</small></div>
      <p className="result-message">{message}</p>
      <p className="result-copy">Cảm ơn bạn đã dành thời gian tham gia thử thách. Nhưng vẫn còn một bí mật đang chờ được khám phá...</p>
      <button className="primary-button full-button" onClick={onContinue}>UNLOCK THE SECRET MESSAGE <ArrowRight size={17}/></button>
    </motion.section>
  )
}
