import { useEffect, useRef, useState } from 'react'
import ugoccieAudio from '../Ugoccie - Achalugo (Official Video).mp3'
import './App.css'

const PHOTO_COUNT = 11
const photo = (number: number) =>
  `${import.meta.env.BASE_URL}photos/ify${(((number - 1 + 3) % PHOTO_COUNT) + 1)}.png`
const weddingDate = new Date('2026-12-28T11:00:00+01:00')
const address = 'Along Kwale-Ozoro Express Way, Kwale, Delta State.'
const mapsUrl = 'https://maps.app.goo.gl/pqGu5k2D1P9Sx6NR7'

function pad(value: number) {
  return String(value).padStart(2, '0')
}

function Flower({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.7">
        <ellipse cx="50" cy="30" rx="8" ry="18" />
        <ellipse cx="50" cy="30" rx="8" ry="18" transform="rotate(60 50 50)" />
        <ellipse cx="50" cy="30" rx="8" ry="18" transform="rotate(120 50 50)" />
        <circle cx="50" cy="50" r="5" fill="currentColor" />
      </g>
    </svg>
  )
}

function Butterfly({ className }: { className: string }) {
  return (
    <svg className={`butterfly ${className}`} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <g className="butterfly-wings">
        <path className="butterfly-wing butterfly-wing-left" d="M48 48C37 31 17 13 9 22C1 33 20 47 46 53C26 51 13 63 20 73C27 83 42 68 49 54Z" />
        <path className="butterfly-wing butterfly-wing-right" d="M52 48C63 31 83 13 91 22C99 33 80 47 54 53C74 51 87 63 80 73C73 83 58 68 51 54Z" />
      </g>
      <path className="butterfly-body" d="M50 46C46 53 46 62 50 69C54 62 54 53 50 46ZM48 47C44 40 39 38 36 39M52 47C56 40 61 38 64 39" />
    </svg>
  )
}

function Rose({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 100 120" fill="none" aria-hidden="true">
      <path d="M50 83C35 79 25 69 26 55C13 48 18 34 31 30C33 17 47 15 55 27C68 21 81 32 74 44C85 53 78 67 66 70C62 80 55 85 50 83Z" fill="currentColor" />
      <path d="M49 66C38 61 39 48 48 44C57 39 67 47 63 55C61 61 53 62 50 57C48 54 51 51 54 52" stroke="rgba(255,255,255,.82)" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M48 82C47 94 49 103 50 111M49 98C39 88 30 91 29 95C37 101 43 101 49 98ZM50 103C59 92 68 94 70 98C64 105 57 107 50 103Z" fill="#738064" stroke="#738064" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function App() {
  const [invitationOpen, setInvitationOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [activePhoto, setActivePhoto] = useState<number | null>(null)
  const [musicOn, setMusicOn] = useState(false)
  const [remaining, setRemaining] = useState(() => getRemaining())
  const audioRef = useRef<HTMLAudioElement | null>(null)

  function getRemaining() {
    const difference = Math.max(0, weddingDate.getTime() - Date.now())
    return {
      days: Math.floor(difference / 86_400_000),
      hours: Math.floor((difference / 3_600_000) % 24),
      minutes: Math.floor((difference / 60_000) % 60),
      seconds: Math.floor((difference / 1_000) % 60),
    }
  }

  useEffect(() => {
    const timer = window.setInterval(() => setRemaining(getRemaining()), 1000)
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      }),
      { threshold: 0.13 },
    )
    document.querySelectorAll('.reveal').forEach((item) => observer.observe(item))
    return () => {
      window.clearInterval(timer)
      observer.disconnect()
      audioRef.current?.pause()
    }
  }, [])

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(address)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  async function startMusic() {
    if (!audioRef.current) {
      audioRef.current = new Audio(ugoccieAudio)
      audioRef.current.loop = true
      audioRef.current.volume = 0.7
    }
    if (!audioRef.current.paused) return
    try {
      await audioRef.current.play()
      setMusicOn(true)
    } catch (error) {
      console.error('Could not play the Ugoccie audio:', error)
      setMusicOn(false)
    }
  }

  async function toggleMusic() {
    if (audioRef.current?.paused === false) {
      audioRef.current.pause()
      setMusicOn(false)
      return
    }
    await startMusic()
  }

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setActivePhoto(null)
      if (activePhoto !== null && event.key === 'ArrowRight') setActivePhoto((activePhoto % PHOTO_COUNT) + 1)
      if (activePhoto !== null && event.key === 'ArrowLeft') setActivePhoto(((activePhoto + PHOTO_COUNT - 2) % PHOTO_COUNT) + 1)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activePhoto])

  return (
    <main>
      <div className="butterfly-garden" aria-hidden="true">
        <Butterfly className="butterfly-one" />
        <Butterfly className="butterfly-two" />
        <Butterfly className="butterfly-three" />
        <Butterfly className="butterfly-four" />
        <Butterfly className="butterfly-five" />
      </div>
      <div className="petal-garden" aria-hidden="true">
        {Array.from({ length: 7 }, (_, index) => (
          <Rose className={`falling-rose rose-${index + 1}`} key={`rose-${index + 1}`} />
        ))}
        {Array.from({ length: 10 }, (_, index) => (
          <span className={`falling-petal petal-${index + 1}`} key={`petal-${index + 1}`} />
        ))}
      </div>
      <div className={`invitation-cover ${invitationOpen ? 'cover-open' : ''}`} aria-hidden={invitationOpen}>
        <div className="cover-frame">
          <div className="cover-mark">C <span>&</span> I</div>
          <Flower className="cover-bloom bloom-left" />
          <Flower className="cover-bloom bloom-right" />
          <div className="cover-flourish"><Flower /></div>
          <p className="eyebrow">A celebration of love</p>
          <p className="cover-names">Chioma <i>&</i> Ifeanyi</p>
          <p className="cover-invite">You are specially invited</p>
          <button className="open-button" onClick={() => { setInvitationOpen(true); void startMusic() }}>
            <span>Open invitation</span><span aria-hidden="true">↗</span>
          </button>
          <p className="cover-date">28 · 12 · 2026</p>
        </div>
      </div>

      <header className="hero" id="top">
        <img className="hero-image" src={photo(1)} alt="Chioma and Ifeanyi" fetchPriority="high" />
        <div className="hero-shade" />
        <div className="hero-topline"><span>CHIOMA <i>&</i> IFEANYI</span><span>28 . 12 . 2026</span></div>
        <div className="hero-copy reveal">
          <p className="eyebrow light">Join us as we tie the knot</p>
          <h1>Chioma <span>&</span><br />Ifeanyi</h1>
          <div className="hero-divider"><Flower /></div>
          <p className="hero-date">Monday, 28th December 2026</p>
          <p className="hero-hashtag">#ChiomaIfeanyi</p>
        </div>
        <a className="hero-venue" href="#venue"><span className="pin-icon">⌖</span> The venue <span>↓</span></a>
        <a className="scroll-cue" href="#venue"><span className="scroll-line" />Scroll to discover</a>
      </header>

      <section className="venue section-pad" id="venue">
        <div className="section-heading reveal">
          <p className="eyebrow">When &amp; where</p>
          <h2>Meet us where<br /><em>forever begins.</em></h2>
          <p className="section-intro">We are thrilled to invite you to witness the beginning of our new chapter together.</p>
        </div>
        <article className="venue-card reveal">
          <div className="venue-photo-wrap"><img src={`${import.meta.env.BASE_URL}photos/ify8.png`} alt="A moment from Chioma and Ifeanyi's story" loading="lazy" /><span className="photo-index">01 / THE DAY</span></div>
          <div className="venue-details">
            <p className="eyebrow">Wedding celebration</p>
            <h3>Transpalodec<br /><em>Hotel and Suites</em></h3>
            <div className="detail-grid">
              <div><span className="detail-label">Date</span><span>Monday, 28th<br />December 2026</span></div>
              <div><span className="detail-label">Time</span><span>11:00 AM</span></div>
              <div className="detail-location"><span className="detail-label">Location</span><span>{address}</span></div>
            </div>
            <div className="venue-actions">
              <a className="text-link" href={mapsUrl} target="_blank" rel="noreferrer">Open in Google Maps <span>↗</span></a>
              <button className="copy-button" onClick={copyAddress}>{copied ? 'Copied ✓' : 'Copy address'}</button>
            </div>
          </div>
        </article>
      </section>

      <section className="rsvp-band reveal">
        <Flower className="rsvp-ornament" />
        <p className="eyebrow light">We would love to hear from you</p>
        <h2>Questions? Just<br /><em>give us a call.</em></h2>
        <p className="rsvp-contact">Azuka Ugbeleme <a href="tel:08064631007">08064631007</a></p>
        <a className="call-button" href="tel:08064631007">Call for more info <span>↗</span></a>
      </section>

      <section className="schedule section-pad">
        <div className="schedule-head reveal"><div><p className="eyebrow">The big day</p><h2>Come celebrate<br /><em>with us.</em></h2></div><p className="schedule-note">A joyful day, made even more special<br />with you there.</p></div>
        <div className="dress-code reveal">
          <div className="dress-copy"><Flower className="dress-flower" /><div><p className="eyebrow">Come dressed in</p><h3>Native wear</h3></div></div>
          <div className="swatches"><div><i className="swatch red" /><span>Red</span></div><div><i className="swatch white" /><span>White</span></div><div><i className="swatch olive" /><span>Olive green</span></div></div>
        </div>
      </section>

      <section className="gallery-section">
        <div className="gallery-heading reveal"><p className="eyebrow">A little glimpse</p><h2>Our story, <em>in moments.</em></h2></div>
        <div className="photo-grid">
          {Array.from({ length: PHOTO_COUNT }, (_, index) => index + 1).map((number) => (
            <button className={`gallery-image image-${number} reveal`} key={number} onClick={() => setActivePhoto(number)} aria-label={`View photo ${number}`}>
              <img src={photo(number)} alt={`Chioma and Ifeanyi, photograph ${number}`} loading="lazy" />
              <span className="gallery-zoom">↗</span>
            </button>
          ))}
        </div>
      </section>

      <section className="countdown-section">
        <div className="countdown-photo"><img src={photo(PHOTO_COUNT)} alt="Chioma and Ifeanyi" loading="lazy" /></div>
        <div className="countdown-copy reveal"><p className="eyebrow light">Save the date</p><h2>All roads lead<br />to <em>forever.</em></h2>
          <div className="countdown" aria-label="Countdown to December 28, 2026 at 11 AM">
            {[['days', remaining.days], ['hours', remaining.hours], ['minutes', remaining.minutes], ['seconds', remaining.seconds]].map(([label, value]) => <div key={label}><strong>{pad(Number(value))}</strong><span>{label}</span></div>)}
          </div>
          <div className="countdown-rule" /><p className="forever">N O W <span>&amp;</span> F O R E V E R</p><p className="countdown-date">December 28, 2026</p>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-monogram">C <span>&</span> I</div>
        <p className="footer-names">Chioma <i>&</i> Ifeanyi</p>
        <p>We can’t wait to share this special day with you.</p>
        <p className="footer-hashtag">#ChiomaIfeanyi</p>
        <span className="footer-rule" />
        <p className="credit">Made with <span>♥</span> by <a href="https://wa.me/2349169470676" target="_blank" rel="noreferrer">Polarstar Digital Services</a></p>
      </footer>

      <button className={`music-button ${musicOn ? 'music-playing' : ''}`} onClick={toggleMusic} aria-label={musicOn ? 'Pause Ugoccie background music' : 'Play Ugoccie background music'} title={musicOn ? 'Pause Ugoccie background music' : 'Play Ugoccie background music'}>
        <span className="music-bars"><i /><i /><i /><i /></span><span>{musicOn ? 'Music on' : 'Play Ugoccie'}</span>
      </button>

      {activePhoto !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo gallery" onClick={() => setActivePhoto(null)}>
        <button className="lightbox-close" onClick={() => setActivePhoto(null)} aria-label="Close gallery">×</button>
        <button className="lightbox-arrow previous" onClick={(event) => { event.stopPropagation(); setActivePhoto((activePhoto + PHOTO_COUNT - 2) % PHOTO_COUNT + 1) }} aria-label="Previous photo">←</button>
        <img src={photo(activePhoto)} alt={`Chioma and Ifeanyi, photograph ${activePhoto}`} onClick={(event) => event.stopPropagation()} />
        <button className="lightbox-arrow next" onClick={(event) => { event.stopPropagation(); setActivePhoto(activePhoto % PHOTO_COUNT + 1) }} aria-label="Next photo">→</button>
        <span className="lightbox-count">{pad(activePhoto)} / {PHOTO_COUNT}</span>
      </div>}
    </main>
  )
}

export default App
