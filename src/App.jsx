import { useEffect, useState } from 'react'
import './App.css'
import kzImage from './assets/kz.jpeg'

const weddingDate = new Date('2026-09-26T20:30:00')

const details = [
  {
    title: 'Date',
    value: 'Saturday, 26 September 2026',
    icon: 'calendar_month',
  },
  {
    title: 'Time',
    value: '8:30 PM',
    icon: 'schedule',
  },
  {
    title: 'Venue',
    value: 'Jannat Al Ashek, Al Ain, Baalbek',
    icon: 'location_on',
  },
]

const schedule = [
  { time: '8:30 PM', title: 'Guest Arrival' },
  { time: '9:00 PM', title: 'Ceremony' },
  { time: '9:30 PM', title: 'Celebration & Dancing' },
]

const rsvpWhatsAppNumber = '96171053328' 

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80',
    alt: 'Kazem and Rita smiling together during golden hour',
  },
  {
    src: kzImage,
    alt: 'The couple sharing a romantic moment in elegant attire',
  },
]

const invitationVerse =
  'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً'
const invitationVerseReference = 'سورة الروم (٢١)'
const invitationBrideFamily = 'السيد أبو سعيد حسن وعائلته'
const invitationGroomFamily = 'السيد أبو محمد ناصر الدين وعائلته'
const invitationLine = 'يتشرفون بدعوتكم لحضور حفل زفاف نجليهما'
const invitationNames = 'كاظم و ريتا'

const calendarWeekdays = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
const weddingCalendarYear = 2026
const weddingCalendarMonth = 8 // September (0-indexed)
const weddingCalendarDay = 26

function getMonthMatrix(year, month) {
  const firstWeekday = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const weeks = []
  let week = new Array(firstWeekday).fill(null)

  for (let day = 1; day <= daysInMonth; day += 1) {
    week.push(day)
    if (week.length === 7) {
      weeks.push(week)
      week = []
    }
  }

  if (week.length) {
    weeks.push([...week, ...new Array(7 - week.length).fill(null)])
  }

  return weeks
}

function getTimeLeft() {
  const now = new Date()
  const distance = weddingDate.getTime() - now.getTime()

  if (distance <= 0) {
    return { days: '00', hours: '00', minutes: '00', seconds: '00' }
  }

  return {
    days: String(Math.floor(distance / (1000 * 60 * 60 * 24))).padStart(2, '0'),
    hours: String(Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, '0'),
    minutes: String(Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, '0'),
    seconds: String(Math.floor((distance % (1000 * 60)) / 1000)).padStart(2, '0'),
  }
}

function App() {
  const [isIntroVisible, setIsIntroVisible] = useState(true)
  const [isOpening, setIsOpening] = useState(false)
  const [isRevealing, setIsRevealing] = useState(false)
  const [timeLeft, setTimeLeft] = useState(getTimeLeft)
  const [calendarWeeks] = useState(() => getMonthMatrix(weddingCalendarYear, weddingCalendarMonth))
  const [formMessage, setFormMessage] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    guests: 2,
    attendance: "Count me in!",
    message: '',
  })

  useEffect(() => {
    document.body.style.overflow = isIntroVisible ? 'hidden' : 'auto'
    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [isIntroVisible])

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeLeft(getTimeLeft())
    }, 1000)

    return () => window.clearInterval(interval)
  }, [])

  useEffect(() => {
    const elements = document.querySelectorAll('.fade-section')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          }
        })
      },
      { threshold: 0.18 },
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [isIntroVisible])

  const handleOpenInvitation = () => {
    setIsOpening(true)
    window.setTimeout(() => setIsRevealing(true), 1150)
    window.setTimeout(() => {
      setIsIntroVisible(false)
      setIsOpening(false)
      setIsRevealing(false)
    }, 1400)
  }

  const handleGuestChange = (delta) => {
    setFormData((current) => ({
      ...current,
      guests: Math.min(6, Math.max(1, current.guests + delta)),
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const message = [
      'RSVP — Kazem & Rita\'s Wedding',
      `Name: ${formData.name || 'N/A'}`,
      `Number of Guests: ${formData.guests}`,
      `Attendance: ${formData.attendance}`,
      `Message: ${formData.message || '-'}`,
    ].join('\n')

    const whatsappUrl = `https://wa.me/${rsvpWhatsAppNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')

    setFormMessage(`Thank you, ${formData.name || 'dear guest'} — please tap Send in WhatsApp to complete your RSVP.`)
  }

  return (
    <div className={`app-shell ${isIntroVisible ? 'intro-active' : ''}`}>
      <div className={`heart-transition ${isOpening ? 'is-active' : ''}`} aria-hidden="true">
        <div className="heart-transition-wash" />
        <svg className="heart-transition-heart" viewBox="0 0 32 29" role="presentation">
          <defs>
            <linearGradient id="heartTransitionFill" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f3dfaa" />
              <stop offset="45%" stopColor="#d4af37" />
              <stop offset="100%" stopColor="#8d6c18" />
            </linearGradient>
          </defs>
          <path
            fill="url(#heartTransitionFill)"
            d="M16 28.5c-.5 0-1-.2-1.3-.5C9.2 23.6 1 16.8 1 9.6 1 4.8 4.9 1 9.6 1c2.7 0 5.2 1.3 6.7 3.5C17.8 2.3 20.3 1 23 1c4.7 0 8.6 3.8 8.6 8.6 0 7.2-8.2 14-13.7 18.4-.4.3-.9.5-1.4.5z"
          />
        </svg>
      </div>

      {isIntroVisible ? (
        <section
          className={`intro-screen ${isOpening ? 'is-hiding' : ''}`}
          aria-label="Luxury wedding invitation intro"
        >
          <div className="ambient-hearts" aria-hidden="true">
            <span>♥</span>
            <span>♥</span>
            <span>♥</span>
            <span>♥</span>
            <span>♥</span>
          </div>

          <p className="eyebrow">Together with their families</p>

          <button
            type="button"
            className={`envelope ${isOpening ? 'is-opening' : ''}`}
            onClick={handleOpenInvitation}
            aria-label="Open invitation"
          >
            <div className="envelope-flap">
              <svg className="flap-sprig" viewBox="0 0 200 60" role="presentation">
                <path d="M100 6c-14 10-26 14-40 12-10-1-18-6-24-12 8 14 20 22 34 26-18 2-32 10-44 20 20 4 38 2 54-6-6 12-8 24-6 36 10-10 18-22 22-34 4 12 12 24 22 34 2-12 0-24-6-36 16 8 34 10 54 6-12-10-26-18-44-20 14-4 26-12 34-26-6 6-14 11-24 12-14 2-26-2-40-12z" />
              </svg>
            </div>
            <div className="envelope-body">
              <p className="envelope-names">Kazem &amp; Rita</p>
              <p className="envelope-line">Saturday, 26 September 2026</p>
              <p className="envelope-line">Jannat Al Ashek, Al Ain, Baalbek</p>
            </div>
            <div className="wax-seal">
              <span>K&amp;R</span>
            </div>
            <div className="confetti" aria-hidden="true">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>
            <span className="open-label">Tap to open</span>
          </button>
        </section>
      ) : null}

      <div
        className={`page-shell ${isRevealing || !isIntroVisible ? 'page-visible' : 'page-hidden'}`}
        inert={isIntroVisible && !isRevealing ? '' : undefined}
      >
        <main>
          <section className="invitation-section fade-section" id="invitation">
            <div className="invitation-card">
              <div className="invitation-floral" aria-hidden="true">
                <svg viewBox="0 0 320 90" role="presentation">
                  <path d="M10 84C40 40 90 16 160 16s120 24 150 68" />
                  <path d="M30 78c22-30 58-46 130-46s108 16 130 46" />
                  <circle cx="60" cy="34" r="7" />
                  <circle cx="90" cy="20" r="6" />
                  <circle cx="120" cy="14" r="5" />
                  <circle cx="200" cy="14" r="5" />
                  <circle cx="230" cy="20" r="6" />
                  <circle cx="260" cy="34" r="7" />
                </svg>
              </div>

              <p className="invitation-verse" dir="rtl" lang="ar">
                {invitationVerse}
              </p>
              <p className="invitation-verse-ref" dir="rtl" lang="ar">
                {invitationVerseReference}
              </p>

              <div className="invitation-families" dir="rtl" lang="ar">
                <p>{invitationBrideFamily}</p>
                <p>{invitationGroomFamily}</p>
              </div>

              <p className="invitation-invite-line" dir="rtl" lang="ar">
                {invitationLine}
              </p>

              <p className="invitation-names" dir="rtl" lang="ar">
                {invitationNames}
              </p>

              <div className="invitation-calendar">
                <p className="calendar-month">September 2026</p>
                <table className="calendar-table">
                  <thead>
                    <tr>
                      {calendarWeekdays.map((day, index) => (
                        <th key={`${day}-${index}`}>{day}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {calendarWeeks.map((week, weekIndex) => (
                      <tr key={weekIndex}>
                        {week.map((day, dayIndex) => (
                          <td
                            key={dayIndex}
                            className={day === weddingCalendarDay ? 'is-wedding-day' : ''}
                          >
                            {day ? <span>{day}</span> : null}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="invitation-venue">Jannat Al Ashek</p>
              <p className="invitation-venue-sub">Al Ain, Baalbek</p>
              <p className="invitation-time">8:30 PM</p>
            </div>
          </section>

          <section className="story-section fade-section" id="story">
            <div className="story-card">
              <p className="eyebrow">A love story in bloom</p>
              <h2 className="section-title gold-foil-text">With hearts full of joy, we welcome you</h2>
              <p>
                We are delighted to share this evening with the people who mean the most to us. The day will be filled with candlelight, music, timeless vows and beautiful company.
              </p>
            </div>
          </section>

          <section className="details-section fade-section" id="details">
            <div className="section-heading">
              <p className="eyebrow">The celebration</p>
              <h2 className="section-title gold-foil-text">Wedding details</h2>
            </div>
            <div className="details-grid">
              {details.map((item) => (
                <article className="detail-card" key={item.title}>
                  <span className="material-symbols-outlined detail-icon">{item.icon}</span>
                  <h3>{item.title}</h3>
                  <p>{item.value}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="countdown-section fade-section">
            <div className="ivy-frame">
              <div className="ivy-edge top" aria-hidden="true" />
              <div className="ivy-edge bottom" aria-hidden="true" />
              <div className="ivy-edge left" aria-hidden="true" />
              <div className="ivy-edge right" aria-hidden="true" />
              <div className="ivy-frame-inner">
                <div className="section-heading">
                  <p className="eyebrow">Counting down</p>
                  <h2 className="section-title gold-foil-text ivy-frame-title">Celebrating Us In...</h2>
                </div>
                <div className="countdown-grid">
                  {Object.entries(timeLeft).map(([key, value]) => (
                    <div className="countdown-card" key={key}>
                      <span className="countdown-value">{value}</span>
                      <span className="countdown-label">{key}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="timeline-section fade-section">
            <div className="section-heading">
              <p className="eyebrow">Program</p>
              <h2 className="section-title gold-foil-text">An evening to remember</h2>
            </div>
            <div className="timeline-list">
              {schedule.map((item) => (
                <div className="timeline-item" key={item.time}>
                  <span className="timeline-time">{item.time}</span>
                  <div className="timeline-line" />
                  <span className="timeline-title">{item.title}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="gallery-section fade-section">
            <div className="section-heading">
              <p className="eyebrow">Moments</p>
              <h2 className="section-title gold-foil-text">A glimpse of our story</h2>
            </div>
            <div className="gallery-grid">
              {galleryImages.map((image) => (
                <figure className="gallery-card" key={image.src}>
                  <img src={image.src} alt={image.alt} />
                </figure>
              ))}
            </div>
          </section>

          <section className="rsvp-section fade-section" id="rsvp">
            <div className="rsvp-card">
              <div className="section-heading centered">
                <p className="eyebrow">Kindly respond</p>
                <h2 className="section-title gold-foil-text">Be Our Guest</h2>
                <p className="rsvp-copy">Your presence would be precious.</p>
              </div>
              <form className="rsvp-form" onSubmit={handleSubmit}>
                <label>
                  <span>Guest Name</span>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                    placeholder="Your name"
                    required
                  />
                </label>
                <div className="attendance-options" role="radiogroup" aria-label="Attendance">
                  {["Count me in!", "Sorry, I can't"].map((option) => (
                    <label
                      key={option}
                      className={`radio-option ${formData.attendance === option ? 'is-selected' : ''}`}
                    >
                      <input
                        type="radio"
                        name="attendance"
                        value={option}
                        checked={formData.attendance === option}
                        onChange={(event) => setFormData({ ...formData, attendance: event.target.value })}
                      />
                      <span className="radio-dot" aria-hidden="true" />
                      {option}
                    </label>
                  ))}
                </div>
                <div className="guest-stepper">
                  <span>Party headcount</span>
                  <div className="stepper-control">
                    <button
                      type="button"
                      className="stepper-button"
                      onClick={() => handleGuestChange(-1)}
                      disabled={formData.guests <= 1}
                      aria-label="Decrease guests"
                    >
                      −
                    </button>
                    <span className="stepper-value">{formData.guests}</span>
                    <button
                      type="button"
                      className="stepper-button"
                      onClick={() => handleGuestChange(1)}
                      disabled={formData.guests >= 6}
                      aria-label="Increase guests"
                    >
                      +
                    </button>
                  </div>
                </div>
                <label className="full-width">
                  <span>Message</span>
                  <textarea
                    rows="4"
                    value={formData.message}
                    onChange={(event) => setFormData({ ...formData, message: event.target.value })}
                    placeholder="Share a note for the couple"
                  />
                </label>
                <button type="submit" className="button button-primary full-width-button">
                  Send RSVP via WhatsApp
                </button>
              </form>
              {formMessage ? <p className="form-message">{formMessage}</p> : null}
            </div>
          </section>

          <section className="gift-section fade-section">
            <div className="section-heading centered">
              <p className="eyebrow">With love</p>
              <h2 className="section-title gold-foil-text">Gift Registry</h2>
            </div>
            <div className="gift-card">
              <span className="material-symbols-outlined gift-icon">card_giftcard</span>
              <p className="gift-method">Whish Money</p>
              <p className="gift-detail">Name: <em>Kazem Nasser Din</em></p>
              <p className="gift-detail">Phone: <em>+961 71 053 328</em></p>
            </div>
          </section>

          <section className="location-section fade-section">
            <div className="location-card">
              <p className="eyebrow">Venue</p>
              <h3 className="gold-foil-text">Reception</h3>
              <svg className="venue-sketch" viewBox="0 0 220 130" role="presentation">
                <path d="M10 122h200" />
                <path d="M34 122V96a22 22 0 0 1 44 0v26" />
                <path d="M86 122V88a28 28 0 0 1 56 0v34" />
                <path d="M142 122V96a22 22 0 0 1 44 0v26" />
                <path d="M96 70V50h36v20" />
                <path d="M96 50l18-12 18 12" />
                <path d="M20 122c6-2 10-6 12-12" />
                <path d="M200 122c-6-2-10-6-12-12" />
              </svg>
              <p>Jannat Al Ashek</p>
              <p>Al Ain, Baalbek</p>
              <a href="https://maps.app.goo.gl/BQLGwx5V2FFfd94F9?g_st=ic" className="button button-secondary" target="_blank" rel="noreferrer">
                See Location
              </a>
            </div>
          </section>
        </main>

        <footer className="footer fade-section">
          <div className="footer-divider" aria-hidden="true" />
          <p className="gold-foil-text footer-signature">With love, Kazem &amp; Rita</p>
        </footer>
      </div>
    </div>
  )
}

export default App
