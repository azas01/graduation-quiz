
import { useEffect } from 'react'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import {
  CalendarDays,
  MapPin,
  ExternalLink,
  GraduationCap,
  RotateCcw,
  Phone,
  ParkingSquare,
} from 'lucide-react'

export default function InvitationScreen({ invitation, playerName, onReset }) {
  useEffect(() => {
    const duration = 1800
    const end = Date.now() + duration
    const colors = ['#d6aa51', '#f8f5ed', '#ffffff', '#b88b38']

    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 65,
        origin: { x: 0 },
        colors,
      })

      confetti({
        particleCount: 4,
        angle: 120,
        spread: 65,
        origin: { x: 1 },
        colors,
      })

      if (Date.now() < end) requestAnimationFrame(frame)
    }

    frame()
  }, [])

  const phoneNumber = invitation.phoneNumber
  // const hasPhone = phoneNumber && !phoneNumber.includes('SỐ ĐIỆN THOẠI')

  return (
    <motion.section
      className="screen invitation-screen"
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
    >
      <div className="reveal-topline">
        <span>THE SECRET IS REVEALED</span>
        <span>✦</span>
        <span>YOU ARE INVITED TO</span>
      </div>

      <article className="invitation-card">
        <div className="card-inner-border">

          <div className="invitation-emblem">
            {invitation.universityLogo ? (
              <img
                src={invitation.universityLogo}
                alt="HCMUT Logo"
                className="university-logo"
              />
            ) : (
              <GraduationCap size={34} strokeWidth={1.2} />
            )}
          </div>

          <p className="invitation-university">
            {invitation.university}
          </p>

          <div className="ornament">✦ ───────── ✦</div>

          <p className="invitation-degree">
            {invitation.degreeLabel}
          </p>

          <h1 className="invitation-name">
            {invitation.graduateName}
          </h1>

          <p className="invitation-major">
            {invitation.major}
          </p>

          <div className="ornament">✦ ───────── ✦</div>

          <p className="invitation-invite-title">
            {invitation.invitationTitle}
          </p>

          <p className="invitation-player-name">
            {playerName.trim()}
          </p>

          <p className="invitation-message">
            {invitation.invitationMessage}
          </p>

          <div className="invitation-details">
            <div className="detail-row">
              <CalendarDays size={19} />
              <div>
                <strong>{invitation.dateLabel}</strong>
                <span>{invitation.timeLabel}</span>
              </div>
            </div>

            <div className="detail-row">
              <MapPin size={19} />
              <div>
                <strong>{invitation.venueName}</strong>
                <span>{invitation.venueAddress}</span>
              </div>
            </div>
          </div>

          {invitation.parkingInfo && (
            <div className="invitation-extra-info">
              <div className="extra-info-icon">
                <ParkingSquare size={19} />
              </div>
              <div className="extra-info-content">
                <strong>
                  {invitation.parkingTitle || 'THÔNG TIN GỬI XE'}
                </strong>
                <p>{invitation.parkingInfo}</p>
              </div>
            </div>
          )}

            <div className="invitation-contact">
              <Phone size={17} />
              <div>
                <span>CẦN HỖ TRỢ? LIÊN HỆ MÌNH NHÉ!</span>{phoneNumber}
              </div>
            </div>

          <p className="invitation-closing">
            {invitation.closingMessage}
          </p>

        </div>
      </article>

      {invitation.mapsUrl && (
        <a
          className="map-button"
          href={invitation.mapsUrl}
          target="_blank"
          rel="noreferrer"
        >
          MỞ GOOGLE MAPS <ExternalLink size={15} />
        </a>
      )}

      <button className="reset-button" onClick={onReset}>
        <RotateCcw size={14} /> Chơi lại thử thách
      </button>
    </motion.section>
  )
}
