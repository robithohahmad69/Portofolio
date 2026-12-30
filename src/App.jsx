import { useEffect, useRef, useState } from 'react'
import { DATA } from './data'

// Daftar halaman. 'label' = nama kunci teks di src/data/site.js
const PAGES = [
  { id: 'home', label: 'navHome' },
  { id: 'journey', label: 'navJourney' },
  { id: 'projects', label: 'navProjects' },
  { id: 'gallery', label: 'navGallery' },
  { id: 'skills', label: 'navSkills' },
  { id: 'contact', label: 'navContact' },
]

// Aman walau isi data kurang lengkap: kalau Inggris kosong, pakai Indonesia
const tx = (value, lang) => (Array.isArray(value) ? value[lang] || value[0] : value) || ''

// Routing sederhana: alamat #/projects membuka halaman projects
const getPage = () => {
  const id = window.location.hash.replace('#/', '')
  return PAGES.some((p) => p.id === id) ? id : 'home'
}

const STEPS = [
  { key: 's', name: ['Situasi', 'Situation'] },
  { key: 't', name: ['Tugas', 'Task'] },
  { key: 'a', name: ['Aksi', 'Action'] },
  { key: 'r', name: ['Hasil', 'Result'] },
]

// localStorage bisa gagal di sebagian browser, jadi dibungkus try/catch
const load = (key) => { try { return localStorage.getItem(key) } catch { return null } }
const save = (key, value) => { try { localStorage.setItem(key, value) } catch { /* abaikan */ } }

// Custom hook: bernilai true setelah elemen terlihat di layar
function useInView() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { threshold: 0 })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return [ref, visible]
}

// Pembungkus animasi muncul saat di-scroll
function Reveal({ as: Tag = 'div', className = '', children, ...props }) {
  const [ref, visible] = useInView()
  return (
    <Tag ref={ref} className={`${className} reveal ${visible ? 'show' : ''}`} {...props}>
      {children}
    </Tag>
  )
}

// Avatar profil di Beranda; klik untuk animasi flip 3D ke foto satunya
function Avatar({ front, back, name, lang }) {
  const [flipped, setFlipped] = useState(false)
  if (!front && !back) {
    return <div className="avatar">{name[0]}</div>
  }
  if (!back) {
    return (
      <div className="avatar">
        <img src={front} alt={name} />
      </div>
    )
  }
  return (
    <button
      type="button"
      className={`avatar flip ${flipped ? 'is-flipped' : ''}`}
      onClick={() => setFlipped((f) => !f)}
      aria-pressed={flipped}
      aria-label={lang ? 'Flip profile photo' : 'Balik foto profil'}
      title={lang ? 'Click to flip photo' : 'Klik untuk balik foto'}
    >
      <span className="flip-inner">
        <span className="flip-face flip-front">
          <img src={front} alt={name} />
        </span>
        <span className="flip-face flip-back">
          <img src={back} alt={name} />
        </span>
      </span>
    </button>
  )
}

function Chat({ lang }) {
  const [ref, visible] = useInView()
  return (
    <div className="chat" ref={ref}>
      {DATA.chat.map((msg, i) => (
        <div
          key={i}
          className={`msg ${msg.who} ${visible ? 'show' : ''}`}
          style={{ transitionDelay: `${i * 0.6}s` }}
        >
          {tx(msg.t, lang)}
        </div>
      ))}
    </div>
  )
}

// Pop up foto. Bisa next/back lewat tombol, panah keyboard, atau geser di HP
function Lightbox({ photos, start, lang, onClose }) {
  const ref = useRef(null)
  const touchX = useRef(0)
  const [index, setIndex] = useState(start)
  const photo = photos[index]
  const caption = tx(photo.caption, lang)
  const many = photos.length > 1
  const move = (step) => setIndex((i) => (i + step + photos.length) % photos.length)

  useEffect(() => {
    ref.current.showModal()
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={caption || 'Foto'}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') move(1)
        if (e.key === 'ArrowLeft') move(-1)
      }}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touchX.current
        if (many && Math.abs(dx) > 50) move(dx < 0 ? 1 : -1)
      }}
    >
      <figure>
        <button className="close" aria-label={lang ? 'Close' : 'Tutup'} onClick={onClose}>✕</button>
        {photo.src
          ? <img className="shot" key={index} src={photo.src} alt={caption} />
          : <div className="shot empty" key={index}>{lang ? 'Photo' : 'Foto'} {index + 1}</div>}
        <figcaption>{caption}</figcaption>
        {many && (
          <div className="controls">
            <button aria-label={lang ? 'Previous' : 'Sebelumnya'} onClick={() => move(-1)}>‹</button>
            <span>{index + 1} / {photos.length}</span>
            <button aria-label={lang ? 'Next' : 'Berikutnya'} onClick={() => move(1)}>›</button>
          </div>
        )}
      </figure>
    </dialog>
  )
}

// Deretan foto kecil (mini) atau grid besar. Dipakai di Perjalanan dan Galeri
function Gallery({ photos, lang, mini }) {
  const [open, setOpen] = useState(null)
  if (!photos?.length) return null
  return (
    <>
      <div className={mini ? 'thumbs' : 'grid'}>
        {photos.map((photo, i) => (
          <button key={i} onClick={() => setOpen(i)} aria-label={tx(photo.caption, lang) || `Foto ${i + 1}`}>
            {photo.src ? <img src={photo.src} alt="" loading="lazy" /> : <span>{i + 1}</span>}
          </button>
        ))}
      </div>
      {open !== null && (
        <Lightbox photos={photos} start={open} lang={lang} onClose={() => setOpen(null)} />
      )}
    </>
  )
}

function Story({ story, lang }) {
  const [step, setStep] = useState(0)
  const { key, name } = STEPS[step]
  return (
    <Reveal as="article" className="story">
      <h3>{tx(story.title, lang)}</h3>
      <small className="muted">{tx(story.date, lang)}</small>
      <div className="seg">
        <div className="thumb" style={{ transform: `translateX(${step * 100}%)` }} />
        {STEPS.map((s, i) => (
          <button key={s.key} aria-label={s.name[1]} aria-pressed={i === step} onClick={() => setStep(i)}>
            {s.key.toUpperCase()}
          </button>
        ))}
      </div>
      {/* key berubah = elemen dibuat ulang = animasi jalan lagi */}
      <div className="panel in" key={key}>
        <strong>{name[lang]}</strong>
        <p className="muted">{tx(story[key], lang)}</p>
      </div>
      <Gallery photos={story.gallery} lang={lang} mini />
      <div className="tags">
        {(story.tags || []).map((tag) => <span key={tag}>{tag}</span>)}
      </div>
      {story.link && (
        <a href={story.link} target="_blank" rel="noopener noreferrer">
          {lang ? 'View documentation →' : 'Lihat dokumentasi →'}
        </a>
      )}
    </Reveal>
  )
}

// Kartu media: foto penuh, teks di atas foto. Seluruh kartu bisa diklik
function Project({ project, lang }) {
  const title = tx(project.title, lang)
  const [first, ...rest] = project.tags || []
  const badge = tx(project.badge, lang) || first
  const tags = project.badge ? project.tags || [] : rest
  const linkProps = project.link
    ? { as: 'a', href: project.link, target: '_blank', rel: 'noopener noreferrer' }
    : { as: 'article' }
  return (
    <Reveal className="project" {...linkProps}>
      {project.image
        ? <img className="cover" src={project.image} alt="" loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none' }} />
        : <div className="cover" aria-hidden="true">{title[0]}</div>}
      {badge && <span className="badge">{badge}</span>}
      <div className="info">
        <div className="info-head">
          <h3>{title}</h3>
          {project.year && <span>{project.year}</span>}
        </div>
        <p>{tx(project.desc, lang)}</p>
        <div className="tags">
          {tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
      </div>
    </Reveal>
  )
}

// Ikon kontak (Gmail, GitHub, LinkedIn, Instagram, CV)
function ContactIcon({ name }) {
  switch (name) {
    case 'gmail':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
        </svg>
      )
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
        </svg>
      )
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      )
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
        </svg>
      )
    case 'cv':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <line x1="10" y1="9" x2="8" y2="9" />
        </svg>
      )
    default:
      return null
  }
}

// Bendera dibuat dengan SVG karena emoji bendera tidak tampil di Windows
function FlagID() {
  return (
    <svg className="flag" viewBox="0 0 30 20" aria-hidden="true">
      <rect width="30" height="10" fill="#e70011" />
      <rect y="10" width="30" height="10" fill="#fff" />
    </svg>
  )
}

function FlagUK() {
  return (
    <svg className="flag" viewBox="0 0 60 40" aria-hidden="true">
      <rect width="60" height="40" fill="#012169" />
      <path d="M0 0L60 40M60 0L0 40" stroke="#fff" strokeWidth="8" />
      <path d="M0 0L60 40M60 0L0 40" stroke="#c8102e" strokeWidth="3" />
      <path d="M30 0V40M0 20H60" stroke="#fff" strokeWidth="13" />
      <path d="M30 0V40M0 20H60" stroke="#c8102e" strokeWidth="8" />
    </svg>
  )
}

function LanguageSwitch({ lang, onChange }) {
  return (
    <div className="lang" role="group" aria-label="Bahasa / Language">
      <div className="lang-thumb" style={{ transform: `translateX(${lang * 100}%)` }} />
      <button aria-label="Bahasa Indonesia" aria-pressed={lang === 0} onClick={() => onChange(0)}><FlagID /></button>
      <button aria-label="English" aria-pressed={lang === 1} onClick={() => onChange(1)}><FlagUK /></button>
    </div>
  )
}

// Toggle iOS 26 (64x28) dari desain Figma "Toggle - Switch". On = dark mode
function ThemeToggle({ dark, onToggle }) {
  return (
    <button className="switch" role="switch" aria-checked={dark} aria-label="Dark mode" onClick={onToggle}>
      <span className="mark on" />
      <span className="mark off" />
      <span className="knob" />
    </button>
  )
}

export default function App() {
  const [lang, setLang] = useState(() => (load('lang') === 'en' ? 1 : 0))
  const [theme, setTheme] = useState(
    () => load('theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
  )

  useEffect(() => {
    document.documentElement.lang = lang ? 'en' : 'id'
    save('lang', lang ? 'en' : 'id')
  }, [lang])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    save('theme', theme)
  }, [theme])

  const [page, setPage] = useState(getPage)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onChange = () => {
      setPage(getPage())
      setMenuOpen(false)
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  const t = (key) => tx(DATA.text[key], lang)

  // halaman berikutnya (tidak ada di Beranda dan di halaman terakhir)
  const next = page === 'home' ? null : PAGES[PAGES.findIndex((p) => p.id === page) + 1]

  const links = PAGES.map((p) => (
    <a
      key={p.id}
      href={`#/${p.id}`}
      aria-current={page === p.id ? 'page' : undefined}
      onClick={() => setMenuOpen(false)}
    >
      {t(p.label)}
    </a>
  ))

  return (
    <>
      <nav>
        <div className="wrap">
          <a className="brand" href="#/home">{DATA.brand}</a>
          <div className="links">{links}</div>
          <div className="tools">
            <LanguageSwitch lang={lang} onChange={setLang} />
            <ThemeToggle dark={theme === 'dark'} onToggle={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
            <button
              className={`pill burger ${menuOpen ? 'open' : ''}`}
              aria-label="Menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span /><span />
            </button>
          </div>
        </div>
      </nav>
      {menuOpen && <div className="menu">{links}</div>}

      <main className="wrap page" key={page}>
        {page === 'home' && (
          <section className="imessage">
            <header className="chat-head">
              <Avatar front={DATA.photo} back={DATA.photoBack} name={DATA.name} lang={lang} />
              <h1>{DATA.name}</h1>
              <p className="muted">{t('tagline')}</p>
            </header>
            <Chat lang={lang} />
            <div className="replies">
              <a className="cta" href="#/journey">{t('cta')}</a>
              <a className="cta secondary" href="#/projects">{t('ctaProjects')}</a>
            </div>
          </section>
        )}

        {page === 'journey' && (
          <section>
            <Reveal as="h2">{t('journeyTitle')}</Reveal>
            {DATA.stories.map((story, i) => <Story key={i} story={story} lang={lang} />)}
          </section>
        )}

        {page === 'projects' && (
          <section>
            <Reveal as="h2">{t('projectsTitle')}</Reveal>
            <div className="projects">
              {DATA.projects.map((project, i) => <Project key={i} project={project} lang={lang} />)}
            </div>
          </section>
        )}

        {page === 'gallery' && (
          <section>
            <Reveal as="h2">{t('galleryTitle')}</Reveal>
            <Gallery photos={DATA.gallery} lang={lang} />
          </section>
        )}

       {page === 'skills' && (
  <section>
    <Reveal as="h2">{t('skillsTitle')}</Reveal>
    <Reveal className="apps">
      {DATA.skills.map((skill) => {
        const skillName = tx(skill.name, lang);
        const isUrl = typeof skill.icon === 'string' && /^https?:\/\//.test(skill.icon);

        return (
          <div className="app" key={Array.isArray(skill.name) ? skill.name[0] : skill.name}>
            <div className="icon">
              {isUrl ? (
                <img
                  src={skill.icon}
                  alt={skillName}
                  className="skill-icon-img"
                  loading="lazy"
                />
              ) : (
                skill.icon
              )}
            </div>
            <strong>{skillName}</strong>
            <div className="muted">{tx(skill.level, lang)}</div>
          </div>
        );
      })}
    </Reveal>
  </section>
)}


        {page === 'contact' && (
          <Reveal as="section" className="contact">
            <h2>{t('contactTitle')}</h2>
            <p className="muted">{t('contactText')}</p>
            <div className="contact-links">
              {DATA.contacts.map((c) => {
                const isExternal = /^https?:\/\//.test(c.url)
                return (
                  <a
                    className="contact-icon"
                    key={c.label}
                    href={c.url}
                    aria-label={c.label}
                    title={c.label}
                    {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <ContactIcon name={c.icon} />
                  </a>
                )
              })}
            </div>
          </Reveal>
        )}

        {next && (
          <a className="next" href={`#/${next.id}`}>
            <span><small>{t('nextLabel')}</small>{t(next.label)}</span>
            <b aria-hidden="true">→</b>
          </a>
        )}
      </main>
    </>
  )
}