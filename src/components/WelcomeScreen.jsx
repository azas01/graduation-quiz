import { motion } from 'framer-motion'
import { ArrowRight, GraduationCap, Sparkles } from 'lucide-react'

export default function WelcomeScreen({ onStart, hasProgress, playerName, onNameChange }) {
  const startChallenge = () => {
    if (playerName.trim()) onStart()
  }

  return (
    <motion.section className="welcome-screen screen" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
      <div className="eyebrow"><span className="eyebrow-line" /> A SPECIAL DAY DESERVES A LITTLE CHALLENGE <span className="eyebrow-line" /></div>
      <div className="hero-emblem"><div className="emblem-ring"><GraduationCap size={42} strokeWidth={1.25} /></div><Sparkles className="sparkle sparkle-one" size={17}/><Sparkles className="sparkle sparkle-two" size={13}/></div>
      <p className="hero-kicker">YOU ARE CORDIALLY INVITED TO PLAY</p>
      <h1 className="hero-title">The Graduation<br/><em>Challenge</em></h1>
      <p className="hero-copy">Một thử thách nhỏ dành tặng các bạn iu của tui.<br/>Để xem bạn hiểu tui tới đâu 🙂🔪</p>
      <div className="hero-divider"><span>✦</span></div>
      <div className="player-name-form">
        <label htmlFor="player-name">TÊN CỦA BẠN</label>
        <input
          id="player-name"
          type="text"
          value={playerName}
          onChange={(event) => onNameChange(event.target.value)}
          placeholder="Đề nghị ghi tên nghiêm túc..."
          autoComplete="name"
          maxLength={60}
        />
      </div>
      <button className="primary-button" onClick={startChallenge} disabled={!playerName.trim()}>{hasProgress ? 'CONTINUE THE JOURNEY' : "LET'S BEGIN"}<ArrowRight size={17}/></button>
      <p className="hero-footnote">A little quiz · A secret message · A special gift</p>
    </motion.section>
  )
}
