import { useEffect } from 'react'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { CalendarDays, MapPin, ExternalLink, GraduationCap, RotateCcw } from 'lucide-react'

export default function InvitationScreen({ invitation, onReset }) {
  useEffect(() => {
    const duration = 1800
    const end = Date.now() + duration
    const colors = ['#d6aa51', '#f8f5ed', '#ffffff', '#b88b38']
    const frame = () => {
      confetti({ particleCount: 4, angle: 60, spread: 65, origin: { x: 0 }, colors })
      confetti({ particleCount: 4, angle: 120, spread: 65, origin: { x: 1 }, colors })
      if (Date.now() < end) requestAnimationFrame(frame)
    }
    frame()
  }, [])

  return (
    <motion.section className="screen invitation-screen" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
      <div className="reveal-topline"><span>THE SECRET IS REVEALED</span><span>✦</span><span>YOU ARE INVITED</span></div>
      <article className="invitation-card">
        <div className="card-inner-border">
          <div className="invitation-emblem"><GraduationCap size={34} strokeWidth={1.2}/></div>
          <p className="invitation-university">{invitation.university}</p>
          <div className="ornament">✦ ───────── ✦</div>
          <p className="invitation-degree">{invitation.degreeLabel}</p>
          <h1 className="invitation-name">{invitation.graduateName}</h1>
          <p className="invitation-major">{invitation.major}</p>
          <div className="ornament">✦ ───────── ✦</div>
          <p className="invitation-invite-title">{invitation.invitationTitle}</p>
          <p className="invitation-message">{invitation.invitationMessage}</p>
          <div className="invitation-details">
            <div className="detail-row"><CalendarDays size={19}/><div><strong>{invitation.dateLabel}</strong><span>{invitation.timeLabel}</span></div></div>
            <div className="detail-row"><MapPin size={19}/><div><strong>{invitation.venueName}</strong><span>{invitation.venueAddress}</span></div></div>
          </div>
          <p className="invitation-closing">{invitation.closingMessage}</p>
        </div>
      </article>
      {invitation.mapsUrl && <a className="map-button" href={invitation.mapsUrl} target="_blank" rel="noreferrer">MỞ GOOGLE MAPS <ExternalLink size={15}/></a>}
      <button className="reset-button" onClick={onReset}><RotateCcw size={14}/> Chơi lại thử thách</button>
    </motion.section>
  )
}
